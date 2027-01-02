import fs from 'node:fs';
import assert from 'node:assert/strict';
import {evaluateProfile, treatyStatus, profiles, renderComparison, countries, getRetireeJurisdiction, matchRetireeJurisdictions, renderJurisdictionRows, renderJurisdictionDisclosures, retireeScenario, foreignPensionComparison, groupComparisonTopics, summarizeProfile, renderOverview, renderDoubleTax, assessAdvantage, compareEstimatedCosts, renderCostEstimate, renderDecision, mountImpact, mountRetireeDirectory} from '../assets/impact.js';
import {pensionTypes} from '../assets/pension-types.js';
const monitor=JSON.parse(fs.readFileSync(new URL('../data/monitor.json',import.meta.url),'utf8'));
const data=JSON.parse(fs.readFileSync(new URL('../data/research.json',import.meta.url),'utf8'));
const mk=()=>({innerHTML:"",textContent:"",disabled:true,value:"",events:{},attributes:{},dataset:{},addEventListener(action,fn){this.events[action]=fn},setAttribute(k,v){this.attributes[k]=v},click(){this.events.click?.()}});
const nodes=new Map();
const filters=['All','Banking','Retirement','Transition','Compliance','Investment income'].map(filter=>({...mk(),dataset:{filter}}));
const impactPreset={...mk(),dataset:{impactProfile:"retiree"}};
const monitorMore={...mk(),dataset:{}};
let download;
globalThis.document={querySelector(sel){if(!nodes.has(sel))nodes.set(sel,mk());return nodes.get(sel)},querySelectorAll(sel){return sel==="#issues [data-filter]"?filters:sel===".filter"?[...filters,impactPreset,monitorMore]:[]},createElement(){return {...mk(),click(){download=this.download}}}};
globalThis.fetch=async(url)=>({ok:true,json:async()=>String(url).endsWith("monitor.json")?monitor:data});
await import(new URL('../assets/app.js',import.meta.url).href);
await new Promise(resolve=>setTimeout(resolve,50));
const $=selector=>document.querySelector(selector);
const htmlFile=name=>fs.readFileSync(new URL("../"+name,import.meta.url),"utf8");
for(const name of ["monitor.html"]){assert.match(htmlFile(name),/within ten days of presentment, excluding Sundays/);assert.match(htmlFile(name),/If adjournment prevents return/);assert.doesNotMatch(htmlFile(name),/Pending bills lapse/);}
assert.match(htmlFile("assessment.html"),/Expected counted days in the United States and its possessions in the calendar year for which you are comparing CBT and RBT/);
assert.match(htmlFile("assessment.html"),/medical-condition, exempt-individual and Canada\/Mexico commuter exclusions do not apply/);
assert.match(htmlFile("retirees.html"),/actual local tax liability can differ/);
assert.match(htmlFile("assessment.html"),/value="head">Head of household<\/option><option value="surviving">Qualifying surviving spouse/);
assert.match(htmlFile("assets/jurisdiction-treaties.js"),/2009 Protocol art\. VI/);
assert.match(htmlFile("assets/jurisdiction-treaties.js"),/treaty-france-pr2-1132009\.pdf/);
const issuePage=fs.readFileSync(new URL("../issues.html",import.meta.url),"utf8");
assert.doesNotMatch(issuePage,/class="stats"|id="(?:issueCount|highCount|topicCount)"|View topics and sources|Open analytical questions|Priority issues/);
assert.match(issuePage,/id="dataStatus" role="status"/);
assert.doesNotMatch($("#issuesList").innerHTML,/class="pill |<dt>Record|review item \d+|Open analytical question|Confirmed introduced text/i);
assert.match($("#issuesList").innerHTML,/Identity verification and privacy/);
for(const term of ["review item","Open analytical question","Confirmed introduced text"]){
  $("#search").value=term;
  $("#search").events.input();
  assert.match($("#issuesList").innerHTML,/No issues match/);
}
$("#search").value="";
$("#search").events.input();
assert.equal(($("#topics").innerHTML.match(/class="topic-links"/g)||[]).length,data.topics.length);
for(const topic of ["RBT / CBT","FATCA / FBAR","NIIT / investment income","Social Security / payroll","Foreign tax / pensions"])assert.ok($("#topics").innerHTML.includes("monitor.html?topic="+encodeURIComponent(topic)+"#tracked-records"));
assert.match($("#topics").innerHTML,/ustaxcourt.gov\/find-an-opinion/);
assert.equal(($("#issuesList").innerHTML.match(/<details /g)||[]).length,data.issues.length);
assert.equal(($("#issuesList").innerHTML.match(/Official introduced bill text/g)||[]).length,15);
for(const issue of data.issues){const source=data.sources.find(x=>x.id===issue.sourceId);assert.ok($("#issuesList").innerHTML.includes(source.url));}
assert.doesNotMatch($("#issuesList").innerHTML,/<dt>Revision<\/dt>/);
assert.equal(($("#issuesList").innerHTML.match(/<details class="trend-card issue"/g)||[]).length,data.issues.length);
assert.equal(($("#issuesList").innerHTML.match(/<p class="issue-overview">/g)||[]).length,data.issues.length);
for(const summary of $("#issuesList").innerHTML.matchAll(/<summary>([\s\S]*?)<\/summary>/g))assert.doesNotMatch(summary[1],/<p\b|class="arrow"/);

impactPreset.click();
assert.equal(($("#issuesList").innerHTML.match(/<details /g)||[]).length,data.issues.length);
assert.equal(($("#issuesList").innerHTML.match(/Official introduced bill text/g)||[]).length,15);
for(const issue of data.issues){const source=data.sources.find(x=>x.id===issue.sourceId);assert.ok($("#issuesList").innerHTML.includes(source.url));}
assert.equal(impactPreset.events.click,undefined);
assert.equal(monitorMore.events.click,undefined);
assert.match($("#issuesList").innerHTML,/<dt>Provision<\/dt>[\s\S]*<dt>Consequence<\/dt>/);
filters.at(-1).click();
assert.equal(($("#issuesList").innerHTML.match(/<details /g)||[]).length,data.issues.filter(i=>i.category==="Investment income").length);
assert.match($("#issuesList").innerHTML,/Net investment income tax/);
filters[0].click();
$("#search").value="cross-reference";
$("#search").events.input();
assert.equal(($("#issuesList").innerHTML.match(/<details /g)||[]).length,data.issues.filter(i=>Object.entries(i).filter(([key])=>key!=="recommendation").map(([,value])=>value).join(" ").toLowerCase().includes("cross-reference")).length);
$("#search").value="zzzz invalid";
$("#search").events.input();
assert.match($("#issuesList").innerHTML,/No issues match/);
assert.equal($("#download").disabled,false);
$("#download").click();
assert.equal(download,"rbt-watch-research.json");
if (!data.legislativeEvents.length) assert.match($("#legislativeEvents").innerHTML,/No verified congressional actions/);
assert.equal(($("#researchActivity").innerHTML.match(/<article /g)||[]).length,data.researchActivity.length);
console.log('PASS: data load, counts, category filters, search, empty state, export and timeline rendering in mocked DOM');

assert.match($("#monitorState").innerHTML,monitor.lastAttempt?.status==="incomplete"?/Latest source check incomplete/:monitor.coverage?/Screening incomplete|Screening catching up|Screening current|Source window screening current/:/Awaiting first successful API check/);
if(monitor.coverage)assert.match($("#monitorState").innerHTML,/Last completed screening pass, including date-window discoveries, tracked records and retries/);
for(const gap of Object.values(monitor.pendingText||{})){
  if(gap.checks?.directFiles && monitor.coverage){
    const entry=gap.unavailableText.find(v=>v.type==="No text version located");
    if(entry)assert.ok($("#monitorState").innerHTML.includes(entry.sourceUrl));
  }
  if(gap.checks?.enrolledTexts?.length && gap.unavailableText.some(v=>v.reason==="law-text-pending") && monitor.coverage){
    assert.ok($("#monitorState").innerHTML.includes(gap.checks.enrolledTexts[0].url));
  }
}
console.log("PASS: monitoring panel loads separately");

monitor.lastAttempt={status:"incomplete",checkedAt:"2026-12-26T00:00:00Z",errorCount:1,errors:["Fixture upstream error <unsafe>"]};
await import(new URL('../assets/app.js?partial-test',import.meta.url).href);
await new Promise(resolve=>setTimeout(resolve,50));
assert.match($("#monitorState").innerHTML,/Latest source check incomplete/);
assert.match($("#monitorState").innerHTML,/Coverage cursor unchanged/);
assert.match($("#monitorState").innerHTML,/&lt;unsafe&gt;/);
console.log("PASS: incomplete coverage and escaped diagnostic shown separately");
globalThis.location={search:"?topic="+encodeURIComponent("NIIT / investment income")};
monitor.records.fixture={identifier:"H.R. fixture",title:"NIIT fixture",topics:["NIIT / investment income"],latestAction:{date:"2026-12-26",text:"Fixture"},textVersions:[],unavailableText:[],sourceUrl:"https://www.congress.gov/"};
monitor.records.fixture2={identifier:"H.R. fixture2",title:"Unrelated fixture",topics:["RBT / CBT"],latestAction:{date:"2026-12-26",text:"Fixture"},textVersions:[],unavailableText:[],sourceUrl:"https://www.congress.gov/"};
await import(new URL("../assets/app.js?topic-test",import.meta.url).href);
await new Promise(resolve=>setTimeout(resolve,50));
assert.equal($("#recordHeading").textContent,"Investment surtaxes");
assert.match($("#monitorRecords").innerHTML,/NIIT fixture/);
assert.doesNotMatch($("#monitorRecords").innerHTML,/Unrelated fixture/);
$("#monitorSearch").value="";$("#monitorSearch").events.input();
assert.doesNotMatch($("#monitorRecords").innerHTML,/Unrelated fixture/);
globalThis.history={pushState(){}};
$("#clearTopic").click();
assert.match($("#monitorRecords").innerHTML,/Unrelated fixture/);
delete globalThis.location;
console.log("PASS: scope links preselect actual monitor category, clear filter restores all records");
assert.equal(data.legislativeTrends.length,8);
assert.equal(($("#legislativeTrends").innerHTML.match(/class="trend-card compact-disclosure"/g)||[]).length,8);
assert.equal(($("#legislativeTrends").innerHTML.match(/class="trend-financial"/g)||[]).length,8);
assert.doesNotMatch($("#legislativeTrends").innerHTML,/<details[^>]+ open>/);
assert.equal(($("#impactWatch").innerHTML.match(/class="watch-provision(?: watch-monitoring)? compact-disclosure"/g)||[]).length,28);
assert.match($("#monitorRecords").innerHTML,/<details class="monitor-record compact-disclosure">/);
assert.match(fs.readFileSync(new URL("../monitor.html",import.meta.url),"utf8"),/<details class="panel official-history compact-disclosure">/);

assert.equal(($("#legislativeTrends").innerHTML.match(/Remain on CBT/g)||[]).length,8);
assert.equal(($("#legislativeTrends").innerHTML.match(/Elect RBT \(proposed\)/g)||[]).length,8);
assert.match($("#legislativeTrends").innerHTML,/\$6,200/);
assert.match($("#trendSignals").innerHTML,/Counts indicate review candidates/);
assert.match($("#trendSignals").innerHTML,/Latest text/);
assert.match($("#monitorEvents").innerHTML,/H\.R\. 4584 enacted/);
$("#monitorSearch").value="H.R. 6703"; $("#monitorSearch").events.input();
assert.match($("#monitorRecords").innerHTML,/Historical only/);
if(monitor.records["bill/119/hr/6703"].reportedSigning)assert.match($("#monitorRecords").innerHTML,/Associated Press/);
$("#monitorSearch").value=""; $("#monitorSearch").events.input();
for(const t of data.legislativeTrends) {
  const url="monitor.html?topic="+encodeURIComponent(t.category)+"#tracked-records";
  assert.ok($("#legislativeTrends").innerHTML.includes(url));
  assert.ok($("#trendSignals").innerHTML.includes(url));
}
// The live archive changes after each scan; require the new fixture to increment
// its own category by exactly one, rather than assuming the other records are fixed.
const capitalTrendUrl="monitor.html?topic="+encodeURIComponent("Capital gains / asset transfers")+"#tracked-records";
const capitalTrendCount=()=>{
  const link=$("#trendSignals").innerHTML.split(`<a href="${capitalTrendUrl}">`)[1]?.split("</a>")[0];
  assert.ok(link,"Capital gains trend link is rendered");
  if(link.includes("<small>No stored matches yet</small>"))return 0;
  const match=link.match(/<small>(\d+) screened records?<\/small>/);
  assert.ok(match,"Capital gains trend count is rendered");
  const n=Number(match[1]);
  assert.equal(match[0],`<small>${n} screened record${n===1?"":"s"}</small>`);
  return n;
};
const capitalTrendBefore=capitalTrendCount();
globalThis.location={search:"?topic="+encodeURIComponent("Capital gains / asset transfers")};
monitor.records.trendfixture={identifier:"H.R. trendfixture",title:"Capital gains fixture",topics:["Capital gains / asset transfers"],latestAction:{date:"2026-12-26",text:"Fixture"},textVersions:[],unavailableText:[],sourceUrl:"https://www.congress.gov/",screeningVersion:3};
await import(new URL("../assets/app.js?expanded-trend-test",import.meta.url).href);
await new Promise(resolve=>setTimeout(resolve,50));
assert.equal($("#recordHeading").textContent,"Asset sales and currency");
assert.match($("#monitorRecords").innerHTML,/Capital gains fixture/);
assert.doesNotMatch($("#monitorRecords").innerHTML,/NIIT fixture/);
assert.equal(capitalTrendCount(),capitalTrendBefore+1);
delete globalThis.location;
console.log("PASS: eight trend comparisons, screening links and expanded-category filter");


const assessment=(p)=>Object.fromEntries(evaluateProfile(p).cards.map(c=>[c.id,c]));
const malaysia=assessment(profiles.retiree);
assert.match(malaysia["social-security"].rbt,/25.5%/);
assert.match(malaysia["foreign-pension"].rbt,/treaty is not required/);
assert.match(malaysia.trust.rbt,/foreign pension held in trust/);
assert.equal(treatyStatus("Malaysia"),"none");
assert.equal(treatyStatus("Hungary"),"none");
assert.equal(treatyStatus("Russia"),"partial");
assert.equal(treatyStatus("Germany"),"treaty");
assert.equal(treatyStatus("unknown"),"unknown");
assert.match(assessment({...profiles.retiree,country:"Canada"})["social-security"].rbt,/treaty exemption/);
assert.equal(evaluateProfile({...profiles.employee,days:"high"}).blocked,true);
assert.equal(evaluateProfile({...profiles.employee,residence:"no"}).blocked,true);
assert.equal(evaluateProfile({...profiles.employee,employment:"federal"}).blocked,true);
assert.equal(evaluateProfile({}).unresolved,true);
assert.equal(evaluateProfile(profiles.employee).blocked,false);
assert.match(assessment(profiles.contractor)["social-insurance"].cbt,/Brazil has a Social Security totalization agreement/);
assert.match(assessment(profiles.investor).transition.rbt,/no express net-income-tax or net-worth ceiling/);
assert.match(assessment({...profiles.investor,history:"neither"}).transition.rbt,/gain exclusion/);
assert.match(assessment(profiles.investor).investment.cbt,/leaves the NIIT credit question unresolved/);
assert.ok(!assessment(profiles.employee)["social-security"]);
assert.ok(!assessment(profiles.employee).trust);
console.log("PASS: impact explorer treaty classifications, residence barriers, pension and Social Security cases, transition and NIIT branching");

// Each row explicitly compares both regimes, with independent source citations.
for (const p of [{},...Object.values(profiles),{...profiles.retiree,days:"high"},{...profiles.investor,history:"neither"}]) {
  const result=evaluateProfile(p);
  for (const c of result.cards) {
    assert.ok(c.cbt.length>30 && c.rbt.length>30 && c.cbt!==c.rbt);
    assert.ok(c.cbtCite && c.draftCite);
  }
  const html=renderComparison(result);
  assert.equal((html.match(/class="impact-column impact-cbt"/g)||[]).length,result.cards.length);
  assert.equal((html.match(/class="impact-column impact-rbt"/g)||[]).length,result.cards.length);
  assert.match(html,/Remain on CBT/);
  assert.match(html,result.blocked?/Elect RBT \(hypothetical\)/:/Elect RBT \(proposed\)/);
  assert.doesNotMatch(html,/<dt>Revision<\/dt>/);
}
assert.match(malaysia["social-security"].cbt,/none of your benefits were taxable/);
assert.match(malaysia["social-security"].rbt,/25.5%/);
assert.match(assessment({...profiles.retiree,country:"Switzerland"})["social-security"].rbt,/15% rate/);
assert.match(assessment({...profiles.retiree,ssTax:"some"})["social-security"].cbt,/a portion of your benefits was taxable/);
assert.match(malaysia.banking.cbt,/regardless of election/);
assert.match(malaysia.banking.rbt,/certificate/);
assert.match(assessment(profiles.investor).transition.cbt,/does not itself trigger the proposed deemed-sale tax/);
assert.match(assessment(profiles.contractor).investment.rbt,/NIIT relief/);
assert.ok(assessment(profiles.investor).marketable);
assert.ok(!assessment(profiles.retiree).marketable);
console.log("PASS: paired CBT/RBT columns, tailored Social Security, transition, banking and hypothetical blocked scenarios");

// Retirement directory is independently filterable; legacy bookmarks remain compatible.
assert.ok(countries.length>=120);
assert.equal(new Set(countries).size,countries.length);
assert.equal(matchRetireeJurisdictions({query:"Ecuador"})[0].treaty,"none");
assert.equal(getRetireeJurisdiction("Malaysia").rbt,"standard");
assert.equal(getRetireeJurisdiction("Canada").cbt,"exempt");
assert.equal(getRetireeJurisdiction("Japan").cbt,"income");
assert.equal(getRetireeJurisdiction("Japan").rbt,"exempt");
assert.equal(getRetireeJurisdiction("Italy").cbt,"dual");
assert.equal(getRetireeJurisdiction("Switzerland").rbt,"reduced");
assert.equal(getRetireeJurisdiction("India").rbt,"conditional");
assert.equal(getRetireeJurisdiction("Brazil").totalization,true);
assert.equal(getRetireeJurisdiction("Brazil").treaty,"none");
assert.equal(getRetireeJurisdiction("Russia").treaty,"partial");
assert.equal(getRetireeJurisdiction("Taiwan").treaty,"unknown");
assert.equal(matchRetireeJurisdictions({ss:"exempt"}).length,9);
assert.deepEqual(matchRetireeJurisdictions({cbt:"exempt",ss:"exempt"}).map(x=>x.country),["Canada","Egypt","Germany","Ireland","Israel","Romania","United Kingdom"]);
assert.equal(matchRetireeJurisdictions({query:"UAE"})[0].country,"United Arab Emirates");
assert.equal(matchRetireeJurisdictions({query:"Turkey"})[0].country,"Türkiye");
assert.equal(matchRetireeJurisdictions({query:"Nonexistent country"}).length,0);
const jurisdictionHTML=renderJurisdictionRows(matchRetireeJurisdictions({query:"Japan"}));
assert.match(jurisdictionHTML,/Income-based tax/);
assert.match(jurisdictionHTML,/0% if eligible/);
assert.doesNotMatch(jurisdictionHTML,/assessment.html\?retiree=|>Assess /);
assert.equal((jurisdictionHTML.match(/<td /g)||[]).length,5);
const scenario=retireeScenario("Ecuador");
assert.equal(scenario.country,"Ecuador");
assert.equal(scenario.employment,"none");
assert.equal(scenario.residence,undefined);
assert.equal(scenario.days,undefined);
assert.deepEqual(scenario.income,["social-security"]);
assert.equal(retireeScenario("unknown"),null);
assert.match(assessment(scenario)["social-security"].rbt,/25.5%/);
assert.match(assessment(retireeScenario("Canada"))["social-security"].cbt,/already receive a U.S. tax exemption/);
assert.match(assessment(retireeScenario("Italy"))["social-security"].cbt,/also hold Italian citizenship/);
console.log("PASS: 127-jurisdiction retirement directory, distinct CBT/RBT treaty treatment, search filters and scenario selection");

// All jurisdictions present a conditional, paired pension comparison; official local notes are explicit.
for(const country of countries){
  const html=renderJurisdictionRows([getRetireeJurisdiction(country)],"pension");
  assert.match(html,/Remain on CBT/);assert.match(html,/Elect RBT \(proposed\)/);assert.match(html,/Double taxation:/);assert.match(html,/Residual exposure:/);
  assert.doesNotMatch(html,/assessment.html\?retiree=|>Assess /);
  assert.equal((html.match(/<td /g)||[]).length,9);
  assert.ok(foreignPensionComparison(country).cbtRisk.length>30);
}
assert.match(foreignPensionComparison("Australia","occupational").local.note,/tax-free/);
assert.match(foreignPensionComparison("United Arab Emirates").cbtRisk,/U.S. tax alone/);
assert.match(foreignPensionComparison("United Kingdom").cbtRisk,/foreign tax credits/);
assert.match(foreignPensionComparison("Cambodia","private").cbtRisk,/local tax treatment remains unclear/);
assert.equal(Object.keys(pensionTypes).length,countries.length);
let comparisons=0, unresolved=0;
for(const country of countries){
  for(const type of ["private","government","occupational"]){
    const c=foreignPensionComparison(country,type);
    assert.ok(c.local.note.length>25);
    assert.ok(["taxable","relief","mixed","exempt","unknown"].includes(c.local.status));
    assert.ok(c.sources.length>0);
    assert.ok(c.sources.every(([label,url])=>label && url.startsWith("https://")));
    assert.match(c.rbt,/^(No benefit |Benefit only if |Benefit undetermined\.)/);
    assert.ok(c.rbt.startsWith(c.rbtRisk));
    assert.match(c.rbtRisk,/no benefit/i);
    assert.match(c.rbtRisk,/credits/);
    assert.equal(c.rbtRisk.startsWith("Benefit undetermined"),c.local.status==="unknown");
    if(c.local.status==="exempt")assert.match(c.rbtRisk,/Benefit only if/);
    if(type==="government" && c.cbtRisk.startsWith("The treaty already"))assert.match(c.rbtRisk,/^No benefit on .*civil-service/);
    assert.match(c.rbt,/Exceptions apply to U\.S\. business income and certain pension trusts/);
    assert.doesNotMatch(c.rbt,/elect RBT and qualify as a nonresident/i);
    assert.doesNotMatch(c.rbt,/\bvalid\b|only reason the United States can tax/i);
    assert.match(c.residual,/Trustor\/beneficiary/);
    if(c.local.status==="unknown")unresolved++;
    comparisons++;
    const html=renderJurisdictionRows([getRetireeJurisdiction(country)],"pension",type);
    assert.equal((html.match(/<tr /g)||[]).length,1);
    assert.doesNotMatch(html,/pensionType=|>Assess /);
    assert.match(html,/class="pension-kind"/);
    assert.ok(html.includes(c.benefitLabel) && html.indexOf(c.benefitLabel)<html.indexOf('data-label="Local pension tax"'));
  }
}
assert.equal(comparisons,381);
assert.equal(countries.filter(country=>foreignPensionComparison(country,"government").rbtRisk.startsWith("No benefit on")).length,36);
assert.match(foreignPensionComparison("Chile","occupational").rbtRisk,/DL 3500/);
assert.match(foreignPensionComparison("France","occupational").rbtRisk,/Article 18/);
assert.match(foreignPensionComparison("Belgium","private").rbtRisk,/anticipatory levy/);
assert.match(foreignPensionComparison("United Kingdom","government").rbtRisk,/cross-border/);
assert.match(foreignPensionComparison("Ecuador","private").rbtRisk,/capital deduction/);
const audit=JSON.parse(fs.readFileSync(new URL('../data/pension-audit.json',import.meta.url),'utf8'));
assert.equal(audit.countries.length,127);
assert.equal(audit.baselineLinks.length,651);
assert.deepEqual(audit.counts.baselineClassificationEvidence,{corroborated:157,provisional:219,unresolved:5});
assert.deepEqual(audit.counts.classificationEvidence,{"corroborated": 376, "unresolved": 3, "provisional": 2});
for(const [key,count] of Object.entries(audit.counts.classificationEvidence)){
  assert.equal(audit.countries.flatMap(j=>Object.values(j.classes)).filter(x=>x.evidence===key).length,count);
}
assert.equal(audit.lastTargetedReviewDate,"2027-01-02");
assert.equal(audit.counts.targetedReviewChangedNotes,4);
assert.equal(pensionTypes["United Kingdom"].private.status,"mixed");
assert.match(pensionTypes["United Kingdom"].private.note,/purchased life annuities.*capital-element exemption/);
assert.ok(pensionTypes["United Kingdom"].sources.some(x=>x[1].endsWith("/section/717")));
assert.equal(pensionTypes.Belgium.private.status,"mixed");
assert.equal(pensionTypes.Belgium.occupational.status,"mixed");
assert.match(pensionTypes.Belgium.private.note,/separate anticipatory levies/);
assert.doesNotMatch(pensionTypes.Belgium.private.note,/exit/);
assert.match(pensionTypes.Belgium.occupational.note,/progressive income tax.*already-taxed net capital/);
assert.equal(pensionTypes.Ecuador.occupational.audit,"corroborated");
assert.equal(pensionTypes.Ecuador.occupational.status,"relief");
assert.match(pensionTypes.Ecuador.occupational.note,/Labor Code.*complementary-fund/);
assert.equal(pensionTypes.Ecuador.private.audit,"corroborated");
assert.equal(unresolved,3);
assert.match(pensionTypes.Ecuador.private.note,/purchase capital/);
assert.match(pensionTypes.Kyrgyzstan.private.note,/Article 191/);
assert.equal(pensionTypes.Cambodia.government.audit,"unresolved");
assert.equal(pensionTypes.Cambodia.private.audit,"unresolved");
const reviewed=audit.countries.flatMap(j=>Object.values(j.classes).filter(x=>x.beforeReview));
assert.equal(reviewed.filter(x=>x.beforeReview.evidence==="provisional").length,218);
assert.equal(reviewed.filter(x=>x.beforeReview.evidence==="unresolved").length,5);
assert.equal(reviewed.length,223);
assert.equal(reviewed.filter(x=>x.evidence==="corroborated").length,audit.targetedReviews.at(-1).nowCorroborated);
for(const jurisdiction of audit.countries){
  assert.deepEqual(pensionTypes[jurisdiction.country].sources,jurisdiction.sources.map(s=>[s.label,s.url]),jurisdiction.country+" source mismatch");
  for(const kind of ["private","government","occupational"]){
    const record=pensionTypes[jurisdiction.country][kind], audited=jurisdiction.classes[kind];
    if(audited.beforeReview){
      assert.ok(jurisdiction.payoutSources.length>0);
      for(const id of jurisdiction.payoutSources)assert.ok(jurisdiction.sources[id-1].url.startsWith("https://"));
    }
    assert.equal(audited.status,record.status);
    assert.equal(audited.evidence,record.audit);
    assert.equal(audited.note,record.note);
    const displayed=foreignPensionComparison(jurisdiction.country,kind).local.note;
    const normalized=t=>t.toLowerCase().replace(/pensions qualifying under/g,"pensions covered by").replace(/\bqualifying\b/g,"eligible").replace(/a eligible/g,"an eligible");
    assert.equal(normalized(displayed),normalized(record.note));
  }
}
assert.equal(pensionTypes.Kenya.government.status,"relief");
assert.equal(pensionTypes.Kenya.occupational.status,"relief");
assert.equal(pensionTypes.Georgia.occupational.status,"relief");
assert.equal(pensionTypes.Cambodia.occupational.audit,"unresolved");
assert.match(pensionTypes.Zimbabwe.public?.note||pensionTypes.Zimbabwe.government.note,/before the assessment year began/);
assert.match(pensionTypes.Oman.occupational.note,/2028/);
assert.match(foreignPensionComparison("Oman","occupational").cbtRisk,/2028/);
assert.match(pensionTypes.Singapore.occupational.note,/fully taxable/);
assert.match(pensionTypes.Malaysia.government.note,/highest pension/);

assert.equal(matchRetireeJurisdictions({query:"Ecuador",local:"unknown",type:"private"}).length,0);
assert.equal(matchRetireeJurisdictions({query:"Ecuador",local:"unknown",type:"government"}).length,0);
assert.equal((renderJurisdictionRows([getRetireeJurisdiction("Malaysia")],"pension").match(/<tr /g)||[]).length,3);
assert.equal(assessment({...profiles.retiree,pensionType:"government"})["foreign-pension"].title,"Government / public foreign pension — double taxation");
console.log("PASS: "+comparisons+" pension-type comparisons; "+unresolved+" unresolved local payout tax rules");
// The compact country card keeps every substantive statement and source, including
// when a reader filters to a single type. Country-wide text appears once.
const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
for(const country of countries){
  const j=getRetireeJurisdiction(country);
  for(const type of ["all","private","government","occupational"]){
    const compact=renderJurisdictionDisclosures([j],"pension",type,"all",new Set([country]));
    assert.equal((compact.match(/class="pension-source-list"/g)||[]).length,1,country+" shared sources");
    assert.equal((compact.match(/class="jurisdiction-pension-basis"/g)||[]).length,1,country+" shared framework");
    assert.equal((compact.match(/Qualified plans can escape the deemed sale/g)||[]).length,1);
    assert.equal((compact.match(/Worldwide tax, subject to treaty and statutory relief/g)||[]).length,1);
    for(const k of type==="all"?["private","government","occupational"]:[type]){
      const comp=foreignPensionComparison(country,k);
      for(const statement of [comp.local.note,comp.rbtRisk,comp.treatyNote,comp.qualification]){
        assert.ok(compact.includes(escapeHtml(statement)),country+" "+k+" must preserve "+statement);
      }
      const overlap=renderJurisdictionDisclosures([j],"double",type);
      assert.ok(overlap.includes(escapeHtml(comp.local.note)));
      const card=overlap.split('<article class="tax-overlap">').slice(1)[type==="all"?["private","government","occupational"].indexOf(k):0];
      assert.ok(card.includes(escapeHtml(comp.rbtRisk)) && card.indexOf(escapeHtml(comp.rbtRisk))<card.indexOf(escapeHtml(comp.local.note)),country+" "+k);
      assert.doesNotMatch(compact+overlap,/\bqualifying\b/i,country+" "+k);
      assert.match(overlap,/Treaty position/);
      assert.doesNotMatch(overlap,/Foreign domestic law remains in force|losing that credit|offset some or all/);
      assert.match(overlap,/establish foreign tax residence|after |§ 900\(a\)\(6\)/);
      assert.doesNotMatch(compact,/\bvalid election\b|only reason the United States can tax/i);
      if(country==="Belgium"&&k==="occupational")assert.match(overlap,/Article 17\(1\)\(a\).*1\(4\)–\(5\)/);
      if(country==="Canada")assert.match(overlap,/cross-border|Article XVIII/);
      if(country==="Thailand"&&k==="government")assert.match(overlap,/20\(2\), 1\(3\)\(a\)/);
      if(country==="Belgium"&&k==="government")assert.match(overlap,/17\(2\), 1\(5\)\(a\)/);
      if(country==="France")assert.match(overlap,/Article 18\(1\)|Arts. 18\(1\)/);
      if(country==="Malaysia")assert.match(overlap,/No comprehensive U.S. income tax treaty/);
      if(country==="Russia")assert.match(overlap,/suspended the pension article/);
      assert.doesNotMatch(compact,/Double taxation:/);
      for(const [label,url] of comp.sources){
        assert.ok(compact.includes(escapeHtml(label))&&compact.includes(escapeHtml(url)),country+" "+k+" must preserve source "+label);
      }
    }
  }
}
const compactSocial=renderJurisdictionDisclosures([getRetireeJurisdiction("Malaysia")],"social");
assert.equal((compactSocial.match(/<td /g)||[]).length,4);
assert.doesNotMatch(compactSocial,/data-label="Income-tax treaty"/);
console.log("PASS: compact disclosure retains every local rule, treaty note, double-tax and residual risk, and source for every pension type.");

assert.match(renderJurisdictionRows([getRetireeJurisdiction("Malaysia")],"pension"),/HASiL/);
assert.match(renderJurisdictionRows([getRetireeJurisdiction("Cambodia")],"pension"),/Tax treatment unclear/);
for(const file of ["index","legislation","assessment","retirees","issues","monitor","sources"]){
  const html=fs.readFileSync(new URL("../"+file+".html",import.meta.url),"utf8");
  for(const dest of ["legislation","assessment","retirees","issues","monitor","sources"])assert.match(html,new RegExp('href="'+dest+'\.html"'));
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
  assert.equal((html.match(/class="page-banner"/g)||[]).length,1);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
}
for(const country of countries){
  const j=getRetireeJurisdiction(country);
  const us=renderJurisdictionDisclosures([j],"social");
  for(const phrase of ["U.S. employment pension","Purchased annuity","U.S. government service","§ 900(a)(6)"])assert.ok(us.includes(phrase),country+" "+phrase);
  for(const view of ["pension","double","social"]){
    const out=renderJurisdictionDisclosures([j],view);
    assert.doesNotMatch(out,/\b(?:generally|effectively|wholly|undefined)\b|has not been verified as exempting/i,country);
  }
  if(country==="Canada")assert.match(us,/XVIII\(2\)\(b\).*15%/);
  if(country==="Pakistan")assert.match(us,/II\(1\)\(i\)/);
  if(country==="United Kingdom")assert.match(us,/17\(2\).*lump sum/);
}
console.log("PASS: separate navigation pages, foreign pension comparisons and source-status filters");
const homePage = fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const legislationPage = fs.readFileSync(new URL("../legislation.html",import.meta.url),"utf8");
const monitorPage = fs.readFileSync(new URL("../monitor.html",import.meta.url),"utf8");
assert.doesNotMatch(homePage,/id="featured-legislation"|class="proposal-card home-feature"/);
assert.doesNotMatch(homePage,/id="senateStatus"/);
assert.match(legislationPage,/id="bill-records"/);
assert.match(legislationPage,/<details class="text-review-details compact-disclosure"><summary><span class="compact-disclosure-label">Official House–Senate text comparison<\/span><\/summary><div class="compact-disclosure-body">/);

assert.match(legislationPage,/house-bill\/11496/);
assert.match(legislationPage,/senate-bill\/5999/);
assert.doesNotMatch(legislationPage,/index\.html#featured-legislation/);
assert.equal((homePage.match(/class="home-tile"/g)||[]).length,6);
assert.doesNotMatch(homePage,/notice-stack|session-notice|home-notice|presentment|adjournment|From proposal to law/i);
assert.match(homePage,/remains a proposal/);
for(const [card] of legislationPage.matchAll(/<article class="leg-subject">[\s\S]*?<\/article>/g)){
  assert.equal((card.match(/class="subject-link"/g)||[]).length,1);
  assert.match(card,/<a class="subject-link" [^>]+>[^<]+<span aria-hidden="true">→<\/span><\/a><\/article>$/);
}
assert.doesNotMatch(legislationPage,/id="(?:bill-id|senateStatus|candidateStatus|featured-legislation|legislativeEvents)"/);
assert.equal((legislationPage.match(/class="leg-subject"/g)||[]).length,12);
assert.doesNotMatch(legislationPage,/From proposal to law/);
for (const pkg of ["119hr11496ih","119s5999is"]) assert.ok(legislationPage.includes("https://www.govinfo.gov/content/pkg/BILLS-"+pkg+"/html/BILLS-"+pkg+".htm"));
assert.match(legislationPage,/siblings, stepsiblings and their descendants/);
assert.doesNotMatch(legislationPage,/sponsor-copy comparison|official filed Senate text requires/);
assert.match(foreignPensionComparison("Belgium","private").treatyNote,/17\(3\)/);
assert.match(foreignPensionComparison("Belgium","government").treatyNote,/18\(2\)/);
const auditCards=renderComparison(evaluateProfile({country:"Belgium",assets:["bank"],income:["us-pension"]}));
assert.match(auditCards,/December 31, 2030.*February 29, 2032.*Monday, March 1/);
assert.match(auditCards,/opening date.*preceding December 31.*actually knows/);
assert.equal(monitor.records["bill/119/hr/11373"].verifiedEnactment.status,"Enacted");
assert.ok(monitor.reviewedEvents.some(e=>e.recordId==="bill/119/hr/11373"&&e.sourceUrl.startsWith("https://www.whitehouse.gov/")));
assert.match(monitorPage,/id="legislativeEvents"/);
assert.match(monitorPage,/written notice of intent to impose that penalty on or before the enactment date/);
assert.match(monitorPage,/separate jeopardy exception/);
assert.match(monitorPage,/Enacted; the White House confirmed signing on December 30, 2026/);
assert.match(monitorPage,/retrieved December 31 reports a December 28 signing; its indexed version reports December 29/);
assert.match(monitorPage,/exact signing date and authenticated public-law number remain unverified/);
assert.doesNotMatch(monitorPage,/January 2, 2027|proposed § 6752|neither enactment nor veto independently verified|would take effect if enacted/);
assert.match(monitorPage,/new I.R.C. § 6752/);
assert.match(monitorPage,/GAO must submit and publish its report within one year of enactment; Treasury must report to Congress on its response within one year after submission of the GAO report/);
assert.match(monitorPage,/overseas banking and local retirement products/);
assert.match(monitorPage,/H.R. 11496, the RBT bill, remains a proposal/);
assert.match(data.legislativeStatus,/remain proposals/);
assert.match(data.sources.find(x=>x.id==="hr11373-enrolled").status,/Enacted/);
assert.ok(data.legislativeEvents.some(x=>x.date==="2026-12-30"&&x.sourceUrl.includes("whitehouse.gov")&&x.status.includes("Enacted")));
assert.match($("#legislativeEvents").innerHTML,/https:\/\/www.whitehouse.gov/);
assert.match($("#legislativeTrends").innerHTML,/https:\/\/www.taxpayeradvocate.irs.gov/);
assert.match(htmlFile("assets/app.js"),/Reviewed legal status: Enacted/);
assert.doesNotMatch(monitorPage,/unless prior notice was sent/);
assert.match(data.legislativeTrends.find(x=>x.id==="banking-enforcement").example,/written notice of intent to impose that penalty on or before enactment/);
console.log("PASS: concise homepage, legislation subject explanations and bill records, and reviewed actions on the monitor");


// Guided assessment steps, exact country picker, preserved selections and organized results.
const assessmentPage=fs.readFileSync(new URL("../assessment.html",import.meta.url),"utf8");
const retireePage=fs.readFileSync(new URL("../retirees.html",import.meta.url),"utf8");
assert.doesNotMatch(assessmentPage,/Try an example:|data-impact-profile=/);
assert.match(assessmentPage,/This assessment applies to U.S. citizens only/);
assert.ok(assessmentPage.indexOf("This assessment applies to U.S. citizens only")<assessmentPage.indexOf('<form id="impactForm"'));
assert.match(assessmentPage,/do not use this comparison/);
assert.equal((assessmentPage.match(/data-assessment-panel="/g)||[]).length,4);
assert.match(retireePage,/<select id="jurisdictionCountry">/);
assert.doesNotMatch(retireePage,/Open assessment|<strong>Assess<\/strong>/);
for (const anchor of ["estimates","overview","double-tax","details","jurisdiction","niit"]) {
 assert.match(assessmentPage,new RegExp('<details class="trend-card assessment-result-section assessment-disclosure" id="compare-'+anchor+'">'));
}
assert.match(assessmentPage,/id="impactCollapseAll"/);
assert.doesNotMatch(assessmentPage,/class="assessment-results-nav"/);
assert.deepEqual(matchRetireeJurisdictions({country:"Malaysia"}).map(j=>j.country),["Malaysia"]);
assert.equal(matchRetireeJurisdictions({country:"Mal"}).length,0);
for(const profile of Object.values(profiles)){
  const result=evaluateProfile(profile), grouped=groupComparisonTopics(result);
  assert.equal(grouped.flatMap(g=>g.cards).length,result.cards.length);
  assert.deepEqual(new Set(grouped.flatMap(g=>g.cards.map(c=>c.id))),new Set(result.cards.map(c=>c.id)));
}
assert.match(renderComparison(evaluateProfile(profiles.retiree)),/Legal references and sources/);
const el=(value="")=>({value,hidden:false,innerHTML:"",textContent:"",options:[],events:{},attributes:{},dataset:{},append(o){this.options.push(o)},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attributes[k]=v},removeAttribute(k){delete this.attributes[k]},focus(){},scrollIntoView(){},querySelector(){return this},click(){this.events.click?.()},get selectedOptions(){return [{textContent:this.value}]},classList:{toggle(){}}});
const form=el(), apNodes=new Map(), panels=[0,1,2,3].map(()=>el()), steps=panels.map((_,i)=>({...el(),dataset:{assessmentStep:String(i)}}));
const selectNames=["country","residence","days","employment","history","niit","ssTax","pensionType","pensionOrigin","foreignTax","niitPaid","transitionTax","filingStatus","family","spouse","investmentOrigin"];
form.elements=Object.fromEntries(selectNames.map(n=>[n,el(n==="pensionType"?"all":"unknown")]));
const incomeBoxes=["foreign-work","foreign-pension","social-security","us-pension","investment","foreign-rent","us-income"].map(value=>({...el(value),checked:false,closest(){return {textContent:value}}}));
const assetBoxes=["bank","marketable","home","foreign-rental","foreign-pension","us-pension","illiquid","trust","us-property"].map(value=>({...el(value),checked:false,closest(){return {textContent:value}}}));
form.querySelectorAll=selector=>selector==="[data-assessment-panel]"?panels:(selector.includes('name="income"')?incomeBoxes:assetBoxes).filter(x=>!selector.endsWith(":checked")||x.checked);
form.reset=()=>{for(const n of selectNames)form.elements[n].value=n==="pensionType"?"all":"unknown";[...incomeBoxes,...assetBoxes].forEach(x=>x.checked=false);};
const assessmentDoc={defaultView:{location:{search:"?retiree=Malaysia&focus=pension&pensionType=occupational"}},createElement:()=>el(),querySelectorAll:()=>steps,querySelector:selector=>{if(selector==="#impactForm")return form;if(!apNodes.has(selector))apNodes.set(selector,el());return apNodes.get(selector);}};
const ap=selector=>assessmentDoc.querySelector(selector);
mountImpact(assessmentDoc);
for(const answer of ["","no","unsure"]){
  ap("#impactCitizen").value=answer;
  ap("#impactCitizen").events.change();
  form.events.submit({preventDefault(){}});
  assert.ok(ap("#impactEligible").hidden && ap("#impactComparison").hidden);
}
ap("#impactCitizen").value="yes";
ap("#impactCitizen").events.change();
assert.equal(ap("#impactEligible").hidden,false);
assert.equal(form.elements.country.value,"Malaysia");
assert.equal(form.elements.pensionType.value,"occupational");
assert.ok(incomeBoxes.find(x=>x.value==="foreign-pension").checked);
assert.deepEqual(panels.map(p=>p.hidden),[false,true,true,true]);
assert.equal(steps[0].attributes["aria-current"],"step");
assert.match(ap("#impactStepStatus").textContent,/Step 1 of 4/);
ap("#impactNext").click();
assert.deepEqual(panels.map(p=>p.hidden),[true,false,true,true]);
assert.match(ap("#impactStepStatus").textContent,/Step 2 of 4/);
assert.equal(ap("#impactPensionDetails").hidden,false);
form.elements.pensionType.value="government";
ap("#impactNext").click();
assetBoxes.find(x=>x.value==="home").checked=true;
form.events.change();
ap("#impactNext").click();
assert.equal(ap("#impactCompareFinal").hidden,false);
form.events.submit({preventDefault(){}});
assert.equal(ap("#impactQuestionnaire").hidden,true);
assert.equal(ap("#impactComparison").hidden,false);
assert.match(ap("#impactResults").innerHTML,/Government \/ public foreign pension/);
assert.match(ap("#impactResults").innerHTML,/Overseas main home/);
assert.match(ap("#impactResults").innerHTML,/<details class="impact-result-group trend-card assessment-inner-disclosure"[^>]*><summary>/);
assert.match(ap("#impactResults").innerHTML,/Transition and filing/);
assert.match(ap("#impactOverview").innerHTML,/Advantages/);
assert.match(ap("#impactDecision").innerHTML,/More information needed/);
assert.match(ap("#impactDecision").innerHTML,/Factors favoring CBT/);
assert.match(ap("#impactOverview").innerHTML,/Disadvantages/);
assert.match(ap("#impactOverview").innerHTML,/Tax risks/);
assert.match(ap("#impactDoubleTax").innerHTML,/Government \/ public foreign pension/);
assert.doesNotMatch(ap("#impactDoubleTax").innerHTML,/Occupational \/ employer foreign pension/);
assert.match(ap("#impactSelectionSummary").innerHTML,/Malaysia/);
ap("#impactEditBottom").click();
assert.equal(ap("#impactQuestionnaire").hidden,false);
assert.equal(ap("#impactComparison").hidden,true);
assert.equal(form.elements.pensionType.value,"government");
ap("#impactReset").click();
assert.ok(ap("#impactEligible").hidden);
assert.deepEqual(panels.map(p=>p.hidden),[false,true,true,true]);
assert.equal(form.elements.country.value,"unknown");
assert.ok([...incomeBoxes,...assetBoxes].every(x=>!x.checked));
const directoryNodes=new Map(),dir=el(),dirButtons=["pension","social","double"].map(value=>({...el(),dataset:{retirementView:value}}));
dir.querySelector=selector=>{if(!directoryNodes.has(selector))directoryNodes.set(selector,el(selector.includes("jurisdiction")?"all":""));return directoryNodes.get(selector);};
dir.querySelectorAll=()=>dirButtons;
const directoryDoc={createElement:()=>el(),querySelector:()=>dir};
mountRetireeDirectory(directoryDoc);
const picker=dir.querySelector("#jurisdictionCountry");
assert.equal(picker.options.length,countries.length);
assert.deepEqual(picker.options.map(o=>o.value),countries);
assert.equal((dir.querySelector("#jurisdictionRows").innerHTML.match(/<details class="trend-card jurisdiction-country"/g)||[]).length,15);
assert.doesNotMatch(dir.querySelector("#jurisdictionRows").innerHTML,/<details class="trend-card jurisdiction-country"[^>]+ open>/);
picker.value="Malaysia";picker.events.change();
assert.match(dir.querySelector("#jurisdictionCount").textContent,/Malaysia/);
assert.match(dir.querySelector("#jurisdictionRows").innerHTML,/<details class="trend-card jurisdiction-country" data-country="Malaysia" open>/);
assert.equal((dir.querySelector("#jurisdictionRows").innerHTML.match(/<tr role="row" class="pension-group/g)||[]).length,3);
const pensionType=dir.querySelector("#jurisdictionPensionType");pensionType.value="government";pensionType.events.change();
assert.equal((dir.querySelector("#jurisdictionRows").innerHTML.match(/<tr role="row" class="pension-group/g)||[]).length,1);
assert.match(dir.querySelector("#jurisdictionRows").innerHTML,/Government \/ public/);
assert.doesNotMatch(dir.querySelector("#jurisdictionRows").innerHTML,/>Assess /);
dirButtons[2].click();
assert.equal(dir.querySelector("#doubleTaxGuide").hidden,false);
assert.match(dir.querySelector("#jurisdictionRows").innerHTML,/double-tax-comparison/);
assert.equal((dir.querySelector("#jurisdictionRows").innerHTML.match(/class="tax-overlap"/g)||[]).length,1);
dirButtons[1].click();
assert.equal(dir.querySelector("#doubleTaxGuide").hidden,true);
assert.match(dir.querySelector("#jurisdictionRows").innerHTML,/25.5% ordinary rate/);
dir.querySelector("#jurisdictionReset").click();
assert.equal(picker.value,"all");
console.log("PASS: four-step assessment, summary, double-taxation section, expandable comparison, edit/reset, legacy bookmarks and 127-country picker");

// Summary must respond to selected circumstances without assuming relief or a tax calculation.
const malaysiaDigest=summarizeProfile({...profiles.retiree,pensionType:"occupational"});
assert.match(renderOverview(malaysiaDigest),/25.5% of total benefits/);
assert.match(renderOverview(malaysiaDigest),/no taxable benefits under CBT/);
assert.match(renderDoubleTax(malaysiaDigest),/Occupational \/ employer foreign pension/);
assert.match(renderDoubleTax(malaysiaDigest),/HAS|Malaysia/);
assert.doesNotMatch(renderDoubleTax(malaysiaDigest),/Private \/ personal foreign pension/);
const canadaDigest=summarizeProfile({...profiles.retiree,country:"Canada"});
assert.match(renderDoubleTax(canadaDigest),/Treaty exemption may apply/);
assert.doesNotMatch(renderOverview(canadaDigest),/could introduce U.S. Social Security tax/);
const worker=summarizeProfile(profiles.employee);
assert.match(renderOverview(worker),/saving-clause waiver/);
assert.match(renderDoubleTax(worker),/Salary or business earnings abroad/);
assert.doesNotMatch(renderDoubleTax(worker),/U.S. Social Security</);
const investment=summarizeProfile(profiles.investor);
assert.match(renderOverview(investment),/NIIT can remain/);
assert.match(renderDoubleTax(investment),/foreign tax credits cannot offset/);
assert.match(renderOverview(investment),/possible transitional relief/);
assert.match(renderDoubleTax(summarizeProfile(profiles.contractor)),/Social insurance/);
const blank=summarizeProfile({});
assert.match(renderDoubleTax(blank),/Income not selected/);
assert.match(renderOverview(blank),/Missing details/);
assert.match(renderOverview(blank),/none selected/);
const blockedProfile={...profiles.retiree,residence:"no"};
const blockedResult=evaluateProfile(blockedProfile);
assert.ok(blockedResult.blocked);
assert.match(summarizeProfile(blockedProfile,blockedResult).note,/hypothetical/);
assert.match(renderOverview(summarizeProfile(blockedProfile,blockedResult),true),/hypothetical/i);
assert.match(renderDoubleTax(summarizeProfile(blockedProfile,blockedResult),true),/hypothetical/i);
console.log("PASS: conditional advantages, disadvantages, double-taxation risks, pension types, NIIT, Social Security and incomplete or blocked assessments");

// Directional advantage: do not treat every favorable rule as equally valuable.
const basic={filingStatus:"single",family:"none",investmentOrigin:"foreign",country:"Germany",residence:"yes",days:"low",employment:"private",history:"three",transitionTax:"zero",niit:"below",assets:["bank"],income:["foreign-work"]};
assert.equal(assessAdvantage({...basic,foreignTax:"positive"}).code,"rbt");
assert.equal(assessAdvantage({...basic,foreignTax:"zero"}).code,"cbt");
assert.equal(assessAdvantage({...basic,foreignTax:"unknown"}).code,"rbt-potential");
assert.equal(assessAdvantage({...basic,foreignTax:"positive",transitionTax:"positive"}).code,"mixed");
assert.equal(assessAdvantage({...basic,foreignTax:"positive",days:"high"}).code,"blocked");
assert.equal(assessAdvantage({...basic,country:"unknown"}).code,"unknown");
assert.equal(assessAdvantage({...basic,foreignTax:"none"}).code,"unknown");
const retiree={...basic,country:"Malaysia",employment:"none",income:["social-security"],ssTax:"none"};
assert.equal(assessAdvantage(retiree).code,"cbt");
assert.match(renderDecision(assessAdvantage(retiree)),/\$255 per \$1,000/);
assert.equal(assessAdvantage({...retiree,income:["foreign-pension","social-security"],foreignTax:"positive"}).code,"mixed");
assert.equal(assessAdvantage({...retiree,country:"Canada",ssTax:"some"}).code,"rbt-potential");
assert.equal(assessAdvantage({...basic,income:["investment"],foreignTax:"zero",niit:"above",niitPaid:"yes"}).code,"rbt");
assert.equal(assessAdvantage({...basic,income:["investment"],foreignTax:"zero",niit:"above",niitPaid:"no"}).code,"cbt");
assert.equal(assessAdvantage({...basic,income:["investment"],foreignTax:"zero",niit:"below",niitPaid:"yes"}).code,"unknown");
assert.equal(assessAdvantage({...basic,foreignTax:"positive",assets:["trust"]}).code,"mixed");
assert.equal(assessAdvantage({...basic,foreignTax:"positive",history:"neither",transitionTax:"unknown",assets:["marketable"]}).code,"mixed");
for(const history of ["three","long"]){
  const unresolved=assessAdvantage({...basic,foreignTax:"positive",history,transitionTax:"unknown",assets:["marketable"]});
  assert.equal(unresolved.code,"mixed");
  assert.equal(unresolved.transitionUnresolved,true);
  assert.match(renderDecision(unresolved),/Departure-tax exposure remains unresolved/);
  const cost=compareEstimatedCosts({cbtTax:3000,cbtFees:500,rbtTax:1000,rbtFees:500,once:300});
  assert.match(renderDecision(unresolved,cost),/decision-mixed/);
}
assert.equal(evaluateProfile({...basic,days:"low"}).blocked,false);
assert.equal(evaluateProfile({...basic,days:"high"}).blocked,true);
assert.equal(treatyStatus("Vietnam"),"none");
assert.match(foreignPensionComparison("Vietnam","private").treatyNote,/Signed in 2015; not in force/);
assert.match(assessment({...basic,family:"children"}).household.rbt,/termination test does not repeat that instruction/);
const costs=compareEstimatedCosts({cbtTax:"2000",cbtFees:"800",rbtTax:"1000",rbtFees:"200",once:"3000"});
assert.equal(costs.complete,true);
assert.equal(costs.annual,160000);
assert.equal(costs.first,-140000);
assert.equal(costs.five,500000);
assert.equal(costs.firstPreference,"CBT");assert.equal(costs.fivePreference,"RBT");
assert.equal(costs.breakEven,1.875);
assert.match(renderCostEstimate(costs),/RBT costs \$5,000.00 less over five years/);
assert.match(renderCostEstimate(costs),/CBT costs \$1,400.00 less in the initial comparison/);
assert.match(renderDecision(assessAdvantage({...basic,days:"high"}),costs),/hypothetical only/);
const reverse=compareEstimatedCosts({cbtTax:1,cbtFees:0,rbtTax:0,rbtFees:0,once:250});
const reverseHTML=renderDecision(assessAdvantage({...basic,foreignTax:"positive"}),reverse);
assert.match(reverseHTML,/<h4>CBT has the lower estimated five-year cost/);
assert.match(reverseHTML,/CBT costs \$245.00 less/);
assert.equal(assessAdvantage({...basic,foreignTax:"positive",family:"children"}).code,"mixed");
assert.equal(assessAdvantage({...basic,foreignTax:"positive",income:["investment"],investmentOrigin:"mixed"}).code,"mixed");
assert.match(renderComparison(evaluateProfile({...basic,family:"children"})),/152\(b\)\(4\)/);
const {niitScenario}=await import("../assets/impact.js");
assert.equal(niitScenario(100000).at(-1).increase,620000);
assert.equal(niitScenario(100000)[0].proposed,483000);
assert.equal(niitScenario(""),null);
assert.match(foreignPensionComparison("United Kingdom","government").treatyNote,/Article 19\(2\)/);
assert.match(foreignPensionComparison("United Kingdom","private").treatyNote,/Article 17\(4\)/);
assert.equal(compareEstimatedCosts({cbtTax:"",cbtFees:0,rbtTax:0,rbtFees:0,once:0}).complete,false);
assert.equal(compareEstimatedCosts({cbtTax:-1,cbtFees:0,rbtTax:0,rbtFees:0,once:0}).complete,false);
assert.equal(compareEstimatedCosts({cbtTax:0,cbtFees:0,rbtTax:0,rbtFees:0,once:0}).fivePreference,"Equal");
// On-page estimator must recompute from inputs; edits invalidate estimates.
assert.equal(ap("#impactCitizen").value,"");
ap("#impactCitizen").value="yes";
ap("#impactCitizen").events.change();
form.elements.country.value="Germany";form.elements.residence.value="yes";form.elements.days.value="low";form.elements.employment.value="private";form.elements.history.value="three";form.elements.foreignTax.value="positive";form.elements.transitionTax.value="zero";
incomeBoxes.find(x=>x.value==="foreign-work").checked=true;
assetBoxes.find(x=>x.value==="bank").checked=true;
form.events.submit({preventDefault(){}});
assert.match(ap("#impactDecision").innerHTML,/Potential RBT tax savings/);
for(const [name,value] of Object.entries({estimateCbtTax:"2000",estimateCbtFees:"800",estimateRbtTax:"1000",estimateRbtFees:"200",estimateOnce:"3000"}))ap("#"+name).value=value;
ap("#estimateCalculate").click();
assert.match(ap("#impactEstimateResult").innerHTML,/RBT costs \$5,000.00 less/);
assert.match(ap("#impactDecision").innerHTML,/RBT costs \$5,000.00 less/);
ap("#estimateOnce").value="4000";ap("#estimateOnce").events.input();
assert.equal(ap("#impactEstimateResult").innerHTML,"");
assert.doesNotMatch(ap("#impactDecision").innerHTML,/\$5,000.00/);
ap("#estimateClear").click();
assert.equal(ap("#estimateOnce").value,"");
console.log("PASS: preference outcomes, conditional Social Security and NIIT, transition risk, cost model, break-even and invalidation");

// Jurisdiction-specific country evidence, treaty rates, local pension distinctions
// and monitored material consequences. Every listed jurisdiction renders safely.
const {jurisdictionContext,renderJurisdictionContext}=await import('../assets/impact.js');
const {treatyDetail}=await import('../assets/jurisdiction-treaties.js');
const statusCounts=Object.fromEntries(['treaty','none','partial','unknown'].map(k=>[k,countries.filter(c=>treatyStatus(c)===k).length]));
assert.deepEqual(statusCounts,{treaty:64,none:60,partial:2,unknown:1});
for(const country of countries){
 const ctx=jurisdictionContext({country,income:['foreign-pension','us-pension','social-security','investment'],pensionOrigin:'local'});
 assert.equal(ctx.localRows.length,3);
 assert.ok(ctx.sources.length>=3);
 assert.match(renderJurisdictionContext({country,income:['foreign-pension'],pensionOrigin:'local'}),/Financial risks to compare/);
 const d=treatyDetail(country,treatyStatus(country));
 if(treatyStatus(country)==='treaty')assert.notEqual(d.pensionRate,null);
}
const ctxGB=renderJurisdictionContext({country:'United Kingdom',income:['us-pension','foreign-pension'],pensionOrigin:'local',pensionType:'occupational'});
assert.match(ctxGB,/17\(1\)/);assert.match(ctxGB,/lump sums/);assert.match(ctxGB,/Occupational \/ employer/);
const ctxMY=renderJurisdictionContext({country:'Malaysia',income:['us-pension','social-security','foreign-pension'],pensionOrigin:'local',pensionType:'government'});
assert.match(ctxMY,/No comprehensive individual income-tax treaty listed/);
assert.match(ctxMY,/\$255 per \$1,000/);assert.match(ctxMY,/\$300 per \$1,000/);assert.match(ctxMY,/Government \/ public/);assert.match(ctxMY,/HASiL/);
const ctxBR=renderJurisdictionContext({country:'Brazil',income:['foreign-pension'],pensionOrigin:'third'});
assert.match(ctxBR,/Carnê-leão/);assert.match(ctxBR,/not a determination of your pension tax/);
assert.match(ctxMY,/class="jurisdiction-table pension-view"/);
assert.match(ctxMY,/Government \/ public/);
assert.doesNotMatch(ctxMY,/pension-row-Malaysia-private|pension-row-Malaysia-occupational/);
assert.doesNotMatch(ctxBR,/class="jurisdiction-table pension-view"/);
assert.doesNotMatch(renderJurisdictionContext({country:"Malaysia",income:["foreign-pension"],pensionOrigin:"unknown"}),/class="jurisdiction-table pension-view"/);
assert.equal(treatyDetail('United Kingdom','treaty').pensionRate,0);
assert.match(treatyDetail('United Kingdom','treaty').note,/April 6, 2025.*four-year foreign income and gains.*certain pensions.*Article 1\(7\)/);
assert.doesNotMatch(treatyDetail('United Kingdom','treaty').note,/footnote bbb/);
assert.match(treatyDetail('Thailand','treaty').note,/footnote bbb/);
assert.match(foreignPensionComparison("United Kingdom","private").treatyNote,/April 6, 2025/);
assert.equal(treatyDetail('Chile','treaty').pensionRate,15);
assert.match(treatyDetail('Chile','treaty').note,/18\(3\)/);
assert.equal(treatyDetail('Russia','partial').pensionRate,null);
assert.match(treatyDetail('Belarus','partial').note,/December 31, 2027.*December 31, 2026.*U.S. extension remains unverified/);
assert.match(treatyDetail('Belarus','partial').note,/not pensions/);
assert.match(treatyDetail('Hungary','none').note,/January 1, 2024/);
assert.equal(data.impactWatch.length,14);
assert.equal(($('#impactWatch').innerHTML.match(/class="watch-impact"/g)||[]).length,14);
assert.equal(($('#impactWatch').innerHTML.match(/Potential problems in the legislation/g)||[]).length,14);
assert.equal(($('#impactWatch').innerHTML.match(/Illustrative scenario/g)||[]).length,14);
assert.equal(($('#impactWatch').innerHTML.match(/Practical consequence/g)||[]).length,14);
for(const entry of data.impactWatch) {
  assert.ok($('#watchJump').innerHTML.includes(`href="#watch-${entry.id}"`));
  assert.ok($('#impactWatch').innerHTML.includes(`id="watch-${entry.id}"`));
  assert.ok($('#impactWatch').innerHTML.includes("monitor.html?topic="+encodeURIComponent(entry.category)+"#tracked-records"));
  assert.ok(entry.problem.length>=2 && entry.watch.length>=2);
}
assert.match($('#impactWatch').innerHTML,/\$5,100/);
assert.match($('#impactWatch').innerHTML,/\$6,000/);
assert.match($('#impactWatch').innerHTML,/\$3,800/);
assert.match($('#impactWatch').innerHTML,/Christensen opinion/);
assert.match($('#impactWatch').innerHTML,/Statutory references and related analysis/);
assert.match($('#impactWatch').innerHTML,/loss of foreign tax residence/);
assert.equal(($('#impactWatch').innerHTML.match(/What to monitor in future legislation/g)||[]).length,14);
assert.doesNotMatch($('#impactWatch').innerHTML,/Recommended amendments|Recommended statutory change|class="watch-rec"|Harmful amendment or omission to monitor|Potential cost or risk of the recommendation/);
for(const entry of data.impactWatch){
  assert.equal("amendments" in entry,false);
  assert.ok(entry.watch.every(question=>question.endsWith("?")));
}
const sourcesPage = fs.readFileSync(new URL("../sources.html",import.meta.url),"utf8");
assert.doesNotMatch(sourcesPage,/recommended amendments|recommended statutory amendments|amendment priorities|drafting proposals/i);
assert.doesNotMatch(homePage,/recommended legislative amendments/i);
assert.doesNotMatch(legislationPage,/Review proposed amendments/i);
assert.match($('#impactWatch').innerHTML,/Section 1411|§ 1411/);
assert.match($('#impactWatch').innerHTML,/NIIT: double taxation and future surtax increases/);
assert.match($('#impactWatch').innerHTML,/25.5%/);
assert.match(assessmentPage,/id="compare-jurisdiction"/);
assert.match(assessmentPage,/id="impactPensionOrigin"/);
for(const file of ['index','legislation','assessment','retirees','issues','monitor','sources']){
 const html=fs.readFileSync(new URL('../'+file+'.html',import.meta.url),'utf8');
 assert.match(html,/<div class="page-banner"><div class="wrap"><div class="banner-copy">/);
 assert.doesNotMatch(html,/class="leg-feature/);
}
console.log("PASS: jurisdiction context for 127 jurisdictions, 60 non-treaty selections, treaty articles, source distinctions and fourteen detailed material legislative monitoring priorities");

// All destinations use the same design system after their base component styles.
for (const file of ['index','legislation','assessment','retirees','issues','monitor','sources']) {
 const html=fs.readFileSync(new URL('../'+file+'.html',import.meta.url),'utf8');
 assert.equal((html.match(/assets\/theme\.css\?v=/g)||[]).length,1);
 assert.ok(html.indexOf('assets/theme.css') > html.indexOf('assets/impact.css'));
}
console.log("PASS: shared typography and color system on all seven destinations");


// Navigation remains accessible on every destination; compact cards retain labels.
for (const file of ['index','legislation','assessment','retirees','issues','monitor','sources']) {
 const html=fs.readFileSync(new URL('../'+file+'.html',import.meta.url),'utf8');
 assert.match(html,/class="mobile-menu-toggle" aria-expanded="false" aria-controls="main-navigation" hidden/);
 assert.match(html,/<nav id="main-navigation" aria-label="Main navigation">/);
 assert.match(html,/assets\/navigation\.js\?v=/);
 assert.match(html,/name="viewport" content="width=device-width, initial-scale=1"/);
}
assert.match(renderCostEstimate(compareEstimatedCosts({cbtTax:100,cbtFees:0,rbtTax:50,rbtFees:0,once:250})),/data-label="CBT"[\s\S]*data-label="RBT"/);
assert.match(renderJurisdictionRows([getRetireeJurisdiction("Malaysia")],"pension"),/data-label="Remain on CBT"[\s\S]*data-label="Elect RBT \(proposed\)"/);
console.log("PASS: mobile navigation markup, responsive comparison labels, and homepage bill-link relocation");
