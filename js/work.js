/* =====================================================================
   work.js: project filter buttons.
   A button's data-filter must match a card's data-category.
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";
  const buttons = Array.from(document.querySelectorAll(".work__filter"));
  const cards = Array.from(document.querySelectorAll("#work-grid .project"));
  const count = document.getElementById("work-count");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.dataset.filter;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });

      let shown = 0;
      cards.forEach(function (card) {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        card.classList.add("is-visible"); // filtered cards skip the scroll fade
        if (show) {
          shown++;
          if (!reduce) {
            card.classList.remove("is-entering");
            void card.offsetWidth; // restart the animation
            card.classList.add("is-entering");
          }
        }
      });
      if (count) count.textContent = shown + (shown === 1 ? " project shown" : " projects shown");
    });
  });
});
