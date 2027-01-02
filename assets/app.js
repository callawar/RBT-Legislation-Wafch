const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const fmtDate = date => new Intl.DateTimeFormat("en-US", {year:"numeric",month:"short",day:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
let selected = "All";
let data;

function issueProvision(item) {
  return item.section.replace(/; review item \d+$/i,"");
}

function render() {
  const term = $("#search").value.trim().toLowerCase();
  const entries = data.issues.filter(item => (selected === "All" || item.category === selected) && [item.id,item.title,item.category,item.summary,issueProvision(item),item.impact].join(" ").toLowerCase().includes(term));
  $("#dataStatus").textContent = `${entries.length} of ${data.issues.length} issues`;
  $("#issuesList").innerHTML = entries.length ? entries.map(item =>
    `<details class="trend-card issue" id="${esc(item.id)}"><summary><h3>${esc(item.title)}</h3><span class="issue-top"><span class="category">${esc(item.category)}</span></span></summary><div class="details"><p class="issue-overview">${esc(item.summary)}</p><dl><dt>Provision</dt><dd>${esc(issueProvision(item))}</dd><dt>Consequence</dt><dd>${esc(item.impact)}</dd></dl><p>${researchSourceLink("Official introduced bill text",data.sources.find(s=>s.id===item.sourceId)?.url)}${(item.references||[]).map(([label,url])=>" · "+researchSourceLink(label,url)).join("")}</p></div></details>`
  ).join("") : '<div class="empty">No issues match your search. Try another term or select All issues.</div>';
}
function timeline(items) {
  return [...items].sort((a,b)=>b.date.localeCompare(a.date)).map(item =>
    `<article class="event"><time datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time><h4>${esc(item.title)}</h4><p>${esc(item.description)}</p></article>`
  ).join("");
}
const researchSourceHosts=new Set(["tax.gov.ae","www.irs.gov","www.ssa.gov","uscode.house.gov","www.cafc.uscourts.gov","www.govinfo.gov","www.congress.gov","www.whitehouse.gov","www.taxpayeradvocate.irs.gov"]);
function researchSourceLink(label,raw){
  try{
    const url=new URL(raw);
    if(url.protocol==="https:"&&!url.username&&!url.password&&researchSourceHosts.has(url.hostname))return '<a href="'+esc(url.href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>'+alternateRecord(url);
  }catch{}
  return esc(label)+' (source URL unavailable)';
}
function officialEvent(item) {
  return `<article class="event"><time datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time><h3 class="event-title">${esc(item.title)}</h3><p>${esc(item.description)}</p><p><strong>Legal status:</strong> ${esc(item.status)}</p><p>${researchSourceLink("Official source",item.sourceUrl)}</p></article>`;
}
// The linked areas map to actual monitor screening labels, or to separate official sources.
const monitorCategories=["RBT / CBT","FATCA / FBAR","NIIT / investment income","Social Security / payroll","Foreign tax / pensions","Capital gains / asset transfers","Foreign business / investments","Households / estate and gift"];
const monitorTopicUrl=topic=>"monitor.html?topic="+encodeURIComponent(topic)+"#tracked-records";
const topicLinks={
  "Citizenship-based taxation":[["View CBT/RBT records",monitorTopicUrl("RBT / CBT")],["Bill analysis","legislation.html"]],
  "Foreign financial accounts":[["View FATCA/FBAR records",monitorTopicUrl("FATCA / FBAR")],["IRS FATCA guidance","https://www.irs.gov/businesses/corporations/foreign-account-tax-compliance-act-fatca"]],
  "Investment income":[["View NIIT records",monitorTopicUrl("NIIT / investment income")],["Social Security and payroll records",monitorTopicUrl("Social Security / payroll")],["IRS NIIT guidance","https://www.irs.gov/taxtopics/tc559"]],
  "Retirement and pensions":[["View foreign-tax/pension records",monitorTopicUrl("Foreign tax / pensions")],["Retirees by jurisdiction","retirees.html"]],
  "International agreements":[["View foreign-tax/treaty records",monitorTopicUrl("Foreign tax / pensions")],["IRS treaty texts","https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z"],["SSA agreements","https://secure.ssa.gov/poms.NSF/lnx/0201701005"]],
  "Judicial and policy developments":[["View legislative records","monitor.html#tracked-records"],["U.S. Tax Court opinions","https://ustaxcourt.gov/find-an-opinion/"],["Federal Register","https://www.govinfo.gov/app/collection/FR"]]
};
const renderTopicLinks=t=>(topicLinks[t.title]||[["View monitoring records","monitor.html#tracked-records"]]).map(([label,url])=>'<a href="'+esc(url)+'"'+(url.startsWith("https:")?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+' →</a>').join("");
// Trend profiles are editorial explanations, separate from automated record screening.
function focusRenderedFragment(element){
  if(!element)return;
  // Wait until both asynchronously generated sections have been laid out.
  const move=()=>{
    if(element.matches?.("details"))element.open=true;
    const target=element.matches?.("details")?element.querySelector("summary")||element:element;
    if(!target.matches?.("summary,[tabindex]"))target.tabIndex=-1;
    target.focus?.({preventScroll:true});
    const mast=document.querySelector("header");
    if(typeof window!=="undefined"&&element.getBoundingClientRect&&mast?.getBoundingClientRect){
      const sticky=["sticky","fixed"].includes(getComputedStyle(mast).position);
      const top=window.scrollY+element.getBoundingClientRect().top-(sticky?mast.getBoundingClientRect().height:0)-10;
      window.scrollTo({top:Math.max(0,top),behavior:"auto"});
    }else element.scrollIntoView?.({block:"start"});
  };
  if(typeof requestAnimationFrame==="function")requestAnimationFrame(move);else move();
}
function renderTrends(entries) {
  $("#legislativeTrends").innerHTML=entries.map(t=>`<details class="trend-card compact-disclosure" id="trend-${esc(t.id)}">
    <summary><h3 class="compact-disclosure-label">${esc(t.title)}</h3></summary>
    <div class="trend-content compact-disclosure-body"><p class="trend-financial">${esc(t.financial)}</p><p class="trend-watch"><strong>What the monitor screens:</strong> ${esc(t.watch)}</p>
      <div class="trend-pair"><div class="trend-cbt"><h4>Remain on CBT</h4><p>${esc(t.cbt)}</p></div><div class="trend-rbt"><h4>Elect RBT (proposed)</h4><p>${esc(t.rbt)}</p></div></div>
      <p class="trend-example"><strong>Example or legislative signal:</strong> ${esc(t.example)}</p>
      <details class="watch-provision compact-disclosure"><summary><span class="compact-disclosure-label">Primary sources and related analysis</span></summary><div class="compact-disclosure-body">
        <ul>${t.references.map(r=>`<li>${researchSourceLink(r.label,r.url)}</li>`).join("")}</ul>
        <ul>${t.relatedImpactIds.map(id=>`<li><a href="#watch-${esc(id)}">${esc(data.impactWatch.find(x=>x.id===id)?.title||id)} ↓</a></li>`).join("")}</ul>
      </div></details>
      <p class="trend-links"><a href="${esc(monitorTopicUrl(t.category))}">View screened legislative records →</a></p>
    </div></details>`).join("");
  const hash=globalThis.location?.hash?.slice(1);
  if(hash&&/^trend-[a-z-]+$/.test(hash)){
    const el=document.getElementById?.(hash);
    if(el)focusRenderedFragment(el);
  }
}
// Each topic separates the reviewed proposal, an illustrative scenario, practical consequences and neutral monitoring questions.
function renderImpactWatch(entries) {
  const navLabels={
    "retirement-income":"Retirement income","eligibility":"Eligibility & emergency travel",
    "departure-tax":"Departure tax & grandfathering","foreign-plans":"Foreign pension plans & trusts",
    "niit":"NIIT & new surtaxes","double-tax":"Treaties & double taxation","banking":"Bank access, FATCA & FBAR",
    "payroll":"Social Security contributions","compliance":"Election costs & penalties","employment":"Employment & business income",
    "us-income":"U.S. investments & property","foreign-business":"Foreign assets & re-entry","estate-tax":"Estate, gift & state taxes"
  };
  if($("#watchJump")) $("#watchJump").innerHTML=entries.map(w=>`<a href="#watch-${esc(w.id)}">${esc(navLabels[w.id]||w.title)} <span aria-hidden="true">↓</span></a>`).join("");
  $("#impactWatch").innerHTML=entries.map(w=>`
    <article class="watch-impact" id="watch-${esc(w.id)}" aria-labelledby="watch-title-${esc(w.id)}">
      <div class="watch-impact-top">
        <span class="watch-priority">${esc(w.priority)}</span>
        <h3 id="watch-title-${esc(w.id)}">${esc(w.title)}</h3>
        <p class="watch-affected"><strong>Who is affected:</strong> ${esc(w.affected)}</p>
      </div>
      <div class="watch-impact-body">
        <div class="watch-problem"><h4>Potential problems in the legislation</h4>
          ${w.problem.map(p=>`<p>${esc(p)}</p>`).join("")}
        </div>
        <aside class="watch-case"><h4>Illustrative scenario</h4>
          <p>${esc(w.example)}</p>
          <div class="watch-consequence"><h4>Practical consequence</h4><p>${esc(w.consequence)}</p></div>
        </aside>
      </div>
      <details class="watch-provision watch-monitoring compact-disclosure"><summary><span class="compact-disclosure-label">What to monitor in future legislation</span></summary><div class="compact-disclosure-body">
        <ul>${w.watch.map(item=>`<li>${esc(item)}</li>`).join("")}</ul>
      </div></details>
      <details class="watch-provision compact-disclosure"><summary><span class="compact-disclosure-label">Statutory references and related analysis</span></summary><div class="compact-disclosure-body">
        <p>${esc(w.current)}</p>
        ${w.references.length?`<ul class="scope-issue-links">${w.references.map(r=>`<li>${researchSourceLink(r.label,r.url)}</li>`).join("")}</ul>`:""}
        ${w.issueIds.length?`<ul class="scope-issue-links">${w.issueIds.map(id=>`<li><a href="issues.html#${esc(id)}">${esc(data.issues.find(x=>x.id===id)?.title||id)}</a></li>`).join("")}</ul>`:""}
      </div></details>
      <div class="watch-impact-links">
        <a class="watch-records" href="${esc(monitorTopicUrl(w.category))}">View related legislative records →</a>
        ${w.category==="Foreign tax / pensions"?'<a class="watch-issue" href="retirees.html">Compare jurisdictions →</a>':""}
        <a href="assessment.html">Assess your situation →</a>
        <a class="watch-return" href="#watch-topics">Return to topics ↑</a>
      </div>
    </article>`).join("");
  const id=globalThis.location?.hash?.slice(1);
  // Preserve previously shared amendment bookmarks by opening their impact topic.
  const legacy=id?.match(/^amend-([a-z-]+)-\d+$/);
  const target=legacy?"watch-"+legacy[1]:id;
  if(target&&/^watch-[a-z-]+$/.test(target)){
    const item=document.getElementById?.(target);
    if(item){
      if(legacy) globalThis.history?.replaceState?.(null,"","#"+target);
      focusRenderedFragment(item);
    }
  }
}
async function boot() {
  const response = await fetch(new URL("../data/research.json", import.meta.url), {cache:"no-cache"});
  if (!response.ok) throw new Error("Research file unavailable");
  data = await response.json();
  if (!Array.isArray(data.issues) || !Array.isArray(data.topics) || !Array.isArray(data.researchActivity) || !Array.isArray(data.legislativeEvents)) throw new Error("Unexpected dataset format");
  if($("#snapshotLabel")) $("#snapshotLabel").textContent = "Research snapshot · "+fmtDate(data.snapshot);
  if($("#researchActivity")) $("#researchActivity").innerHTML = timeline(data.researchActivity);
  if($("#legislativeEvents")) $("#legislativeEvents").innerHTML = data.legislativeEvents.length
    ? '<div class="timeline">'+[...data.legislativeEvents].sort((a,b)=>b.date.localeCompare(a.date)).map(officialEvent).join("")+'</div>'
    : '<p>No verified congressional actions have been entered in this dataset.</p>';
  if($("#legislativeTrends")) renderTrends(data.legislativeTrends||[]);
  if($("#impactWatch")) renderImpactWatch(data.impactWatch||[]);
  if($("#topics")) $("#topics").innerHTML = data.topics.map(t=>`<article class="topic"><span class="tag">${esc(t.tag)}</span><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p><div class="topic-links">${renderTopicLinks(t)}</div></article>`).join("");
  document.querySelectorAll("#issues [data-filter]").forEach(button=>button.addEventListener("click",()=>{
    selected=button.dataset.filter;
    document.querySelectorAll("#issues [data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===button)));
    render();
  }));
  if($("#search")) $("#search").addEventListener("input",render);
  if($("#download")) $("#download").disabled=false;
  if($("#download")) $("#download").addEventListener("click",()=>{
    const a=document.createElement("a");
    const blobUrl=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+"\n"],{type:"application/json"}));
    a.href=blobUrl;a.download="rbt-watch-research.json";a.click();setTimeout(()=>URL.revokeObjectURL(blobUrl),1000);
  });
  if($("#issuesList")) {render();const id=globalThis.location?.hash?.slice(1);if(id&&/^RBT-\d+$/.test(id)){const item=document.getElementById?.(id);if(item)focusRenderedFragment(item);}}
}
boot().catch(error=>{
  console.error(error);
  if($("#dataStatus")) $("#dataStatus").textContent="Research data could not load.";
  if($("#issuesList")) $("#issuesList").innerHTML='<div class="empty">Try reloading the page, or <a class="snapshot-link" href="data/research.json">open the research dataset directly</a>.</div>';
  if($("#legislativeEvents")) $("#legislativeEvents").textContent="Research data unavailable.";
  if($("#legislativeTrends")) $("#legislativeTrends").textContent="Trend explanations could not load. Open the research dataset or live monitor.";
  if($("#impactWatch")) $("#impactWatch").innerHTML='<p class="empty">Potential legislative impacts could not load. <a href="data/research.json">Open the research dataset directly.</a></p>';
});
const allowedHosts = new Set(["apnews.com","www.congress.gov","congress.gov","www.govinfo.gov","govinfo.gov","www.whitehouse.gov","www.taxpayeradvocate.irs.gov"]);
// These Congress.gov XML titles cite earlier Congresses. Preserve the raw
// observations in monitor.json and show the equivalent 119th Congress print.
const officialPrint=new Map([
  [
    "https://www.congress.gov/119/bills/hr4346/BILLS-119hr4346rh.xml",
    "https://www.govinfo.gov/content/pkg/BILLS-119hr4346rh/html/BILLS-119hr4346rh.htm"
  ],
  [
    "https://www.congress.gov/119/bills/hr8463/BILLS-119hr8463rh.xml",
    "https://www.govinfo.gov/content/pkg/BILLS-119hr8463rh/html/BILLS-119hr8463rh.htm"
  ],
  [
    "https://www.congress.gov/119/bills/hr8463/BILLS-119hr8463rds.xml",
    "https://www.govinfo.gov/content/pkg/BILLS-119hr8463rds/html/BILLS-119hr8463rds.htm"
  ]
]);
// Keep Congress.gov as the canonical record. Offer GPO's public copy alongside it.
function alternateRecord(url){
  if(url.hostname!=="www.congress.gov")return "";
  const bill=url.pathname.match(/^\/bill\/(11[89])th-congress\/(house-bill|senate-bill|house-resolution)\/(\d+)$/);
  const amendment=url.pathname.match(/^\/amendment\/119th-congress\/senate-amendment\/(709[5-9]|7143)$/);
  let href,label;
  if(bill){
    const [,congress,kind,number]=bill;
    const type={"house-bill":"hr","senate-bill":"s","house-resolution":"hres"}[kind];
    href="https://www.govinfo.gov/bulkdata/BILLSTATUS/"+congress+"/"+type+"/BILLSTATUS-"+congress+type+number+".xml";
    label="GovInfo status (XML)";
  }else if(amendment){
    href=amendment[1]==="7143"?"https://www.govinfo.gov/content/pkg/CREC-2026-12-18/pdf/CREC-2026-12-18-senate.pdf#page=55":"https://www.govinfo.gov/content/pkg/CREC-2026-12-15/html/CREC-2026-12-15-pt1-PgS6552-2.htm";
    label=amendment[1]==="7143"?"Congressional Record (PDF, p. S6755)":"Congressional Record (pp. S6552–59)";
  }else return "";
  return ' · <a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
}
function sourceLink(raw,label="Official source ↗") {
  raw=officialPrint.get(raw)||raw;
  try {
    const u=new URL(raw);
    if(u.protocol==="https:"&&allowedHosts.has(u.hostname)&&!u.username&&!u.password) return `<a href="${esc(u.href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`+alternateRecord(u);
  } catch {}
  return "";
}
const friendlyTime=s=>s?new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeStyle:"short",timeZone:"UTC"}).format(new Date(s))+" UTC":"Not yet";
function loadMonitor(){
  return fetch(new URL("../data/monitor.json",import.meta.url),{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("Unavailable");return r.json()}).then(m=>{
    if(m.schemaVersion!==1||!m.records||!Array.isArray(m.events))throw new Error("Invalid monitor format");
    const coverage=m.coverage,stats=coverage?.statistics;
    const through=coverage?.through;
    const lag=through?Math.max(0,Math.floor((Date.now()-Date.parse(through))/3600000)):null;
    const stale=lag===null||lag>=6;
    const pendingCount=m.pendingText&&!m.retryInventoryPending?Object.keys(m.pendingText).length:null;
    const coverageLabel=through?'<p><strong>Incremental screening through:</strong> '+esc(friendlyTime(through))+(lag!==null?' · '+lag+' hours behind current time':'')+'. This is the discovery window cutoff, not a guarantee that all texts were available. Later separately tracked records can appear below.</p>':'<p>Incremental screening coverage has not yet been established.</p>';
    const retryLabels={"no-version-listed":"No version listed","lookup-failed":"Source lookup incomplete","retrieval-failed":"Text retrieval failed","pdf-only":"PDF listed without readable text","no-supported-format":"No supported format","law-text-pending":"Public-law text pending","unknown":"Unclassified"};
    const reasons=Object.values(m.pendingText||{}).map(gap=>{
      const codes=gap.unavailableText.map(v=>v.reason||"unknown");
      return ["retrieval-failed","lookup-failed","pdf-only","no-supported-format","law-text-pending","no-version-listed"].find(code=>codes.includes(code))||"unknown";
    });
    const retrySummary=Object.entries(retryLabels).map(([k,label])=>[label,reasons.filter(v=>v===k).length]).filter(([,n])=>n).map(([label,n])=>label+": "+n).join(" · ");
    const lawRows=Object.entries(m.pendingText||{}).map(([key,gap])=>{
      const c=gap.checks, enrolled=c?.enrolledTexts?.[0];
      const law=/^PLAW-(\d+)publ(\d+)$/.exec(c?.lawPackage||"");
      const bill=/^bill\/(\d+)\/(hr|s|hjres|sjres)\/(\d+)$/.exec(key);
      if(!law||!bill||law[1]!==bill[1]||!enrolled||!gap.unavailableText.some(v=>v.reason==="law-text-pending"))return "";
      const id=({hr:"H.R.",s:"S.",hjres:"H.J. Res.",sjres:"S.J. Res."})[bill[2]]+" "+bill[3];
      const link="https://www.govinfo.gov/app/details/BILLS-"+bill.slice(1).join("")+"enr";
      return '<li><strong>Pub. L. No. '+law[1]+'-'+law[2]+' ('+id+')</strong> · '+esc(c.billTitle)+'<br>'+sourceLink(link,id+" on GovInfo ↗")+' · '+sourceLink(enrolled.url,id+" screened text ↗")+' · Checked '+esc(friendlyTime(gap.lastAttemptAt))+'</li>';
    }).join("");
    const lawPanel=lawRows?'<details class="compact-disclosure"><summary><span class="compact-disclosure-label">Enrolled texts screened while slip laws are pending</span></summary><div class="compact-disclosure-body"><p>The monitor screened the final bills Congress sent to the President. It will check the separately published public laws when the files become available.</p><ul>'+lawRows+'</ul></div></details>':"";
    const missingRows=Object.entries(m.pendingText||{}).sort(([a],[b])=>a.localeCompare(b,"en",{numeric:true})).map(([key,gap])=>{
      const entry=gap.unavailableText.find(v=>v.type==="No text version located");
      if(!entry||!gap.checks?.directFiles)return "";
      const [,congress,type,number]=key.split("/");
      const name=({hr:"H.R.",s:"S.",hres:"H.Res.",sres:"S.Res.",hjres:"H.J.Res.",sjres:"S.J.Res.",hconres:"H.Con.Res.",sconres:"S.Con.Res."})[type];
      const label=name+" "+number+" ("+congress+"th Congress)";
      return '<li>'+sourceLink(entry.sourceUrl,label+" ↗")+' · '+esc(gap.checks.billTitle)+'<br>'+esc(retryLabels[entry.reason]||"Check incomplete")+' · Checked '+esc(friendlyTime(gap.lastAttemptAt))+'</li>';
    }).join("");
    const missingPanel=missingRows?'<details id="text-checks" class="compact-disclosure"><summary><span class="compact-disclosure-label">Bills and resolutions awaiting text</span></summary><div class="compact-disclosure-body"><p>The monitor checks Congress.gov and GovInfo for each measure, including direct links to introduced texts. A title or referral alone does not establish what the bill would do. The downloadable data records each file check.</p><ul>'+missingRows+'</ul></div></details>':"";
    const gaps=lawPanel+missingPanel+(pendingCount===null?(stats?.recordsWithUnavailableText?'<p><strong>Text gaps:</strong> '+esc(stats.recordsWithUnavailableText)+' records lacked text in the last completed screening pass; the full retry backlog has not yet been inventoried.</p>':''):(pendingCount?'<p><strong>Outstanding text retries:</strong> '+esc(pendingCount)+' records with at least one outstanding text version. '+esc(retrySummary)+'. A missing listing can reflect publication or indexing delays. The monitor retries these records automatically.</p>':'<p>No pending text retries recorded. Delayed indexing and out-of-window records remain limitations.</p>'));
    const attempt=m.lastAttempt;
    const summary=coverage?'<p>Last successful window check: '+esc(friendlyTime(m.lastSuccessfulCheck))+'</p><p>Last completed discovery window: '+esc(friendlyTime(coverage.from))+' – '+esc(friendlyTime(coverage.through))+'</p><p>Last completed screening pass, including date-window discoveries, tracked records and retries: '+esc(stats.billRecordsScreened)+' bill records and '+esc(stats.amendmentRecordsScreened)+' amendment records screened · '+esc(stats.textVersionsScreened)+' text versions checked · '+esc(stats.recordsWithUnavailableText)+' records had at least one text gap in that pass.</p>':'';
    if($("#monitorState")) $("#monitorState").innerHTML=attempt?.status==="incomplete"?`<div class="monitor-state pending"><strong>Latest source check incomplete</strong><p>Attempted: ${esc(friendlyTime(attempt.checkedAt))} · ${esc(attempt.errorCount)} collection issue(s). Previously verified observations and any completed checkpoints are shown below. Coverage cursor unchanged for the failed window.</p>${coverageLabel}${gaps}${summary}<details class="compact-disclosure"><summary><span class="compact-disclosure-label">Source coverage limitations</span></summary><div class="compact-disclosure-body"><ul>${(attempt.errors||[]).map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div></details></div>`:coverage?`<div class="monitor-state ${stale||coverage.catchingUp||pendingCount||stats?.recordsWithUnavailableText?"pending":""}"><strong>${stale?"Screening incomplete — coverage behind":coverage.catchingUp?"Screening catching up":pendingCount||stats?.recordsWithUnavailableText?"Screening current — official text gaps remain":"Source window screening current"}</strong>${coverageLabel}${gaps}${summary}</div>`:
    '<div class="monitor-state pending"><strong>Awaiting first successful API check</strong><p>The website is live. No automated source observations have been verified yet.</p></div>';
    const house=m.records["bill/119/hr/11496"], senate=m.records["bill/119/s/5999"];
    const officialStatus=r=>r?'<strong>'+esc(r.identifier)+'</strong> · '+esc(r.latestAction?.date||"Date unavailable")+' · '+esc(r.latestAction?.text||"Action unavailable")+' · '+sourceLink(r.sourceUrl,"Congress.gov record ↗")+' · '+r.textVersions.length+' official text version(s) screened.':"";
    const verifiedSections=v=>v.houseBodyComparison?.status==="normalized-match";
    const referenceOK=house?.textVersions?.some(verifiedSections);
    const senateMatch=referenceOK&&senate?.textVersions?.some(verifiedSections);
    const senateDifference=referenceOK&&senate?.textVersions?.some(v=>v.houseBodyComparison?.status==="section-fingerprint-difference-review-required");
    const senateComparison=!senate?.textVersions?.length?"Official Senate text not retrieved; statutory equivalence remains unverified.":!referenceOK?"House reference self-match not established; automated Senate equivalence results are inconclusive until the reference comparison succeeds.":senateMatch?"A retrieved Senate text version matches all five normalized House statutory sections; verify date and source before reliance.":senateDifference?"Automated screening found differences. See the reviewed comparison of the introduced texts on the Legislation page.":"Comparison inconclusive; formatting, headings or text retrieval prevent a verified comparison.";
    if($("#candidateStatus")) $("#candidateStatus").innerHTML=(house?'<p>'+officialStatus(house)+'</p>':'<p>H.R. 11496 introduced text independently verified via GPO; monitor record unavailable.</p>')+(senate?'<p>'+officialStatus(senate)+'</p><p>'+esc(senateComparison)+'</p>':'<p>The monitor record is unavailable. See the official Senate text comparison on the Legislation page.</p>');
    if($("#senateStatus")&&senate) $("#senateStatus").innerHTML='<p>'+officialStatus(senate)+'</p><p>'+esc(senateComparison)+'</p>';
    if(!$("#monitorRecords"))return;
    const pinned=new Set(["bill/118/hr/10468","bill/119/hr/11496","bill/119/s/5999","bill/119/s/5922","bill/119/hr/11373"]);
    const contextual=v=>{
      const c=v.context||v.phrase||"";
      return /(?:26\s*U\.?\s*S\.?\s*C\.?|(?:section|§)\s*\d+[a-z]?(?:\s*\([a-z0-9]+\))*\s+of\s+(?:the\s+)?(?:internal revenue code|title\s+26)|residence[- ]based (?:income )?tax|citizenship[- ]based tax|americans? abroad|nonresident citizens?|foreign (?:bank and financial account|tax credit|pension|retirement plan|income tax|financial institution|information return)|double taxation|net investment income|contribution and benefit base|self[- ]employment (?:tax|income)|payroll tax|social security (?:benefits|tax|financ|trust fund)|\bFATCA\b|\bFBAR\b)/i.test(c);
    };
    const relevant=r=>pinned.has(r.id)||!r.id||(r.screeningVersion>=2?r.topics.length>0:[...(r.metadataMatches||[]),...r.textVersions.flatMap(v=>v.matches||[])].some(contextual));
    const items=Object.values(m.records).sort((a,b)=>(b.latestAction?.date||b.introducedDate||"").localeCompare(a.latestAction?.date||a.introducedDate||""));
    // Enrolled versions often lack a date. Prefer them over dated earlier versions.
    const latestVersions=r=>{
      const versions=r.textVersions||[];
      const enrolled=versions.filter(v=>/enrolled bill|enr$/i.test(v.type||""));
      if(enrolled.length)return enrolled;
      const date=versions.map(v=>v.date).filter(Boolean).sort().at(-1);
      return date?versions.filter(v=>v.date===date):versions.length===1?versions:[];
    };
    const matchClass=(r,t)=>{
      const matches=v=>v.matches.some(x=>x.topic===t);
      if(latestVersions(r).some(matches))return "Latest text";
      if(r.textVersions.some(matches))return latestVersions(r).length && (latestVersions(r).some(v=>/enrolled bill|enr$/i.test(v.type||""))||r.textVersions.filter(matches).every(v=>v.date))?"Historical only":"Version unclear";
      return "Other screening";
    };
    const topicNames={};
    if($("#trendSignals")) {
      // Count distinct official records, not keyword hits, text versions or duplicated actions.
      // A category count is a navigation aid, never proof of an increasing policy trend.
      const screened=items.filter(relevant);
      const labels={"RBT / CBT":"Worldwide income and RBT eligibility","FATCA / FBAR":"Banking and reporting","NIIT / investment income":"Investment surtaxes","Social Security / payroll":"Social Security and payroll","Foreign tax / pensions":"Pensions and double taxation","Capital gains / asset transfers":"Asset sales and currency","Foreign business / investments":"Foreign funds and businesses","Households / estate and gift":"Households and inheritance"};
      Object.assign(topicNames,labels);
      $("#trendSignals").innerHTML=`<p class="panel-note">Select a topic to see its screened records, including earlier versions. Latest text means the enrolled version or the latest dated text on file. Historical matches occur only in earlier versions. Other screening includes metadata and tracked topics. Counts indicate review candidates, not confirmed trends or changes in law. ${m.screeningVersion>=3?"Expanded screening applies to records checked under the new rules; older records may retain earlier classifications.":"Expanded screening is configured; this snapshot predates it."} See the coverage status above.</p><div class="trend-signals">${monitorCategories.map(t=>{const candidates=screened.filter(r=>r.topics.includes(t));const n=candidates.length;const latest=candidates.map(r=>r.latestAction?.date).filter(Boolean).sort().at(-1);return `<a href="${esc(monitorTopicUrl(t))}"><span>${esc(labels[t]||t)}</span><small>${n?n+" screened "+(n===1?"record":"records"):"No stored matches yet"}</small>${n?`<small>${["Latest text","Historical only","Version unclear","Other screening"].map(k=>[k,candidates.filter(r=>matchClass(r,t)===k).length]).filter(([k,num])=>num||k==="Latest text").map(([k,num])=>k+": "+num).join(" · ")}</small>`:""}${latest?`<small>Latest recorded action: ${esc(latest)}</small>`:""}</a>`;}).join("")}</div>`;
    }
    const events=m.events.filter(e=>m.records[e.recordId]&&relevant(m.records[e.recordId])).slice(0,20);
    const reviewed=(m.reviewedEvents||[]).filter(e=>e.kind==="verified-enactment"&&m.records[e.recordId]&&relevant(m.records[e.recordId])).map(e=>`<article class="monitor-event"><time>White House announcement · ${esc(e.sourceDate)}</time><h4>${esc(e.title)}</h4><p>${esc(e.description)}</p>${sourceLink(e.sourceUrl,"White House ↗")} · ${sourceLink(e.additionalSourceUrl,e.recordId==="bill/119/hr/4584"?"Enrolled § 16 ↗":"National Taxpayer Advocate ↗")}</article>`).join("");
    $("#monitorEvents").innerHTML=reviewed+(events.length?events.map(e=>`<article class="monitor-event"><time>Observed ${esc(friendlyTime(e.observedAt))} ${e.sourceDate?" · source date "+esc(e.sourceDate):""}</time><h4>${esc(e.title)}</h4><p>${esc(e.kind==="first-observed"?"First observation":e.kind==="official-action"?"Official action":"Text version")} · ${esc(e.description)}</p>${e.previous?.text?`<p>Previous recorded action: ${esc(e.previous.text)}</p>`:""}${sourceLink(e.sourceUrl)}</article>`).join(""):'<p>No source observations available yet.</p>');
    let shown=15;
    let topic="";
    const readTopic=()=>new URLSearchParams(globalThis.location?.search||"").get("topic")||"";
    const renderMonitorRecords=(append=false)=>{
      const term=$("#monitorSearch").value.trim().toLowerCase();
      const category=monitorCategories.find(t=>t.toLowerCase()===term);
      const found=items.filter(r=>(!topic||r.topics.includes(topic))&&($("#monitorAll")?.checked||relevant(r))&&(category?r.topics.includes(category):JSON.stringify(r).toLowerCase().includes(term)));
      $("#monitorCount").textContent=`${Math.min(shown,found.length)} of ${found.length} tracked records`;
      const records=$("#monitorRecords");
      const offset=append?records.querySelectorAll(".monitor-record").length:0;
      const markup=found.slice(offset,shown).map(r=>`<details class="monitor-record compact-disclosure"><summary><span class="compact-disclosure-label">${esc(r.identifier)} · ${esc(r.title)}</span></summary><div class="compact-disclosure-body"><p class="monitor-record-topics">${r.topics.map(t=>`<span class="pill review">${esc(t)} · ${matchClass(r,t)}</span>`).join("")}</p>${r.verifiedEnactment&&r.id!=="bill/119/hr/11373"?`<p><strong>Enacted.</strong> ${esc(r.verifiedEnactment.description)} ${sourceLink(r.verifiedEnactment.sourceUrl,"White House ↗")} · ${sourceLink(r.verifiedEnactment.additionalSourceUrl,"Enrolled text ↗")}</p>`:""}${r.reportedSigning?`<p>${esc(r.reportedSigning.description)} ${sourceLink(r.reportedSigning.sourceUrl,"AP report ↗")}</p>`:""}${r.id==="bill/119/hr/11373"?'<p><strong>Reviewed legal status: Enacted.</strong> <a href="#review-overseas">Signing confirmation and effective dates ↑</a>. The collected congressional action below can lag the independent confirmation.</p>':""}<p><strong>Latest collected congressional action:</strong> ${esc(r.latestAction?.date||"Date unavailable")} · ${esc(r.latestAction?.text||"Action unavailable")}</p>${sourceLink(r.sourceUrl)}<p><strong>Screened text versions:</strong> ${r.textVersions.length}; ${r.unavailableText.length} unavailable.</p><ul>${r.textVersions.filter(v=>v.matches.length).slice(-5).reverse().map(v=>`<li>${latestVersions(r).includes(v)?"Latest text":latestVersions(r).length?"Historical":"Undated"} · ${esc(v.type)}${v.date?" · "+esc(v.date):""}: ${v.matches.map(x=>esc(x.phrase)).join("; ")} · ${sourceLink(v.url,"Read text ↗")}</li>`).join("")}</ul><p>Automated screening flags candidates; read reviewed developments above for confirmed statutory analysis. <a href="sources.html#trends">Compare potential CBT and RBT financial exposure →</a></p></div></details>`).join("");
      if(append&&markup){
        records.insertAdjacentHTML("beforeend",markup);
        const added=records.querySelectorAll(".monitor-record>summary")[offset];
        if(added){added.focus({preventScroll:true});added.scrollIntoView({block:"start"});}
      } else if(!append) records.innerHTML=markup||'<p>No matching records in the available snapshot. Review source coverage before inferring that no legislation exists.</p>';
      $("#monitorMore").hidden=shown>=found.length;
    };
    $("#monitorSearch").addEventListener("input",()=>{shown=15;renderMonitorRecords()});
    $("#monitorAll")?.addEventListener("change",()=>{shown=15;renderMonitorRecords()});
    $("#monitorMore").addEventListener("click",()=>{shown+=15;renderMonitorRecords(true)});
    const selectTopic=(value,move)=>{
      topic=monitorCategories.includes(value)?value:"";
      shown=15;
      $("#monitorSearch").value="";
      $("#monitorSearch").placeholder=topic?"Search within this topic":"Bill, topic, or text";
      $("#monitorAll").checked=false;
      $("#recordHeading").textContent=topic?topicNames[topic]:"Legislative screening candidates";
      $("#clearTopic").hidden=!topic;
      for(const a of document.querySelectorAll("#trendSignals .trend-signals a")){
        if(topic&&a.getAttribute("href")===monitorTopicUrl(topic))a.setAttribute("aria-current","true");
        else a.removeAttribute("aria-current");
      }
      renderMonitorRecords();
      if(move)focusRenderedFragment($("#recordHeading"));
    };
    const navigateTopic=value=>{
      const href=value?monitorTopicUrl(value):"monitor.html#tracked-records";
      if(value!==readTopic()||location.hash!=="#tracked-records")history.pushState(null,"",href);
      selectTopic(value,true);
    };
    $("#trendSignals")?.addEventListener("click",event=>{
      const link=event.target.closest?.(".trend-signals a");
      if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      const value=new URL(link.href).searchParams.get("topic");
      if(!monitorCategories.includes(value))return;
      event.preventDefault();
      navigateTopic(value);
    });
    $("#clearTopic").addEventListener("click",()=>navigateTopic(""));
    globalThis.addEventListener?.("popstate",()=>selectTopic(readTopic(),location.hash==="#tracked-records"));
    selectTopic(readTopic(),globalThis.location?.hash==="#tracked-records");
  }).catch(()=>{if($("#trendSignals"))$("#trendSignals").textContent="Screening snapshot unavailable; review the trend explanations in Sources & scope.";if($("#monitorState"))$("#monitorState").textContent="Monitoring snapshot unavailable. Reviewed research remains available independently.";else if($("#candidateStatus"))$("#candidateStatus").textContent="Automated record unavailable. The independently verified GPO House text remains available above.";});
}

if($("#monitorState")||$("#candidateStatus")||$("#senateStatus")) loadMonitor();
