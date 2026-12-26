"""Incremental source monitor. API credentials are used only in HTTP headers."""
from __future__ import annotations
import argparse
import copy
import hashlib
import html
from http.client import HTTPException
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sys
import time
from datetime import datetime, timezone, timedelta
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit, urlencode, parse_qs, urlunsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler

ROOT=Path(__file__).resolve().parents[1]
CONGRESS="https://api.congress.gov/v3/"
GOVINFO="https://api.govinfo.gov/"
API_HOSTS={"api.congress.gov","api.govinfo.gov"}
SOURCE_HOSTS={"www.congress.gov","congress.gov","www.govinfo.gov","govinfo.gov"}
BILL_TYPES={"hr":"house-bill","s":"senate-bill","hjres":"house-joint-resolution","sjres":"senate-joint-resolution","hconres":"house-concurrent-resolution","sconres":"senate-concurrent-resolution","hres":"house-resolution","sres":"senate-resolution"}
AMEND_TYPES={"hamdt":"house-amendment","samdt":"senate-amendment"}
PATTERNS={
 "RBT / CBT":r"residence[-\s]+based (?:income )?tax|citizenship[-\s]+based tax|nonresident citizens? of the united states|americans? abroad|citizens? (?:residing|living) abroad|certificate of nonresidence|section 911\b|section 877a\b",
 "FATCA / FBAR":r"foreign account tax compliance act|\bFATCA\b|\bFBAR\b|foreign bank and financial accounts|foreign financial institutions|section 147[1-4]\b|section 6038d\b|31\s+u\.?s\.?c\.?\s+5314\b",
 "NIIT / investment income":r"net investment income|\bNIIT\b|section\s+1411\b|(?:investment income|capital gains).{0,70}(?:surtax|additional tax)",
 "Social Security / payroll":r"social security (?:act|benefits|tax|financ|trust fund)|old[-\s]age,? survivors|self[-\s]employment tax|payroll tax|taxable wage (?:base|cap)|contribution and benefit base|section\s+86\b|section\s+1401\b|section\s+3101\b|section\s+3111\b",
 "Foreign tax / pensions":r"foreign tax credit|double taxation|foreign retirement plans?|foreign pensions?|foreign income tax|tax treaty|income tax treaty|section\s+901\b|section\s+904\b"
}
RX={k:re.compile(v,re.I) for k,v in PATTERNS.items()}
MAX_DOC=16*1024*1024
TRANSIENT_HTTP={408,429,500,502,503,504,520,521,522,523,524}

class MonitorError(Exception): pass
class Missing(MonitorError): pass
class SourceUnavailable(MonitorError): pass

def utc(dt): return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
def parse_utc(s): return datetime.fromisoformat(s.replace("Z","+00:00"))
def digest(value): return hashlib.sha256(json.dumps(value,ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()).hexdigest()
def norm(s): return re.sub(r"\s+"," ",str(s or "")).strip()
def title_key(s): return re.sub(r"[^a-z0-9]+"," ",str(s or "").lower()).strip()
def safeurl(url, hosts):
    p=urlsplit(url)
    if p.scheme!="https" or p.hostname not in hosts or p.username or p.password or p.port not in (None,443): raise MonitorError("Unapproved source URL")
    # Do not store authentication material or arbitrary query strings in public records.
    return urlunsplit((p.scheme,p.netloc,p.path,"",""))

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl): return None

