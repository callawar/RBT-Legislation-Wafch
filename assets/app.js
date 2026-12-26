const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const fmtDate = date => new Intl.DateTimeFormat("en-US", {year:"numeric",month:"short",day:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
let selected = "All";
let data;

function render() {
  const term = $("#search").value.trim().toLowerCase();
  const entries = data.issues.filter(item => (selected === "All" || item.category === selected) && Object.values(item).join(" ").toLowerCase().includes(term));
  $("#dataStatus").textContent = `${entries.length} of ${data.issues.length} issues`;
  $("#issuesList").innerHTML = entries.length ? entries.map(item =>
    `<details class="issue" id="${esc(item.id)}"><summary><div><div class="issue-top"><span class="pill ${item.priority === "high" ? "high" : "review"}">${item.priority === "high" ? "Priority" : "Review"}</span><span class="category">${esc(item.category)}</span></div><h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p></div><span class="arrow" aria-hidden="true">›</span></summary><div class="details"><dl><dt>Provision</dt><dd>${esc(item.section)}</dd><dt>Consequence</dt><dd>${esc(item.impact)}</dd><dt>Revision</dt><dd>${esc(item.recommendation)}</dd><dt>Record</dt><dd>${esc(item.id)} · ${esc(item.status)}</dd></dl></div></details>`
  ).join("") : '<div class="empty">No issues match your search. Try another term or select All issues.</div>';
}
function timeline(items) {
  return [...items].sort((a,b)=>b.date.localeCompare(a.date)).map(item =>
    `<article class="event"><time datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time><h4>${esc(item.title)}</h4><p>${esc(item.description)}</p></article>`
  ).join("");
}
function officialEvent(item) {
  const url = new URL(item.sourceUrl);
  if (url.protocol !== "https:") throw new Error("Invalid source protocol");
  return `<article class="event"><time datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time><h4>${esc(item.title)}</h4><p>${esc(item.description)}</p><p><strong>Legal status:</strong> ${esc(item.status)}</p><p><a class="snapshot-link" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">Official source ↗</a></p></article>`;
}
async function boot() {
  const response = await fetch(new URL("../data/research.json", import.meta.url), {cache:"no-cache"});
  if (!response.ok) throw new Error("Research file unavailable");
  data = await response.json();
  if (!Array.isArray(data.issues) || !Array.isArray(data.topics) || !Array.isArray(data.researchActivity) || !Array.isArray(data.legislativeEvents)) throw new Error("Unexpected dataset format");
  $("#snapshotLabel").textContent = "Research snapshot · "+fmtDate(data.snapshot);
  $("#issueCount").textContent = data.issues.length;
  $("#highCount").textContent = data.issues.filter(i=>i.priority==="high").length;
  $("#topicCount").textContent = data.topics.length;
  $("#researchActivity").innerHTML = timeline(data.researchActivity);
  $("#legislativeEvents").innerHTML = data.legislativeEvents.length
    ? '<div class="timeline">'+[...data.legislativeEvents].sort((a,b)=>b.date.localeCompare(a.date)).map(officialEvent).join("")+'</div>'
    : '<p>No verified congressional actions have been entered in this dataset.</p>';
  $("#topics").innerHTML = data.topics.map(t=>`<article class="topic"><span class="tag">${esc(t.tag)}</span><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p></article>`).join("");
  document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
    selected=button.dataset.filter;
    document.querySelectorAll(".filter").forEach(x=>x.setAttribute("aria-pressed",String(x===button)));
    render();
  }));
  $("#search").addEventListener("input",render);
  $("#download").disabled=false;
  $("#download").addEventListener("click",()=>{
    const a=document.createElement("a");
    const blobUrl=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+"\n"],{type:"application/json"}));
    a.href=blobUrl;a.download="rbt-watch-research.json";a.click();setTimeout(()=>URL.revokeObjectURL(blobUrl),1000);
  });
  render();
}
boot().catch(error=>{
  console.error(error);
  $("#dataStatus").textContent="Research data could not load.";
  $("#issuesList").innerHTML='<div class="empty">Try reloading the page, or <a class="snapshot-link" href="data/research.json">open the research dataset directly</a>.</div>';
  $("#legislativeEvents").textContent="Research data unavailable.";
});
