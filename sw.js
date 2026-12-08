// Service worker mínimo: red primero para la página; si no hay red, la última copia guardada.
const C="cerebritos-pwa-1";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||r.mode!=="navigate")return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(ch=>ch.put("./index.html",c))}return res}).catch(()=>caches.match("./index.html")));
});
