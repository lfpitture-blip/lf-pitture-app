const CACHE_NAME="lf-pitture-v5";
const ASSETS=["./","./index.html","./manifest.json","./LF_logo.png","./icon-192.png","./icon-512.png","./jspdf.umd.min.js","./jspdf.plugin.autotable.min.js","./images/pitture-interne/camera-da-letto.webp","./images/pitture-interne/locale-commerciale.jpg","./images/pitture-interne/finiture-interne.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request).then(r=>{if(r&&r.status===200&&e.request.method==="GET"){const c=r.clone();caches.open(CACHE_NAME).then(cache=>cache.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))))});
