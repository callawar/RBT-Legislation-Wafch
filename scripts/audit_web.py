"""Static publication safeguards and an optional read-only live header check.

Passes here do not imply GDPR, WCAG or ISO certification.
"""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote, urljoin
from base64 import b64encode
from hashlib import sha256, sha384
from os import getenv
from urllib.request import Request, urlopen
from xml.etree import ElementTree
import argparse
from time import sleep
from urllib.error import URLError
import json
import re

ROOT=Path(__file__).resolve().parents[1]
BASE="https://callawar.github.io/RBT-Legislation-Wafch/"
PAGES=("index.html","legislation.html","assessment.html","retirees.html","issues.html","monitor.html","sources.html","privacy.html")
DIRECTIVES={"default-src":"'none'","script-src":"'self'","style-src":"'self'","connect-src":"'self'","object-src":"'none'","base-uri":"'none'","form-action":"'none'","frame-src":"'none'","worker-src":"'none'"}
class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.tags=[]
        self.feed(text)
    def handle_starttag(self,tag,attrs):
        self.tags.append((tag,dict(attrs)))
    def attrs(self,tag):
        return [a for t,a in self.tags if t==tag]

def local_url(value):
    url=urlsplit(value)
    return not url.scheme and not url.netloc and not value.startswith("//")

def static():
    ids={}
    pages={}
    canonicals=set()
    descriptions=set()
    for fn in PAGES:
        p=Page((ROOT/fn).read_text(encoding="utf-8"))
        pages[fn]=p
        assert len(p.attrs("h1"))==1 and len(p.attrs("main"))==1,fn
        assert p.attrs("html")[0].get("lang")=="en",fn
        assert len(p.attrs("title"))==1,fn
        meta={a.get("name"):a.get("content") for a in p.attrs("meta") if a.get("name")}
        assert meta["referrer"]=="no-referrer",fn
        assert meta["description"] not in descriptions,fn
        descriptions.add(meta["description"])
        policies=[a["content"] for a in p.attrs("meta") if a.get("http-equiv","").lower()=="content-security-policy"]
        assert len(policies)==1,fn
        policy=dict(x.strip().split(maxsplit=1) for x in policies[0].split(";") if x.strip())
        assert all(policy[k]==v for k,v in DIRECTIVES.items()),fn
        assert "unsafe-inline" not in policies[0] and "unsafe-eval" not in policies[0],fn
        expected=BASE+("" if fn=="index.html" else fn)
        canonical=[a["href"] for a in p.attrs("link") if a.get("rel")=="canonical"]
        assert canonical==[expected],fn
        canonicals.add(expected)
        dupe=Counter(a["id"] for _,a in p.tags if a.get("id"))
        assert all(n==1 for n in dupe.values()),(fn,dupe)
        ids[fn]=set(dupe)
        assert "main-content" in ids[fn],fn
        assert any(a.get("href")=="#main-content" for a in p.attrs("a")),fn
        assert any(a.get("href")=="privacy.html" for a in p.attrs("a")),fn
        assert not p.attrs("iframe") and not p.attrs("object") and not p.attrs("embed") and not p.attrs("style"),fn
        for tag,a in p.tags:
            assert not any(k.startswith("on") for k in a) and "style" not in a,(fn,tag)
            if tag=="script":
                assert a.get("src") and local_url(a["src"]),(fn,a)
                assert (ROOT/urlsplit(a["src"]).path).is_file(),(fn,a)
            for attr in ("src","srcset","poster"):
                if attr in a:
                    assert local_url(a[attr]),(fn,tag,attr)
            if tag=="link" and a.get("rel") in {"stylesheet","icon","preload","prefetch","modulepreload"}:
                assert local_url(a["href"]) and (ROOT/urlsplit(a["href"]).path).is_file(),(fn,a)
            if tag=="a" and a.get("href"):
                assert local_url(a["href"]) or (urlsplit(a["href"]).scheme=="https" and urlsplit(a["href"]).hostname and not urlsplit(a["href"]).username and not urlsplit(a["href"]).password),(fn,a)
                if a.get("target")=="_blank":
                    assert {"noopener","noreferrer"}<=set(a.get("rel","").split()),(fn,a)
        if fn=="assessment.html":
            assert p.attrs("form")==[{"id":"impactForm","class":"impact-form assessment-form","method":"post","autocomplete":"off"}],fn
            assert all("disabled" in a for a in p.attrs("fieldset") if "data-assessment-panel" in a),fn
            assert all("disabled" in a for a in p.attrs("button") if a.get("type")=="submit"),fn
        else:
            assert not p.attrs("form"),fn
        # Controls must be associated with a visible/labelable label or an accessible name.
        label_ids={a["for"] for a in p.attrs("label") if a.get("for")}
        for a in p.attrs("select")+p.attrs("input"):
            if a.get("type") in {"checkbox","radio","hidden"}:continue
            assert a.get("id") in label_ids or a.get("aria-label") or a.get("aria-labelledby"),(fn,a)
    # The generated disclosures have runtime-tested anchors; static links must point to shipped pages/files.
    research=json.loads((ROOT/"data/research.json").read_text())
    dynamic={"sources.html":{f"watch-{x['id']}" for x in research["impactWatch"]}|{f"trend-{x['id']}" for x in research["legislativeTrends"]},"issues.html":{x["id"] for x in research["issues"]}}
    for fn,p in pages.items():
        for a in p.attrs("a"):
            href=a.get("href","")
            if not href or not local_url(href):continue
            u=urlsplit(href);target=unquote(u.path) or fn
            assert (ROOT/target).is_file(),(fn,href)
            if u.fragment and target in ids:
                assert u.fragment in ids[target] or u.fragment in dynamic.get(target,set()),(fn,href)
    for f in (ROOT/"assets").glob("*.js"):
        s=f.read_text()
        # The code must not introduce storage, analytics or outbound submission APIs.
        assert not re.search(r"\b(?:document\.cookie|localStorage|sessionStorage|indexedDB|sendBeacon|XMLHttpRequest|serviceWorker)\b",s),f
        assert not re.search(r"\b(?:eval|Function)\s*\(",s),f
    for f in (ROOT/"assets").glob("*.css"):
        assert not re.search(r"@import|url\(\s*['\"]?(?:https?:)?//",f.read_text(),re.I),f
    sitemap=ElementTree.parse(ROOT/"sitemap.xml")
    assert {x.text for x in sitemap.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}==canonicals
    print(f"PASS: {len(PAGES)} pages — CSP, referrer policy, HTTPS external URLs, local resources, labels, IDs, link targets, forms and sitemap.")

