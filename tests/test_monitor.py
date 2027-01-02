from datetime import datetime,timezone,timedelta
from pathlib import Path
import copy
import importlib.util
import json
from hashlib import sha256
import unittest
from unittest.mock import patch, MagicMock
from urllib.error import HTTPError
spec=importlib.util.spec_from_file_location("monitor",Path(__file__).resolve().parents[1]/"scripts/monitor.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
audit_spec=importlib.util.spec_from_file_location("audit_web",m.ROOT/"scripts/audit_web.py")
audit=importlib.util.module_from_spec(audit_spec);audit_spec.loader.exec_module(audit)
CONFIG=json.loads((m.ROOT/"data/monitor-config.json").read_text())
EMPTY={"schemaVersion":1,"lastSuccessfulCheck":None,"coverage":None,"candidate":{"status":"awaiting-api-check"},"records":{},"events":[]}
NOW=datetime(2026,12,26,5,0,0,tzinfo=timezone.utc)
BILL={"congress":119,"type":"HR","number":88,"title":"General appropriations bill","introducedDate":"2026-12-19","latestAction":{"actionDate":"2026-12-20","text":"Referred to committee."}}
CANDIDATE={"congress":119,"type":"HR","number":11496,"title":"Residence-Based Taxation for Americans Abroad Act","introducedDate":"2026-12-19","latestAction":{"actionDate":"2026-12-19","text":"Introduced in House."}}
AMEND={"congress":119,"type":"SAMDT","number":21,"description":"Amendment to a general bill","submittedDate":"2026-12-20","amendedBill":{"congress":119,"type":"HR","number":88},"latestAction":{"actionDate":"2026-12-20","text":"Submitted in Senate."}}
class Fake:
    requests=0
    def __init__(self):
        self.bill=copy.deepcopy(BILL);self.candidate=copy.deepcopy(CANDIDATE);self.amend=copy.deepcopy(AMEND);self.change=False;self.fail=False;self.no_text=False;self.candidate_missing=False
    def list(self,path,field,params=None,allow_missing=False):
        self.requests+=1
        if self.fail:raise m.MonitorError("Mock failure")
        if path=="bill/119":return [self.bill]
        if path=="amendment/119":return [self.amend]
        if path in ("bill/118","amendment/118"):return []
        key=path.rsplit("/",1)[0]
        if field=="textVersions":
            if self.no_text:return []
            slug=key.replace("/","-")
            return [{"date":"2026-12-19T04:00:00Z","type":"Introduced","formats":[{"type":"Formatted XML","url":f"https://www.congress.gov/test/{slug}.xml"}]}]
        if field=="actions":
            record=self.bill if key=="bill/119/hr/88" else self.candidate if key=="bill/119/hr/11496" else self.amend
            return [record["latestAction"]]
        raise AssertionError(path)
    def gov_packages(self,start,end):
        return [{"packageId":"BILLS-119hr88ih"}]
    def json(self,path,params=None,gov=False,allow_missing=False):
        self.requests+=1
        if gov:raise m.Missing("No GovInfo listing")
        if path=="bill/119/hr/11496":
            if self.candidate_missing:raise m.Missing("record unavailable")
            return {"bill":self.candidate}
        if path=="bill/119/hr/88":return {"bill":self.bill}
        if path=="amendment/119/samdt/21":return {"amendment":self.amend}
        if path in ("bill/118/hr/10468","bill/119/s/5999","bill/119/hr/11373","bill/119/s/5922"):raise m.Missing("record unavailable")
        raise AssertionError(path)
    def read(self,url,params=None,api=False,allow_missing=False):
        self.requests+=1
        return (b"<bill><text>Amend section 1411 and net investment income. Social Security benefits.</text></bill>" if not self.change else b"<bill><text>Amend section 1411 and raise net investment income tax. Social Security benefits.</text></bill>")

class Tests(unittest.TestCase):
    def test_empty_list_and_failed_lookup_are_distinct(self):
        f=Fake();f.no_text=True;f.read=MagicMock(side_effect=m.Missing())
        self.assertEqual(m.scan_text(f,"bill/119/hr/88",set())[1][0]["reason"],"no-version-listed")
        with patch.object(f,"json",side_effect=m.MonitorError("timeout")):
            self.assertEqual(m.scan_text(f,"bill/119/hr/88",set())[1][0]["reason"],"lookup-failed")
    def test_unlisted_recovery(self):
        key="bill/119/hr/88"
        f=Fake();f.no_text=True
        old=dict(EMPTY,pendingText={key:{"unavailableText":[{"type":"No text version located"}]}})
        doc=b"119th Congress H.R. 88 Be it enacted by the Senate and House of Representatives"
        with patch.object(f,"read",side_effect=[m.Missing(),doc]):
            result=m.run(f,old,CONFIG,NOW,unlisted_only=True)
        self.assertEqual(result["coverage"],old["coverage"])
        self.assertFalse(result["pendingText"])
        self.assertIn("govinfo.gov",result["recoveredTexts"][key]["sources"][0])
        for bad in [doc.replace(b"88",b"889"),doc.replace(b"119",b"118"),b"119th Congress H.R. 88 summary"]:
            with patch.object(f,"read",return_value=bad):
                versions,gaps=m.scan_text(f,key,set())
                self.assertFalse(versions)
                self.assertEqual(gaps[0]["reason"],"lookup-failed")
    def test_prior_package_outside_discovery_window(self):
        f=Fake();f.no_text=True
        with patch.object(f,"json",return_value={"results":[{"packageId":"BILLS-119hr88ih"},{"packageId":"BILLS-119hr889ih"}]}):
            versions,gaps=m.scan_text(f,"bill/119/hr/88",set())
        self.assertFalse(gaps)
        self.assertEqual([v["packageId"] for v in versions],["BILLS-119hr88ih"])
    def test_public_law_recovery(self):
        f=Fake()
        row={"type":"Public Law","formats":[{"type":"PDF","url":"https://www.congress.gov/119/plaws/publ10/PLAW-119publ10.pdf"}]}
        with patch.object(f,"list",return_value=[row]):
            with patch.object(f,"read",return_value=b"Public Law 119-10 Be it enacted by the Senate and House of Representatives"):
                versions,gaps=m.scan_text(f,"bill/119/hr/88",set())
                self.assertFalse(gaps)
                self.assertTrue(any("PLAW-119publ10/html" in v["url"] for v in versions))
            with patch.object(f,"read",return_value=b"Public Law 119-100 Wrong document"):
                self.assertEqual(m.scan_text(f,"bill/119/hr/88",set())[1][0]["reason"],"retrieval-failed")
            with patch.object(f,"read",side_effect=m.Missing()):
                self.assertEqual(m.scan_text(f,"bill/119/hr/88",set())[1][0]["reason"],"pdf-only")
    def test_law_retry_keeps_coverage(self):
        f=Fake()
        f.bill["laws"]=[{"type":"Public Law","number":"10"}]
        key="bill/119/hr/88"
        row={"type":"Public Law","formats":[]}
        old=dict(EMPTY,pendingText={key:{"unavailableText":[row]}})
        def read(url,**kw):
            if "BILLS-" in url:return b"Enrolled bill"
            if url.endswith(".htm") and "congress.gov" in url:return b"Public Law 119-10 Be it enacted by the Senate and House of Representatives"
            raise m.Missing()
        with patch.object(f,"list",return_value=[row]),patch.object(f,"read",side_effect=read):
            result=m.run(f,old,CONFIG,NOW,laws_only=True)
            self.assertEqual(result["coverage"],old["coverage"])
            self.assertFalse(result["pendingText"])
            self.assertIn("congress.gov",result["recoveredTexts"][key]["checks"]["lawSource"])
        with patch.object(f,"list",return_value=[row]),patch.object(f,"read",side_effect=m.Missing()):
            self.assertEqual(m.scan_text(f,key,set(),f.bill)[1][0]["reason"],"law-text-pending")
        with patch.object(f,"list",return_value=[row]),patch.object(f,"read",side_effect=m.SourceUnavailable("http-503")):
            self.assertEqual(m.scan_text(f,key,set(),f.bill)[1][0]["reason"],"retrieval-failed")
    def test_law_pdf_identity(self):
        with patch.object(m.subprocess,"run",return_value=MagicMock(stdout=b"Public Law 119-10 Be it enacted by the Senate and House of Representatives")):
            self.assertIn("119-10",m.law_content(b"%PDF","PLAW-119publ10"))
            self.assertFalse(m.law_content(b"%PDF","PLAW-119publ1"))
    def test_congressional_record_boundaries(self):
        passage="SA 7114. amendment to bill S. 2440 Proceeds From Sale or report by the Secretary."
        self.assertEqual(m.amendment_excerpt("Other "+passage+" ______ SA 7115. unrelated"),passage)
        self.assertFalse(m.amendment_excerpt(passage))
    def test_strict_relevance_and_comparison(self):
        for unrelated in ("section 1473 of the farm bill", "section 901 of the Omnibus Crime Control Act", "Section 3101 of title 40", "Title XVIII of the Social Security Act"):
            self.assertFalse(m.matches(unrelated), unrelated)
        for relevant in ("section 1411 of the Internal Revenue Code of 1986", "26 U.S.C. 1402", "section 5314 of title 31", "Net investment income", "foreign retirement plans"):
            self.assertTrue(m.matches(relevant), relevant)
        reference=(m.ROOT/"tests/house-body-fixture.txt").read_text()
        self.assertEqual(m.house_body_comparison(reference)["status"],"normalized-match")
        self.assertTrue(all(x["matches"] for x in m.house_body_comparison(m.parse_document(("<html><body>"+reference+"</body></html>").encode()))["sections"]))
        changed=reference.replace("120days","121days",1)
        self.assertNotEqual(reference,changed)
        self.assertEqual(m.house_body_comparison(changed)["status"],"section-fingerprint-difference-review-required")
        self.assertEqual(m.house_body_comparison(reference+" additional substantive text")["status"],"inconclusive-trailing-text")
        self.assertTrue(m.house_body_comparison("partial text")["status"].startswith("inconclusive"))
    def test_expanded_trend_screening_with_generic_bill_title(self):
        cases={
            "NIIT / investment income":"Tax on unearned income. Section 1411(a) of the Internal Revenue Code of 1986 is amended.",
            "Social Security / payroll":"42 U.S.C. 433; contribution and benefit base; totalization agreement.",
            "Foreign tax / pensions":"Section 402(b) of the Internal Revenue Code; foreign occupational pension.",
            "RBT / CBT":"Foreign housing deduction; section 911 of the Internal Revenue Code.",
            "FATCA / FBAR":"Section 6038B of the Internal Revenue Code; foreign information return penalties.",
            "Capital gains / asset transfers":"Section 1(h) of the Internal Revenue Code; foreign currency gains.",
            "Foreign business / investments":"Section 1298 of the Internal Revenue Code; net CFC tested income.",
            "Households / estate and gift":"Section 2010 of the Internal Revenue Code; estate tax exemption."
        }
        self.assertEqual(set(cases),set(m.PATTERNS))
        for category,context in cases.items():
            self.assertIn(category,{x["topic"] for x in m.matches(context)})
        for text in ("Section 1298 of title 10", "Section 988 of the farm bill", "Section 2010 of title 42", "The authorization of 8938 units", "Section 14112 of the Internal Revenue Code"):
            self.assertFalse(m.matches(text),text)
        client=Fake()
        with patch.object(client,"read",return_value=("<bill><text>"+" ".join(cases.values())+"</text></bill>").encode()):
            out=m.run(client,EMPTY,CONFIG,NOW)
        self.assertEqual(set(out["records"]["bill/119/hr/88"]["topics"]),set(cases))
        self.assertEqual(out["screeningVersion"],3)
        self.assertEqual(out["records"]["bill/119/hr/88"]["screeningVersion"],3)

    def test_rollover(self):
        self.assertEqual(m.current_congress(NOW),119)
        self.assertEqual(m.current_congress(datetime(2027,1,2,tzinfo=timezone.utc)),119)
        self.assertEqual(m.current_congress(datetime(2027,1,3,tzinfo=timezone.utc)),119)
        self.assertEqual(m.current_congress(datetime(2027,1,3,16,59,59,tzinfo=timezone.utc)),119)
        self.assertEqual(m.current_congress(datetime(2027,1,3,17,tzinfo=timezone.utc)),120)
        self.assertEqual(m.current_congress(datetime(2029,1,2,tzinfo=timezone.utc)),120)
        self.assertEqual(m.current_congress(datetime(2029,1,3,17,tzinfo=timezone.utc)),121)
    def test_text_link_security(self):
        with self.assertRaises(m.MonitorError):m.safeurl("https://bogus.invalid/test",m.SOURCE_HOSTS)
        self.assertEqual(m.safeurl("https://www.congress.gov/test?api_key=secret",m.SOURCE_HOSTS),"https://www.congress.gov/test")
        self.assertIn("NIIT / investment income",{x["topic"] for x in m.matches("Amend section 1411 of the Internal Revenue Code of 1986.")})
    def test_unrelated_title_full_text_and_candidate(self):
        client=Fake()
        out=m.run(client,EMPTY,CONFIG,NOW)
        self.assertEqual(out["candidate"]["status"],"title-confirmed")
        self.assertIn("NIIT / investment income",out["records"]["bill/119/hr/88"]["topics"])
        self.assertIn("amendment/119/samdt/21",out["records"])
        self.assertEqual(out["coverage"]["statistics"]["govInfoPackages"],1)
        self.assertEqual(len(out["events"]),3);self.assertTrue(out["coverage"]["catchingUp"])
        self.assertTrue(all(e["kind"]=="first-observed" for e in out["events"]))
        self.assertEqual(EMPTY["records"],{})
    def test_duplicates_text_and_action_change(self):
        client=Fake();first=m.run(client,EMPTY,CONFIG,NOW)
        second=m.run(client,first,CONFIG,NOW+timedelta(hours=6))
        self.assertEqual(len(second["events"]),len(first["events"]))
        client.change=True;client.bill["latestAction"]={"actionDate":"2026-12-26","text":"Passed House."}
        third=m.run(client,second,CONFIG,NOW+timedelta(hours=12))
        self.assertTrue(any(e["kind"]=="official-action" and e["description"]=="Passed House." for e in third["events"]))
        self.assertTrue(any(e["kind"]=="text-version" for e in third["events"]))
        self.assertEqual(len({e["id"] for e in third["events"]}),len(third["events"]))
    def test_mismatch_missing_and_failure(self):
        client=Fake();client.candidate["title"]="An unrelated bill"
        out=m.run(client,EMPTY,CONFIG,NOW)
        self.assertEqual(out["candidate"]["status"],"title-mismatch")
        client.candidate_missing=True
        out=m.run(client,EMPTY,CONFIG,NOW)
        self.assertEqual(out["candidate"]["status"],"official-record-not-found")
        client.fail=True;baseline=copy.deepcopy(out)
        with self.assertRaises(m.MonitorError):m.run(client,out,CONFIG,NOW)
        self.assertEqual(out,baseline)
    def test_text_timeout_is_visible_gap_but_api_timeout_stops_scan(self):
        client=m.Client("fixture-key",100)
        with patch.object(client.opener,"open",side_effect=TimeoutError("private fixture diagnostic")), patch.object(m.time,"sleep"):
            with self.assertRaisesRegex(m.SourceUnavailable,"manual review"):
                client.read("https://www.govinfo.gov/content/pkg/test/html/test.htm")
            self.assertEqual(client.requests,2)
            with self.assertRaisesRegex(m.MonitorError,"API connection failed"):
                client.json("bill/119",{"format":"json"})
            self.assertEqual(client.requests,6)
    def test_source_failure_preserves_other_metadata(self):
        client=Fake()
        with patch.object(client,"read",side_effect=m.SourceUnavailable("unavailable")):
            out=m.run(client,EMPTY,CONFIG,NOW)
        self.assertEqual(out["candidate"]["status"],"title-confirmed")
        self.assertGreater(out["coverage"]["statistics"]["recordsWithUnavailableText"],0)
        self.assertIn("bill/119/hr/11496",out["records"])
    def test_transient_http_520_is_retried(self):
        client=m.Client("fixture-key",100)
        error=HTTPError("https://api.congress.gov/v3/amendment",520,"upstream failure",{},None)
        response=MagicMock()
        response.__enter__.return_value.read.return_value=b'{"amendments":[]}'
        with patch.object(client.opener,"open",side_effect=[error,response]), patch.object(m.time,"sleep"):
            self.assertEqual(client.json("amendment"),{"amendments":[]})
        self.assertEqual(client.requests,2)
    def test_partial_collection_keeps_verified_records_without_advancing_cursor(self):
        client=Fake(); client.fail=True
        out=m.run(client,EMPTY,CONFIG,NOW,allow_partial=True)
        self.assertEqual(out["lastAttempt"]["status"],"incomplete")
        self.assertGreater(out["lastAttempt"]["errorCount"],0)
        self.assertIsNone(out["coverage"])
        self.assertIsNone(out["lastSuccessfulCheck"])
        self.assertEqual(out["candidate"]["status"],"title-confirmed")
        self.assertIn("bill/119/hr/11496",out["records"])
        self.assertEqual(EMPTY["records"],{})
        client.fail=False
        recovered=m.run(client,out,CONFIG,NOW+timedelta(hours=6),allow_partial=True)
        self.assertEqual(recovered["lastAttempt"]["status"],"complete")
        self.assertIsNotNone(recovered["coverage"])
        self.assertEqual(recovered["coverage"]["from"],out["lastAttempt"]["attemptedWindow"]["from"])
    def test_unmatched_missing_text_is_retried_outside_discovery_window(self):
        client=Fake()
        with patch.object(client,"read",side_effect=m.SourceUnavailable("unavailable")):
            out=m.run(client,EMPTY,CONFIG,NOW)
        key="bill/119/hr/88"
        self.assertNotIn(key,out["records"])
        self.assertIn(key,out["pendingText"])
        original_list=client.list
        def no_discovery(path,field,params=None,allow_missing=False):
            if path=="bill/119":return []
            return original_list(path,field,params,allow_missing)
        with patch.object(client,"list",side_effect=no_discovery),patch.object(client,"gov_packages",return_value=[]):
            recovered=m.run(client,out,CONFIG,NOW+timedelta(hours=6))
        self.assertNotIn(key,recovered["pendingText"])
        self.assertIn(key,recovered["records"])

    def test_legacy_last_window_replayed_before_advancing(self):
        client=Fake()
        out=m.run(client,EMPTY,CONFIG,NOW)
        out.pop("pendingText");out.pop("retryInventoryPending")
        out["coverage"]["statistics"]["recordsWithUnavailableText"]=11
        end=out["coverage"]["through"];start=out["coverage"]["from"]
        replayed=m.run(client,out,CONFIG,NOW)
        self.assertEqual(replayed["coverage"]["through"],end)
        self.assertEqual(replayed["coverage"]["from"],start)
        self.assertFalse(replayed["retryInventoryPending"])
        advanced=m.run(client,replayed,CONFIG,NOW)
        self.assertGreater(advanced["coverage"]["through"],end)

    def test_collect_catches_up_and_checkpoints_each_window(self):
        client=Fake();client.budget=3800;client.deadline=None
        saved=[]
        updated=m.collect(client,EMPTY,CONFIG,NOW,saved.append)
        self.assertGreater(len(saved),1)
        self.assertEqual(updated["coverage"]["through"],m.utc(NOW))
        self.assertFalse(updated["coverage"]["catchingUp"])
        for before,after in zip(saved,saved[1:]):
            self.assertGreater(after["coverage"]["through"],before["coverage"]["through"])
            self.assertLessEqual(after["coverage"]["from"],before["coverage"]["through"])

    def test_collect_preserves_checkpoint_when_next_window_hits_limit(self):
        client=Fake();client.budget=3800;client.deadline=None
        original=m.run; checks=[];saved=[]
        def interrupted(*args,**kwargs):
            if checks:raise m.ScanLimit("test budget exhausted")
            checks.append(True)
            return original(*args,**kwargs)
        with patch.object(m,"run",side_effect=interrupted):
            updated=m.collect(client,EMPTY,CONFIG,NOW,saved.append)
        self.assertEqual(len(saved),2)
        self.assertEqual(updated,saved[1])
        self.assertEqual(updated["coverage"],saved[0]["coverage"])
        self.assertEqual(updated["lastSuccessfulCheck"],saved[0]["lastSuccessfulCheck"])
        self.assertEqual(updated["lastAttempt"]["status"],"incomplete")
        self.assertIn("test budget exhausted",updated["lastAttempt"]["errors"][0])
        self.assertTrue(updated["coverage"]["catchingUp"])
    def test_first_window_limit_records_failed_attempt_without_advancing_coverage(self):
        client=Fake();client.budget=3800;client.deadline=None;client.stage="discovering bills"
        baseline=m.run(client,EMPTY,CONFIG,NOW)
        snapshot=copy.deepcopy(baseline)
        saved=[]
        later=NOW+timedelta(hours=3)
        with patch.object(m,"run",side_effect=m.ScanLimit("Collection time limit reached.")):
            updated=m.collect(client,baseline,CONFIG,later,saved.append)
        self.assertEqual(baseline,snapshot)
        self.assertEqual(updated["coverage"],baseline["coverage"])
        self.assertEqual(updated["lastSuccessfulCheck"],baseline["lastSuccessfulCheck"])
        self.assertEqual(updated["records"],baseline["records"])
        self.assertEqual(updated["lastAttempt"]["checkedAt"],m.utc(later))
        self.assertEqual(updated["lastAttempt"]["status"],"incomplete")
        self.assertEqual(len(saved),1)
        self.assertNotIn("statistics",updated["lastAttempt"]["attemptedWindow"])
    def test_first_ever_failure_retains_initial_lookback_for_retry(self):
        client=Fake();client.budget=3800;client.deadline=None;client.stage="discovery"
        with patch.object(m,"run",side_effect=m.ScanLimit("Collection time limit reached.")):
            incomplete=m.collect(client,EMPTY,CONFIG,NOW,lambda s:None)
        self.assertIsNone(incomplete["coverage"])
        self.assertIsNone(incomplete["lastSuccessfulCheck"])
        recovered=m.run(client,incomplete,CONFIG,NOW+timedelta(hours=1))
        self.assertEqual(recovered["coverage"]["from"],incomplete["lastAttempt"]["attemptedWindow"]["from"])
    def test_live_snapshot_must_match_staged_bytes(self):
        staged=b'{"covered":true}'
        stale=b'{"covered":null}'
        expected=sha256(staged).hexdigest()
        def response(payload):
            mock=MagicMock()
            mock.__enter__.return_value.status=200
            mock.__enter__.return_value.url=audit.BASE+"data/monitor.json?verify="+expected
            mock.__enter__.return_value.read.return_value=payload
            return mock
        with patch.object(audit,"urlopen",side_effect=[response(stale),response(staged)]) as fetch,patch.object(audit,"sleep"):
            audit.verify_live_snapshot(expected)
            self.assertEqual(fetch.call_count,2)
        with patch.object(audit,"urlopen",side_effect=lambda *a,**k:response(stale)),patch.object(audit,"sleep"):
            with self.assertRaisesRegex(AssertionError,"never matched"):
                audit.verify_live_snapshot(expected)
    def test_missing_key(self):
        with self.assertRaisesRegex(m.MonitorError,"CONGRESS_API_KEY"):m.Client("",100)
if __name__=="__main__":unittest.main()
