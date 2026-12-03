/* Pixel Chores — service worker (cache offline) */
const CACHE = 'pixel-chores-v21';
const ASSETS = [
  './',
  './index.html',
  './credits.html',
  './privacy.html',
  './css/style.css',
  './css/credits.css',
  './js/i18n.js',
  './js/defaults.js',
  './js/app.js',
  './manifest.webmanifest',
  './fonts/silkscreen-latin.woff2',
  './fonts/pressstart2p-latin.woff2',
  './icons/icon-192-neon.png',
  './icons/icon-512-neon.png',
  './icons/maskable-512-neon.png',
  './icons/apple-touch-icon-neon.png',
  './icons/favicon-32-neon.png',
  './icons/tabs/home.svg',
  './icons/tabs/day.svg',
  './icons/tabs/calendar.svg',
  './icons/tabs/extra.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(async () => {
      const keys = await caches.keys();
      /* Ponte per chi è ancora sulla v2: la vecchia app non ha il banner,
         quindi il worker deve attivarsi subito. Dalla v3 in poi il prompt
         controlla l'attivazione. */
      if (keys.includes('pixel-chores-v2')) {
        await self.skipWaiting();
      }
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      }).catch(async () => (await caches.match(e.request)) || caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (!res || res.status !== 200 || res.type === 'opaque') return res;
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      });
    })
  );
});
