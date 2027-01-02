"""Incremental source monitor. API credentials are used only in HTTP headers."""
from __future__ import annotations
import argparse
import subprocess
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
 "RBT / CBT":r"residence[-\s]+based (?:income )?tax|citizenship[-\s]+based tax|nonresident citizens? of the united states|americans? abroad|citizens? (?:residing|living) abroad|certificate of nonresidence|foreign earned income (?:exclusion|excluded)|foreign housing (?:exclusion|deduction)|expatriation tax|covered expatriate|individual income tax (?:rate|surtax|bracket)|income tax (?:on|for) individuals|alternative minimum tax (?:on individuals|for individuals|exemption)|(?:surtax|additional tax) on (?:modified )?adjusted gross income",
 "FATCA / FBAR":r"foreign account tax compliance act|\bFATCA\b|\bFBAR\b|foreign bank and financial account(?:s| reporting)|foreign information return penalties|foreign financial institutions|foreign (?:gift|trust|asset|account) (?:reporting|information return|disclosure|penalt(?:y|ies))|specified foreign financial assets|\bforms?\s+(?:3520-A|8938)\b",
 "NIIT / investment income":r"net investment income|\bNIIT\b|tax on unearned income|unearned income (?:tax|surtax|medicare contribution)|(?:investment income|capital gains|unearned income).{0,75}(?:surtax|additional tax|medicare contribution)|(?:surtax|additional tax).{0,75}(?:investment income|unearned income|capital gains)",
 "Social Security / payroll":r"social security (?:benefits|tax|financ|trust fund)|old[-\s]age,? survivors|self[-\s]+employment (?:tax|income)|payroll tax|taxable wage (?:base|cap)|contribution and benefit base|totalization agreement|social security benefits.{0,60}(?:tax|withhold)",
 "Foreign tax / pensions":r"foreign tax credit|double taxation|foreign retirement plans?|foreign pensions?|foreign income tax|income tax treat(?:y|ies)|tax treat(?:y|ies)|foreign social (?:security|insurance)|treaty saving clause|(?:foreign|overseas) (?:annuit(?:y|ies)|occupational pension|government pension|deferred compensation)",
 "Capital gains / asset transfers":r"capital gains? (?:tax|rate|exclusion|inclusion)|(?:taxation|tax rate|rate of tax) (?:of|on) capital gains|tax (?:on|rate on) (?:long[-\s]term )?capital gains|principal residence.{0,70}(?:gain|sale|exclusion)|foreign currency (?:gains?|losses?|transactions?)|foreign real property|foreign real estate|deemed sale|mark[-\s]to[-\s]market (?:tax|gain|assessment)|foreign investment in real property tax act|\bFIRPTA\b",
 "Foreign business / investments":r"passive foreign investment compan(?:y|ies)|\bPFIC\b|controlled foreign corporations?|\bGILTI\b|global intangible low[-\s]taxed income|net CFC tested income|subpart F income|foreign (?:grantor |nongrantor )?trusts?|foreign (?:corporate|corporation|company) ownership|section 951A of the Internal Revenue Code",
 "Households / estate and gift":r"estate (?:and gift )?tax (?:rate|exemption|exclusion|credit|liability)|(?:increase|decrease|repeal|reduce|raise|eliminate).{0,40}(?:estate|gift) tax|gift tax (?:rate|exemption|exclusion|credit|liability)|generation[-\s]skipping transfer tax|noncitizen spouse|non[-\s]citizen spouse|nonresident (?:alien )?spouse|(?:citizens?|taxpayers?) (?:living|residing) abroad.{0,90}(?:dependen(?:t|cy)|child tax credit|filing status)|(?:dependent|child tax credit|filing status).{0,90}(?:citizens?|taxpayers?) (?:living|residing) abroad"
}
CODE_SECTIONS={
 "RBT / CBT":r"900[a-c]?|911|877a|1\s*\([a-dj]\)|55|63",
 "FATCA / FBAR":r"147[1-4]|6038[a-d]?|6039f|6046a?|6048|6677|6752",
 "NIIT / investment income":r"1411",
 "Social Security / payroll":r"86|140[12]|310[12]|3111|3121|871\s*\(a\)\s*\(3\)",
 "Foreign tax / pensions":r"894|901|904|402\s*\(b\)",
 "Capital gains / asset transfers":r"1\s*\(h\)|121|865|897|988|1445",
 "Foreign business / investments":r"951a?|956|962|1248|129[1-8]",
 "Households / estate and gift":r"152|6013|2001|2010|2501|2511|2523|2601"
}
RX={k:re.compile(v,re.I) for k,v in PATTERNS.items()}
# Match the actual IRC citation, rather than identically numbered provisions of another law.
CODE_RX={k:re.compile(r"(?:\b26\s*U\.?\s*S\.?\s*C\.?\s*(?:§\s*)?(?:"+v+r")(?![a-z0-9])|\b(?:section|sec\.|§)\s*(?:"+v+r")(?![a-z0-9])(?:\s*\([a-z0-9]+\))*\s+of\s+(?:the\s+)?(?:Internal Revenue Code(?: of 1986)?|title\s+26))",re.I) for k,v in CODE_SECTIONS.items()}
PINS_EXTRA={"bill/119/s/5922":["NIIT / investment income","Social Security / payroll"],"bill/119/hr/11373":["RBT / CBT","FATCA / FBAR","Foreign tax / pensions"],"bill/119/hr/11496":["RBT / CBT","FATCA / FBAR","NIIT / investment income","Social Security / payroll","Foreign tax / pensions"]}
SCREENING_VERSION=3
MAX_DOC=16*1024*1024
TRANSIENT_HTTP={408,429,500,502,503,504,520,521,522,523,524}

