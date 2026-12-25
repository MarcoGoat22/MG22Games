// Cucù: una carta a testa, si tiene o si scambia col vicino, la più bassa perde una vita. Carta = valore*10+seme
const CUCU = (() => {
  const val = c => Math.floor(c / 10), mis = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function mano(q, r = Math.random) { const n = q.g.length, vivi = []; for (let i = 0; i < n; i++) { const k = (q.primo + i) % n; if (q.g[k].v > 0) vivi.push(k); } const m = mis(Array.from({ length: 40 }, (_, i) => (1 + Math.floor(i / 4)) * 10 + i % 4), r); q.ord = vivi; q.c = {}; vivi.forEach(k => q.c[k] = m.pop()); q.mazzo = m; q.t = 0; q.da = {}; q.az = {}; q.stop = false; q.n = (q.n || 0) + 1; return q; }
  const io = q => q.ord[q.t], finita = q => q.stop || q.t >= q.ord.length;
  // con chi si scambierebbe: il primo dopo, saltando i cavalli; null = mazzo
  function verso(q) { const salti = []; let j = q.t + 1; while (j < q.ord.length && val(q.c[q.ord[j]]) === 9) salti.push(q.ord[j++]); return { con: j < q.ord.length ? q.ord[j] : null, salti }; }
  function tieni(q) { q.az[io(q)] = 't'; q.t++; }
  // esito: { con, salti, cucu, punge, avuta }
  function scambia(q) { const k = io(q), { con, salti } = verso(q), mia = q.c[k], e = { chi: k, con, salti }; q.az[k] = 's'; if (con === null) { q.c[k] = q.mazzo.pop(); e.avuta = q.c[k]; } else if (val(q.c[con]) === 10) { e.cucu = true; q.stop = true; e.avuta = mia; } else { q.c[k] = q.c[con]; q.c[con] = mia; q.da[con] = [k, q.c[k]]; e.avuta = q.c[k]; if (q.pazzo && val(e.avuta) === 4) { e.punge = true; q.g[k].v--; } } q.t++; return e; }
  function scopri(q) { const min = Math.min(...q.ord.map(k => val(q.c[k]))), per = q.ord.filter(k => val(q.c[k]) === min); per.forEach(k => q.g[k].v--); const vivi = q.ord.filter(k => q.g[k].v > 0); let pari = false; if (!vivi.length) { pari = true; q.ord.forEach(k => q.g[k].v = 1); } else q.ord.filter(k => q.g[k].v <= 0).forEach(k => { q.g[k].v = 0; q.g[k].fuori = q.n; }); q.primo = (q.primo + 1) % q.g.length; while (q.g[q.primo].v <= 0) q.primo = (q.primo + 1) % q.g.length; q.vince = !pari && vivi.length === 1 ? vivi[0] : null; return { per, pari }; }
  // cosa farebbe una bestia al posto suo
  function pensa(q, r = Math.random) { const k = io(q), v = val(q.c[k]), d = q.da[k]; if (v >= 9) return 't'; if (d) { const lui = val(d[1]); if (lui < v) return 't'; if (lui > v && r() < .85) return 's'; } if (q.pazzo && v === 8) { const { con } = verso(q); if (con !== null) return val(q.c[con]) === 9 ? 's' : 't'; } const soglia = q.ord.length <= 3 ? 5 : q.ord.length <= 5 ? 4.500 : 4; return v + (r() - .5) * 2.200 <= soglia ? 's' : 't'; }
  return { val, mano, io, finita, verso, tieni, scambia, scopri, pensa };
})();
if (typeof module !== 'undefined') module.exports = CUCU;
