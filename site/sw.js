const CACHE_VERSION = "out-exhibition-v5";
const CORE_SHELL = [
  "./",
  "./index.html",
  "./statement/",
  "./statement/index.html",
  "./book/",
  "./book/index.html",
  "./portfolio/",
  "./portfolio/index.html",
  "./price/",
  "./price/index.html",
  "./qr/",
  "./qr/index.html",
  "./404.html",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./assets/out-main.webp",
  "./assets/icons/icon-192.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("range")) return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isFontCdn = url.hostname === "cdn.jsdelivr.net";
  if (!isSameOrigin && !isFontCdn) return;

  // HTML navigations: Network-first with offline cache fallback
  if (req.mode === "navigate" || req.destination === "document") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req)
            .then((hit) => hit || caches.match("./index.html"))
        )
    );
    return;
  }

  // Static images, fonts, PDFs: Cache-first with background refresh (Stale-While-Revalidate)
  event.respondWith(
    caches.open(CACHE_VERSION).then((cache) =>
      cache.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              cache.put(req, res.clone());
            }
            return res;
          })
          .catch((err) => {
            if (cached) return cached;
            throw err;
          });
        return cached || networkFetch;
      })
    )
  );
});