class MonitorError(Exception): pass
class ScanLimit(MonitorError): pass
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
    def __init__(self,key,budget,deadline=None):
        if not key or not key.strip(): raise MonitorError("CONGRESS_API_KEY is missing; configure the repository Actions secret.")
        self.key=key.strip(); self.budget=budget; self.deadline=deadline; self.requests=0; self.opener=build_opener(NoRedirect()); self.stage="initialization"; self.last_operation="none"
    def read(self,url,params=None,api=False,allow_missing=False):
        expected=API_HOSTS if api else SOURCE_HOSTS
        base=safeurl(url,expected)
        host=urlsplit(base).hostname
        self.last_operation=f"{'API' if api else 'public text'} request to {host}"
        if params: base += "?"+urlencode(params)
        attempts=4 if api else 2
        for trial in range(attempts):
            if self.deadline is not None and time.monotonic()>=self.deadline: raise ScanLimit("Collection time limit reached; incomplete window was not advanced.")
            if self.requests>=self.budget: raise ScanLimit("Request budget exhausted; incomplete window was not advanced.")
            self.requests+=1
            if self.requests==1 or self.requests%25==0:
                print(f"Collection progress: {self.requests} requests; {self.stage}; {self.last_operation}.",flush=True)
            headers={"User-Agent":"RBT-Legislation-Watch/1.0 (public legislative research)","Accept":"application/json" if api else "application/pdf" if base.endswith(".pdf") else "text/html,application/xml,text/plain"}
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
                if not api and (code in TRANSIENT_HTTP or code in (403,404,405,410,451)): raise SourceUnavailable(f"http-{code}") from None
                if not api and code in (301,302,303,307,308):
                    # A redirected document is marked unavailable rather than allowing credential-bearing redirects.
                    target=urlsplit(e.headers.get("Location",""))
                    missing=target.hostname in (None,"www.govinfo.gov","govinfo.gov") and target.path.lower().rstrip("/") in ("/error","/error/404","/app/error","/app/error/404","/notfound","/404")
                    raise SourceUnavailable("missing-redirect" if missing else f"redirect-{code}") from None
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
# Section fingerprints of the operative GPO introduced House body (sections 1–5).
# The complete normalized text was independently verified against the supplied copy.
HOUSE_SECTION_HEADS=['thisactmaybecitedas', 'sec2establishmentofelectiveresidencebasedincometax', 'sec3authoritytoestablishvoluntarycomplianceprogram', 'sec4coordinationofcertificatesofnonresidence', 'sec5participatingforeignfinancialinstitutions']
HOUSE_END='entsatisfiessuchrequirementatalltimesduringsuchperiodwithoutregardtowhethersuchrequirementisincludedinsuchagreement'
HOUSE_SECTION_HASHES=['9b9d30650715ba11f1323766ffe680507ad08179c5cf997a93f51e859e10ddb0', '18a1b1c4b3e1f11bc50c3959ded3713c573b5fbba8c7432a42c796bd91c9feb9', '51ac72717b348d56711ed97f7851ee6c784034e50a59844836ccafabb8f99fc3', '633ae4d593c67ab2840a308a5f0828507b57779aa052672d885a3244cce222d4', '3ea2c5b78ca413274a6581138504466d3afd68a7190239d1c9a548e32d7825b5']
def house_body_comparison(content):
    normalized=re.sub(r"[^a-z0-9]","",content.lower())
    # Reject partial or reordered text; comparison failure is not evidence of a change.
    bounds=[]; pos=0
    for head in HOUSE_SECTION_HEADS:
        i=normalized.find(head,pos)
        if i<0:return {"status":"inconclusive-format-or-heading","sections":[]}
        bounds.append(i);pos=i+len(head)
    tail=normalized.find(HOUSE_END,pos)
    if tail<0:return {"status":"inconclusive-ending","sections":[]}
    end=tail+len(HOUSE_END)
    # Unknown trailing text might be a substantive addition; do not silently drop it.
    if normalized[end:] not in ("","end","endofbill","endofdocument","all"):
        return {"status":"inconclusive-trailing-text","sections":[]}
    bounds.append(end)
    sections=[{"section":i+1,"matches":hashlib.sha256(normalized[a:b].encode()).hexdigest()==HOUSE_SECTION_HASHES[i]} for i,(a,b) in enumerate(zip(bounds,bounds[1:]))]
    return {"status":"normalized-match" if all(x["matches"] for x in sections) else "section-fingerprint-difference-review-required","sections":sections}

