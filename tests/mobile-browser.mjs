// Real Chromium viewport checks. Run with: npm install --no-save playwright
// Then: npx playwright install chromium && node tests/mobile-browser.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// Optional read-only link audit in the browser job, without repository credentials.
if(process.env.GITHUB_EVENT_NAME==="push" && process.env.GITHUB_EVENT_PATH){
 const event=JSON.parse(await fs.readFile(process.env.GITHUB_EVENT_PATH,"utf8"));
 if(event.head_commit?.message?.includes("[browser-sources]")) await import("./source-browser.mjs");
 if(event.head_commit?.message?.includes("[browser-alternatives]")) await import("./source-browser.mjs?alternatives");
 if(event.head_commit?.message?.includes("[source-links]")){
   const {execFileSync}=await import('node:child_process');
   execFileSync("python3",["tests/source-links.py"],{stdio:"inherit",env:{PATH:process.env.PATH}});
 }
}
const root=fileURLToPath(new URL('..',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');
    const path=resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
    if(!path.startsWith(root)) {res.writeHead(403);res.end();return;}
    const buffer=await fs.readFile(path);
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(buffer);
  } catch {res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.env.CHROMIUM_CHANNEL?{channel:process.env.CHROMIUM_CHANNEL}:{}),args:['--no-sandbox']});
