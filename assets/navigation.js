// Progressive enhancement: without JavaScript, every navigation link remains visible.
(() => {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector("#main-navigation");
  if (!toggle || !nav) return;
  const compact = window.matchMedia("(max-width: 1000px)");
  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.hidden = compact.matches && !open;
    if (restoreFocus) toggle.focus();
  };
  const sync = () => {
    const active=document.activeElement, fromNav=nav.contains(active), fromToggle=active===toggle;
    toggle.hidden = !compact.matches;
    setOpen(false);
    if(compact.matches&&fromNav) toggle.focus({preventScroll:true});
    else if(!compact.matches&&fromToggle) (nav.querySelector('[aria-current="page"]')||nav.querySelector("a"))?.focus({preventScroll:true});
  };
  sync();
  if (compact.addEventListener) compact.addEventListener("change", sync);
  else compact.addListener(sync);
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && compact.matches && toggle.getAttribute("aria-expanded") === "true") {
      event.preventDefault();
      setOpen(false, true);
    }
  });
  // A disclosure is not a modal. Close it when keyboard focus travels beyond it.
  document.addEventListener("focusin", event => {
    if (compact.matches && toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) && event.target!==toggle) setOpen(false);
  });
  document.addEventListener("click", event => {
    if (compact.matches && toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  // Retain ordinary fragment URLs and browser history, but put keyboard focus
  // at the destination rather than leaving it on a link far above the content.
  const focusFragment=()=>{
    let id;
    try { id=decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if(!id)return;
    if(id==="top"){window.scrollTo({top:0,behavior:"auto"});document.querySelector(".brand")?.focus({preventScroll:true});return;}
    const target=document.getElementById(id);
    if(!target||target.closest("[hidden]"))return;
    for(let parent=target.parentElement;parent;parent=parent.parentElement)if(parent.matches("details:not([open])"))parent.open=true;
    if(target.matches("details"))target.open=true;
    const focusTarget=target.matches("details")?target.querySelector("summary")||target:target;
    if(!focusTarget.matches("a[href],button,input,select,textarea,summary,[tabindex]"))focusTarget.tabIndex=-1;
    focusTarget.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  };
  window.addEventListener("hashchange",focusFragment);
  document.addEventListener("click",event=>{
    const link=event.target.closest?.('a[href^="#"]');
    if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.target==="_blank"||link.hasAttribute("download"))return;
    let id;
    try{id=decodeURIComponent(link.hash.slice(1));}catch{return;}
    const target=document.getElementById(id);
    if(!target||target.closest("[hidden]"))return;
    // Native anchor scroll and delayed hashchange focus differ between engines.
    // Preserve the URL/history entry while making the focus transfer synchronous.
    event.preventDefault();
    if(location.hash!==link.hash)history.pushState(null,"",link.hash);
    focusFragment();
  });
  if(location.hash)requestAnimationFrame(focusFragment);
})();