def matches(text):
    result=[]
    for category,rx in RX.items():
        candidates=[m for m in [rx.search(text),CODE_RX[category].search(text)] if m]
        if candidates:
            m=min(candidates,key=lambda x:x.start())
            result.append({"topic":category,"phrase":m.group(0)[:150],"context":text[max(0,m.start()-100):m.end()+100]})
    fbar=re.search(r"\b(?:31\s*U\.?\s*S\.?\s*C\.?\s*(?:§\s*)?5314|section\s+5314\s+of\s+title\s+31)\b",text,re.I)
    if fbar and not any(m["topic"]=="FATCA / FBAR" for m in result):
        result.append({"topic":"FATCA / FBAR","phrase":fbar.group(0),"context":text[max(0,fbar.start()-100):fbar.end()+100]})
    # Totalization treaties and Social Security contributions are also governed outside Title 26.
    totalization=re.search(r"\b(?:42\s*U\.?\s*S\.?\s*C\.?\s*(?:§\s*)?433|section\s+233\s+of\s+the\s+Social Security Act)\b",text,re.I)
    if totalization and not any(m["topic"]=="Social Security / payroll" for m in result):
        result.append({"topic":"Social Security / payroll","phrase":totalization.group(0),"context":text[max(0,totalization.start()-100):totalization.end()+100]})
    return result

def retained_matches(previous):
    # Old versions may only have excerpts. Re-screen stored contexts; retain raw
    # original source history in prior commits and the downloadable observations.
    reviewed=[]
    for item in previous:
        for match in matches(item.get("context") or item.get("phrase") or ""):
            if match["topic"]==item["topic"]:reviewed.append(match)
    return reviewed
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
    # U.S. Const. amend. XX, § 1: noon on January 3, Eastern Standard Time.
    now=now.astimezone(timezone.utc)
    yr=now.year if now.year%2 else now.year-1
    if now<datetime(yr,1,3,17,tzinfo=timezone.utc): yr-=2
    return (yr-1789)//2+1
def row_title(kind,detail):
    return norm(detail.get("title") or detail.get("description") or detail.get("purpose") or display_id(rid(kind,detail)))
# For a missing version list, the incremental BILLS feed alone cannot tell
# whether GovInfo already published a package outside the discovery window.
def bill_packages(client,key,checks):
    _,c,t,n=key.split("/")
    stem=c+t+n
    status="BILLSTATUS-"+stem
    found=set()
    try:
        data=client.json("related/"+status+"/BILLS",gov=True,allow_missing=True)
        if not isinstance(data.get("results"),list): raise SourceUnavailable()
        for item in data["results"]:
            pkg=item.get("packageId","")
            if re.fullmatch("BILLS-"+stem+"[a-z]+",pkg):found.add(pkg)
        checks["govInfoRelated"]=sorted(found)
    except Missing: checks["govInfoRelated"]="not-listed"
    except ScanLimit:raise
    except MonitorError as exc:
        if "authentication" in str(exc):raise
        checks["govInfoRelated"]="lookup-failed"
    if not found:
        pkg="BILLS-"+stem+("ih" if t.startswith("h") else "is")
        if package_exists(client,pkg,checks):found.add(pkg)
    return found

def package_exists(client,pkg,checks):
    try:
        data=client.json("packages/"+pkg+"/summary",gov=True,allow_missing=True)
        if data.get("packageId")!=pkg:raise SourceUnavailable()
        checks[pkg]="listed"
        return True
    except Missing:checks[pkg]="not-listed"
    except ScanLimit:raise
    except MonitorError as exc:
        if "authentication" in str(exc):raise
        checks[pkg]="lookup-failed"
    return False

def law_package(detail,c,formats):
    # Never infer a public-law number from a related bill or publication date.
    numbers={str(x["number"]) for x in detail.get("laws") or [] if str(x.get("type","")).lower() in ("public","public law") and str(x.get("number","")).isdigit()}
    for f in formats:
        try:u=safeurl(f.get("url",""),SOURCE_HOSTS)
        except (MonitorError,ValueError,TypeError):continue
        numbers.update(re.findall(r"PLAW-"+c+r"publ(\d+)\.",u))
    m=re.search(r"became public law no:\s*"+c+r"-(\d+)",(detail.get("latestAction") or {}).get("text") or "",re.I)
    if m:numbers.add(m[1])
    return "PLAW-"+c+"publ"+numbers.pop() if len(numbers)==1 else None

