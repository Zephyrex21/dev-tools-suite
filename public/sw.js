const CACHE = "syntra-v4-0";
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(["/","/favicon.svg","/manifest.webmanifest"]))); self.skipWaiting(); });
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("syntra-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch", event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin)return;
 if(req.mode==="navigate"){event.respondWith(fetch(req).then(res=>{if(res.ok){const clone=res.clone();caches.open(CACHE).then(c=>c.put("/",clone));}return res;}).catch(()=>caches.match("/").then(r=>r||Response.error())));return;}
 if(!url.pathname.startsWith("/assets/")&&!["/favicon.svg","/manifest.webmanifest"].includes(url.pathname))return;
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const clone=res.clone();caches.open(CACHE).then(c=>c.put(req,clone));}return res;})));
});

