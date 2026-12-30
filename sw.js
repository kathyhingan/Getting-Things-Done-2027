// Opens offline. Fetches the newest version first, falls back to the saved copy.
const C="journal-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;const font=/fonts\.(googleapis|gstatic)\.com/.test(e.request.url);if(!font&&!e.request.url.startsWith(self.location.origin))return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type=="opaque"){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
 e.respondWith(font?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
