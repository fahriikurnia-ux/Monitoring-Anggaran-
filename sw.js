// Service worker sederhana: menyimpan halaman pembungkus & ikon supaya aplikasi bisa dipasang.
const CACHE = 'monitoring-biaya-v1';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;            // data Apps Script selalu diambil langsung
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
