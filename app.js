// Lorraine's House Cleaning — app behaviour (install prompt, offline, quote-by-text)
(function () {
  "use strict";
  var PHONE = "+12106398695";

  // 1) Register the service worker so the site installs + works offline.
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* site still works without it */ });
    });
  }

  // 2) "Install the app" button (Android/Chrome fires beforeinstallprompt;
  //    iPhone uses Share -> Add to Home Screen, so we show those steps).
  var deferred = null;
  var box = document.getElementById("install-box");
  var btn = document.getElementById("install-btn");
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (box && !isStandalone) box.classList.add("show");
  });
  if (isIOS && box && !isStandalone) {
    box.classList.add("show");
    if (btn) btn.textContent = "How to add the app";
  }
  if (btn) {
    btn.addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; if (box) box.classList.remove("show"); });
      } else {
        alert("On iPhone: tap the Share button in Safari, then 'Add to Home Screen'.\nOn Android: tap the ⋮ menu, then 'Install app' / 'Add to Home screen'.\nIt opens full-screen like a regular app — no browser tabs.");
      }
    });
  }

  // 3) Highlight the current page in the mobile app bar.
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".appbar a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // 4) Quote builder: turns the form into a ready-to-send text message.
  //    No server, no account, no spam folder — it lands on Lorraine's phone.
  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var labels={first_name:"First name",last_name:"Last name",email:"Email",phone:"Phone",preferred_contact:"Preferred contact",city:"City",square_footage:"Square footage",property_type:"Property type",floors:"Floors",beds:"Bedrooms",baths:"Bathrooms",dirtiness:"Level of dirtiness",pets:"Pets",urgency:"Urgency",frequency:"Frequency",service:"Type of clean",timing:"Preferred timing",promo_code:"Promo code",military_first_responder:"Military/first responder",notes:"Notes",pw_size:"Pressure washing size",pw_condition:"Pressure washing condition",win_sides:"Windows sides",win_count:"Window count",win_stories:"Window stories",win_screens:"Screens & tracks",carpet_rooms:"Carpet rooms",carpet_stairs:"Carpet stairs",carpet_stains:"Carpet stains"};
      var lines=["Hi Lorraine's House Cleaning! I'd like a free quote."];
      Object.keys(labels).forEach(function(k){var v=d.get(k);if(v)lines.push(labels[k]+": "+v);});
      var pw=d.getAll("pw_surfaces").join(", "); if(pw)lines.push("Pressure washing surfaces: "+pw);
      if(form.dataset.estimate)lines.push("Instant estimate shown: "+form.dataset.estimate);
      var flooring=d.getAll("flooring").join(", "); if(flooring)lines.push("Flooring: "+flooring);
      var addons=d.getAll("addons").join(", "); if(addons)lines.push("Additional services: "+addons);
      lines.push("Agreed to Terms & Privacy: Yes");
      var body=lines.join("\n");
      var url="sms:"+PHONE+"?&body="+encodeURIComponent(body);
      var status = document.getElementById("quote-status");
      if (status) status.textContent = "Opening your text app with your quote filled in — just press send.";
      window.location.href = url;
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

// 5) Flow upgrades: mobile menu, gentle reveal, active nav, prefetch.
(function () {
  "use strict";
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav.links a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("current");
  });
  // Mobile menu (pages were hidden on phones before — now one tap away)
  var nav = document.querySelector("header.site .nav");
  if (nav && !document.getElementById("menu-btn")) {
    var btn = document.createElement("button");
    btn.id = "menu-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Open menu");
    btn.setAttribute("aria-expanded", "false"); btn.innerHTML = "<span></span><span></span><span></span>";
    var panel = document.createElement("nav");
    panel.id = "menu-panel"; panel.setAttribute("aria-label", "Menu");
    panel.innerHTML = [
      ["index.html","🏠 Home"],["services.html","✨ Services"],["calculator.html","🧮 Quote Calculator"],
      ["schedule.html","🗓️ Schedule a Clean"],["about.html","🌿 About Lorraine & Jake"],
      ["faq.html","❓ FAQ"],["contact.html","📍 Contact, Hours & Areas"],
      ["tel:+12106398695","📞 Call 210-639-8695"]
    ].map(function (i) {
      return '<a href="' + i[0] + '"' + (i[0] === page ? ' class="current"' : "") + ">" + i[1] + "</a>";
    }).join("");
    nav.appendChild(btn);
    nav.parentNode.appendChild(panel);
    btn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.addEventListener("click", function () { panel.classList.remove("open"); btn.classList.remove("open"); });
  }
  // Gentle reveal as sections scroll into view (respects reduced motion)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll("section .card, section .step, section .band, .section-head, details");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
  }
  // Prefetch other pages when idle so taps feel instant
  var idle = window.requestIdleCallback || function (f) { setTimeout(f, 1200); };
  idle(function () {
    ["services.html","calculator.html","schedule.html","about.html","faq.html","contact.html"].forEach(function (p) {
      if (p === page) return;
      var l = document.createElement("link"); l.rel = "prefetch"; l.href = p; document.head.appendChild(l);
    });
  });
  // Carry calculator estimate into the schedule page
  if (page === "schedule.html") {
    var q = new URLSearchParams(location.search);
    var svc = q.get("service"), est = q.get("estimate");
    if (svc) {
      var sel = document.getElementById("s-service");
      if (sel) Array.prototype.forEach.call(sel.options, function (o) {
        if (o.text.toLowerCase().indexOf(svc.toLowerCase().slice(0, 8)) > -1) sel.value = o.text;
      });
    }
    if (est) {
      var notes = document.getElementById("s-notes");
      if (notes && !notes.value) notes.value = "Calculator estimate: " + est + ". ";
      var status = document.getElementById("s-status");
      if (status) status.textContent = "Your calculator estimate (" + est + ") is attached — just pick a date.";
    }
  }
})();