class Client:
    def __init__(self,key,budget):
        if not key or not key.strip(): raise MonitorError("CONGRESS_API_KEY is missing; configure the repository Actions secret.")
        self.key=key.strip(); self.budget=budget; self.requests=0; self.opener=build_opener(NoRedirect()); self.stage="initialization"; self.last_operation="none"
    def read(self,url,params=None,api=False,allow_missing=False):
        expected=API_HOSTS if api else SOURCE_HOSTS
        base=safeurl(url,expected)
        host=urlsplit(base).hostname
        self.last_operation=f"{'API' if api else 'public text'} request to {host}"
        if params: base += "?"+urlencode(params)
        attempts=4 if api else 2
        for trial in range(attempts):
            self.requests+=1
            if self.requests>self.budget: raise MonitorError("Request budget exhausted; no scan cursor was advanced.")
            if self.requests==1 or self.requests%25==0:
                print(f"Collection progress: {self.requests} requests; {self.stage}; {self.last_operation}.",flush=True)
            headers={"User-Agent":"RBT-Legislation-Watch/1.0 (public legislative research)","Accept":"application/json" if api else "text/html,application/xml,text/plain"}
            if api: headers["X-Api-Key"]=self.key
            try:
                with self.opener.open(Request(base,headers=headers),timeout=30 if api else 12) as resp:
                    payload=resp.read(MAX_DOC+1)
                    if len(payload)>MAX_DOC: raise SourceUnavailable("Source document exceeds size limit.")
                    return payload
            except HTTPError as e:
                code=e.code
                if code==404 and allow_missing: raise Missing("Official record or text is unavailable.") from None
                if code in (401,403) and api: raise MonitorError("API authentication or permission denied; verify the GitHub secret.") from None
                if code in TRANSIENT_HTTP and trial<attempts-1:
                    retry=e.headers.get("Retry-After","")
                    time.sleep(min(60,int(retry)) if retry.isdigit() else 2**(trial+1)); continue
                if not api and (code in TRANSIENT_HTTP or code in (403,404,405,410,451)): raise SourceUnavailable("Official text unavailable in machine-readable format.") from None
                if not api and code in (301,302,303,307,308):
                    # A redirected document is marked unavailable rather than allowing credential-bearing redirects.
                    raise SourceUnavailable("Official text redirects; use the official source link for manual review.") from None
                raise MonitorError(f"Official source returned HTTP {code}; scan stopped without advancing cursor.") from None
            except (URLError,TimeoutError,ConnectionError,HTTPException):
                if trial<attempts-1: time.sleep(2**(trial+1)); continue
                if not api:
                    raise SourceUnavailable("Official text connection failed; manual review required.") from None
                raise MonitorError("Official API connection failed; scan stopped without advancing cursor.") from None
        raise MonitorError("Official source request failed.")
    def json(self,path,params=None,gov=False,allow_missing=False):
        try: return json.loads(self.read((GOVINFO if gov else CONGRESS)+path,params,True,allow_missing))
        except json.JSONDecodeError: raise MonitorError("Invalid JSON returned by official API.") from None
    def list(self,path,field,params=None,allow_missing=False):
        params=dict(params or {}); offset=0
        while True:
            p=self.json(path,{**params,"format":"json","limit":250,"offset":offset},allow_missing=allow_missing)
            rows=p.get(field)
            if rows is None and p.get("pagination",{}).get("count")==0: rows=[]
            if not isinstance(rows,list): raise MonitorError(f"API response missing {field} list.")
            yield from rows
            pagination=p.get("pagination",{})
            nxt=pagination.get("next")
            if not nxt:
                count=pagination.get("count")
                if isinstance(count,int) and offset+len(rows)<count: raise MonitorError("Incomplete API pagination.")
                return
            if not rows: raise MonitorError("API pagination returned an empty intermediate page.")
            offset+=len(rows)
    def gov_packages(self,start,end):
        token="*"; seen=set()
        while token:
            if token in seen: raise MonitorError("GovInfo pagination loop.")
            seen.add(token)
            p=self.json(f"collections/BILLS/{utc(start)}/{utc(end)}",{"pageSize":1000,"offsetMark":token},gov=True)
            if not isinstance(p.get("packages"),list): raise MonitorError("GovInfo package list missing.")
            yield from p["packages"]
            nxt=p.get("nextPage")
            if not nxt: return
            safeurl(nxt,{"api.govinfo.gov"})
            token=parse_qs(urlsplit(nxt).query).get("offsetMark",[None])[0]
            if not token: raise MonitorError("GovInfo next page marker missing.")

class TextParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True);self.parts=[];self.skip=0
    def handle_starttag(self,t,attrs):
        if t.lower() in ("script","style","head"): self.skip+=1
    def handle_endtag(self,t):
        if t.lower() in ("script","style","head") and self.skip: self.skip-=1
        if not self.skip:self.parts.append(" ")
    def handle_data(self,data):
        if not self.skip:self.parts.append(data)
