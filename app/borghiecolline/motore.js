/* Tessere: lati N E S O. b = borgo, s = strada, c = campo. f: pezzi [tipo, lati, stemma]; a = abbazia (nessun lato). n = quante nel sacchetto. */
const TIPI = [
  { n: 3, l: 'cccc', f: [['a', []]] }, { n: 2, l: 'ccsc', f: [['a', []], ['s', [2]]] },
  { n: 1, l: 'bbbb', f: [['b', [0, 1, 2, 3], 1]] }, { n: 2, l: 'bbcb', f: [['b', [0, 1, 3]]] }, { n: 1, l: 'bbcb', f: [['b', [0, 1, 3], 1]] },
  { n: 1, l: 'bbsb', f: [['b', [0, 1, 3]], ['s', [2]]] }, { n: 1, l: 'bbsb', f: [['b', [0, 1, 3], 1], ['s', [2]]] },
  { n: 3, l: 'bbcc', f: [['b', [0, 1]]] }, { n: 1, l: 'bbcc', f: [['b', [0, 1], 1]] }, { n: 3, l: 'bbss', f: [['b', [0, 1]], ['s', [2, 3]]] }, { n: 1, l: 'bbss', f: [['b', [0, 1], 1], ['s', [2, 3]]] },
  { n: 1, l: 'bcbc', f: [['b', [0, 2]]] }, { n: 1, l: 'bcbc', f: [['b', [0, 2], 1]] }, { n: 2, l: 'bcbc', f: [['b', [0]], ['b', [2]]] }, { n: 2, l: 'bbcc', f: [['b', [0]], ['b', [1]]] },
  { n: 4, l: 'bccc', f: [['b', [0]]] }, { n: 4, l: 'bscs', f: [['b', [0]], ['s', [1, 3]]] }, { n: 3, l: 'bssc', f: [['b', [0]], ['s', [1, 2]]] }, { n: 3, l: 'bcss', f: [['b', [0]], ['s', [2, 3]]] }, { n: 3, l: 'bsss', f: [['b', [0]], ['s', [1]], ['s', [2]], ['s', [3]]] },
  { n: 6, l: 'scsc', f: [['s', [0, 2]]] }, { n: 7, l: 'ccss', f: [['s', [2, 3]]] }, { n: 4, l: 'csss', f: [['s', [1]], ['s', [2]], ['s', [3]]] }, { n: 1, l: 'ssss', f: [['s', [0]], ['s', [1]], ['s', [2]], ['s', [3]]] }
];
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], PARTENZA = 16;
const lato = (t, r, d) => TIPI[t].l[(d + 4 - r) % 4]; // lato d della tessera t girata di r quarti
const cx = (x, y) => x + ',' + y;
/* tav: { "x,y": { t, r, o: [pezzo, persona] | null } } */
const sta = (tav, t, r, x, y) => { let v = 0; if (tav[cx(x, y)]) return false; for (let d = 0; d < 4; d++) { const q = tav[cx(x + DX[d], y + DY[d])]; if (!q) continue; v++; if (lato(q.t, q.r, (d + 2) % 4) !== lato(t, r, d)) return false; } return v > 0; };
function posti(tav, t) { const o = {}, visti = new Set(); for (const k in tav) { const [a, b_] = k.split(',').map(Number); for (let d = 0; d < 4; d++) { const x = a + DX[d], y = b_ + DY[d], c = cx(x, y); if (visti.has(c) || tav[c]) continue; visti.add(c); const g_ = [0, 1, 2, 3].filter(r => sta(tav, t, r, x, y)); if (g_.length) o[c] = g_; } } return o; }
const pezzoDa = (q, d) => { const e = (d + 4 - q.r) % 4; return TIPI[q.t].f.findIndex(f => f[1].includes(e)); };
/* segue un borgo o una strada: celle, stemmi, omini [persona, cella, pezzo], chiuso */
function segui(tav, k, p) {
  const tipo = TIPI[tav[k].t].f[p][0]; if (tipo === 'a') { const [x, y] = k.split(',').map(Number); let n = 0; for (let a = -1; a < 2; a++) for (let b_ = -1; b_ < 2; b_++) if (tav[cx(x + a, y + b_)]) n++; const o = tav[k].o; return { tipo, celle: [k], n, chiuso: n === 9, omini: o && o[0] === p ? [[o[1], k, p]] : [], pezzi: [k + '/' + p] }; }
  const fila = [[k, p]], visti = new Set([k + '/' + p]), celle = new Set(), omini = []; let ste = 0, chiuso = true;
  while (fila.length) { const [c, i] = fila.pop(), q = tav[c], f = TIPI[q.t].f[i], [x, y] = c.split(',').map(Number); celle.add(c); if (f[2]) ste++; if (q.o && q.o[0] === i) omini.push([q.o[1], c, i]); for (const e of f[1]) { const d = (e + q.r) % 4, v = cx(x + DX[d], y + DY[d]), z = tav[v]; if (!z) { chiuso = false; continue; } const j = pezzoDa(z, (d + 2) % 4), h = v + '/' + j; if (!visti.has(h)) { visti.add(h); fila.push([v, j]); } } }
  return { tipo, celle: [...celle], n: celle.size, ste, chiuso, omini, pezzi: [...visti] };
}
const valore = s => s.tipo === 'a' ? s.n : s.tipo === 's' ? s.n : (s.n + s.ste) * (s.chiuso ? 2 : 1);
const padroni = s => { const c = [0, 0]; s.omini.forEach(o => c[o[0]]++); const m = Math.max(...c); return m ? [0, 1].filter(i => c[i] === m) : []; };
const liberi = (tav, k) => TIPI[tav[k].t].f.map((f, i) => i).filter(i => !segui(tav, k, i).omini.length);
/* dopo la posa in k: pezzi chiusi da pagare. Toglie gli omini e ritorna [{s, v, chi:[..]}] */
function incassa(tav, k, solo) { const fatti = new Set(), o = [], [x, y] = k.split(',').map(Number); const prova = (c, i) => { const s = segui(tav, c, i); if (!s.chiuso || fatti.has(s.pezzi[0]) || s.pezzi.some(p => fatti.has(p))) return; s.pezzi.forEach(p => fatti.add(p)); if (s.omini.length) o.push({ s, v: valore(s), chi: padroni(s) }); }; TIPI[tav[k].t].f.forEach((_, i) => prova(k, i)); for (let a = -1; a < 2; a++) for (let b_ = -1; b_ < 2; b_++) { const c = cx(x + a, y + b_), q = tav[c]; if (q && c !== k && TIPI[q.t].f[0][0] === 'a') prova(c, 0); } if (!solo) o.forEach(e => e.s.omini.forEach(m => tav[m[1]].o = null)); return o; }
/* fine partita: quello che resta sul tavolo */
function resti(tav) { const o = [], fatti = new Set(); for (const k in tav) { const q = tav[k]; if (!q.o || fatti.has(k + '/' + q.o[0])) continue; const s = segui(tav, k, q.o[0]); s.pezzi.forEach(p => fatti.add(p)); o.push({ s, v: valore(s), chi: padroni(s) }); } return o; }
if (typeof module !== 'undefined') module.exports = { TIPI, posti, sta, segui, valore, padroni, liberi, incassa, resti, PARTENZA, cx };
