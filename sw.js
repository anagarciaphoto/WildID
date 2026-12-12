const V='wildid-v2',CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='wildid-share').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function shareIn(r){try{const fd=await r.formData(),fs=fd.getAll('photos').filter(f=>f&&f.size),c=await caches.open('wildid-share');for(const k of await c.keys())await c.delete(k);let i=0;for(const f of fs)await c.put(new Request(self.registration.scope+'shared/'+(i++)),new Response(f,{headers:{'Content-Type':f.type||'image/jpeg'}}))}catch(e){}return Response.redirect(self.registration.scope+'?shared=1',303)}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method==='POST'&&u.pathname.endsWith('/share-target')){e.respondWith(shareIn(r));return}
 if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
