// Il Cassetto senza internet: quello che sta nella scorta si apre da lì, il resto si chiede al sito. La scorta la riempie js/scorta.js.
const QUI = new URL('./', location).href;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = r.url.split(/[?#]/)[0]; if (r.method !== 'GET' || !u.startsWith(QUI) || r.url.endsWith('?scorta')) return; // ?scorta = scorta.js che cerca la versione nuova
  const f = u.slice(QUI.length); if (/^(non-si-dice\/|elenco\.json|sw\.js)/.test(f)) return;
  const k = QUI + (f === '' || f.endsWith('/') ? f + 'index.html' : f);
  e.respondWith(caches.open('cassetto').then(c => c.match(k)).then(x => x || fetch(r).catch(y => { if (r.mode !== 'navigate') throw y;
    return new Response('<!DOCTYPE html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;height:100vh;display:grid;place-content:center;text-align:center;background:#4a3125;color:#f7eedf;font:500 18px/1.5 system-ui,sans-serif;padding:24px;box-sizing:border-box"><p style="max-width:30ch">Questo gioco non è ancora nel telefono. Aprilo una volta con internet acceso, poi funziona sempre.</p></body></html>', { headers: { 'Content-Type': 'text/html;charset=utf-8' } }); })));
});
