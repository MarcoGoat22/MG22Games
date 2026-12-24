// Persone fatte di ossa in 3D, disegnate morbide. Una posa è un elenco di angoli in gradi:
// ogni arto è [avanti, di lato, avanti (seconda metà), di lato (seconda metà)]. 0 = giù, 180 = su.
const POSE = {
  fermo: { lf: 3, ls: 0, tw: 0, aL: [6, 13, 24, 8], aR: [6, 13, 24, 8], gL: [4, 6, -4, 5], gR: [4, 6, -4, 5], su: 0, hp: 0 },
  largo: { lf: 1, ls: 0, tw: 0, aL: [2, 24, 8, 15], aR: [2, 24, 8, 15], gL: [2, 21, -1, 17], gR: [2, 21, -1, 17], su: 0, hp: 4 },
  carica: { lf: 14, ls: -9, tw: 0, aL: [45, 78, 40, 88], aR: [-55, 24, -30, 20], gL: [26, 4, 2, 2], gR: [-42, 12, -118, 8], su: 0, hp: -10 },
  colpo: { lf: 4, ls: -12, tw: 0, aL: [-8, 82, 10, 80], aR: [-10, 42, 0, 34], gL: [6, 5, -8, 2], gR: [34, 8, 24, 5], su: 0, hp: -12 },
  finito: { lf: -8, ls: -8, tw: 0, aL: [-35, 66, -20, 60], aR: [40, 34, 60, 22], gL: [-4, 4, -14, 2], gR: [88, -8, 74, -8], su: 0, hp: 0 },
  salto: { lf: -4, ls: 0, tw: 0, aL: [160, 26, 172, 14], aR: [160, 26, 172, 14], gL: [28, 12, -62, 10], gR: [6, 12, -78, 10], su: 0, hp: 8 },
  siu: { lf: -7, ls: 0, tw: 0, aL: [-26, 40, -16, 34], aR: [-26, 40, -16, 34], gL: [8, 27, -2, 22], gR: [8, 27, -2, 22], su: 0, hp: 14 },
  cielo: { lf: -5, ls: 0, tw: 0, aL: [168, 16, 178, 4], aR: [168, 16, 178, 4], gL: [4, 7, -4, 6], gR: [4, 7, -4, 6], su: 0, hp: 20 },
  conserte: { lf: -4, ls: 0, tw: 0, aL: [22, 16, 78, -66], aR: [26, 16, 88, -70], gL: [3, 14, -2, 11], gR: [3, 14, -2, 11], su: 0, hp: 8 },
  medita: { lf: 0, ls: 0, tw: 0, aL: [24, 32, 64, 24], aR: [24, 32, 64, 24], gL: [84, 62, 74, -62], gR: [84, 62, 74, -62], su: 0, hp: 0 },
  aereo: { lf: 8, ls: 10, tw: 0, aL: [0, 86, 0, 92], aR: [0, 86, 0, 92], gL: [18, 5, -8, 4], gR: [-14, 5, -48, 4], su: 0, hp: 6 },
  pugno: { lf: -5, ls: 4, tw: 0, aL: [12, 22, 62, 6], aR: [160, 14, 178, 2], gL: [4, 11, -4, 8], gR: [4, 11, -4, 8], su: 0, hp: 16 },
  pollice: { lf: 0, ls: 0, tw: 0, aL: [4, 26, 20, 14], aR: [54, 18, 142, -26], gL: [4, 9, -4, 7], gR: [4, 9, -4, 7], su: 0, hp: 4 },
  triste: { lf: 12, ls: 0, tw: 0, aL: [150, 34, 208, -34], aR: [150, 34, 208, -34], gL: [6, 8, -4, 6], gR: [6, 8, -4, 6], su: 0, hp: -24 },
  barriera: { lf: 4, ls: 0, tw: 0, aL: [14, 5, 34, -38], aR: [14, 5, 34, -38], gL: [3, 3, -3, 3], gR: [3, 3, -3, 3], su: 0, hp: -6 }
};
function misto(a, b, t) { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => lerp(v, b[k][i], t)) : lerp(a[k], b[k], t); return o; }
function corsa(f, v = 1) {
  const g = s => { const a = Math.sin(f + s), c = Math.cos(f + s); return [a * 44 * v + 6, 3, a * 44 * v - 14 - Math.max(0, c) * 78 * v, 2]; }, b = s => { const a = Math.sin(f + s); return [a * 46 * v, 12, a * 46 * v + 70 * v + 8, -8]; };
  return { lf: 12 * v, ls: 0, tw: 0, aL: b(Math.PI), aR: b(0), gL: g(0), gR: g(Math.PI), su: Math.abs(Math.cos(f)) * .05 * v, hp: 0 };
}
const specchio = p => ({ ...p, ls: -p.ls, aL: p.aR, aR: p.aL, gL: p.gR, gR: p.gL });

