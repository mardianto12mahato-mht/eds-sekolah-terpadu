/* EDS Sekolah Terpadu — Service Worker (aset statis saja; API GAS tidak pernah di-cache) */
const CACHE_NAME = 'eds-sekolah-v1.0.4';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/app.css?v=1.0.4',
  './js/config.js?v=1.0.4',
  './js/icons.js?v=1.0.4',
  './js/seed-instrumen.js?v=1.0.4',
  './js/charts.js?v=1.0.4',
  './js/api.js?v=1.0.4',
  './js/demo.js?v=1.0.4',
  './js/print-export.js?v=1.0.4',
  './js/views.js?v=1.0.4',
  './js/app.js?v=1.0.4',
  './manifest.json',
  './assets/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // API Google Apps Script & origin lain tidak pernah di-cache SW
  if (url.origin !== self.location.origin || url.hostname.includes('script.google.com') || url.pathname.endsWith('/exec')) {
    return;
  }

  // Navigasi HTML: network-first dengan fallback cache
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put('./index.html', clone));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Aset statis: cache-first + revalidasi di latar
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchProm = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fetchProm;
    })
  );
});
