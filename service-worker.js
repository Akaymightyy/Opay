/* OPay Wallet — Service Worker
 *
 * Provides offline caching so the app works without internet and
 * qualifies for the Chrome/Android "Install app" prompt.
 *
 * Strategy:
 *  - Cache-first for app shell (index.html, manifest, icons)
 *  - Network-first with cache fallback for everything else
 *  - Precache the app shell on install
 *  - Clean up old caches on activate
 */

const CACHE_NAME = 'opay-wallet-v5';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './profile.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-16.png',
];

// Install: precache the app shell
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Use Promise.allSettled so one missing file doesn't break the install
      return Promise.allSettled(
        APP_SHELL.map((url) => cache.add(url).catch(() => null))
      );
    })
  );
});

// Activate: claim clients and clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch: cache-first for app shell, network-first with fallback for CDN
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Only handle same-origin and known CDN requests
  const isAppShell = url.origin === self.location.origin;
  const isCDN =
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdnjs.cloudflare.com');

  if (!isAppShell && !isCDN) return;

  // Cache-first for app shell
  if (isAppShell) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((resp) => {
            if (resp && resp.status === 200) {
              const clone = resp.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
            }
            return resp;
          })
          .catch(() => caches.match('./index.html'));
      })
    );
    return;
  }

  // Network-first with cache fallback for CDN resources (fonts etc.)
  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(req))
  );
});

// Handle messages from the app (e.g. skip waiting)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
