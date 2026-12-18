/**
 * HOVEST™ Production Service Worker
 * - Strictly excludes /api/*, /admin/*, mutations, cross-origin, Range requests, and Next.js RSC flight payloads.
 * - Uses Network-First (timeout fallback -> pathname HTML cache -> /offline.html) for storefront navigations.
 * - Uses Cache-First for immutable Next.js hashed bundles & icons, and bounded Stale-While-Revalidate for studio media.
 */

const CACHE_VERSION = "v3";
const PAGES_CACHE = `hovest-pages-${CACHE_VERSION}`;
const STATIC_CACHE = `hovest-static-${CACHE_VERSION}`;
const MEDIA_CACHE = `hovest-media-${CACHE_VERSION}`;
const EXPECTED_CACHES = new Set([PAGES_CACHE, STATIC_CACHE, MEDIA_CACHE]);

const OFFLINE_URL = "/offline.html";
const CORE_ASSETS = [
  OFFLINE_URL,
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
];
const MAX_MEDIA_ENTRIES = 64;
const NAVIGATION_TIMEOUT_MS = 5500;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("hovest-") && !EXPECTED_CACHES.has(key))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function shouldBypassRequest(request, url) {
  if (request.method !== "GET") return true;
  if (url.origin !== self.location.origin) return true;
  if (request.headers.has("range")) return true;

  // Never cache API responses, admin routes, or Next dev HMR
  if (url.pathname.startsWith("/api/")) return true;
  if (/^\/(en|fr|ar)?\/?admin(\/|$)/.test(url.pathname)) return true;
  if (url.pathname.startsWith("/_next/webpack-hmr")) return true;

  // Never cache/serve App Router RSC payloads inside HTML cache
  if (
    url.searchParams.has("_rsc") ||
    request.headers.get("RSC") === "1" ||
    request.headers.has("Next-Router-Prefetch") ||
    request.headers.has("Next-Router-State-Tree")
  ) {
    return true;
  }

  return false;
}

async function trimCache(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxItems) {
    await Promise.all(keys.slice(0, keys.length - maxItems).map((req) => cache.delete(req)));
  }
}

async function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function handleNavigation(request, url) {
  const cache = await caches.open(PAGES_CACHE);
  const normalizedKey = new Request(new URL(url.pathname, self.location.origin).toString());

  try {
    const networkResponse = await fetchWithTimeout(request, NAVIGATION_TIMEOUT_MS);
    const contentType = networkResponse.headers.get("content-type") || "";
    if (networkResponse.ok && networkResponse.status === 200 && contentType.includes("text/html")) {
      cache.put(normalizedKey, networkResponse.clone()).catch(() => undefined);
    }
    return networkResponse;
  } catch {
    const cachedPage =
      (await cache.match(normalizedKey)) ||
      (url.pathname === "/" ? await cache.match("/en") : undefined);
    if (cachedPage) return cachedPage;

    const offlinePage = await caches.match(OFFLINE_URL);
    if (offlinePage) return offlinePage;

    return new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  const networkResponse = await fetch(request);
  if (networkResponse.ok && networkResponse.status === 200) {
    cache.put(request, networkResponse.clone()).catch(() => undefined);
  }
  return networkResponse;
}

async function staleWhileRevalidate(event, request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((res) => {
      if (res.ok && res.status === 200) {
        cache
          .put(request, res.clone())
          .then(() => trimCache(cacheName, MAX_MEDIA_ENTRIES))
          .catch(() => undefined);
      }
      return res;
    })
    .catch(() => undefined);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const live = await networkPromise;
  return live || new Response(null, { status: 504 });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (shouldBypassRequest(request, url)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request, url));
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  if (url.pathname.startsWith("/images/")) {
    event.respondWith(staleWhileRevalidate(event, request, MEDIA_CACHE));
  }
});
