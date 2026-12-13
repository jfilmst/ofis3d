// service worker: sahifani har doim tarmoqdan yangi oladi (eski versiyada qolib ketmaslik uchun)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.mode === 'navigate' || r.url.endsWith('/index.html')) e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => fetch(r)));
});
// push bildirishnomalar (Telegram'dagidek)
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch (x) { d = { s: 'Ofis', m: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.s || 'Ofis', { body: d.m || '', icon: 'ikon.png', badge: 'ikon.png', tag: d.teg || undefined, renotify: !!d.teg, data: { u: d.u || '' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.u || '', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if (c.url.startsWith(self.registration.scope)) { c.postMessage({ ochish: e.notification.data?.u || '' }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
