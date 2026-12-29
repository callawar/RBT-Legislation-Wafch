"""Prepare an allowlisted Pages artifact; fingerprint and integrity-pin script/style resources."""
from base64 import b64encode
from hashlib import sha256, sha384
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("index.html","legislation.html","assessment.html","retirees.html","issues.html","monitor.html","sources.html","privacy.html")
ASSETS = ("app.js","favicon.svg","impact.css","impact.js","jurisdiction-treaties.js",
          "legacy-links.js","navigation.js","pension-rules.js","pension-types.js","styles.css","theme.css")
PUBLIC = (*PAGES,"sitemap.xml",".nojekyll",*(f"assets/{x}" for x in ASSETS),"data/research.json","data/monitor.json","data/pension-audit.json")

def fingerprint(data):
    return sha256(data).hexdigest()[:16]

def stage(dest):
    dest = Path(dest)
    if dest.exists():
        raise ValueError("Publication destination must not already exist")
    for rel in PUBLIC:
        source = ROOT / rel
        if not source.is_file() or source.is_symlink() or ROOT not in source.resolve().parents:
            raise ValueError(f"Invalid public source: {rel}")
        output = dest / rel
        output.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, output)
    # Imports are same-origin, with deterministic versions reflecting staged dependencies.
    for item in ("impact.js",):
        script = dest / "assets" / item
        text = script.read_text(encoding="utf-8")
        def import_ref(m):
            name = m.group(1)
            if name not in ASSETS:
                raise ValueError(f"Unlisted module dependency: {name}")
            return f'from "./{name}?v={fingerprint((dest/"assets"/name).read_bytes())}"'
        script.write_text(re.sub(r'from "\./([\w-]+\.js)(?:\?[^"]*)?"',import_ref,text),encoding="utf-8")
    for page in PAGES:
        f = dest / page
        def pin(m):
            tag = m.group(0)
            ref = re.search(r'(src|href)="assets/([\w.-]+)(?:\?[^"]*)?"',tag)
            if not ref or not ref.group(2).endswith((".js",".css")):
                return tag
            name=ref.group(2)
            if name not in ASSETS:
                raise ValueError(f"Unlisted page asset: {name}")
            data=(dest/"assets"/name).read_bytes()
            url=f'{ref.group(1)}="assets/{name}?v={fingerprint(data)}"'
            tag=tag[:ref.start()]+url+tag[ref.end():]
            tag=re.sub(r'\s+(?:integrity|crossorigin)="[^"]*"', "", tag)
            return tag[:-1] + ' integrity="sha384-'+b64encode(sha384(data).digest()).decode("ascii")+'" crossorigin="anonymous">'
        f.write_text(re.sub(r'<(?:script|link)\b[^>]*>',pin,f.read_text(encoding="utf-8")),encoding="utf-8")
    actual={str(p.relative_to(dest)) for p in dest.rglob("*") if p.is_file()}
    if actual != set(PUBLIC):
        raise ValueError("Publication manifest mismatch")
    print(f"PASS: staged {len(actual)} allowlisted public files with versioned script/style assets and SHA-384 integrity.")

if __name__=="__main__":
    stage(ROOT/"_site")