const arto = (o, l, a1, a2, L1, L2) => { const d = (p, s) => [l * Math.sin(s * RAD), -Math.cos(s * RAD) * Math.cos(p * RAD), Math.cos(s * RAD) * Math.sin(p * RAD)], u = d(a1[0], a1[1]), v = d(a2[0], a2[1]), m = [o[0] + u[0] * L1, o[1] + u[1] * L1, o[2] + u[2] * L1]; return [m, [m[0] + v[0] * L2, m[1] + v[1] * L2, m[2] + v[2] * L2]]; };
// posa -> punti nel mondo
function ossa(p, x, z, giro, alt = 1) {
  const lf = p.lf * RAD, ls = p.ls * RAD, T = [Math.sin(ls), Math.cos(ls) * Math.cos(lf), Math.sin(lf)], R = [Math.cos(ls), -Math.sin(ls), 0];
  const M = (o, v, k) => [o[0] + v[0] * k, o[1] + v[1] * k, o[2] + v[2] * k], b = [0, 0, 0], collo = M(b, T, .52);
  const j = { b, collo, sL: M(M(b, T, .47), R, -.2), sR: M(M(b, T, .47), R, .2), aL: M(b, R, -.1), aR: M(b, R, .1), testa: M(collo, [T[0], T[1], T[2] - p.hp * .004], .19) };
  [j.eL, j.mL] = arto(j.sL, -1, p.aL, [p.aL[2], p.aL[3]], .28, .27); [j.eR, j.mR] = arto(j.sR, 1, p.aR, [p.aR[2], p.aR[3]], .28, .27);
  [j.gL, j.pL] = arto(j.aL, -1, p.gL, [p.gL[2], p.gL[3]], .43, .43); [j.gR, j.pR] = arto(j.aR, 1, p.gR, [p.gR[2], p.gR[3]], .43, .43);
  for (const s of ['L', 'R']) { const g = j['g' + s], q = j['p' + s], t = Math.atan2(q[2] - g[2], g[1] - q[1]) * .7; j['t' + s] = [q[0] + (s === 'L' ? -.03 : .03), q[1] + Math.sin(t) * .15 - .02, q[2] + Math.cos(t) * .15]; }
  const giu = Math.max(-Math.min(j.pL[1], j.pR[1], j.tL[1], j.tR[1]) + .05, .17) + p.su, c = Math.cos(giro), s = Math.sin(giro), o = { giro, alt };
  for (const k in j) { const v = j[k]; o[k] = [x + (v[0] * c + v[2] * s) * alt, (v[1] + giu) * alt, z + (v[0] * s - v[2] * c) * alt]; }
  return o;
}

