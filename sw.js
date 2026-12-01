// THEOLOGOS for iPad: works offline. The page is fetched fresh when there is a connection (so new
// versions arrive) and from the cache when there is none; the app's files are kept in the cache.
const CACHE = "theologos-app-0.13.0-mx4213ka";
const PRECACHE = ["./","./assets/source-serif-4-cyrillic-ext-wght-normal-DHTKMUil.woff2","./assets/source-serif-4-greek-wght-normal-BpXpdlRW.woff2","./assets/source-serif-4-vietnamese-wght-normal-BsaNuasd.woff2","./assets/source-serif-4-latin-wght-normal-DMe4EKeb.woff2","./assets/source-serif-4-latin-ext-wght-normal-BVZ5su8S.woff2","./assets/source-serif-4-cyrillic-wght-normal-B1g8a0vD.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/index-_v0QvRPO.css","./assets/index-CbzQyNZO.js","./assets/dist-js-CoEaNoas.js","./assets/core-DV6XEvTN.js","./assets/theologos_web_bg-upztUVMU.wasm","./assets/engine.worker-D6yR1gPp.js","./manifest.webmanifest","./apple-touch-icon.png","./icon-192.png","./icon-512.png"];

self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE))); });
// remove the files of older versions
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === "navigate";
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (isPage) {
      try { const fresh = await fetch(req); cache.put("./", fresh.clone()); return fresh; }
      catch { return (await cache.match(req)) || (await cache.match("./")) || (await cache.match("./index.html")) || Response.error(); }
    }
    const hit = await cache.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  })());
});