# Only the bounded amendment, never the surrounding day's proceedings.
CREC_7114="https://www.govinfo.gov/content/pkg/CREC-2026-12-16/html/CREC-2026-12-16-pt1-PgS6619.htm"
def amendment_excerpt(content):
    start=content.rfind("SA 7114.")
    end=content.find("SA 7115.",start)
    part=content[start:end].rstrip("_ ") if 0<=start<end else ""
    return part if "bill S. 2440" in part and "Proceeds From Sale" in part and part.endswith("or report by the Secretary.") else ""

def read_text_payload(payload):
    if payload.startswith(b"%PDF"):
        try:
            result=subprocess.run(["pdftotext","-enc","UTF-8","-","-"],input=payload,
                stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=30,check=True,env={"PATH":os.defpath})
        except (OSError,subprocess.SubprocessError):
            raise SourceUnavailable("PDF extraction failed.") from None
        payload=result.stdout
    return parse_document(payload)

def law_content(payload,law):
    text=read_text_payload(payload)
    congress,number=law[5:].split("publ")
    header=r"Public\s+Law\s+"+congress+r"\s*[-–—−]\s*"+number+r"\b"
    if not re.search(header,text[:1500],re.I) or not re.search(r"Be it enacted by the Senate and House",text,re.I):
        return ""
    return text

def law_sources(law):
    congress,number=law[5:].split("publ")
    g="https://www.govinfo.gov/content/pkg/"+law
    c=f"https://www.congress.gov/{congress}/plaws/publ{number}/{law}"
    return [(3,f"{g}/html/{law}.htm"),(4,f"{g}/uslm/{law}.xml"),(5,f"{g}/xml/{law}.xml"),
            (6,c+".htm"),(7,f"{g}/pdf/{law}.pdf"),(8,c+".pdf")]

def probe_introduced(client,key,detail,checks):
    """Check official files even when both version indexes are empty."""
    _,c,t,n=key.split("/")
    pkg=f"BILLS-{c}{t}{n}"+("ih" if t.startswith("h") else "is")
    gov=f"https://www.govinfo.gov/content/pkg/{pkg}"
    loc=f"https://www.congress.gov/{c}/bills/{t}{n}/{pkg}"
    attempts=checks["directFiles"]={}
    urls=[loc+".xml",f"{gov}/html/{pkg}.htm",f"{gov}/xml/{pkg}.xml",
          f"{gov}/xhtml/{pkg}.html",loc+".htm",f"{gov}/pdf/{pkg}.pdf",loc+".pdf"]
    ident=r"[\s.]*".join(t)+r"[\s.]*"+n+r"\b"
    for url in urls:
        try:
            payload=client.read(url,allow_missing=True)
            content=read_text_payload(payload)
        except Missing:
            attempts[url]="not-found"
            continue
        except SourceUnavailable as exc:
            code=str(exc)
            attempts[url]=code if re.fullmatch(r"(?:http|redirect)-\d{3}|missing-redirect|PDF extraction failed\.",code) else "fetch-failed"
            continue
        head=content[:2600]
        # Reject generic success pages, summaries, different numbers and Congresses.
        if not (re.search(r"\b"+ident,head,re.I) and
                re.search(r"\b"+c+r"(?:st|nd|rd|th)?\s+Congress\b",head,re.I) and
                re.search(r"\b(?:Be it enacted by the Senate and House|Resolved,?\s+(?:That|\())",content,re.I)):
            attempts[url]="invalid-text"
            continue
        attempts[url]="screened"
        return {"type":"Introduced in "+("House" if t.startswith("h") else "Senate"),
                "date":detail.get("introducedDate"),"url":url,"sha256":hashlib.sha256(content.encode()).hexdigest(),
                "matches":matches(content),"packageId":pkg}
    return None

