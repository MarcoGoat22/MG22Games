/* Regole pure di "Gatti sui tetti". Tetto 5 x 6, celle numerate per righe. Un gatto è "in vista" se ha accanto (sopra, sotto, ai lati) un lucernario acceso o un altro gatto.
   x: { gatti:[cella x8], ladro, sosp:[1/0 x8], notte, luci:[1/0 x4], turno:[4 gatti], usati:[], passo, visto:null|0|1 (com'era il ladro all'ultima notte) } */
const COL = 5, RIG = 6, LUCI = [6, 13, 21, 23], CAMINI = [3, 16], USCITE = [0, 29], NOTTI = 5, CHI = { 1: [1, 0, 0, 1], 0: [0, 1, 1, 0] }; // 1 = guardia, 0 = ladro: chi muove, a notti alterne
const vicine = c => [c >= COL && c - COL, c < COL * (RIG - 1) && c + COL, c % COL && c - 1, c % COL < COL - 1 && c + 1].filter(v => v !== false && v !== 0 || v === 0 && (c === 1 || c === COL));
const piena = c => LUCI.includes(c) || CAMINI.includes(c), VIC = Array.from({ length: COL * RIG }, (_, c) => vicine(c));
const G = {
  nuovo(x, caso, mescola) { const libere = Array.from({ length: COL * RIG }, (_, i) => i).filter(c => !piena(c) && !USCITE.includes(c)); x.gatti = mescola(libere).slice(0, 8); x.ladro = caso(8); x.sosp = Array(8).fill(1); x.notte = 0; x.luci = [1, 1, 1, 1]; x.visto = null; x.turno = []; G.notte(x, mescola); },
  notte(x, mescola) { x.notte++; x.turno = x.notte % 2 ? mescola([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4) : [0, 1, 2, 3, 4, 5, 6, 7].filter(i => !x.prima.includes(i)); x.prima = [...x.turno]; x.usati = []; x.passo = 0; },
  tocca: x => CHI[x.notte % 2][x.passo], // 1 guardia, 0 ladro
  inVista: (x, i, g = x.gatti) => VIC[g[i]].some(c => g.includes(c) || (LUCI.includes(c) && x.luci[LUCI.indexOf(c)])),
  mete(x, i, tutti) { const v = new Map([[x.gatti[i], 0]]), q = [x.gatti[i]]; while (q.length) { const c = q.shift(), d = v.get(c); if (d < 3) VIC[c].forEach(n => { if (!piena(n) && !v.has(n)) { v.set(n, d + 1); q.push(n); } }); } const fuga = tutti ? x.visto === 0 && G.tocca(x) === 0 : G.puoFuggire(x, i); return [...v.keys()].filter(c => (c === x.gatti[i] || !x.gatti.includes(c)) && (!USCITE.includes(c) || fuga)); },
  puoFuggire: (x, i) => x.visto === 0 && i === x.ladro && G.tocca(x) === 0,
  muovi(x, i, c) { x.gatti[i] = c; x.usati.push(i); if (USCITE.includes(c)) return 'fuga'; x.passo++; return x.passo > 3 ? 'testimone' : 'mossa'; },
  testimone(x) { const v = x.gatti.map((_, i) => G.inVista(x, i)); x.visto = v[x.ladro] ? 1 : 0; const fuori = []; v.forEach((q, i) => { if (x.sosp[i] && q !== v[x.ladro]) { x.sosp[i] = 0; fuori.push(i); } }); return fuori; },
  spegne(x) { const k = { 2: 0, 3: 3, 4: 1 }[x.notte]; if (k != null) x.luci[k] = 0; return k; }
};
/* il ladro guidato dal telefono: vuole restare confuso fra più sospetti possibile, meglio se nell'ombra e vicino a un'uscita */
function menteLadro(x, R = Math.random, furbo = 1) {
  let m = null; for (const i of x.turno.filter(q => !x.usati.includes(q))) for (const c of [...G.mete(x, i)]) { if (USCITE.includes(c)) return [i, c]; const g = [...x.gatti]; g[i] = c; const io = G.inVista(x, x.ladro, g); let s = 0; x.sosp.forEach((q, k) => { if (q && G.inVista(x, k, g) === io) s++; }); const d = Math.min(...USCITE.map(u => Math.abs(u % COL - g[x.ladro] % COL) + Math.abs((u / COL | 0) - (g[x.ladro] / COL | 0)))); const v = furbo * (s * 2 + (io ? 0 : 1.6) - d * .22 * (s > 1 ? 1 : .3)) + R() * 1.4; if (!m || v > m[2]) m = [i, c, v]; } return m;
}
function menteGuardia(x, R = Math.random) { // solo per le prove: divide i sospetti a metà
  let m = null; const n = x.sosp.filter(Boolean).length; for (const i of x.turno.filter(q => !x.usati.includes(q))) for (const c of G.mete(x, i)) { const g = [...x.gatti]; g[i] = c; let s = 0; x.sosp.forEach((q, k) => { if (q && G.inVista(x, k, g)) s++; }); const v = -Math.abs(s - n / 2) - (n - s) * .05 + R() * .5; if (!m || v > m[2]) m = [i, c, v]; } return m; }
if (typeof module !== 'undefined') module.exports = { G, menteLadro, menteGuardia, NOTTI, LUCI, VIC, CAMINI, USCITE };
