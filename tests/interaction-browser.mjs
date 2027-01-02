// Cross-engine keyboard, deep-link and interaction checks (actual Playwright browser engines).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,firefox,webkit} from 'playwright';

const engine=process.argv[2]||'chromium';
const browserType={chromium,firefox,webkit}[engine];
assert.ok(browserType,'Unsupported browser engine');
const root=fileURLToPath(new URL('..',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  try {
    const u=new URL(req.url,'http://localhost');
    const path=resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
    if(!path.startsWith(root)) {res.writeHead(403);res.end();return;}
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(await fs.readFile(path));
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const browser=await browserType.launch(engine==='chromium'?{...(process.env.CHROMIUM_CHANNEL?{channel:process.env.CHROMIUM_CHANNEL}:{}),args:['--no-sandbox']}:{});
const pages=['index','legislation','assessment','retirees','issues','monitor','sources','privacy'];
const dynamic={assessment:'#impactCitizen',retirees:'#jurisdictionRows .jurisdiction-country>summary',issues:'#issuesList .issue',monitor:'#monitorRecords .monitor-record',sources:'#legislativeTrends .trend-card'};
const visible=(page,selector)=>page.locator(selector).first().waitFor({state:'visible'});
async function ready(page,slug,hash=''){
  await page.goto(base+'/'+slug+'.html'+hash);
  await visible(page,'h1');
  if(dynamic[slug])await visible(page,dynamic[slug]);
}
async function focusIs(page,selector) {
  try{await page.waitForFunction(sel=>document.activeElement.matches(sel),selector,{timeout:5000});}
  catch(error){throw new Error("Focus failed on "+page.url()+" ("+page.viewportSize().width+"px): expected "+selector+"; active="+await page.evaluate(()=>document.activeElement?.outerHTML?.slice(0,250)),{cause:error});}
}
async function keyboardActivate(page,selector) {
  await page.locator(selector).first().focus();
  await page.keyboard.press('Enter');
}
async function noOverflow(page,label) {
  const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(dimensions.scroll<=dimensions.viewport+1,label+': horizontal document overflow '+JSON.stringify(dimensions));
}
async function visibleBelowMast(page,selector){
  try{await page.waitForFunction(sel=>{
    const el=document.querySelector(sel), mast=document.querySelector('header');
    if(!el||!mast)return false;
    const bounds=el.getBoundingClientRect();
    return bounds.top>=mast.getBoundingClientRect().bottom-2&&bounds.top<innerHeight;
  },selector,{timeout:5000});}
  catch(error){throw new Error("Obscured destination "+selector+" on "+page.url()+" ("+page.viewportSize().width+"px), geometry="+JSON.stringify(await page.evaluate(sel=>({top:document.querySelector(sel)?.getBoundingClientRect().top,mast:document.querySelector("header")?.getBoundingClientRect().bottom,scrollY,innerHeight}),selector)),{cause:error});}
}
async function snapshot(page,name) {
  if(process.env.ENGINE_VISUAL!=='1')return;
  const b=(await page.screenshot({type:'jpeg',quality:34,animations:'disabled'})).toString('base64');
  const lines=b.match(/.{1,8000}/g);
  for(let i=0;i<lines.length;i++)console.log('ENGINE_SHOT|'+name+'|'+(i+1)+'|'+lines.length+'|'+lines[i]);
}
try {
  for(const width of [320,390,768,1366]){
    const context=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce',...(engine==='firefox'?{}:{hasTouch:width<768,isMobile:width<768})});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    for(const slug of pages){
      await ready(page,slug);
      await noOverflow(page,engine+' '+width+' '+slug);
      assert.equal(await page.locator('h1').count(),1);
      assert.equal(await page.locator('header').count(),1);
      assert.ok((await page.locator('header').boundingBox()).height<=76);
      assert.ok((await page.locator('footer').boundingBox()).height<=(width<=720?124:70));
      assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
      // The first Tab reaches 'Skip to content'. Enter transfers focus past navigation.
      await page.keyboard.press('Tab');
      await focusIs(page,'.skip-link');
      assert.ok(await page.locator('.skip-link').evaluate(el=>el.getBoundingClientRect().top>=0));
      await page.keyboard.press('Enter');
      await focusIs(page,'#main-content');
      // Non-modal keyboard disclosure: Tab out of the final nav link and it closes.
      if(width<=1000){
        await keyboardActivate(page,'.mobile-menu-toggle');
        assert.equal(await page.locator('.mobile-menu-toggle').getAttribute('aria-expanded'),'true');
        await page.locator('#main-navigation a').last().focus();
        await page.keyboard.press('Tab');
        await page.waitForFunction(()=>document.querySelector('.mobile-menu-toggle').getAttribute('aria-expanded')==='false',null,{timeout:5000});
        assert.equal(await page.locator('#main-navigation').isVisible(),false);
        if(slug==='index'&&width===390){
          await page.evaluate(()=>window.scrollTo(0,0));
          await keyboardActivate(page,'.mobile-menu-toggle');
          await snapshot(page,engine+'-mobile-menu');
          await page.keyboard.press('Escape');
          await focusIs(page,'.mobile-menu-toggle');
        }
      }else {
        assert.equal(await page.locator('#main-navigation').isVisible(),true);
        assert.equal(await page.locator('.mobile-menu-toggle').isVisible(),false);
      }
      await keyboardActivate(page,'footer a[href="#top"]');
      await focusIs(page,'.brand');
      await page.waitForFunction(()=>scrollY<=3,null,{timeout:5000});
      if(width===390&&slug==='sources')await snapshot(page,engine+'-sources-mobile');
      if(width===1366&&slug==='retirees')await snapshot(page,engine+'-retirees-desktop');
    }
    await ready(page,'assessment');
    await page.locator('#impactCitizen').selectOption('yes');
    await page.locator('#impactCountry').selectOption('Malaysia');
    await page.locator('#impactResidence').selectOption('yes');
    await page.locator('#impactDays').selectOption('low');
    await page.locator('#impactEmployment').selectOption('none');
    await keyboardActivate(page,'#impactNext');
    await focusIs(page,'fieldset[data-assessment-panel="1"] .assessment-step-heading');
    await visibleBelowMast(page,'fieldset[data-assessment-panel="1"] .assessment-step-heading');
    await page.locator('input[name="income"][value="foreign-pension"]').focus();
    await page.keyboard.press('Space');
    assert.equal(await page.locator('input[name="income"][value="foreign-pension"]').isChecked(),true);
    await page.locator("#impactPensionOrigin").selectOption("local");
    await keyboardActivate(page,'#impactCompareNow');
    await focusIs(page,'#impactResultsTitle');
    await visibleBelowMast(page,'#impactResultsTitle');
    await noOverflow(page,engine+' assessment results');
    assert.equal(await page.locator('#impactSections>.assessment-disclosure[open]').count(),0);
    await keyboardActivate(page,'#compare-jurisdiction>summary');
    await focusIs(page,'#compare-jurisdiction>summary');
    await visibleBelowMast(page,'#compare-jurisdiction>summary');
    await keyboardActivate(page,'#impactJurisdiction details.country-pension>summary');
    assert.equal(await page.locator('#impactJurisdiction table.pension-view tbody tr').count(),3);
    await noOverflow(page,engine+' expanded personalized local pension');
    // Decision links reveal and focus compact sections without extra clicks.
    await keyboardActivate(page,'a[href="#compare-double-tax"]');
    await focusIs(page,'#compare-double-tax>summary');
    await visibleBelowMast(page,'#compare-double-tax>summary');
    assert.equal(await page.locator('#impactSections>.assessment-disclosure[open]').count(),2);
    await page.locator('#impactDoubleTax .assessment-summary-row>summary').first().press('Space');
    assert.equal(await page.locator('#impactDoubleTax details[open]').count(),1);
    await focusIs(page,'#impactDoubleTax .assessment-summary-row[open]>summary');
    await visibleBelowMast(page,'#impactDoubleTax .assessment-summary-row[open]>summary');
    await page.waitForFunction(()=>!document.querySelector('#impactCollapseAll').disabled);
    await keyboardActivate(page,'#impactCollapseAll');
    await focusIs(page,'#impactSectionsTitle');
    assert.equal(await page.locator('#impactSections details[open]').count(),0);
    await keyboardActivate(page,'#compare-jurisdiction>summary');
    if(width===390) await snapshot(page,engine+'-assessment-jurisdiction');
    await keyboardActivate(page,'#impactClearResults');
    await focusIs(page,'#impactCitizen');
    assert.equal(await page.locator('#impactCitizen').inputValue(),'');
    assert.equal(await page.locator('#impactCountry').inputValue(),'unknown');

    await ready(page,'retirees');
    assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
    await keyboardActivate(page,'#jurisdictionRows .jurisdiction-country>summary');
    await page.locator('#jurisdictionRows .jurisdiction-country>summary').nth(1).press('Space');
    assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),2);
    await page.waitForFunction(()=>!document.querySelector('#jurisdictionCollapseAll').disabled);
    await keyboardActivate(page,'#jurisdictionCollapseAll');
    await focusIs(page,'#jurisdictionCount');
    assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
    await keyboardActivate(page,'#jurisdictionNext');
    await keyboardActivate(page,'#jurisdictionPrev');
    await focusIs(page,'#jurisdictionCount');
    await page.locator('#jurisdictionCountry').selectOption('Malaysia');
    assert.equal(await page.locator('#jurisdictionRows tbody tr').count(),3);
    assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open][data-country="Malaysia"]').count(),1);
    await keyboardActivate(page,'#jurisdictionRows .pension-source-list summary');
    assert.equal(await page.locator('#jurisdictionRows .pension-source-list').first().getAttribute('open'),'');
    await noOverflow(page,engine+' pension details');
    if(width===390)await snapshot(page,engine+'-pension-mobile');
    await keyboardActivate(page,'[data-retirement-view="social"]');
    assert.equal(await page.locator('#jurisdictionRows tbody tr').count(),1);
    assert.ok(await page.locator('#jurisdictionRows td[headers]').evaluateAll(els=>els.every(el=>el.getAttribute('headers').split(' ').every(id=>document.getElementById(id)))));

    // Dynamically rendered bookmarks work even on a direct visit.
    await ready(page,'issues','#RBT-003');
    await focusIs(page,'#RBT-003>summary');
    assert.equal(await page.locator('#RBT-003').getAttribute('open'),'');
    await visibleBelowMast(page,'#RBT-003');
    await keyboardActivate(page,'[data-filter="Retirement"]');
    assert.equal(await page.locator('[data-filter="Retirement"]').getAttribute('aria-pressed'),'true');
    await page.locator('#search').fill('zzzznotarealissuezzzz');
    assert.match(await page.locator('#dataStatus').innerText(),/0 of/);
    await ready(page,'sources','#watch-retirement-income');
    await focusIs(page,'#watch-retirement-income');
    await visibleBelowMast(page,'#watch-retirement-income');
    const returnLink=page.locator('#watch-retirement-income a[href="#watch-topics"]');
    await returnLink.focus();await page.keyboard.press('Enter');
    await focusIs(page,'#watch-topics');
    await visibleBelowMast(page,'#watch-topics');

    await ready(page,'monitor');
    const trends=page.locator('#trendSignals .trend-signals a');
    await visible(page,'#trendSignals .trend-signals a');
    assert.equal(await trends.count(),8);
    for(let i=0;i<8;i++){
      const link=trends.nth(i);
      const label=await link.locator('span').innerText();
      const total=parseInt(await link.locator('small').first().innerText(),10)||0;
      await link.click();
      await focusIs(page,'#recordHeading');
      assert.equal(await page.locator('#recordHeading').innerText(),label);
      assert.equal(await page.locator('#monitorCount').innerText(),Math.min(15,total)+' of '+total+' tracked records');
      assert.equal(await link.getAttribute('aria-current'),'true');
      const topic=new URL(page.url()).searchParams.get('topic');
      for(const content of await page.locator('#monitorRecords .monitor-record-topics').allTextContents())assert.ok(content.includes(topic));
    }
    await page.reload();
    await focusIs(page,'#recordHeading');
    await page.locator('#clearTopic').click();
    assert.equal(await page.locator('#recordHeading').innerText(),'Legislative screening candidates');
    await page.locator('#monitorAll').check();
    const records=page.locator('#monitorRecords .monitor-record');
    await visible(page,'#monitorRecords .monitor-record');
    const oldCount=await records.count();
    await keyboardActivate(page,'#monitorRecords .monitor-record>summary');
    assert.equal(await records.first().getAttribute('open'),'');
    if(await page.locator('#monitorMore').isVisible()){
      await keyboardActivate(page,'#monitorMore');
      assert.ok(await records.count()>oldCount,'Show more should append records');
      assert.equal(await records.first().getAttribute('open'),'','Expanded records must remain open');
      assert.ok(await records.nth(oldCount).locator('summary').evaluate(el=>el===document.activeElement),'Focus first newly added record');
    }
    await page.locator('#monitorSearch').fill('zzzznotarealbillzzzz');
    assert.match(await page.locator('#monitorCount').innerText(),/0 of 0/);
    assert.deepEqual(errors,[],engine+' runtime errors');
    console.log('PASS: '+engine+' '+width+'px — eight layouts, keyboard navigation, deep links, assessment, retirement directory, issue filter, monitor records, reduced motion');
    await context.close();
  }
  if(engine==='chromium'){
    const hc=await browser.newContext({viewport:{width:390,height:844},forcedColors:'active',reducedMotion:'reduce'});
    const page=await hc.newPage();await ready(page,'issues');
    await keyboardActivate(page,'[data-filter="Retirement"]');
    assert.equal(await page.locator('[data-filter="Retirement"]').getAttribute('aria-pressed'),'true');
    assert.ok(await page.locator('[data-filter="Retirement"]').evaluate(el=>{const s=getComputedStyle(el);return s.outlineStyle!=='none'&&s.color!==s.backgroundColor&&s.forcedColorAdjust==='none';}));
    await snapshot(page,'chromium-forced-colors');
    await hc.close();
    console.log('PASS: Chromium forced-colors focus and selected controls');
  }
}finally{await browser.close();await new Promise(r=>server.close(r));}
