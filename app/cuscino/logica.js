// Ragionamento sulla griglia: lo usano sia il generatore dei quadri sia i suggerimenti nel gioco.
// q = { n, r: [zona di ogni casella], s: [colonna del gatto di ogni riga] }; m = stato: 0 libera, 1 esclusa, 2 gatto
const LOG = (() => {
  const vicine = (n, i) => { const y = i / n | 0, x = i % n, o = []; for (let a = y - 1; a <= y + 1; a++) for (let b = x - 1; b <= x + 1; b++) if ((a !== y || b !== x) && a >= 0 && b >= 0 && a < n && b < n) o.push(a * n + b); return o; };
  const tocca = (q, i, j) => { const n = q.n, a = i / n | 0, b = j / n | 0, c = i % n, d = j % n; return i !== j && (a === b || c === d || q.r[i] === q.r[j] || (Math.abs(a - b) < 2 && Math.abs(c - d) < 2)); };
  function linee(q) { const n = q.n, l = []; for (let k = 0; k < n; k++) { l.push({ t: 'riga', k, c: [...Array(n)].map((_, x) => k * n + x) }); l.push({ t: 'colonna', k, c: [...Array(n)].map((_, y) => y * n + k) }); l.push({ t: 'cuscino', k, c: q.r.flatMap((r, i) => r === k ? [i] : []) }); } return l; }
  // prossimo passo ragionato: { tipo:'gatto', i, l } oppure { tipo:'no', via:[caselle], perche:{...} }; liv = difficoltà del ragionamento
  function passo(q, m, L = linee(q)) {
    const n = q.n, lib = l => l.c.filter(i => m[i] === 0), aperte = L.filter(l => !l.c.some(i => m[i] === 2));
    // dopo ogni gatto, le caselle che lui esclude
    for (let i = 0; i < n * n; i++) if (m[i] === 2) { const v = []; for (let j = 0; j < n * n; j++) if (m[j] === 0 && tocca(q, i, j)) v.push(j); if (v.length) return { tipo: 'no', liv: 0, via: v, perche: { c: 'gatto', i } }; }
    for (const l of aperte) { const c = lib(l); if (c.length === 1) return { tipo: 'gatto', liv: 1, i: c[0], l }; }
    // gruppo chiuso in una sola linea
    for (const l of aperte) { const c = lib(l); if (!c.length) continue; for (const o of aperte) if (o !== l && (l.t === 'cuscino') !== (o.t === 'cuscino') && c.every(i => o.c.includes(i))) { const v = lib(o).filter(i => !c.includes(i)); if (v.length) return { tipo: 'no', liv: 2, via: v, perche: { c: 'dentro', l, o } }; } }
    // un gatto qui lascerebbe un altro posto senza gatto
    for (const l of aperte) { const c = lib(l); if (c.length > 5) continue; const v = []; for (let j = 0; j < n * n; j++) if (m[j] === 0 && !c.includes(j) && c.every(i => tocca(q, i, j))) v.push(j); if (v.length) return { tipo: 'no', liv: c.length < 3 ? 2 : 3, via: v, perche: { c: 'soffoca', l } }; }
    // due o tre cuscini chiusi in due o tre righe (o colonne)
    const cu = aperte.filter(l => l.t === 'cuscino');
    for (const t of ['riga', 'colonna']) { const f = i => t === 'riga' ? i / n | 0 : i % n, r = aperte.filter(l => l.t === t);
      const occ = cu.map(l => [l, new Set(lib(l).map(f))]);
      const gira = (sc, k0, un) => { if (sc.length > 1 && un.size === sc.length) { const v = []; for (let j = 0; j < n * n; j++) if (m[j] === 0 && un.has(f(j)) && !sc.some(l => l.k === q.r[j])) v.push(j); if (v.length) return { tipo: 'no', liv: 2 + sc.length, via: v, perche: { c: 'gruppo', t, cuscini: sc, linee: [...un] } }; } if (sc.length > 3) return null; for (let k = k0; k < occ.length; k++) { const u = new Set([...un, ...occ[k][1]]); if (u.size > 4) continue; const x = gira([...sc, occ[k][0]], k + 1, u); if (x) return x; } return null; };
      const x = gira([], 0, new Set()); if (x) return x; }
    return null;
  }
  function applica(q, m, p) { if (p.tipo === 'gatto') m[p.i] = 2; else for (const i of p.via) m[i] = 1; }
  function valuta(q) { const m = Array(q.n * q.n).fill(0), L = linee(q); let mas = 0, som = 0, k = 0; for (; k < 400; k++) { if (m.filter(x => x === 2).length === q.n) return { ok: true, mas, som }; const p = passo(q, m, L); if (!p) return { ok: false }; applica(q, m, p); mas = Math.max(mas, p.liv); som += [0, 1, 3, 6, 9, 12, 15][p.liv]; } return { ok: false }; }
  // soluzioni (fino a max)
  function risolvi(q, max = 2) { const n = q.n, o = [], cu = new Array(n).fill(0); const v = (y, col, pr, s) => { if (o.length >= max) return; if (y === n) { o.push(s.slice()); return; } for (let x = 0; x < n; x++) { const r = q.r[y * n + x]; if (col >> x & 1 || cu[r] || (y && Math.abs(x - pr) < 2)) continue; cu[r] = 1; s.push(x); v(y + 1, col | 1 << x, x, s); s.pop(); cu[r] = 0; } }; v(0, 0, -9, []); return o; }
  const leggi = t => { const [r, s] = t.split(' '), n = s.length; return { n, r: [...r].map(c => c.charCodeAt(0) - 97), s: [...s].map(c => parseInt(c, 36)) }; };
  return { vicine, tocca, linee, passo, applica, valuta, risolvi, leggi };
})();
if (typeof module !== 'undefined') module.exports = LOG;