def parse_document(payload):
    if payload[:4]==b"%PDF": raise SourceUnavailable("PDF-only text needs manual review.")
    text=payload.decode("utf-8",errors="replace")
    if "<" in text[:2000]:
        p=TextParser();p.feed(text);text=" ".join(p.parts)
    return norm(html.unescape(text))
# Exact normalized statutory comparison from the short-title clause through document end.
# Verified against the official GPO introduced House text, Dec. 16, 2026.
HOUSE_BODY_SHA256="a3aaf0efb856969d9120e6b051a78c9cad87fe0ee0d8f461794cd197282e8d49"
def house_body_match(content):
    normalized=re.sub(r"[^a-z0-9]","",content.lower())
    start=normalized.find("thisactmaybecitedas")
    return start>=0 and hashlib.sha256(normalized[start:].encode()).hexdigest()==HOUSE_BODY_SHA256

def matches(text):
    result=[]
    for category,rx in RX.items():
        m=rx.search(text)
        if m: result.append({"topic":category,"phrase":m.group(0)[:150],"context":text[max(0,m.start()-80):m.end()+90]})
    return result
def rid(kind,row):
    try:
        c=int(row["congress"]); t=str(row["type"]).lower(); n=int(row["number"])
    except (KeyError,ValueError,TypeError): raise MonitorError("Unexpected congressional identifier.") from None
    if t not in (BILL_TYPES if kind=="bill" else AMEND_TYPES): raise MonitorError("Unsupported congressional identifier type.")
    return f"{kind}/{c}/{t}/{n}"
def display_id(key):
    kind,c,t,n=key.split("/")
    name={"hr":"H.R.","s":"S.","hjres":"H.J.Res.","sjres":"S.J.Res.","hconres":"H.Con.Res.","sconres":"S.Con.Res.","hres":"H.Res.","sres":"S.Res.","hamdt":"H.Amdt.","samdt":"S.Amdt."}[t]
    return f"{name} {n} ({c}th Congress)"
def record_url(key):
    kind,c,t,n=key.split("/")
    return f"https://www.congress.gov/{'bill' if kind=='bill' else 'amendment'}/{c}th-congress/{(BILL_TYPES if kind=='bill' else AMEND_TYPES)[t]}/{n}"
def current_congress(now):
    # A new Congress begins on January 3 of each odd-numbered year; use UTC date as a screening boundary.
    yr=now.year-(1 if now.year%2==0 or (now.month,now.day)<(1,3) else 0)
    if yr%2==0: yr-=1
    return (yr-1789)//2+1
def row_title(kind,detail):
    return norm(detail.get("title") or detail.get("description") or detail.get("purpose") or display_id(rid(kind,detail)))
def scan_text(client,key,gpackages):
    versions=[]; unavailable=[]
    try: raw=list(client.list(key+"/text","textVersions",allow_missing=True))
    except Missing: raw=[]
    # GovInfo's independent modified-date feed identifies text-only changes.
    for pkg in sorted(gpackages):
        url=f"https://www.govinfo.gov/content/pkg/{pkg}/html/{pkg}.htm"
        raw.append({"type":"GovInfo package "+pkg,"date":None,"formats":[{"type":"Formatted Text","url":url}],"packageId":pkg})
    for v in raw:
        formats=v.get("formats") or []; options=[]
        for f in formats:
            t=str(f.get("type","")).lower()
            try: u=safeurl(f.get("url",""),SOURCE_HOSTS)
            except (MonitorError,ValueError,TypeError): continue
            if "pdf" not in t and not u.lower().endswith(".pdf"): options.append((0 if "xml" in t else 1,u))
        label=norm(v.get("type") or "Text version"); d=str(v.get("date") or "")[:10] or None
        found=False
        for _,url in sorted(options):
            try: content=parse_document(client.read(url,allow_missing=True))
            except (Missing,SourceUnavailable): continue
            if not content: continue
            versions.append({"type":label,"date":d,"url":url,"sha256":hashlib.sha256(content.encode()).hexdigest(),"matches":matches(content),"packageId":v.get("packageId"),**({"matchesReviewedHouseBody":house_body_match(content)} if key in {"bill/119/hr/11496","bill/119/s/5999"} else {})})
            found=True;break
        if not found: unavailable.append({"type":label,"date":d,"sourceUrl":options[0][1] if options else record_url(key)})
    if not raw: unavailable.append({"type":"Official text has not been supplied","date":None,"sourceUrl":record_url(key)})
    return sorted(versions,key=lambda v:(v["date"] or "",v["type"],v["url"])),unavailable
