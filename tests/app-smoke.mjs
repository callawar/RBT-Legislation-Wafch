import fs from 'node:fs';
import assert from 'node:assert/strict';
import {evaluateProfile, treatyStatus, profiles, renderComparison, countries, getRetireeJurisdiction, matchRetireeJurisdictions, renderJurisdictionRows, retireeScenario, foreignPensionComparison, groupComparisonTopics, mountImpact, mountRetireeDirectory} from '../assets/impact.js';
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
assert.equal($("#issueCount").textContent,data.issues.length);
assert.equal($("#highCount").textContent,data.issues.filter(i=>i.priority==="high").length);
assert.equal($("#topicCount").textContent,data.topics.length);
assert.equal(($("#issuesList").innerHTML.match(/<details /g)||[]).length,data.issues.length);
assert.doesNotMatch($("#issuesList").innerHTML,/<dt>Revision<\/dt>/);
impactPreset.click();
assert.equal(($("#issuesList").innerHTML.match(/<details /g)||[]).length,data.issues.length);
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

assert.match($("#monitorState").innerHTML,monitor.lastAttempt?.status==="incomplete"?/Latest source check incomplete/:monitor.coverage?/Source check completed|Source snapshot is stale|Initial coverage catching up/:/Awaiting first successful API check/);
console.log("PASS: monitoring panel loads separately");

monitor.lastAttempt={status:"incomplete",checkedAt:"2026-12-26T00:00:00Z",errorCount:1,errors:["Fixture upstream error <unsafe>"]};
await import(new URL('../assets/app.js?partial-test',import.meta.url).href);
await new Promise(resolve=>setTimeout(resolve,50));
assert.match($("#monitorState").innerHTML,/Latest source check incomplete/);
assert.match($("#monitorState").innerHTML,/Coverage cursor unchanged/);
assert.match($("#monitorState").innerHTML,/&lt;unsafe&gt;/);
console.log("PASS: incomplete coverage and escaped diagnostic shown separately");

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
assert.match(assessment(profiles.investor).transition.rbt,/no express net-worth ceiling/);
assert.match(assessment({...profiles.investor,history:"neither"}).transition.rbt,/gain exclusion/);
assert.match(assessment(profiles.investor).investment.cbt,/does not expressly fix NIIT/);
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

// Retirement directory is independently filterable and opens a fresh scenario.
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
assert.match(jurisdictionHTML,/assessment.html\?retiree=Japan&amp;focus=social/);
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
  assert.match(html,/assessment.html\?retiree=/);
  assert.ok(foreignPensionComparison(country).cbtRisk.length>30);
}
assert.match(foreignPensionComparison("Australia","occupational").local.note,/tax-free/);
assert.match(foreignPensionComparison("United Arab Emirates").cbtRisk,/U.S. tax alone/);
assert.match(foreignPensionComparison("United Kingdom").cbtRisk,/foreign tax credits/);
assert.match(foreignPensionComparison("Ecuador","private").cbtRisk,/unverified/);
assert.equal(Object.keys(pensionTypes).length,countries.length);
let comparisons=0, unresolved=0;
for(const country of countries){
  for(const type of ["private","government","occupational"]){
    const c=foreignPensionComparison(country,type);
    assert.ok(c.local.note.length>25);
    assert.ok(["taxable","relief","mixed","exempt","unknown"].includes(c.local.status));
    assert.ok(c.sources.length>0);
    assert.ok(c.sources.every(([label,url])=>label && url.startsWith("https://")));
    assert.match(c.rbt,/valid election/);
    assert.match(c.residual,/Trustor\/beneficiary/);
    if(c.local.status==="unknown")unresolved++;
    comparisons++;
    const html=renderJurisdictionRows([getRetireeJurisdiction(country)],"pension",type);
    assert.equal((html.match(/<tr /g)||[]).length,1);
    assert.match(html,new RegExp("pensionType="+type));
  }
}
assert.equal(comparisons,381);
assert.equal(matchRetireeJurisdictions({query:"Ecuador",local:"unknown",type:"private"}).length,1);
assert.equal(matchRetireeJurisdictions({query:"Ecuador",local:"unknown",type:"government"}).length,0);
assert.equal((renderJurisdictionRows([getRetireeJurisdiction("Malaysia")],"pension").match(/<tr /g)||[]).length,3);
assert.equal(assessment({...profiles.retiree,pensionType:"government"})["foreign-pension"].title,"Government / public foreign pension — double taxation");
console.log("PASS: "+comparisons+" pension-type comparisons; "+unresolved+" unresolved local payout tax rules");
assert.match(renderJurisdictionRows([getRetireeJurisdiction("Malaysia")],"pension"),/HASiL/);
assert.match(renderJurisdictionRows([getRetireeJurisdiction("Ecuador")],"pension"),/Local rule not verified/);
for(const file of ["index","legislation","assessment","retirees","issues","monitor","sources"]){
  const html=fs.readFileSync(new URL("../"+file+".html",import.meta.url),"utf8");
  for(const dest of ["legislation","assessment","retirees","issues","monitor","sources"])assert.match(html,new RegExp('href="'+dest+'\.html"'));
  if(file!=="index")assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
}
console.log("PASS: separate navigation pages, foreign pension comparisons and source-status filters");

