"""Read-only source audit. Run from the repository root with Python 3."""
import concurrent.futures, gzip, hashlib, html, io, ipaddress, json, re, socket, subprocess, shutil, threading
from pathlib import Path
from urllib.parse import urlsplit, urldefrag, quote, urljoin
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError
from collections import defaultdict

def inventory():
    urls=set()
    for p in [*Path('.').glob('*.html'),*Path('assets').glob('*.js'),Path('data/research.json'),Path('data/monitor.json')]:
        s=p.read_text()
        if p.name=='monitor.json':
            m=json.loads(s)
            for gap in list(m.get('pendingText',{}).values())+list(m.get('recoveredTexts',{}).values()):
                c=gap.get('checks',{})
                for field in ('directFiles','lawAttempts'):c.pop(field,None)
                for enroll in c.get('enrolledTexts',[]):
                    pkg=re.search(r'BILLS-\d+[a-z]+\d+enr',enroll['url'])
                    if pkg:urls.add('https://www.govinfo.gov/app/details/'+pkg[0])
            s=json.dumps(m,ensure_ascii=False)
        if p.name=='impact.js':s=s.replace('IRS+"','"https://www.irs.gov/')
        for u in re.findall(r'''https://[^\s<>"']+''',s):
            if u.endswith('BILLS-') or u=='https://':continue
            if p.suffix=='.html':u=html.unescape(u)
            if urlsplit(u).hostname!='callawar.github.io':urls.add(urldefrag(u)[0])
    return sorted(urls)

class Direct(HTTPRedirectHandler):
    def redirect_request(self,*args):return None
limits=defaultdict(lambda:threading.Semaphore(3))
def get(url):
    initial=url
    for i in range(6):
        p=urlsplit(url)
        if p.scheme!='https' or p.username or p.password or p.port not in (443,None):return 'unsafe',''
        if not all(ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(p.hostname,443)):return 'private',''
        req=Request(quote(url,safe=':/?=,;&%~_+!$()*@-'),headers={'User-Agent':'RBT-Legislation-Watch/1.0 source link check','Accept':'*/*'})
        try:
            with build_opener(Direct()).open(req,timeout=12) as f:
                body=f.read(1_000_000)
                kind=f.headers.get_content_type()
                charset=f.headers.get_content_charset() or 'utf-8'
        except HTTPError as e:
            if e.code in [301,302,303,307,308] and e.headers.get('Location'):
                url=urldefrag(urljoin(url,e.headers['Location']))[0]
                continue
            return str(e.code),''
        if body.startswith(b'\x1f\x8b'):
            body=gzip.GzipFile(fileobj=io.BytesIO(body)).read(1_000_000)
        if body.startswith(b'%PDF'):
            title='PDF'
            if shutil.which('pdftotext') and len(body)<1000000:
                r=subprocess.run(['pdftotext','-f','1','-l','1','-','-'],input=body,capture_output=True,timeout=6)
                if r.returncode==0:title+=' '+r.stdout.decode(errors='replace')[:300]
        else:
            s=body.decode(charset,errors='replace')
            t=re.search(r'<title[^>]*>(.*?)</title>',s,re.I|re.S)
            title=html.unescape(t[1]) if t else re.sub('<[^>]+>',' ',s[:4000]).strip()
            if re.search(r'bot verification|request access|captcha|access denied|just a moment|security check|request rejected|robot check|attention required|forbidden',title[:100],re.I):return 'gate',title
            if re.search(r'not found|no longer available|404 error|page missing|page unavailable',title[:100],re.I):return 'soft404',title
            if not body:return 'empty',''
            if re.search('maintenance|temporarily unavailable',title[:100],re.I):return 'maintenance',title
            if urlsplit(initial).path.rstrip('/').lower().endswith('.pdf'):return 'check-format',title
        return ('redirect' if initial!=url else 'ok'),(url[:135]+' ' if initial!=url else '')+' '.join(title.split())[:95]
    return 'loop',''

def check(url):
    with limits[urlsplit(url).hostname]:
        try:status,title=get(url)
        except Exception as e:
            status=type(getattr(e,'reason',e)).__name__
            title=''
    key=hashlib.sha256(url.encode()).hexdigest()[:12]
    print('SOURCE',key,status, ' '.join(title.split())[:220].replace('::','-'),flush=True)
if __name__=='__main__':
    urls=inventory()
    for u in urls:print('URLKEY',hashlib.sha256(u.encode()).hexdigest()[:12],u,flush=True)
    print('Checking',len(urls),'distinct external resources')
    with concurrent.futures.ThreadPoolExecutor(18) as pool:list(pool.map(check,urls))