const pages=['index','legislation','assessment','retirees','issues','monitor','sources','privacy'];
// Optional snapshots for a visual design review. Split the encoded JPEG into bounded log lines.
async function visualShot(page, name) {
  if(process.env.VISUAL_AUDIT!=='1') return;
  const encoded=(await page.screenshot({type:'jpeg',quality:33,animations:'disabled'})).toString('base64');
  const chunks=encoded.match(/.{1,8000}/g);
  for(let i=0;i<chunks.length;i++) console.log('VISUAL_SHOT|'+name+'|'+(i+1)+'|'+chunks.length+'|'+chunks[i]);
}
async function noOverflow(page, label) {
 const bounds=await page.evaluate(()=>({doc:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
 assert.ok(bounds.doc<=bounds.viewport+1,`${label}: horizontal page overflow ${bounds.doc} > ${bounds.viewport}`);
}
async function visible(page,selector) {
 await page.locator(selector).first().waitFor({state:'visible'});
}
async function rowsReady(page) {await visible(page,'#jurisdictionRows .jurisdiction-country>summary');}
async function compactDisclosure(card,width,opened=false){
 const summary=card.locator(':scope > summary');
 const result=await summary.evaluate(el=>{const style=getComputedStyle(el);return {padding:[parseFloat(style.paddingTop),parseFloat(style.paddingLeft)],height:el.getBoundingClientRect().height,marker:getComputedStyle(el,'::after').content};});
 assert.deepEqual(result.padding,[8,width<=600?10:12],`${width}px disclosure spacing`);
 assert.ok(result.height>=48,`${width}px disclosure touch target`);
 assert.equal(result.marker,opened?'"−"':'"+"');
 assert.equal(await card.getAttribute('open'),opened?'':null);
}

async function labels(page,selector,expected) {
 const values=await page.locator(selector).evaluateAll(els=>els.map(el=>getComputedStyle(el,'::before').content));
 assert.ok(values.some(x=>x.includes(expected)),`Missing responsive label: ${expected}`);
}
try {
 for(const width of [320,390,768,1001,1366]){
   const context=await browser.newContext({viewport:{width,height:844},isMobile:width<768,hasTouch:width<768,deviceScaleFactor:1});
   const page=await context.newPage();
   let firstFooterHeight, firstHeaderHeight;
   const targets=new Map(), internal=[];
   for(const slug of pages) {
     await page.goto(base+'/'+slug+'.html');
     await visible(page,'.page-banner h1');
     if(slug==='retirees') await rowsReady(page);
     if(slug==='issues') await visible(page,'#issuesList .issue');
     if(slug==='legislation'){
       assert.equal(await page.locator('#legislation .leg-subject > .subject-link:last-child').count(),6);
       const incomeCard=page.locator('.leg-subject').filter({hasText:'Income, treaties and retirement'});
       assert.equal(await incomeCard.locator('a').count(),1);
       assert.match(await incomeCard.innerText(),/Social Security/);
       const guide=page.locator('#income-guide');
       await page.locator('a[href="#income-guide"]').click();
       await visible(page,'#income-guide[open] .compact-disclosure-body');
       assert.equal(await guide.locator('.leg-subject > .subject-link:last-child').count(),6);
       assert.equal(await guide.locator('a[href="retirees.html"]').count(),1);
       assert.match(await guide.innerText(),/\$8,000/);
       assert.match(await guide.innerText(),/Pensions and annuities/);
       assert.match(await guide.innerText(),/Social Security/);
       await noOverflow(page,`${width}px income guide`);
       await page.reload();
       await visible(page,'#income-guide[open] .leg-subject');
       assert.ok(page.url().endsWith('/legislation.html#income-guide'));
       await guide.locator('summary').click();
       const comparison=page.locator('.text-review-details');
       await compactDisclosure(comparison,width);
       const body=comparison.locator('.compact-disclosure-body');
       assert.equal(await body.isVisible(),false);
       await comparison.locator('summary').press('Space');
       await compactDisclosure(comparison,width,true);
       assert.equal(await body.isVisible(),true);
       assert.equal(await body.locator('li').count(),4);
       assert.equal(await page.locator('a[href="https://www.govinfo.gov/content/pkg/BILLS-119s5999is/html/BILLS-119s5999is.htm"]').count(),1);
       await noOverflow(page,`${width}px expanded legislative text comparison`);
       if(width===390) await visualShot(page,'legislation-comparison-expanded-390');
       await comparison.locator('summary').click();
       await compactDisclosure(comparison,width);
     }

     if(slug==='monitor') {
       await visible(page,'#trendSignals .trend-signals a');
       assert.equal(await page.locator('#trendSignals .trend-signals a').count(),8);
       await visible(page,'#monitorRecords .monitor-record');
       const history=page.locator('.official-history');
       const record=page.locator('#monitorRecords .monitor-record').first();
       assert.equal(await page.locator('#monitorRecords .monitor-record[open]').count(),0);
       await compactDisclosure(history,width);
       await compactDisclosure(record,width);
       await history.locator('summary').click();
       await compactDisclosure(history,width,true);
       await record.locator('summary').press('Space');
       await compactDisclosure(record,width,true);
       assert.equal(await record.locator('.compact-disclosure-body').isVisible(),true);
       await noOverflow(page,`${width}px expanded monitor history and record`);
       if(width===390) await visualShot(page,'monitor-record-expanded-390');
       await record.locator('summary').click();
       await history.locator('summary').click();

     }
     if(slug==='sources') {
       await visible(page,'#legislativeTrends .trend-card');
       assert.equal(await page.locator('#legislativeTrends .trend-card').count(),8);
       const second=page.locator('#legislativeTrends .trend-card').nth(1);
       assert.equal(await page.locator('#legislativeTrends .trend-card[open]').count(),0);
       await compactDisclosure(second,width);
       assert.equal(await second.locator('.trend-financial').isVisible(),false);

       await second.locator('summary').first().click();
       await visible(page,'#legislativeTrends .trend-card[open] .trend-cbt');
       assert.equal(await second.getAttribute('open'),'');
       await compactDisclosure(second,width,true);
       assert.equal(await second.locator('.trend-financial').isVisible(),true);
       const trendSources=second.locator('.watch-provision');
       await compactDisclosure(trendSources,width);
       await trendSources.locator('summary').press('Space');
       await compactDisclosure(trendSources,width,true);
       await noOverflow(page,`${width}px expanded trend primary sources`);
       if(width===390) await visualShot(page,'sources-trend-expanded-390');
       await trendSources.locator('summary').click();

       await noOverflow(page,`${width}px expanded legislative trend comparison`);
       await second.locator('summary').first().click();

       await visible(page,'#impactWatch .watch-impact');
       assert.equal(await page.locator('#impactWatch .watch-impact').count(),14);
       assert.equal(await page.locator('#impactWatch .watch-rec').count(),0);
       assert.equal(await page.locator('#impactWatch .watch-problem').count(),14);
       assert.equal(await page.locator('#impactWatch .watch-case').count(),14);
       assert.equal(await page.locator('#impactWatch .watch-consequence').count(),14);
       assert.equal(await page.locator('#impactWatch .watch-monitoring').count(),14);
       const question=page.locator('#impactWatch .watch-monitoring').first();
       const references=page.locator('#impactWatch .watch-impact').first().locator('.watch-provision:not(.watch-monitoring)');
       await compactDisclosure(question,width);
       await compactDisclosure(references,width);
       await question.locator('summary').click();
       await compactDisclosure(question,width,true);
       await references.locator('summary').press('Space');
       await compactDisclosure(references,width,true);
       await noOverflow(page,`${width}px expanded statutory references`);
       await references.locator('summary').click();
       await noOverflow(page,`${width}px expanded impact monitoring questions`);
       await page.locator('#impactWatch .watch-monitoring>summary').first().click();
     }
     await noOverflow(page,`${width}px ${slug}`);
     if(width<=600 && ['sources','monitor'].includes(slug)){
       const links=page.locator('.page-toolbar a');
       const [a,b]=await links.evaluateAll(els=>els.slice(0,2).map(el=>{const {x,y,width,height}=el.getBoundingClientRect();return {x,y,width,height};}));
       assert.ok(Math.abs(a.y-b.y)<=1&&Math.abs(a.height-b.height)<=1,`${width}px ${slug}: uneven toolbar actions`);
     }
     if(width===390) { await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'})); await visualShot(page,slug+'-390'); }
     assert.equal(await page.locator('.brand').getAttribute('aria-label'),'RBT Legislation Watch — Home');
     await page.mouse.move(0,0);
     for(const button of await page.locator('main button').all()) {
       if(!await button.isVisible()) continue;
       const {height,radius}=await button.evaluate(el=>({height:el.getBoundingClientRect().height,radius:getComputedStyle(el).borderTopLeftRadius}));
       assert.ok(height>=44,`${width}px ${slug}: undersized button`);
       assert.equal(radius,'6px',`${width}px ${slug}: inconsistent button shape`);
     }
     for(const field of await page.locator('main select,main input[type="search"],main input[type="number"]').all()) {
       if(!await field.isVisible()) continue;
       const style=await field.evaluate(el=>({height:el.getBoundingClientRect().height,radius:getComputedStyle(el).borderTopLeftRadius,border:getComputedStyle(el).borderTopColor,font:getComputedStyle(el).fontSize,disabled:el.matches(':disabled')}));
       assert.ok(style.height>=46,`${width}px ${slug}: undersized form field`);
       assert.equal(style.radius,'6px');
       assert.equal(style.border,style.disabled?'rgb(192, 200, 209)':'rgb(116, 135, 158)',`${width}px ${slug}: inconsistent field outline`);
       assert.equal(style.font,width<=1000?'16px':'14px',`${width}px ${slug}: inconsistent field font`);
     }
     for(const selected of await page.locator('main .filter[aria-pressed="true"],main .assessment-steps button[aria-current="step"]').all()) {
       if(!await selected.isVisible()||!await selected.isEnabled()) continue;
       assert.equal(await selected.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(19, 42, 71)',`${width}px ${slug}: inconsistent selected state`);
     }

     if(slug==='index'){
       assert.equal(await page.locator('.page-content > .home-directory:only-child .home-tile').count(),6);
       assert.equal(await page.locator('.home-directory > .home-grid:last-child').count(),1);
     }
     const audit=await page.evaluate(()=>{
       const links=[...document.querySelectorAll('a[href]')].map(a=>new URL(a.href,location.href));
       const issues=[];
       for(const el of document.querySelectorAll('.home-tile,.leg-subject,.panel,.impact-form.assessment-form,.jurisdiction-filters,.issue-list .issue,.trend-signals a,.watch-impact')){
         if(!el.getClientRects().length)continue;
         const style=getComputedStyle(el);
         if(style.borderTopLeftRadius!=='8px')issues.push(el.className+' radius '+style.borderTopLeftRadius);
       }
       for(const el of document.querySelectorAll('.subject-link,.page-actions a,.watch-impact-links a,.page-toolbar a,.trend-signals a')){
         const box=el.getBoundingClientRect();
         if(!box.height)continue;
         if(box.height<44||el.scrollWidth>el.clientWidth+1)issues.push(el.textContent+' size');
       }
       return {issues,ids:[...document.querySelectorAll('[id]')].map(el=>el.id),
         links:links.filter(u=>u.origin===location.origin&&u.pathname.endsWith('.html')).map(u=>[u.pathname.slice(1,-5),decodeURIComponent(u.hash.slice(1))])};
     });
     assert.deepEqual(audit.issues,[],width+'px '+slug+' card and link sizing');
     targets.set(slug,new Set(audit.ids));
     for(const [dest,id] of audit.links)internal.push({slug,dest,id});
     const expectedSpacing=width<=780?12:16;
     const contentSpacing=await page.locator('.page-content').evaluate(el=>{const s=getComputedStyle(el);return {gap:parseFloat(s.rowGap),top:parseFloat(s.paddingTop),minHeight:s.minHeight};});
     assert.equal(contentSpacing.gap,expectedSpacing,`${width}px ${slug}: inconsistent section gap`);
     assert.equal(contentSpacing.top,expectedSpacing,`${width}px ${slug}: inconsistent content padding`);
     assert.equal(contentSpacing.minHeight,'0px');
     const cardSelectors={index:'.home-tile',legislation:'.leg-subject',assessment:'.impact-form.assessment-form',retirees:'.jurisdiction-filters',issues:'.issue>summary',monitor:'.monitor-grid>.panel',sources:'.watch-topic-panel',privacy:'.privacy-panel'};
     const compactCard=page.locator(cardSelectors[slug]).first();
     await compactCard.waitFor({state:'visible'});
     const cardSpacing=await compactCard.evaluate(el=>{const s=getComputedStyle(el);return [parseFloat(s.paddingTop),parseFloat(s.paddingLeft)];});
     assert.deepEqual(cardSpacing,slug==='issues'?[8,width<=600?10:12]:[expectedSpacing,expectedSpacing],`${width}px ${slug}: inconsistent card padding`);
     if(slug==='issues'){
       const cards=page.locator('#issuesList .issue');
       const first=cards.first(), second=cards.nth(1), summary=first.locator('summary');
       assert.equal(await cards.count(),15);
       assert.equal(await page.locator('#issuesList .issue[open]').count(),0);
       assert.equal(await summary.evaluate(el=>getComputedStyle(el,'::after').content),'"+"');
       assert.ok((await summary.boundingBox()).height>=48);
       assert.equal(await first.locator('.issue-overview').isVisible(),false);
       await summary.click();
       assert.equal(await summary.evaluate(el=>getComputedStyle(el,'::after').content),'"−"');
       assert.equal(await first.locator('.issue-overview').isVisible(),true);
       assert.equal(await first.locator('dt').count(),2);
       await second.locator('summary').press('Space');
       assert.equal(await page.locator('#issuesList .issue[open]').count(),2);
       await noOverflow(page,`${width}px expanded issue cards`);
       assert.equal(await first.locator('.details dl').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),width<=600?1:2);
       if(width===390) await visualShot(page,'issue-tracker-expanded-390');
       await second.locator('summary').click();
       await summary.click();
       assert.equal(await page.locator('#issuesList .issue[open]').count(),0);
     }
     if(slug==='retirees'){
       assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country').count(),15);
       assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
       await page.locator('#jurisdictionRows .jurisdiction-country>summary').first().click();
       const cell=page.locator('#jurisdictionRows tbody tr td').first();
       const cellPadding=await cell.evaluate(el=>parseFloat(getComputedStyle(el).paddingTop));
       assert.equal(cellPadding,width<=780?8:10,`${width}px retirement table: inconsistent cell spacing`);
       await page.locator('#jurisdictionRows .jurisdiction-country>summary').first().click();
     }

     const footer=page.locator('footer');
     const privacy=footer.locator('a[href="privacy.html"]'), top=footer.locator('a[href="#top"]');
     assert.equal(await privacy.count(),1);
     assert.equal(await top.count(),1);
     // Measure all three boxes in the same layout frame. Smooth scrolling or
     // scroll anchoring after a disclosure closes can shift viewport y between
     // separate asynchronous measurements without changing the alignment.
     const {footerBox,privacyBox,topBox}=await footer.evaluate(el=>{
       const box=node=>{const {x,y,width,height}=node.getBoundingClientRect();return {x,y,width,height};};
       return {footerBox:box(el),privacyBox:box(el.querySelector('a[href="privacy.html"]')),topBox:box(el.querySelector('a[href="#top"]'))};
     });
     assert.ok(privacyBox.height>=36 && topBox.height>=36,`${width}px ${slug}: footer links too small`);
     assert.ok(Math.abs(privacyBox.y-topBox.y)<=1,`${width}px ${slug}: footer links are not aligned`);
     assert.ok(privacyBox.x+privacyBox.width+8<=topBox.x,`${width}px ${slug}: footer links overlap or crowd`);
     assert.ok(footerBox.height<=(width<=720?124:70),`${width}px ${slug}: footer is unnecessarily tall (${footerBox.height}px)`);
     if(firstFooterHeight===undefined) firstFooterHeight=footerBox.height;
     assert.ok(Math.abs(footerBox.height-firstFooterHeight)<=1,`${width}px ${slug}: inconsistent footer height`);
     const mast=page.locator('header').first(), mastBox=await mast.boundingBox();
     assert.ok(mastBox.height<=76,`${width}px ${slug}: masthead is unnecessarily tall (${mastBox.height}px)`);
     if(firstHeaderHeight===undefined) firstHeaderHeight=mastBox.height;
     assert.ok(Math.abs(mastBox.height-firstHeaderHeight)<=1,`${width}px ${slug}: inconsistent masthead height`);
     const bannerStyle=await page.locator('.page-banner > .wrap').evaluate(el=>{const s=getComputedStyle(el);return {minHeight:s.minHeight,padding:Number.parseFloat(s.paddingBlockStart),paddingEnd:Number.parseFloat(s.paddingBlockEnd)};});
     assert.equal(bannerStyle.minHeight,'0px');
     assert.ok(bannerStyle.padding<=14 && bannerStyle.paddingEnd<=14,`${width}px ${slug}: oversized banner padding`);
     const menu=page.locator('.mobile-menu-toggle');
     const nav=page.locator('#main-navigation');
     if(width<=1000){
       assert.equal(await menu.isVisible(),true);
       assert.equal(await nav.isVisible(),false);
       assert.ok((await menu.boundingBox()).height>=44);
       await menu.click();
       assert.equal(await menu.getAttribute('aria-expanded'),'true');
       for(const link of await nav.locator('a').all()) {
         assert.equal(await link.isVisible(),true);
         assert.ok((await link.boundingBox()).height>=44,`${width}px ${slug}: small navigation target`);
       }
       assert.ok((await mast.boundingBox()).height<=270,`${width}px ${slug}: expanded navigation unnecessarily tall`);
       await noOverflow(page,`${width}px open menu ${slug}`);
       if(slug==='index'&&width===390) await visualShot(page,'open-menu-390');
       await page.keyboard.press('Escape');
       assert.equal(await menu.evaluate(el=>el===document.activeElement),true);
       assert.equal(await nav.isVisible(),false);
       assert.equal(await menu.getAttribute('aria-expanded'),'false');
     } else {
       assert.equal(await menu.isVisible(),false);
       assert.equal(await nav.isVisible(),true);
       for(const link of await nav.locator('a').all()) assert.ok((await link.boundingBox()).height>=44);
     }
   }
   await page.goto(base+'/index.html');
   const broken=internal.filter(({dest,id})=>!targets.has(dest)||(id&&!targets.get(dest).has(id)));
   assert.deepEqual(broken,[],width+'px internal destinations');
   console.log('PASS: '+width+'px '+internal.length+' internal links and fragments');
   // Follow every primary destination and verify the current-page indicator.
   for (const slug of pages.filter(x=>!['index','privacy'].includes(x))) {
     if(width<=1000) await page.locator('.mobile-menu-toggle').click();
     await page.locator('#main-navigation a[href="'+slug+'.html"]').click();
     await visible(page,'.page-banner h1');
     assert.ok(page.url().endsWith('/'+slug+'.html'));
     assert.equal(await page.locator('#main-navigation a[aria-current="page"]').getAttribute('href'),slug+'.html');
   }
   await page.locator('.brand').click();
   assert.ok(page.url().endsWith('/index.html'));
   await page.locator('footer a[href="privacy.html"]').click();
   assert.ok(page.url().endsWith('/privacy.html'));
   assert.equal(await page.locator('footer a[href="privacy.html"]').getAttribute('aria-current'),'page');
   await page.locator('.brand').click();
   assert.equal(await page.locator('#featured-legislation').count(),0);
   assert.equal(await page.locator('.home-tile').count(),6);
   if(width<=1000) await page.locator('.mobile-menu-toggle').click();
   await page.locator('#main-navigation a[href="assessment.html"]').click();
   await visible(page,'#impactCitizen');
   assert.ok(await page.locator('#impactCountry').isHidden());
   await page.locator('#impactCitizen').selectOption('no');
   assert.match(await page.locator('#impactScope').innerText(),/Outside the scope/);
   assert.ok(await page.locator('#impactCompareNow').isHidden());
   await page.locator('#impactCitizen').selectOption('yes');
   await visible(page,'#impactCountry');
   await page.locator('#impactCountry').selectOption('Malaysia');
   await page.locator('#impactResidence').selectOption('yes');
   await page.locator('#impactDays').selectOption('low');
   await page.locator('#impactEmployment').selectOption('none');
   await page.locator('#impactNext').click();
   await visible(page,'input[name="income"][value="foreign-pension"]');
   await page.locator('input[name="income"][value="foreign-pension"]').check();
   await page.locator("#impactPensionOrigin").selectOption("local");
   await page.locator('input[name="income"][value="social-security"]').check();
   await noOverflow(page,`${width}px income step`);
   await page.locator('#impactCompareNow').click();
   await visible(page,'#impactComparison');
   assert.equal(await page.locator('#impactSections>.assessment-disclosure').count(),7);
   assert.equal(await page.locator('#impactSections>.assessment-disclosure[open]').count(),0);
   assert.ok(await page.locator('#impactDecision .decision-head').isVisible());
   assert.ok(await page.locator('#impactCollapseAll').isDisabled());
   await page.locator('#compare-jurisdiction>summary').click();
   await visible(page,'#impactJurisdiction .jurisdiction-summary');
   await page.locator('#impactJurisdiction details.country-pension>summary').click();
   assert.equal(await page.locator('#impactJurisdiction table.pension-view tbody tr').count(),3);
   assert.ok(await page.locator('#impactJurisdiction table.pension-view').isVisible());
   await noOverflow(page,`${width}px shared assessment pension comparison`);
   await page.locator('#compare-overview>summary').click();
   await page.locator('#impactOverview .assessment-summary-row>summary').first().click();
   assert.equal(await page.locator('#impactSections>.assessment-disclosure[open]').count(),2);
   await noOverflow(page,`${width}px assessment results`);
   if(width===390) { await page.locator('#impactComparison').scrollIntoViewIfNeeded(); await visualShot(page,'assessment-results-390'); }
   if(width<=720) {
     assert.equal(await page.locator('.assessment-summary-pair').first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),1);
     assert.equal(await page.locator('.mobile-regime').first().isVisible(),true);
   }
   await page.locator('#impactCollapseAll').click();
   assert.equal(await page.locator('#impactSections details[open]').count(),0);
   await page.locator('#compare-estimates>summary').click();
   await page.locator('#compare-niit>summary').click();
   for(const [id,value] of Object.entries({estimateCbtTax:'2000',estimateCbtFees:'800',estimateRbtTax:'1000',estimateRbtFees:'200',estimateOnce:'3000'})) await page.locator('#'+id).fill(value);
   await page.locator('#estimateCalculate').click();
   await visible(page,'#impactEstimateResult .estimate-table');
   assert.match(await page.locator('#impactEstimateResult').innerText(),/RBT costs \$5,000.00 less/);
   await noOverflow(page,`${width}px financial and NIIT estimates`);
   if(width<=600){
     await labels(page,'#impactEstimateResult td','CBT');
     await labels(page,'#niitScenarioResult td','Proposed rate');
   }
   await page.goto(base+'/retirees.html');
   await rowsReady(page);
   assert.ok(await page.locator('#jurisdictionCount').evaluate(el=>el.compareDocumentPosition(document.querySelector('.jurisdiction-table-wrap'))&Node.DOCUMENT_POSITION_FOLLOWING));
   await page.locator('#jurisdictionNext').click();
   assert.match(await page.locator('#jurisdictionCount').innerText(),/16–30/);
   await page.locator('#jurisdictionPrevBottom').click();
   assert.match(await page.locator('#jurisdictionCount').innerText(),/1–15/);
   assert.equal(await page.locator('#jurisdictionPrevBottom').isDisabled(),true);
   await page.locator('#jurisdictionRows .jurisdiction-country>summary').nth(0).click();
   await page.locator('#jurisdictionRows .jurisdiction-country>summary').nth(1).click();
   assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),2);
   await page.locator('#jurisdictionCollapseAll').click();
   assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
   if(width===390){
      await page.locator('#jurisdictionShowAll').click();
      assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country').count(),127);
      assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
      await page.locator('#jurisdictionShowAll').click();
      assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country').count(),15);
   }
   await page.locator('#pensionNotes > summary').click();
   assert.equal(await page.locator('#pensionNotes').getAttribute('open'),'');
   await page.locator('#pensionNotes > summary').click();
   await page.locator('#jurisdictionCountry').selectOption('Malaysia');
   await rowsReady(page);
   assert.match(await page.locator('#jurisdictionRows').innerText(),/Malaysia/);
   assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open][data-country="Malaysia"]').count(),1);
   await page.locator('#jurisdictionRows .jurisdiction-country>summary').click();
   assert.equal(await page.locator('#jurisdictionRows .jurisdiction-country[open]').count(),0);
   await page.locator('#jurisdictionRows .jurisdiction-country>summary').click();
   assert.equal(await page.locator('#jurisdictionRows tbody tr').count(),3);
   assert.equal(await page.locator('#jurisdictionRows .jurisdiction-pension-basis').count(),1);
   assert.equal(await page.locator('#jurisdictionRows .pension-source-list').count(),1);
   const compactMetrics=await page.locator('#jurisdictionRows .jurisdiction-country[open]').evaluate(el=>{
     const table=el.querySelector('table'),basis=el.querySelector('.jurisdiction-basis-pair');
     const cols=getComputedStyle(basis).gridTemplateColumns.split(' ').length;
     return {height:Math.round(el.getBoundingClientRect().height),cols,tableWidth:table.getBoundingClientRect().width,available:table.parentElement.clientWidth};
   });
   assert.equal(compactMetrics.cols,width<=600?1:2);
   assert.ok(compactMetrics.tableWidth<=compactMetrics.available+1,'Expanded retirement comparison fits its container');
   if(width===1366)assert.ok(compactMetrics.height<1100,'Expanded Malaysia desktop comparison remains compact: '+compactMetrics.height);
   if(width===390)assert.ok(compactMetrics.height<2650,'Expanded Malaysia mobile comparison remains compact: '+compactMetrics.height);
   console.log('RETIREMENT_COMPACT '+width+'px '+JSON.stringify(compactMetrics));

   await noOverflow(page,`${width}px local pensions`);
   assert.ok(await page.locator('#jurisdictionRows td[headers]').evaluateAll(cells=>cells.every(cell=>cell.getAttribute('headers').split(' ').every(id=>document.getElementById(id)))), 'Pension cell header associations');
   const row=page.locator('#jurisdictionRows tbody tr').first();
   const backgrounds=await row.locator('td').evaluateAll(cells=>cells.map(c=>getComputedStyle(c).backgroundColor));
   assert.notEqual(backgrounds[1],backgrounds[2],'CBT and RBT require distinct backgrounds');
   assert.equal(await page.locator('#jurisdictionShowAll').isDisabled(),true);
   if(width===390) { await page.locator('#jurisdictionRows tbody tr').first().scrollIntoViewIfNeeded(); await visualShot(page,'pension-result-390'); }
   if(width<=980){
     await labels(page,'#jurisdictionRows td','Remain on CBT');
     await labels(page,'#jurisdictionRows td','Elect RBT (proposed)');
   }
   if(width<=600) assert.equal(await page.locator('#jurisdictionRows tbody tr').first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),1);
   const selectedCountry=await page.locator('#jurisdictionCountry').inputValue();
   await page.locator('[data-retirement-view="double"]').click();
   await visible(page,'#doubleTaxGuide');
   await visible(page,'#jurisdictionRows .tax-overlap');
   assert.equal(await page.locator('#jurisdictionCountry').inputValue(),selectedCountry);
   assert.equal(await page.locator('#jurisdictionRows .pension-view').count(),0);
   await noOverflow(page,width+'px double taxation');
   await page.locator('[data-retirement-view="social"]').click();
   assert.equal(await page.locator('#doubleTaxGuide').isVisible(),false);
   await rowsReady(page);
   await noOverflow(page,`${width}px Social Security`);
   assert.equal(await page.locator('#jurisdictionRows .social-view tbody td').count(),4);
   assert.equal(await page.locator('#jurisdictionRows td[data-label="Income-tax treaty"]').count(),0);
   assert.ok(await page.locator('#jurisdictionRows td[headers]').evaluateAll(cells=>cells.every(cell=>cell.getAttribute('headers').split(' ').every(id=>document.getElementById(id)))), 'Social Security cell header associations');
   if(width<=980) await labels(page,'#jurisdictionRows td','U.S. Social Security — CBT');
   console.log(`PASS: ${width}px — eight pages, compact masthead, banner, footer, cards, tables, controls and section spacing, menu, assessment steps/results, estimates, pension and Social Security cards`);
   await context.close();
 }
 const noJS=await browser.newContext({viewport:{width:390,height:844},javaScriptEnabled:false});
 const fallback=await noJS.newPage();
 await fallback.goto(base+'/index.html');
 assert.equal(await fallback.locator('#main-navigation').isVisible(),true);
 await noJS.close();
 console.log('PASS: navigation remains available without JavaScript');
} finally {
 await browser.close();
 await new Promise(resolve=>server.close(resolve));
}
