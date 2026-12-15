// Computers get the desktop layout: the page stays hidden until app.js has switched to it,
// otherwise the phone layout flashes up for a moment. Same device test as in app.js.
(() => {
  try {
    const v = new URLSearchParams(location.search).get("view") || sessionStorage.getItem("kb-view");
    const desk = !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
    if (desk && v !== "mobile") {
      document.documentElement.classList.add("kb-pre");
      setTimeout(() => document.documentElement.classList.remove("kb-pre"), 3000); // never stay hidden
    }
  } catch { /* storage blocked */ }
})();
