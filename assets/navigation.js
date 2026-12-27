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
    toggle.hidden = !compact.matches;
    setOpen(false);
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
  document.addEventListener("click", event => {
    if (compact.matches && toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
})();
