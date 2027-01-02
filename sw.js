// Offline support + installability. Bump VERSION when files change.
const VERSION = "lhc-v36";
const CORE = ["./","index.html","services.html","about.html","quote.html","offline.html","faq.html","contact.html","calculator.html","schedule.html",
  "styles.css","app.js","manifest.webmanifest",
  "tile-0.jpg","tile-1.jpg","tile-2.jpg","tile-3.jpg","tile-4.jpg","tile-5.jpg","home-banner.jpg","service-areas-banner.png","hero-collage.jpg","logo-badge.jpg","logo-icon-192.png","logo-icon-512.png","logo-apple-touch-icon.png"];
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
