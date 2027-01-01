"""Validate the static site's expected data and files using Python's standard library."""
from datetime import date
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
for path in ("index.html", "legislation.html", "assessment.html", "retirees.html", "issues.html", "monitor.html", "sources.html", "privacy.html", "sitemap.xml", "assets/styles.css", "assets/impact.css", "assets/theme.css", "assets/navigation.js", "assets/app.js", "assets/impact.js", "assets/pension-types.js", "assets/jurisdiction-treaties.js", "data/research.json", "README.md", ".nojekyll"):
    assert (root / path).is_file(), f"Missing {path}"
data = json.loads((root / "data/research.json").read_text(encoding="utf-8"))
assert data["schemaVersion"] == 1
date.fromisoformat(data["snapshot"])
sources = {x["id"] for x in data["sources"]}
assert len(sources) == len(data["sources"])
ids = set()
for item in data["issues"]:
    for field in ("id", "category", "priority", "title", "summary", "section", "impact", "recommendation", "sourceId", "status"):
        assert isinstance(item[field], str) and item[field].strip(), (item.get("id"), field)
    assert item["id"] not in ids, f"Duplicate issue ID: {item['id']}"
    ids.add(item["id"])
    assert item["priority"] in {"high", "review"}
    assert item["sourceId"] in sources
    assert f'data-filter="{item["category"]}"' in (root / "issues.html").read_text(), f"Missing category filter: {item['category']}"
for item in data["topics"]:
    assert all(item.get(k) for k in ("tag", "title", "description"))
watch_ids = set()
for item in data["impactWatch"]:
    assert all(isinstance(item.get(k), str) and item[k].strip() for k in ("id", "title", "priority", "category", "affected", "current", "example", "consequence"))
    assert item["id"] not in watch_ids and all(c.islower() or c == "-" for c in item["id"]), "Invalid/duplicate watch anchor"
    watch_ids.add(item["id"])
    assert isinstance(item["problem"], list) and len(item["problem"]) >= 2 and all(isinstance(p,str) and len(p)>80 for p in item["problem"])
    assert isinstance(item["watch"], list) and len(item["watch"]) >= 2 and all(isinstance(p,str) and len(p)>20 for p in item["watch"])
    assert "amendments" not in item, "Public impact analysis must not include draft amendment recommendations"
    assert all(question.endswith("?") for question in item["watch"]), "Monitoring questions must be neutral questions"
    assert isinstance(item["references"], list)
    for ref in item["references"]:
        assert ref["label"] and urlsplit(ref["url"]).scheme == "https" and not urlsplit(ref["url"]).username and not urlsplit(ref["url"]).password and urlsplit(ref["url"]).hostname in {"www.irs.gov","www.ssa.gov","uscode.house.gov","www.cafc.uscourts.gov","www.govinfo.gov"}, ref
    assert item["category"] in {"RBT / CBT", "FATCA / FBAR", "NIIT / investment income", "Social Security / payroll", "Foreign tax / pensions"}
    assert set(item["issueIds"]) <= ids
from monitor import PATTERNS, CODE_SECTIONS
trend_ids = set()
trend_categories = set()
for item in data["legislativeTrends"]:
    assert all(isinstance(item.get(k), str) and item[k].strip() for k in ("id","category","title","watch","cbt","rbt","financial","example"))
    assert item["id"] not in trend_ids and all(c.islower() or c == "-" for c in item["id"])
    trend_ids.add(item["id"])
    assert item["category"] not in trend_categories
    trend_categories.add(item["category"])
    assert set(item["relatedImpactIds"]) <= watch_ids
    assert len(item["references"]) >= 2
    for ref in item["references"]:
        assert ref["label"] and urlsplit(ref["url"]).scheme == "https" and not urlsplit(ref["url"]).username and not urlsplit(ref["url"]).password and urlsplit(ref["url"]).hostname in {"www.govinfo.gov","www.irs.gov","uscode.house.gov","www.whitehouse.gov","www.taxpayeradvocate.irs.gov"}
