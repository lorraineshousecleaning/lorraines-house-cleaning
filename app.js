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
      var addons = d.getAll("addons").join(", ") || "None";
      var lines = [
        "Hi Lorraine's House Cleaning! I'd like a free quote.",
        "Name: " + (d.get("name") || ""),
        "Service: " + d.get("service"),
        "Home: " + d.get("beds") + " bed / " + d.get("baths") + " bath",
        "Frequency: " + d.get("frequency"),
        "Add-ons: " + addons,
        "Area/ZIP: " + (d.get("zip") || ""),
        "Preferred timing: " + (d.get("timing") || "Flexible"),
        "Notes: " + (d.get("notes") || "—")
      ];
      var url = "sms:" + PHONE + "?&body=" + encodeURIComponent(lines.join("\n"));
      var status = document.getElementById("quote-status");
      if (status) status.textContent = "Opening your text app with your quote filled in — just press send.";
      window.location.href = url;
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