// il portiere nasce dai guanti: g = {x, y}, pronto = quanto è ancora in attesa, giu = caduto a terra
function ossaPortiere(g, z, pronto, alt = 1, t = 0) {
  const s = Math.sign(g.x - (g.base || 0)) || 1, dx = Math.abs(g.x - (g.base || 0)), d = liscio((dx - .35) / 1.1), base = g.base || 0;
  let a = [s * Math.max(dx, .25), (g.y - .62)]; { const l = Math.hypot(...a); a = [a[0] / l, clamp(a[1] / l, -.35, .92)]; const m = Math.hypot(...a); a = [a[0] / m, a[1] / m]; }
  const salta = Math.max(0, g.y - 1.98), respiro = Math.sin(t * 3) * .015 * pronto;
  const fermo = [base + (g.x - base) * .82, .8 + salta - Math.max(0, .75 - g.y) * .55 + respiro, z], tuffo = [g.x - a[0] * 1.24, Math.max(.2, g.y - a[1] * 1.24), z];
  const h = fermo.map((v, i) => lerp(v, tuffo[i], d)); let T = [lerp(0, a[0], d), lerp(1, a[1], d)]; { const l = Math.hypot(...T) || 1; T = [T[0] / l, T[1] / l]; }
  const N = [T[1], -T[0]], P = (o, u, k, zz = 0) => [o[0] + u[0] * k, o[1] + u[1] * k, o[2] + zz], ds = lerp(.12, 0, d);
  const c = P(h, T, .5, ds), j = { b: h, collo: P(h, T, .53, ds), testa: P(h, T, .72, ds + .02), giro: Math.PI, incl: Math.atan2(T[0], T[1]), alt };
  // facendo faccia alla camera la sua destra è a sinistra
  j.sR = P(P(h, T, .47, ds), N, -.2); j.sL = P(P(h, T, .47, ds), N, .2); j.aR = P(h, N, -.11); j.aL = P(h, N, .11);
  const ap = lerp(.13, .44, pronto), centro = [g.x, g.y], my = lerp(0, -.05, pronto);
  for (const [k, l] of [['R', -1], ['L', 1]]) {
    const sp = j['s' + k], m = [centro[0] + N[0] * ap * l, centro[1] + N[1] * ap * l + my, z + .16], v = [m[0] - sp[0], m[1] - sp[1], m[2] - sp[2]], len = Math.hypot(...v), mx = .62; if (len > mx) for (let i = 0; i < 3; i++) m[i] = sp[i] + v[i] * mx / len;
    const pie = Math.sqrt(Math.max(0, .3 * .3 - Math.min(len, mx) ** 2 / 4)); j['m' + k] = m; j['e' + k] = [(sp[0] + m[0]) / 2 + N[0] * l * pie, (sp[1] + m[1]) / 2 + N[1] * l * pie - pie * .5 * (1 - d), (sp[2] + m[2]) / 2];
    const an = j['a' + k], vicino = l === s ? 1 : 0;
    const piede = [lerp(an[0] + l * .17, an[0] - T[0] * (vicino ? .55 : .82) + N[0] * l * .14, d), lerp(Math.max(.06, salta * .8), an[1] - T[1] * (vicino ? .5 : .8) + N[1] * l * .2 + (vicino ? 0 : .1), d), z - .02]; piede[1] = Math.max(.06, piede[1]);
    const vg = [piede[0] - an[0], piede[1] - an[1]], lg = Math.hypot(...vg), pg = Math.sqrt(Math.max(0, .43 * .43 - lg * lg / 4)); j['g' + k] = [(an[0] + piede[0]) / 2 + l * pg * .55 * (vg[1] < -.2 ? 1 : .3), Math.max(.1, (an[1] + piede[1]) / 2 + (d > .5 && vicino ? pg * .7 : 0)), z + pg * .8 * (1 - d)];
    j['p' + k] = piede; j['t' + k] = [piede[0] + l * lerp(.07, .02, d) - T[0] * .12 * d, piede[1] - .015, piede[2] + .12 * (1 - d)];
  }
  j.c = c; return j;
}