assert trend_categories == set(PATTERNS) == set(CODE_SECTIONS)
print(f"Validated {len(trend_ids)} comparative legislative-trend profiles and corresponding scanner categories.")
for item in data["researchActivity"]:
    date.fromisoformat(item["date"])
    assert item.get("title") and item.get("description")
for item in data["legislativeEvents"]:
    date.fromisoformat(item["date"])
    assert all(item.get(k) for k in ("title", "description", "status", "sourceUrl"))
    url = urlsplit(item["sourceUrl"])
    assert url.scheme == "https" and url.hostname in {"www.congress.gov","www.govinfo.gov","www.whitehouse.gov"} and not url.username and not url.password, "Official events require an allowlisted, uncredentialed HTTPS source"
print(f"Validated {len(ids)} issues, {len(data['topics'])} monitoring areas, and {len(data['legislativeEvents'])} verified event records.")
monitor=json.loads((root/"data/monitor.json").read_text(encoding="utf-8"))
assert monitor["schemaVersion"]==1
assert isinstance(monitor["records"],dict) and isinstance(monitor["events"],list)
eventids=set()
from datetime import datetime
if monitor["coverage"]:
    assert monitor["lastSuccessfulCheck"]
    datetime.fromisoformat(monitor["lastSuccessfulCheck"].replace("Z","+00:00"))
    assert monitor["coverage"]["from"]<=monitor["coverage"]["through"]
if monitor.get("lastAttempt"):
    attempt=monitor["lastAttempt"]
    assert attempt["status"] in {"complete","incomplete"}
    datetime.fromisoformat(attempt["checkedAt"].replace("Z","+00:00"))
    assert isinstance(attempt["errors"],list) and 0<=len(attempt["errors"])<=attempt["errorCount"]
    assert (attempt["status"]=="complete")==(attempt["errorCount"]==0)
if "pendingText" in monitor:
    assert isinstance(monitor["pendingText"],dict)
    for key,gap in monitor["pendingText"].items():
        assert re.fullmatch(r"(?:bill|amendment)/\d+/(?:hr|s|hjres|sjres|hconres|sconres|hres|sres|hamdt|samdt)/\d+",key)
        assert isinstance(gap["unavailableText"],list) and gap["unavailableText"]
        assert isinstance(gap["packageIds"],list)
        for entry in gap["unavailableText"]:
            assert urlsplit(entry["sourceUrl"]).hostname in {"www.congress.gov","congress.gov","www.govinfo.gov","govinfo.gov"}
        if gap["lastAttemptAt"]:datetime.fromisoformat(gap["lastAttemptAt"].replace("Z","+00:00"))
for key,record in monitor["records"].items():
    assert key==record["id"] and record["title"] and record["sourceUrl"].startswith("https://www.congress.gov/")
    assert all(isinstance(record[field],list) for field in ("actions","textVersions","unavailableText","topics"))
    for version in record["textVersions"]:
        assert len(version["sha256"])==64 and urlsplit(version["url"]).hostname in {"www.congress.gov","congress.gov","www.govinfo.gov","govinfo.gov"}
for review in monitor.get("reviewedEvents", []):
    assert review["kind"] == "verified-enactment"
    status = monitor["records"][review["recordId"]]["verifiedEnactment"]
    assert status["status"] == "Enacted" and all(review[k] == v for k, v in status.items())
    assert status["sourceUrl"].startswith("https://www.whitehouse.gov/")
    date.fromisoformat(status["sourceDate"])
for item in monitor["events"]:
    assert item["id"] not in eventids and item["recordId"] in monitor["records"]
    assert item["kind"] in {"first-observed","official-action","text-version"}
    assert urlsplit(item["sourceUrl"]).hostname in {"www.congress.gov","congress.gov","www.govinfo.gov","govinfo.gov"}
    datetime.fromisoformat(item["observedAt"].replace("Z","+00:00"))
    eventids.add(item["id"])
print(f"Validated monitoring snapshot: {len(monitor['records'])} official records, {len(eventids)} unique source observations.")

