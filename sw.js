const name='toji-'+new URL(self.registration.scope).pathname+'-1'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','index.html','app.webmanifest','icon.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(name).then(async c=>{let old=await c.match(e.request,{ignoreSearch:true});if(!old)return fetch(e.request);try{let r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r}}catch{}return old}))}