/* =====================================================================
   certificates.js: opens a certificate in the full-size viewer.
   Keyboard: Esc closes, left/right arrows switch certificates.
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";
  const viewer = document.getElementById("cert-viewer");
  const img = document.getElementById("cert-viewer-img");
  const title = document.getElementById("cert-viewer-title");
  const buttons = Array.from(document.querySelectorAll(".cert__open"));
  if (!viewer || !img || !buttons.length) return;

  let current = 0;
  let opener = null;

  function show(i) {
    current = (i + buttons.length) % buttons.length;
    const b = buttons[current];
    img.src = b.dataset.full;
    img.alt = "Certificate: " + b.dataset.title;
    title.textContent = b.dataset.title;
  }

  function open(i, btn) {
    opener = btn;
    show(i);
    if (typeof viewer.showModal === "function") viewer.showModal();
    else window.open(buttons[i].dataset.full, "_blank"); // very old browsers
    document.body.style.overflow = "hidden";
  }

  function close() { if (viewer.open) viewer.close(); }

  buttons.forEach(function (b, i) { b.addEventListener("click", function () { open(i, b); }); });
  document.getElementById("cert-close").addEventListener("click", close);
  document.getElementById("cert-prev").addEventListener("click", function () { show(current - 1); });
  document.getElementById("cert-next").addEventListener("click", function () { show(current + 1); });

  // Click on the dark backdrop closes the viewer
  viewer.addEventListener("click", function (e) { if (e.target === viewer) close(); });
  viewer.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
  viewer.addEventListener("close", function () {
    document.body.style.overflow = "";
    if (opener) opener.focus();
  });
});