/* ---------- pennello ---------- */
const scuro = (() => { const m = {}; return (c, k = .78) => m[c + k] ||= '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''); })();
const CONT = '#2c2233';
/* chi: { maglia:[a,b,tipo], pant, calze, num, n, scritta, pelle, cap, taglio, barba, guanti, scarpe } */
function persona(g, j, chi) {
  const S = {}; for (const k in j) if (Array.isArray(j[k]) && j[k].length === 3) { const e = occhio(j[k]); if (e[2] < .4) return; S[k] = [...sch(e), e[2]]; }
  const U = S.b[2] * j.alt, dir = [Math.sin(j.giro), 0, -Math.cos(j.giro)], vis = [j.b[0] - cam.x, 0, j.b[2] - cam.z], vl = Math.hypot(vis[0], vis[2]);
  const via = (dir[0] * vis[0] + dir[2] * vis[2]) / vl > 0, m = chi.maglia, bordo = Math.max(1, U * .022);
  g.lineCap = g.lineJoin = 'round';
  const seg = (a, b, w, c, o, w2) => { g.strokeStyle = g.fillStyle = o ? CONT : c; const e = o ? bordo * 2 : 0; if (w2 === undefined) { g.lineWidth = w * U + e; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); return; } const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, r1 = w * U / 2 + e / 2, r2 = w2 * U / 2 + e / 2; g.beginPath(); g.arc(a[0], a[1], r1, an, an + Math.PI); g.arc(b[0], b[1], r2, an + Math.PI, an + TAU); g.closePath(); g.fill(); };
  // pantaloncino: tondo in vita, orlo dritto
  const braca = (a, b, w, w2, c, o) => { const e = o ? bordo : 0, an = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(an), ny = Math.cos(an), r = w * U / 2 + e, R = w2 * U / 2 + e, bx = b[0] + Math.cos(an) * e, by = b[1] + Math.sin(an) * e; g.fillStyle = o ? CONT : c; g.beginPath(); g.arc(a[0], a[1], r, an + Math.PI / 2, an + Math.PI * 1.5); g.lineTo(bx - nx * R, by - ny * R); g.lineTo(bx + nx * R, by + ny * R); g.closePath(); g.fill(); };
  const mez = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], pel = chi.pelle, pelS = scuro(pel, .86);
  const gamba = s => ({ z: (S['g' + s][3] + S['a' + s][3]) / 2 + .17, f: o => {
    const a = S['a' + s], k = S['g' + s], p = S['p' + s], t = S['t' + s], lon = s === 'L' ? .88 : 1, sk = lon < 1 ? pelS : pel;
    seg(k, p, .115, scuro(chi.calze, lon), o, .085); if (!o) seg(k, mez(k, p, .16), .112, sk, 0, .108);
    seg(p, t, .095, chi.scarpe || '#f4f1ea', o, .075); seg(a, k, .17, sk, o, .115); braca(a, mez(a, k, .66), .2, .205, scuro(chi.pant, lon), o);
  } });
  const braccio = s => ({ z: (S['e' + s][3] + S['m' + s][3]) / 2 - .02, f: o => {
    const a = S['s' + s], e = S['e' + s], n = S['m' + s], lun = chi.guanti, lon = s === 'L' ? .9 : 1;
    seg(e, n, .085, lun ? scuro(m[0], lon) : lon < 1 ? pelS : pel, o, .068); seg(a, e, .125, lun ? scuro(m[0], lon) : pel, o, .088);
    if (!lun) { seg(a, mez(a, e, .68), .138, scuro(m[0], lon), o, .126); if (!o) seg(mez(a, e, .6), mez(a, e, .68), .128, m[1], 0, .126); }
    g.fillStyle = o ? CONT : lun ? chi.guanti : pel; const r = (lun ? .098 : .056) * U + (o ? bordo : 0); g.beginPath(); g.arc(n[0], n[1], r, 0, TAU); g.fill();
    if (lun && !o) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(n[0] - r * .2, n[1] - r * .2, r * .42, 0, TAU); g.fill(); }
  } });
  const busto = { z: (S.b[3] + S.collo[3]) / 2, f: o => {
    const A = S.sL, B = S.sR, C = S.aR, E = S.aL, strada = () => { g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(S.collo[0], S.collo[1]); g.lineTo(B[0], B[1]); g.lineTo(C[0], C[1]); g.lineTo(E[0], E[1]); g.closePath(); };
    seg(S.collo, S.testa, .115, pelS, o); seg(S.aL, S.aR, .2, chi.pant, o); strada(); g.lineWidth = .13 * U + (o ? bordo * 2 : 0); g.strokeStyle = g.fillStyle = o ? CONT : m[0]; g.fill(); g.stroke(); if (o) return;
    // disegno della maglia, nello spazio della schiena
    const su = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], vy = [(S.b[0] - su[0]) / .47, (S.b[1] - su[1]) / .47], vx = [(B[0] - A[0]) / .4 * (via ? 1 : -1), (B[1] - A[1]) / .4 * (via ? 1 : -1)], lx = Math.hypot(...vx);
    if (lx < U * .12) return;
    g.save(); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(S.collo[0], S.collo[1]); g.lineTo(B[0], B[1]); g.lineTo(C[0], C[1]); g.lineTo(E[0], E[1]); g.closePath(); g.clip();
    g.transform(vx[0], vx[1], vy[0], vy[1], su[0], su[1]);
    const pan = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    if (m[2] === 'righe') for (const x of [-.215, -.045, .125]) pan(x, -.03, .09, .5, m[1]);
    if (m[2] === 'scacchi') for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++) if ((i + k) % 2) pan(-.22 + i * .088, -.04 + k * .088, .088, .088, m[1]);
    if (!chi.guanti) { pan(-.245, .475, .49, .035, m[1]); }
    g.fillStyle = 'rgba(40,20,50,.13)'; g.beginPath(); g.moveTo(.24, -.05); g.quadraticCurveTo(.08, .2, .16, .52); g.lineTo(.26, .52); g.fill();
    if (m[2]) { g.fillStyle = m[0]; if (via && m[2] === 'scacchi') g.fillRect(-.12, .06, .24, .3); }
    g.scale(.01, .01); g.fillStyle = chi.num; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (via) { if (m[2] === 'righe') { g.lineWidth = 3; g.strokeStyle = m[0]; g.lineJoin = 'round'; } g.font = '800 27px "Saira Extra Condensed",sans-serif'; if (m[2] === 'righe') g.strokeText(chi.n, 0, 33); g.fillText(chi.n, 0, 33); if (chi.scritta) { g.font = '700 7.500px "Saira Extra Condensed",sans-serif'; if (m[2] === 'righe') g.strokeText(chi.scritta, 0, 9); g.fillText(chi.scritta, 0, 9, 32); } }
    else { g.font = '800 14px "Saira Extra Condensed",sans-serif'; if (!chi.guanti) { if (m[2]) { g.lineWidth = 3; g.strokeStyle = m[0]; g.strokeText(chi.n, 0, 26); } g.fillText(chi.n, 0, 26); } g.fillStyle = m[1]; g.beginPath(); g.moveTo(-7, -7); g.lineTo(0, 4); g.lineTo(7, -7); g.lineTo(4.5, -8); g.lineTo(0, -1); g.lineTo(-4.5, -8); g.fill(); g.fillStyle = pel; g.beginPath(); g.moveTo(-5, -8); g.lineTo(0, 0); g.lineTo(5, -8); g.fill(); }
    g.restore();
  } };
  const capo = { z: Math.min(S.testa[3], busto.z) - .06, f: o => testa(g, S.testa, .142 * U, j, chi, o, bordo, vis, vl) };
  const parti = [gamba('L'), gamba('R'), braccio('L'), braccio('R'), busto, capo].sort((a, b) => b.z - a.z);
  for (const p of parti) p.f(1); for (const p of parti) p.f(0);
}
function testa(g, p, r, j, chi, o, bordo, vis, vl) {
  // af = angolo del naso rispetto alla camera: 0 guarda qui, π dà le spalle
  const gz = j.giro + (j.guarda || 0), f = [Math.sin(gz), -Math.cos(gz)], v = [vis[0] / vl, vis[2] / vl], sx = f[1] * v[0] - f[0] * v[1], front = -(f[0] * v[0] + f[1] * v[1]), af = Math.atan2(sx, front);
  g.save(); g.translate(p[0], p[1]); g.rotate(j.incl || 0); g.scale(.93, 1.04);
  const cerchio = (x, y, k, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, k, 0, TAU); g.fill(); }, t = chi.taglio, cap = chi.cap;
  if (t === 'gatto') { gatto(g, r, front, o, bordo); g.restore(); return; }
  const gonfio = { ricci: 1.16, riccioli: 1.34, lungo: 1.14, ciuffo: 1.09, corto: 1.07, coda: 1.05, codino: 1.08, rasato: 1.02, berretto: 1.08 }[t] || 1;
  if (o) { g.fillStyle = CONT; g.beginPath(); g.arc(0, 0, r + bordo, 0, TAU); g.fill(); if (t !== 'chierica') { g.beginPath(); g.arc(0, -r * .06, r * gonfio + bordo, Math.PI * .95, TAU + .15); g.fill(); } if (t === 'riccioli' || t === 'lungo') { g.beginPath(); g.ellipse(-sx * r * .2, r * .25, r * 1.16 + bordo, r * .95 + bordo, 0, 0, TAU); g.fill(); } if (/cod/.test(t)) { g.beginPath(); g.ellipse(-sx * r * .95, r * .35, r * .3 + bordo, r * .75 + bordo, 0, 0, TAU); if (front < .5) g.fill(); } g.restore(); return; }
  if (front > 0 && (t === 'riccioli' || t === 'lungo')) { g.fillStyle = scuro(cap, .8); g.beginPath(); g.ellipse(-sx * r * .2, r * .25, r * 1.16, r * .95, 0, 0, TAU); g.fill(); }
  cerchio(0, 0, r, chi.pelle);
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.fillStyle = 'rgba(80,30,40,.13)'; g.beginPath(); g.moveTo(r * .5, -r); g.quadraticCurveTo(r * .95, 0, r * .1, r); g.lineTo(r, r); g.lineTo(r, -r); g.fill();
  // un punto sulla testa: lon = 0 è il naso
  const X = lon => [Math.sin(af + lon) * r, Math.cos(af + lon)];
  if (chi.barba) { g.fillStyle = cap; g.globalAlpha = .5; const [bx, bz] = X(0); if (bz > -.4) { g.beginPath(); g.ellipse(bx * .8, r * .72, r * .86, r * .5, 0, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  for (const l of [-.42, .42]) { const [ex, ez] = X(l); if (ez < .15) continue; g.fillStyle = '#2a1b1c'; g.beginPath(); g.ellipse(ex, r * .06, r * .095 * Math.max(.4, ez), r * .14, 0, 0, TAU); g.fill(); g.strokeStyle = scuro(cap === '#ecd08b' ? '#b58d4a' : cap, .9); g.lineWidth = r * .11; g.beginPath(); g.moveTo(ex - r * .17 * ez, -r * .2); g.lineTo(ex + r * .17 * ez, -r * .22); g.stroke(); }
  { const [nx, nz] = X(0); if (nz > .1) { g.strokeStyle = 'rgba(120,55,45,.55)'; g.lineWidth = r * .08; g.beginPath(); g.moveTo(nx, r * .14); g.lineTo(nx + r * .07, r * .3); g.stroke(); g.strokeStyle = '#7c3436'; g.lineWidth = r * .1; g.beginPath(); if (chi.gioia) { g.fillStyle = '#6d2530'; g.ellipse(nx, r * .52, r * .26 * nz, r * .19, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.fillRect(nx - r * .19 * nz, r * .37, r * .38 * nz, r * .09); } else { g.moveTo(nx - r * .2 * nz, r * .52); g.quadraticCurveTo(nx, r * .6, nx + r * .2 * nz, r * .5); g.stroke(); } } }
  g.restore();
  // capelli: attaccatura alta davanti, bassa dietro
  g.fillStyle = cap; const attacco = fr => t === 'chierica' ? lerp(.35, -.12, fr) : lerp(t === 'rasato' ? .3 : .42, t === 'rasato' ? -.5 : -.42, liscio((fr + .55) / 1.1)); g.beginPath();
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI, x = Math.sin(a), fr = Math.cos(a) * front + x * sx; g.lineTo(x * r * lerp(1, gonfio, .5), attacco(fr) * r * (fr > .6 ? 1 - .1 * Math.cos(i * 2) : 1)); }
  if (t === 'chierica') { for (let i = 12; i >= 0; i--) { const a = -Math.PI / 2 + i / 12 * Math.PI, x = Math.sin(a), fr = Math.cos(a) * front + x * sx; g.lineTo(x * r * 1.02, lerp(-.42, -.12, clamp(fr + .2)) * r); } g.closePath(); g.globalAlpha = .75; g.fill(); g.globalAlpha = 1; g.restore(); return; }
  if (t === 'riccioli' || t === 'ricci') { const R = r * gonfio; for (let i = 0; i <= 9; i++) { const a = -.12 - i / 9 * (Math.PI - .24); g.lineTo(Math.cos(a) * R * .95, Math.sin(a) * R * .95); } g.closePath(); g.fill(); for (let i = 0; i <= 9; i++) { const a = .05 - i / 9 * (Math.PI + .1); cerchio(Math.cos(a) * R * .9, Math.sin(a) * R * .9, r * .25, cap); } }
  else { const R = r * gonfio; g.arc(0, -r * .05, R, 0, Math.PI, true); g.closePath(); g.fill(); }
  if (front < 0 && (t === 'riccioli' || t === 'lungo')) { g.fillStyle = cap; g.beginPath(); g.ellipse(sx * r * -.2, r * .25, r * 1.14, r * .93, 0, 0, TAU); g.fill(); }
  if (/cod/.test(t) && front < .5) { g.fillStyle = scuro(cap, .88); g.beginPath(); g.ellipse(-sx * r * .95, r * .35, r * .28, r * .75, 0, 0, TAU); g.fill(); g.fillStyle = '#c4122f'; g.fillRect(-sx * r * .95 - r * .16, -r * .28, r * .32, r * .12); }
  if (t === 'ciuffo' && front > -.2) { g.beginPath(); g.moveTo(-r * .9 + sx * r * .2, -r * .5); g.quadraticCurveTo(-r * .3, -r * 1.5, r * .75 + sx * r * .2, -r * 1.12); g.quadraticCurveTo(r * 1.05, -r * .7, r * .9, -r * .45); g.closePath(); g.fill(); }
  if (t === 'berretto' && front > -.3) { g.fillStyle = '#3a3c44'; g.beginPath(); g.ellipse(sx * r * .35, -r * .42, r * .98, r * .2, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.ellipse(-r * .35, -r * .72, r * .42, r * .16, -.5, 0, TAU); g.fill();
  g.restore();
}
function gatto(g, r, front, o, bordo) {
  const e = o ? bordo : 0, c = o ? CONT : '#e58f42';
  g.fillStyle = c; for (const l of [-1, 1]) { g.beginPath(); g.moveTo(l * (r * 1.02 + e), -r * .15); g.lineTo(l * (r * .95 + e), -r * 1.35 - e); g.lineTo(l * (r * .2 - e), -r * .82 - e); g.fill(); if (!o) { g.fillStyle = '#a5563a'; g.beginPath(); g.moveTo(l * r * .85, -r * .6); g.lineTo(l * r * .84, -r * 1.12); g.lineTo(l * r * .42, -r * .85); g.fill(); g.fillStyle = c; } }
  g.beginPath(); g.ellipse(0, 0, r * 1.14 + e, r * .98 + e, 0, 0, TAU); g.fill(); if (o) return;
  g.strokeStyle = '#bf6a28'; g.lineWidth = r * .12; g.beginPath(); for (const x of [-.26, 0, .26]) { g.moveTo(x * r, -r * .95); g.lineTo(x * r * .8, -r * .55); } g.stroke();
  if (front < 0) return;
  g.fillStyle = '#f8e2c8'; g.beginPath(); g.ellipse(0, r * .42, r * .52, r * .36, 0, 0, TAU); g.fill();
  g.fillStyle = '#2b1a12'; for (const l of [-1, 1]) { g.beginPath(); g.arc(l * r * .46, -r * .08, r * .16, 0, TAU); g.fill(); } g.fillStyle = '#7c3f2e'; g.beginPath(); g.moveTo(-r * .13, r * .2); g.lineTo(r * .13, r * .2); g.lineTo(0, r * .36); g.fill();
}
// la capra: la vera GOAT, a bordo campo
function capra(g, x, z, h, t, gioia = 0) {
  const p = pro(x, 0, z), k = p[2] * h; g.save(); g.translate(p[0], p[1] - Math.abs(Math.sin(t * 7)) * gioia * k * .22); g.scale(k, k); g.lineJoin = g.lineCap = 'round';
  const forma = (f, c) => { g.beginPath(); f(); g.strokeStyle = CONT; g.lineWidth = .05; g.stroke(); g.fillStyle = c; g.fill(); }, B = '#f6efe4', O = '#d8cbbb';
  for (const [a, c] of [[-.3, O], [.2, O], [-.4, B], [.1, B]]) { forma(() => g.roundRect(a, -.42, .1, .4, .03), c); g.fillStyle = '#4a3d44'; g.fillRect(a + .01, -.07, .08, .06); }
  const cd = Math.sin(t * 9) * .06; forma(() => { g.moveTo(-.45, -.66); g.quadraticCurveTo(-.62, -.78 + cd, -.58, -.9 + cd); g.quadraticCurveTo(-.44, -.84, -.38, -.7); }, B);
  forma(() => g.ellipse(-.1, -.56, .4, .23, 0, 0, TAU), B);
  // maglia numero 7
  forma(() => { g.moveTo(-.3, -.76); g.quadraticCurveTo(-.05, -.83, .2, -.74); g.lineTo(.2, -.4); g.quadraticCurveTo(-.05, -.3, -.3, -.36); g.closePath(); }, '#c4122f'); g.fillStyle = '#f6d98a'; g.font = '800 .3px "Saira Extra Condensed",sans-serif'; g.save(); g.scale(.01, .01); g.font = '800 32px "Saira Extra Condensed",sans-serif'; g.textAlign = 'center'; g.fillText('7', -5, -45); g.restore();
  g.translate(.26, -.78); g.rotate(Math.sin(t * 1.6) * .06 - gioia * .2);
  forma(() => { g.moveTo(-.14, .2); g.lineTo(-.02, -.12); g.lineTo(.14, -.04); g.lineTo(.06, .26); }, B);
  for (const o of [.02, -.06]) forma(() => { g.moveTo(.02 + o, -.2); g.quadraticCurveTo(-.06 + o, -.46, -.26 + o, -.46); g.quadraticCurveTo(-.12 + o, -.36, -.08 + o, -.18); }, '#b59a72');
  forma(() => { g.moveTo(-.1, -.18); g.quadraticCurveTo(.06, -.3, .18, -.18); g.lineTo(.36, .0); g.quadraticCurveTo(.4, .1, .28, .11); g.quadraticCurveTo(.02, .1, -.08, -.02); g.closePath(); }, B);
  forma(() => { g.moveTo(.2, .1); g.quadraticCurveTo(.2, .28, .12, .3); g.quadraticCurveTo(.1, .16, .12, .09); }, O); forma(() => g.ellipse(-.13, -.06, .13, .05, .5, 0, TAU), O);
  g.fillStyle = '#2a1b1c'; g.beginPath(); g.ellipse(.13, -.1, .025, .035, 0, 0, TAU); g.fill(); g.restore();
}
const vesti = (c, extra) => { const n = NAZ[c.naz]; return { ...n, ...c, scritta: (c.corto || '').toUpperCase(), ...extra }; };
const vestiP = p => ({ maglia: [p.maglia, scuro(p.maglia, .7), ''], pant: p.pant, calze: p.maglia, num: '#fff', n: 1, guanti: p.id === 'claude' ? '#f8e2c8' : '#f4f1ea', pelle: p.pelle, cap: p.cap, taglio: p.taglio, barba: p.barba });
