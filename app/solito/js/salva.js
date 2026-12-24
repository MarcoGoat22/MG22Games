// Il Solito: salvataggio automatico. Ogni persona ha la sua partita, in un posto privato del database (data/users/<id>).
// Una copia resta anche su questo dispositivo.
(function (G) {
'use strict';
const { M } = G, CH = 'il-solito', Sa = G.SALVA = { stato: 'attesa', sess: M.util.uid() }; let db = null, doc = null, mio = false, timer = null, corsa = null, ancora = false, fermo = false, off = null, chiave = CH;
const pulito = o => JSON.parse(JSON.stringify(o)), buono = s => s && s.v === 1 && s.arr && s.oggi !== undefined && typeof s.soldi === 'number', entro = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: 'tempo' }), ms))]), dillo = s => { Sa.stato = s; M.di('salvataggio', s); };
const leggi = () => { try { return JSON.parse(localStorage.getItem(chiave)); } catch (e) { return null; } }, locale = () => { try { localStorage.setItem(chiave, JSON.stringify(M.S)); } catch (e) { /* spazio pieno o vietato */ } };
Sa.carica = async () => {
  const claude = window.claude && window.claude.use; if (!claude) { dillo('dispositivo'); const l = leggi(); return buono(l) ? { S: l } : { vuoto: true }; }
  try {
    const [d, u] = await entro(Promise.all([window.claude.use('db'), window.claude.use('user')]), 20000); if (!d || !u) throw { code: 'assente' }; const id = await entro(u.id(), 10000); if (!id) throw { code: 'assente' }; chiave = CH + '-' + id; db = d; doc = db.doc('data/users/' + id + '/partita');
    const s = await entro(doc.get(), 15000), l = leggi(); if (!s.exists) { if (s.metadata && s.metadata.fromCache) throw { code: 'cache' }; dillo('ok'); return buono(l) ? { S: l } : { vuoto: true }; }
    const S = pulito(s.data()).S; if (!buono(S)) { dillo('ok'); return { vuoto: true }; } dillo('ok'); return { S: buono(l) && l.id === S.id && l.ultimo > S.ultimo + 1500 ? l : S };
  } catch (e) { doc = null; dillo('errore'); const l = leggi(); return { errore: e && e.code || 'errore', S: buono(l) ? l : null }; }
};
Sa.ascolta = f => { if (!doc || off) return; off = doc.onSnapshot(s => { if (!s.exists || s.metadata.fromCache || s.metadata.hasPendingWrites) return; if (mio && s.data().sess !== Sa.sess) f(); }, () => { off = null; }); };
async function scrivi() {
  if (!M.S || fermo) return; M.S.ultimo = Date.now(); locale(); if (!doc) { dillo(window.claude && window.claude.use ? 'errore' : 'dispositivo'); return; } if (corsa) { ancora = true; return corsa; }
  corsa = (async () => { try { dillo('salvo'); await doc.set({ S: pulito(M.S), sess: Sa.sess, quando: Date.now() }); mio = true; dillo('ok'); } catch (e) { dillo('errore'); } finally { corsa = null; if (ancora) { ancora = false; presto(); } } })(); return corsa;
}
const presto = () => { clearTimeout(timer); timer = setTimeout(scrivi, 1800); }; Sa.presto = presto; Sa.subito = () => { clearTimeout(timer); return scrivi(); }; Sa.fermo = v => { fermo = v; }; Sa.riprendi = () => { Sa.sess = M.util.uid(); mio = false; fermo = false; };
Sa.cancella = async () => { fermo = true; clearTimeout(timer); if (corsa) await corsa; try { localStorage.removeItem(chiave); } catch (e) { /* niente */ } if (doc) await entro(doc.delete(), 12000); mio = false; };   // resta fermo: la pagina si ricarica subito, e uscendo non deve riscrivere la partita
M.su('salva', presto); document.addEventListener('visibilitychange', () => { if (document.hidden && M.S) Sa.subito(); }); addEventListener('pagehide', () => { if (M.S && !fermo) { M.S.ultimo = Date.now(); locale(); } }); setInterval(() => { if (M.S && !document.hidden) scrivi(); }, 30000);
})(window.IS = window.IS || {});