def action_rows(client,key):
    result=[]
    for a in client.list(key+"/actions","actions"):
        d=str(a.get("actionDate") or "")[:10]
        if not d or not a.get("text"): continue
        result.append({"date":d,"time":a.get("actionTime"),"type":norm(a.get("type") or "Official action"),"text":norm(a["text"]),"code":a.get("actionCode")})
    return sorted({digest(a):a for a in result}.values(),key=lambda a:(a["date"],a["time"] or "",a["text"]))
def event(key,kind,source_date,title,description,url,previous,current,observed):
    identifier=digest({"record":key,"kind":kind,"current":current,"sourceDate":source_date})
    return {"id":identifier,"recordId":key,"kind":kind,"sourceDate":source_date,"observedAt":utc(observed),"title":title,"description":description,"sourceUrl":url,"previous":previous,"current":current,"reviewStatus":"Official source record; legal relevance and practical effect require review."}
def run(client,old,config,now,*,allow_partial=False):
    state=copy.deepcopy(old); records=state["records"]; events={e["id"]:e for e in state["events"]}; cc=current_congress(now)
    initial=not state.get("coverage")
    last=parse_utc(state["coverage"]["through"]) if not initial else (parse_utc(state["lastAttempt"]["attemptedWindow"]["from"]) if state.get("lastAttempt") else now-timedelta(days=config["initialLookbackDays"]))
    start=last-timedelta(hours=config["overlapHours"]) if not initial else last
    end=min(now,last+timedelta(hours=config["maximumWindowHours"]))
    if end<=start: raise MonitorError("Invalid scan cursor.")
    params={"fromDateTime":utc(start),"toDateTime":utc(end)}
    rows={}; packages={}; failures=[]
    def failed(exc):
        if not allow_partial or (isinstance(exc,MonitorError) and ("API authentication" in str(exc) or "Request budget exhausted" in str(exc))):
            raise exc
        diagnostic=str(exc) if isinstance(exc,MonitorError) else f"Unexpected {type(exc).__name__}."
        msg=f"{client.stage}: {diagnostic}"
        failures.append(msg)
        print("Incomplete collection: "+msg,flush=True)
    # Query separately so an unavailable historical list does not discard
    # independently verified records from other collections.
    for c in (cc,cc-1):
        for kind,field in (("bill","bills"),("amendment","amendments")):
            client.stage=f"discovering {kind} records in Congress {c}"
            try:
                for row in client.list(f"{kind}/{c}",field,params):
                    rows[rid(kind,row)]=row
            except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
                failed(exc)
    client.stage="discovering GovInfo bill packages"
    try:
        for row in client.gov_packages(start,end):
            pkg=row.get("packageId",""); m=re.fullmatch(r"BILLS-(\d+)(hr|s|hjres|sjres|hconres|sconres|hres|sres)(\d+)[a-z]+",pkg,re.I)
            if m and int(m[1]) in {cc,cc-1}:
                key=f"bill/{m[1]}/{m[2].lower()}/{m[3]}"; packages.setdefault(key,set()).add(pkg); rows.setdefault(key,{})
    except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
        failed(exc)
    # Poll already-followed records even if absent from a changed-record list.
    for key in records:
        if int(key.split("/")[1]) in {cc,cc-1}:rows.setdefault(key,{})
    for pin in (config["candidate"],config["knownPriorBill"],config.get("senateCompanion")):
        if pin: rows.setdefault(pin["id"],{})
    stats={"billRecordsScreened":0,"amendmentRecordsScreened":0,"textVersionsScreened":0,"recordsWithUnavailableText":0,"recordsMatched":0,"govInfoPackages":sum(map(len,packages.values()))}
    print(f"Discovery complete: {len(rows)} candidate records, {sum(map(len,packages.values()))} GovInfo packages.",flush=True)
    pins={p["id"] for p in (config["candidate"],config["knownPriorBill"],config.get("senateCompanion")) if p}
    for key,row in sorted(rows.items(),key=lambda item:(item[0] not in pins,item[0])):
        client.stage=f"retrieving official detail for {key}"
        kind=key.split("/")[0]; is_candidate=key==config["candidate"]["id"]; is_prior=key==config["knownPriorBill"]["id"]
        try:
            detail=client.json(key,{"format":"json"},allow_missing=key in pins or bool(packages.get(key))).get(kind)
            if not isinstance(detail,dict):raise MonitorError("Official detail record missing.")
            if rid(kind,detail)!=key: raise MonitorError("Official identifier mismatch.")
            title=row_title(kind,detail)
        except Missing:
            if is_candidate:state["candidate"]={"status":"official-record-not-found","identifier":key}
            if packages.get(key):
                failed(MonitorError("Congress.gov has not yet indexed a GovInfo bill package; retry the window."))
            continue
        except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
            failed(exc)
            continue
        metadata_match=matches(norm(" ".join(str(detail.get(k) or "") for k in ("title","description","purpose"))))
        expected=(config["candidate"] if is_candidate else config["knownPriorBill"] if is_prior else config.get("senateCompanion",{}) if key==config.get("senateCompanion",{}).get("id") else {}).get("expectedTitle")
        named_match=bool(expected and title_key(title).removesuffix(" of 2026").removesuffix(" of 2024")==title_key(expected))
        if is_candidate:state["candidate"]={"status":"title-confirmed" if named_match else "title-mismatch","identifier":key,"officialTitle":title,"sourceUrl":record_url(key)}
        previous=records.get(key)
        client.stage=f"screening text for {key}"
        try:
            versions,unavailable=scan_text(client,key,packages.get(key,set()))
        except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
            failed(exc)
            versions=copy.deepcopy(previous["textVersions"]) if previous else []
            unavailable=[{"type":"Text-version check incomplete; manual review required","date":None,"sourceUrl":record_url(key)}]
        stats["billRecordsScreened" if kind=="bill" else "amendmentRecordsScreened"]+=1
        stats["textVersionsScreened"]+=len(versions)
        stats["recordsWithUnavailableText"]+=bool(unavailable)
        topics=sorted({m["topic"] for m in metadata_match}|{m["topic"] for v in versions for m in v["matches"]})
        parent=None
        if kind=="amendment" and isinstance(detail.get("amendedBill"),dict):
            try: parent=rid("bill",detail["amendedBill"])
            except MonitorError: pass
        if not (topics or named_match or previous or parent in records):continue
        stats["recordsMatched"]+=1
        client.stage=f"retrieving official actions for {key}"
        try:
            actions=action_rows(client,key)
        except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
            failed(exc)
            actions=copy.deepcopy(previous["actions"]) if previous else []
        latest=detail.get("latestAction") or {}
        rec={"id":key,"identifier":display_id(key),"kind":kind,"title":title,"sourceUrl":record_url(key),"introducedDate":str(detail.get("introducedDate") or detail.get("submittedDate") or "")[:10] or None,"latestAction":{"date":latest.get("actionDate"),"text":norm(latest.get("text"))},"topics":topics,"metadataMatches":metadata_match,"textVersions":versions,"unavailableText":unavailable,"actions":actions,"parentBill":parent}
        # Keep older independently indexed GovInfo versions that were not in this window.
        if previous:
            oldv={(v["url"],v["type"]):v for v in previous["textVersions"] if v.get("packageId")}
            for v in versions:oldv.pop((v["url"],v["type"]),None)
            rec["textVersions"]=sorted(versions+list(oldv.values()),key=lambda v:(v["date"] or "",v["type"],v["url"]))
            rec["topics"]=sorted(set(topics)|{m["topic"] for v in rec["textVersions"] for m in v["matches"]})
        if not previous:
            change=event(key,"first-observed",rec["introducedDate"],title,"Newly tracked official record (initial observation, not a claim of new introduction).",rec["sourceUrl"],None,{"id":key},now)
            events.setdefault(change["id"],change)
        else:
            prior_actions={digest(a) for a in previous["actions"]}
            for a in actions:
                if digest(a) not in prior_actions:
                    change=event(key,"official-action",a["date"],title,a["text"],rec["sourceUrl"],previous["latestAction"],a,now);events.setdefault(change["id"],change)
            prior_text={(v["url"],v["type"]):v for v in previous["textVersions"]}
            for v in rec["textVersions"]:
                before=prior_text.get((v["url"],v["type"]))
                if before and before["sha256"]==v["sha256"]:continue
                change=event(key,"text-version",v["date"],title,"Newly observed or changed official text version. Compare the linked text and prior version; legal effect requires review.",v["url"],{"sha256":before["sha256"],"url":before["url"]} if before else None,{"sha256":v["sha256"],"url":v["url"],"type":v["type"],"topics":[m["topic"] for m in v["matches"]]},now);events.setdefault(change["id"],change)
        records[key]=rec
    state["events"]=sorted(events.values(),key=lambda e:(e["observedAt"],e["id"]),reverse=True)
    attempted={"from":utc(start),"through":utc(end),"congresses":sorted({cc,cc-1}),"statistics":stats,"requestCount":client.requests,"initialLookbackDays":config["initialLookbackDays"],"catchingUp":end<now-timedelta(minutes=5)}
    state["lastAttempt"]={"checkedAt":utc(now),"status":"incomplete" if failures else "complete","errorCount":len(failures),"errors":failures[:20],"attemptedWindow":attempted}
    if not failures:
        state["coverage"]=attempted
        state["lastSuccessfulCheck"]=utc(now)
    return state

