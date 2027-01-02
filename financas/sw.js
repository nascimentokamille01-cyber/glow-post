/* abre rápido e sem internet mostra a última versão; os dados dela nunca passam por aqui */
const C='cofre-9',L=['./','glow.js?v=27261d3a','wallet.webmanifest','wallet-icone.png','pink-192.png','boneca-rosa.svg','boneca-branca.svg','boneca-marsala.svg','taco.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cofre-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||(u.search&&!u.search.startsWith('?v=')))return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
/* lembrete de água: o toque abre a garrafinha */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'Pink Wallet',{body:d.body||'',icon:'pink-192.png',badge:'pink-192.png',lang:'pt-BR',tag:String(d.abre||'agua'),renotify:true,data:{abre:d.abre||'inicio'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const a=String(e.notification.data?.abre||'inicio').replace(/\W/g,'');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const c=l.find(x=>x.url.includes('/financas/'));if(c){try{await c.focus()}catch(x){}c.postMessage({abre:a})}else await self.clients.openWindow('./#abre='+a)}))});
