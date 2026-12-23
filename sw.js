const CACHE_NAME = 'pulso-ruta-v7';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=7',
  './app.js?v=7',
  './manifest.json?v=7',
  './icons/icon-192.png?v=7',
  './icons/icon-512.png?v=7'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map((url) =>
          fetch(url, { cache: 'no-store' })
            .then((res) => (res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const isNav = event.request.mode === 'navigate' || event.request.url.endsWith('.html') || event.request.url.endsWith('/');
  event.respondWith(
    fetch(event.request, { cache: isNav ? 'no-store' : 'default' })
      .then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => {
            c.put(event.request, clone.clone());
            if (isNav) c.put('./index.html', clone);
          });
        }
        return resp;
      })
      .catch(() => caches.match(event.request).then((m) => m || (isNav ? caches.match('./index.html') : undefined)))
  );
});
