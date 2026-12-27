// Automated WCAG 2.2 A/AA rule subset and browser privacy checks.
// Run with npm install --no-save --package-lock=false playwright@1.55.0 axe-core@4.10.3.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

const require=createRequire(import.meta.url);
const axeSource=await fs.readFile(require.resolve('axe-core/axe.min.js'),'utf8');
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8'};
const seen=[];
const server=createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost'),f=resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  seen.push({path:u.pathname,method:req.method,query:u.search});
  if(!f.startsWith(root+'/')||req.method!=='GET'){res.writeHead(405);res.end();return;}
  res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'});res.end(await fs.readFile(f));
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.env.CHROMIUM_CHANNEL?{channel:process.env.CHROMIUM_CHANNEL}:{}),args:['--no-sandbox']});
const pages=['index','legislation','assessment','retirees','issues','monitor','sources','privacy'];
const violations=[];
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
async function audit(page,label){
 await page.evaluate(axeSource);
 const result=await page.evaluate(async tags=>window.axe.run(document,{runOnly:{type:'tag',values:tags},resultTypes:['violations','incomplete']}),tags);
 for(const v of result.violations){
  violations.push({label,id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary})).slice(0,8),count:v.nodes.length});
 }
 console.log('AXE',label,result.violations.length,'violated rules;',result.incomplete.length,'rules require manual review.');
 for (const item of result.incomplete) console.log('AXE MANUAL REVIEW',label,item.id,JSON.stringify(item.nodes.slice(0,3).map(node=>node.target)));
}
async function ready(page,slug){
 const selectors={assessment:'#impactForm fieldset:not([disabled]) #impactCountry',retirees:'#jurisdictionRows tr',issues:'#issuesList .issue',monitor:'#monitorRecords .monitor-record',sources:'#legislativeTrends .trend-card'};
 if(selectors[slug])await page.locator(selectors[slug]).first().waitFor({state:'visible'});
}
try{
 for(const width of [1366,390]){
  const context=await browser.newContext({viewport:{width,height:844},isMobile:width<768,hasTouch:width<768,deviceScaleFactor:1});
  const unexpected=[],cspErrors=[],errors=[];
  await context.route('**/*',route=>{
   if(!route.request().url().startsWith(base+'/')){unexpected.push(new URL(route.request().url()).origin);return route.abort();}
   return route.continue();
  });
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(/violates the following Content Security Policy|Refused to (?:execute|load|connect|apply)/i.test(msg.text()))cspErrors.push(msg.text());});
  for(const slug of pages){
   await page.goto(base+'/'+slug+'.html');
   await ready(page,slug);
   await audit(page,`${slug} ${width}px`);
   assert.equal(await page.locator('meta[name=referrer]').getAttribute('content'),'no-referrer');
   assert.ok(await page.locator('meta[http-equiv="Content-Security-Policy"]').count());
   assert.equal(await page.locator('footer a[href="privacy.html"]').count(),1);
   assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
   assert.equal((await context.cookies()).length,0);
   if(width===390&&slug==='index'){
    await page.locator('.mobile-menu-toggle').click();
    await audit(page,'mobile navigation expanded');
    await page.keyboard.press('Escape');
   }
  }
  // Audit dynamic, potentially sensitive assessment content and clearing without navigation.
  await page.goto(base+'/assessment.html');await ready(page,'assessment');await page.waitForLoadState('networkidle');
  const start=seen.length;
  await page.locator('#impactCountry').selectOption('Malaysia');
  await page.locator('#impactResidence').selectOption('yes');
  await page.locator('#impactDays').selectOption('low');
  await page.locator('#impactEmployment').selectOption('none');
  await page.locator('#impactNext').click();
  await page.locator('input[name=income][value="foreign-pension"]').check();
  await page.locator('input[name=income][value="social-security"]').check();
  await audit(page,`assessment income step ${width}px`);
  await page.locator('#impactCompareNow').click();
  await page.locator('#impactComparison').waitFor({state:'visible'});
  await page.locator('#impactEstimatePanel > summary').click();
  for(const [id,value] of Object.entries({estimateCbtTax:'12345.67',estimateCbtFees:'800',estimateRbtTax:'1000',estimateRbtFees:'200',estimateOnce:'3000'}))await page.locator('#'+id).fill(value);
  await page.locator('#estimateCalculate').click();
  await audit(page,`assessment financial results ${width}px`);
  assert.equal(seen.length,start,'Assessment generated a network request');
  assert.equal(page.url(),base+'/assessment.html');
  assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
  await page.locator('#impactClearResults').click();
  assert.equal(await page.locator('#impactCountry').inputValue(),'unknown');
  assert.equal(await page.locator('#estimateCbtTax').inputValue(),'');
  assert.equal(await page.locator('#impactResults').innerHTML(),'');
  assert.equal((await context.cookies()).length,0);
  assert.deepEqual(unexpected,[],'Non-local resource request');
  assert.deepEqual(cspErrors,[],'CSP violations during normal use');
  assert.deepEqual(errors,[],'Page runtime errors');
  await context.close();
 }
 const disabled=await browser.newContext({javaScriptEnabled:false});
 const page=await disabled.newPage();await page.goto(base+'/assessment.html');
 assert.equal(await page.locator('#impactCountry').isEnabled(),false);
 assert.equal(await page.locator('#impactCompareNow').isEnabled(),false);
 assert.equal(await page.locator('#impactCompareFinal').isEnabled(),false);
 await disabled.close();
 assert.ok(seen.every(x=>x.method==='GET'),'Unexpected POST');
 console.log('PASS: local-only browser requests, no site cookies/storage, assessment clear, fail-closed form and no CSP errors.');
 for(const v of violations)console.log('AXE VIOLATION',JSON.stringify(v));
 assert.equal(violations.length,0,'Automated WCAG rule violations require correction; automated checks alone do not establish conformance.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
