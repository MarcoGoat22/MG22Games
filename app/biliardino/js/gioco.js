// Fisica del biliardino: pallina, stecche, tiri, avversario finto. Unità: il campo è largo 10 e lungo 17,2.
const HW = 5, HL = 8.6, RP = .31, PORTA = 1.9, PIEDE = .33, FONDO = .17, DAVANTI = 1.08, DIETRO = -.78;
// ruolo, omini, distanza tra loro, corsa
const RUOLI = { por: [1, 0, 1.75], dif: [2, 4.2, 2.3], cen: [4, 2.4, .92], att: [3, 3.1, 1.4] };
const POSTI = [['por', 7.525, 0], ['dif', 5.375, 0], ['att', 3.225, 1], ['cen', 1.075, 0], ['cen', -1.075, 1], ['att', -3.225, 0], ['dif', -5.375, 1], ['por', -7.525, 1]];
const verso = k => k ? 1 : -1; // direzione in cui attacca la squadra
let stecche = [], palle = [], mani = [], SU = () => { };
function schiera(due) {
  stecche = POSTI.map(([ruolo, z, k]) => { const [n, sp, cor] = RUOLI[ruolo]; return { ruolo, z, k, n, cor, basi: Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * sp), x: 0, vx: 0, a: 0, calcio: 0, forza: 0, presi: [], gira: 0 }; });
  mani = [0, 1].flatMap(k => due[k] ? ['d', 'a'].map(g => mano(k, g)) : [mano(k, '')]); for (const r of stecche) r.m = mani.find(m => m.k === r.k && (!m.g || m.g === (r.ruolo === 'por' || r.ruolo === 'dif' ? 'd' : 'a')));
}
const mano = (k, g) => ({ k, g, s: 0, ko: 0, storia: [], ia: null });
const nuovaPalla = (x = {}) => { const b = { x: 0, z: 0, y: RP, vx: 0, vz: 0, r: RP, ult: -1, fermo: 0, viva: true, ...x }; palle.push(b); return b; };
// un colpo di tutte le stecche di una mano; cinque in fila molto svelti sono una rullata
function calcia(m, forza) {
  if (m.ko > 0) return false; m.storia = m.storia.filter(t => P3.t - t < 1.5); m.storia.push(P3.t); if (m.storia.length > 4) { m.storia = []; m.ko = 1.5; for (const r of stecche) if (r.m === m) r.gira = 1; SU('rullata', m); return false; }
  for (const r of stecche) if (r.m === m && r.calcio <= .08) { r.calcio = .24; r.forza = clamp(forza); r.presi = []; } SU('stecca', m); return true;
}
const vento = { x: 0, ghiaccio: 0 };
function passo(dt) {
  for (const m of mani) { if (m.ko > 0) m.ko -= dt; if (m.ia) pensa(m, dt); }
  for (const r of stecche) {
    const t = r.m.ko > 0 ? r.x : clamp(r.m.s, -1, 1) * r.cor, v = clamp((t - r.x) * 26, -34, 34), p = r.x; r.x += v * dt; r.vx = (r.x - p) / dt; const d = verso(r.k);
    // si alzano da soli per far passare i tiri dei compagni
    let su = r.via > 0; if (r.via > 0) r.via -= dt; for (const b of palle) { const f = (b.z - r.z) * d; if (f < -.4 && f > -3.4 && b.ult === r.k && b.vz * d > -1) su = true; if (r.calcio <= 0 && f > DIETRO - .2 && f < -.1 && b.vz * d > 3) su = true; }
    if (r.gira > 0) { r.gira -= dt * .8; r.a += dt * 26; if (r.gira <= 0) r.a = 0; continue; }
    if (r.calcio > 0) { r.calcio -= dt; const q = .24 - r.calcio; r.a = q < .035 ? mix(r.a, -.55, .5) : q < .1 ? mix(-.55, 1.15, (q - .035) / .065) : mix(1.15, 0, liscio((q - .1) / .14)); if (q > .04 && q < .125) for (const b of palle) if (b.viva && !r.presi.includes(b)) { const f = (b.z - r.z) * d; if (f < DIETRO || f > DAVANTI + b.r - RP) continue; for (const x0 of r.basi) { const o = b.x - (r.x + x0); if (Math.abs(o) > PIEDE + b.r * 1.15) continue; r.presi.push(b); const V0 = (14 + 23 * r.forza) * (b.lento || 1); b.vz = d * V0; b.vx = clamp(o / .6, -1, 1) * V0 * .42 + clamp(r.vx, -14, 14) * .42 + caso(-.3, .3); b.ult = b.calc = r.k; b.senza = 0; b.fermo = 0; b.tiro = { r, da: b.z }; SU('tiro', b, r, V0, r.x + x0); break; } } }
    else r.a = smorza(r.a, su ? -1.4 : 0, 26, dt); r.su = su;
  }
  const n = 4, h = dt / n; for (let i = 0; i < n; i++) for (const b of palle) if (b.viva) muoviPalla(b, h);
  for (let i = 0; i < palle.length; i++) for (let j = i + 1; j < palle.length; j++) { const a = palle[i], b = palle[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), R = a.r + b.r; if (!a.viva || !b.viva || d >= R || d < 1e-4) continue; const nx = dx / d, nz = dz / d, v = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz, s = (R - d) / 2; a.x -= nx * s; a.z -= nz * s; b.x += nx * s; b.z += nz * s; if (v < 0) { a.vx += nx * v; a.vz += nz * v; b.vx -= nx * v; b.vz -= nz * v; SU('palline', a, -v); } }
}
function muoviPalla(b, h) {
  const v = Math.hypot(b.vx, b.vz), at = vento.ghiaccio ? .06 : .34, k = Math.max(0, 1 - at * h - (vento.ghiaccio ? .1 : .7) * h / Math.max(v, .3)); b.vx = b.vx * k + vento.x * h; b.vz *= k; b.x += b.vx * h; b.z += b.vz * h; b.fermo += h;
  // il campo è appena inclinato: niente angoli morti
  if (v < 2.2) { let vicino = null, D = 9; for (const r of stecche) { const f = (b.z - r.z) * verso(r.k), q = f < DIETRO + .15 ? DIETRO + .15 - f : f > DAVANTI - .2 ? f - DAVANTI + .2 : 0; if (q < D) { D = q; vicino = r; } } if (D > 0 && vicino) b.vz += Math.sign(vicino.z - b.z) * 5 * h; }
  if (Math.abs(b.z) > 6.3 && Math.abs(b.x) > 1.7 && v < 6) b.vx -= Math.sign(b.x) * 7 * h; if (b.fermo > 6) { b.fermo = 3; b.vx += caso(-4, 4); b.vz += caso(-4, 4); }
  const e = .74; if (Math.abs(b.x) > HW - b.r) { const s = Math.sign(b.x); b.x = s * (HW - b.r); if (b.vx * s > 0) { if (Math.abs(b.vx) > 2) SU('sponda', b, Math.abs(b.vx)); b.vx *= -e; } }
  const L = HL - b.r; if (Math.abs(b.z) > L) { const s = Math.sign(b.z), dx = Math.abs(b.x); if (dx < PORTA - b.r * .35) { if (Math.abs(b.z) > HL + b.r * .6) { b.viva = false; SU('gol', b, s > 0 ? 0 : 1); return; } if (dx > PORTA - b.r) { b.x = Math.sign(b.x) * (PORTA - b.r); b.vx *= -.4; } } else { b.z = s * L; if (b.vz * s > 0) { if (Math.abs(b.vz) > 2) SU(dx < PORTA + .3 ? 'palo' : 'sponda', b, Math.abs(b.vz), s > 0 ? 0 : 1); b.vz *= -e; } } }
  for (const r of stecche) { if (Math.abs(r.a) > .8 || r.gira > 0) continue; const zf = r.z + Math.sin(r.a) * 1.5 * verso(r.k); if (Math.abs(b.z - zf) > b.r + FONDO) continue; for (const x0 of r.basi) { const xm = r.x + x0, px = clamp(b.x, xm - PIEDE, xm + PIEDE), pz = clamp(b.z, zf - FONDO, zf + FONDO); let nx = b.x - px, nz = b.z - pz, d = Math.hypot(nx, nz); if (d >= b.r) continue; if (d < 1e-4) { nx = 0; nz = b.z >= r.z ? 1 : -1; d = 1; b.z = zf + nz * (FONDO + b.r); } else { nx /= d; nz /= d; b.x = px + nx * b.r; b.z = pz + nz * b.r; } const vn = (b.vx - r.vx) * nx + b.vz * nz; if (vn < 0) { const f = nz * verso(r.k) > .5, re = f ? .26 : .5; if (vn < -4) { SU('parata', b, r, -vn); } b.vx -= (1 + re) * vn * nx; b.vz -= (1 + re) * vn * nz; if (f) b.vx += (r.vx - b.vx) * .25; if (b.tiro && b.tiro.r.k !== r.k && Math.hypot(b.vx, b.vz) < 5) { b.tiro = null; b.calc = r.k; } b.ult = r.k; if (vn < -1.5) b.fermo = 0; } b.x = clamp(b.x, -HW + b.r, HW - b.r); } }
}
// avversario finto: l va da 0 (dorme) a 1 (campione del lido)
function pensa(m, dt) {
  const l = m.ia.l, I = m.ia; I.te = (I.te || 0) - dt; if (I.te <= 0) { I.te = caso(.25, .7); I.er = caso(-1, 1) * mix(1.15, .12, l); I.mira = caso(-.3, .3); }
  if ((I.oc = (I.oc || 0) - dt) > 0 && I.s !== undefined) { const vm = I.vm * dt; I.o = clamp((I.o || 0) + clamp(I.s - (I.o || 0), -vm, vm), -1, 1); m.s = I.o; } else { I.oc = mix(.3, .035, l); }
  let R = null, B = null, D = 99; for (const b of palle) if (b.viva) for (const r of stecche) if (r.m === m) { const f = (b.z - r.z) * verso(r.k); if (f < DIETRO) continue; const q = f + (b.vz * verso(r.k) > 1 && f > DAVANTI ? 4 : 0); if (q < D) { D = q; R = r; B = b; } }
  if (!R) { I.o = smorza(I.o || 0, 0, 2, dt); m.s = clamp(I.o, -1, 1); return; }
  const d = verso(R.k), f = (B.z - R.z) * d; let x = B.x; if (B.vz * d < -2) { const t = clamp(f / Math.abs(B.vz), 0, .8) * mix(.2, 1, l); x += B.vx * t; const L = HW - B.r; if (x > L) x = 2 * L - x; if (x < -L) x = -2 * L - x; } const vic = f < DAVANTI + .5; x += I.er * (vic ? .45 : 1) + (vic ? I.mira : 0);
  let me = 9, s = 0; for (const x0 of R.basi) { const q = clamp((x - x0) / R.cor, -1, 1), e = Math.abs(x0 + q * R.cor - x) + Math.abs(q - (I.o || 0)) * .15; if (e < me) { me = e; s = q; } } if (I.oc >= mix(.3, .035, l)) { I.s = s; I.vm = mix(3.5, 20, l) / R.cor; }
  if (f < DAVANTI && f > DIETRO && R.basi.some(x0 => Math.abs(B.x - R.x - x0) < PIEDE + .33)) { I.at = (I.at ?? mix(.42, .05, l) * caso(.6, 1.5)) - dt; if (I.at <= 0 && P3.t - (I.ul || -9) > .45) { I.at = undefined; I.ul = P3.t; calcia(m, mix(.12, 1, l) * caso(.7, 1)); } } else I.at = undefined;
}