def scan_text(client,key,gpackages,detail=None,checks=None):
    checks={} if checks is None else checks
    detail=detail or {}
    kind,c,t,n=key.split("/")
    versions=[]; unavailable=[]
    try: raw=list(client.list(key+"/text","textVersions",allow_missing=True))
    except Missing:
        raw=[]
        checks["congress"]="endpoint-not-found"
    checks.setdefault("congress","listed" if raw else "empty")
    if kind=="bill":
        checks.update(billTitle=norm(detail.get("title")) or display_id(key),introducedDate=detail.get("introducedDate"),
                      action=norm((detail.get("latestAction") or {}).get("text")))
    if not raw and kind=="bill" and not gpackages and key!="bill/119/hr/11496":
        gpackages=bill_packages(client,key,checks)
    if not raw and key=="amendment/119/samdt/7114":
        raw.append({"type":"Congressional Record, Dec. 16, 2026","date":"2026-12-16","formats":[{"type":"Formatted Text","url":CREC_7114}],"packageId":"CREC-2026-12-16"})
    # Pin the independently reviewed authoritative rendering for the House
    # reference self-check; API XML and GPO HTML can differ in structure.
    if key=="bill/119/hr/11496":
        raw.append({"type":"GPO introduced House reference","date":"2026-12-16","formats":[{"type":"Formatted Text","url":"https://www.govinfo.gov/content/pkg/BILLS-119hr11496ih/xhtml/BILLS-119hr11496ih.html"}],"packageId":"BILLS-119hr11496ih"})
    # An enrolled bill and a slip law are distinct publications. Screen both.
    if any(norm(v.get("type")).lower()=="public law" for v in raw):
        pkg=f"BILLS-{c}{key.split('/')[2]}{n}enr"
        if not any("enrolled" in norm(v.get("type")).lower() for v in raw):
            gpackages=set(gpackages)|{pkg}
        checks["billTitle"]=norm(detail.get("title")) or display_id(key)
    # GovInfo's independent modified-date feed identifies text-only changes.
    for pkg in sorted(gpackages):
        base=f"https://www.govinfo.gov/content/pkg/{pkg}"
        raw.append({"type":"GovInfo package "+pkg,"date":None,"formats":[{"type":"Formatted Text","url":f"{base}/html/{pkg}.htm"},{"type":"Formatted XML","url":f"{base}/xml/{pkg}.xml"},{"type":"Formatted Text","url":f"{base}/xhtml/{pkg}.html"}],"packageId":pkg})
    for v in raw:
        formats=v.get("formats") or []; options=[]; pdf=[]
        for f in formats:
            t=str(f.get("type","")).lower()
            try: u=safeurl(f.get("url",""),SOURCE_HOSTS)
            except (MonitorError,ValueError,TypeError): continue
            if "pdf" in t or u.lower().endswith(".pdf"):pdf.append(u)
            else:
                priority=(0 if "/html/" in u else 1 if "xml" in t else 2) if v.get("packageId") and str(v.get("type","")).startswith("GovInfo package") else (0 if "xml" in t else 1)
                options.append((priority,u))
        label=norm(v.get("type") or "Text version"); d=str(v.get("date") or "")[:10] or None
        found=False
        law=law_package(detail,c,formats) if label.lower()=="public law" else None
        listed=False
        if law and not options:
            listed=package_exists(client,law,checks)
        if law:
            options.extend(law_sources(law))
            options.extend((9,u) for u in pdf)
            checks["lawPackage"]=law
        failures=[]
        tried=set()
        for _,url in sorted(set(options)):
            if url in tried:continue
            tried.add(url)
            try:
                payload=client.read(url,allow_missing=True)
                content=law_content(payload,law) if law else parse_document(payload)
            except Missing:
                failures.append("not-found");continue
            except SourceUnavailable as exc:
                code=str(exc)
                failures.append(code if re.fullmatch(r"(?:http|redirect)-\d{3}|missing-redirect|PDF extraction failed\.",code) else "fetch-failed");continue
            if url==CREC_7114:content=amendment_excerpt(content)
            if not content or re.match(r"^(?:access denied|just a moment|page not found|request rejected|robot check)\b",content,re.I):
                failures.append("invalid-text");continue
            if law:checks["lawSource"]=url
            versions.append({"type":label,"date":d,"url":url,"sha256":hashlib.sha256(content.encode()).hexdigest(),"matches":matches(content),"packageId":v.get("packageId"),**({"houseBodyComparison":house_body_comparison(content)} if key in {"bill/119/hr/11496","bill/119/s/5999"} else {})})
            found=True;break
        if not found:
            reason="retrieval-failed"
            if not options:reason="pdf-only" if pdf else "no-supported-format"
            elif law and not listed and not any(i<3 for i,_ in options) and set(failures)<={"not-found","missing-redirect","http-410"}:
                reason="pdf-only" if pdf else "law-text-pending"
            if "lookup-failed" in checks.values() and reason=="law-text-pending":reason="lookup-failed"
            if law:
                checks["lawAttempts"]=dict(zip(dict.fromkeys(u for _,u in sorted(options)),failures))
            unavailable.append({"type":label,"date":d,"sourceUrl":record_url(key) if law else (pdf or [u for _,u in options] or [record_url(key)])[0],"reason":reason,"formats":[norm(f.get("type")) for f in formats],"attempts":failures})
    if not raw:
        reason="lookup-failed" if "lookup-failed" in checks.values() or checks["congress"]=="endpoint-not-found" else "no-version-listed"
        if kind=="bill":
            hit=probe_introduced(client,key,detail,checks)
            if hit:return [hit],[]
            if set(checks["directFiles"].values())-{"not-found","missing-redirect","http-410"}:reason="lookup-failed"
        unavailable.append({"type":"No text version located","date":None,"sourceUrl":record_url(key),"reason":reason})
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
def window_bounds(state,config,now):
    initial=not state.get("coverage")
    legacy="pendingText" not in state
    replay=bool(not initial and (state.get("retryInventoryPending") or (legacy and state["coverage"]["statistics"]["recordsWithUnavailableText"])))
    last=parse_utc(state["coverage"]["through"]) if not initial else (parse_utc(state["lastAttempt"]["attemptedWindow"]["from"]) if state.get("lastAttempt") else now-timedelta(days=config["initialLookbackDays"]))
    start=last-timedelta(hours=config["overlapHours"]) if not initial else last
    end=min(now,last+timedelta(hours=config["maximumWindowHours"]))
    if replay:
        start=parse_utc(state["coverage"]["from"]);end=last
    return start,end,replay

