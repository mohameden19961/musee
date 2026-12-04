/* HUMANITY 2046 — service worker: the museum stays open without a connection.
 *
 * - Page navigations: network first, cached copy when offline, else /offline.html
 *   (plain HTML, no JavaScript, so it always renders).
 * - Install: precaches key pages plus every illustration and icon listed in
 *   /precache.json (written by scripts/sync-images.mjs).
 * - Static assets (/_next/static, /images, /icons): cache first (they are versioned or immutable).
 * Bump VERSION to drop every old cache on the next visit.
 */
const VERSION = "h2046-v3";
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;
const PAGES_TO_PRECACHE = ["/", "/explorer", "/timeline", "/guided-tour", "/atelier", "/croupier", "/offline.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES);
      await Promise.allSettled(PAGES_TO_PRECACHE.map((url) => pages.add(url)));
      try {
        const list = await (await fetch("/precache.json", { cache: "no-store" })).json();
        const assets = await caches.open(ASSETS);
        await Promise.allSettled(list.map((url) => assets.add(url)));
      } catch {
        // Assets will be cached as they are viewed.
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/icons/")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(PAGES).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("/offline.html")) || Response.error())
    );
    return;
  }

  if (isAsset(url)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(ASSETS).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
  }
});
