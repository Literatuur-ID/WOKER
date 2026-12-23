// Woker service worker: keeps the app itself available without signal.
// Entries are synced separately by Firebase's own offline cache.
const CACHE = 'woker-v3';
const SHELL = [
  './',
  './index.html',
  './privacy.html',
  './logo.png',
  './manifest.webmanifest',
  './vendor/lucide-0.469.0.min.js',
  './vendor/fonts/plex.css',
  './vendor/fonts/ibm-plex-sans-latin-400-normal.woff2',
  './vendor/fonts/ibm-plex-sans-latin-500-normal.woff2',
  './vendor/fonts/ibm-plex-sans-latin-600-normal.woff2',
  './vendor/fonts/ibm-plex-mono-latin-400-normal.woff2',
  './vendor/fonts/ibm-plex-mono-latin-500-normal.woff2',
  './icons/favicon-64.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png'
];
// The Firebase library, the only file loaded from another site
const CDN = /^https:\/\/www\.gstatic\.com\/firebasejs\//;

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
