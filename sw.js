/* İnternet varsa her açılışta en yeni sürüm gelir, yoksa son indirilen sürüm açılır. */
const DEPO = 'benek-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', o => o.waitUntil(self.clients.claim()));
self.addEventListener('fetch', o => {
  const u = new URL(o.request.url);
  if (o.request.method !== 'GET' || u.origin !== location.origin) return;
  o.respondWith((async () => {
    const depo = await caches.open(DEPO);
    try { const y = await fetch(o.request.url, { cache: 'no-cache' }); if (y.ok) await depo.put(u.pathname, y.clone()); return y; }
    catch (h) { return (await depo.match(u.pathname)) || Promise.reject(h); }
  })());
});
