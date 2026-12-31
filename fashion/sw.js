const cacheName='jasmina-fashion35-ccfc495698';
const assets=['./','./index.html','./privacy.html','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jasmina-fashion35-')&&k!=cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
