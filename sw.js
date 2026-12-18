const C="ct-v3";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin)return;
 if(/\/(img|fonts)\/.*\.(avif|webp|jpg|png|svg|woff2?)$/.test(u.pathname)||u.pathname.endsWith("map.js"))e.respondWith(caches.open(C).then(c=>c.match(r).then(h=>{const f=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n}).catch(()=>h);if(h){e.waitUntil(f.then(()=>{},()=>{}));return h}return f})));
 else e.respondWith(fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r)));});
