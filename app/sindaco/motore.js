// Il mandato: una carta al mese, quattro bisogni da tenere lontani dallo zero e dal cento
const MANDATO = (() => {
  const C = typeof CARTE !== 'undefined' ? CARTE : require('./carte.js'), K = Object.fromEntries(C.map(c => [c.k, c]));
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const BIS = [['c', 'Cassa'], ['g', 'Gente'], ['d', 'Decoro'], ['n', 'Nervi']], DURATA = 60, PESI = [1.200, 1.450, 1.750];
  const SEGUITI = new Set(C.flatMap(c => [c.ea.poi, c.eb.poi]).filter(Boolean));
  const nuovo = (seme, o = {}) => ({ seme, m: 0, v: { c: 50, g: 50, d: 50, n: 50 }, ri: [], usate: [], coda: [], ora: 'in1', peso: o.peso || 1, fine: null, scelte: [] });
  const vale = (q, c) => { if (c.co === 'mai' || SEGUITI.has(c.k)) return false; if (!c.co) return true; if (c.co[0] === 'm') return q.m > +c.co.slice(2); return q.ri.includes(c.co); };
  function pesca(q) { const r = semi(q.seme + q.m * 613 + q.scelte.length); const pr = q.coda.find(x => x[1] <= q.m); if (pr) { q.coda.splice(q.coda.indexOf(pr), 1); return pr[0]; } let p = C.filter(c => vale(q, c) && !q.usate.includes(c.k)); if (!p.length) { q.usate = q.usate.slice(-20); p = C.filter(c => vale(q, c) && !q.usate.includes(c.k)); } const u = K[q.ora]?.w, d = p.filter(c => c.w !== u); if (d.length) p = d; const w = p.map(c => c.co && c.co[0] !== 'm' ? 5 : 1), t = w.reduce((a, b) => a + b); let x = r() * t; for (let i = 0; i < p.length; i++) if ((x -= w[i]) < 0) return p[i].k; return p[0].k; }
  // col passare dei mesi le scelte pesano di più
  const effetto = (q, e) => Object.fromEntries(Object.entries(e.m).map(([k, x]) => [k, Math.round(x * (k === 'g' && x > 0 ? .85 : 1) * (q.ora === 'in1' ? 1 : (.92 + Math.min(.55, q.m * .008)) * q.peso))]));
  function scegli(q, destra) { const c = K[q.ora], e = destra ? c.eb : c.ea, d = effetto(q, e); for (const k in d) q.v[k] = Math.max(0, Math.min(100, q.v[k] + d[k])); e.giu.forEach(x => q.ri = q.ri.filter(y => y !== x)); e.su.forEach(x => q.ri.includes(x) || q.ri.push(x)); if (e.poi) q.coda.push([e.poi, q.m + 2 + (q.m + c.k.length) % 3]); q.usate.push(q.ora); q.scelte.push(q.ora + (destra ? 'd' : 's')); q.m++; for (const [k] of BIS) if (q.v[k] <= 0 || q.v[k] >= 100) { q.fine = k + (q.v[k] <= 0 ? '0' : '1'); break; } if (!q.fine && q.m >= DURATA) q.fine = 'ok'; if (!q.fine) q.ora = pesca(q); return d; }
  return { C, K, BIS, DURATA, PESI, nuovo, scegli, effetto, semi };
})();
if (typeof module !== 'undefined') module.exports = MANDATO;