def failed_attempt(old,config,now,exc,client=None):
    """Record an aborted attempt separately from the last completed coverage."""
    state=copy.deepcopy(old)
    start,end,_=window_bounds(state,config,now)
    cc=current_congress(now)
    message=str(exc) if isinstance(exc,MonitorError) else f"Unexpected {type(exc).__name__}; prior completed records preserved."
    stage=client.stage if client else "initialization"
    state["lastAttempt"]={"checkedAt":utc(now),"status":"incomplete","errorCount":1,
        "errors":[f"{stage}: {message}"],"attemptedWindow":{"from":utc(start),"through":utc(end),"congresses":sorted({cc,cc-1}),
        "initialLookbackDays":config["initialLookbackDays"],"catchingUp":end<now-timedelta(minutes=5)}}
    return state

def run(client,old,config,now,*,allow_partial=False,laws_only=False,unlisted_only=False):
    targeted=laws_only or unlisted_only
    start,end,replay=window_bounds(old,config,now)
    state=copy.deepcopy(old); records=state["records"]; events={e["id"]:e for e in state["events"]}; cc=current_congress(now)
    request_start=client.requests
    legacy="pendingText" not in state
    pending=state.setdefault("pendingText",{})
    # The previous schema stored gaps only for matched records. Replay its last
    # window once to inventory unmatched gaps without skipping intervening dates.
    state["retryInventoryPending"]=replay
    if legacy:
        for key,record in records.items():
            if record.get("unavailableText"):pending[key]={"unavailableText":record["unavailableText"],"packageIds":[],"lastAttemptAt":state.get("lastSuccessfulCheck")}
    if end<=start: raise MonitorError("Invalid scan cursor.")
    params={"fromDateTime":utc(start),"toDateTime":utc(end)}
    rows={}; packages={}; failures=[]
    def failed(exc):
        if not allow_partial or isinstance(exc,ScanLimit) or (isinstance(exc,MonitorError) and "API authentication" in str(exc)):
            raise exc
        diagnostic=str(exc) if isinstance(exc,MonitorError) else f"Unexpected {type(exc).__name__}."
        msg=f"{client.stage}: {diagnostic}"
        failures.append(msg)
        print("Incomplete collection: "+msg,flush=True)
    # Query separately so an unavailable historical list does not discard
    # independently verified records from other collections.
    for c in (() if targeted else (cc,cc-1)):
        for kind,field in (("bill","bills"),("amendment","amendments")):
            client.stage=f"discovering {kind} records in Congress {c}"
            try:
                for row in client.list(f"{kind}/{c}",field,params):
                    rows[rid(kind,row)]=row
            except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
                failed(exc)
    client.stage="discovering GovInfo bill packages"
    try:
        for row in (() if targeted else client.gov_packages(start,end)):
            pkg=row.get("packageId",""); m=re.fullmatch(r"BILLS-(\d+)(hr|s|hjres|sjres|hconres|sconres|hres|sres)(\d+)[a-z]+",pkg,re.I)
            if m and int(m[1]) in {cc,cc-1}:
                key=f"bill/{m[1]}/{m[2].lower()}/{m[3]}"; packages.setdefault(key,set()).add(pkg); rows.setdefault(key,{})
    except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
        failed(exc)
    # Recheck unavailable official text even when the original record did not
    # match a keyword and is no longer in the date-filtered discovery list.
    for key,gap in pending.items():
        rows.setdefault(key,{})
        if gap.get("packageIds"):packages.setdefault(key,set()).update(gap["packageIds"])
    # Poll already-followed records even if absent from a changed-record list.
    for key,record in records.items():
        if int(key.split("/")[1]) in {cc,cc-1} and (record.get("topics") or key in PINS_EXTRA):rows.setdefault(key,{})
    pin_configs=[config["candidate"],config["knownPriorBill"],config.get("senateCompanion"),*config.get("relatedBills",[])]
    for pin in pin_configs:
        if pin: rows.setdefault(pin["id"],{})
    if targeted:
        if legacy or replay:raise MonitorError("Full inventory required before targeted checks.")
        target="public law" if laws_only else "no text version located"
        rows={k:{} for k,gap in pending.items() if any(v["type"].lower()==target for v in gap["unavailableText"])}
        packages={k:v for k,v in packages.items() if k in rows}
    stats={"billRecordsScreened":0,"amendmentRecordsScreened":0,"textVersionsScreened":0,"recordsWithUnavailableText":0,"recordsMatched":0,"govInfoPackages":sum(map(len,packages.values()))}
    print(f"Discovery complete: {len(rows)} candidate records, {sum(map(len,packages.values()))} GovInfo packages.",flush=True)
    pins={p["id"] for p in pin_configs if p}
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
        checks={}
        try:
            versions,unavailable=scan_text(client,key,packages.get(key,set()),detail,checks)
        except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
            failed(exc)
            versions=[dict(v,matches=retained_matches(v["matches"])) for v in previous["textVersions"]] if previous else []
            unavailable=[{"type":"Text-version check incomplete; manual review required","date":None,"sourceUrl":record_url(key)}]
        if checks.get("lawPackage"):
            checks["enrolledTexts"]=[{k:v[k] for k in ("type","date","url","sha256")} for v in versions if "enrolled" in v["type"].lower() or "enr." in v["url"]]
        stats["billRecordsScreened" if kind=="bill" else "amendmentRecordsScreened"]+=1
        stats["textVersionsScreened"]+=len(versions)
        stats["recordsWithUnavailableText"]+=bool(unavailable)
        if unavailable:
            state.get("recoveredTexts",{}).pop(key,None)
            pending[key]={"checks":checks,"unavailableText":unavailable,"packageIds":sorted(packages.get(key,set())),"lastAttemptAt":utc(now)}
        else:
            if key in pending:
                state.setdefault("recoveredTexts",{})[key]={"checkedAt":utc(now),"checks":checks,"sources":[v["url"] for v in versions],"screened":[{f:v[f] for f in ("type","date","url","sha256")} for v in versions]}
            pending.pop(key,None)
        topics=sorted(set(PINS_EXTRA.get(key,[]))|{m["topic"] for m in metadata_match}|{m["topic"] for v in versions for m in v["matches"]})
        parent=None
        if kind=="amendment" and isinstance(detail.get("amendedBill"),dict):
            try: parent=rid("bill",detail["amendedBill"])
            except MonitorError: pass
        if not (topics or named_match or key in pins or previous or parent in records):continue
        stats["recordsMatched"]+=1
        client.stage=f"retrieving official actions for {key}"
        try:
            actions=action_rows(client,key)
        except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
            failed(exc)
            actions=copy.deepcopy(previous["actions"]) if previous else []
        latest=detail.get("latestAction") or {}
        rec={"id":key,"identifier":display_id(key),"kind":kind,"title":title,"sourceUrl":record_url(key),"introducedDate":str(detail.get("introducedDate") or detail.get("submittedDate") or "")[:10] or None,"latestAction":{"date":latest.get("actionDate"),"text":norm(latest.get("text"))},"topics":topics,"metadataMatches":metadata_match,"textVersions":versions,"unavailableText":unavailable,"actions":actions,"parentBill":parent,"screeningVersion":SCREENING_VERSION}
        # Keep older independently indexed GovInfo versions that were not in this window.
        if previous:
            oldv={(v["url"],v["type"]):dict(v,matches=retained_matches(v["matches"])) for v in previous["textVersions"] if v.get("packageId")}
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
        # Keep independently reviewed status separate from the congressional feed.
        if previous and "verifiedEnactment" in previous:
            rec["verifiedEnactment"]=previous["verifiedEnactment"]
        if previous and "reportedSigning" in previous and "verifiedEnactment" not in rec and "public law" not in rec["latestAction"]["text"].lower():
            rec["reportedSigning"]=previous["reportedSigning"]
        records[key]=rec
    state["screeningVersion"]=SCREENING_VERSION
    state["events"]=sorted(events.values(),key=lambda e:(e["observedAt"],e["id"]),reverse=True)
    if targeted:
        state["lastLawCheck" if laws_only else "lastUnlistedCheck"]={"checkedAt":utc(now),"records":sorted(rows),"statistics":stats,"requestCount":client.requests-request_start}
        return state
    attempted={"from":utc(start),"through":utc(end),"congresses":sorted({cc,cc-1}),"statistics":stats,"requestCount":client.requests-request_start,"initialLookbackDays":config["initialLookbackDays"],"catchingUp":end<now-timedelta(minutes=5)}
    state["lastAttempt"]={"checkedAt":utc(now),"status":"incomplete" if failures else "complete","errorCount":len(failures),"errors":failures[:20],"attemptedWindow":attempted}
    if not failures:
        state["coverage"]=attempted
        state["lastSuccessfulCheck"]=utc(now)
        state["retryInventoryPending"]=False
    return state