def main():
    parser=argparse.ArgumentParser();parser.add_argument("--data",type=Path,default=ROOT/"data/monitor.json");parser.add_argument("--config",type=Path,default=ROOT/"data/monitor-config.json");parser.add_argument("--dry-run",action="store_true");args=parser.parse_args()
    client=None
    try:
        old=json.loads(args.data.read_text());config=json.loads(args.config.read_text());client=Client(os.environ.get("CONGRESS_API_KEY",""),config["requestBudget"])
        updated=run(client,old,config,datetime.now(timezone.utc),allow_partial=True)
        if not args.dry_run:
            temp=args.data.with_suffix(".tmp");temp.write_text(json.dumps(updated,indent=2,ensure_ascii=False)+"\n");temp.replace(args.data)
        attempt=updated["lastAttempt"]; window=attempt["attemptedWindow"]
        if attempt["status"]=="incomplete":
            print(f"::warning::Incomplete monitoring scan: {attempt['errorCount']} source checks failed. Coverage cursor unchanged; validated observations and explicit limitations saved.")
        else:
            print(f"Completed scan: {window['through']}; {len(updated['records'])} monitored records; {len(updated['events'])} archived observations; {window['statistics']['recordsWithUnavailableText']} records with unavailable text.")
        print(f"Snapshot: {attempt['status']}; {len(updated['records'])} monitored records; {len(updated['events'])} archived observations; {window['requestCount']} requests.",flush=True)
    except (MonitorError,ValueError,KeyError,TypeError,OSError) as e:
        # Never print request URLs, headers, API responses or secret values.
        # Only controlled labels and the exception class are reported, never arbitrary exception text.
        message=str(e) if isinstance(e,MonitorError) else f"unexpected {type(e).__name__}; prior published results preserved."
        where=f" Stage: {client.stage}; {client.last_operation}; {client.requests} requests." if client else ""
        print("Monitoring failed: "+message+where,file=sys.stderr,flush=True);return 1
    return 0
if __name__=="__main__": raise SystemExit(main())
