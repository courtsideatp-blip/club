// Bowlin Players Club: keeps the app itself on the phone so it opens at once, even without internet. Scores are never stored here.
const V='bowlin-club-8',F=['./','index.html','logo.png','logo-big.png','players-club-192.png','players-club-512.png','app.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bowlin-club-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(u.pathname,c))}return r}).catch(()=>caches.match(u.pathname).then(m=>m||caches.match('index.html'))))});
