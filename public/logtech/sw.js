/* LogTech service worker — offline app shell for field use.
   Bump VERSION on every deploy so phones pick up the new build. */
const VERSION = 'logtech-2026-12-06b';
const BASE = new URL('./', self.location).href;          // .../logtech/
const INDEX = new URL('index.html', self.location).href;
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // App page loads: network-first so a fresh build lands when online,
  // fall back to the cached shell when there's no signal.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => { const rc = r.clone(); caches.open(VERSION).then((c) => c.put(INDEX, rc)); return r; })
        .catch(() => caches.match(INDEX).then((m) => m || caches.match(BASE)))
    );
    return;
  }

  // Our own files (icons, manifest): cache-first, refresh in the background.
  if (url.origin === self.location.origin && url.pathname.startsWith(new URL('./', self.location).pathname)) {
    e.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req)
          .then((r) => { if (r && r.status === 200) { const rc = r.clone(); caches.open(VERSION).then((c) => c.put(req, rc)); } return r; })
          .catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // Firebase SDK on gstatic: cache it so the app shell can boot offline.
  if (url.hostname === 'www.gstatic.com') {
    e.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req)
          .then((r) => { const rc = r.clone(); caches.open(VERSION).then((c) => c.put(req, rc)); return r; })
          .catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // Everything else (Firestore sync, map tiles) goes straight to the network
  // and simply fails gracefully when offline.
});
