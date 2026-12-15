/* =====================================================================
   theme.js: light / dark mode toggle.
   - Starts from the visitor's system setting (prefers-color-scheme)
   - Remembers their choice in localStorage
   - The first theme is set by the small script in <head>, so no flicker
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  function apply(theme, save) {
    root.setAttribute("data-theme", theme);
    toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (save) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked: still works for this visit */ }
    }
  }

  apply(root.getAttribute("data-theme") || "light", false);

  toggle.addEventListener("click", function () {
    apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  // Follow system changes until the visitor picks a theme themselves
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = function (e) {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) apply(e.matches ? "dark" : "light", false);
  };
  if (media.addEventListener) media.addEventListener("change", onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);

  // Turn on colour transitions only after the first paint
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("theme-ready"); }); });
});
