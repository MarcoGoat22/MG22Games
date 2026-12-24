// Fisica del curling: pietre che scivolano piano, girano su se stesse e curvano; la scopa le fa andare più lontano e più dritte.
const CW = 3, ZF = -11.4, ZV = 9, RB = .43, RC = 1.95, ATT = .95, KU = .15, VM = 7.4; // RC raggio del bersaglio, VM velocità massima
const pietra = (k, y = {}) => ({ x: 0, z: ZV, y: 0, vx: 0, vz: 0, r: RB, m: 1, k, g: 0, gi: 0, sc: 0, giu: 0, t: 'b', ...y });
const copia = s => ({ ...s, c: s.c.map(b => ({ ...b })) }), ferma = b => b.giu || (Math.abs(b.vx) + Math.abs(b.vz) < .02), ferme = s => s.c.every(b => ferma(b) && !b.via);
const dove = (o, t) => { const q = o.amp ? Math.sin(t * o.vel + (o.fase || 0)) * o.amp : 0; return [o.x + q, o.z]; };
function passo(s, h, ev) {
  s.t += h; const C = s.c;
  for (const b of C) {
    if (b.via) { b.via += h; b.x += b.vx * h; b.z += b.vz * h; b.vx *= 1 - 4 * h; b.vz *= 1 - 4 * h; if (b.via > .7) { b.giu = 1; b.via = 0; b.vx = b.vz = 0; } continue; }
    if (b.giu) continue; let v = Math.hypot(b.vx, b.vz); if (v < .02) { b.vx = b.vz = 0; b.gi *= 1 - 4 * h; continue; }
    let a = ATT * (s.att || 1) * (1 - .36 * (b.sc || 0)); if (s.neve) for (const [x, z, r] of s.neve) if (Math.hypot(b.x - x, b.z - z) < r) a = ATT * 2.6 * (1 - .5 * (b.sc || 0));
    const n = Math.max(0, v - a * h) / v; b.vx *= n; b.vz *= n; v *= n; const w = b.g * KU / (v + .45) * (1 - .75 * (b.sc || 0)) * h * (s.giro || 1), c = Math.cos(w), q = Math.sin(w); [b.vx, b.vz] = [b.vx * c - b.vz * q, b.vx * q + b.vz * c]; if (s.vento) b.vx += s.vento * h * Math.min(1, v); b.x += b.vx * h; b.z += b.vz * h; b.gi = b.g * (1 + v * .35);
  }
  for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const a = C[i], b = C[j]; if (a.giu || b.giu || a.via || b.via) continue; const dx = b.x - a.x, dz = b.z - a.z, R = a.r + b.r, d2 = dx * dx + dz * dz; if (d2 >= R * R || d2 < 1e-9) continue; const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, M = a.m + b.m, sp = R - d; a.x -= nx * sp * b.m / M; a.z -= nz * sp * b.m / M; b.x += nx * sp * a.m / M; b.z += nz * sp * a.m / M; const v = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz; if (v >= 0) continue; const J = -1.88 * v / (1 / a.m + 1 / b.m); a.vx -= J / a.m * nx; a.vz -= J / a.m * nz; b.vx += J / b.m * nx; b.vz += J / b.m * nz; b.g = -a.g * .5; a.g *= .6; a.sc = b.sc = 0; ev?.('urto', a, b, -v); }
  for (const b of C) { if (b.giu || b.via) continue;
    for (const o of s.o) { const [ox, oz] = dove(o, s.t); if (o.tipo === 'buca') { if (Math.hypot(b.x - ox, b.z - oz) < o.r - .05) { b.giu = 1; b.vx = b.vz = 0; b.tuffo = 1; ev?.('buca', b, o); } continue; } const l = o.l / 2 || 0, c = Math.cos(o.a || 0), q = Math.sin(o.a || 0), t = clamp((b.x - ox) * c + (b.z - oz) * q, -l, l), dx = b.x - ox - c * t, dz = b.z - oz - q * t, R = b.r + o.r, d = Math.hypot(dx, dz); if (d >= R || d < 1e-6) continue; const nx = dx / d, nz = dz / d; b.x += nx * (R - d); b.z += nz * (R - d); const v = b.vx * nx + b.vz * nz; if (v < 0) { b.vx -= 1.75 * v * nx; b.vz -= 1.75 * v * nz; b.sc = 0; ev?.('osta', b, o, -v); } }
    if (s.corsie) { const L = b.k ? 1 : -1; if (b.x * L < b.r + .1) { b.x = L * (b.r + .1); b.vx = 0; } }
    if (Math.abs(b.x) > CW - b.r * .4 || b.z < ZF + b.r * .4) { b.via = .001; b.sc = 0; ev?.('fuori', b); } }
}
function tira(b, a, f, g) { b.vx = Math.cos(a) * VM * f; b.vz = Math.sin(a) * VM * f; b.g = g; b.sc = 0; }
function finoInFondo(s, b, spazza = 0, max = 14) { const h = 1 / 60; for (let t = 0; t < max; t += h) { b.sc = ferma(b) || b.via || b.giu ? 0 : spazza; passo(s, h); if (t > .2 && ferme(s)) break; } return s; }
function prova(s0, b0, a, f, g, spazza = 0) { const s = copia(s0), b = { ...b0, giu: 0 }; tira(b, a, f, g); s.c.push(b); return finoInFondo(s, b, spazza); }
// dove si fermerebbe da sola la pietra in corsa
function arrivo(s0, b0, spazza = 0) { const s = { ...s0, c: [], o: s0.o.filter(o => o.tipo !== 'buca') }, b = { ...b0 }; s.c.push(b); finoInFondo(s, b, spazza); return b; }
function traccia(s0, b0, a, f, g) { const s = { ...s0, c: [], o: [] }, b = { ...b0, giu: 0 }, P = []; tira(b, a, f, g); s.c.push(b); for (let n = 0; n < 900; n++) { if (n % 10 === 0) P.push([b.x, b.z]); passo(s, 1 / 60); if (b.via || b.giu || (n > 20 && ferma(b))) break; } return P.slice(0, Math.ceil(P.length * .42)); }
const dist = (s, b) => b.giu || b.via ? 99 : Math.hypot(b.x - s.cx, b.z - s.cz), dentro_ = (s, b) => dist(s, b) < RC * (s.rag || 1) + b.r * .9;
// conta solo chi è sul bersaglio: un punto per ogni pietra più vicina della migliore avversaria
function punteggio(s) { const L = s.c.filter(b => b.t === 'b' && dentro_(s, b)).map(b => [dist(s, b), b.k]).sort((a, b) => a[0] - b[0]); if (!L.length) return { k: -1, n: 0, d: 99 }; const k = L[0][1]; let n = 0; while (n < L.length && L[n][1] === k) n++; return { k, n, d: L[0][0] }; }
// avversario: prova tanti tiri, sceglie il migliore, poi gli trema la mano
function ragiona(s, b, k, l, quanti = 60, meta) {
  const ora = punteggio(s), nem = s.c.filter(c => !c.giu && c.k !== k), val = q => { if (meta) return meta(q); const r = punteggio(q), mie = Math.min(4, ...q.c.filter(c => c.k === k).map(c => dist(q, c))); return (r.k === k ? r.n * 10 : r.k < 0 ? 0 : -r.n * 10) - mie * 2.4; }; let V_ = -1e9, top = null;
  for (let i = 0; i < quanti; i++) { const boc = nem.length && ora.k !== k && ora.k >= 0 && i % 3 === 2, m = boc ? nem.reduce((a, c) => dist(s, c) < dist(s, a) ? c : a) : { x: s.cx, z: s.cz }, g = i % 2 ? 1 : -1, D = Math.hypot(m.x - b.x, m.z + (boc ? 0 : caso(-.7, .9)) - b.z) + (boc ? caso(3, 9) : 0), f = clamp(Math.sqrt(2 * ATT * (s.att || 1) * D) / VM * (s.neve ? caso(1, 1.25) : 1), .2, 1), a = Math.atan2(m.z - b.z, m.x - b.x) - g * caso(-.02, .16) + (s.o.length ? caso(-.1, .1) : 0) - (s.vento || 0) * caso(0, .25); const v = val(prova(s, b, a, f, g)) + caso(0, 9) * (1 - l); if (v > V_) { V_ = v; top = { a, f, g }; } }
  const e = mix(.05, .005, l); return { a: top.a + caso(-e, e) * .9, f: clamp(top.f * caso(1 - e * 1.7, 1 + e * .9), .15, 1), g: top.g, w: V_ };
}
