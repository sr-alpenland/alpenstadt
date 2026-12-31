/* Startet Alpenstadt auch ohne Internet. Die Spieldatei selbst merkt sich index.html im Speicher «alpenstadt». */
const C='alpenstadt-seite';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','alpenstadt-titel.jpg','alpenstadt-bike.jpg']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/\.dat$|version\.json$/.test(u.pathname))return;
 e.respondWith(fetch(r).then(a=>{if(a.ok&&a.status===200){const k=a.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,k)).catch(()=>{})}return a}).catch(async()=>{const c=await caches.open(C),h=await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true});return h||Response.error()}))});
