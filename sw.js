/* sw.js — Offline-First Service Worker for Bhagavad Gītā · Tatva Jalam & Vyākaraṇa
 * Precaches only the lightweight app shell on install; caches lazy grammar/ch01..18.js
 * and bannanje_*.js chunks on demand (or when user clicks "Cache all 18 chapters offline").
 * CACHE_NAME is auto-stamped by build-bundle.py.
 */
const CACHE_NAME = 'gita-grammar-offline-9853eba2';
const CORE_ASSETS = [
  './',
  './index.html',
  './viewer.html',
  './learn.html',
  './amarakosha.html',
  './nirukta.html',
  './grammar-companion.html',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Serve cached assets fast while refreshing in the background
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      const fetchPromise = fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
