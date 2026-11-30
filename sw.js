// Prep service worker: keeps the app working offline.
// Bump VERSION whenever you change index.html so phones pick up the new version.
const VERSION = 'prep-v18';
const FILES = ['./', './index.html', './manifest.webmanifest', './lunchboxes-180.png', './lunchboxes-192.png', './lunchboxes-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;

  // The app page: try the network first so updates show on the next open.
  // Offline, or if the network takes more than 3 seconds, use the saved copy.
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then(cache => {
      const saved = () => cache.match('./index.html').then(h => h || cache.match('./'));
      return new Promise(resolve => {
        fetch(e.request)
          .then(res => { if (res.ok) cache.put('./index.html', res.clone()); resolve(res); })
          .catch(() => saved().then(h => resolve(h || Response.error())));
        setTimeout(() => saved().then(h => { if (h) resolve(h); }), 3000);
      });
    }));
    return;
  }

  // Everything else: serve from the cache straight away, then refresh it in the background.
  e.respondWith(
    caches.open(VERSION).then(cache =>
      cache.match(e.request, { ignoreSearch: true }).then(hit => {
        const net = fetch(e.request)
          .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
          .catch(() => hit);
        return hit || net;
      })
    )
  );
});
