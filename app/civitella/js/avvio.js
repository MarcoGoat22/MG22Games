"use strict";
/* Il nome dell'app. Per cambiarlo: qui, in <title>, in claude:search e in <h1> di index.html; il nome di prima va aggiunto a NOMI_VECCHI, cosi' chi non l'ha scelto a mano vede quello nuovo.
   La chiave 'civitella' dei salvataggi non va toccata: li' dentro c'e' la cittadina gia' nata. */
const NOME_APP = 'Focolare', NOMI_VECCHI = ['Civitella'];
/* Prima di tutto si legge a che cittadina siamo (0 la prima, 1 la seconda...): da quel numero nasce la valle. Poi si caricano gli altri file, in ordine. */
(async () => {
  let D = null; const V = /^civitella:visita:(\d+)$/.exec(window.name || ''), attesa = ms => new Promise(r => setTimeout(r, ms));
  try { D = JSON.parse(localStorage.getItem('civitella-1')); } catch { }
  if (!D && window.claude?.use) try {
    await Promise.race([attesa(5000), (async () => { const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]), id = u && await u.id(); if (!d || !id) return; const s = await d.doc(`data/users/${id}/civitella/stato`).get(); if (s.exists) D = s.data(); })()]);
  } catch (e) { console.info('archivio non disponibile', e?.message || e); }
  const visita = V && (D?.ricordi || []).find(r => r.mondo === +V[1]) || null; if (V && !visita) window.name = '';
  window.CIVITELLA_DATI = D; window.CIVITELLA_VISITA = visita; window.CIVITELLA_SEME = visita ? visita.mondo : D?.mondo || 0;
  for (const f of ['base', 'mondo', 'storia', 'case', 'famiglie', 'gente', 'figure', 'interni', 'stanze', 'grandi', 'dentro', 'giorni', 'botteghe', 'scena', 'feste', 'audio', 'app']) { const s = document.createElement('script'); s.src = `js/${f}.js`; s.async = false; document.body.append(s); }
})();
