const CACHE = "weather-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  const u = e.request.url;
  if (u.includes("open-meteo") || u.includes("googleapis.com") || u.includes("google.com/search")) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});