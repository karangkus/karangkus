const CACHE_NAME = 'kancil-petualang-v4-4';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './levels.js',
  './game.js',
  './manifest.json',
  './assets/bg/world-1.svg',
  './assets/bg/world-2.svg',
  './assets/bg/world-3.svg',
  './assets/bg/world-4.svg',
  './assets/bg/world-5.svg',
  './assets/bg/world-6.svg',
  './assets/bg/world-7.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first: selalu ambil versi terbaru saat online, pakai cache saat offline
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(resp => {
      if (resp && resp.status === 200) {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
      }
      return resp;
    }).catch(() => caches.match(event.request))
  );
});
