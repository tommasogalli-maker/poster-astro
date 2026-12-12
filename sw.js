const C='poster-astro-v2',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),same=u.origin===location.origin,fnt=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!same&&!fnt)return;
 const put=x=>{if(x&&(x.ok||x.type==='opaque')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
 if(same){e.respondWith(fetch(r,{cache:'no-cache'}).then(put).catch(()=>caches.match(r)));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(put)))});
