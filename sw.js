// service worker: sahifani har doim tarmoqdan yangi oladi (eski versiyada qolib ketmaslik uchun)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.mode === 'navigate' || r.url.endsWith('/index.html')) e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => fetch(r)));
});
