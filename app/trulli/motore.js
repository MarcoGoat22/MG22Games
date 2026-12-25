// Regole e avversario. Stato: { h:[25 livelli 0-3], t:[25 tetti], w:[[a,b],[c,d]] posizioni (-1 = non ancora messo) }
const VIC = Array.from({ length: 25 }, (_, c) => { const r = c / 5 | 0, k = c % 5, v = []; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if ((x || y) && r + y >= 0 && r + y < 5 && k + x >= 0 && k + x < 5) v.push((r + y) * 5 + k + x); return v; });
const chiE = (s, c) => { for (let p = 0; p < 2; p++) for (let i = 0; i < 2; i++) if (s.w[p][i] === c) return [p, i]; return null; };
const libera = (s, c) => !s.t[c] && !chiE(s, c);
const oltre = (a, b) => { const r = 2 * (b / 5 | 0) - (a / 5 | 0), k = 2 * (b % 5) - a % 5; return r >= 0 && r < 5 && k >= 0 && k < 5 ? r * 5 + k : -1; }; // casella dietro b, vista da a
/* dove può andare la persona i di p: o = { potere, basso (non può salire), no (casella vietata) } */
function passi(s, p, i, o = {}) { const da = s.w[p][i]; if (da < 0) return [];
  return VIC[da].filter(c => { if (s.t[c] || s.h[c] - s.h[da] > (o.basso ? 0 : 1) || c === o.no) return false; const q = chiE(s, c); if (!q) return true; if (q[0] === p) return false; if (o.potere === 'sposa') return true; if (o.potere === 'caprone') { const d = oltre(da, c); return d >= 0 && libera(s, d); } return false; }); }
const cantieri = (s, c, no) => VIC[c].filter(d => d !== no && libera(s, d));
const alza_ = (s, c, tetto) => { if (tetto || s.h[c] === 3) s.t[c] = 1; else s.h[c]++; };
/* avversario: cerca in avanti per 1, 2 o 3 mosse */
const CENTRO = Array.from({ length: 25 }, (_, c) => 2 - Math.max(Math.abs((c / 5 | 0) - 2), Math.abs(c % 5 - 2)));
function valuta(s, p) { let v = 0; for (let q = 0; q < 2; q++) { let u = 0; for (let i = 0; i < 2; i++) { const c = s.w[q][i], h = s.h[c]; u += [0, 14, 40][h] + CENTRO[c] * 3; for (const d of VIC[c]) if (!s.t[d]) { const k = s.h[d] - h; if (k <= 1) u += 1 + s.h[d] * (k === 1 ? 3 : 1.5); } } v += q === p ? u : -u; } return v; }
function mosse(s, p) { const m = []; for (let i = 0; i < 2; i++) { const da = s.w[p][i]; for (const c of passi(s, p, i)) { if (s.h[c] === 3 && s.h[da] < 3) { m.unshift([i, c, -1]); continue; } s.w[p][i] = c; for (const d of cantieri(s, c)) m.push([i, c, d]); s.w[p][i] = da; } } return m; }
function cerca(s, p, prof, a, b, fine) { const m = mosse(s, p); if (!m.length) return -9000 - prof; if (m[0][2] < 0) return 9000 + prof; if (!prof) return valuta(s, p); if (performance.now() > fine) return valuta(s, p);
  for (const [i, c, d] of m) { const da = s.w[p][i], h = s.h[d], t = s.t[d]; s.w[p][i] = c; alza_(s, d); const v = -cerca(s, 1 - p, prof - 1, -b, -a, fine); s.w[p][i] = da; s.h[d] = h; s.t[d] = t; if (v >= b) return v; if (v > a) a = v; } return a; }
function pensa(s0, p, livello) { const s = JSON.parse(JSON.stringify(s0)), fine = performance.now() + 1100, m = mosse(s, p); if (!m.length) return null; if (m[0][2] < 0) return m[0];
  const voti = m.map(([i, c, d]) => { const da = s.w[p][i], h = s.h[d], t = s.t[d]; s.w[p][i] = c; alza_(s, d); const v = -cerca(s, 1 - p, livello - 1, -99999, 99999, livello < 3 ? 1e12 : 0); s.w[p][i] = da; s.h[d] = h; s.t[d] = t; return v + Math.random() * (livello === 1 ? 14 : 2); });
  let o = voti.map((v, k) => k).sort((x, y) => voti[y] - voti[x]);
  if (livello === 3) { let best = -99999, w = o[0]; for (const k of o.slice(0, 40)) { if (performance.now() > fine) break; const [i, c, d] = m[k], da = s.w[p][i], h = s.h[d], t = s.t[d]; s.w[p][i] = c; alza_(s, d); const v = -cerca(s, 1 - p, 2, -99999, -best, fine) + Math.random(); s.w[p][i] = da; s.h[d] = h; s.t[d] = t; if (v > best) { best = v; w = k; } } return m[w]; }
  return m[o[0]]; }
