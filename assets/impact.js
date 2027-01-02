import {treatyDetail,crossBorderPensions,treatyPensionGuide} from "./jurisdiction-treaties.js?v=20270101";
import {pensionTypes} from "./pension-types.js?v=20270102-sources";
export const pensionKinds={private:"Private / personal",government:"Government / public",occupational:"Occupational / employer"};
const pensionKeys=Object.keys(pensionKinds);
const selectedKinds=type=>pensionKeys.includes(type)?[type]:pensionKeys;
// Rules reviewed against official GPO H.R. 11496 as introduced Dec. 16, 2026.
// Treaty classifications are a dated reference, not a determination of treaty entitlement.
const incomeTreaties = "Armenia|Australia|Austria|Azerbaijan|Bangladesh|Barbados|Belgium|Bulgaria|Canada|Chile|China|Cyprus|Czech Republic|Denmark|Egypt|Estonia|Finland|France|Georgia|Germany|Greece|Iceland|India|Indonesia|Ireland|Israel|Italy|Jamaica|Japan|Kazakhstan|South Korea|Kyrgyzstan|Latvia|Lithuania|Luxembourg|Malta|Mexico|Moldova|Morocco|Netherlands|New Zealand|Norway|Pakistan|Philippines|Poland|Portugal|Romania|Slovak Republic|Slovenia|South Africa|Spain|Sri Lanka|Sweden|Switzerland|Tajikistan|Thailand|Trinidad and Tobago|Tunisia|Türkiye|Turkmenistan|Ukraine|United Kingdom|Uzbekistan|Venezuela".split("|");
const totalization = "Australia|Austria|Belgium|Brazil|Canada|Chile|Czech Republic|Denmark|Finland|France|Germany|Greece|Hungary|Iceland|Ireland|Italy|Japan|South Korea|Luxembourg|Netherlands|Norway|Poland|Portugal|Romania|Slovak Republic|Slovenia|Spain|Sweden|Switzerland|United Kingdom|Uruguay".split("|");
// IRS Publication 915 (2026), separate rules for citizens and nonresident aliens.
const citizenSocialSecurityExempt = "Canada|Egypt|Germany|Ireland|Israel|Romania|United Kingdom".split("|");
const socialSecurityExempt = "Canada|Egypt|Germany|Ireland|Israel|Italy|Japan|Romania|United Kingdom".split("|");
const suspended = ["Belarus","Russia"];
// Selected additional jurisdictions absent from the IRS comprehensive treaty directory.
// Status is a directory-based reference as of Dec. 26, 2026, not a final treaty determination.
const noTreaty = "Albania|Algeria|Andorra|Angola|Argentina|Bahamas|Bahrain|Belize|Bermuda|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Brunei|Cambodia|Cayman Islands|Colombia|Costa Rica|Dominican Republic|Ecuador|El Salvador|Fiji|Guatemala|Guernsey|Guyana|Honduras|Hong Kong|Hungary|Isle of Man|Jersey|Kenya|Kosovo|Kuwait|Laos|Lebanon|Malaysia|Maldives|Mauritius|Monaco|Montenegro|Namibia|Nepal|Nicaragua|North Macedonia|Oman|Panama|Paraguay|Peru|Qatar|Saudi Arabia|Senegal|Serbia|Seychelles|Singapore|Tanzania|United Arab Emirates|Uruguay|Zambia|Zimbabwe|Vietnam|other-no-treaty".split("|");
const verifyTreaty = ["Taiwan"];
export const countries = [...new Set([...incomeTreaties,...totalization,...suspended,...verifyTreaty,...noTreaty.filter(x=>x!=="other-no-treaty")])].sort((a,b)=>a.localeCompare(b,"en"));
const IRS = "https://www.irs.gov/";
const links = {
  current: ["IRS: U.S. citizens abroad",IRS+"individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad"],
  filing: ["IRS: filing requirements abroad",IRS+"individuals/international-taxpayers/us-citizens-and-residents-abroad-filing-requirements"],
  pub54: ["IRS Publication 54",IRS+"publications/p54"],
  ftc: ["IRS: foreign tax credit limitations",IRS+"individuals/international-taxpayers/foreign-tax-credit-how-to-figure-the-credit"],
  nraCode: ["26 U.S.C. § 872","https://uscode.house.gov/us/usc/119-120/t26/s872/"],
  pension: ["IRS: foreign pensions and treaty treatment",IRS+"businesses/the-taxation-of-foreign-pension-and-annuity-distributions"],
  se: ["IRS: self-employment abroad",IRS+"individuals/international-taxpayers/self-employment-tax-for-businesses-abroad"],
  pfic: ["IRS: Form 8621 / foreign funds",IRS+"forms-pubs/about-form-8621"],
  fbar: ["IRS: Form 8938 and FBAR",IRS+"businesses/comparison-of-form-8938-and-fbar-requirements"],
  home: ["IRS Publication 523",IRS+"publications/p523"],
  niitCredit: ["IRS: tax credits and NIIT",IRS+"irm/part21/irm_21-007-004r"],
  treaty: ["IRS: treaty texts and effective dates",IRS+"businesses/international-businesses/united-states-income-tax-treaties-a-to-z"],
  treatyResearch: ["IRS: researching treaty benefits",IRS+"individuals/international-taxpayers/researching-tax-treaties"],
  ssa: ["SSA: totalization agreements","https://secure.ssa.gov/poms.NSF/lnx/0201701005"],
  ss: ["IRS Publication 915: Social Security",IRS+"publications/p915"],
  ssaWithholding: ["SSA: nonresident withholding","https://secure.ssa.gov/poms.nsf/lnx/0205010010"],
  pensionRates: ["IRS treaty tables: pensions and annuities",IRS+"individuals/international-taxpayers/tax-treaty-tables"],
  irelandTE: ["Treasury: Ireland treaty technical explanation",IRS+"pub/irs-trty/iretech.pdf"],
  withholding: ["IRS: nonresident withholding",IRS+"individuals/international-taxpayers/federal-income-tax-withholding-and-reporting-on-other-kinds-of-us-source-income-paid-to-nonresident-aliens"],
  nonresident: ["IRS: taxation of nonresident aliens",IRS+"individuals/international-taxpayers/taxation-of-nonresident-aliens"],
  exclusions: ["IRS: nonresident income exclusions",IRS+"individuals/international-taxpayers/nonresident-aliens-exclusions-from-income"],
  sourcing: ["IRS: sources of income",IRS+"individuals/international-taxpayers/nonresident-aliens-sourcing-of-income"],
  realty: ["IRS: U.S. rental property",IRS+"individuals/international-taxpayers/nonresident-aliens-income-from-real-property-located-in-the-us"],
  niit: ["IRS: NIIT rules",IRS+"newsroom/questions-and-answers-on-the-net-investment-income-tax"],
  niitCode: ["26 U.S.C. § 1411","https://uscode.house.gov/us/usc/119-120/t26/s1411/"],
};
export const treatyStatus = country => suspended.includes(country) ? "partial" : incomeTreaties.includes(country) ? "treaty" : noTreaty.includes(country) ? "none" : "unknown";
// Country-level reference: citizen treatment is NOT the same as NRA withholding.
export function getRetireeJurisdiction(country) {
  const treaty=treatyStatus(country);
  const cbt=country==="Ireland"?"review":citizenSocialSecurityExempt.includes(country)?"exempt":country==="Italy"?"dual":"income";
  const rbt=socialSecurityExempt.includes(country)?"exempt":country==="Switzerland"?"reduced":country==="India"?"conditional":treaty==="partial"||treaty==="unknown"?"review":"standard";
  return {country,treaty,cbt,rbt,totalization:totalization.includes(country)};
}
const aliases={"United Kingdom":"UK Britain England Scotland Wales Northern Ireland","United Arab Emirates":"UAE Dubai Abu Dhabi","South Korea":"Korea Republic of Korea","Czech Republic":"Czechia","Türkiye":"Turkey Turkiye","Slovak Republic":"Slovakia","Hong Kong":"HK","United States":"USA"};
const simplify=x=>String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export function matchRetireeJurisdictions({query="",country="all",treaty="all",ss="all",cbt="all",local="all",type="all"}={}) {
  const q=simplify(query);
  return countries.map(getRetireeJurisdiction).filter(j=>
    (country==="all"||j.country===country) &&
    (!q||simplify(j.country+" "+(aliases[j.country]||"")).includes(q)) &&
    (treaty==="all"||j.treaty===treaty) &&
    (local==="all"||selectedKinds(type).some(k=>(pensionTypes[j.country]?.[k]?.status||"unknown")===local)) &&
    (ss==="all"||j.rbt===ss) &&
    (cbt==="all"||j.cbt===cbt||(cbt==="exempt"&&j.cbt==="review"))
  );
}
const cbtCell={
  exempt:["0% if eligible","IRS lists citizen exemption","good"],
  review:["Exemption depends on treaty terms","IRS guidance and treaty interpretation need reconciliation","review"],
  dual:["0% if Italian citizen","Otherwise ordinary CBT rules","review"],
  income:["Income-based tax","Ordinary § 86 rules; treaty exceptions require review","neutral"],
};
const rbtCell={
  exempt:["0% if eligible","Treaty exemption (nonresident rules)","good"],
  reduced:["15% if eligible","Swiss treaty rate on total benefits","review"],
  conditional:["Conditional exemption","India: nationality and government-service conditions","review"],
  review:["Rate unclear","25.5% ordinary rate absent applicable relief","review"],
  standard:["25.5% ordinary rate","30% of 85% of benefits absent relief","exposure"],
};
function treatyLabel(j){
  return j.country==="Vietnam"?["Signed in 2015; not in force","neutral"]:j.country==="Hungary"?["Terminated","review"]:j.treaty==="treaty"?[treatyDetail(j.country,j.treaty).label.includes("Limited")?"Limited treaty":"Listed","good"]:j.treaty==="partial"?["Partial suspension","review"]:j.treaty==="none"?["No comprehensive treaty","neutral"]:["Treaty status unclear","review"];
}
function pensionLabel(j){
  const d=treatyDetail(j.country,j.treaty);
  return pensionRateText(d);
}
// Compare the same ordinary local-source pension under both U.S. regimes.
// Domestic legislation is unchanged by a U.S. election; actual local liability may change through credits or treaty relief. Foreign payer alone does not establish source.
const pensionTransitionRisk="Qualified plans can escape the deemed sale; nonqualified deferred compensation can face accelerated tax. Trustor/beneficiary rules can retain U.S. exposure.";
export function foreignPensionComparison(country,type="occupational") {
  const treaty=treatyStatus(country), record=pensionTypes[country];
  const rule=record?.[type]||{status:"unknown",note:"Local payout tax is unresolved for this jurisdiction and type.",audit:"unresolved"};
  const local={...rule};
  const d=treatyDetail(country,treaty);
  const sources=[...(record?.sources||[]),...(localTreatySources[country]||[]),...(treaty==="treaty"||treaty==="partial"||country==="Vietnam"?d.sources:[])];
  const treatyBase=treaty==="treaty"?(d.article?"Review treaty Article "+d.article+" and the applicable saving-clause exceptions.":"No ordinary pension-rate article is listed in IRS Table 1; review the operative treaty."):treaty==="none"?(country==="Vietnam"?d.note+" Statutory foreign tax credits can still apply.":"No comprehensive treaty listed; statutory foreign tax credits can still apply."):treaty==="partial"?"Verify which treaty provisions remain effective.":"Treaty status requires verification.";
  const treatyType=type==="government"?" Distinguish statutory social insurance from public-service pensions; government-service articles can turn on nationality and service.":" Check the pension, annuity or employment article and the type of payment.";
  const treatyNote=(treaty==="none"?treatyBase:treaty==="treaty"&&d.article?
    (type==="government"?(d.governmentNote||"Government-service pension article requires verification; do not assume the ordinary pension article applies.")+" "+(d.ssArticle?"Statutory social insurance: Article "+d.ssArticle+". ":""):
      (type==="private"?(d.annuityNote||"Distinguish annuities from qualifying pension payments. ")+"Ordinary pension reference: Article "+d.article+". ":"Ordinary occupational pensions: Article "+d.article+". ")+(d.pensionNote||"Check payment form, treaty residence, and saving-clause exceptions.")):treatyBase+treatyType)+(d.residenceTaxNote?" "+d.residenceTaxNote:"");
  const cbtRisk=type==="government"&&publicBenefits[country]?"The treaty already bars U.S. tax on the covered statutory benefit. Separate government-service pensions follow different rules.":country==="Oman"?"Through 2027, U.S. tax alone can remain because no general local PIT applies. From 2028, Oman includes retirement pensions in total income under its enacted PIT law; compare actual local tax and credits.":local.audit==="provisional"?"The plan’s terms and local law determine how the payout is taxed. If taxable, both systems can tax the pension; eligible foreign tax credits can reduce overlap. If exempt, U.S.-only tax can remain.":local.status==="exempt"?"No general local personal income tax in the stated scenario; U.S. tax alone can remain, without a local pension tax credit.":local.status==="relief"||local.status==="mixed"?"A qualifying local exemption can leave U.S.-only tax; otherwise both countries can tax the pension. Eligible foreign tax credits can reduce overlap, subject to timing and limits.":local.status==="taxable"?"Both systems can tax the pension; eligible foreign tax credits can reduce or eliminate overlap, subject to timing and limits.":"If locally taxable, both systems can tax the pension; eligible foreign tax credits can reduce overlap. The local tax treatment remains unclear.";
  const rbtRisk=pensionElectionEffect(country,type,local.status,treaty,d);
  const qualification=type==="private"?"An individual arrangement must satisfy the IRA-like plan test and other statutory conditions; a personal annuity does not automatically qualify.":type==="government"?"A public-service employee plan must meet the foreign government retirement-plan test and other conditions; statutory social benefits require separate classification.":"An employer plan must meet the employment-based test and other statutory conditions, including the concentration limit where applicable.";
  const residual=qualification+" "+pensionTransitionRisk;
  return {local,sources,treatyNote,cbtRisk,rbtRisk,qualification,residual,cbt:"U.S. worldwide income rules can tax the pension even if exempt locally; applicable treaty saving-clause exceptions can already eliminate U.S. tax. "+treatyNote+" "+cbtRisk,
    rbt:pensionRBTBasis+" "+rbtRisk+" "+residual};
}
export function pensionRateText(d){
  const reference=d.pensionRate==null?"Rate unclear; ordinary 30% benchmark":d.pensionRate===0?"0% if the treaty exemption applies":d.pensionRate+"% "+(d.article?"conditional treaty rate":"ordinary nonresident benchmark");
  return reference+(d.article?" · Art. "+d.article:"");
}
function ssRateText(rule){
  return rule==="exempt"?"0% if eligible":rule==="reduced"?"15% on total benefits if eligible":rule==="conditional"?"0% only if narrow treaty condition met; otherwise 25.5%":rule==="review"?"25.5% unless relief applies":"25.5% of gross benefits absent relief";
}
const rateExample=rate=>"$"+(rate*10).toLocaleString("en-US")+" per $1,000";
const sourceLinks=values=>[...new Map(values.map(x=>[x[1],x])).values()].map(([name,url])=>'<li>'+externalSourceLink(name,url)+'</li>').join("");
const localStatus={taxable:"Generally taxable",mixed:"Plan / exemption dependent",relief:"Qualifying exemption",exempt:"No general local personal income tax",unknown:"Tax treatment unclear"};
export function jurisdictionContext(p={}){
  const country=p.country||"unknown", status=treatyStatus(country), j=getRetireeJurisdiction(country);
  const name=country==="other-no-treaty"?"Other non-treaty jurisdiction":country==="unknown"?"Residence jurisdiction not selected":country;
  const d=treatyDetail(country,status), inc=new Set(p.income||[]), assets=new Set(p.assets||[]);
  const pension=inc.has("foreign-pension")||assets.has("foreign-pension"), usPension=inc.has("us-pension")||assets.has("us-pension"), ss=inc.has("social-security"), inv=inc.has("investment")||inc.has("us-income")||assets.has("marketable");
  const locallySourced=p.pensionOrigin==="local"||p.pensionOrigin==null;
  const sources=[...d.sources,links.ss,links.ssa,links.ftc,links.withholding,["IRS foreign pension guidance",treatyPensionGuide]];
  const localRows=(pension?selectedKinds(p.pensionType):pensionKeys).map(k=>{
    const comp=foreignPensionComparison(country,k);sources.push(...comp.sources);
    return {label:pensionKinds[k],status:localStatus[comp.local.status],audit:comp.local.audit,note:comp.local.note,cbt:comp.cbtRisk,rbt:comp.rbtRisk,retained:comp.residual};
  });
  const foreign=crossBorderPensions[country];if(foreign)sources.push(...foreign.sources);
  const risks=[];
  if(ss)risks.push("U.S. Social Security: "+ssRateText(j.rbt)+". "+(j.rbt==="exempt"?"$0 if eligible; $255 per $1,000 of gross benefits without relief.":j.rbt==="reduced"?"$150 per $1,000 of gross benefits if eligible; $255 without relief.":"$255 per $1,000 of gross benefits without relief.")+" Compare actual CBT liability, not the taxable percentage.");
  if(usPension)risks.push("U.S. pension: "+pensionRateText(d)+". "+(country==="Canada"?"For a qualifying periodic pension, the source-country cap is $150 per $1,000 gross; for a qualifying annuity, if $600 of a $1,000 payment would be taxable to a source-country resident, the cap is $90. These are caps, not necessarily actual tax.":d.pensionRate==null?"The ordinary withholding benchmark is "+rateExample(30)+".":"The listed rate corresponds to "+rateExample(d.pensionRate)+" of taxable U.S.-source pension payments; absent treaty relief, the ordinary benchmark is "+rateExample(30)+".")+" Different rules apply to lump sums, government pensions, ECI, Roth distributions and previously taxed contributions. Withholding is not necessarily final liability.");
  if(inv)risks.push("Ordinary U.S. portfolio dividends: "+(d.dividendRate==null?"treaty rate unverified; ordinary nonresident benchmark "+rateExample(30):d.dividendRate+"% ("+rateExample(d.dividendRate)+") if applicable"+(d.dividendArticle?" under Art. "+d.dividendArticle:""))+". Compare your actual CBT rate and local credit or exemption. This is a dividend example, not a rate for capital gains, interest, rent or all investments.");
  if(pension){
    if(!locallySourced)risks.push("Foreign pension source is outside or unresolved in "+name+". The local-plan notes are reference information only. Establish source-country withholding, "+name+" tax, treaty eligibility and plan qualification before counting tax savings.");
    else if(localRows.some(x=>x.audit!=="corroborated"))risks.push("Check how local law taxes the recipient of each selected pension before attributing savings to RBT.");
    else if(localRows.some(x=>x.status==="Qualifying exemption"||x.status==="No general local personal income tax"||x.status==="Plan / exemption dependent"))risks.push("A qualifying local exemption or low local tax can leave U.S.-only tax under CBT and little or no foreign tax credit. RBT can remove that U.S. layer on eligible foreign-source payouts; check actual plan and residence conditions.");
    else risks.push("Where the local pension is taxable, CBT foreign tax credits may already eliminate some or all regular U.S. tax. RBT can remove remaining ordinary U.S. tax on qualifying foreign-source payouts, but cannot erase local tax.");
    risks.push("Qualified foreign-plan treatment is separate from treaty relief. Under proposed §§ 900(a)(7)–(8), 900A(d) and (e), accelerated tax or retained trust treatment may survive despite an ordinary pension exemption.");
  }
  if(p.employment==="self"||inc.has("foreign-work"))risks.push(j.totalization?name+" has a listed Social Security agreement. Verify coverage and certificates. Proposed § 900(a)(1) can change Chapter 2 self-employment status via § 1402(b); Chapter 21 employment taxes are separate.":"No SSA totalization agreement appears for "+name+". Proposed § 900(a)(1) can trigger the nonresident exclusion under § 1402(b); verify eligibility, retained-status rules and coverage. FICA is separate.");
  if(assets.has("marketable")||assets.has("foreign-rental")||assets.has("illiquid")||assets.has("home")||pension)risks.push("Asset basis and tax timing: a U.S. deemed sale or acceleration before an actual disposal/distribution in "+name+" may leave no contemporaneous local tax for credit and no corresponding local basis increase. A treaty alone does not guarantee matching treatment. Confirm transition relief and local recognition.");
  if(!risks.length)risks.push("Select your income and assets to see which local taxes, withholding and transition costs are relevant.");
  return {name,status,d,j,localRows,foreign,locallySourced,pension,usPension,ss,inv,risks,sources};
}
export function renderJurisdictionContext(p={}){
  const c=jurisdictionContext(p), {d,j}=c;
  const treatyText=c.status==="none"?"Under CBT, worldwide income remains taxable; statutory foreign tax credits and eligible exclusions can still reduce double taxation. No comprehensive treaty-based reduction is assumed.":c.status==="treaty"?"The treaty does not automatically displace U.S. citizenship taxation. Check the applicable article, its saving-clause exceptions and whether existing credits already eliminate tax.":"Verify effective treaty provisions; statutory credits and exclusions may apply even without treaty relief.";
  const rbtText=c.status==="none"?"Electing RBT and qualifying as a nonresident would generally remove eligible foreign-source, non-ECI income from ordinary U.S. tax without requiring a treaty. It does not supply treaty reductions for U.S.-source income.":c.status==="treaty"?"Proposed § 900(a)(6) would waive any treaty provision that prevents you, as an RBT elector, from receiving relief under a treaty provision eliminating double taxation. You must still satisfy that provision’s residence and payment requirements.":"Electing RBT does not revive suspended terms or create an absent treaty; verify remaining provisions.";
  const pensionHeader=c.pension?"Selected foreign pension treatment":"Local pension reference";
  const pensionAssumption=c.pension&&c.locallySourced?"Local treatment below assumes the pension was earned and paid in your residence country, and is wholly foreign-source for U.S. purposes.":c.pension?"The domestic-plan notes are not a determination of your pension tax because its source is different or unverified.":"Reference assumes a local pension earned and paid in the selected jurisdiction; no pension selected.";
  const sameLocalComparison=c.pension&&c.locallySourced&&countries.includes(p.country);
  const localHtml=sameLocalComparison?'<div class="jurisdiction-country assessment-pension-table">'+renderJurisdictionComparison(j,"pension",p.pensionType||"all")+'</div>':c.localRows.map(x=>'<div class="pension-row"><h6>'+esc(x.label)+' · '+esc(x.status)+'</h6><p><strong>Local rule:</strong> '+esc(x.note)+'</p>'+(c.locallySourced&&c.pension?'<div class="country-pair"><div><h5>Remain on CBT</h5><p>'+esc(x.cbt)+'</p></div><div><h5>Elect RBT (proposed)</h5><p>'+esc(x.rbt+' '+x.retained)+'</p></div></div>':'')+'</div>').join("");
  const pensionDetails='<details class="trend-card assessment-inner-disclosure country-pension"><summary><span>'+pensionHeader+'</span></summary><div class="assessment-inner-body"><p>'+esc(pensionAssumption)+'</p>'+localHtml+'</div></details>';
  const foreignNote=(c.usPension||c.ss||(c.pension&&!c.locallySourced))?'<div class="country-pension"><h5>Income paid from outside '+esc(c.name)+'</h5><p>'+esc(c.foreign?.note||"Domestic pension notes do not establish treatment of an overseas payment. Verify local taxation of foreign-source retirement income, remittance rules, withholding and credit relief. The residence-country rule is not confirmed here.")+'</p></div>':"";
  const rate='<p><strong>Ordinary U.S. pension reference:</strong> '+esc(pensionRateText(d))+' · <strong>U.S. Social Security:</strong> '+esc(ssRateText(j.rbt))+(d.ssArticle?' · Art. '+esc(d.ssArticle):'')+'.</p><p><strong>Separate social insurance:</strong> '+(j.totalization?"SSA lists a totalization agreement.":"No totalization agreement listed; verify coverage.")+'</p>';
  return '<div class="jurisdiction-summary"><div class="country-head"><h4>'+esc(c.name)+'</h4><span class="treaty-chip '+(c.status==="none"?"none":c.status==="treaty"?"":"review")+'">'+esc(d.label)+'</span></div><div class="country-brief">'+rate+'<p>'+esc(d.note)+'</p></div><div class="country-pair"><div><h5>Remain on CBT</h5><p>'+esc(treatyText)+'</p></div><div><h5>Elect RBT (proposed)</h5><p>'+esc(rbtText)+'</p></div></div>'+pensionDetails+foreignNote+'<details class="trend-card assessment-inner-disclosure country-financial"><summary><span>Financial risks to compare in '+esc(c.name)+'</span></summary><div class="assessment-inner-body"><ul>'+c.risks.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><p>Illustrations use U.S. dollars. Do not add withholding and final tax twice. Local tax, treaty eligibility, and other assumptions must be verified before using the financial estimator.</p></div></details><details class="country-source-list"><summary>Primary sources</summary><ul>'+sourceLinks(c.sources)+'</ul><p>Sources: IRS treaty table 1, Pub. 915 and jurisdictional tax authorities; treaty and local rule coverage vary. See Dec. 16, 2026 H.R. 11496 § 2(a), proposed §§ 900 and 900A.</p></details></div>';
}
export function retireeScenario(country){
  if(!countries.includes(country))return null;
  // A fresh illustrative scenario, deliberately leaving actual residence, travel,
  // transition history, assets and existing tax position unanswered.
  return {country,employment:"none",income:["social-security"],assets:[]};
}
const pensionDirectoryKinds=(country,type,localFilter)=>selectedKinds(type).filter(k=>localFilter==="all"||(pensionTypes[country]?.[k]?.status||"unknown")===localFilter);
const pensionSourceDisclosure=sources=>sources.length?'<details class="pension-source-list"><summary>Local and treaty sources ('+sources.length+')</summary><ul>'+sources.map(([label,url])=>'<li>'+externalSourceLink(label,url,'pension-source')+'</li>').join("")+'</ul></details>':"";
const pensionCBTBasis="Worldwide tax, subject to treaty and statutory relief.";
const pensionRBTBasis="If you elect RBT and qualify as a nonresident, your wholly foreign-source pension generally falls outside ordinary U.S. income tax unless it is effectively connected with a U.S. business (proposed § 900(a)(1)–(4), I.R.C. § 872).";
// Only local payments to a treaty resident of the selected country.
// A saving-clause waiver cannot turn a cross-border article into a local one.
const localTreatySources={
  "United Kingdom":[["U.S.–U.K. Convention, arts. 1, 17, 19","https://home.treasury.gov/system/files/131/Treaty-UK-7-24-2001.pdf"]],
  India:[["U.S.–India Convention, arts. 1, 19–20","https://www.irs.gov/pub/irs-trty/india.pdf"]],
  Ireland:[["U.S.–Ireland Convention, arts. 1, 18–19","https://www.irs.gov/pub/irs-trty/ireland.pdf"]],
  Spain:[["U.S.–Spain Convention, arts. 1, 20–21","https://www.irs.gov/pub/irs-trty/spain.pdf"],["2013 U.S.–Spain Protocol","https://home.treasury.gov/system/files/131/Treaty-Spain-Protocol-1-14-2013.pdf"]]
};
const localAllocations={
  Belgium:["17(1)(a)","17(3)","1(4)","1(5)(a)"],
  "United Kingdom":["17(1)(a)","17(4)","1(4)","1(5)(a)"],
  Germany:["18(1)","18(2)","1(4)(a)","1(5)(a)"],
  Ireland:["18(1)(a)","18(2)","1(4)","1(5)(a)"],
  Spain:["20(1)(a)","20(2)","1(3)","1(4)(a)"],
  Thailand:["20(1)","20(3)","1(2)","1(3)(a)"]
};
const publicBenefits={
  Belgium:["17(2), 1(5)(a)","Belgian statutory social security","18(2)–(3)"],
  France:["18(1), 29(3)(a)","French statutory social security",""],
  Thailand:["20(2), 1(3)(a)","Thai social security and similar public pensions","21(2)"],
  India:["20(2), 1(4)(a)","Indian social security and other public pensions outside Article 19","19(2)"],
  Chile:["18(3), Protocol ¶¶ 4, 18","Chilean social security, including covered DL 3500 payments","18(2)"]
};
function pensionTreatyRule(country,k){
  const government=k==="government",personal=k==="private";
  const name=country==="United Kingdom"?"the United Kingdom":country;
  if(government&&publicBenefits[country]){
    const [refs,benefits,service]=publicBenefits[country];
    return {current:"Only "+name+" can tax "+benefits+" paid to a U.S. citizen (Arts. "+refs+").",
      effect:"The treaty already bars U.S. income tax on that benefit. Electing RBT adds no exemption under proposed § 900(a)(6). "+(service?"For a separate government-service pension, Article "+service+" governs the allocation.":"For a French civil-service pension based on past employment, Article 18(1) requires residence in the other country. That rule excludes a French pension paid to a French treaty resident.")};
  }
  if(!government&&localAllocations[country]){
    const [pension,annuity,saving,exception]=localAllocations[country];
    const article=personal?annuity:pension;
    const payment=personal?"an annuity that meets the treaty definition":"a covered pension for past employment";
    return {current:"Under Article "+article+", only "+name+" may tax "+payment+(country==="Thailand"&&!personal?" paid to you as a Thai treaty resident":" that you beneficially own as a treaty resident there")+". Article "+saving+" nevertheless lets the United States tax its citizens. Article "+exception+" lists exceptions, but none covers Article "+article+".",
      effect:"If you elect RBT, proposed § 900(a)(6) would waive Article "+saving+" to the extent it blocks relief under Article "+article+". For a covered payment, only "+name+" would retain taxing rights."+(personal?" A personal pension that is not an annuity requires separate classification.":"")};
  }
  const cross=rule=>({current:rule,effect:"Proposed § 900(a)(6) would not extend that rule to this local payment. RBT relief would instead depend on the nonresident income rules in proposed § 900(a)(1)–(4) and I.R.C. § 872."});
  if(country==="Canada")return cross(government?"Article XVIII(5) covers social security paid to a resident of the other country. It does not cover a Canadian benefit paid to a Canadian treaty resident.":"Article XVIII(1)–(2) requires a cross-border payment. Its 15% limit on source-country tax for periodic pensions does not apply to a Canadian pension paid to a Canadian treaty resident.");
  if(country==="France")return cross("Article 18(1), as amended by Article VI of the 2009 Protocol, covers past-employment pensions paid to a resident of the other country. A French pension paid to a French treaty resident fails that test."+(personal?" A personal annuity is not automatically a past-employment pension.":""));
  if(country==="India")return cross("Article 20(1) requires a pension or annuity from the other country. An Indian payment to an Indian treaty resident fails that test.");
  if(country==="Chile")return cross("Article 18(1)(a) caps source tax at 15% for covered cross-border pensions. That cap does not apply to a local pension. Article 18(3) separately covers social security, including DL 3500 payments.");
  if(government){
    const refs={"United Kingdom":["17(3)","19(2)–(3)"],Ireland:["18(1)(b)","19(2)"],Germany:["18(5)","19(2)"]}[country];
    if(refs)return cross("Article "+refs[0]+" covers social security paid to a resident of the other country. It does not cover this local payment. Article "+refs[1]+" separately addresses government service.");
    if(country==="Spain")return {current:"Article 20(1)(b) permits Spain to tax Spanish social security paid to a U.S. citizen. It does not give Spain exclusive taxing rights.",effect:"Proposed § 900(a)(6) would not turn that permission into an exemption. For a civil-service pension, Article 21(2) applies separately."};
  }
  return null;
}
function pensionElectionEffect(country,type,status,treaty,d){
  const noTax="If you already owe zero U.S. tax on this payment, RBT adds no savings.";
  if(status==="exempt")return (country==="Oman"?"Through 2027, ":"In this case, ")+"RBT would generally eliminate the only income tax on this pension if you currently pay U.S. tax. You still need to qualify as a foreign tax resident."+ (treaty==="none"?" A treaty is not required.":"");
  const saving=status==="unknown"?"Your local tax is unconfirmed. You can save only the U.S. tax you still owe after available relief.":"You would save only the U.S. tax left after exemptions and foreign tax credits. RBT does not cancel local tax.";
  if(treaty==="none")return "A treaty is not required. "+saving+" "+noTax;
  if(treaty==="partial")return "Electing RBT would not restore suspended treaty provisions. "+saving;
  if(treaty!=="treaty"||d.label.includes("1973"))return "This comparison assumes no treaty exemption. "+saving;
  const rule=pensionTreatyRule(country,type);
  if(rule)return rule.current+" "+rule.effect;
  const ref=type==="occupational"&&d.article?"Article "+d.article:type==="government"&&d.ssArticle?"The social insurance provision (Art. "+d.ssArticle+")":"The treaty";
  return ref+" has not been verified as exempting this local payment. This comparison counts no additional treaty relief under proposed § 900(a)(6). "+saving;
}
// Share only identical country-wide text; differing pension-specific risks stay in their own rows.
function jurisdictionPensionBasis(j,type,localFilter,directory=false){
  const pensions=pensionDirectoryKinds(j.country,type,localFilter).map(k=>foreignPensionComparison(j.country,k));
  const identical=key=>pensions.length>0&&pensions.every(p=>p[key]===pensions[0][key])?pensions[0][key]:"";
  const treatyNote=directory?"":identical("treatyNote"),rbtRisk=identical("rbtRisk");
  const sources=[...new Map(pensions.flatMap(p=>p.sources).map(source=>[source[0]+"|"+source[1],source])).values()];
  const html='<div class="jurisdiction-pension-basis"><div class="jurisdiction-basis-pair">'+
    '<div class="jurisdiction-basis-cbt"><strong>Remain on CBT</strong><p>'+esc(pensionCBTBasis)+'</p>'+(treatyNote?'<p>'+esc(treatyNote)+'</p>':'')+'</div>'+
    '<div class="jurisdiction-basis-rbt"><strong>Elect RBT (proposed)</strong><p>'+esc(pensionRBTBasis)+'</p>'+(rbtRisk?'<p>'+esc(rbtRisk)+'</p>':'')+'</div></div>'+
    '<p class="jurisdiction-transition-note"><strong>Transition and retained U.S. exposure:</strong> '+esc(pensionTransitionRisk)+'</p>'+
    pensionSourceDisclosure(sources)+'</div>';
  return {treatyNote,rbtRisk,html};
}
export function renderJurisdictionRows(rows,view="social",type="all",localFilter="all",headerSuffix="",shared=null){
  const head=id=>esc(id+headerSuffix);
  const status=(a)=>'<span class="jurisdiction-status '+esc(a[2]||a[1])+'">'+esc(a[0])+'</span>'+(a.length===3?'<small>'+esc(a[1])+'</small>':'');
  const categories={taxable:["Generally taxable","neutral"],mixed:["Plan / exemption dependent","review"],relief:["Qualifying exemption","good"],exempt:["No general local PIT","good"],unknown:["Tax treatment unclear","review"]};
  if(view==="pension")return rows.map(j=>pensionDirectoryKinds(j.country,type,localFilter).map((k,i)=>{
    const p=foreignPensionComparison(j.country,k), local=p.local, rowId="pension-row-"+encodeURIComponent(j.country)+"-"+k;
    const sourceList=shared?"":pensionSourceDisclosure(p.sources);
    const rowHeading=shared?'<span class="jurisdiction-sr-only">'+esc(j.country)+': </span>':esc(j.country)+'<small>'+status(treatyLabel(j))+'</small>';
    const cbt=shared?.directory?'<p>'+esc(p.treatyNote)+'</p>':(shared?"":'<strong>'+esc(pensionCBTBasis)+'</strong>')+(!shared?.treatyNote?'<p>'+esc(p.treatyNote)+'</p>':'')+'<p><b>Double taxation:</b> '+esc(p.cbtRisk)+'</p>';
    const rbt=(shared?"":'<strong>'+esc(pensionRBTBasis)+'</strong>')+(!shared?.rbtRisk?'<p>'+esc(p.rbtRisk)+'</p>':'')+'<p><b>Residual exposure:</b> '+esc(shared?p.qualification:p.residual)+'</p>';
    return '<tr role="row" class="'+(i===0?"pension-group-start":"pension-group-cont")+'"><th id="'+esc(rowId)+'" scope="row" role="rowheader">'+rowHeading+'<span class="pension-kind">'+esc(pensionKinds[k])+'</span></th>'+
      '<td role="cell" headers="'+head("pension-local")+' '+esc(rowId)+'" data-label="Local pension tax">'+status(categories[local.status])+'<p>'+esc(local.note)+'</p>'+sourceList+'</td>'+
      '<td role="cell" headers="'+head("pension-cbt")+' '+esc(rowId)+'" data-label="Remain on CBT">'+cbt+'</td>'+
      '<td role="cell" headers="'+head("pension-rbt")+' '+esc(rowId)+'" data-label="Elect RBT (proposed)">'+rbt+'</td></tr>';
  }).join("")).join("");
  return rows.map(j=>{
    const rowId='social-row-'+encodeURIComponent(j.country), rowHeader=shared?"":' '+esc(rowId);
    return '<tr role="row">'+(shared?'':'<th id="'+esc(rowId)+'" scope="row" role="rowheader">'+esc(j.country)+'</th>'+
    '<td role="cell" headers="'+head("social-treaty")+rowHeader+'" data-label="Income-tax treaty">'+status(treatyLabel(j))+'</td>')+
    '<td role="cell" headers="'+head("social-cbt")+rowHeader+'" data-label="U.S. Social Security — CBT">'+status(cbtCell[j.cbt])+'</td>'+
    '<td role="cell" headers="'+head("social-rbt")+rowHeader+'" data-label="U.S. Social Security — proposed RBT">'+status(rbtCell[j.rbt])+'</td>'+
    '<td role="cell" headers="'+head("social-pension")+rowHeader+'" data-label="U.S. private pension — proposed RBT">'+esc(pensionLabel(j))+'</td>'+
    '<td role="cell" headers="'+head("social-agreement")+rowHeader+'" data-label="Social Security agreement">'+(j.totalization?'In force':'None listed')+'</td></tr>';}).join("");
}
// One table renderer serves both the retiree directory and a personalized local pension assessment.
function localPensionTreaty(country,k,status,d){
  const publicPlan=k==="government", personal=k==="private";
  if(country==="Russia")return "The United States and Russia suspended the pension article effective August 16, 2024. RBT would not restore it.";
  if(country==="Belarus")return "The 1973 treaty has no general pension exemption. The suspension involving trade-finance interest does not concern pensions.";
  if(country==="Hungary")return "The former U.S.–Hungary income tax treaty ceased to apply for tax years beginning in 2024. No pension relief under that treaty applies here.";
  if(country==="Vietnam")return "The signed U.S.–Vietnam treaty is not in force. Its pension provisions provide no current relief.";
  if(status==="none")return "No comprehensive U.S. income tax treaty applies here. U.S. foreign tax credits do not require a treaty.";
  if(status!=="treaty")return "Treaty relief for this payment remains unverified. The comparison assumes no treaty exemption.";
  if(d.label.includes("1973"))return "The limited 1973 U.S.–USSR treaty has no general pension article. The comparison assumes no pension exemption.";
  const rule=pensionTreatyRule(country,k);
  if(rule)return rule.current;
  if(publicPlan)return (d.governmentNote||"A pension for government service and a statutory social insurance benefit can follow different treaty rules.")+(d.ssArticle?" Social insurance reference: Article "+d.ssArticle+".":"")+" A rule limited to payments to residents of the other country does not cover this local payment.";
  if(!d.article)return "No general pension article is listed for this payment. No exemption is assumed.";
  return (personal?"A personal annuity can fall outside the pension rule. ":"")+"Pension reference for "+country+" (Art. "+d.article+"). Relief requires a provision covering this local payment that also protects U.S. citizens. A cross-border withholding rate does not establish an exemption.";
}
function renderTaxOverlap(j,type,localFilter){
  const kinds=pensionDirectoryKinds(j.country,type,localFilter);
  const status=treatyStatus(j.country),d=treatyDetail(j.country,status);
  const sources=new Map((d.sources||[]).map(item=>[item[1],item]));
  const cards=kinds.map(k=>{
    const p=foreignPensionComparison(j.country,k);
    for(const item of p.sources)sources.set(item[1],item);
    const exempt=p.local.status==="exempt",treaty=status==="treaty"&&!d.label.includes("1973");
    const current=k==="government"&&publicBenefits[j.country]?"The United States cannot tax that statutory benefit under the treaty, even if you remain on CBT.":j.country==="Oman"?"Through 2027, U.S. tax alone can remain. From 2028, any qualifying Omani income tax can reduce U.S. tax within credit limits.":exempt?"With no local income tax on this payment, any U.S. tax is a single tax. There is no local income tax on it to credit.":
      (p.local.status==="taxable"?"Eligible local income tax can reduce U.S. tax on this pension, subject to U.S. credit limits.":"If local law exempts the payment, only U.S. tax can remain. Otherwise, eligible local income tax can reduce U.S. tax within credit limits.");
    const rule=pensionTreatyRule(j.country,k);
    const benefit=rule?rule.effect:j.country==="Oman"?"If you qualify for RBT, it would generally remove U.S. tax on this eligible payment. You must still establish foreign tax residence. Any Omani tax due from 2028 remains.":exempt?"If you qualify for RBT, it would generally remove the only income tax on an eligible payment. You must still establish foreign tax residence under local law.":
      "For an eligible pension, RBT would generally remove any ordinary U.S. tax remaining after "+(treaty?"applicable treaty relief and ":"")+"credits. "+(treaty?"If you already owe no U.S. tax on the payment, RBT adds no income tax savings.":"No treaty is required. If credits already eliminate U.S. tax, there is no further saving.");
    return '<article class="tax-overlap"><h4>'+esc(pensionKinds[k])+'</h4><p>'+esc(p.local.note)+'</p>'+
      '<p><strong>Treaty position</strong> '+esc(localPensionTreaty(j.country,k,status,d))+'</p>'+
      '<div class="jurisdiction-basis-pair"><div class="jurisdiction-basis-cbt"><strong>Remain on CBT</strong><p>'+esc(current)+'</p></div>'+
      '<div class="jurisdiction-basis-rbt"><strong>Elect RBT (proposed)</strong><p>'+esc(benefit)+'</p></div></div></article>';
  });
  return '<div class="jurisdiction-pension-basis double-tax-comparison">'+cards.join("")+pensionSourceDisclosure([...sources.values()])+'</div>';
}
function renderJurisdictionComparison(j,view="pension",type="all",localFilter="all",directory=false){
  if(view==="double")return renderTaxOverlap(j,type,localFilter);
  const isPension=view==="pension";
  const pensionHeaders=[
    ["pension-country","Pension type",""],
    ["pension-local","Local pension tax","Domestic law baseline; actual tax can differ"],
    ["pension-cbt","Remain on CBT",directory?"U.S. tax and treaty treatment":"U.S. tax and double-tax risk"],
    ["pension-rbt","Elect RBT (proposed)","U.S. tax and residual risk"]
  ];
  const socialHeaders=[
    ["social-cbt","Social Security","Remain on CBT"],["social-rbt","Social Security","Elect RBT (proposed)"],
    ["social-pension","U.S. private pension","Elect RBT (proposed)"],["social-agreement","Totalization agreement",""]
  ];
  const suffix="-"+encodeURIComponent(j.country);
    const headings=(isPension?pensionHeaders:socialHeaders).map(([id,label,note])=>'<th id="'+esc(id+suffix)+'" scope="col" role="columnheader">'+esc(label)+(note?'<br><span>'+esc(note)+'</span>':'')+'</th>').join("");
    const caption=j.country+(isPension?": local pension tax, CBT and proposed RBT by pension type":": U.S. Social Security and private pensions under CBT and proposed RBT");
    const shared=isPension?jurisdictionPensionBasis(j,type,localFilter,directory):{};
  shared.directory=directory;
  return (shared.html||"")+
      '<div class="jurisdiction-table-wrap" role="region" tabindex="0" aria-label="'+esc(caption)+'"><table class="jurisdiction-table'+(isPension?' pension-view':' social-view')+'" role="table"><caption class="jurisdiction-sr-only">'+esc(caption)+'</caption><thead role="rowgroup"><tr role="row">'+headings+'</tr></thead><tbody role="rowgroup">'+renderJurisdictionRows([j],view,type,localFilter,suffix,shared)+'</tbody></table></div>';
}
export function renderJurisdictionDisclosures(rows,view="pension",type="all",localFilter="all",expanded=new Set()){
  return rows.map(j=>{
    const treaty=treatyLabel(j);
    const treatyText=treaty[0]==="Listed"?"Income-tax treaty listed":treaty[0]==="Terminated"?"Income-tax treaty terminated":treaty[0];
    return '<details class="trend-card jurisdiction-country" data-country="'+esc(j.country)+'"'+(expanded.has(j.country)?' open':'')+'>'+
      '<summary><span class="jurisdiction-country-title">'+esc(j.country)+'</span><span class="jurisdiction-country-treaty"><span class="jurisdiction-status '+esc(treaty[1])+'">'+esc(treatyText)+'</span></span></summary>'+
      renderJurisdictionComparison(j,view,type,localFilter,true)+'</details>';
  }).join("");
}
export function mountRetireeDirectory(doc){
  const dir=doc.querySelector("#retirees");
  if(!dir)return;
  const country=dir.querySelector("#jurisdictionCountry"), treaty=dir.querySelector("#jurisdictionTreaty"), ss=dir.querySelector("#jurisdictionSS"), cbt=dir.querySelector("#jurisdictionCBT"), body=dir.querySelector("#jurisdictionRows"), count=dir.querySelector("#jurisdictionCount");
  for(const name of countries){const option=doc.createElement("option");option.value=name;option.textContent=name;country.append(option);}
  const prev=dir.querySelector("#jurisdictionPrev"),next=dir.querySelector("#jurisdictionNext"),prevBottom=dir.querySelector("#jurisdictionPrevBottom"),nextBottom=dir.querySelector("#jurisdictionNextBottom");
  let page=0,showAll=false,view="pension"; const local=dir.querySelector("#jurisdictionLocal"), type=dir.querySelector("#jurisdictionPensionType"); const all=dir.querySelector("#jurisdictionShowAll"), collapse=dir.querySelector("#jurisdictionCollapseAll");
  const syncCollapse=()=>{collapse.disabled=!(body.querySelector?.(".jurisdiction-country[open]"));};
  const draw=(reset=false)=>{
    const isPension=view!=="social", size=15;
    dir.querySelector("#doubleTaxGuide").hidden=view!=="double";
    const expanded=new Set(reset?[]:Array.from(body.querySelectorAll?.(".jurisdiction-country[open]")||[],el=>el.dataset.country));
    const rows=matchRetireeJurisdictions({country:country.value,treaty:treaty.value,ss:isPension?"all":ss.value,cbt:isPension?"all":cbt.value,local:isPension?local.value:"all",type:isPension?type.value:"all"});
    dir.querySelector("#pensionFilters").hidden=!isPension;
    dir.querySelector("#ssFilters").hidden=isPension;
    dir.querySelector("#pensionNotes").hidden=view!=="pension";
    dir.querySelector("#ssNotes").hidden=isPension;
    dir.querySelectorAll("[data-retirement-view]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.retirementView===view)));
    const last=Math.max(0,Math.ceil(rows.length/size)-1);
    page=Math.min(page,last);
    if(rows.length===1)expanded.add(rows[0].country);
    body.innerHTML=rows.length?renderJurisdictionDisclosures(showAll?rows:rows.slice(page*size,(page+1)*size),view,type.value,isPension?local.value:"all",expanded):'<p class="jurisdiction-empty">No jurisdictions match. Change the country or clear the filters.</p>';
    syncCollapse();
    count.textContent=rows.length?(rows.length===1?"Showing "+rows[0].country:showAll?'Showing all '+rows.length+' matching jurisdictions':'Showing '+(page*size+1)+'–'+Math.min(rows.length,(page+1)*size)+' of '+rows.length+' jurisdictions'):'0 matching jurisdictions';
    prev.disabled=showAll||page===0;next.disabled=showAll||page>=last;prevBottom.disabled=prev.disabled;nextBottom.disabled=next.disabled;all.disabled=rows.length<=size;all.textContent=showAll?"Show pages":"Show all";all.setAttribute("aria-pressed",String(showAll));
    (doc.querySelector("#jurisdictionTotal")||dir.querySelector("#jurisdictionTotal")).textContent=countries.length+" jurisdictions · "+Object.keys(pensionTypes).length*3+" pension-type comparisons";
  };
  for(const x of [country,treaty,ss,cbt,local,type])x.addEventListener("change",()=>{page=0;showAll=false;draw()});
  const focusCount=()=>{count.focus({preventScroll:true});count.scrollIntoView({block:"start"});};
  body.addEventListener("toggle",e=>{if(e.target.matches?.(".jurisdiction-country"))syncCollapse();},true);
  collapse.addEventListener("click",()=>{for(const details of body.querySelectorAll?.(".jurisdiction-country[open]")||[])details.open=false;syncCollapse();focusCount();});
  const advanceTop=(delta,control)=>{const hadFocus=doc.activeElement===control;page=Math.max(0,page+delta);draw();if(control.disabled&&hadFocus)focusCount();};
  prev.addEventListener("click",()=>advanceTop(-1,prev));
  next.addEventListener("click",()=>advanceTop(1,next));
  const advanceBottom=(delta)=>{page=Math.max(0,page+delta);draw();focusCount();};
  prevBottom.addEventListener("click",()=>advanceBottom(-1));
  nextBottom.addEventListener("click",()=>advanceBottom(1));
  all.addEventListener("click",()=>{showAll=!showAll;page=0;draw()});
  dir.querySelector("#jurisdictionReset").addEventListener("click",()=>{country.value="all";treaty.value="all";ss.value="all";cbt.value="all";local.value="all";type.value="all";page=0;showAll=false;draw(true)});
  dir.querySelectorAll("[data-retirement-view]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.retirementView;page=0;showAll=false;draw()}));
  draw();
}
export const profiles = {
  employee:{country:"Germany",residence:"yes",days:"low",employment:"private",history:"three",niit:"below",income:["foreign-work"],assets:["bank"]},
  retiree:{country:"Malaysia",residence:"yes",days:"low",employment:"none",history:"unknown",ssTax:"none",income:["foreign-pension","social-security"],assets:["bank","home","foreign-pension"]},
  contractor:{country:"Brazil",residence:"yes",days:"low",employment:"self",history:"unknown",income:["foreign-work","investment"],assets:["bank","marketable","illiquid"]},
  investor:{country:"United Kingdom",residence:"yes",days:"low",employment:"none",history:"long",niit:"above",income:["investment","foreign-rent","us-income"],assets:["bank","marketable","illiquid","foreign-rental"]},
};
// One row per topic; both columns use the same profile and the same legal question.
const card=(id,level,title,cbt,rbt,check,cbtCite,draftCite,sources=[])=>({id,level,title,cbt,rbt,check,cbtCite,draftCite,sources});
export function evaluateProfile(p={}) {
  const country=p.country||"", treaty=treatyStatus(country), income=new Set(p.income||[]), assets=new Set(p.assets||[]);
  const out=[];
  const add=(...args)=>out.push(card(...args));
  const blocked=p.residence==="no"||p.days==="high"||p.employment==="federal";
  const unresolved=!blocked&&(p.residence!=="yes"||p.days!=="low"||!p.employment||p.employment==="unknown");
  const residenceMessage=blocked?"Your selections identify a barrier to nonresident treatment.":unresolved?"Confirm the residence and employment conditions before relying on RBT.":"Your selections appear consistent with the basic residence conditions, subject to the other election requirements.";
  const obstacles=[
    p.residence==="no"?"Without foreign tax residence, the introduced bill treats an elector as a U.S. resident.":"",
    p.days==="high"?"At least 120 counted days in the United States and its possessions in the comparison calendar year triggers the proposed substantial-presence test.":"",
    p.employment==="federal"?"Federal government employment on any day of the comparison taxable year triggers termination of the election.":"",
  ].filter(Boolean);
  add("residence",blocked?"risk":unresolved?"check":"relief","U.S. tax status and travel",
    "U.S. citizenship ordinarily keeps worldwide income within the U.S. income-tax system regardless of where you live. Travel to the United States does not trigger a change from CBT; existing exclusions and treaty claims have their own tests.",
    residenceMessage+" "+(obstacles.length?obstacles.join(" "):"An effective nonresident election generally limits federal income tax to U.S.-source or effectively connected income. Foreign tax residence and fewer than 120 counted U.S. days are essential."),
    "Verify foreign tax residence, counted days in the United States and its possessions, and employment for the intended comparison year, as well as the proposed effective date. Ordinary elections apply to the first taxable year beginning at least two calendar months after the election is made. Count any part of a day, subject to qualifying transit and crew exceptions. The ordinary medical-condition, exempt-individual and commuter exclusions do not apply. Other rules can still preserve U.S.-person treatment.",
    "I.R.C. §§ 1, 61, 911.","H.R. 11496 § 2(a), proposed I.R.C. § 900(a)(1)–(4), (c)(4).",[links.current,links.nonresident]);
  const tName=country==="other-no-treaty"?"Your country":country&&country!=="unknown"?country:"Your jurisdiction";
  const td=treatyDetail(country,treaty);
  const commonTreatyCheck=td.note+" Confirm treaty residence, the income-specific article, protocols and effective dates. Income-tax treaties and Social Security agreements are separate.";
  add("treaty",treaty==="treaty"?"relief":"check","Income-tax treaty",
    treaty==="treaty"?tName+" has a treaty listed by the IRS. Treaty benefits for U.S. citizens are often restricted by the saving clause; exceptions and foreign tax credits depend on the income and treaty.":
    treaty==="none"?tName+(country==="Vietnam"?" signed an income-tax treaty in 2015 that is not in force.":country==="Hungary"?" has a terminated U.S. income-tax treaty.":" has no comprehensive U.S. income-tax treaty listed in the referenced IRS directory.")+" Domestic U.S. and local tax rules apply; statutory exclusions and credits may still reduce double taxation.":
    treaty==="partial"?tName+" has a partially suspended treaty; verify which articles remain in force. U.S. worldwide income taxation otherwise continues.":
    "Worldwide income is generally taxable, with treaty relief if applicable and statutory exclusions or credits if eligible. Select a country or verify the treaty's status.",
    treaty==="treaty"?"The introduced bill waives treaty saving clauses insofar as they prevent an elector from benefiting from provisions eliminating double taxation. Available relief still varies by article and income class.":
    treaty==="none"?"Lack of a treaty does not itself bar RBT. Electing RBT and qualifying as a nonresident can remove foreign-source income from the U.S. tax base, but unavailable treaty reductions or exemptions do not arise through election.":
    treaty==="partial"?"The proposed waiver cannot restore suspended provisions. Verify which articles remain operative before relying on any treaty benefit.":
    "Treaty coverage is unverified. Electing RBT alone would give you no new treaty rights.",
    commonTreatyCheck,"I.R.C. §§ 901, 911, 894.","H.R. 11496 § 2(a), proposed I.R.C. § 900(a)(6).",[links.treaty,links.treatyResearch,links.pub54,...td.sources]);
  if(income.has("foreign-work")) add("foreign-work","relief","Salary or business earnings abroad",
    "Foreign earnings are within the U.S. worldwide tax base. Eligible taxpayers can use the foreign earned income exclusion, foreign housing relief, and/or limited foreign tax credits. Filing can remain necessary even when no federal income tax is due.",
    "Foreign-source earnings generally fall outside federal income taxation after an effective nonresident election, except income subject to special rules or effectively connected with a U.S. trade or business. Foreign income tax still applies under local law.",
    "Compare actual residual U.S. tax after existing relief, work location and income source. U.S. payroll and self-employment taxes are a separate question.",
    "I.R.C. §§ 61, 901, 911.","H.R. 11496 § 2(a), proposed I.R.C. § 900(a)(1), (4); I.R.C. §§ 871–872.",[links.current,links.pub54,links.sourcing,links.nonresident]);
  if(p.employment==="self"||income.has("foreign-work")) {
    const agreement=country&&country!=="unknown"&&country!=="other-no-treaty"?(totalization.includes(country)?tName+" has a Social Security totalization agreement. ":"The referenced SSA list does not show an agreement with "+tName+". "):"Check the SSA agreement list. ";
    add("social-insurance","check","Payroll and self-employment taxes",
      (p.employment==="self"?"U.S. citizens who are self-employed abroad generally remain subject to U.S. self-employment tax on qualifying earnings even if the foreign earned income exclusion eliminates income tax. ":"Payroll tax depends on employer, location and employment rules. ")+agreement+"An applicable agreement can assign coverage to one country.",
      "Proposed § 900(a)(1) applies to Subtitle A, including Chapter 2. I.R.C. § 1402(b) generally excludes nonresident alien individuals from self-employment income, except as provided under a Social Security agreement. A qualifying RBT classification therefore can remove SECA even without an express repeal. Confirm retained-status rules and coverage; Chapter 21 FICA in Subtitle C is separate. The bill does not guarantee relief from all contributions.",
      "Verify employer or self-employment arrangements, coverage, certificates of coverage, and foreign social insurance obligations.",
      "I.R.C. §§ 1401–1402, 3101, 3111, 3121; Social Security Act § 233.","H.R. 11496 § 2(a), proposed I.R.C. § 900(a)(1), Subtitle A; clarify Chapter 2 and Chapter 21 interaction.",[links.se,links.ssa]);
  }
  if(income.has("us-income")||assets.has("us-property")) add("us-income","check","U.S.-source income and property",
    "U.S.-source income remains part of worldwide taxable income, with normal individual tax rules, deductions and any applicable treaty relief. Rental and investment gains generally require reporting.",
    "U.S.-source or effectively connected income can remain taxable under nonresident rules. Some passive payments face gross-income withholding unless reduced by treaty or statute. U.S. real estate is exempt from the proposed deemed sale, not automatically from later taxes.",
    "Identify dividends, interest, business income, rent and real-estate gains separately; check withholding and filing requirements.",
    "I.R.C. §§ 1, 61, 1001.","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(a)(1), 900A(d)(1)(E); I.R.C. §§ 871–872, 897.",[links.current,links.nonresident,links.realty,links.withholding]);
  if(income.has("social-security")) {
    const ssText=socialSecurityExempt.includes(country)?tName+" is among the jurisdictions IRS Publication 915 identifies for treaty exemption of nonresident recipients' U.S. Social Security. If treaty conditions and the proposed waiver apply, U.S. tax on benefits could be eliminated.":
    country==="Switzerland"?"IRS Publication 915 identifies a 15% rate on total U.S. Social Security benefits for nonresident recipients who qualify as Swiss residents under the treaty. Confirm its application to an elector.":
    country==="India"?"The India treaty exemption identified by IRS Publication 915 is limited to specified residence, nationality and government-service circumstances. A general exemption cannot be assumed.":
    treaty==="none"?"Without an applicable treaty provision, the ordinary nonresident framework imposes an effective 25.5% federal tax on U.S. Social Security benefits (30% on 85% of benefits), if that framework applies to the elector.":
    treaty==="partial"?"Do not assume a suspended treaty provision protects benefits. The ordinary nonresident framework imposes an effective 25.5% tax absent applicable relief.":
    "Ordinary nonresident taxation is 25.5% of U.S. Social Security benefits unless an operative treaty grants a reduction or exemption. Verify the particular treaty.";
    add("social-security",socialSecurityExempt.includes(country)?"check":"risk","U.S. Social Security benefits",
      (p.ssTax==="none"?"You indicated that none of your benefits were taxable under your current CBT calculation. ":p.ssTax==="some"?"You indicated that a portion of your benefits was taxable under your current CBT calculation. ":"")+
      (country==="Ireland"?"IRS Publication 915 (2026) lists a current exemption for U.S. citizens resident in Ireland, but the treaty technical explanation describes the saving clause as potentially preserving U.S. tax. Reconcile the applicable treaty and IRS guidance before treating CBT benefits as exempt.":
      citizenSocialSecurityExempt.includes(country)?"IRS Publication 915 (2026) lists "+tName+" as a jurisdiction where resident U.S. citizens already receive a U.S. tax exemption for Social Security benefits. Verify current treaty eligibility; RBT is not necessary to obtain existing treaty relief.":
      country==="Italy"?"IRS Publication 915 lists an existing exemption for U.S. citizens resident in Italy only if they also hold Italian citizenship. Otherwise, ordinary citizenship-based taxation and applicable treaty provisions must be examined.":
      "Under current citizenship-based taxation, benefits can be entirely tax-free for an individual with sufficiently low combined income. Up to 85% of benefits may enter taxable income depending on combined income and filing status; ordinary income-tax rates apply to the taxable portion."),
      ssText+" The introduced bill supplies no express universal exemption for electors.",
      "Compare actual CBT benefit tax (not the taxable percentage) with proposed nonresident withholding and residence-country tax. A retiree currently paying no U.S. benefit tax could face new withholding, particularly in a non-treaty country.",
      "I.R.C. § 86.","H.R. 11496 § 2(a), proposed I.R.C. § 900(a)(1), (6); I.R.C. §§ 871(a)(3), 1441.",[links.ss,links.ssaWithholding,links.withholding,...(country==="Ireland"?[links.irelandTE]:[])]);
  }
  if(income.has("foreign-pension")||assets.has("foreign-pension")) {
    for(const [i,k] of selectedKinds(p.pensionType).entries()){
      const comp=foreignPensionComparison(country,k), local=p.pensionOrigin==="local"||p.pensionOrigin==null;
      add(i===0?"foreign-pension":"foreign-pension-"+k,"check",pensionKinds[k]+" foreign pension — double taxation",
        (local?comp.cbt+" If the pension is from "+tName+": "+comp.local.note:"U.S. worldwide taxation can apply. The pension is paid from another jurisdiction or its source is unverified; do not apply the residence-country domestic-plan tax rule. Verify residence and source tax with eligible foreign tax credits."),
        (local?comp.rbt:"If you elect RBT and qualify as a nonresident, ordinary U.S. tax generally excludes eligible wholly foreign-source, non-ECI income, but the residence and source jurisdictions may still tax the pension. "+comp.residual)+" A treaty is not required for qualified-plan status; all statutory tests still apply.",
        "Identify pension source (not merely payer or residence), plan terms, public/social-insurance status, local tax, trust structure and U.S. basis. Compare actual liability after eligible credits, not gross withholding. A pension from a third country requires separate source/residence analysis.",
        "I.R.C. §§ 61(a)(11), 72, 402(b), 901, 904, 6048 (as applicable).","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(a)(1), (6)–(8), 900A(d)(1)(A), (d)(2), (e)(4), 900C(1); I.R.C. § 872.",[links.pension,links.ftc,links.nraCode,links.treatyResearch,...td.sources,...comp.sources]);
    }
  }
  if(income.has("us-pension")||assets.has("us-pension")) add("us-pension","check","U.S. pension, IRA or 401(k)",
    "Current U.S. income-tax rules govern distributions: traditional plan payments are generally taxable to the extent not previously taxed, whereas qualifying Roth distributions can be tax-free. Treaty provisions and saving-clause exceptions may affect cross-border taxation.",
    "Specified U.S. retirement arrangements are excluded from the deemed sale. U.S.-source distributions can still face tax and withholding under nonresident rules, subject to a treaty and other exceptions. The introduced bill directs regulations addressing distributions otherwise tax-free to a U.S. person. "+pensionRateText(td)+". "+td.note,
    "Separate traditional, Roth, government and other retirement payments; verify basis, treaty article and withholding.",
    "I.R.C. §§ 72, 401, 402, 408, 408A.","H.R. 11496 § 2(a), proposed I.R.C. §§ 900A(d)(1)(B), 900C(1).",[links.pension,links.withholding,links.treatyResearch,...td.sources]);
  if(income.has("investment")||income.has("foreign-rent")||assets.has("marketable")||assets.has("foreign-rental")) {
    const niitText=p.niit==="above"?"Your selected income exceeds the applicable NIIT threshold; the 3.8% tax can apply to net investment income.":p.niit==="below"?"Your selected income is at or below the threshold; ordinarily no individual NIIT is due at that income level.":"The 3.8% net investment income tax (NIIT) can apply if modified adjusted gross income exceeds the statutory threshold.";
    add("investment",p.niit==="above"?"relief":"check","Investment income and NIIT",
      "Worldwide interest, dividends, gains and rents generally enter U.S. taxable income. "+niitText+" IRS guidance generally does not allow foreign tax credits against NIIT; the proposal leaves the NIIT credit question unresolved for citizens remaining on CBT.",
      "Foreign-source investment income generally falls outside the nonresident income-tax base; U.S.-source income and special asset rules can remain taxable. I.R.C. § 1411(e)(1) excludes ordinary nonresident aliens; the introduced bill's classification points toward NIIT relief for qualifying electors, subject to exceptions and implementation. The proposed deemed sale may separately recognize gains.",
      "Compare actual regular tax, NIIT, foreign tax credits, asset sourcing and transition gains. Do not infer relief from all investment tax or from local taxation.",
      "I.R.C. §§ 61, 901, 1411.","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(a)(1), (4), (7), 900A; I.R.C. § 1411(e)(1).",[links.niit,links.niitCode,links.niitCredit,links.nonresident,links.exclusions]);
  }
  if(income.has("foreign-rent")||assets.has("foreign-rental")) add("foreign-rental","check","Overseas rental property",
    "Foreign rental profits and gains generally fall within U.S. worldwide taxation. Expenses, depreciation, basis adjustments and limited foreign tax credits can affect the U.S. liability.",
    "Foreign-source rent generally follows the nonresident framework, but foreign real estate outside the main-home exception may remain subject to U.S.-person treatment as nonmarketable property, with annual reporting or an item-specific deemed-sale election. No automatic exemption for all rental assets.",
    "Confirm property use and source, basis, local tax, nonmarketable classification and continuing reporting.",
    "I.R.C. §§ 61(a)(5), 167–168, 901, 1001.","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(e), 900A(d)(1)(F)–(G), (d)(5).",[links.current,links.sourcing,links.nonresident]);
  if(assets.has("home")) add("home","check","Overseas main home",
    "The U.S. generally taxes a realized gain on a home sale, including an overseas home. Existing principal-residence gain exclusions may apply if statutory conditions are satisfied. Remaining on CBT alone does not trigger a deemed sale of your home.",
    "The introduced bill excludes a foreign principal residence from the deemed sale if owned and used as the main home for at least three of the preceding five years, measured at the valuation date. A recently acquired or second home does not automatically qualify for that exception. Other property rules may apply.",
    "Check purchase, ownership and occupancy dates, basis and the separate current-law home-sale exclusion.",
    "I.R.C. §§ 1001, 121.","H.R. 11496 § 2(a), proposed I.R.C. § 900A(d)(1)(F)–(G).",[links.home]);
  if(assets.has("marketable")) add("marketable","check","Marketable stocks, funds and other investments",
    "Ordinary U.S. tax can arise on dividends, realized gains and other income; foreign funds can be subject to special passive foreign investment company (PFIC) rules and Form 8621. Simply remaining on CBT does not itself trigger the proposed transition deemed sale.",
    "Readily tradable investments generally enter the proposed deemed-sale calculation unless an exception or transitional relief applies. The introduced bill generally recognizes net gains at fair market value with a $1 million gain exclusion (indexed after 2027); investment income after election requires separate sourcing analysis.",
    "Check investment type, tax basis, accrued gain, valuation date and transition exemption. The $1 million amount concerns gain, not total asset value.",
    "I.R.C. §§ 61, 1001, 1291–1298.","H.R. 11496 § 2(a), proposed I.R.C. § 900A(a)–(d), (f).",[links.pfic]);
  if(assets.has("illiquid")) add("illiquid","risk","Private business and illiquid assets",
    "Worldwide business income, gains and interests remain subject to ordinary U.S. rules; foreign entity and trust reporting can apply according to ownership and classification. Remaining on CBT alone does not invoke the introduced bill's new election-time inventory or deemed sale.",
    "Nonmarketable property outside other exclusions generally escapes immediate deemed sale but retains U.S.-person treatment, with an election-time property list and annual disposition reporting. Item-specific deemed-sale elections exist; the transition interaction and statutory cross-reference need clarification.",
    "Identify business interests, nonmarketable assets and personal property. Review continuing tax, reporting and valuation obligations.",
    "I.R.C. §§ 61, 1001, 6038, 6046 (as applicable).","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(e), 900A(d)(1)(G), (d)(5), (f).",[links.current]);
  if(assets.has("trust")||assets.has("foreign-pension")) add("trust","risk","Trust-held assets and pensions",
    "U.S. citizens may owe tax on trust income or distributions and have foreign trust reporting requirements, including Forms 3520 and 3520-A where applicable. A foreign pension may constitute a foreign trust; exceptions and classification matter.",
    "The introduced bill preserves U.S.-person treatment for trustors and beneficiaries, except specified retirement arrangements. A foreign pension held in trust can escape the deemed sale yet retain separate U.S. tax or reporting exposure.",
    "Identify legal ownership, grantor or beneficiary status, plan structure and express exceptions. Do not assume that all reporting ends.",
    "I.R.C. §§ 671–679, 6048.","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(a)(7)–(8), 900A(d)(1)(A), (d)(2).",[links.current,links.pension]);
  if(assets.has("bank")||assets.has("marketable")||country&&country!=="unknown") add("banking","relief","Foreign accounts and FATCA",
    "Foreign accounts remain subject to U.S. reporting when thresholds and conditions are met (FBAR and Form 8938). Financial institutions generally retain FATCA reporting for specified U.S. persons. If enacted, H.R. 11496 § 5's anti-discrimination requirement extends to qualifying resident U.S. citizens regardless of election, but reporting classifications remain different.",
    "Personal filings (§ 900(a)(5)): While your RBT election is in effect, the proposal lifts FBAR (31 U.S.C. § 5314) and Form 8938 (§ 6038D) duties independently of bank certification. Institutional FATCA (§ 1474(f)): Treasury’s database must show an active certificate on the opening date for the opening year or on the preceding December 31 for a later year. A midyear certificate alone cannot change an existing account’s classification for that year. Relief stops to the extent the institution actually knows the holder no longer has the required listing.",
    "Check the bank’s § 1471(b)(1) agreement and applicable intergovernmental agreement. Bill § 5 bars covered institutions from discriminatory opening or maintenance policies toward U.S. citizens resident in the account country, regardless of election. During year one, an agreement can omit the clause only if the institution complies throughout. Coverage does not guarantee approval.",
    "I.R.C. §§ 6038D, 1471–1474; 31 U.S.C. § 5314.","H.R. 11496 §§ 2(a), 4–5, proposed I.R.C. §§ 900(a)(5), 900B, 1471(b)(1)(G), 1474(f).",[links.fbar,["Official House text", "https://www.govinfo.gov/content/pkg/BILLS-119hr11496ih/html/BILLS-119hr11496ih.htm"]]);
  const potentialTransition=p.history==="long"||p.history==="three";
  add("transition",p.transitionTax==="positive"?"risk":p.transitionTax==="zero"?"relief":p.history==="neither"?"risk":"check","Transition tax and grandfathering",
    "Continuing CBT does not itself trigger the proposed deemed-sale tax or require valuations merely to remain a U.S. taxpayer. Income and gains remain taxable under ordinary or applicable special rules as they arise. No access to the introduced bill's election-specific grandfathered relief.",
    potentialTransition?"Your selected history resembles a transitional-relief route. If all conditions are met, § 900A and the ordinary five-year certification would not apply. The longstanding-nonresidence route has no express net-income-tax or net-worth ceiling, and transitional relief applies once. "+(p.transitionTax==="unknown"||!p.transitionTax?"Departure-tax exposure remains unresolved; selecting a possible relief route does not establish eligibility.":"Confirm the selected tax estimate against the statutory conditions.") :
    p.history==="neither"?"Absent transitional relief, the deemed sale generally recognizes gains using fair market value on the last day of the taxable year ending before the election is made, subject to exceptions and a $1 million gain exclusion (indexed after 2027), not a net-worth threshold.":
    "Two routes could waive § 900A: (A) non-U.S. residence in at least three of five prior tax years, average annual net income tax no more than $80,000 over three years, and certified three-year compliance; or (B) non-U.S. residence since the later of age 18 or March 18, 2010 through the effective date. Both require foreign tax residence and customary residence at introduction.",
    potentialTransition?"Verify residence as of introduction, historical U.S. residency, annual net income tax (not salary), and compliance where required.":"Confirm available transition route and exceptions; review accrued gains, valuations and possible U.S./foreign tax timing mismatches.",
    "I.R.C. §§ 61, 1001 (ordinary rules; no § 900A currently).","H.R. 11496 § 2(a), proposed I.R.C. §§ 900(c)(2)(A)(i), 900A(a)–(f).");
  add("election","check","Filing, certification and change of status",
    "No RBT election, certificate fee, election-specific notifications or early-termination recapture. Worldwide-income returns and applicable foreign-asset reports continue. H.R. 11496 § 3 would authorize a voluntary compliance program for certain nonresident citizens who previously failed to comply, independent of election.",
    "Ordinary election requires five preceding tax years of certified compliance, specified financial-institution notifications, and a $250 tax on each certificate issuance, indexed after 2027 (specified children excepted). Automatic termination takes effect at the close of the year before the first disqualifying year. If the election ends before year four begins, the first year outside RBT generally recaptures the sum of positive annual Chapter 1 tax savings. The § 900A(f)(1)(A)–(B) transition exception and Treasury’s reasonable-cause determination can prevent recapture.",
    "Calendar-year example (§ 900(c)(4), (d)): Your election first applies to tax year 2028, and you reach 120 counted U.S. days in 2031. The election ends December 31, 2030. Even a fourth-year return can therefore add 2028–2030 savings to 2031 tax ($1,000 each year adds $3,000). For automatic termination, notify Treasury within 60 days after the first year outside RBT ends (here, 2031). Day 60 falls on Sunday, February 29, 2032, so § 7503 ordinarily permits notice Monday, March 1.",
    "I.R.C. §§ 6012, 6038D; 31 U.S.C. § 5314.","H.R. 11496 §§ 2(a), 3, proposed I.R.C. §§ 900(c)–(d), 900A(f), 900B(d).",[links.current,links.filing,["I.R.C. § 7503","https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleF-chap77-sec7503.htm"]]);
  add("household","check","Household, dependents and filing status",
    "Normal citizen filing-status, deduction and dependent rules apply, subject to existing statutory conditions.",
    "Proposed § 152(b)(4) excludes electing individuals, including specified children, from dependent or qualifying-child status during the election period. Nonresident rules can affect standard deductions, filing jointly and eligibility for credits; do not assume all household members share the same election. The bill leaves a specified child’s continued deemed election unclear: the initial eligibility test disregards proposed § 152(b)(4), but the termination test does not repeat that instruction (§§ 900(b)(2)(A)(i), (c)(4)(A)(i)(V)(aa)).",
    "Identify who elects, whether a child is automatically a specified child, whether any elector is claimed as a dependent, and whether household credits or deductions change. Estimate the whole household's tax in both scenarios.",
    "I.R.C. §§ 63(c)(6)(B), 152, 6013(a), (g)–(h).","H.R. 11496 § 2(c); proposed I.R.C. §§ 900(b)(2), (c)(4)(A)(i)(V)(aa).",[["I.R.C. § 152","https://uscode.house.gov/us/usc/t26/s152/"],["I.R.C. § 63","https://uscode.house.gov/us/usc/t26/s63/"],["I.R.C. § 6013","https://uscode.house.gov/us/usc/t26/s6013/"],["Official bill","https://www.govinfo.gov/content/pkg/BILLS-119hr11496ih/xhtml/BILLS-119hr11496ih.html"]]);
  return {blocked,unresolved,cards:out};
}
const labels={risk:"Potential RBT exposure",check:"Different treatment",relief:"Potential RBT relief"};
function externalSourceLink(label,raw,className=""){
  try{
    const u=new URL(raw);
    if(u.protocol==="https:"&&!u.username&&!u.password&&u.hostname)
      return '<a'+(className?' class="'+esc(className)+'"':'')+' href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
  }catch{}
  return esc(label)+' (source URL unavailable)';
}
function esc(x){return String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
export function renderComparison(result){
  const sourceLinks=sources=>sources.map(s=>'<li>'+externalSourceLink(s[0],s[1])+'</li>').join('');
  const column=(kind,label,body)=>'<div class="impact-column impact-'+kind+'"><h5>'+label+'</h5><p>'+esc(body)+'</p></div>';
  return result.cards.map(c=>'<article class="impact-result '+esc(c.level)+'" data-impact-topic="'+esc(c.id)+'"><div class="impact-row-heading"><h4>'+esc(c.title)+'</h4><span class="impact-tag">'+(result.blocked?"Hypothetical RBT comparison":labels[c.level])+'</span></div><div class="impact-comparison">'+column("cbt","Remain on CBT",c.cbt)+column("rbt",result.blocked?"Elect RBT (hypothetical)":"Elect RBT (proposed)",c.rbt)+'</div><p class="impact-check"><strong>What to consider</strong> — '+esc(c.check)+'</p><details class="impact-references"><summary>Legal references and sources</summary><div class="impact-reference-grid"><div><strong>CBT</strong><p>'+esc(c.cbtCite)+'</p></div><div><strong>Proposed RBT</strong><p>'+esc(c.draftCite)+'</p></div></div>'+(c.sources.length?'<ul class="impact-cite">'+sourceLinks(c.sources)+'</ul>':'')+'</details></article>').join("");
}
const topicGroups=[
  {id:"eligibility",title:"Residence and treaty",match:c=>["residence","treaty"].includes(c.id)},
  {id:"income",title:"Income and retirement",match:c=>["foreign-work","social-insurance","us-income","social-security","us-pension","investment"].includes(c.id)||c.id.startsWith("foreign-pension")},
  {id:"property",title:"Assets and accounts",match:c=>["foreign-rental","home","marketable","illiquid","trust","banking"].includes(c.id)},
  {id:"election",title:"Transition and filing",match:c=>["transition","election","household"].includes(c.id)}
];
export function groupComparisonTopics(result){
  const groups=topicGroups.map(g=>({id:g.id,title:g.title,cards:result.cards.filter(g.match)})).filter(g=>g.cards.length);
  const assigned=new Set(groups.flatMap(g=>g.cards));
  const other=result.cards.filter(c=>!assigned.has(c));
  if(other.length)groups.push({id:"other",title:"Other considerations",cards:other});
  return groups;
}
// The overview describes trade-offs, not a recommendation or a tax calculation.
// Its conditions mirror the detailed cards and the selected answers.
export function summarizeProfile(p={}, result=evaluateProfile(p)){
  const ids=new Set(result.cards.map(c=>c.id)), income=new Set(p.income||[]), assets=new Set(p.assets||[]);
  const has=id=>ids.has(id), pension=has("foreign-pension"), treaty=treatyStatus(p.country);
  const transition=p.history==="three"||p.history==="long", country=p.country;
  const knownCountry=countries.includes(country);
  const jurisdiction=knownCountry?country:"your residence country";
  const personal=has("foreign-work")||pension||has("investment")||has("foreign-rental");
  const ss=has("social-security"), us=has("us-income")||has("us-pension");
  const ssRule=getRetireeJurisdiction(country).rbt;
  const ssRisk=ssRule==="exempt"?"Treaty exemption may apply; confirm eligibility and any local tax.":ssRule==="reduced"?"A 15% nonresident treaty rate may apply to total benefits; compare actual CBT tax.":ssRule==="conditional"?"Treaty exemption is limited to qualifying nationality/service cases; otherwise the ordinary nonresident rate can apply.":"Ordinary nonresident U.S. tax is 25.5% of total benefits absent qualifying treaty relief.";
  const ssLoss=ss&&p.ssTax==="none"&&ssRule!=="exempt";
  const note=result.blocked?"RBT is hypothetical for your selections; a residence, travel or employment barrier prevents relying on the proposed benefits.":result.unresolved?"Residence or employment answers are incomplete. The proposed benefits assume you resolve these conditions.":"The basic residence conditions appear consistent with an election; eligibility still requires verification.";
  const missing=[];
  if(!country||country==="unknown")missing.push("country of tax residence");
  if(!income.size)missing.push("income sources (none selected)");
  if(!assets.size)missing.push("assets (none selected)");
  if(!p.history||p.history==="unknown")missing.push("transitional-relief status");
  if(has("investment")&&(!p.niit||p.niit==="unknown"))missing.push("NIIT threshold");
  if(ss&&(!p.ssTax||p.ssTax==="unknown"))missing.push("current Social Security tax");
  if(pension&&(!p.pensionType||p.pensionType==="all"))missing.push("foreign pension type");
  const cbtAdvantages=[
    "No election-specific deemed sale, certification fee or recapture solely from remaining on CBT.",
    "Existing individual deductions, treaty exceptions and eligible foreign tax credits remain available.",
    ...(has("foreign-work")?["Eligible foreign earnings may already receive earned-income and housing relief."]:[]),
    ...(ss?(p.ssTax==="none"?["You reported no taxable U.S. Social Security benefits under CBT."]:["Income-based taxation of Social Security can be more favorable than nonresident withholding."]):[])
  ];
  const rbtAdvantages=[
    personal?"Ordinary U.S. income tax on qualifying foreign-source earnings, pensions or investments generally falls away after an effective election.":"Ordinary qualifying foreign-source income generally falls outside U.S. income tax; select your income sources to assess the relevance.",
    treaty==="treaty"?"The proposed saving-clause waiver (§ 900(a)(6)) prevents the United States from using a treaty provision to block an elector’s relief under a provision eliminating double taxation. The payment must still qualify under the treaty.":treaty==="none"?"Foreign-source relief does not require a tax treaty.":"Applicable treaty relief may improve; treaty status and eligibility need confirmation.",
    "Specified foreign-asset reporting relief; certificate-based FATCA relief where requirements are met.",
    ...(has("investment")&&p.niit!=="below"?["Potential relief from the 3.8% NIIT under nonresident rules, subject to exceptions."]:[])
  ];
  const cbtDisadvantages=[
    "Worldwide income remains within the U.S. tax system, even when you live permanently abroad.",
    "U.S. returns and applicable foreign-account, asset and trust reporting continue, even if income tax is zero.",
    ...(pension?["Locally exempt foreign pensions can still attract U.S. tax."]:[]),
    ...(has("investment")&&p.niit!=="below"?["NIIT can remain even when eligible credits eliminate regular U.S. income tax."]:[])
  ];
  const rbtDisadvantages=[
    "Election, certificate fee and financial-institution notification requirements; ordinary five-year compliance certification unless transitional relief applies.",
    "Local taxes continue. U.S.-source or effectively connected income can still be taxable, with different withholding and deductions.",
    ...(has("social-insurance")?["Potential Chapter 2 self-employment tax relief under § 1402(b); employment taxes under Chapter 21 and foreign contributions require separate analysis."]:[]),
    ...(ss?["U.S. Social Security enters a different nonresident tax framework."]:[])
  ];
  const cbtRisks=[
    treaty==="none"?"No comprehensive treaty listed: statutory relief remains possible, but treaty reductions are unavailable absent a specific applicable provision.":treaty==="treaty"?"Treaty saving clauses can limit relief; credits depend on the tax, source, income category and timing.":"Verify the treaty status. Foreign tax credits have eligibility requirements and limits.",
    ...(has("investment")&&p.niit!=="below"?["IRS generally denies ordinary foreign tax credits against NIIT; treaty-specific claims require separate analysis."]:[]),
    ...(has("banking")?["FATCA reporting and related account-access difficulties can persist."]:[])
  ];
  const rbtRisks=[
    transition?"Your history suggests possible transitional relief from the deemed-sale tax and ordinary five-year certification; verify every statutory condition.":"A deemed sale may tax accrued gains before an actual sale if transitional relief or an asset exception does not apply. The $1 million gain exclusion is not an asset-value threshold.",
    ...(ss?[ssLoss?"You reported no taxable benefits under CBT. RBT could introduce U.S. Social Security tax. "+ssRisk:ssRisk]:[]),
    ...(has("illiquid")||has("foreign-rental")||has("trust")||pension?["Trusts, nonmarketable assets and nonqualified pensions can retain U.S. tax or reporting exposure; pension qualification is not automatic."]:[]),
    "Loss of qualifying residence or early termination can change tax status or trigger recapture; rules and implementing guidance are not final."
  ];
  if(us)rbtRisks.splice(rbtRisks.length-1,0,"U.S. pension, income or property may still face U.S. tax alongside foreign residence-country tax.");
  const doubleTax=[];
  const add=(title,cbt,rbt)=>doubleTax.push({title,cbt,rbt});
  const credit="Eligible foreign tax credits can reduce or eliminate overlap, subject to limits.";
  if(has("foreign-work"))add("Salary or business earnings abroad",
    "Both countries can tax foreign earnings. Eligible exclusions and credits can already remove some or all U.S. income tax.",
    "Ordinary U.S. income tax generally falls away on wholly foreign-source, non-effectively connected earnings. Source and local tax still matter.");
  if(pension)for(const kind of selectedKinds(p.pensionType)){
    const c=foreignPensionComparison(country,kind), local=p.pensionOrigin==="local"||p.pensionOrigin==null;
    add(pensionKinds[kind]+" foreign pension",
      local?(knownCountry?"If earned and paid in "+jurisdiction+": "+c.local.note+" ":"")+c.cbtRisk:"Pension source is different or unresolved. Residence and source countries can tax the payout in addition to U.S. worldwide taxation; determine credits and local treatment separately.",
      pensionRBTBasis+" "+(local?c.rbtRisk:"If another country also taxes the pension, RBT would not settle which foreign country can tax it.")+" Special U.S. rules can still apply to nonqualified plans and trusts.");
  }
  if(has("investment"))add("Investment income and gains (including NIIT)",
    "Regular U.S. tax and local tax can overlap. "+credit+" "+(p.niit==="below"?"You selected income at or below the NIIT threshold; ordinarily no individual NIIT at that level.":"If NIIT applies, ordinary foreign tax credits generally cannot offset the additional 3.8% tax."),
    "Ordinary foreign-source investment income generally leaves the U.S. tax base; ordinary nonresidents are excluded from NIIT. U.S.-source income, retained U.S.-person treatment and transition gains need separate review.");
  if(has("foreign-rental"))add("Overseas rental property",
    "U.S. and local taxes on rent or gains can overlap. "+credit,
    "Foreign-source income may escape ordinary U.S. tax, but retained nonmarketable-property treatment can preserve exposure. Compare asset classification and local tax.");
  if(ss)add("U.S. Social Security",
    (p.ssTax==="none"?"You reported no taxable benefits under CBT. ":p.ssTax==="some"?"You reported some taxable benefits under CBT. ":"CBT uses income-based benefit taxation and existing treaty exemptions. ")+"Whether "+jurisdiction+" also taxes benefits requires a local-law check.",
    ssRisk+" "+(ssLoss?"Compared with your reported zero taxable benefits under CBT, new U.S. tax is possible. ":"")+"If local tax also applies, examine treaty and local credit relief; double taxation can remain.");
  if(has("us-pension"))add("U.S. pensions, IRAs and 401(k)s",
    "Traditional distributions can be taxable in the United States and in the residence country. Roth, basis and treaty exceptions require review.",
    "U.S.-source distributions can remain taxable or subject to withholding; local tax can overlap. Confirm treaty allocation and credit relief.");
  if(has("us-income"))add("U.S.-source income and property",
    "U.S. tax and residence-country tax can overlap; treaty and credit rules determine the residual tax.",
    "Nonresident tax or withholding can still apply. Residence-country taxation and available credits determine whether amounts are taxed twice.");
  if(has("trust"))add("Trust-held assets and pensions",
    "Trust income, distributions or contributions can be taxed at different times in the two countries.",
    "Retained U.S.-person treatment for certain trustors or beneficiaries can preserve overlap despite election. Verify the trust exceptions.");
  if(!transition||has("marketable")||has("illiquid")||has("home")||has("foreign-rental")||pension) add("Election-time gains and pension obligations",
    "No tax on a deemed sale simply from remaining on CBT; regular tax can still arise on a later disposition.",
    (transition?"If your transitional exemption qualifies, the § 900A deemed-sale regime would not apply. Otherwise, ":"")+"U.S. tax can arise before a country recognizes a sale or pension payout, creating timing mismatches and credit limitations. Verify exceptions, basis and local recognition.");
  if(has("social-insurance"))add("Social insurance (separate from income tax)",
    "Two social insurance systems can impose contributions; a qualifying totalization agreement can coordinate coverage.",
    "Proposed Subtitle A nonresident treatment can exclude self-employment income under § 1402(b). Chapter 21 employment taxes and foreign contributions remain separate. Verify the agreement, coverage and retained-status rules.");
  return {note,missing,rows:[
    {title:"Advantages",cbt:cbtAdvantages,rbt:rbtAdvantages},
    {title:"Disadvantages",cbt:cbtDisadvantages,rbt:rbtDisadvantages},
    {title:"Tax risks",cbt:cbtRisks,rbt:rbtRisks}
  ],doubleTax,hasIncome:income.size>0};
}
function renderAssessmentTopic(r,blocked,body){
  return '<details class="trend-card assessment-summary-row assessment-inner-disclosure"><summary><span>'+esc(r.title)+'</span></summary><div class="assessment-summary-pair"><div class="assessment-summary-cell cbt"><span class="mobile-regime">Remain on CBT</span>'+body(r.cbt)+'</div><div class="assessment-summary-cell rbt"><span class="mobile-regime">Elect RBT ('+(blocked?"hypothetical":"proposed")+')</span>'+body(r.rbt)+'</div></div></details>';
}
export function renderOverview(summary,blocked=false){
  const list=items=>'<ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
  return '<div class="assessment-summary-grid">'+summary.rows.map(r=>renderAssessmentTopic(r,blocked,list)).join("")+'</div>'+
    (summary.missing.length?'<p class="assessment-incomplete"><strong>Missing details</strong> — '+esc(summary.missing.join("; ")) +'. Unselected answers are not treated as an assurance that tax or risk is absent.</p>':"");
}
export function renderDoubleTax(summary,blocked=false){
  return (!summary.hasIncome?'<p class="assessment-incomplete"><strong>Income not selected.</strong> Add your income sources for a more complete double-taxation comparison. Relevant asset and transition risks appear below.</p>':"")+
    '<div class="assessment-double-grid">'+
    (summary.doubleTax.length?summary.doubleTax.map(r=>renderAssessmentTopic(r,blocked,value=>'<p>'+esc(value)+'</p>')).join(""):'<p class="assessment-incomplete">No relevant income or assets selected. A double-taxation risk cannot be assessed from these answers alone.</p>')+'</div>';
}

// Directional decision screen: legal eligibility first; no arbitrary point score.
// A current taxable amount is not the same as actual tax paid.
const foreignIncomeChoices=["foreign-work","foreign-pension","foreign-rent","investment"];
const investmentChoices=["investment","foreign-rent"];
export function assessAdvantage(p={}, result=evaluateProfile(p)){
  const inc=new Set(p.income||[]), assets=new Set(p.assets||[]);
  const foreign=foreignIncomeChoices.some(k=>inc.has(k)&&(k!=="investment"||p.investmentOrigin!=="us")), specificallyForeign=["foreign-work","foreign-pension","foreign-rent"].some(k=>inc.has(k));
  const inv=investmentChoices.some(k=>inc.has(k));
  const ss=inc.has("social-security"), ssRule=getRetireeJurisdiction(p.country).rbt;
  const treaty=treatyStatus(p.country), countryKnown=countries.includes(p.country)||p.country==="other-no-treaty";
  const transitionRoute=p.history==="three"||p.history==="long";
  const departureAssets=["marketable","home","foreign-rental","foreign-pension","illiquid","trust"].some(k=>assets.has(k))||inc.has("foreign-pension");
  const transitionKnownZero=p.transitionTax==="zero", transitionPositive=p.transitionTax==="positive";
  const transitionUnresolved=!transitionKnownZero&&!transitionPositive&&(departureAssets||!assets.size);
  const transitionRisk=transitionPositive||transitionUnresolved;
  const retained=assets.has("trust")||assets.has("illiquid")||assets.has("foreign-rental")||inc.has("foreign-rent");
  const investmentSourceRisk=inc.has("investment")&&["unknown","mixed","us"].includes(p.investmentOrigin);
  const usIncome=inc.has("us-income")||inc.has("us-pension")||investmentSourceRisk;
  const jd=jurisdictionContext(p);
  const pensionUnresolved=jd.pension&&p.pensionOrigin!=null&&(!jd.locallySourced||jd.localRows.some(x=>x.audit!=="corroborated"));
  const foreignConflict=specificallyForeign&&p.foreignTax==="none";
  const foreignYes=foreign&&p.foreignTax==="positive";
  const foreignZero=foreign&&!foreignConflict&&(p.foreignTax==="zero"||p.foreignTax==="none");
  const foreignUnknown=foreign&&!foreignYes&&!foreignZero;
  // The threshold is not proof of liability; explicit actual liability is more probative.
  const niitConflict=inv&&p.niit==="below"&&p.niitPaid==="yes";
  const niitYes=inv&&p.niit!=="below"&&p.niitPaid==="yes";
  const niitKnownZero=!inv||(!niitConflict&&(p.niit==="below"||p.niitPaid==="no"));
  const niitUnknown=inv&&!niitYes&&!niitKnownZero;
  // No taxable benefits under CBT implies no U.S. benefit income inclusion.
  // A taxable portion alone cannot establish the actual CBT tax or savings.
  const ssLoss=ss&&p.ssTax==="none"&&ssRule!=="exempt";
  const ssPotentialSaving=ss&&p.ssTax==="some"&&ssRule==="exempt";
  const ssUncertain=ss&&((!p.ssTax||p.ssTax==="unknown")||(p.ssTax==="some"&&ssRule!=="exempt"));
  const ssPotentialBenefit=ss&&ssRule==="exempt"&&p.ssTax!=="none";
  const cbt=[],rbt=[],checks=[],financial=[];
  const add=(a,x)=>{if(x&&!a.includes(x))a.push(x)};
  if(foreignYes)add(rbt,"You report residual U.S. tax on foreign-source income after existing relief. RBT can remove ordinary U.S. tax on qualifying foreign-source, non-effectively connected income.");
  else if(foreignZero)add(cbt,"You report no remaining regular U.S. tax on foreign-source income. RBT therefore offers no proven additional saving on that income.");
  else if(foreignUnknown)add(rbt,"Foreign-source income may leave the U.S. tax base under RBT, but existing CBT exclusions, treaty relief and credits could already eliminate your regular U.S. tax.");
  if(foreignYes||foreignUnknown) {add(financial,"Foreign-source tax: removing $1 of eligible residual U.S. tax saves $1 before other changes. Check whether foreign tax credits already remove the overlap; foreign taxes remain subject to local law."); if(foreignUnknown)add(checks,"Current regular U.S. income tax on foreign-source income after relief; confirm foreign source and special asset rules.");}
  if(niitYes){add(rbt,"You report actual NIIT liability. Ordinary nonresident treatment generally excludes individuals from NIIT, subject to retained U.S.-person treatment and other exceptions.");add(financial,"NIIT: the 3.8% levy equals $38 per $1,000 of its taxable base (the lesser of net investment income and excess MAGI). Ordinary foreign tax credits generally do not offset it.");}
  else if(niitUnknown){add(rbt,"Potential NIIT relief if you owe the tax; crossing the income threshold alone does not prove liability.");add(checks,"Actual NIIT after applicable rules (Form 8960); neither asset value nor an income threshold establishes the amount.");add(financial,"If NIIT applies, its rate is 3.8% of the statutory base, not asset value. Ordinary foreign tax credits generally cannot offset it.");}
  else if(inv)add(cbt,"The selected answers do not indicate a current NIIT bill; do not count NIIT relief as an actual saving.");
  if(ss){
    const rate=ssRule==="exempt"?"$0 per $1,000 of benefits if treaty exemption applies ($255 absent relief).":ssRule==="reduced"?"$150 per $1,000 of benefits under the qualifying Swiss treaty rate ($255 absent relief).":ssRule==="conditional"?"$0 if the narrow treaty exemption applies; otherwise ordinarily $255 per $1,000 of benefits.":"$255 per $1,000 of gross benefits at the ordinary 25.5% nonresident rate, absent treaty relief.";
    add(financial,"U.S. Social Security under proposed nonresident treatment: "+rate+" These are U.S. tax illustrations, not total income tax.");
    if(ssLoss)add(cbt,"You report no taxable U.S. Social Security benefits under CBT. RBT could introduce withholding and reduce your disposable retirement income.");
    if(ssPotentialSaving)add(rbt,"The IRS lists a potential nonresident treaty exemption for your residence country; it could remove U.S. tax on benefits if you qualify and currently pay tax.");
    if(ssRule==="exempt"&&p.ssTax==="none")add(cbt,"Your Social Security already has no taxable inclusion under CBT; a qualifying RBT treaty exemption would not create a new benefit-tax saving.");
    if(ssUncertain||ssLoss||ssPotentialBenefit)add(checks,"Actual CBT tax attributable to Social Security (not the taxable percentage), RBT treaty eligibility, gross benefits, local tax and applicable credits.");
    if(ssUncertain)add(cbt,"The current tax on Social Security could be lower than proposed nonresident withholding; compare the actual amounts before concluding.");
  }
  if(inc.has("foreign-pension")) add(checks,"Confirm pension type, foreign source, local payout tax and whether a trust or nonqualified deferred-compensation rule retains U.S. exposure.");
  if(countryKnown){
    if(jd.pension&&["France","Chile","Germany","Canada"].includes(p.country))add(checks,jd.d.note);
    add(financial,jd.name+": "+jd.d.label+". "+(jd.d.article?"Ordinary U.S. pension reference: Art. "+jd.d.article+". ":"")+(!jd.pension&&!jd.usPension?"":"See the jurisdiction section for the local plan and treaty details."));
    for(const risk of jd.risks.filter(x=>x.startsWith("U.S. pension:")||x.startsWith("Ordinary U.S. portfolio dividends:")||x.startsWith("Foreign pension source")||x.startsWith("A qualifying local exemption")||x.startsWith("Where the local pension"))) add(financial,risk);
  }
  if(pensionUnresolved)add(checks,"Check how the source country and residence country tax the payout before attributing a pension saving to RBT.");
  if(usIncome){add(cbt,"Ordinary individual rules currently apply to the selected U.S.-source income or pension; the proposed nonresident framework can change rates, deductions and withholding.");add(checks,"Estimate U.S.-source tax and withholding under RBT, and local credits, rather than assuming tax disappears.");}
  if(retained){add(cbt,"Remaining on CBT avoids the election-specific property inventory and transition choices. Trust or nonmarketable holdings can retain U.S. exposure under RBT.");add(checks,"Classify trust interests, private businesses and nonmarketable property; verify the tax and reporting exceptions.");}
  if(transitionPositive){add(cbt,"You expect a one-time departure or accelerated pension tax under RBT. Remaining on CBT avoids that tax solely from making the election.");add(checks,"Actual proposed departure tax, timing, liquidity and foreign basis/credit treatment.");}
  else if(transitionKnownZero){add(rbt,"You expect no departure tax after reviewing transition relief and assets; certify that estimate against the final text.");}
  else if(transitionRoute){add(rbt,"Your selected residence history suggests a possible transition exemption, but every statutory condition must be established.");add(checks,"Verify the selected § 900A(f) route and effective date before assuming a zero departure tax.");}
  if(transitionUnresolved&&transitionRoute){add(cbt,"Departure-tax exposure remains unresolved; selecting a possible relief route does not establish eligibility.");add(checks,"Verify asset treatment, relief eligibility and election-time tax before assuming savings.");}
  else if(transitionUnresolved){add(cbt,"RBT may trigger an immediate tax on accrued gains or deferred compensation despite no sale or cash receipt.");add(checks,"Calculate departure-tax exposure, including the $1 million net-gain exclusion, exceptions and timing of foreign tax credits.");}
  else if(!transitionKnownZero&&!transitionPositive&&!transitionRoute)add(checks,"Confirm whether election-time taxes apply; no asset selection is not proof that none exist.");
  add(cbt,"No RBT certificate fee or election-specific certification and early-termination recapture merely from remaining on CBT.");
  if(assets.has("bank")||assets.has("marketable"))add(rbt,"Specified foreign-account reporting relief and potential FATCA classification changes can reduce recurring compliance burdens; account access is not guaranteed.");
  else add(rbt,"Specified reporting relief can reduce compliance even where regular tax is unchanged.");
  add(financial,"Election costs: the introduced bill imposes $250 on each certificate issuance (indexed after 2027, except specified children). The separate departure tax and valuation or professional fees can exceed this amount. Compare annual expenses and any one-time costs.");
  if(transitionRisk||transitionRoute||departureAssets)add(financial,"Departure tax: the introduced bill's $1 million net-gain exclusion is not an asset-value threshold. A qualifying transition route can waive § 900A, but otherwise tax before an actual sale can create cash-flow and double-tax timing problems.");
  if(p.employment==="self"){add(rbt,"Potential SECA relief: § 900(a)(1) changes Subtitle A status and § 1402(b) generally excludes nonresident aliens. Verify totalization and retained status before counting a saving.");add(checks,"Calculate current and proposed self-employment tax separately from FICA and foreign social contributions.");}
  else if(inc.has("foreign-work"))add(checks,"Verify Chapter 21 employment tax and applicable totalization agreement separately.");
  const familyRisk=["children","dependent","both"].includes(p.family)||p.spouse==="one";
  if(familyRisk){add(cbt,"Remaining on CBT avoids the election-specific loss of dependent or qualifying-child status and the possible change to household filing and credits.");add(checks,"H.R. 11496 § 2(c), proposed § 152(b)(4): check each family member's election, eligibility for credits, filing status and nonresident deduction limits.");add(financial,"Compare household tax, not just the elector's return. An electing individual (including a specified child) cannot be claimed as a dependent or qualifying child during the election period; credit and filing consequences depend on the household. The bill leaves a specified child’s continued deemed election unclear: the initial eligibility test disregards proposed § 152(b)(4), but the termination test does not repeat that instruction (§§ 900(b)(2)(A)(i), (c)(4)(A)(i)(V)(aa)).");}
  if(p.family==="unknown"||p.filingStatus==="unknown"||p.spouse==="unknown"&&["joint","separate"].includes(p.filingStatus))add(checks,"Verify any affected dependent, spouse and filing status before relying on household costs.");
  if(investmentSourceRisk)add(checks,"Separate U.S.-source and foreign-source investments; verify statutory source and withholding before assigning any savings.");
  if(treaty==="partial"||treaty==="unknown")add(checks,"Verify which treaty provisions, if any, are operative.");
  if(foreignConflict||niitConflict)add(checks,"Reconcile conflicting income or NIIT answers before evaluating the tax advantage.");
  const provenDrivers=foreignYes||niitYes;
  const possibleDrivers=provenDrivers||foreignUnknown||niitUnknown||ssPotentialBenefit||p.employment==="self";
  const conflicts=ssLoss||ssUncertain||usIncome||retained||transitionRisk||pensionUnresolved||familyRisk;
  let code,title,reason;
  if(result.blocked){code="blocked";title="CBT remains the applicable option under your selections";reason="A residence, U.S. travel or federal-employment condition prevents relying on proposed RBT nonresident treatment. Any RBT cost or relief shown below is hypothetical.";}
  else if(result.unresolved||!countryKnown||!inc.size||foreignConflict||niitConflict){code="unknown";title="More information needed to identify an advantageous option";reason="An eligibility condition, country, income selection or conflicting answer is unresolved. Complete the missing circumstances before treating a preference as reliable.";if(result.unresolved||!countryKnown)add(checks,"Confirm foreign tax residence, country, U.S. travel and employment status.");if(!inc.size)add(checks,"Select applicable income sources; a blank selection does not establish that income is zero.");}
  else if(possibleDrivers&&conflicts){code="mixed";title=ssLoss?"Mixed result — CBT protects currently untaxed Social Security; RBT may reduce other taxes":"Mixed result — compare the recurring savings with the new exposures";reason="Your selections identify possible RBT savings as well as offsetting tax, withholding, asset or election-time risks. No overall financial winner can be established without comparing their amounts.";}
  else if(provenDrivers){code="rbt";title="Potential RBT tax savings — compare total costs";reason="Your reported remaining U.S. tax or NIIT provides a concrete reason to consider RBT. No specific competing recurring-tax risk was identified in your selected answers; savings must exceed election costs. This is conditional on qualifying income, an RBT election and final law.";}
  else if(possibleDrivers){code="rbt-potential";title="Potential RBT tax advantage — amounts unverified";reason="The selected income may benefit from source-based treatment or treaty relief, and specified reporting burdens could decline. Actual tax saved is unverified. If existing CBT relief already eliminates tax, the comparison may reverse after election costs.";}
  else if(ssLoss&&!ssUncertain&&!usIncome&&!retained&&!transitionRisk){code="cbt";title="CBT protects currently untaxed Social Security — compare total costs";reason="You report no taxable Social Security under CBT and selected no proven competing RBT income-tax saving. Nonresident taxation could reduce benefits; annual compliance savings under RBT must be compared separately.";}
  else if(ssUncertain||usIncome||retained||pensionUnresolved||familyRisk||transitionRisk){code="mixed";title="No clear financial advantage without tax estimates";reason="U.S.-source, Social Security, retained-asset or election-time tax may differ under the proposed nonresident rules. Compare actual total taxes and fees; reporting relief alone does not quantify a net saving.";}
  else if(!foreignUnknown&&niitKnownZero){code="cbt";title="CBT avoids incremental election costs — compare total costs";reason="Your selected answers identify no additional recurring income-tax saving from RBT. Staying on CBT avoids incremental election costs. RBT may nevertheless have a longer-term compliance or banking advantage if those savings exceed its costs.";}
  else{code="unknown";title="More information needed to compare the options";reason="Verify current tax liability and proposed tax treatment before estimating a financial advantage.";}
  if(result.blocked)add(checks,"Resolve the identified eligibility barrier before relying on any RBT outcome.");
  if(transitionUnresolved&&transitionRoute)reason+=" Departure-tax exposure remains unresolved; selecting a possible relief route does not establish eligibility.";
  return {code,title,reason,cbt,rbt,financial,checks,transitionUnresolved};
}
// Cost illustration uses explicit user estimates; missing values are never treated as zero.
// All money is rounded to cents before arithmetic; sum over a fixed five-year horizon.
export function compareEstimatedCosts(values={}){
  const names=["cbtTax","cbtFees","rbtTax","rbtFees","once"], cents={};
  for(const n of names){
    const raw=values[n], val=Number(raw);
    if(raw===undefined||raw===null||String(raw).trim()===""||!Number.isFinite(val)||val<0||val>1000000000000)return {complete:false};
    cents[n]=Math.round(val*100);
  }
  const {cbtTax,cbtFees,rbtTax,rbtFees,once}=cents;
  const cbtAnnual=cbtTax+cbtFees,rbtAnnual=rbtTax+rbtFees;
  const annual=cbtAnnual-rbtAnnual,first=annual-once,five=5*annual-once;
  const prefer=x=>x>0?"RBT":x<0?"CBT":"Equal";
  return {complete:true,cbtTax,rbtTax,cbtFees,rbtFees,once,cbtAnnual,rbtAnnual,cbtFirst:cbtAnnual,rbtFirst:rbtAnnual+once,cbtFive:cbtAnnual*5,rbtFive:rbtAnnual*5+once,annual,first,five,annualPreference:prefer(annual),firstPreference:prefer(first),fivePreference:prefer(five),breakEven:annual>0?once/annual:null};
}
const dollars=cents=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(Math.abs(cents)/100);
const advantageText=(value,period)=>value===0?"Equal estimated costs "+period:(value>0?"RBT":"CBT")+" costs "+dollars(value)+" less "+period;
export function renderCostEstimate(c,blocked=false){
  if(!c.complete)return '<p class="assessment-incomplete">Enter all five estimates, including an explicit 0 if appropriate. Unknown costs cannot be assumed to be zero.</p>';
  const rows=[["Annual combined household taxes",c.cbtTax,c.rbtTax],["Annual filing/compliance costs",c.cbtFees,c.rbtFees],["Annual total",c.cbtAnnual,c.rbtAnnual],["One-time election costs",0,c.once],["Initial comparison incl. election costs",c.cbtFirst,c.rbtFirst],["Five-year total",c.cbtFive,c.rbtFive]];
  return '<div class="estimate-outcome"><h4>'+esc(advantageText(c.five,"over five years"))+'</h4><p>'+esc(advantageText(c.first,"in the initial comparison"))+'. '+esc(advantageText(c.annual,"per recurring year"))+'.</p>'+'<p>The initial comparison allocates one-time election costs to the first modeled year for illustration. The deemed-sale valuation date is the final day of the taxable year ending before the election is made; gains are recognized in that deemed-sale year. See proposed §§ 900A(a)(2), (c).</p>'+(blocked?'<p><strong>Hypothetical only:</strong> eligibility is blocked or incomplete; the arithmetic does not establish availability.</p>':'')+
    '<table class="estimate-table" role="table" aria-label="Estimated CBT and RBT costs"><caption class="jurisdiction-sr-only">Estimated CBT and RBT costs in U.S. dollars</caption><thead role="rowgroup"><tr role="row"><th id="estimate-cost-heading" scope="col" role="columnheader">Estimated cost</th><th id="estimate-cbt-heading" scope="col" role="columnheader">CBT</th><th id="estimate-rbt-heading" scope="col" role="columnheader">RBT</th></tr></thead><tbody role="rowgroup">'+rows.map(([n,a,b],i)=>'<tr role="row"'+(i===2||i===4||i===5?' class="estimate-total"':'')+'><th id="estimate-row-'+i+'" scope="row" role="rowheader">'+esc(n)+'</th><td role="cell" headers="estimate-cbt-heading estimate-row-'+i+'" data-label="CBT">'+dollars(a)+'</td><td role="cell" headers="estimate-rbt-heading estimate-row-'+i+'" data-label="RBT">'+dollars(b)+'</td></tr>').join("")+'</tbody></table>'+
    '<p class="estimate-break-even"><strong>Break-even:</strong> '+(c.breakEven===null?(c.once===0&&c.annual===0?"Both options have equal estimated costs.":"No recovery of additional election costs from annual savings under these estimates."):(c.breakEven===0?"Immediate if all other assumptions hold.":c.breakEven<0.01?"Less than 0.01 years of recurring savings.":c.breakEven.toLocaleString("en-US",{maximumFractionDigits:2})+" years of recurring savings to offset the one-time election costs."))+'</p>'+
    (c.once<25000?'<p class="assessment-incomplete">One-time costs are below the introduced bill’s $250 certificate issuance fee. If a certificate is issued and no exception applies, review that estimate.</p>':'')+'</div>';
}
export function renderDecision(d,estimate=null){
  const list=a=>'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
  const usable=estimate?.complete&&d.code!=="blocked"&&d.code!=="unknown"&&!d.transitionUnresolved;
  const title=usable?(estimate.fivePreference==="Equal"?"Equal estimated five-year costs":estimate.fivePreference+" has the lower estimated five-year cost") : d.title;
  const reason=usable?"Based on your entered estimates, not an independent tax calculation. "+advantageText(estimate.first,"in the initial comparison")+". "+advantageText(estimate.annual,"per recurring year")+". "+d.reason:d.reason;
  const color=usable?(estimate.fivePreference==="Equal"?"mixed":estimate.fivePreference.toLowerCase()):d.code;
  const estimateLine=estimate?.complete?'<div class="decision-estimate"><strong>'+esc(advantageText(estimate.five,"over five years"))+'</strong><p>'+esc(advantageText(estimate.first,"in the initial comparison"))+'. Arithmetic from your estimates; '+(d.code==="blocked"||d.code==="unknown"?"hypothetical only, because availability is unresolved.":d.transitionUnresolved?"hypothetical only, because departure-tax exposure remains unresolved.":"verify that the figures include all relevant tax and cost exposures.")+'</p><a href="#compare-estimates">Review estimates →</a></div>':'';
  return '<div class="decision-card decision-'+esc(color)+'"><div class="decision-head"><h4>'+esc(title)+'</h4><p>'+esc(reason)+'</p></div>'+estimateLine+
    '<details class="decision-detail decision-factor-detail"><summary>Factors favoring CBT and RBT</summary><div class="decision-factors"><div><h5>Factors favoring CBT</h5>'+list(d.cbt)+'</div><div><h5>Factors favoring RBT (proposed)</h5>'+list(d.rbt)+'</div></div></details><details class="decision-detail"><summary>Potential financial consequences and amounts to compare</summary>'+list(d.financial)+'</details><details class="decision-detail"><summary>What to verify before relying on this result</summary>'+list(d.checks)+'</details><div class="decision-footer"><a class="assessment-button secondary" href="#compare-estimates">Compare estimated dollar costs →</a><a class="assessment-return" href="#compare-double-tax">Review double-taxation risks →</a></div></div>';
}

export const niitRates=[[2027,483],[2028,587],[2029,690],[2030,793],[2031,897],[2032,1000]];
export function niitScenario(base){
 if(base===""||base==null||!Number.isFinite(Number(base))||Number(base)<0||Number(base)>1e12)return null;
 const amount=Number(base),current=Math.round(amount*3.8);
 return niitRates.map(([year,bp])=>({year,rate:bp/100,current,proposed:Math.round(amount*bp/100),increase:Math.round(amount*bp/100)-current}));
}
function renderNiitScenario(base){
 const rows=niitScenario(base);
 return rows?'<table class="estimate-table niit-table" role="table" aria-label="Illustrative NIIT by tax year"><caption class="jurisdiction-sr-only">Illustrative NIIT by tax year; current law compared with S. 5922 as introduced</caption><thead role="rowgroup"><tr role="row"><th id="niit-heading-year" scope="col" role="columnheader">Tax year</th><th id="niit-heading-rate" scope="col" role="columnheader">Proposed rate</th><th id="niit-heading-current" scope="col" role="columnheader">Current law</th><th id="niit-heading-proposed" scope="col" role="columnheader">If S. 5922 enacted</th><th id="niit-heading-increase" scope="col" role="columnheader">Increase</th></tr></thead><tbody role="rowgroup">'+rows.map(r=>'<tr role="row"><th id="niit-row-'+r.year+'" scope="row" role="rowheader">'+r.year+(r.year===2032?'+':'')+'</th><td role="cell" headers="niit-heading-rate niit-row-'+r.year+'" data-label="Proposed rate">'+r.rate.toFixed(2)+'%</td><td role="cell" headers="niit-heading-current niit-row-'+r.year+'" data-label="Current law">'+dollars(r.current)+'</td><td role="cell" headers="niit-heading-proposed niit-row-'+r.year+'" data-label="If S. 5922 enacted">'+dollars(r.proposed)+'</td><td role="cell" headers="niit-heading-increase niit-row-'+r.year+'" data-label="Increase">'+dollars(r.increase)+'</td></tr>').join("")+'</tbody></table>':'<p>Enter a nonnegative taxable base.</p>';
}
export function mountImpact(doc=document){
  const form=doc.querySelector("#impactForm");
  if(!form)return;
  const country=form.elements.country;
  for(const [status,label] of [["treaty","Income-tax treaty listed"],["none","No comprehensive U.S. income-tax treaty / terminated / not in force"],["partial","Partially suspended"],["unknown","Treaty status to verify"]]){
    const group=doc.createElement("optgroup");group.label=label;
    for(const name of countries.filter(x=>treatyStatus(x)===status)){const o=doc.createElement("option");o.value=name;o.textContent=name+(name==="Hungary"?" — treaty terminated":name==="Vietnam"?" — treaty signed, not in force":"");group.append(o);}
    country.append(group);
  }
  const other=doc.createElement("option");other.value="other-no-treaty";other.textContent="Other country — confirmed no income-tax treaty";country.append(other);
  const questionnaire=doc.querySelector("#impactQuestionnaire"), comparison=doc.querySelector("#impactComparison");
  const output=doc.querySelector("#impactResults"), heading=doc.querySelector("#impactSummary");
  const comparisonSections=doc.querySelector("#impactSections"), collapseSections=doc.querySelector("#impactCollapseAll");
  const openSections=()=>Array.from(comparisonSections.querySelectorAll?.("details[open]")||[]);
  const syncSections=()=>{collapseSections.disabled=!openSections().length;};
  const closeSections=(focus=false)=>{
    for(const details of openSections())details.open=false;
    syncSections();
    if(focus){const title=doc.querySelector("#impactSectionsTitle");title.focus({preventScroll:true});title.scrollIntoView({block:"start"});}
  };
  comparisonSections.addEventListener("toggle",syncSections,true);
  collapseSections.addEventListener("click",()=>closeSections(true));

  const panels=[...form.querySelectorAll("[data-assessment-panel]")], steps=[...doc.querySelectorAll("[data-assessment-step]")];
  const next=doc.querySelector("#impactNext"), back=doc.querySelector("#impactBack"), quick=doc.querySelector("#impactCompareNow"), final=doc.querySelector("#impactCompareFinal");
  const nextLabels=["Continue to income →","Continue to assets →","Continue to filing history →"], stepLabels=["Residence","Income","Assets","Filing history"];
  let activeStep=0, decision=null;
  const estimateFields={cbtTax:"estimateCbtTax",cbtFees:"estimateCbtFees",rbtTax:"estimateRbtTax",rbtFees:"estimateRbtFees",once:"estimateOnce"};
  const estimateInput=n=>doc.querySelector("#"+estimateFields[n]);
  const fieldError=(input,message)=>{
    const feedback=doc.querySelector("#"+input.id+"Error");
    if(message){input.setAttribute("aria-invalid","true");}
    else input.removeAttribute("aria-invalid");
    if(feedback){feedback.textContent=message;feedback.hidden=!message;}
  };
  const moneyError=input=>{
    const raw=String(input.value??"").trim(),value=Number(raw);
    if(input.validity?.badInput)return "Enter a number in U.S. dollars.";
    if(!raw)return "Enter an amount, including 0 only if you expect no cost.";
    if(!Number.isFinite(value)||value<0||value>1e12)return "Enter an amount from $0 to $1 trillion.";
    if(input.validity?.stepMismatch)return "Enter no more than two decimal places.";
    return "";
  };
  const resetEstimates=()=>{for(const n of Object.keys(estimateFields)){const input=estimateInput(n);input.value="";fieldError(input,"");}doc.querySelector("#impactEstimateResult").innerHTML="";if(decision)doc.querySelector("#impactDecision").innerHTML=renderDecision(decision);};
  const checked=n=>[...form.querySelectorAll('[name="'+n+'"]:checked')];
  const get=()=>({filingStatus:form.elements.filingStatus.value,family:form.elements.family.value,spouse:form.elements.spouse.value,investmentOrigin:form.elements.investmentOrigin.value,country:country.value,residence:form.elements.residence.value,days:form.elements.days.value,employment:form.elements.employment.value,history:form.elements.history.value,niit:form.elements.niit.value,ssTax:form.elements.ssTax.value,foreignTax:form.elements.foreignTax.value,niitPaid:form.elements.niit.value==="below"?"unknown":form.elements.niitPaid.value,transitionTax:form.elements.transitionTax.value,pensionType:form.elements.pensionType.value,pensionOrigin:form.elements.pensionOrigin.value,income:checked("income").map(x=>x.value),assets:checked("assets").map(x=>x.value)});
  const conditionals=()=>{
    const p=get();
    const preview=doc.querySelector("#impactCountryPreview");
    if(p.country==="unknown")preview.innerHTML="";else {const c=jurisdictionContext(p);preview.innerHTML="<strong>"+esc(c.d.label)+"</strong>"+esc("U.S. Social Security: "+ssRateText(c.j.rbt)+". "+(c.j.totalization?"Separate SSA agreement listed.":"No separate SSA agreement listed."));}
    doc.querySelector("#impactInvestmentOrigin").hidden=!p.income.includes("investment");
    doc.querySelector("#impactSSDetails").hidden=!p.income.includes("social-security");
    doc.querySelector("#impactForeignTaxDetails").hidden=!foreignIncomeChoices.some(k=>p.income.includes(k)&&(k!=="investment"||p.investmentOrigin!=="us"));
    doc.querySelector("#impactNiitPaidDetails").hidden=p.niit==="below"||!investmentChoices.some(k=>p.income.includes(k));
    doc.querySelector("#impactPensionDetails").hidden=!(activeStep===1||activeStep===2)||!(p.income.includes("foreign-pension")||p.assets.includes("foreign-pension"));
  };
  const showStep=(index,focus=false)=>{
    activeStep=Math.max(0,Math.min(index,panels.length-1));
    doc.querySelector("#impactStepStatus").textContent="Step "+(activeStep+1)+" of "+panels.length+" · "+stepLabels[activeStep];
    panels.forEach((panel,i)=>panel.hidden=i!==activeStep);
    steps.forEach((step,i)=>{if(i===activeStep)step.setAttribute("aria-current","step");else step.removeAttribute("aria-current")});
    back.hidden=activeStep===0;
    const last=activeStep===panels.length-1;
    next.hidden=last;quick.hidden=last;final.hidden=!last;
    if(!last)next.textContent=nextLabels[activeStep];
    conditionals();
    if(focus){const heading=panels[activeStep].querySelector(".assessment-step-heading");heading.focus({preventScroll:true});
      // Keep the progress controls in view when space permits. At high
      // magnification the focused legend can fall below the viewport if we
      // always scroll to the beginning of the questionnaire.
      let destination=questionnaire;
      if(typeof window!=="undefined"&&typeof getComputedStyle==="function"){
        const padding=parseFloat(getComputedStyle(doc.documentElement).scrollPaddingTop)||0;
        const margin=parseFloat(getComputedStyle(questionnaire).scrollMarginTop)||0;
        const distance=heading.getBoundingClientRect().bottom-questionnaire.getBoundingClientRect().top;
        if(distance+padding+margin+12>window.innerHeight)destination=heading;
      }
      destination.scrollIntoView({block:"start"});}
  };
  const summary=()=>{
    const fieldLabel=n=>form.elements[n].selectedOptions[0]?.textContent||"Unsure";
    const selection=n=>checked(n).map(x=>x.closest("label").textContent.trim()).join("; ")||"None selected";
    const p=get();
    const items=[["U.S. filing status",fieldLabel("filingStatus")],["Dependents",fieldLabel("family")],["Spouse election",fieldLabel("spouse")],["Tax residence (comparison year)",fieldLabel("country")],["Foreign tax resident (comparison year)",fieldLabel("residence")],["Expected counted U.S. days (comparison year)",fieldLabel("days")],["Employment (comparison year)",fieldLabel("employment")],["Income sources",selection("income")],["Assets",selection("assets")],["NIIT threshold",fieldLabel("niit")],["Transitional relief",fieldLabel("history")]];
    if(p.income.includes("foreign-pension")||p.assets.includes("foreign-pension"))items.push(["Foreign pension type",fieldLabel("pensionType")],["Foreign pension source",fieldLabel("pensionOrigin")]);
    if(p.income.includes("investment"))items.push(["Investment source",fieldLabel("investmentOrigin")]);
    if(p.income.includes("social-security"))items.push(["Social Security tax under CBT",fieldLabel("ssTax")]);
    if(foreignIncomeChoices.some(k=>p.income.includes(k)&&(k!=="investment"||p.investmentOrigin!=="us")))items.push(["Current residual foreign-source income tax",fieldLabel("foreignTax")]);
    if(p.niit!=="below"&&investmentChoices.some(k=>p.income.includes(k)))items.push(["Actual NIIT",fieldLabel("niitPaid")]);
    items.push(["Expected departure tax",fieldLabel("transitionTax")]);
    return items.map(([label,text])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(text)+'</dd></div>').join("");
  };
  const render=()=>{
    const p=get(), result=evaluateProfile(p), overview=summarizeProfile(p,result);
    decision=assessAdvantage(p,result);resetEstimates();closeSections();
    heading.textContent="Conditional assessment based on your selected circumstances.";
    doc.querySelector("#impactRbtCondition").textContent=overview.note+" RBT assumes enactment, an effective election and continued nonresident status.";
    doc.querySelector("#impactOverview").innerHTML=renderOverview(overview,result.blocked);
    doc.querySelector("#impactDoubleTax").innerHTML=renderDoubleTax(overview,result.blocked);
    doc.querySelector("#impactJurisdiction").innerHTML=renderJurisdictionContext(p);
    doc.querySelector("#impactJurisdictionLabel").textContent=jurisdictionContext(p).name;
    const groups=groupComparisonTopics(result);
    doc.querySelector("#impactTopicTotal").textContent=result.cards.length+" topics";
    output.innerHTML=groups.map(g=>'<details class="impact-result-group trend-card assessment-inner-disclosure" id="compare-'+g.id+'"><summary><span>'+esc(g.title)+'</span><small>'+g.cards.length+' topic'+(g.cards.length===1?"":"s")+'</small></summary><div class="impact-group-cards">'+renderComparison({...result,cards:g.cards})+'</div></details>').join("");
    doc.querySelector("#impactCount").textContent="Expand any topic group for side-by-side treatment, questions to consider and primary sources ("+result.cards.length+" topics).";
    doc.querySelector("#impactSelectionSummary").innerHTML=summary();
  };
  const set=(p)=>{form.reset();for(const n of ["country","residence","days","employment","history","niit","ssTax","foreignTax","niitPaid","transitionTax","filingStatus","family","spouse","investmentOrigin"])form.elements[n].value=p[n]||"unknown";form.elements.pensionType.value=p.pensionType||"all";form.elements.pensionOrigin.value=p.pensionOrigin||"unknown";for(const n of ["income","assets"])form.querySelectorAll('[name="'+n+'"]').forEach(x=>{x.checked=(p[n]||[]).includes(x.value)});conditionals();};
  const citizen=doc.querySelector("#impactCitizen"), eligible=doc.querySelector("#impactEligible");
  const syncScope=()=>{
    eligible.hidden=citizen.value!=="yes";
    if(eligible.hidden){comparison.hidden=true;questionnaire.hidden=false;decision=null;}
    doc.querySelector("#impactScope").textContent=citizen.value==="no"
      ?"Outside the scope of this assessment. The proposed election applies only to U.S. citizens. Other U.S. tax rules can still apply."
      :citizen.value==="unsure"?"Confirm your citizenship status before using this comparison."
      :eligible.hidden?"Confirm U.S. citizenship to start the assessment.":"Continue with your residence and employment details.";
  };
  citizen.addEventListener("change",syncScope);
  const clearAll=()=>{
    form.reset();decision=null;resetEstimates();closeSections();
    scenarioBase.value="100000";drawScenario();
    for(const id of ["impactOverview","impactDoubleTax","impactJurisdiction","impactResults","impactSelectionSummary","impactDecision"])doc.querySelector("#"+id).innerHTML="";
    for(const id of ["impactSummary","impactRbtCondition","impactCount","impactJurisdictionLabel","impactTopicTotal"])doc.querySelector("#"+id).textContent="";
    comparison.hidden=true;questionnaire.hidden=false;showStep(0);citizen.value="";syncScope();citizen.focus();
  };
  const edit=()=>{comparison.hidden=true;questionnaire.hidden=false;showStep(activeStep,true);};
  const compare=()=>{if(citizen.value!=="yes"){syncScope();citizen.focus();return;}render();questionnaire.hidden=true;comparison.hidden=false;const title=doc.querySelector("#impactResultsTitle");title.focus({preventScroll:true});comparison.scrollIntoView({block:"start"});};
  const calcEstimate=()=>{
    if(!decision)return;
    const invalid=[];
    for(const n of Object.keys(estimateFields)){
      const input=estimateInput(n),message=moneyError(input);
      fieldError(input,message);
      if(message)invalid.push(input);
    }
    if(invalid.length){
      doc.querySelector("#impactEstimateResult").innerHTML='<p class="assessment-incomplete">Correct the '+invalid.length+' highlighted estimate field'+(invalid.length===1?'':'s')+' before comparing costs.</p>';
      doc.querySelector("#impactDecision").innerHTML=renderDecision(decision);
      invalid[0].focus();return;
    }
    const c=compareEstimatedCosts(Object.fromEntries(Object.keys(estimateFields).map(n=>[n,estimateInput(n).value])));
    doc.querySelector("#impactEstimateResult").innerHTML=renderCostEstimate(c,decision.code==="blocked"||decision.code==="unknown");
    doc.querySelector("#impactDecision").innerHTML=renderDecision(decision,c);
  };
  const scenarioBase=doc.querySelector("#niitScenarioBase");
  const drawScenario=()=>{const message=moneyError(scenarioBase);fieldError(scenarioBase,message);doc.querySelector("#niitScenarioResult").innerHTML=message?'<p>Enter a taxable amount of zero or more to view the comparison.</p>':renderNiitScenario(scenarioBase.value);};
  scenarioBase.addEventListener("input",drawScenario);drawScenario();
  doc.querySelector("#estimateCalculate").addEventListener("click",calcEstimate);
  doc.querySelector("#estimateClear").addEventListener("click",resetEstimates);
  for(const n of Object.keys(estimateFields))estimateInput(n).addEventListener("input",()=>{fieldError(estimateInput(n),"");if(decision){doc.querySelector("#impactEstimateResult").innerHTML="";doc.querySelector("#impactDecision").innerHTML=renderDecision(decision);}});
  form.addEventListener("change",conditionals);
  form.addEventListener("submit",e=>{e.preventDefault();compare();});
  steps.forEach(b=>b.addEventListener("click",()=>showStep(Number(b.dataset.assessmentStep),true)));
  next.addEventListener("click",()=>showStep(activeStep+1,true));
  back.addEventListener("click",()=>showStep(activeStep-1,true));
  doc.querySelector("#impactEdit").addEventListener("click",edit);
  doc.querySelector("#impactEditBottom").addEventListener("click",edit);
  doc.querySelector("#impactReset").addEventListener("click",clearAll);
  doc.querySelector("#impactClearResults")?.addEventListener("click",clearAll);
  const params=new URLSearchParams(doc.defaultView?.location.search||"");
  const preset=retireeScenario(params.get("retiree"));
  if(preset){if(params.get("focus")==="pension"){preset.income=["foreign-pension"];preset.pensionOrigin="local";preset.pensionType=pensionKeys.includes(params.get("pensionType"))?params.get("pensionType"):"all";}set(preset)}
  showStep(0);
  syncScope();
  // Only enable assessment controls once the local submit guard and all listeners are installed.
  panels.forEach(panel=>{panel.disabled=false;});
  for(const control of [next,back,quick,final,doc.querySelector("#impactReset")])control.disabled=false;
  // Old shared URLs may contain a country preset. Remove it locally after reading; new user inputs never enter URLs.
  if(preset&&doc.defaultView?.history?.replaceState&&doc.defaultView?.location?.pathname)doc.defaultView.history.replaceState(null,"",doc.defaultView.location.pathname+doc.defaultView.location.hash);
}
if(typeof document!=="undefined"){if(document.querySelector("#impactForm"))mountImpact();if(document.querySelector("#retirees"))mountRetireeDirectory(document);}

