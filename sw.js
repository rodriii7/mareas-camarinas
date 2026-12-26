// Guarda la app en el teléfono para que abra aunque no haya cobertura.
// Las mareas, la luna y el sol se calculan en el propio teléfono.
const CACHE = 'mareas-camarinas-v3';
const BASE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Archivos de la app: primero internet (para recibir mejoras); si no hay, la copia guardada.
// Los datos del tiempo y de MeteoGalicia no pasan por aquí: la app guarda los últimos que recibió.
self.addEventListener('fetch', function (e) {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(function (res) {
    const copia = res.clone();
    caches.open(CACHE).then(function (c) { c.put(r, copia); });
    return res;
  }).catch(function () {
    return caches.match(r).then(function (m) { return m || caches.match('./index.html'); });
  }));
});
