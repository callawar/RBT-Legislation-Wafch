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
const root=resolve(fileURLToPath(new URL('..',import.meta.url)),process.env.PUBLIC_SITE_ROOT||'.');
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
 const selectors={assessment:'#impactCitizen',retirees:'#jurisdictionRows .jurisdiction-country>summary',issues:'#issuesList .issue',monitor:'#monitorRecords .monitor-record',sources:'#legislativeTrends .trend-card'};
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
   const contrast=await page.evaluate(()=>{
     const rgb=c=>(c.match(/[\d.]+/g)||[]).slice(0,3).map(Number);
     const l=c=>rgb(c).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
       .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
     const ratio=(a,b)=>{const x=l(a),y=l(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
     const banner=document.querySelector('.page-banner');
     const gradient=getComputedStyle(banner).backgroundImage;
     const backgrounds=gradient.match(/rgb\([^)]*\)/g)||[getComputedStyle(banner).backgroundColor];
     return {title:Math.min(...backgrounds.map(b=>ratio(getComputedStyle(banner.querySelector('h1')).color,b))),
       body:Math.min(...backgrounds.map(b=>ratio(getComputedStyle(banner.querySelector('p')).color,b)))};
   });
   assert.ok(contrast.title>=4.5&&contrast.body>=4.5,'Banner contrast below AA: '+JSON.stringify(contrast));
   if(slug==='retirees'){
     assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country').count(),15);
     assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
     await page.locator('#jurisdictionRows .jurisdiction-country>summary').nth(0).press('Enter');
     await page.locator('#jurisdictionRows .jurisdiction-country>summary').nth(1).press('Enter');
     assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),2);
     const relations=await page.locator('#jurisdictionRows td[headers]').evaluateAll(els=>els.every(td=>td.getAttribute('headers').split(' ').every(id=>document.getElementById(id)?.matches('th')&&td.closest('table').contains(document.getElementById(id)))));
     assert.ok(relations,'Every retirement data cell must reference valid header cells in the same table');
     const ids=await page.locator('#jurisdictionRows [id]').evaluateAll(els=>els.map(el=>el.id));
     assert.equal(new Set(ids).size,ids.length,'Unique country-table header IDs');
     await page.evaluate(()=>scrollTo(0,0));
     await audit(page,'retirees expanded '+width+'px');
     await page.locator('#jurisdictionCollapseAll').click();
     assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
     await page.locator('#jurisdictionCountry').selectOption('Malaysia');
     await page.locator('[data-retirement-view="social"]').click();
     assert.equal(await page.locator('#jurisdictionRows .social-view tbody td').count(),4);
     await audit(page,'retirees U.S. retirement comparison '+width+'px');
   }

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
  await page.locator('#impactCitizen').selectOption('yes');
    await page.locator('#impactCountry').selectOption('Malaysia');
  await page.locator('#impactResidence').selectOption('yes');
  await page.locator('#impactDays').selectOption('low');
  await page.locator('#impactEmployment').selectOption('none');
  await page.locator('#impactNext').click();
  await page.locator('input[name=income][value="foreign-pension"]').check();
  await page.locator("#impactPensionOrigin").selectOption("local");
  await page.locator('input[name=income][value="social-security"]').check();
  await audit(page,`assessment income step ${width}px`);
  await page.locator('#impactCompareNow').click();
  await page.locator('#impactComparison').waitFor({state:'visible'});
  await audit(page,`assessment collapsed comparisons ${width}px`);
  await page.locator('#compare-jurisdiction>summary').click();
  await page.locator('#impactJurisdiction details.country-pension>summary').click();
  assert.ok(await page.locator('#impactJurisdiction table.pension-view td[headers]').evaluateAll(els=>els.every(td=>td.getAttribute('headers').split(' ').every(id=>document.getElementById(id)?.matches('th')&&td.closest('table').contains(document.getElementById(id))))));
  await page.locator('#compare-double-tax>summary').click();
  await page.locator('#impactDoubleTax .assessment-summary-row>summary').first().click();
  await page.locator('#compare-overview>summary').click();
  await page.locator('#impactOverview .assessment-summary-row>summary').first().click();
  await page.locator('#compare-details>summary').click();
  await page.locator('#impactResults .impact-result-group>summary').first().click();
  // Audit intrinsic target sizes from a predictable viewport rather than a
  // transient scroll position where the sticky mast can intersect a summary.
  // The interaction suite separately checks actual focused destinations.
  const summarySizes=await page.locator('#impactSections :is(.assessment-disclosure,.assessment-inner-disclosure)>summary').evaluateAll(els=>els.map(el=>el.getBoundingClientRect()).filter(r=>r.height>0&&r.width>0).map(r=>({height:r.height,width:r.width})));
  assert.ok(summarySizes.every(r=>r.height>=44&&r.width>=44),'Assessment disclosures must expose full-sized touch targets');
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  await audit(page,`assessment expanded comparisons ${width}px`);
  await page.locator('#impactCollapseAll').click();
  assert.equal(await page.locator('#impactSections details[open]').count(),0);
  await page.locator('#compare-estimates>summary').click();
  await page.locator('#compare-niit>summary').click();
  // Manual error review: negative/blank values identify their fields, retain
  // context in the accessible name, and move focus to the first invalid entry.
  await page.locator('#estimateCbtTax').fill('-100');
  await page.locator('#estimateCalculate').press('Enter');
  assert.equal(await page.locator('#estimateCbtTax').getAttribute('aria-invalid'),'true');
  assert.equal(await page.locator('#estimateRbtTax').getAttribute('aria-invalid'),'true');
  assert.match(await page.locator('#estimateCbtTaxError').innerText(),/from \$0/);
  assert.match(await page.locator('#estimateRbtTaxError').innerText(),/Enter an amount/);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'estimateCbtTax');
  assert.match(await page.locator('#estimateCbtTax').getAttribute('aria-labelledby'),/estimateCbtHeading/);
  assert.match(await page.locator('#estimateRbtTax').getAttribute('aria-labelledby'),/estimateRbtHeading/);

  for(const [id,value] of Object.entries({estimateCbtTax:'12345.67',estimateCbtFees:'800',estimateRbtTax:'1000',estimateRbtFees:'200',estimateOnce:'3000'}))await page.locator('#'+id).fill(value);
  await page.locator('#estimateCalculate').click();
  assert.equal(await page.locator('#estimateCbtTax').getAttribute('aria-invalid'),null);
  assert.equal(await page.locator('#estimateCbtTaxError').isVisible(),false);
  assert.ok(await page.locator('.estimate-table td').evaluateAll(els=>els.every(td=>td.getAttribute('headers')?.split(' ').length===2&&td.getAttribute('headers').split(' ').every(id=>document.getElementById(id)?.matches('th')&&td.closest('table').contains(document.getElementById(id))))));
  assert.ok(await page.locator('.estimate-table caption').count()>=2);
  console.log('PASS: '+width+'px field-specific error feedback, focus and financial table header relationships.');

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
 console.log('PASS: worst-stop banner text contrast, retirement header relationships, local-only browser requests, no site cookies/storage, assessment clear, fail-closed form and no CSP errors.');
 for(const v of violations)console.log('AXE VIOLATION',JSON.stringify(v));
 assert.equal(violations.length,0,'Automated WCAG rule violations require correction; automated checks alone do not establish conformance.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