def live():
    # Host-level response headers, never cookies or sensitive header values.
    headers=("strict-transport-security","content-security-policy","x-content-type-options","x-frame-options","referrer-policy","permissions-policy")
    verified_assets={}
    for fn in PAGES:
        request=Request(BASE+fn+"?publication="+getenv("GITHUB_SHA","manual"),headers={"User-Agent":"RBT-Watch-Web-Audit/1.0","Cache-Control":"no-cache"})
        # Pages can briefly serve the prior deployment during edge propagation.
        for attempt in range(4):
            try:
                response=urlopen(request,timeout=15)
                break
            except (URLError, TimeoutError):
                if attempt==3: raise
                sleep(3)
        with response:
            assert response.status==200 and response.url.startswith(BASE),fn
            content=response.read().decode("utf-8")
            p=Page(content)
            assert any(a.get("http-equiv","").lower()=="content-security-policy" for a in p.attrs("meta")),fn
            missing=[h for h in headers if not response.headers.get(h)]
            assets=[a for a in p.attrs("script")+p.attrs("link") if a.get("src","").startswith("assets/") or a.get("rel")=="stylesheet"]
            assert all(a.get("integrity","").startswith("sha384-") and a.get("crossorigin")=="anonymous" for a in assets),f"{fn}: published script/style integrity not verified"
            assert not response.headers.get("Set-Cookie"),f"{fn}: unexpected cookie set by host"
            for a in assets:
                path=a.get("src") or a.get("href")
                assert local_url(path) and path.startswith("assets/"),(fn,path)
                asset_url=urljoin(BASE,path)
                if asset_url not in verified_assets:
                    with urlopen(Request(asset_url,headers={"User-Agent":"RBT-Watch-Web-Audit/1.0","Cache-Control":"no-cache"}),timeout=15) as asset:
                        assert asset.status==200 and asset.url.startswith(BASE),asset_url
                        verified_assets[asset_url]="sha384-"+b64encode(sha384(asset.read()).digest()).decode("ascii")
                assert verified_assets[asset_url]==a["integrity"],f"{fn}: asset integrity mismatch"

            print(f"{fn}: HTTPS 200; page CSP present; Set-Cookie present={bool(response.headers.get('Set-Cookie'))}; host header gaps={', '.join(missing) or 'none in checked set'}")
    with urlopen(Request(BASE.replace("https:","http:",1),headers={"User-Agent":"RBT-Watch-Web-Audit/1.0"}),timeout=20) as response:
        assert response.url.startswith("https://"),"HTTP did not redirect to HTTPS"
    print("PASS: all eight live pages use HTTPS, meta CSP and asset integrity; HTTP redirects to HTTPS. Missing host headers remain documented; no blanket security score claimed.")

def verify_live_snapshot(expected_sha256):
    """Compare live monitor.json to the exact bytes staged by the build job."""
    assert re.fullmatch(r"[0-9a-f]{64}",expected_sha256),"Invalid expected snapshot digest"
    live_url=BASE+"data/monitor.json?verify="+expected_sha256
    request=Request(live_url,headers={"User-Agent":"RBT-Watch-Web-Audit/1.0","Cache-Control":"no-cache"})
    for attempt in range(12):
        try:
            with urlopen(request,timeout=12) as response:
                assert response.status==200 and response.url.split("?",1)[0]==BASE+"data/monitor.json"
                actual=sha256(response.read()).hexdigest()
            if actual==expected_sha256:
                print(f"PASS: live monitor.json matches the exact staged snapshot (SHA-256 {actual}).")
                return
        except (URLError,TimeoutError):
            pass
        if attempt<11:sleep(5)
    raise AssertionError("Live monitor.json never matched the deployed snapshot digest.")

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--live",action="store_true")
    parser.add_argument("--expected-monitor-sha256",help="SHA-256 of the exact staged monitor.json")
    args=parser.parse_args()
    static()
    if args.expected_monitor_sha256:verify_live_snapshot(args.expected_monitor_sha256)
    if args.live:live()
