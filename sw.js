// Offline support + installability. Bump VERSION when files change.
const VERSION = "lhc-v15";
const CORE = ["./","index.html","services.html","about.html","quote.html","offline.html","faq.html","contact.html","calculator.html","schedule.html",
  "styles.css","app.js","manifest.webmanifest",
  "home-banner.jpg","service-areas-banner.png","hero-collage.jpg","logo-badge.jpg","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match("offline.html")))
  );
});