def collect(client,old,config,now,checkpoint,*,max_windows=8):
    """Advance contiguous windows, saving validated progress after each window."""
    updated=old
    for index in range(max_windows):
        try:
            result=run(client,updated,config,now,allow_partial=True)
        except (MonitorError,ValueError,KeyError,TypeError,OSError) as exc:
            result=failed_attempt(updated,config,now,exc,client)
            print("::warning::Collection interrupted; prior completed windows preserved.",flush=True)
        checkpoint(result)
        updated=result
        attempt=updated["lastAttempt"]; window=attempt["attemptedWindow"]
        if attempt["status"]=="incomplete":
            print(f"::warning::Incomplete monitoring scan: {attempt['errorCount']} source checks failed. Coverage cursor unchanged for the failed window; validated observations and explicit limitations saved.",flush=True)
            break
        print(f"Completed scan through {window['through']}; {window['statistics']['recordsWithUnavailableText']} records lacked text in this window; {len(updated.get('pendingText',{}))} outstanding text retries; {client.requests} cumulative requests.",flush=True)
        if not window["catchingUp"] and not updated.get("retryInventoryPending"):break
        if client.requests>=client.budget*0.8:
            print("::notice::Remaining backlog deferred to next run to preserve request budget.",flush=True)
            break
        if client.deadline is not None and time.monotonic()>=client.deadline-240:
            print("::notice::Remaining backlog deferred to next run to preserve checkpoint time.",flush=True)
            break
    return updated

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--data",type=Path,default=ROOT/"data/monitor.json")
    parser.add_argument("--config",type=Path,default=ROOT/"data/monitor-config.json")
    mode=parser.add_mutually_exclusive_group()
    mode.add_argument("--unlisted-only",action="store_true",help="Retry missing version listings without advancing coverage")
    mode.add_argument("--laws-only",action="store_true",help="Retry pending public laws without advancing coverage")
    parser.add_argument("--dry-run",action="store_true")
    parser.add_argument("--max-minutes",type=int,default=50)
    args=parser.parse_args()
    client=None
    try:
        old=json.loads(args.data.read_text());config=json.loads(args.config.read_text())
        now=datetime.now(timezone.utc)
        def checkpoint(state):
            if not args.dry_run:
                temp=args.data.with_suffix(".tmp");temp.write_text(json.dumps(state,indent=2,ensure_ascii=False)+"\n");temp.replace(args.data)
        try:
            client=Client(os.environ.get("CONGRESS_API_KEY",""),config["requestBudget"],deadline=time.monotonic()+max(1,args.max_minutes)*60)
        except MonitorError as exc:
            checkpoint(failed_attempt(old,config,now,exc))
            raise
        # A targeted retry never advances the full congressional screening window.
        if os.environ.get("GITHUB_EVENT_NAME")=="push":
            message=json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text())["head_commit"]["message"]
            args.laws_only=args.laws_only or "[laws-only]" in message
            args.unlisted_only=args.unlisted_only or "[unlisted-only]" in message
        if args.laws_only or args.unlisted_only:
            updated=run(client,old,config,now,laws_only=args.laws_only,unlisted_only=args.unlisted_only)
            checkpoint(updated)
            return 0
        updated=collect(client,old,config,now,checkpoint)
        attempt=updated["lastAttempt"]
        print(f"Snapshot: {attempt['status']}; {len(updated['records'])} monitored records; {len(updated['events'])} archived observations; {client.requests} cumulative requests.",flush=True)
        if attempt["status"]=="incomplete":return 1
    except (MonitorError,ValueError,KeyError,TypeError,OSError) as e:
        # Never print request URLs, headers, API responses or secret values.
        # Only controlled labels and the exception class are reported, never arbitrary exception text.
        message=str(e) if isinstance(e,MonitorError) else f"unexpected {type(e).__name__}; prior published results preserved."
        where=f" Stage: {client.stage}; {client.last_operation}; {client.requests} requests." if client else ""
        print("Monitoring failed: "+message+where,file=sys.stderr,flush=True);return 1
    return 0
if __name__=="__main__": raise SystemExit(main())
