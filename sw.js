/* Matcha Game service worker: the game opens offline after the first visit.
   Change VERSION when you upload new files so players get the update. */
const VERSION = 'matcha-v14';
const FILES = ['./','index.html','barista.html','privacy.html','scoop.html','whisk.html','build.html','serve.html','css/game.css','css/fonts.css','fonts/itim-latin-400-normal.woff2','fonts/itim-latin-ext-400-normal.woff2','fonts/itim-vietnamese-400-normal.woff2','fonts/mali-latin-400-normal.woff2','fonts/mali-latin-600-normal.woff2','fonts/mali-latin-700-normal.woff2','fonts/mali-latin-ext-400-normal.woff2','fonts/mali-latin-ext-600-normal.woff2','fonts/mali-latin-ext-700-normal.woff2','fonts/mali-vietnamese-400-normal.woff2','fonts/mali-vietnamese-600-normal.woff2','fonts/mali-vietnamese-700-normal.woff2','js/game.js','js/vietnamese-translations.js','js/ads-config.js','js/ads.js','manifest.webmanifest','assets/icon.svg','assets/icon-192.png','assets/icon-512.png'];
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
  const url = new URL(e.request.url);
  if(url.origin === location.origin){
    /* our own files: the newest copy first (so an update shows up right away), the saved copy when offline or slow */
    e.respondWith(caches.open(VERSION).then(async cache => {
      const saved = async () => (await cache.match(e.request, {ignoreSearch:true})) || (await cache.match(url.pathname.replace(/\/$/, '') + '.html', {ignoreSearch:true}));
      try{
        const r = await Promise.race([fetch(new Request(e.request, {cache:'no-cache'})), new Promise((_, no) => setTimeout(no, 6000))]);   /* no-cache = always ask the server if the file changed */
        if(r && r.ok){ const c = await clean(r.clone()); cache.put(e.request, c); }
        return r;
      }catch(err){
        return (await saved()) || Response.error();
      }
    }));
    return;
  }
  /* fonts and other outside files: saved copy first, refreshed in the background */
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request);
    const net = fetch(e.request).then(r => { if(r && (r.ok || r.type === 'opaque')) cache.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || (await net) || Response.error();
  }));
});
