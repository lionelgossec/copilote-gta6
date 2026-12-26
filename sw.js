// Change ce numéro à chaque mise à jour des fichiers.
const V='copilote-gta6-v2';
const F=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fonts/righteous-latin-400-normal.woff2','fonts/figtree-latin-400-normal.woff2','fonts/figtree-latin-600-normal.woff2','fonts/figtree-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('copilote-gta6-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate')e.respondWith(fetch(r).then(p=>{if(p.ok){const c=p.clone();e.waitUntil(caches.open(V).then(x=>x.put('./',c)))}return p}).catch(()=>caches.match('./')));
else e.respondWith(caches.match(r).then(h=>h||fetch(r)))});
