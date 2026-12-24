"use strict";
/* La valle: vista dall'alto in diagonale. Un quadretto (tile) e' largo 32 e alto 16.
   Qui stanno la collina, il fiume, il mare, le strade possibili e i lotti: non cambiano mai, cambia solo cosa ci sta sopra. */
/* SEME: 0 per la prima cittadina; ogni nuova cittadina ne ha uno diverso e quindi una valle diversa. Con seme dispari la valle e' allo specchio. */
const SEME = (typeof window !== 'undefined' && window.CIVITELLA_SEME) | 0, SM = SEME * 1009, SPECCHIO = SEME % 2 ? -1 : 1, var_ = (n, k) => SEME ? (h1(SEME * 3.7 + n) - .5) * 2 * k : 0;
const LARG = 1800, ALT = 1000, OX = 860, OY = 600, TX = 16, TY = 8, TZ = 16;
E.W = LARG; E.H = ALT;
const iso = (x, y, z = 0) => [OX + (x - y) * TX, OY + (x + y) * TY - z * TZ];
const piano = (sx, sy) => { const a = (sx - OX) / TX, b = (sy - OY) / TY; return [(a + b) / 2, (b - a) / 2]; };

/* ---------- rilievo e acqua ---------- */
const COLLE = { x: -21 + round(var_(1, 1.4)), y: 5 + round(var_(2, 1.4)), r0: 4.2, r1: 11.5, h: 4.8 };
const quota = (x, y) => { const d = hypot(x - COLLE.x, y - COLLE.y) + onda(x * .3 + y * .2, 4) * .5; return COLLE.h * (1 - liscia(COLLE.r0, COLLE.r1, d)); };
const terra3 = (x, y, z = 0) => iso(x, y, quota(x, y) + z);
/* dal punto toccato sullo schermo al punto a terra, collina compresa */
const aTerra = (sx, sy) => { let z = 0, p; for (let i = 0; i < 12; i++) { p = piano(sx, sy + z * TZ); z = mix(z, quota(p[0], p[1]), .7); } return p; };
const FIUME = [[1095, 330, 7], [1150, 372, 10], [1118, 430, 13], [1165, 500, 17], [1262, 566, 20], [1322, 640, 24], [1375, 722, 30], [1490, 800, 46], [1600, 860, 90]].map(([x, y, w], i) => [x + (i > 2 && i < 7 ? 0 : var_(10 + i, 26)), y, w * (1 + var_(30 + i, .18))]);
const _fi = (() => { const l = []; for (let i = 0; i < FIUME.length - 1; i++) for (let k = 0; k < 10; k++) { const t = k / 10, a = FIUME[max(0, i - 1)], b = FIUME[i], c = FIUME[i + 1], d = FIUME[min(FIUME.length - 1, i + 2)], f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); l.push([f(0), f(1), mix(b[2], c[2], t)]); } return l; })();
const costaX = sy => 1795 - (sy - 610) * 1.08 + onda(sy * .013, 8 + SEME) * 34;
/* distanza dalla riva in pixel: negativa dentro l'acqua */
const riva = (sx, sy) => { let d = 1e9; for (const p of _fi) { const q = hypot(sx - p[0], (sy - p[1]) * 1.7) - p[2] * 1.25; if (q < d) d = q; } return min(d, (costaX(sy) - sx) * .68); };
const mareD = (sx, sy) => (costaX(sy) - sx) * .68;

