/* =====================================================================
   include.js: loads each section file into the page.
   ---------------------------------------------------------------------
   Every <div data-include="sections/xxx.html"> is replaced by the
   contents of that file. When all sections are in, the other scripts
   run through onSectionsLoaded(fn).

   Note: browsers block fetch() for pages opened straight from disk
   (file://). Run a local server instead: see README.md.
   ===================================================================== */
(function () {
  "use strict";

  const callbacks = [];
  let loaded = false;

  // Other scripts call this to run once every section is on the page
  window.onSectionsLoaded = function (fn) {
    if (loaded) fn();
    else callbacks.push(fn);
  };

  async function loadOne(placeholder) {
    const url = placeholder.getAttribute("data-include");
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      const tpl = document.createElement("template");
      tpl.innerHTML = (await res.text()).trim();
      placeholder.replaceWith(tpl.content);
    } catch (err) {
      placeholder.innerHTML =
        '<p class="include-error">Couldn’t load <code>' + url + "</code>. " +
        "Open this site through a local server (see README.md), not by double-clicking index.html.</p>";
      console.error("[include] " + url + ":", err);
    }
  }

  async function loadAll() {
    // Sections can include other sections, so repeat until none are left
    const next = () =>
      Array.from(document.querySelectorAll("[data-include]")).filter((el) => !el.querySelector(".include-error"));
    let pending = next();
    while (pending.length) {
      await Promise.all(pending.map(loadOne));
      pending = next();
    }
    loaded = true;
    document.documentElement.classList.add("sections-ready");
    callbacks.forEach((fn) => {
      try { fn(); } catch (e) { console.error(e); }
    });
    // Jump to #hash after the sections exist (e.g. a shared link to #work)
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) target.scrollIntoView();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loadAll);
  else loadAll();
})();
