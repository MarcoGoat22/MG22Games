// La Forchetta di Claude: salvataggio nel database dell'artefatto, con una copia su questo dispositivo.
// partita/stato contiene la partita; locali/<id> contiene ogni ristorante.
(function (G) {
'use strict';
const { M } = G, CH = 'forchetta-di-claude'; const Sa = { db: null, stato: 'attesa', ultimo: 0, sess: M.util.uid() }; G.SALVA = Sa;
const pulito = o => JSON.parse(JSON.stringify(o));
const locale = () => { try { return JSON.parse(localStorage.getItem(CH)); } catch (e) { return null; } };
const scriviLocale = () => { try { localStorage.setItem(CH, JSON.stringify(M.S)); return true; } catch (e) { return false; } };
const entro = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: 'tempo' }), ms))]);
let scritti = {}, incorso = null, ancora = false, timer = null, off = null, fermo = false;
Sa.fermo = v => { fermo = v; };
const dillo = s => { Sa.stato = s; Sa.su && Sa.su(s); };
const buono = s => s && s.v === 1 && Array.isArray(s.locali) && s.locali.length && s.meteo;
// legge la partita: { S, da } oppure { vuoto } oppure { errore }
Sa.carica = async () => {
  const loc = locale(), dentro = !!(window.claude && window.claude.use);
  if (!dentro) { dillo('dispositivo'); return buono(loc) ? { S: loc } : { vuoto: true }; }
  try {
    Sa.db = await entro(window.claude.use('db'), 20000); if (!Sa.db) throw { code: 'assente' };
    let sn = await entro(Sa.db.doc('partita/stato').get(), 15000);
    if (!sn.exists) { if (sn.metadata && sn.metadata.fromCache) throw { code: 'cache' }; dillo('ok'); return buono(loc) ? { S: loc } : { vuoto: true }; }
    const d = pulito(sn.data()), ids = d.ordine || [], ll = await Promise.all(ids.map(id => entro(Sa.db.doc('locali/' + id).get(), 15000)));
    const S = d.S; S.locali = ll.filter(x => x.exists).map(x => pulito(x.data())); if (S.locali.length !== ids.length || !buono(S)) throw { code: 'incompleto' };
    dillo('ok'); if (buono(loc) && loc.id === S.id && loc.ultimo > S.ultimo + 1500) return { S: loc }; scritti = {}; for (const l of S.locali) scritti[l.id] = JSON.stringify(l); return { S };
  } catch (e) { dillo('errore'); return { errore: e && e.code || 'errore', copia: buono(loc) ? loc : null }; }
};
Sa.ascolta = f => {   // se la partita viene aperta altrove, avvisa
  if (!Sa.db || off) return; off = Sa.db.doc('partita/stato').onSnapshot(s => { if (!s.exists || s.metadata.fromCache || s.metadata.hasPendingWrites) return; const d = s.data(); if (Sa.mio && d.sess !== Sa.sess) f(d); }, () => { off = null; });
};
async function scrivi() {
  if (!M.S || fermo) return; M.S.ultimo = Date.now(); scriviLocale(); if (!Sa.db) { dillo(window.claude && window.claude.use ? 'errore' : 'dispositivo'); return; }
  if (incorso) { ancora = true; return incorso; }
  incorso = (async () => { try { dillo('salvo'); const S = pulito(M.S), ll = S.locali; delete S.locali;
    for (const l of ll) { const j = JSON.stringify(l); if (scritti[l.id] !== j) { await Sa.db.doc('locali/' + l.id).set(l); scritti[l.id] = j; } }
    Sa.ultimo = Date.now(); await Sa.db.doc('partita/stato').set({ S, ordine: ll.map(l => l.id), sess: Sa.sess, quando: Sa.ultimo, giorno: S.giorno, cassa: Math.round(S.cassa) }); Sa.mio = true;
    for (const id in scritti) if (!ll.some(l => l.id === id)) { delete scritti[id]; await Sa.db.doc('locali/' + id).delete(); } dillo('ok'); } catch (e) { dillo('errore'); } finally { incorso = null; if (ancora) { ancora = false; presto(); } } })();
  return incorso;
}
const presto = () => { clearTimeout(timer); timer = setTimeout(scrivi, 1800); };
Sa.subito = () => { clearTimeout(timer); return scrivi(); };
M.alSalva(presto);
Sa.copia = () => JSON.stringify(M.S);
Sa.incolla = t => { try { const s = JSON.parse(t); return buono(s) ? s : null; } catch (e) { return null; } };
Sa.riprendi = () => { Sa.sess = M.util.uid(); Sa.mio = false; };
document.addEventListener('visibilitychange', () => { if (document.hidden && M.S && !fermo) Sa.subito(); });
addEventListener('pagehide', () => { if (M.S && !fermo) { M.S.ultimo = Date.now(); scriviLocale(); } });
setInterval(() => { if (M.S && !document.hidden && !fermo) scrivi(); }, 30000);
})(globalThis);
