const C="gagyebu-v2";const F=["./","index.html","config.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
var isDoc=e.request.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html")||u.pathname.endsWith("config.js");
e.respondWith((async()=>{try{var r=await fetch(isDoc?new Request(e.request.url,{cache:"no-store"}):e.request);var cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}catch(err){var m=await caches.match(e.request);return m||caches.match("index.html")}})())});
