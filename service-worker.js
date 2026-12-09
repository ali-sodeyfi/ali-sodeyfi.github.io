/* alisodeyfi.ir offline support.
   Pages and article data are network-first so daily publishing is never
   masked by a stale cache; static assets are stale-while-revalidate.
   Admin, worker and the editable content-overrides file are never cached. */
const CACHE_NAME = "alisodeyfi-pwa-v1";
const PRECACHE_PATHS = [
  "/",
  "/en/",
  "/ar/",
  "/offline.html",
  "/404.html",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-512.png",
  "/assets/icons/icon-maskable-512.png",
  "/assets/icons/apple-touch-icon.png",
  "/assets/fonts/Vazirmatn-variable.woff2",
  "/styles.css",
  "/article-page.css",
  "/js/00-core.js",
  "/js/01-translations.js",
  "/js/02-article-data.js",
  "/js/03-scheduling.js",
  "/js/04-publishing.js",
  "/js/05-seo-urls.js",
  "/js/06-reader.js",
  "/js/07-archive.js",
  "/js/08-advisor.js",
  "/js/09-app.js",
];
const NEVER_CACHE_PREFIXES = ["/admin/", "/worker/", "/scripts/", "/reports/"];
const NEVER_CACHE_PATHS = new Set([
  "/content-overrides.json",
  "/article-requests.json",
  "/service-worker.js",
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(PRECACHE_PATHS.map((path) => cache.add(path))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isNeverCached(url) {
  return (
    NEVER_CACHE_PATHS.has(url.pathname) ||
    NEVER_CACHE_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))
  );
}

async function putInCache(request, response) {
  if (!response || !response.ok || response.type !== "basic") return;
  const cache = await caches.open(CACHE_NAME);
  // Normalize the key to the pathname so versioned asset URLs
  // (styles.css?v=..., js/*.js?v=...) share one cache entry.
  await cache.put(new URL(request.url).pathname, response.clone());
}

async function networkFirst(request, fallbackPath) {
  try {
    const response = await fetch(request);
    await putInCache(request, response);
    return response;
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(new URL(request.url).pathname);
    if (cached) return cached;
    if (fallbackPath) {
      const fallback = await cache.match(fallbackPath);
      if (fallback) return fallback;
    }
    throw new Error("offline and not cached");
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(new URL(request.url).pathname);
  const network = fetch(request)
    .then(async (response) => {
      await putInCache(request, response);
      return response;
    })
    .catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isNeverCached(url)) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, "/offline.html"));
    return;
  }

  // Article catalog/essays and feeds: fresh when online, cached offline.
  if (
    url.pathname.startsWith("/data/") ||
    url.pathname.endsWith("/feed.xml") ||
    url.pathname === "/feed.xml" ||
    url.pathname === "/sitemap.xml"
  ) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (/\.(?:css|js|woff2|png|jpe?g|svg|webmanifest)$/.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