/* ---------- griglia ---------- */
const G0 = 58, GN = G0 * 2 + 1, idx = (x, y) => (y + G0) * GN + x + G0, dentroG = (x, y) => x >= -G0 && y >= -G0 && x <= G0 && y <= G0;
const BAGNATO = new Uint8Array(GN * GN), FUORI = new Uint8Array(GN * GN), PENDE = new Uint8Array(GN * GN);
for (let y = -G0; y <= G0; y++) for (let x = -G0; x <= G0; x++) {
  const [sx, sy] = iso(x, y), i = idx(x, y);
  if (sx < -10 || sx > LARG + 10 || sy < 386 || sy > ALT + 24) FUORI[i] = 1;
  if (riva(sx, sy) < 9) BAGNATO[i] = 1;
  let a = 9, b = -9; for (const [u, v] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) { const q = quota(x + u, y + v); a = min(a, q); b = max(b, q); } if (b - a > .5) PENDE[i] = 1;
}
/* ---------- luoghi riservati ---------- */
const PIAZZA = { x0: -3, y0: -3, x1: 6, y1: 6 }, CENTRO = [1.5, 1.5];
const LUOGHI = {
  tempio: { x: 1, y: -5.5, w: 6, d: 4, f: 0 }, colle: { x: -21, y: 5, w: 6, d: 6, f: 0 }, menhir: { x: -15, y: -8, w: 5, d: 5, f: 0 },
  anfiteatro: { x: -3, y: 23, w: 7, d: 7, f: 0 }, terme: { x: -5.5, y: 1.5, w: 4, d: 6, f: 1 }, faro: { x: 33, y: -16, w: 2, d: 2, f: 0 },
  stazione: { x: -13, y: -13.5, w: 5, d: 3, f: 0 }, porto: { x: 34, y: 1, w: 3, d: 3, f: 0 }, mulino: { x: 11, y: -11.3, w: 2.4, d: 2.4, f: 0 }
};
const inLuogo = (x0, y0, x1, y1, m = 0) => Object.values(LUOGHI).some(l => x0 <= l.x + l.w / 2 + m && x1 >= l.x - l.w / 2 - m && y0 <= l.y + l.d / 2 + m && y1 >= l.y - l.d / 2 - m);
const inPiazza = (x, y, m = 0) => x >= PIAZZA.x0 - m && x <= PIAZZA.x1 + m && y >= PIAZZA.y0 - m && y <= PIAZZA.y1 + m;

/* ---------- strade e lotti ---------- 
   quartieri di 14x14, a volte girati, cosi' ogni facciata guarda verso chi osserva */
