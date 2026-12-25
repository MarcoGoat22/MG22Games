// Parcheggio 6x6. Mezzo = [verso 0 orizzontale / 1 verticale, linea, lunghezza]; stato = posizione di ognuno sulla sua linea. Il primo è la tua macchina: esce a destra, terza riga
const FILA = (() => {
  const N = 6;
  // testo: 36 caselle, '.' vuota, 'A' la tua, altre lettere i mezzi
  function leggi(t) { const v = {}; [...t].forEach((c, i) => { if (c !== '.') (v[c] ||= []).push(i); }); const m = [], p = []; for (const c of Object.keys(v).sort()) { const a = v[c], o = a[1] - a[0] === 1 ? 0 : 1; m.push([o, o ? a[0] % N : Math.floor(a[0] / N), a.length]); p.push(o ? Math.floor(a[0] / N) : a[0] % N); } return { m, p }; }
  const piena = (m, p) => { const g = new Uint8Array(36); for (let i = 0; i < m.length; i++) for (let k = 0; k < m[i][2]; k++) g[m[i][0] ? (p[i] + k) * N + m[i][1] : m[i][1] * N + p[i] + k] = 1; return g; };
  // fin dove può scorrere il mezzo i: [min, max]
  function corsa(m, p, i, g = piena(m, p)) { const [o, l, n] = m[i], c = k => g[o ? k * N + l : l * N + k]; let a = p[i], b = p[i]; while (a > 0 && !c(a - 1)) a--; while (b + n < N && !c(b + n)) b++; return [a, b]; }
  const chiave = p => { let k = 0; for (let i = p.length - 1; i >= 0; i--) k = k * 5 + p[i]; return k; };
  const vinta = p => p[0] === 4;
  function vicini(m, p, f) { const g = piena(m, p); for (let i = 0; i < m.length; i++) { const [a, b] = corsa(m, p, i, g); for (let k = a; k <= b; k++) if (k !== p[i]) { const q = p.slice(); q[i] = k; f(q, i, k); } } }
  // strada più breve: elenco di [mezzo, nuova posizione], oppure null
  function risolvi(m, p, max = 200000) { if (vinta(p)) return []; const da = new Map([[chiave(p), null]]); let fr = [p]; while (fr.length) { const nx = []; for (const q of fr) { let r = null; const kq = chiave(q); vicini(m, q, (z, i, k) => { if (r) return; const c = chiave(z); if (da.has(c)) return; da.set(c, [kq, i, k]); if (vinta(z)) r = c; else nx.push(z); }); if (r !== null) { const s = []; let c = r; while (da.get(c)) { const [a, i, k] = da.get(c); s.unshift([i, k]); c = a; } return s; } } if (da.size > max) return null; fr = nx; } return null; }
  return { N, leggi, piena, corsa, risolvi, vicini, chiave, vinta };
})();
if (typeof module !== 'undefined') module.exports = FILA;
