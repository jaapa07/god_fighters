/* Guarda o jogo no aparelho para abrir sem internet. Com internet, busca sempre a versão nova. */
const C='god-fighters-4',A=['./','estilo.css','logo.webp','favicon.png','icone-192.png','fontes/lilita.woff2','fontes/nunito.woff2','arte.js','sprites.js','elenco.js','deuses.js','poderes.js','novos.js','mais.js','stages.js','toque.js','campanha.js','game.js','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('god-fighters-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
