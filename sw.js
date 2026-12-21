/* Matcha Game service worker: the game opens offline after the first visit.
   Change VERSION when you upload new files so players get the update. */
const VERSION = 'matcha-v7';
const FILES = ['./','index.html','barista.html','privacy.html','scoop.html','whisk.html','build.html','serve.html','css/game.css','js/game.js','js/vietnamese-translations.js','js/ads-config.js','js/ads.js','manifest.webmanifest','assets/icon.svg','assets/icon-192.png','assets/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(cache => cache.match(e.request, {ignoreSearch:true}).then(hit => {
    const net = fetch(e.request).then(r => { if(r && (r.ok || r.type === 'opaque')) cache.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;   /* saved copy first, refreshed in the background (fonts too) */
  })));
});
