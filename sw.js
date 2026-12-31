// Garde l'appli sur le téléphone : elle s'ouvre sans réseau, et se met à jour pour l'ouverture suivante.
const C='boite-a-rimes-e4ff53d4',D='boite-a-rimes-def-d8cffa13',F=['./','synchro.js','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>{caches.open(D).then(async c=>{for(const f of['definitions-1.txt','definitions-2.txt'])if(!await c.match(f))await c.add(f)}).catch(()=>{});return self.skipWaiting()})));
// Ne touche qu'à ses propres caches : les autres applis du même compte GitHub partagent l'adresse.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('boite-a-rimes-')&&x!==C&&x!==D).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const def=/definitions-\d\.txt$/.test(e.request.url),cle=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(def?D:C).then(c=>c.match(cle).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&def)c.put(cle,n.clone());return n}))));
});
