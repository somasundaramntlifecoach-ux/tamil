const CACHE='cbm-offline-v3';
const FILES=["./", "./index.html", "./module1.html", "./module2.html", "./module3.html", "./module4.html", "./module5.html", "./module6.html", "./module7.html", "./module8.html", "./module9.html", "./module10.html", "./assets/app.js", "./assets/config.js", "./assets/style.css", "./assets/offline.css", "./assets/offline.js", "./assets/academy-logo.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cbm-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(e.request,r.clone());}return r;}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||await c.match(e.request,{ignoreSearch:true})||Response.error();}));
 }else{e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));}
});
