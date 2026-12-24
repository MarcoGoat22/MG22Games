// Salvataggio: subito nel browser, poi nello spazio privato dell'account. Due documenti: la carriera e il resto.
const SV = { doc: null, t: 0, pronto: false, coda: {}, corso: false };
let LIB = { v: 1, t: 0, regole: 0, imprese: {}, torneo: null, coppe: [], due: { nomi: ['', ''], vinte: [0, 0], pari: 0 }, nomi: {} };
SV.locale = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('mister-' + k) || 'null'); if (v === null) localStorage.removeItem('mister-' + k); else localStorage.setItem('mister-' + k, JSON.stringify(v)); } catch { return null; } };
SV.metti = (k, v) => { SV.coda[k] = v; clearTimeout(SV.t); SV.t = setTimeout(SV.manda, 1200); };
SV.manda = async () => { if (!SV.doc || SV.corso) return; const k = Object.keys(SV.coda)[0]; if (!k) return; const v = SV.coda[k]; delete SV.coda[k]; SV.corso = true; try { await SV.doc(k).set(v); } catch { if (!SV.coda[k]) SV.coda[k] = v; SV.corso = false; return; } SV.corso = false; if (Object.keys(SV.coda).length) SV.manda(); };
SV.mia = null; // la carriera vera: S puo' essere anche il mondo delle altre modalita'
SV.carriera = () => { if (!S || S.finto) return; S.t = Date.now(); SV.mia = S; const testo = JSON.stringify(S); try { localStorage.setItem('mister-carriera', testo); } catch {} SV.metti('carriera', { v: 1, t: S.t, dati: testo }); };
SV.lib = () => { LIB.t = Date.now(); SV.locale('lib', LIB); SV.metti('altro', { v: 1, t: LIB.t, dati: JSON.stringify(LIB) }); };
SV.apri = () => { const c = SV.locale('carriera'), l = SV.locale('lib'); if (c && c.v === 1 && c.rosa) SV.mia = c; if (l && l.v === 1) LIB = { ...LIB, ...l }; };
SV.collega = async dopo => { // legge l'account prima di scriverci
  try {
    if (!window.claude?.use) return; const [db, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !u) return; const base = 'data/users/' + await u.id() + '/', doc = k => db.doc(base + k);
    const leggi = async k => { const s = await doc(k).get(); if (s.metadata?.fromCache) throw 0; return s.exists ? s.data() : null; }; const c = await leggi('carriera'), l = await leggi('altro'); SV.doc = doc; let nuovo = false;
    if (c && c.t > (SV.mia?.t || 0)) { const x = JSON.parse(c.dati); if (x.v === 1) { SV.mia = x; SV.locale('carriera', x); nuovo = true; } } else if (SV.mia) SV.metti('carriera', { v: 1, t: SV.mia.t, dati: JSON.stringify(SV.mia) });
    if (l && l.t > LIB.t) { LIB = { ...LIB, ...JSON.parse(l.dati) }; SV.locale('lib', LIB); nuovo = true; } else if (LIB.t) SV.metti('altro', { v: 1, t: LIB.t, dati: JSON.stringify(LIB) }); if (nuovo) dopo?.();
  } catch {}
};
addEventListener('pagehide', () => SV.manda());
