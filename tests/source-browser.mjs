// Opt-in browser retest of the January 2 inventory. Use a fresh context per URL.
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const report=await readFile('docs/external-source-checks-2027-01-02.md','utf8');
const urls=[...report.matchAll(/\]\(<(https:.*?)>\) \| ([^|]+) \|/g)]
 .filter(([,u,s])=>!['Responded','Redirected'].includes(s)).map(m=>m[1]);
const statusLinks=urls.flatMap(u=>{
 const m=u.match(/\/bill\/(\d+)th-congress\/([^/]+)\/(\d+)/);
 if(!m)return [];
 const type={'house-bill':'hr','senate-bill':'s','house-resolution':'hres'}[m[2]];
 return ['https://www.govinfo.gov/bulkdata/BILLSTATUS/'+m[1]+'/'+type+'/BILLSTATUS-'+m[1]+type+m[3]+'.xml'];
});
const browser=await chromium.launch({channel:process.env.CHROMIUM_CHANNEL||undefined});
async function run(queue,n){
 await Promise.all(Array.from({length:n},async()=>{
  while(queue.length){
   const url=queue.shift(),context=await browser.newContext({serviceWorkers:'block',acceptDownloads:false});
   const page=await context.newPage();
   let code=0,type='',dest=url,title='',sample='',error='';
   page.on('response',r=>{
    if(r.request().isNavigationRequest() && r.frame()===page.mainFrame()){
     code=r.status();type=r.headers()['content-type']||'';dest=r.url();
    }
   });
   try{
    await page.goto(url,{waitUntil:'commit',timeout:20000});
    await page.waitForLoadState('domcontentloaded',{timeout:8500});
    title=await page.title();
    sample=(await page.locator('body').innerText({timeout:2500})).replace(/\s+/g,' ').slice(0,145);
   }catch(e){error=e.message.split('\n')[0].slice(0,85)}
   console.log('NAVCHECK '+JSON.stringify([url,code,type.split(';')[0],dest===url?'':dest.slice(0,220),title.slice(0,100),sample,error]));
   await context.close();
  }
 }));
}
try{
 if(import.meta.url.endsWith('?alternatives')){
  const candidates=JSON.parse(await readFile('tests/source-alternatives.json','utf8'));
  await run([...new Set([...candidates,...urls.filter(u=>!u.includes('www.congress.gov/'))])],6);
 }else await Promise.all([run(urls.filter(u=>u.includes('www.congress.gov/')),2),
 run(urls.filter(u=>!u.includes('www.congress.gov/')),6),run(statusLinks,2)]);
}finally{await browser.close()}
