/* =====================================================================
   hero.js: typing animation of your roles.
   Edit the ROLES list to change the words.
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";
  const ROLES = [
    "Flutter developer",
    "mobile app engineer",
    "MVVM & clean-code fan",
    "REST API & Firebase builder",
  ];

  // Every element with data-typing shows the same rotating words
  // (the desktop line and the phone cover both use it)
  const els = Array.from(document.querySelectorAll("[data-typing]"));
  if (!els.length) return;
  const el = { set textContent(v) { els.forEach(function (e) { e.textContent = v; }); } };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    // No typing effect: swap the whole word every few seconds
    let i = 0;
    setInterval(function () { i = (i + 1) % ROLES.length; el.textContent = ROLES[i]; }, 3000);
    return;
  }

  let r = 0, c = ROLES[0].length, deleting = false;
  el.textContent = ROLES[0];
  function tick() {
    const word = ROLES[r];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = deleting ? 35 : 70;
    if (!deleting && c >= word.length) { deleting = true; delay = 1800; }
    else if (deleting && c <= 0) { deleting = false; r = (r + 1) % ROLES.length; delay = 300; }
    setTimeout(tick, delay);
  }
  setTimeout(function () { deleting = true; tick(); }, 2200);
});
