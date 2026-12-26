"""Validate the static site's expected data and files using Python's standard library."""
from datetime import date
import json
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
for path in ("index.html", "assets/styles.css", "assets/app.js", "data/research.json", "README.md", ".nojekyll"):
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
    assert f'data-filter="{item["category"]}"' in (root / "index.html").read_text(), f"Missing category filter: {item['category']}"
for item in data["topics"]:
    assert all(item.get(k) for k in ("tag", "title", "description"))
for item in data["researchActivity"]:
    date.fromisoformat(item["date"])
    assert item.get("title") and item.get("description")
for item in data["legislativeEvents"]:
    date.fromisoformat(item["date"])
    assert all(item.get(k) for k in ("title", "description", "status", "sourceUrl"))
    url = urlsplit(item["sourceUrl"])
    assert url.scheme == "https" and url.netloc, "Official events require an HTTPS source"
print(f"Validated {len(ids)} issues, {len(data['topics'])} monitoring areas, and {len(data['legislativeEvents'])} verified event records.")
