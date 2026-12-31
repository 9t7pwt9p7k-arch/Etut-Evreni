const C='etut-evreni-cad335d7',F=['./','manifest.json','icon.png','hesap.js','gizlilik.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('etut-evreni-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const k=e.request.mode==='navigate'&&!new URL(e.request.url).pathname.endsWith('/gizlilik.html')?'./':e.request;
  e.respondWith(caches.open(C).then(c=>c.match(k,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
