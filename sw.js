// minimal service worker: o'rnatish uchun; keshlamaydi (ma'lumot doim yangi)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',(e)=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
