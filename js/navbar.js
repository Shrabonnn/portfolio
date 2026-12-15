/* =====================================================================
   navbar.js: mobile menu, active-section highlight, scroll progress,
   back-to-top button and the footer year.
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";
  const burger = document.getElementById("nav-burger");
  const menu = document.getElementById("nav-menu");
  const links = Array.from(document.querySelectorAll(".nav__links a"));
  const progress = document.getElementById("nav-progress");
  const toTop = document.getElementById("to-top");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
  }
  if (burger) burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
  links.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (menu && menu.classList.contains("is-open") && !menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });
  // Close the menu if the window grows past the mobile breakpoint
  window.matchMedia("(min-width: 1081px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });

  /* ---- Highlight the link of the section in view ---- */
  const sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      const on = a.getAttribute("href") === "#" + id && !a.classList.contains("nav__cta");
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  /* ---- On scroll: progress bar, active link, back-to-top ---- */
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    if (toTop) toTop.classList.toggle("is-visible", y > 700);

    // The active section is the last one whose top has passed 40% of the screen
    const line = window.innerHeight * 0.4;
    let current = "";
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s.id; });
    setActive(current);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
});
