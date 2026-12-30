/* sw.js — Offline-First Service Worker for Bhagavad Gītā · Tatva Jalam & Vyākaraṇa
 * Caches core pages, icons, and all 18 lazy-loaded grammar chapter chunks so Chrome on Android & desktop work 100% offline.
 */
const CACHE_NAME = 'gita-grammar-offline-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './viewer.html',
  './learn.html',
  './amarakosha.html',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './grammar/ch01.js',
  './grammar/ch02.js',
  './grammar/ch03.js',
  './grammar/ch04.js',
  './grammar/ch05.js',
  './grammar/ch06.js',
  './grammar/ch07.js',
  './grammar/ch08.js',
  './grammar/ch09.js',
  './grammar/ch10.js',
  './grammar/ch11.js',
  './grammar/ch12.js',
  './grammar/ch13.js',
  './grammar/ch14.js',
  './grammar/ch15.js',
  './grammar/ch16.js',
  './grammar/ch17.js',
  './grammar/ch18.js',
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
