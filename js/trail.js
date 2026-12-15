/* =====================================================================
   trail.js: draws the winding trail as you scroll.
   - Builds a wavy SVG path that fits the exact height of the chapters
     (rebuilt whenever the layout changes size, so it always fits)
   - Fills the line up to the point you've scrolled to
   - Moves the little phone icon along the line
   - Lights up each chapter's dot when the line reaches it
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";
  const wrap = document.getElementById("trail-wrap");
  const svg = document.getElementById("trail");
  const base = document.getElementById("trail-base");
  const line = document.getElementById("trail-line");
  const rider = document.getElementById("trail-rider");
  if (!wrap || !svg || !base || !line) return;

  const chapters = Array.from(wrap.querySelectorAll(".chapter"));
  const WIDTH = 40;       // svg width in px (matches trail.css)
  const WAVE = 360;       // roughly one bend every 360px
  let length = 0;
  let height = 0;

  /* Build a smooth S-curve path from top to bottom */
  function build() {
    height = wrap.offsetHeight;
    const amp = window.innerWidth < 600 ? 9 : 14;
    const mid = WIDTH / 2;
    const n = Math.max(2, Math.round(height / WAVE));
    const seg = height / n;
    let d = "M" + mid + " 0";
    for (let i = 0; i < n; i++) {
      const y0 = i * seg;
      const x = mid + (i % 2 === 0 ? amp : -amp);
      d += " C" + x + " " + (y0 + seg / 3) + ", " + x + " " + (y0 + (2 * seg) / 3) + ", " + mid + " " + (y0 + seg);
    }
    svg.setAttribute("viewBox", "0 0 " + WIDTH + " " + height);
    svg.setAttribute("height", height);
    base.setAttribute("d", d);
    line.setAttribute("d", d);
    length = line.getTotalLength();
    line.style.strokeDasharray = length + " " + length;
    update();
  }

  /* Called on every scroll frame */
  function update() {
    const rect = wrap.getBoundingClientRect();
    // The tip of the line sits a bit below the middle of the screen
    const tip = window.innerHeight * 0.6 - rect.top;
    const p = Math.max(0, Math.min(1, tip / rect.height));
    line.style.strokeDashoffset = String(length * (1 - p));

    const pt = length ? line.getPointAtLength(length * p) : { x: WIDTH / 2, y: 0 };
    if (rider) {
      // SVG elements have no offsetLeft, so measure the line's x from the wrapper
      const svgX = svg.getBoundingClientRect().left - rect.left;
      rider.style.transform = "translate(" + (svgX + pt.x) + "px," + pt.y + "px)";
      rider.classList.toggle("is-on", p > 0.001 && p < 0.999);
    }

    chapters.forEach(function (ch) {
      const dot = ch.querySelector(".chapter__dot");
      const dotY = ch.offsetTop + (dot ? dot.offsetTop + dot.offsetHeight / 2 : 0);
      ch.classList.toggle("is-reached", pt.y >= dotY - 4);
    });
  }

  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }
  }, { passive: true });

  // Rebuild when anything changes size (window, fonts loading, images, filters)
  if ("ResizeObserver" in window) {
    let last = 0;
    new ResizeObserver(function () {
      if (Math.abs(wrap.offsetHeight - last) > 1) { last = wrap.offsetHeight; build(); }
    }).observe(wrap);
  }
  window.addEventListener("resize", build);
  build();
});
