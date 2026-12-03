// Woker service worker: keeps the app itself available without signal.
// Entries are synced separately by Firebase's own offline cache.
const CACHE = 'woker-v2';
const SHELL = [
  './',
  './index.html',
  './privacy.html',
  './logo.png',
  './manifest.webmanifest',
  './icons/favicon-64.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png'
];
// Libraries and fonts the app loads from other sites
const CDN = /^https:\/\/(unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com\/firebasejs)\//;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Firebase's own sign-in pages on the same host must never come from the cache
  if (url.origin === location.origin && url.pathname.startsWith('/__/')) return;

  // Pages: try the network first so updates arrive, fall back to the saved copy offline
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'))) {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Our own files and pinned libraries: serve the saved copy, refresh it in the background
  if (url.origin === location.origin || CDN.test(req.url)) {
    event.respondWith(
      caches.match(req).then((hit) => {
        const fresh = fetch(req)
          .then((res) => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })
          .catch(() => hit);
        return hit || fresh;
      })
    );
  }
  // Everything else (Firebase sign-in and database) goes straight to the network
});
