/* Matcha Game service worker: the game opens offline after the first visit.
   Change VERSION when you upload new files so players get the update. */
const VERSION = 'matcha-v9';
const FILES = ['./','index.html','barista.html','privacy.html','scoop.html','whisk.html','build.html','serve.html','css/game.css','js/game.js','js/vietnamese-translations.js','js/ads-config.js','js/ads.js','manifest.webmanifest','assets/icon.svg','assets/icon-192.png','assets/icon-512.png'];
/* Hosts like Cloudflare Pages redirect /page.html to /page. A saved redirected response makes the browser
   refuse the page (ERR_FAILED), so we always save a clean copy without the redirect flag. */
const clean = r => r.redirected ? r.blob().then(b => new Response(b, {status:r.status, statusText:r.statusText, headers:r.headers})) : Promise.resolve(r);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(cache =>
    Promise.all(FILES.map(f => fetch(f, {cache:'reload'}).then(r => r.ok ? clean(r).then(c => cache.put(f, c)) : null).catch(() => null)))   /* one missing file no longer blocks the install */
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, {ignoreSearch:true});
    const net = fetch(e.request).then(async r => {
      if(r && (r.ok || r.type === 'opaque')){ const c = await clean(r.clone()); cache.put(e.request, c.clone()); }
      return r;
    }).catch(() => hit);
    const res = hit || await net;   /* saved copy first, refreshed in the background (fonts too) */
    return res || Response.error();
  }));
});
