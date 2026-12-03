/* Service worker приложения «Планы»: офлайн-режим.
   Версию кэша меняем при каждом обновлении index.html. */
const CACHE = 'plans-v3-2026-12-03c';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './memes/ru3-dieta-1.jpg',
  './memes/ru3-dieta-2.jpg',
  './memes/ru3-dieta-3.jpg',
  './memes/ru3-dieta-4.jpg',
  './memes/ru3-dieta-5.jpg',
  './memes/ru3-dieta-6.jpg',
  './memes/ru3-dieta-7.jpg',
  './memes/ru3-dieta-8.jpg',
  './memes/ru3-dieta-9.jpg',
  './memes/ru3-dieta-10.jpg',
  './memes/ru3-dieta-11.jpg',
  './memes/ru3-dieta-12.jpg',
  './memes/ru3-dieta-13.jpg',
  './memes/ru4-1.webp',
  './memes/ru4-2.webp',
  './memes/ru4-3.webp',
  './memes/ru4-4.webp',
  './memes/ru4-5.webp',
  './memes/ru4-6.webp',
  './memes/ru4-7.webp',
  './memes/ru4-8.webp',
  './memes/ru4-9.webp',
  './memes/ru4-10.webp',
  './memes/ru4-11.webp',
  './memes/ru4-12.webp',
  './memes/ru4-13.webp',
  './memes/ru4-14.webp',
  './memes/ru4-15.webp',
  './memes/ru4-16.webp',
  './memes/ru4-17.webp',
  './memes/ru4-18.webp',
  './memes/ru4-19.webp',
  './memes/ru4-20.webp',
  './memes/ru4-21.webp',
  './memes/ru4-22.webp',
  './memes/ru4-23.webp',
  './memes/ru4-24.webp',
  './memes/ru4-25.webp',
  './memes/ru4-26.webp',
  './memes/ru4-27.webp',
  './memes/ru4-28.webp',
  './memes/ru4-29.webp',
  './memes/ru4-30.webp',
  './memes/ru4-31.webp',
  './memes/ru4-32.webp',
  './memes/ru4-33.webp',
  './memes/ru4-34.webp',
  './memes/ru4-35.webp',
  './memes/ru4-36.webp',
  './memes/ru5-ny-1.jpg',
  './memes/ru5-ny-2.jpg',
  './memes/ru5-ny-3.jpg',
  './memes/ru5-ny-4.jpg',
  './memes/ru5-ny-5.jpg',
  './memes/ru5-ny-6.jpg',
  './memes/ru5-ny-7.jpg',
  './memes/ru5-ny-8.jpg',
  './memes/ru5-ny-9.jpg',
  './memes/ru5-ny-10.jpg',
  './memes/ru5-ny-11.jpg',
  './memes/ru5-ny-12.jpg',
  './memes/ru5-ny-13.jpg',
  './memes/ru5-ny-14.jpg',
  './memes/ru5-ny-15.jpg',
  './memes/ru5-ny-16.jpg',
  './memes/ru5-ny-17.jpg',
  './memes/ru5-ny-18.jpg',
  './memes/ru5-ny-19.jpg',
  './memes/ru5-ny-20.jpg',
  './memes/ru5-ny-21.jpg',
  './memes/ru5-ny-22.jpg',
  './memes/ru5-ny-23.jpg',
  './memes/ru5-ny-24.jpg',
  './memes/ru5-ny-25.jpg',
  './memes/ru5-ny-26.jpg',
  './memes/ru5-ny-27.jpg',
  './memes/ru5-ny-28.jpg',
  './memes/ru5-ny-29.jpg',
  './memes/ru5-ny-30.jpg',
  './memes/ru5-ny-31.jpg',
  './memes/ru5-ny-32.jpg',
  './memes/ru5-ny-33.jpg',
  './memes/ru5-ny-34.jpg',
  './memes/ru5-ny-35.jpg',
  './memes/ru5-ny-36.jpg',
  './memes/ru5-ny-37.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      /* каждый файл кладём отдельно: один недоступный не ломает весь офлайн */
      .then((cache) => Promise.all(ASSETS.map((u) => cache.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* страницы: сначала сеть (чтобы обновления прилетали), при ошибке — из кэша */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy));
            return resp;
          }
          return caches.match('./index.html');
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  /* ресурсы: сначала кэш, потом сеть */
  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return resp;
        }
        return cached || resp;
      });
    })
  );
});
