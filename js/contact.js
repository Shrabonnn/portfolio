/* =====================================================================
   contact.js: copy-email button and the contact form.
   The form checks each field, then:
   - sends to Formspree if data-endpoint is set on the <form>
   - otherwise opens the visitor's email app with the message ready
   ===================================================================== */
onSectionsLoaded(function () {
  "use strict";

  /* ---- Copy email ---- */
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    const label = copyBtn.querySelector("span");
    copyBtn.addEventListener("click", async function () {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        label.textContent = "Copied";
      } catch (e) {
        label.textContent = "Press Ctrl+C";
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(document.getElementById("contact-email"));
        sel.removeAllRanges(); sel.addRange(range);
      }
      copyBtn.classList.add("is-done");
      setTimeout(function () { label.textContent = "Copy email"; copyBtn.classList.remove("is-done"); }, 2200);
    });
  }

  /* ---- Form ---- */
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  const submit = form.querySelector('[type="submit"]');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Enter your name (at least 2 characters)."; },
    email: function (v) { return emailRe.test(v.trim()) ? "" : "Enter a valid email, like name@example.com."; },
    message: function (v) { return v.trim().length >= 10 ? "" : "Write a message of at least 10 characters."; },
  };
  const fields = ["name", "email", "message"].map(function (n) { return form.elements[n]; });

  function check(input) {
    const msg = rules[input.name](input.value);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    document.getElementById(input.getAttribute("aria-describedby")).textContent = msg;
    return !msg;
  }

  fields.forEach(function (input) {
    input.addEventListener("blur", function () { if (input.value) check(input); });
    input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") check(input); });
  });

  function setStatus(text, kind) {
    status.textContent = text;
    status.className = "contact__status" + (kind ? " is-" + kind : "");
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    setStatus("", "");
    const ok = fields.map(check);
    if (ok.includes(false)) { fields[ok.indexOf(false)].focus(); return; }
    if (form.elements._gotcha.value) return; // spam bot

    const data = { name: fields[0].value.trim(), email: fields[1].value.trim(), message: fields[2].value.trim() };
    const endpoint = form.dataset.endpoint;
    const to = form.dataset.email;

    if (!endpoint) {
      const subject = encodeURIComponent("Portfolio enquiry from " + data.name);
      const body = encodeURIComponent(data.message + "\n\n" + data.name + " (" + data.email + ")");
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      setStatus("Your email app should open with the message ready to send.", "success");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      fields.forEach(function (f) { f.removeAttribute("aria-invalid"); });
      setStatus("Message sent. I'll reply within two working days.", "success");
    } catch (err) {
      setStatus("Message not sent. Check your connection and try again, or email " + to + ".", "error");
    } finally {
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });
});
