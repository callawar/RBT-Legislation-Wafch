// Progressive enhancement: without JavaScript, every navigation link remains visible.
(() => {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector("#main-navigation");
  if (!toggle || !nav) return;
  const compact = window.matchMedia("(max-width: 62.5em)");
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
  const mast = toggle.closest("header");
  const root = document.documentElement;
  // Measure the closed masthead; opening the menu must not change the
  // positioning mode. This also accommodates user font and spacing preferences.
  const resizeMast = () => {
    if(!mast || toggle.getAttribute("aria-expanded")==="true") return;
    const height=mast.getBoundingClientRect().height;
    root.style.setProperty("--mast-actual-height",Math.ceil(height)+"px");
    root.classList.toggle("mast-tall",height>Math.min(104,innerHeight*.25));
  };
  sync();
  resizeMast();
  if(typeof ResizeObserver!=="undefined"&&mast)new ResizeObserver(resizeMast).observe(mast);
  window.addEventListener("resize",resizeMast);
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
  // Browser auto-scrolling can place a newly focused control beneath the sticky
  // header. Move only genuinely obscured keyboard focus, not pointer input.
  document.addEventListener("focusin",event=>{
    const target=event.target;
    if(!mast||!target.closest("main")||!target.matches(":focus-visible"))return;
    requestAnimationFrame(()=>{
      if(document.activeElement!==target||getComputedStyle(mast).position!=="sticky")return;
      const rect=target.getBoundingClientRect(), bottom=mast.getBoundingClientRect().bottom;
      if(rect.top<bottom+4&&rect.bottom>0&&scrollY>0)
        window.scrollTo({top:Math.max(0,scrollY+rect.top-bottom-8),behavior:"instant"});
    });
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
