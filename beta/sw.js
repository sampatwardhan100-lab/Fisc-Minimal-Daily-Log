/* Fiscc service worker v4.0.1: caches the app shell so the app opens offline. */
const VERSION = "fiscc-beta-v4.10.1";
const SHELL = [
  "./", "index.html", "manifest.json",
  "icons/fisc-icon-light-32.png", "icons/fisc-icon-light-180.png", "icons/fisc-icon-light-192.png",
  "icons/fisc-icon-light-512.png", "icons/fisc-icon-light-maskable-512.png",
  "icons/fisc-wordmark-for-light-bg.png", "icons/fisc-wordmark-for-dark-bg.png"
];
// Third-party static code the page needs to render and sync (never cache API calls).
const CDN_HOSTS = ["cdn.tailwindcss.com", "www.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Page loads: network first so updates arrive, cache as the offline fallback.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put("index.html", copy));
        return res;
      }).catch(() => caches.match("index.html").then(r => r || caches.match("./")))
    );
    return;
  }

  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !CDN_HOSTS.includes(url.hostname)) return;

  // Static files: serve cache fast, refresh in the background.
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
