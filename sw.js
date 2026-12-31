// Change this version whenever the game files change, so devices pick up the update.
const CACHE='puddlewick-v13';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('puddlewick-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(e.request.mode==='navigate'?caches.match('./').then(r=>r||fetch(e.request)):caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
