"use strict";
/* Finestre: attrezzi comuni a tutti gli ambienti (caso, colori, luce del giorno, strati, forme, piante). */
const TAU = Math.PI * 2, { sin, cos, min, max, abs, floor, sqrt, atan2, pow, hypot, PI, exp, round, ceil } = Math;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
const liscia = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* numeri a caso ripetibili: stesso seme, stesso disegno */
const caso = seme => {
  let a = (seme * 2654435761) >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.tra = (x, y) => x + f() * (y - x);
  f.uno = l => l[floor(f() * l.length)];
  f(); return f;
};
const h1 = n => { n = sin(n * 127.1 + 11.7) * 43758.5453; return n - floor(n); };
/* rumore morbido, da -1 a 1 */
const onda = (x, s = 0) => { const i = floor(x), f = x - i, u = f * f * (3 - 2 * f); return mix(h1(i + s * 57), h1(i + 1 + s * 57), u) * 2 - 1; };

/* ---------- colori ---------- */
const _hex = new Map();
const rgb = c => {
  if (typeof c !== 'string') return c;
  let v = _hex.get(c);
  if (!v) { const n = parseInt(c.slice(1), 16); v = [n >> 16, (n >> 8) & 255, n & 255]; _hex.set(c, v); }
  return v;
};
const misto = (a, b, t) => { a = rgb(a); b = rgb(b); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
const css = (c, a = 1) => { c = rgb(c); return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; };

/* ---------- luce ----------
   E e' l'aria che tutti gli ambienti respirano: misure, giorno di crescita, ora, colore della luce. */
const E = { W: 1600, H: 900, px: 1, giorno: 1, gf: 1, ora: 12, e: 1, sera: false, lk: 0, mese: 5, meteo: 'sereno' };
/* elevazione del sole -> cielo alto, cielo medio, orizzonte, luce sulle cose, foschia, stelle */
const CIELI = [
  [-.45, '#0d1838', '#1c2d5c', '#36497e', '#7484b6', '#2c4072', 1],
  [-.2, '#131f45', '#2b3767', '#645c8e', '#7c86b6', '#454d80', .85],
  [-.06, '#2b3a6b', '#7a6a95', '#d99a8e', '#a08fae', '#8d7899', .35],
  [.05, '#50689a', '#c99aa0', '#f6b98a', '#e2b2a0', '#d9a698', .05],
  [.2, '#6f9cc4', '#c4cfd2', '#fbd9a6', '#fbdcb4', '#e6d3bd', 0],
  [.5, '#6aa6d6', '#a9d0e2', '#e4efe6', '#fff6e4', '#cfe2e2', 0],
  [1.01, '#5b9ed6', '#9acbe6', '#dff0ee', '#ffffff', '#cde4ea', 0]];
const ALBE = [[-.06, '#33477a', '#8b7ba3', '#eaa99a', '#a79bb8', '#9a88a8', .3], [.05, '#6c8fc0', '#d8b4ba', '#ffd0a0', '#ecc6b4', '#e0bcae', .03]];
const luceDi = (e, sera) => {
  const T = CIELI.slice(); if (!sera) { T[2] = ALBE[0]; T[3] = ALBE[1]; }
  let i = 0; while (i < T.length - 2 && e > T[i + 1][0]) i++;
  const a = T[i], b = T[i + 1], k = clamp((e - a[0]) / (b[0] - a[0]));
  E.alto = misto(a[1], b[1], k); E.medio = misto(a[2], b[2], k); E.basso = misto(a[3], b[3], k);
  E.amb = misto(a[4], b[4], k); E.foschia = misto(a[5], b[5], k); E.stelle = mix(a[6], b[6], k);
  E.notte = 1 - liscia(-.16, .16, e); E.oro = max(0, 1 - abs(e - .06) / .22);
};
const giornoAnno = d => floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
/* alba e tramonto veri, circa quelli dell'Abruzzo */
const soleDi = d => {
  const k = cos((giornoAnno(d) + 10) / 365 * TAU), dst = d.getTimezoneOffset() < new Date(d.getFullYear(), 0, 1).getTimezoneOffset() ? 1 : 0;
  const su = 6.05 + 1.35 * k + dst, giu = 18.05 - 1.4 * k + dst, h = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  let e; if (h >= su && h <= giu) e = sin(PI * (h - su) / (giu - su)); else { const n = 24 - (giu - su), q = h > giu ? h - giu : h + 24 - giu; e = -sin(PI * q / n); }
  return { e, sera: h > (su + giu) / 2 || h < su - 3, h, corso: clamp((h - su) / (giu - su)) };
};
const FISSE = { giorno: { e: .85, sera: false, corso: .4 }, alba: { e: .05, sera: false, corso: .06 }, tramonto: { e: .06, sera: true, corso: .93 }, notte: { e: -.6, sera: true, corso: .5 } };
let _ck = new Map(), _eprima = 9, _sprima;
const aggiornaLuce = (d, scelta) => {
  const s = { ...soleDi(d), ...(FISSE[scelta] || {}) }, q = round(s.e * 90) / 90;
  E.corso = s.corso; E.ora = s.h; E.mese = d.getMonth(); E.adesso = d;
  if (q !== _eprima || s.sera !== _sprima) { _eprima = q; _sprima = s.sera; E.e = q; E.sera = s.sera; luceDi(q, s.sera); E.lk++; _ck.clear(); }
};
/* C: colore del disegno visto alla luce di adesso */
const C = (c, a = 1) => {
  if (typeof c !== 'string') { return `rgba(${c[0] * E.amb[0] / 255 | 0},${c[1] * E.amb[1] / 255 | 0},${c[2] * E.amb[2] / 255 | 0},${a})`; }
  if (a !== 1) { const v = rgb(c); return `rgba(${v[0] * E.amb[0] / 255 | 0},${v[1] * E.amb[1] / 255 | 0},${v[2] * E.amb[2] / 255 | 0},${a})`; }
  let v = _ck.get(c); if (!v) { const r = rgb(c); v = `rgb(${r[0] * E.amb[0] / 255 | 0},${r[1] * E.amb[1] / 255 | 0},${r[2] * E.amb[2] / 255 | 0})`; _ck.set(c, v); }
  return v;
};
const cl = c => { c = rgb(c); return [c[0] * E.amb[0] / 255, c[1] * E.amb[1] / 255, c[2] * E.amb[2] / 255]; };
/* L: colore lontano, mangiato dalla foschia */
const L = (c, k, a = 1) => css(misto(cl(c), E.foschia, k), a);

/* ---------- strati e figurine gia' disegnate ---------- */
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, ceil(w)); c.height = max(1, ceil(h)); return c; };
class Strati {
  constructor() { this.m = new Map(); }
  /* disegna una volta sola e riusa finche' la chiave non cambia */
  usa(g, nome, chiave, fai, q = 1, op) {
    let s = this.m.get(nome);
    if (!s || s.k !== chiave) {
      const p = E.px * q, w = ceil(E.W * p), h = ceil(E.H * p);
      if (!s || s.c.width !== w || s.c.height !== h) s = { c: tela(w, h) };
      const x = s.c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.setTransform(p, 0, 0, p, 0, 0);
      fai(x); s.k = chiave; this.m.set(nome, s);
    }
    if (g) g.drawImage(s.c, 0, 0, E.W, E.H);
    return s.c;
  }
  /* figurina: riquadro (x0,y0,w,h) attorno all'origine, alla scala s */
  fig(nome, chiave, x0, y0, w, h, s, fai) {
    let f = this.m.get(nome);
    if (!f || f.k !== chiave) {
      const p = E.px * s; f = { c: tela(w * p, h * p), k: chiave, x0, y0, w, h };
      const x = f.c.getContext('2d'); x.setTransform(p, 0, 0, p, -x0 * p, -y0 * p); fai(x); this.m.set(nome, f);
    }
    return f;
  }
  butta() { for (const s of this.m.values()) if (s.c) s.c.width = s.c.height = 0; this.m.clear(); }
}
const posa = (g, f, x, y, s = 1, dir = 1, rot = 0, taglio = 0) => {
  g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (taglio) g.transform(1, 0, taglio, 1, 0, 0); g.scale(s * dir, s);
  g.drawImage(f.c, f.x0, f.y0, f.w, f.h); g.restore();
};

