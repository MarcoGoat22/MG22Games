// Ping pong: pallina, racchette, rete, colpi, avversario finto. Lato 0 in basso (z positivo), lato 1 in alto.
const TW = 3.2, TL = 6, RETE = .62, GV = 22, PRESA = .98, RBP = .2;
let palle = [], mani = [], SU = () => { };
const mondo = { g: 1, vento: 0, presa: 1, rete: 1, lento: 1 };
const verso = k => k ? 1 : -1, casa_z = k => k ? -7 : 7;
function schiera(q) { mani = []; for (const k of [0, 1]) for (let i = 0; i < q; i++) { const x = q > 1 ? (i ? 1.6 : -1.6) * (k ? -1 : 1) : 0; mani.push({ k, i, x, z: casa_z(k), px: x, pz: casa_z(k), ax: x, az: casa_z(k), vx: 0, vz: 0, pf: 0, puo: i === 0, ia: null, col: 0 }); } palle = []; }
function nuovaPalla(k, y = {}) { const b = { x: 0, y: 1.2, z: casa_z(k), vx: 0, vy: 0, vz: 0, ax: 0, l: k, rim: 0, viva: true, r: RBP, tieni: mani.find(m => m.k === k && m.puo), ta: 0, scambi: 0, cade: null, ...y }; palle.push(b); return b; }
// dove cade: la usano il segno a terra e l'avversario
function futuro(b, fino) { const c = { ...b }, h = 1 / 90; let cade = fino && b.rim ? { x: b.x, z: b.z, t: 0 } : null; for (let t = 0; t < 3; t += h) { c.vy -= GV * mondo.g * h; c.vx += (c.ax + mondo.vento) * h; c.x += c.vx * h; c.y += c.vy * h; c.z += c.vz * h; if (c.y < c.r && c.vy < 0) { if (Math.abs(c.x) > TW || Math.abs(c.z) > TL) return { cade, fuori: 1, x: c.x, z: c.z, t }; if (!cade) { cade = { x: c.x, z: c.z, t }; if (!fino) return { cade }; c.vy *= -.86; c.vz *= .93; c.ax *= .6; } else return { cade, x: c.x, z: c.z, y: c.y, t }; } if (fino && cade && Math.abs(c.z) > fino) return { cade, x: c.x, z: c.z, y: c.y, t }; } return { cade }; }
function colpisci(m, b, serve) {
  const s = verso(m.k), o = m.ia ? m.ia.mossa || { q: .3, off: 0, vl: 0 } : null, q = serve ? clamp(o ? o.q * .7 : m.pf / 30, .05, .55) : o ? clamp(o.q, 0, 1.6) : clamp(m.pf / 30, 0, 1.3), off = clamp(serve ? 0 : o ? o.off : (b.x - m.x) / (PRESA * mondo.presa), -1, 1), vl = clamp(o ? o.vl : m.vx, -16, 16), alta = b.y > 1.75 && q > .6 && !serve;
  const tx = clamp(b.x * .3 + off * 2.35 + vl * .12, -3.5, 3.5); b.l = m.k; b.rim = 0; b.tieni = null; b.rete = 0; tira(b, q, tx, -vl * .55, alta); b.scambi++; m.col = 1; m.ultima = serve ? null : { b, tx, alta, t: .11 }; if (m.ia) m.ia.mossa = null; SU('colpo', b, m, q, alta, serve); for (const n of mani) if (n.ia && n.k !== m.k) n.ia.pensa = 0;
}
// dà alla pallina la curva che cade in tx, tanto più tesa e profonda quanto più forte è il colpo
function tira(b, q, tx, ax, alta) {
  const s = verso(b.l), prof = 2.8 + Math.min(q, 1) * 2.2 + Math.max(0, q - 1.1) * 5 + caso(-.25, .25), rit = (1 + Math.min(.75, b.scambi * .032)) * mondo.lento, g = GV * mondo.g, z0 = b.z, y0 = Math.max(.35, b.y); let T = mix(.98, .52, Math.min(q, 1)) / rit * Math.sqrt(1 / mondo.g) * (alta ? .74 : 1); b.ax = clamp(ax, -7, 7); const ac = b.ax + mondo.vento;
  for (let i = 0; i < 12; i++) { b.vz = (s * prof - z0) / T; b.vy = (b.r - y0 + .5 * g * T * T) / T; const t = -z0 / b.vz, y = y0 + b.vy * t - .5 * g * t * t; if (y > RETE * mondo.rete + b.r + .06 || (q > 1 && y0 < .8)) break; T *= 1.07; }
  b.vx = (tx - b.x - .5 * ac * T * T) / T; b.y = y0; b.q = q; b.eff = Math.abs(b.ax); b.cade = futuro(b);
}
// una spinta arrivata un attimo dopo il contatto vale lo stesso
function tardi(m, dt) { const u = m.ultima; if (!u) return; if ((u.t -= dt) <= 0 || m.ia || !u.b.viva || u.b.l !== m.k || u.b.z * verso(m.k) > -1.5) return m.ultima = null; const q = clamp(m.pf / 30, 0, 1.3); if (q > u.b.q + .12) tira(u.b, q, u.tx, u.b.ax, u.alta); }
function perde(b, k, perche) { if (!b.viva) return; b.viva = false; b.morta = 0; SU('punto', b, k, perche); }
function passo(dt) {
  for (const m of mani) { if (m.ia) pensa(m, dt); const s = m.k ? -1 : 1; m.ax = clamp(m.ax, -TW - .5, TW + .5); m.az = s * clamp(m.az * s, 3.1, 8.3); m.x = smorza(m.x, m.ax, 38, dt); m.z = smorza(m.z, m.az, 38, dt); m.vx = mix(m.vx, (m.x - m.px) / dt, .5); m.vz = mix(m.vz, (m.z - m.pz) / dt, .5); m.px = m.x; m.pz = m.z; m.pf = Math.max(m.vz * verso(m.k), m.pf - dt * 90, 0); m.col = Math.max(0, m.col - dt * 4.5); tardi(m, dt); }
  for (const b of palle) { const n = Math.max(1, Math.ceil(dt / (1 / 180))), h = dt / n; for (let i = 0; i < n; i++) vola(b, h); if (b.tieni) { const m = b.tieni; b.x = m.x; b.z = m.z + verso(m.k) * .25; b.y = 1.1 + Math.abs(Math.sin(P3.t * 4)) * .5; b.ta += dt; if (m.ia ? b.ta > 1 : (b.ta > .35 && m.pf > 5) || b.ta > 7) { if (m.ia) m.ia.mossa = { q: mix(.2, .8, m.ia.l) * caso(.6, 1), off: 0, vl: caso(-14, 14) }; colpisci(m, b, true); } } }
}
function vola(b, h) {
  if (b.tieni) return; const z0 = b.z; b.vy -= GV * mondo.g * h; if (b.viva) b.vx += (b.ax + mondo.vento) * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h; if (!b.viva) { b.morta += h; if (b.y < b.r && Math.abs(b.x) < TW && Math.abs(b.z) < TL && b.vy < 0) { b.y = b.r; b.vy *= -.7; } return; }
  const top = RETE * mondo.rete; if (z0 * b.z < 0 && b.y < top + b.r * .9 && Math.abs(b.x) < TW + .3) { if (b.y > top - .02) { b.vy = 3.4; b.vz *= .5; b.vx *= .7; SU('nastro', b); b.cade = futuro(b); } else { b.z = z0; b.vz *= -.14; b.vx *= .3; b.ax = 0; b.rete = 1; b.cade = null; SU('rete', b); } }
  if (b.y < b.r && b.vy < 0) { if (Math.abs(b.x) <= TW + b.r * .5 && Math.abs(b.z) <= TL + b.r * .5) { b.y = b.r; const lato = b.z > 0 ? 0 : 1, v = -b.vy; b.vy *= -.86; b.vz *= .93; b.ax *= .6; SU('rimbalzo', b, lato, v); if (lato === b.l) return perde(b, b.l, b.rete ? 'rete' : 'corta'); if (++b.rim > 1) return perde(b, 1 - b.l, 'due'); b.cade = null; } else if (b.y < -.6) return perde(b, b.rim ? 1 - b.l : b.l, b.rim ? 'passata' : 'fuori'); }
  if (Math.abs(b.z) > 11 || Math.abs(b.x) > 9) return perde(b, b.rim ? 1 - b.l : b.l, b.rim ? 'passata' : 'fuori');
  if (b.rim === 1) for (const m of mani) { if (m.k === b.l || !m.puo) continue; const s = m.k ? -1 : 1, d = (b.z - m.z) * s; if (d > -.3 && d < 1 && Math.abs(b.x - m.x) < PRESA * mondo.presa + b.r * .5 && b.y < 4.5) { if (m.ia && Math.random() < 0) continue; colpisci(m, b); break; } }
}
// avversario: vede dove arriva, ci va con un po' di errore, sceglie dove mandarla
function pensa(m, dt) {
  const A = m.ia, l = A.l, s = m.k ? -1 : 1, b = palle.filter(b => b.viva && b.l !== m.k && !b.tieni).sort((a, c) => (c.z - a.z) * s)[0], tie = palle.find(b => b.tieni === m); let X = m.puo ? 0 : (m.i ? -1.8 : 1.8) * s, Z = casa_z(m.k);
  if (tie) { A.xs ??= caso(-1.8, 1.8); X = A.xs; } else A.xs = undefined;
  if (b && m.puo) { if (!A.pensa) { A.pensa = 1; A.rit = mix(.42, .05, l); A.err = (Math.random() + Math.random() + Math.random() - 1.5) * mix(1.5, .5, l) * (1 + Math.min(1, b.scambi * .04)  + (b.eff || 0) * .06 * (1 - l * .6) + (b.q || 0) * mix(.55, .2, l)); const dov = A.meta ? A.meta(b, m) : null; const av = mani.find(q => q.k !== m.k), via = Math.random() < l * .85 ? -Math.sign(av.x || caso(-1, 1)) : caso(-1, 1); A.mossa = { q: clamp(mix(.12, .92, l) * caso(.6, 1.08), 0, 1), off: dov ? 0 : clamp(via * mix(.35, .85, l) * caso(.6, 1), -.95, .95), vl: Math.random() < l ? caso(-12, 12) : 0, dov }; if (Math.random() < mix(.1, .015, l)) A.mossa.q = 1.5; }
    if ((A.rit -= dt) <= 0 && b.rim < 2) { const f = futuro(b, Math.abs(Z)); if (f.x !== undefined && !f.fuori) { const dov = A.mossa?.dov; if (dov) { A.mossa.off = clamp((dov[0] - f.x * .3) / 2.35, -1, 1); A.mossa.q = clamp((Math.abs(dov[1]) - 2.5) / 2.5, 0, 1); A.mossa.vl = 0; } X = f.x + A.err; } } }
  const vm = mix(5.5, 17, l) * dt, dx = X - m.ax, dz = Z - m.az; m.ax += clamp(dx, -vm, vm); m.az += clamp(dz, -vm, vm);
}