const STRADA = new Uint8Array(GN * GN), LOTTI = [], ponti = [];
{
  const r = caso(91 + SM), asseA = [[1, 3], [4, 6], [8, 10], [11, 13]], asseB = [[1, 4], [6, 9], [11, 13]];
  for (let qx = -5; qx <= 4; qx++) for (let qy = -5; qy <= 4; qy++) {
    const X = qx * 14 - 7, Y = qy * 14 - 7, girato = (qx + qy * 3 + 60 + (SEME >> 1)) % 2 === 1;
    for (let i = 0; i < 14; i++) for (const [a, b] of [[i, 0], [0, i], ...(girato ? [[i, 7], [5, i], [10, i]] : [[7, i], [i, 5], [i, 10]])]) { const x = X + a, y = Y + b; if (dentroG(x, y)) STRADA[idx(x, y)] = 1; }
    for (const [a0, a1] of asseA) for (const [b0, b1] of asseB) {
      const [x0, y0, x1, y1] = girato ? [X + b0, Y + a0, X + b1, Y + a1] : [X + a0, Y + b0, X + a1, Y + b1];
      let ok = true; for (let y = y0; y <= y1 && ok; y++) for (let x = x0; x <= x1; x++) if (!dentroG(x, y) || FUORI[idx(x, y)] || BAGNATO[idx(x, y)] || PENDE[idx(x, y)]) { ok = false; break; }
      if (!ok || inLuogo(x0, y0, x1, y1, -.2) || x0 <= PIAZZA.x1 + .5 && x1 >= PIAZZA.x0 - .5 && y0 <= PIAZZA.y1 + .5 && y1 >= PIAZZA.y0 - .5) continue;
      const x = (x0 + x1) / 2, y = (y0 + y1) / 2, [sx, sy] = iso(x, y); if (sx < 30 || sx > LARG - 30 || sy > ALT - 14) continue;
      LOTTI.push({ i: LOTTI.length, x, y, x0, y0, x1, y1, w: x1 - x0 + 1, d: y1 - y0 + 1, f: girato ? 1 : 0, dist: hypot(x - CENTRO[0], y - CENTRO[1]) * (1 + r() * .22), seme: floor(r() * 1e6) });
    }
  }
  for (let y = -G0; y <= G0; y++) for (let x = -G0; x <= G0; x++) { const i = idx(x, y); if (inPiazza(x, y) || FUORI[i] || PENDE[i] || inLuogo(x, y, x, y, .3)) STRADA[i] = 0; }
  /* due ponti: dove le strade incontrano il fiume */
  for (const [nome, vert, k, a, b] of [['primo', 1, 7, -7, -26], ['secondo', 0, -7, 7, 30]]) {
    const c = []; for (let q = a; vert ? q >= b : q <= b; q += vert ? -1 : 1) { const [x, y] = vert ? [k, q] : [q, k]; if (BAGNATO[idx(x, y)]) c.push([x, y]); else if (c.length) break; }
    ponti.push({ nome, vert, c });
  }
  const suPonte = new Set(ponti.flatMap(p => p.c.map(([x, y]) => idx(x, y))));
  for (let i = 0; i < STRADA.length; i++) if (BAGNATO[i] && !suPonte.has(i)) STRADA[i] = 0;
  for (const i of suPonte) STRADA[i] = 2;
}
/* sentiero che sale al colle */
const SALITA = [[-7, 7], [-10, 9], [-13, 12], [-16.5, 13.5], [-20, 12.6], [-21.5, 10.6], [-21, 8.6]];
/* da ogni strada, il passo successivo verso la piazza */
const VERSO = new Int32Array(GN * GN).fill(-1), PASSI = new Int16Array(GN * GN).fill(999);
{
  const c = []; for (let y = PIAZZA.y0; y <= PIAZZA.y1; y++) for (let x = PIAZZA.x0; x <= PIAZZA.x1; x++) { PASSI[idx(x, y)] = 0; c.push([x, y]); }
  /* la piazza tocca le strade intorno */
  for (let k = 0; k < c.length; k++) { const [x, y] = c[k], i = idx(x, y); for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const X = x + a, Y = y + b; if (!dentroG(X, Y)) continue; const j = idx(X, Y); if (PASSI[j] < 999 || !(STRADA[j] || inPiazza(X, Y, 1))) continue; if (!STRADA[j] && !BAGNATO[j] && !inLuogo(X, Y, X, Y, .3)) STRADA[j] = 1; if (!STRADA[j]) continue; PASSI[j] = PASSI[i] + 1; VERSO[j] = i; c.push([X, Y]); } }
}
for (const l of LOTTI) {
  const p = []; for (let x = l.x0; x <= l.x1; x++) p.push([x, l.y1 + 1]); for (let y = l.y0; y <= l.y1; y++) p.push([l.x1 + 1, y]);
  l.porta = l.f ? [l.x1 + 1, round(l.y)] : [round(l.x), l.y1 + 1];
  l.strade = p.filter(([x, y]) => dentroG(x, y) && STRADA[idx(x, y)] && PASSI[idx(x, y)] < 999);
}
for (let i = LOTTI.length - 1; i >= 0; i--) if (!LOTTI[i].strade.length) LOTTI.splice(i, 1);
for (const l of LOTTI) { let [x, y] = l.strade[0], i = idx(x, y); while (i >= 0) { if (STRADA[i] === 2) { l.oltre = true; l.dist += 9; break; } i = VERSO[i]; } }
LOTTI.sort((a, b) => a.dist - b.dist); LOTTI.forEach((l, i) => l.i = i);

/* ---------- alberi del bosco ---------- */
const ALBERI = (() => {
  const r = caso(17 + SM), l = [];
  for (let n = 0; n < 7000 && l.length < 720; n++) {
    const sx = r.tra(-20, LARG + 20), sy = 372 + pow(r(), .9) * (ALT + 40 - 372), [x, y] = piano(sx, sy); if (riva(sx, sy) < 15) continue;
    const D = hypot(x - CENTRO[0], y - CENTRO[1]), f = onda(x * .13, 2 + SEME) + onda(y * .14, 6 + SEME), bordo = liscia(11, 32, D); if (r() > .1 + bordo * .75 + f * .32) continue; if (D < 9) continue;
    if (l.some(a => hypot(a.x - x, a.y - y) < .95)) continue; const z = quota(x, y); if (z > COLLE.h * .93 && r() < .8) continue;
    const mare = mareD(sx, sy); l.push({ x, y, t: mare < 90 ? 'pino' : z > .3 ? (r() < .5 ? 'ulivo' : 'cipresso') : f > .25 ? (r() < .75 ? 'abete' : 'quercia') : r() < .7 ? 'quercia' : r() < .5 ? 'pioppo' : 'faggio', v: floor(r() * 3), k: r.tra(.75, 1.2), o: r() });
  }
  return l;
})();
