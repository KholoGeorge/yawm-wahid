/* Yawm Wahid service worker — bump CACHE when you ship content changes. */
const CACHE = 'yawm-wahid-v2';

const PRECACHE = [
  '/',
  '/index.html',
  '/assets/css/main.css',
  '/assets/js/main.js',
  '/manifest.webmanifest',
  '/assets/icons/icon.svg',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/level-1/',
  '/level-1/index.html',
  '/assets/js/audio-level-1.js',
  '/assets/js/glosses-level-1.js',
  '/level-2/',
  '/level-2/index.html',
  '/assets/js/audio-level-2.js',
  '/assets/js/glosses-level-2.js',
  '/level-3/',
  '/level-3/index.html',
  '/assets/js/glosses-level-3.js',
  '/assets/js/audio-level-3.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML: network first, fall back to cache (so updates arrive quickly).
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match('/level-1/index.html')))
    );
    return;
  }

  // Fonts, CSS, JS, icons: cache first, then network (and cache it).
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok && (url.pathname.startsWith('/assets/') || url.pathname === '/sw.js')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
