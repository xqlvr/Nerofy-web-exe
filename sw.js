/* Nerofy Web: cache cangkang aplikasi agar terbuka cepat dan bisa dipasang. API musik tidak di-cache di sini. */
const V = "nerofy-v1.2.0";
const SHELL = ["./", "index.html", "css/style.css", "js/data.js", "js/player.js", "js/app.js", "manifest.webmanifest", "img/icon-192.png", "img/icon-512.png", "img/avatar.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async (c) => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then((res) => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
