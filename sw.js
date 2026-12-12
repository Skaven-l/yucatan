// Service worker: keeps the whole guide available offline and remembers map tiles you have seen.
const VERSION = 'v1';
const SHELL = 'yc-shell-' + VERSION;
const TILES = 'yc-tiles-v1';
const MAX_TILES = 3000;
const ASSETS = [
 "./",
 "css/MarkerCluster.css",
 "css/leaflet.css",
 "css/style.css",
 "icon-192.png",
 "icon-512.png",
 "img/1.webp",
 "img/10.webp",
 "img/11.webp",
 "img/12.webp",
 "img/13.webp",
 "img/14.webp",
 "img/15.webp",
 "img/16.webp",
 "img/17.webp",
 "img/18.webp",
 "img/19.webp",
 "img/2.webp",
 "img/20.webp",
 "img/21.webp",
 "img/22.webp",
 "img/23.webp",
 "img/24.webp",
 "img/25.webp",
 "img/26.webp",
 "img/27.webp",
 "img/28.webp",
 "img/29.webp",
 "img/3.webp",
 "img/30.webp",
 "img/31.webp",
 "img/32.webp",
 "img/33.webp",
 "img/34.webp",
 "img/35.webp",
 "img/36.webp",
 "img/37.webp",
 "img/38.webp",
 "img/4.webp",
 "img/5.webp",
 "img/6.webp",
 "img/7.webp",
 "img/8.webp",
 "img/9.webp",
 "img/t/1.webp",
 "img/t/10.webp",
 "img/t/11.webp",
 "img/t/12.webp",
 "img/t/13.webp",
 "img/t/14.webp",
 "img/t/15.webp",
 "img/t/16.webp",
 "img/t/17.webp",
 "img/t/18.webp",
 "img/t/19.webp",
 "img/t/2.webp",
 "img/t/20.webp",
 "img/t/21.webp",
 "img/t/22.webp",
 "img/t/23.webp",
 "img/t/24.webp",
 "img/t/25.webp",
 "img/t/26.webp",
 "img/t/27.webp",
 "img/t/28.webp",
 "img/t/29.webp",
 "img/t/3.webp",
 "img/t/30.webp",
 "img/t/31.webp",
 "img/t/32.webp",
 "img/t/33.webp",
 "img/t/34.webp",
 "img/t/35.webp",
 "img/t/36.webp",
 "img/t/37.webp",
 "img/t/38.webp",
 "img/t/4.webp",
 "img/t/5.webp",
 "img/t/6.webp",
 "img/t/7.webp",
 "img/t/8.webp",
 "img/t/9.webp",
 "index.html",
 "js/app.js",
 "js/basemap.js",
 "js/config.js",
 "js/data.js",
 "js/leaflet.js",
 "js/leaflet.markercluster.js",
 "manifest.webmanifest"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('yc-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function trim() {
  const c = await caches.open(TILES), keys = await c.keys();
  if (keys.length > MAX_TILES) await Promise.all(keys.slice(0, keys.length - MAX_TILES + 200).map(k => c.delete(k)));
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
    return;
  }
  if (/(^|\.)tile\.openstreetmap\.org$/.test(url.hostname) || /tile/.test(url.hostname)) {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok) { c.put(req, res.clone()); trim(); }
        return res;
      } catch (err) { return Response.error(); }
    }));
  }
});
