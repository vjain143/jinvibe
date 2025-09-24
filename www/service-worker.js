const CACHE = 'jinvibe-v1';
const ASSETS = ['/', '/index.html', '/assets/css/styles.css', '/assets/js/app.js', '/assets/js/niyam.js', '/manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>r))); });