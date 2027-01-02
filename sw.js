/* abre rápido e sem internet mostra a última versão; dados e arquivos nunca passam por aqui */
const C='glow-20270101f',L=['./','glow.js?v=9c5d9b4d','mediabunny.min.mjs','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||(u.search&&!u.search.startsWith('?v=')))return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
/* Notificações: mostra o que o servidor mandou; o toque abre o app no lugar certo */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'Glow Post',{body:d.body||'Tem novidade no app.',icon:'icone-192.png',badge:'icone-192.png',lang:'pt-BR',data:{abre:d.abre||'inicio'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const a=String(e.notification.data?.abre||'inicio').replace(/[^\w:-]/g,'');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const c=l[0];if(c){try{await c.focus()}catch(x){}c.postMessage({abre:a})}else await self.clients.openWindow('./#abre='+a)}))});
