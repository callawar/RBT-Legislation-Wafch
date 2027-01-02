// Readability and reflow regression checks. Viewport sizes represent the CSS
// layout area after browser magnification; they do not change physical device zoom.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';

const root=fileURLToPath(new URL('..',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  try{
    const u=new URL(req.url,'http://localhost');
    const path=resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
    if(!path.startsWith(root)){res.writeHead(403);res.end();return;}
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});
    res.end(await fs.readFile(path));
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.env.CHROMIUM_CHANNEL?{channel:process.env.CHROMIUM_CHANNEL}:{}),args:['--no-sandbox']});
const pages=['index','legislation','assessment','retirees','issues','monitor','sources','privacy'];
const dynamic={assessment:'#impactCitizen',retirees:'#jurisdictionRows .jurisdiction-country>summary',issues:'#issuesList .issue',monitor:'#monitorRecords .monitor-record',sources:'#legislativeTrends .trend-card'};
const scenarios=[
  {name:'reflow-400',width:320,height:256},
  {name:'reflow-200',width:640,height:512},
  {name:'landscape',width:844,height:390},
  {name:'spacing-mobile',width:320,height:844,spacing:true},
  {name:'spacing-desktop',width:1366,height:844,spacing:true},
  {name:'large-type-mobile',width:390,height:844,large:true},
  {name:'large-type-desktop',width:1366,height:844,large:true}
];
const problems=[];
async function check(page,tag){
  const layout=await page.evaluate(()=>{
    const width=document.documentElement.clientWidth;
    const overflow=document.documentElement.scrollWidth-width;
    const bad=[...document.querySelectorAll('button,summary,.mast a,.foot a,.page-toolbar a,.action-link,.assessment-button')]
      .filter(el=>el.getClientRects().length&&el.getBoundingClientRect().width>2&&getComputedStyle(el).visibility==='visible')
      .filter(el=>el.scrollWidth>el.clientWidth+4&&el.clientWidth>2)
      .map(el=>({name:el.textContent.trim().replace(/\s+/g,' ').slice(0,80),client:el.clientWidth,scroll:el.scrollWidth})).slice(0,8);
    const header=document.querySelector('header');
    const mast=header.getBoundingClientRect();
    return {width,overflow,bad,sticky:getComputedStyle(header).position==='sticky',mastHeight:mast.height,innerHeight};
  });
  if(layout.overflow>1||layout.bad.length)problems.push(tag+': '+JSON.stringify(layout));
  if(layout.sticky&&layout.mastHeight>layout.innerHeight*.3)problems.push(tag+': header obscures too much of viewport '+JSON.stringify(layout));
}
async function snapshot(page,name){
  if(process.env.READABILITY_VISUAL!=='1')return;
  const b=(await page.screenshot({type:'jpeg',quality:40,animations:'disabled'})).toString('base64');
  const lines=b.match(/.{1,8000}/g);
  for(let i=0;i<lines.length;i++)console.log('READABILITY_SHOT|'+name+'|'+(i+1)+'|'+lines.length+'|'+lines[i]);
}
async function keyboardActivate(page,selector){
  await page.locator(selector).first().focus();
  await page.keyboard.press('Enter');
}
async function focusVisible(page,selector,tag){
  try{
    await page.waitForFunction(sel=>{
      const el=document.querySelector(sel),header=document.querySelector('header');
      if(!el||document.activeElement!==el)return false;
      const rect=el.getBoundingClientRect(),sticky=getComputedStyle(header).position==='sticky'&&!header.contains(el);
      const top=sticky?Math.max(0,header.getBoundingClientRect().bottom):0;
      return rect.top>=top-3&&rect.top<innerHeight&&rect.bottom>top;
    },selector,{timeout:3000});
  }catch{
    problems.push(tag+': focus obscured or missing on '+selector+' '+JSON.stringify(await page.evaluate(sel=>({focused:document.activeElement?.outerHTML?.slice(0,160),rect:document.querySelector(sel)?.getBoundingClientRect(),header:document.querySelector('header').getBoundingClientRect(),scrollY,innerHeight}),selector)));
  }
}
try{
  for(const scenario of scenarios){
    const context=await browser.newContext({viewport:{width:scenario.width,height:scenario.height},reducedMotion:'reduce',bypassCSP:true});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    if(scenario.large){
      try{
        const cdp=await context.newCDPSession(page);
        await cdp.send('Page.setFontSizes',{fontSizes:{standard:32,fixed:32}});
      }catch(error){console.log('Font preference API unavailable: '+error.message);}
    }
    const ready=async slug=>{
      await page.goto(base+'/'+slug+'.html');
      await page.locator('h1').waitFor({state:'visible'});
      if(dynamic[slug])await page.locator(dynamic[slug]).first().waitFor({state:'visible'});
      if(scenario.large){
        const initial=await page.evaluate(()=>getComputedStyle(document.documentElement).fontSize);
        if(initial!=='32px'){
          // A test-only preference override when the DevTools font preference is unsupported.
          await page.addStyleTag({content:'html{font-size:200%!important}'});
          console.log(scenario.name+': test-only 200% root font override');
        }
        assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).fontSize),'32px');
        assert.ok(await page.evaluate(()=>parseFloat(getComputedStyle(document.body).fontSize)>=30),'Body copy must respect 200% text size');
      }
      if(scenario.spacing)await page.addStyleTag({content:'*:not(svg):not(svg *){line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    };
    for(const slug of pages){
      await ready(slug);
      const tag=scenario.name+'/'+slug;
      await check(page,tag);
      if(await page.locator('.mobile-menu-toggle').isVisible()){
        await keyboardActivate(page,'.mobile-menu-toggle');
        assert.equal(await page.locator('.mobile-menu-toggle').getAttribute('aria-expanded'),'true');
        assert.ok(await page.locator('#main-navigation a').last().isVisible());
        // Expanded menus must remain usable even when taller than the viewport.
        // Their temporary height is excluded from the persistent masthead check.
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
        if(overflow>1)problems.push(tag+': expanded navigation horizontal overflow '+overflow);
        await page.locator('#main-navigation a').last().focus();
        await page.keyboard.press('Escape');
        await focusVisible(page,'.mobile-menu-toggle',tag);
      }
      await keyboardActivate(page,'.skip-link');
      await focusVisible(page,'#main-content',tag);
      if(slug==='index'&&(scenario.name==='reflow-400'||scenario.name==='large-type-desktop')){
        await page.evaluate(()=>scrollTo(0,0));
        await snapshot(page,scenario.name+'-home');
      }
    }
    await ready('assessment');
    await page.locator('#impactCitizen').selectOption('yes');
    await page.locator('#impactCountry').selectOption('Malaysia');
    await page.locator('#impactResidence').selectOption('yes');
    await page.locator('#impactDays').selectOption('low');
    await page.locator('#impactEmployment').selectOption('none');
    await keyboardActivate(page,'#impactNext');
    await focusVisible(page,'fieldset[data-assessment-panel="1"] .assessment-step-heading',scenario.name+'/assessment-step');
    await page.locator('input[name="income"][value="foreign-pension"]').check();
    await page.locator("#impactPensionOrigin").selectOption("local");
    await keyboardActivate(page,'#impactCompareNow');
    await focusVisible(page,'#impactResultsTitle',scenario.name+'/assessment-results');
    await check(page,scenario.name+'/assessment-results');
    await keyboardActivate(page,'#compare-jurisdiction>summary');
    await keyboardActivate(page,'#impactJurisdiction details.country-pension>summary');
    await check(page,scenario.name+'/assessment-pension-comparison');
    await keyboardActivate(page,'#compare-double-tax>summary');
    await keyboardActivate(page,'#impactDoubleTax .assessment-summary-row>summary');
    await check(page,scenario.name+'/assessment-double-tax');

    if(scenario.name==='spacing-mobile')await snapshot(page,scenario.name+'-assessment');
    await ready('retirees');
    await page.locator('#jurisdictionCountry').selectOption('Malaysia');
    assert.equal(await page.locator('#jurisdictionRows tbody tr').count(),3);
    assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open][data-country="Malaysia"]').count(),1);
    await keyboardActivate(page,'#jurisdictionRows .pension-source-list summary');
    await check(page,scenario.name+'/pension-details');
    if(scenario.name==='reflow-400'||scenario.name==='large-type-mobile')await snapshot(page,scenario.name+'-pensions');
    if(errors.length)problems.push(scenario.name+': '+errors.join('; '));
    console.log('READABILITY '+scenario.name+': 8 pages plus assessment and pension interactions checked');
    await context.close();
  }
  assert.equal(problems.length,0,'Readability findings:\n'+problems.join('\n'));
  console.log('PASS: 56 page/scenario combinations, reflow, larger fonts, adjusted spacing, and key interactions.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