// Guided assessment steps, exact country picker, preserved selections and organized results.
const assessmentPage=fs.readFileSync(new URL("../assessment.html",import.meta.url),"utf8");
const retireePage=fs.readFileSync(new URL("../retirees.html",import.meta.url),"utf8");
assert.doesNotMatch(assessmentPage,/Try an example:|data-impact-profile=/);
assert.equal((assessmentPage.match(/data-assessment-panel="/g)||[]).length,4);
assert.match(retireePage,/<select id="jurisdictionCountry">/);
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
const selectNames=["country","residence","days","employment","history","niit","ssTax","pensionType"];
form.elements=Object.fromEntries(selectNames.map(n=>[n,el(n==="pensionType"?"all":"unknown")]));
const incomeBoxes=["foreign-work","foreign-pension","social-security","us-pension","investment","foreign-rent","us-income"].map(value=>({...el(value),checked:false,closest(){return {textContent:value}}}));
const assetBoxes=["bank","marketable","home","foreign-rental","foreign-pension","us-pension","illiquid","trust","us-property"].map(value=>({...el(value),checked:false,closest(){return {textContent:value}}}));
form.querySelectorAll=selector=>selector==="[data-assessment-panel]"?panels:(selector.includes('name="income"')?incomeBoxes:assetBoxes).filter(x=>!selector.endsWith(":checked")||x.checked);
form.reset=()=>{for(const n of selectNames)form.elements[n].value=n==="pensionType"?"all":"unknown";[...incomeBoxes,...assetBoxes].forEach(x=>x.checked=false);};
const assessmentDoc={defaultView:{location:{search:"?retiree=Malaysia&focus=pension&pensionType=occupational"}},createElement:()=>el(),querySelectorAll:()=>steps,querySelector:selector=>{if(selector==="#impactForm")return form;if(!apNodes.has(selector))apNodes.set(selector,el());return apNodes.get(selector);}};
const ap=selector=>assessmentDoc.querySelector(selector);
mountImpact(assessmentDoc);
assert.equal(form.elements.country.value,"Malaysia");
assert.equal(form.elements.pensionType.value,"occupational");
assert.ok(incomeBoxes.find(x=>x.value==="foreign-pension").checked);
assert.deepEqual(panels.map(p=>p.hidden),[false,true,true,true]);
assert.equal(steps[0].attributes["aria-current"],"step");
ap("#impactNext").click();
assert.deepEqual(panels.map(p=>p.hidden),[true,false,true,true]);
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
assert.match(ap("#impactTopicLinks").innerHTML,/Transition and filing/);
assert.match(ap("#impactSelectionSummary").innerHTML,/Malaysia/);
ap("#impactEdit").click();
assert.equal(ap("#impactQuestionnaire").hidden,false);
assert.equal(ap("#impactComparison").hidden,true);
assert.equal(form.elements.pensionType.value,"government");
ap("#impactReset").click();
assert.deepEqual(panels.map(p=>p.hidden),[false,true,true,true]);
assert.equal(form.elements.country.value,"unknown");
assert.ok([...incomeBoxes,...assetBoxes].every(x=>!x.checked));
const directoryNodes=new Map(),dir=el(),dirButtons=["pension","social"].map(value=>({...el(),dataset:{retirementView:value}}));
dir.querySelector=selector=>{if(!directoryNodes.has(selector))directoryNodes.set(selector,el(selector.includes("jurisdiction")?"all":""));return directoryNodes.get(selector);};
dir.querySelectorAll=()=>dirButtons;
const directoryDoc={createElement:()=>el(),querySelector:()=>dir};
mountRetireeDirectory(directoryDoc);
const picker=dir.querySelector("#jurisdictionCountry");
assert.equal(picker.options.length,countries.length);
assert.deepEqual(picker.options.map(o=>o.value),countries);
picker.value="Malaysia";picker.events.change();
assert.match(dir.querySelector("#jurisdictionCount").textContent,/Malaysia/);
assert.equal((dir.querySelector("#jurisdictionRows").innerHTML.match(/<tr /g)||[]).length,3);
const pensionType=dir.querySelector("#jurisdictionPensionType");pensionType.value="government";pensionType.events.change();
assert.equal((dir.querySelector("#jurisdictionRows").innerHTML.match(/<tr /g)||[]).length,1);
assert.match(dir.querySelector("#jurisdictionRows").innerHTML,/pensionType=government/);
dirButtons[1].click();
assert.match(dir.querySelector("#jurisdictionRows").innerHTML,/25.5% ordinary rate/);
dir.querySelector("#jurisdictionReset").click();
assert.equal(picker.value,"all");
console.log("PASS: four-step assessment, separate grouped comparison, edit/reset, retirement handoff and 127-country picker");
