// Tryb offline: wszystkie pliki z pamięci telefonu; nowa wersja = nowa nazwa pamięci (gc-c459e1fcbd2a).
const V="gc-c459e1fcbd2a",PLIKI=["./", "index.html", "manifest.webmanifest", "ikona-192.png", "ikona-512.png", "ikona-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(PLIKI.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
