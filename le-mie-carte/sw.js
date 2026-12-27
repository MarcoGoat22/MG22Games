/* Tutto nel telefono: l'app si apre anche senza internet. La versione la scrive crea.py. */
const V='le-mie-carte-be9e752d87',F=["./", "stile.css", "loghi.js", "negozi.js", "codici.js", "dati.js", "app.js", "lib/barre.js", "lib/caratteri.css", "lib/lettore-dati.js", "lib/lettore.js", "lib/qr.js", "installa.js", "icona-180.png", "app.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('le-mie-carte-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data==='aggiorna')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)))});
