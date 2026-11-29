(function () {
  "use strict";

  var TOPICS = [
    { icon: "wind", title: "Typhoon Preparedness", desc: "Prepare your home, supplies, and plans before a typhoon arrives.",
      before: ["Follow PAGASA and local advisories.", "Secure loose objects, charge phones and power banks, and know your evacuation center."],
      during: ["Stay indoors, away from windows.", "Leave right away if local authorities order an evacuation."],
      after: ["Wait for officials to say it is safe.", "Avoid floodwater and fallen power lines."] },
    { icon: "drop", title: "Flood Safety", desc: "Know your risk, your routes, and when to move to higher ground.",
      before: ["Learn whether your area is flood-prone.", "Move valuables and documents to higher places."],
      during: ["Move to higher ground early when told to evacuate.", "Never walk or drive through floodwater."],
      after: ["Avoid contaminated floodwater.", "Have flooded electrical items checked before using them."] },
    { icon: "quake", title: "Earthquake Safety", desc: "Learn what to do when the ground starts shaking.",
      before: ["Secure heavy furniture and shelves.", "Identify safe spots and exits at home, school, and work."],
      during: ["Drop, Cover, and Hold On.", "Stay away from windows and objects that can fall."],
      after: ["Expect aftershocks.", "Check for injuries and hazards, and leave damaged buildings."] },
    { icon: "flame", title: "Fire Safety", desc: "Prevent fires and know how to get out quickly.",
      before: ["Plan two ways out of each room if possible.", "Keep exits clear and cooking areas supervised."],
      during: ["Get out and stay low under smoke.", "Do not go back inside. Call for help from a safe place."],
      after: ["Stay out until authorities say it is safe.", "Seek medical help for burns or smoke inhalation."] },
    { icon: "mountain", title: "Landslide Preparedness", desc: "Recognize warning signs on slopes and act early.",
      before: ["Learn about hazard maps and advisories for your area.", "Watch for cracks, tilting trees, or new water seepage on slopes."],
      during: ["Evacuate early if told to.", "Move away from the slide path to stable, higher ground."],
      after: ["Stay away from the slide area, as more slides can follow.", "Report damaged utilities to authorities."] },
    { icon: "wave", title: "Tsunami and Storm Surge Safety", desc: "Know when to move inland or uphill, and do it quickly.",
      before: ["Find out if you live or work in a coastal hazard zone.", "Know the nearest high ground and evacuation routes."],
      during: ["After a strong, long earthquake near the coast or an official warning, move inland or uphill right away.", "Evacuate when storm surge warnings are issued."],
      after: ["Stay away from the coast until officials say it is safe.", "Waves can arrive more than once."] },
    { icon: "bolt", title: "Power Outage Preparedness", desc: "Stay safe and comfortable when electricity is interrupted.",
      before: ["Keep flashlights, batteries, and power banks ready.", "Plan for any medical devices that need power."],
      during: ["Use flashlights instead of candles.", "Keep refrigerator doors closed, and never run generators indoors."],
      after: ["Turn appliances back on gradually.", "Discard food you are unsure about."] },
    { icon: "sun", title: "Extreme Heat Safety", desc: "Protect yourself and others when temperatures are dangerously high.",
      before: ["Know the hottest times of day.", "Keep drinking water, light clothing, and shade or fans available."],
      during: ["Drink water regularly and rest in cool or shaded places.", "Avoid strenuous activity at midday, and never leave children or pets in vehicles."],
      after: ["Watch for signs of heat illness, such as confusion or fainting.", "Seek medical help if symptoms are severe."] }
  ];
  var KIT = [
    { name: "Water and Food", items: ["Drinking water (enough for at least 3 days)", "Ready-to-eat food", "Manual can opener and utensils", "Clean water containers", "Snacks and energy food"] },
    { name: "First Aid and Personal Needs", items: ["First-aid kit", "Prescription medicines", "Face masks and hand sanitizer", "Spare eyeglasses", "Whistle"] },
    { name: "Lighting and Communication", items: ["Flashlight", "Extra batteries", "Power bank", "Battery or crank radio", "Printed emergency contact list"] },
    { name: "Important Documents", items: ["Copies of IDs", "Medical and insurance records", "Copy of your family plan", "Some cash in small bills", "Waterproof pouch"] },
    { name: "Clothing and Hygiene", items: ["Change of clothes", "Raincoat or blanket", "Soap and toothbrush", "Sanitary items", "Towel and slippers"] },
    { name: "Special Household Needs", items: ["Items for infants and children", "Mobility aids or hearing batteries", "Pet food and carrier", "Backup supplies for medical devices", "Comfort items for children"] }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) {} return null; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function icon(id, cls) {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), u = document.createElementNS(ns, "use");
    s.setAttribute("class", "icon " + (cls || "")); s.setAttribute("aria-hidden", "true");
    u.setAttribute("href", "#i-" + id); s.appendChild(u); return s;
  }

  /* ---------- 2. NAVIGATION ---------- */
  var toggle = $(".nav-toggle"), menu = $("#menu");
  function setMenu(open) { menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var links = $$(".menu a[href^='#']");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["home", "prepare", "kit", "plan", "tips", "contacts"].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------- 3. TOPIC CARDS + DIALOG ---------- */
  var grid = $("#topic-grid"), dlg = $("#topic-dialog");
  TOPICS.forEach(function (t, i) {
    var card = el("article", "card");
    card.appendChild(icon(t.icon, "icon-lg"));
    card.appendChild(el("h3", "", t.title));
    card.appendChild(el("p", "", t.desc));
    var b = el("button", "link-btn", "Learn More");
    b.type = "button"; b.setAttribute("aria-haspopup", "dialog");
    b.addEventListener("click", function () { openTopic(i); });
    card.appendChild(b); grid.appendChild(card);
  });
  function openTopic(i) {
    var t = TOPICS[i], body = $("#dlg-body");
    $("#dlg-title").textContent = t.title; body.textContent = "";
    body.appendChild(el("p", "", t.desc));
    [["Before", t.before], ["During", t.during], ["After", t.after]].forEach(function (g) {
      body.appendChild(el("h4", "", g[0]));
      var ul = el("ul"); g[1].forEach(function (x) { ul.appendChild(el("li", "", x)); }); body.appendChild(ul);
    });
    body.appendChild(el("p", "dlg-note", "This is general educational guidance. Always follow official advisories and instructions from local authorities."));
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  $("#dlg-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- 4. EMERGENCY KIT ---------- */
  var KEY = "readybuddy-kit-v2", boxes = [], savedKit = {};
  try { savedKit = JSON.parse(store(KEY) || "{}"); } catch (e) {}
  var groupsEl = $("#kit-groups");
  KIT.forEach(function (g, gi) {
    var wrap = el("fieldset", "kit-group"), lg = el("legend", "", g.name), ul = el("ul", "checklist");
    wrap.appendChild(lg);
    g.items.forEach(function (name, ii) {
      var id = gi + "-" + ii, li = el("li"), lab = el("label"), inp = el("input");
      inp.type = "checkbox"; inp.checked = !!savedKit[id]; inp.dataset.id = id;
      lab.appendChild(inp); lab.appendChild(el("span", "box")); lab.appendChild(el("span", "", name));
      li.appendChild(lab); ul.appendChild(li); boxes.push(inp);
      inp.addEventListener("change", function () { saveKit(); renderKit(); });
    });
    wrap.appendChild(ul); groupsEl.appendChild(wrap);
  });
  function saveKit() {
    var o = {}; boxes.forEach(function (b) { if (b.checked) o[b.dataset.id] = 1; }); store(KEY, JSON.stringify(o));
  }
  var shown = 0, raf;
  function tween(to) {
    cancelAnimationFrame(raf);
    var from = shown, t0 = performance.now();
    (function step(t) {
      var k = Math.min((t - t0) / 400, 1); shown = Math.round(from + (to - from) * k);
      $("#kit-pct").textContent = shown; if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  function renderKit() {
    var done = boxes.filter(function (b) { return b.checked; }).length, pct = Math.round(done / boxes.length * 100);
    $("#kit-count").textContent = done; $("#kit-total").textContent = boxes.length;
    tween(pct); $("#kit-bar").style.width = pct + "%";
  }
  $("#kit-reset").addEventListener("click", function () { boxes.forEach(function (b) { b.checked = false; }); saveKit(); renderKit(); });
  renderKit();

  /* ---------- 5. FAMILY PLAN FORM ---------- */
  var form = $("#plan-form"), summary = $("#plan-summary");
  function showErr(input, msg) {
    var p = input.parentNode.querySelector(".err");
    input.parentNode.classList.toggle("invalid", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (p) { p.textContent = msg || ""; p.hidden = !msg; }
  }
  function validate() {
    var ok = true, f = form.elements;
    [["name", "Enter a household name."], ["primary", "Enter a primary emergency contact."], ["meeting", "Enter an agreed meeting place."]].forEach(function (r) {
      var bad = !f[r[0]].value.trim(); showErr(f[r[0]], bad ? r[1] : ""); if (bad) ok = false;
    });
    var n = Number(f.size.value), badN = !(Number.isInteger(n) && n >= 1 && n <= 30);
    showErr(f.size, badN ? "Enter a whole number from 1 to 30." : ""); if (badN) ok = false;
    return ok;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) { var bad = form.querySelector(".invalid input"); if (bad) bad.focus(); return; }
    var f = form.elements, rows = [
      ["Household", f.name.value.trim()], ["Members", f.size.value], ["Primary contact", f.primary.value.trim()],
      ["Secondary contact", f.secondary.value.trim() || "Not provided"], ["Meeting place", f.meeting.value.trim()],
      ["Special considerations", f.notes.value.trim() || "None noted"]
    ];
    summary.textContent = ""; summary.appendChild(el("h3", "", "Plan Summary"));
    var dl = el("dl");
    rows.forEach(function (r) { dl.appendChild(el("dt", "", r[0])); dl.appendChild(el("dd", "", r[1])); });
    summary.appendChild(dl);
    summary.appendChild(el("p", "privacy", "Stored only on this page. Not sent to emergency authorities."));
    var pb = el("button", "btn btn-accent btn-sm", "Print Plan"); pb.type = "button";
    pb.addEventListener("click", function () { window.print(); }); summary.appendChild(pb);
    summary.classList.add("ready");
  });
  form.addEventListener("reset", function () {
    $$(".field", form).forEach(function (fl) { fl.classList.remove("invalid"); var p = fl.querySelector(".err"); if (p) p.hidden = true; });
    summary.classList.remove("ready"); summary.textContent = "";
    summary.appendChild(el("h3", "", "Plan Summary"));
    summary.appendChild(el("p", "empty", "Your formatted plan will appear here after you select Review My Plan."));
  });

  /* ---------- 6. EMERGENCY CONTACTS: copy buttons + jump links ---------- */
  var toast = $("#toast"), toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy"), lbl = $(".lbl", btn);
      copyText(value).then(function () {
        lbl.textContent = "Copied"; btn.classList.add("done"); showToast("Copied " + value + " to clipboard");
        setTimeout(function () { lbl.textContent = "Copy Number"; btn.classList.remove("done"); }, 2000);
      }).catch(function () { showToast("Copy is not supported here. Select the number to copy it."); });
    });
  });
  $$("[data-jump]").forEach(function (a) {
    a.addEventListener("click", function () {
      var t = document.getElementById(a.getAttribute("href").slice(1));
      if (!t) return;
      setTimeout(function () { t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash"); }, 450);
      setTimeout(function () { t.classList.remove("flash"); }, 2200);
    });
  });

  /* ---------- 7. CHAT LAUNCHER (Botpress Bubble) ---------- */
  function openChat() {
    try {
      if (window.botpress && typeof window.botpress.open === "function") { window.botpress.open(); return true; }
      /* Your embed uses VdkEdgeWebchat. This open() call is a guess and is only used if it exists. */
      if (window.VdkEdgeWebchat && typeof window.VdkEdgeWebchat.open === "function") { window.VdkEdgeWebchat.open(); return true; }
    } catch (e) {}
    return false;
  }
  $$("[data-open-chat]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      if (openChat()) { e.preventDefault(); }
      else if (!b.getAttribute("href")) { $("#chat").scrollIntoView({ behavior: "smooth" }); }
    });
  });
  window.addEventListener("load", function () {
    if (window.VdkEdgeWebchat || window.botpress) $("#chat-status").textContent = "ReadyBuddy is ready. Select the chat bubble at the bottom right to start.";
  });

  /* ---------- 8. EXTRAS ---------- */
  var top = $("#to-top"), hdr = $(".nav-wrap"), bar = $("#scroll-progress");
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    hdr.classList.toggle("scrolled", y > 10);
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    top.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  document.addEventListener("click", function (e) { if (menu.classList.contains("open") && !e.target.closest(".nav")) setMenu(false); });
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  /* Scroll reveal for cards and panels (skipped if the visitor prefers reduced motion) */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var counts = new Map();
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target; t.classList.add("in"); ro.unobserve(t);
        setTimeout(function () { t.classList.remove("reveal", "in"); t.style.removeProperty("--d"); }, 1300);
      });
    }, { threshold: 0.12 });
    $$(".grid-4 .card, .areas .card, .kit-group, .progress-card, .ec-card, .who-card, .steps-panel, .ec-banner, .tips-list li, .planner > *, .about-grid > *, .chat-grid > *").forEach(function (n) {
      var p = n.parentNode, c = counts.get(p) || 0; counts.set(p, c + 1);
      n.style.setProperty("--d", Math.min(c, 5) * 70 + "ms"); n.classList.add("reveal"); ro.observe(n);
    });
  }
  $("#year").textContent = new Date().getFullYear();
})();