/* ---------- forme ---------- */
const ell = (g, x, y, rx, ry = rx, r = 0) => { g.beginPath(); g.ellipse(x, y, max(0, rx), max(0, ry), r, 0, TAU); g.fill(); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
/* curva morbida che passa per tutti i punti [[x,y],...] */
const curva = (g, p, chiusa = true) => {
  const n = p.length, q = i => chiusa ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  g.beginPath(); g.moveTo(p[0][0], p[0][1]);
  for (let i = 0; i < (chiusa ? n : n - 1); i++) {
    const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2);
    g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
  }
  if (chiusa) g.closePath();
};
const forma = (g, p) => { curva(g, p); g.fill(); };
/* ramo, zampa, collo: linea curva che si assottiglia. p punti, w mezzi spessori */
const arto = (g, p, w) => {
  const s = [], n = p.length, N = 7, W = i => Array.isArray(w) ? w[clamp(i, 0, w.length - 1)] : w;
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < N; k++) {
    const t = k / N, a = p[max(0, i - 1)], b = p[i], c = p[i + 1], d = p[min(n - 1, i + 2)], f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
    s.push([f(0), f(1), mix(W(i), W(i + 1), t)]);
  }
  s.push([p[n - 1][0], p[n - 1][1], W(n - 1)]);
  const A = [], B = [];
  for (let i = 0; i < s.length; i++) { const a = s[max(0, i - 1)], b = s[min(s.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = hypot(dx, dy) || 1, o = s[i][2]; A.push([s[i][0] - dy / l * o, s[i][1] + dx / l * o]); B.push([s[i][0] + dy / l * o, s[i][1] - dx / l * o]); }
  g.beginPath(); g.moveTo(...A[0]); for (const q of A) g.lineTo(q[0], q[1]);
  const f = s[s.length - 1], an = atan2(A[A.length - 1][1] - f[1], A[A.length - 1][0] - f[0]); if (f[2] > .01) g.arc(f[0], f[1], f[2], an, an - PI, true);
  for (let i = B.length - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  const o = s[0], ao = atan2(B[0][1] - o[1], B[0][0] - o[0]); if (o[2] > .01) g.arc(o[0], o[1], o[2], ao, ao - PI, true);
  g.closePath(); g.fill();
};
const alone = (g, x, y, r, c, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, css(c, a)); q.addColorStop(.35, css(c, a * .38)); q.addColorStop(1, css(c, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
const sfuma = (g, y0, y1, ...f) => { const q = g.createLinearGradient(0, y0, 0, y1); f.forEach((c, i) => q.addColorStop(i / (f.length - 1), c)); return q; };
/* lucina gia' sfumata, da usare tante volte per fotogramma */
const luci = {};
const lucina = (g, x, y, r, c, a = 1) => {
  let k = luci[c]; if (!k) { k = luci[c] = tela(64, 64); alone(k.getContext('2d'), 32, 32, 32, c, 1); }
  if (a <= .004) return; const p = g.globalAlpha; g.globalAlpha = p * min(1, a); g.drawImage(k, x - r, y - r, r * 2, r * 2); g.globalAlpha = p;
};

/* ---------- cielo ---------- */
const STELLE = (() => { const r = caso(77), l = []; for (let i = 0; i < 420; i++) l.push([r(), pow(r(), 1.25), .4 + pow(r(), 5) * 1.5, r() * TAU, r()]); return l; })();
const cielo = (S, g, t, o = {}) => {
  const { W, H } = E, or = (o.oriz || .7) * H;
  S.usa(g, 'cielo', E.lk + '|' + round(E.corso * 60), x => {
    x.fillStyle = sfuma(x, 0, or, css(E.alto), css(misto(E.alto, E.medio, .75)), css(E.medio), css(misto(E.medio, E.basso, .7)), css(E.basso)); x.fillRect(0, 0, W, H);
    if (E.stelle > .02) for (const s of STELLE) { const y = s[1] * or * .95; x.fillStyle = css(s[4] > .8 ? '#ffe2c0' : '#e9f0ff', E.stelle * (.25 + .5 * h1(s[3])) * (1 - pow(y / or, 3))); ell(x, s[0] * W, y, s[2] * .8); }
    if (o.astro !== 0) {
      const giorno = E.e > -.12;
      if (giorno) { const k = E.corso, X = W * mix(.12, .88, o.dx ? 1 - k : k), Y = or - (or * .8) * max(-.02, E.e) * (o.alt || .85); E.solex = X; E.soley = Y; alone(x, X, Y, H * .62, mix(1, 0, E.oro) > .5 ? '#fff6dc' : '#ffcf95', .55 * liscia(-.12, .04, E.e)); if (E.e > -.07) { x.fillStyle = css(misto('#ffd9a0', '#fffaf0', clamp(E.e * 2.4)), .95); ell(x, X, Y, 27); } }
      if (E.stelle > .3) { const X = W * (o.luna || .77), Y = or * .27, a = liscia(.3, .8, E.stelle); alone(x, X, Y, 230, '#c9d8ff', .3 * a); x.fillStyle = css('#f4f0df', a); ell(x, X, Y, 25); x.fillStyle = css('#dcd8c8', .5 * a); ell(x, X - 7, Y - 5, 5); ell(x, X + 8, Y + 6, 7, 6); ell(x, X + 5, Y - 10, 3); }
    }
  });
  if (E.stelle > .2) for (let i = 0; i < 46; i++) { const s = STELLE[i * 3], y = s[1] * or * .8, a = E.stelle * max(0, sin(t * (.5 + s[4]) + s[3])) * (1 - y / or); lucina(g, s[0] * W, y, 5 + s[2] * 2.5, '#ffffff', a * .85); }
};
/* nuvole: sbuffi morbidi che scorrono piano */
const nuvole = (S, g, t, o = {}) => {
  const { W, H } = E, n = o.n ?? 5, r = caso(o.seme || 5), al = (o.a ?? .8) * mix(1, .5, E.notte);
  for (let i = 0; i < n; i++) {
    const f = S.fig('nuv' + (i % 4) + (o.seme || ''), E.lk, -260, -95, 520, 160, .6, x => {
      const q = caso(i * 7 + (o.seme || 5)), chiaro = misto(misto('#ffffff', E.basso, .25 + .35 * E.oro), E.alto, E.notte * .72), scuro = misto(E.medio, chiaro, .35), P = [];
      for (let k = 0; k < 34; k++) { const u = (k + q()) / 34 * 2 - 1, R = (1 - u * u * .72) * q.tra(20, 50) * (.75 + .4 * sin(k * .55 + i)); P.push([u * 190, -R * .5 + q.tra(-6, 10), R]); }
      for (const [X, Y, R] of P) { const z = x.createRadialGradient(X, Y + 12, 0, X, Y + 12, R * 1.25); z.addColorStop(0, css(scuro, .75)); z.addColorStop(.6, css(scuro, .4)); z.addColorStop(1, css(scuro, 0)); x.fillStyle = z; ell(x, X, Y + 12, R * 1.25); }
      for (const [X, Y, R] of P) { const z = x.createRadialGradient(X - 4, Y - 8, 0, X, Y - 4, R); z.addColorStop(0, css(chiaro, .95)); z.addColorStop(.55, css(chiaro, .6)); z.addColorStop(1, css(chiaro, 0)); x.fillStyle = z; ell(x, X, Y - 4, R); }
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = sfuma(x, 0, 62, 'rgba(0,0,0,0)', '#000'); x.fillRect(-260, 0, 520, 90);
    });
    const s = r.tra(.5, 1.25) * (o.s || 1), v = r.tra(2.2, 5) * (o.v || 1), X = ((r() * (W + 600) + t * v) % (W + 600)) - 300, Y = H * mix(o.y0 ?? .06, o.y1 ?? .34, r());
    g.globalAlpha = al * r.tra(.6, 1); posa(g, f, X, Y, s, i % 2 ? 1 : -1); g.globalAlpha = 1;
  }
};
/* profilo di colline */
const colle = (g, base, amp, freq, seme, colore, fino = E.H) => {
  const { W } = E; g.beginPath(); g.moveTo(-5, fino);
  for (let x = -5; x <= W + 8; x += 8) g.lineTo(x, colleY(x, base, amp, freq, seme));
  g.lineTo(W + 5, fino); g.closePath(); g.fillStyle = colore; g.fill();
};
const colleY = (x, base, amp, freq, seme) => base - amp * (.62 * onda(x * freq, seme) + .27 * onda(x * freq * 2.3, seme + 3) + .1 * onda(x * freq * 6, seme + 5));

/* ---------- meteo ---------- */
const pioggia = (g, t, n = 130, forza = 1) => {
  const { W, H } = E; g.strokeStyle = css(misto('#dfeaf5', E.foschia, .35), .3 * forza); g.lineWidth = 1.3; g.beginPath();
  for (let i = 0; i < n; i++) { const v = 820 + h1(i) * 500, l = 16 + h1(i + 9) * 20, y = (h1(i + 3) * (H + 60) + t * v) % (H + 60) - 40, x = (h1(i + 5) * (W + 90) - y * .1 + W) % (W + 90) - 20; g.moveTo(x, y); g.lineTo(x - l * .1, y + l); } g.stroke();
};
const neve = (g, t, n = 110) => {
  const { W, H } = E; g.fillStyle = css(misto('#ffffff', E.foschia, .12 + .2 * E.notte), .85);
  for (let i = 0; i < n; i++) { const p = h1(i + 2), v = 22 + p * 40, y = (h1(i + 3) * (H + 20) + t * v) % (H + 20) - 10, x = ((h1(i + 7) * W + sin(t * .5 + i) * 22 + t * 7 * p) % (W + 20)) - 10; g.beginPath(); g.arc(x, y, 1.1 + p * 2.6, 0, TAU); g.fill(); }
};
const meteo = (g, t) => { if (E.meteo === 'pioggia') pioggia(g, t); else if (E.meteo === 'neve') neve(g, t); };

/* ---------- piante ---------- */
const FOGLIE = {
  quercia: ['#33563c', '#4d7b48', '#7aa35a', '#b3c777'], faggio: ['#3d6140', '#5f8f50', '#90b566', '#c9d68c'], tiglio: ['#2f5a4a', '#4a8263', '#79ab7c', '#b4cf9c'],
  acero: ['#7c3a2c', '#b0593a', '#d98a4f', '#f0bd7c'], ciliegio: ['#a9627a', '#d08c9f', '#ecb6c0', '#fbdedf'], oro: ['#8a5c24', '#c08a35', '#dfb354', '#f4d98a'], ulivo: ['#51624f', '#73846b', '#9dab8d', '#c7cfb4'], neve: ['#6f8496', '#a3b6c4', '#d3dfe6', '#f7fafb']
};
/* chioma fatta di tante pennellate, chiare dove batte il sole */
const chioma = (g, bolle, pal, r, o = {}) => {
  const lx = o.lx ?? -.45, ly = -.75, d = o.d || 8, f = o.f || C, dens = o.dens || 1;
  for (const [x, y, R] of bolle) { g.fillStyle = f(pal[0]); ell(g, x, y, R * .93, R * .88); }
  for (let liv = 0; liv < 4; liv++) for (const [x, y, R, q = 1] of bolle) {
    const n = R * R / (d * d) * [2.7, 2.2, 1.3, .6][liv] * dens * q;
    for (let i = 0; i < n; i++) {
      const a = r() * TAU, k = sqrt(r()) * (liv ? .93 : 1.07), X = cos(a) * k, Y = sin(a) * k, lum = X * lx + Y * ly;
      if (lum < [-9, -.28, .12, .42][liv] + (r() - .5) * .45) continue;
      g.fillStyle = f(pal[liv]); g.globalAlpha = .85; const z = d * r.tra(.45, .95); ell(g, x + X * R, y + Y * R, z, z * .58, r() * PI);
    }
  } g.globalAlpha = 1;
};
/* alberi: piede nell'origine, altezza circa 300 a k=1 */
const latifoglia = (g, seme, k, pal, o = {}) => {
  const r = caso(seme), f = o.f || C, h = 300 * k, tr = h * .055 + 1.2, pende = r.tra(-.07, .07) * h, tc = o.tronco || '#6b5140';
  if (k < .14) { g.fillStyle = f('#7a6246'); arto(g, [[0, 0], [pende * .5, -h * .5], [pende, -h]], [1.6, 1.2, .5]); for (let i = 0; i < 4 + k * 40; i++) { const y = -h * r.tra(.35, 1.02); g.fillStyle = f(pal[1 + i % 3]); ell(g, pende * -y / h + (i % 2 ? 1 : -1) * r.tra(3, 5 + h * .13), y, 4.6 + k * 10, 2.4 + k * 5, (i % 2 ? -1 : 1) * .5); } return; }
  g.fillStyle = f(tc); arto(g, [[0, 3], [pende * .3, -h * .3], [pende * .7, -h * .62]], [tr * 1.25, tr * .8, tr * .3]);
  g.fillStyle = f('#4a382e'); g.globalAlpha = .4; arto(g, [[tr * .5, 2], [tr * .35 + pende * .3, -h * .3], [pende * .7, -h * .6]], [tr * .6, tr * .4, .3]); g.globalAlpha = 1;
  const n = 7 + floor(k * 3), B = [[pende, -h * .66, h * .24]];
  for (let i = 0; i < n; i++) { const a = -PI * (i + .5) / n * 1.16 + .25, R = h * r.tra(.13, .19), X = pende + cos(a) * h * r.tra(.2, .28), Y = -h * .6 + sin(a) * h * r.tra(.16, .27); g.fillStyle = f(tc); arto(g, [[pende * .45, -h * .38], [X * .6 + pende * .3, mix(-h * .4, Y, .6)], [X, Y]], [tr * .5, tr * .28, tr * .08]); B.push([X, Y, R]); }
  chioma(g, B, pal, r, { d: (o.d || 7.5) * (.6 + k * .45), f, lx: o.lx });
};
const ABETI = { verde: ['#23463f', '#346250', '#5b8a66', '#93b483'], blu: ['#25444e', '#386270', '#5f8d94', '#9dbfbb'], neve: ['#2c4a4c', '#4d7374', '#b8ccd2', '#f4f8f8'] };
const abete = (g, seme, k, pal = ABETI.verde, o = {}) => {
  const r = caso(seme), f = o.f || C, h = 330 * k, w = h * r.tra(.19, .25), n = max(4, floor(7 + k * 8));
  g.fillStyle = f('#5a4436'); arto(g, [[0, 3], [0, -h * .3]], [h * .021 + 1, h * .014]);
  for (let i = 0; i <= n; i++) {
    const u = i / n, y = -h * mix(.1, .97, u), R = w * pow(1 - u, .85) + 2.5, m = max(3, floor(R / (3.4 + k * 2.4)));
    g.fillStyle = f(pal[0]); g.beginPath(); g.moveTo(0, y - h * .13); g.quadraticCurveTo(R * .3, y - h * .02, R, y + h * .035); g.quadraticCurveTo(0, y + h * .055, -R, y + h * .035); g.quadraticCurveTo(-R * .3, y - h * .02, 0, y - h * .13); g.fill();
    for (let j = 0; j < m * 3; j++) { const v = r() * 2 - 1, X = v * R, Y = y + h * (.036 * abs(v) - .075 * (1 - abs(v)) * r() + .012), lum = -v * .6 + r() * .9; g.fillStyle = f(pal[lum > .92 ? 3 : lum > .42 ? 2 : 1]); g.globalAlpha = .85; const l = (h * .028 + 1.4) * r.tra(.7, 1.3); arto(g, [[X, Y], [X + v * l + .1, Y + l * .8]], [l * .24, .2]); } g.globalAlpha = 1;
  }
};
const cipresso = (g, seme, k, f = C) => { const r = caso(seme), h = 330 * k, B = []; for (let i = 0; i < 9; i++) { const u = i / 8; B.push([r.tra(-2, 2), -h * mix(.12, .93, u), h * .085 * pow(sin(PI * mix(.2, .97, u)), .7) + 1]); } g.fillStyle = f('#5a4436'); g.fillRect(-2 * k - 1, -h * .1, 4 * k + 2, h * .1 + 2); chioma(g, B, ['#24423a', '#355c48', '#54805a', '#86a673'], r, { d: 3 + 4 * k, f }); };
/* ciuffo d'erba */
const ciuffo = (g, x, y, h, n, r, cols, vento = 0) => { for (let i = 0; i < n; i++) { const a = r.tra(-.5, .5), l = h * r.tra(.55, 1); g.fillStyle = cols[floor(r() * cols.length)]; const X = x + r.tra(-h * .3, h * .3); arto(g, [[X, y], [X + a * l * .4, y - l * .6], [X + a * l + vento * l, y - l]], [h * .045 + .3, h * .035 + .2, .1]); } };
const fiore = (g, x, y, R, c, o = {}) => { const n = o.n || 5, f = o.f || C; g.fillStyle = f(c); for (let i = 0; i < n; i++) { const a = i / n * TAU + (o.rot || 0); ell(g, x + cos(a) * R * .55, y + sin(a) * R * .55 * (o.sch || 1), R * .52, R * .34 * (o.sch || 1), a); } g.fillStyle = f(o.cuore || '#f2c24e'); ell(g, x, y, R * .27, R * .27 * (o.sch || 1)); };
/* bordo del quadro un filo piu' scuro */
const vignetta = (S, g, a = .2) => S.usa(g, 'vig', a, x => { const { W, H } = E, q = x.createRadialGradient(W / 2, H * .47, min(W, H) * .42, W / 2, H / 2, hypot(W, H) * .56); q.addColorStop(0, 'rgba(20,14,24,0)'); q.addColorStop(1, `rgba(20,14,24,${a})`); x.fillStyle = q; x.fillRect(0, 0, W, H); }, .25);

/* neve su una cima: bordo morbido che scende nei canaloni (da usare dentro il ritaglio del monte) */
const neveCima = (g, X, Y, w, h, sd, col) => {
  g.fillStyle = col; g.beginPath(); g.moveTo(X - w, Y - h); g.lineTo(X - w, Y + h * .95); const n = 26; let px = X - w, py = Y + h * .95;
  for (let i = 1; i <= n; i++) { const u = i / n * 2 - 1, giu = i % 2, x = X + u * w, y = Y + h * (.34 + .5 * abs(u)) + (giu ? h * (.12 + .5 * h1(i + sd)) * (1 - .5 * abs(u)) : -h * .1 * h1(i + sd * 3)); g.bezierCurveTo(px + w / n * .9, py, x - w / n * .9, y, x, y); px = x; py = y; }
  g.lineTo(X + w, Y - h); g.closePath(); g.fill();
};

/* catena di vette con un lato in luce, uno in ombra e la neve: L_ = [x, altezza, larghezza] */
const vette = (g, b, L_, luce, ombra, neve, neve2) => {
  for (const [i, [X, h, w]] of L_.entries()) {
    const sx = [], dx = [], n = 9; for (let j = 0; j <= n; j++) { const u = j / n, k = pow(u, 1.12), r = j && j < n ? (h1(i * 31 + j) - .5) * h * .055 : 0; sx.push([X - w * k + r, b - h * (1 - u) - r]); const q = j && j < n ? (h1(i * 17 + j + 50) - .5) * h * .055 : 0; dx.push([X + w * k * .95 + q, b - h * (1 - u) + q]); }
    const cresta = [[X, b - h], [X + w * .07, b - h * .8], [X - w * .02, b - h * .58], [X + w * .13, b - h * .32], [X + w * .05, b]];
    const via = P => { g.beginPath(); for (const p of P) g.lineTo(...p); g.closePath(); g.fill(); };
    g.fillStyle = luce; via([...sx, [X + w * .06, b], ...cresta.slice().reverse()]); g.fillStyle = ombra; via([...cresta, ...dx.slice().reverse()]);
    const orlo = (P, m, c, s) => { g.fillStyle = c; const Q = P.slice(0, m + 1), a = Q.at(-1), z = cresta[1], d = 7, o = [a]; for (let j = 1; j < d; j++) { const u = j / d; o.push([mix(a[0], z[0], u), mix(a[1], z[1] + h * .06, u) + (j % 2 ? -h * .045 : h * (.05 + .07 * h1(j + i * 7 + s)))]); } via([...Q, ...o, z, cresta[0]]); };
    if (neve) { orlo(dx, 3, neve2, 3); orlo(sx, 3, neve, 0); }
  }
};

/* ---------- elenco degli ambienti ---------- */
const AMBIENTI = [];
const ambiente = o => AMBIENTI.push(o);
/* quanti elementi ci sono al giorno g, uno ogni `passo` giorni, partendo da `da` */
const quanti = (g, da, passo, tetto) => min(tetto, da + floor((g - 1) / passo));
