/* FutureFactor360 — shared behaviour: navigation, scroll reveal, forms, sign-in. */
(function () {
  var cfg = window.FF360_CONFIG || {};

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Footer year and contact email
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (!cfg.notifyEmail) return;
    el.textContent = cfg.notifyEmail;
    if (el.tagName === "A") el.href = "mailto:" + cfg.notifyEmail;
  });

  // Pre-select the interest on the demo form from ?interest=...
  var params = new URLSearchParams(location.search);
  var interest = params.get("interest");
  var interestField = document.querySelector("[name='interest']");
  if (interest && interestField) {
    var match = Array.prototype.find.call(interestField.options, function (o) { return o.value === interest; });
    if (!match) { match = new Option(interest, interest); interestField.add(match); }
    interestField.value = match.value;
  }

  function setStatus(form, kind, html) {
    var box = form.querySelector(".form-status");
    if (!box) return;
    box.className = "form-status " + kind;
    box.innerHTML = html;
    box.hidden = false;
    box.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function collect(form) {
    var data = {};
    new FormData(form).forEach(function (v, k) { if (k !== "company_website") data[k] = String(v).trim(); });
    return data;
  }

  var LABELS = { name: "Name", email: "Work email", company: "Company", role: "Role", phone: "Phone", country: "Country", interest: "Interested in", stage: "GCC stage", message: "Message" };

  function mailto(subject, data) {
    var lines = Object.keys(data).filter(function (k) { return data[k]; }).map(function (k) { return (LABELS[k] || k) + ": " + data[k]; });
    return "mailto:" + (cfg.notifyEmail || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  // Demo and contact forms
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.company_website && form.company_website.value) return; // spam trap
      var data = collect(form);
      var subject = (form.dataset.subject || "Website enquiry") + (data.company ? " — " + data.company : "");
      var btn = form.querySelector("[type='submit']");
      var done = form.dataset.success || "Thank you — we have your request and will be in touch shortly.";

      if (!cfg.formEndpoint) {
        location.href = mailto(subject, data);
        setStatus(form, "info", "Your email app should have opened with the request ready to send. If it didn't, write to us at <a href=\"mailto:" + cfg.notifyEmail + "\"><b>" + cfg.notifyEmail + "</b></a>.");
        return;
      }

      var payload = Object.assign({ _subject: subject, subject: subject, form: form.dataset.form, page: location.href }, data);
      if (cfg.formAccessKey) payload.access_key = cfg.formAccessKey;
      btn.disabled = true;
      var label = btn.innerHTML;
      btn.textContent = "Sending…";
      fetch(cfg.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); form.reset(); setStatus(form, "ok", done); })
        .catch(function () {
          setStatus(form, "err", "We couldn't send that just now. Please try again, or <a href=\"" + mailto(subject, data) + "\"><b>send it by email</b></a> instead.");
        })
        .then(function () { btn.disabled = false; btn.innerHTML = label; });
    });
  });

  // Sign-in (placeholder until the client portal is connected)
  var login = document.querySelector("form[data-login]");
  if (login) {
    login.addEventListener("submit", function (e) {
      if (cfg.loginEndpoint) { login.action = cfg.loginEndpoint; login.method = "post"; return; }
      e.preventDefault();
      if (cfg.loginRedirect) { location.href = cfg.loginRedirect; return; }
      setStatus(login, "info", "Client sign-in is being rolled out to early-access customers. <a href=\"demo.html\"><b>Request a demo</b></a> and we'll set up your access.");
    });
  }
})();

/* v2: scroll progress, staggered reveals, industries explorer */
(function () {
  var bar = document.createElement("div");
  bar.className = "progress-bar";
  document.body.appendChild(bar);
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Stagger siblings that reveal together
  document.querySelectorAll(".grid-3, .grid-2, .grid-4, .leaders, .acc-grid").forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (el, i) { el.style.setProperty("--i", i % 3); });
  });

  var ind = document.querySelector(".ind");
  if (ind) {
    var tabs = ind.querySelectorAll(".ind-tab");
    var panels = ind.querySelectorAll(".ind-panel");
    var current = 0, timer = null;
    function show(i) {
      current = i;
      tabs.forEach(function (t, n) { t.classList.toggle("active", n === i); t.setAttribute("aria-selected", String(n === i)); });
      panels.forEach(function (p, n) { p.classList.toggle("active", n === i); });
    }
    function auto() { timer = setInterval(function () { show((current + 1) % tabs.length); }, 7000); }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { clearInterval(timer); ind.classList.add("manual"); show(i); });
    });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto(); else ind.classList.add("manual");
  }
})();
