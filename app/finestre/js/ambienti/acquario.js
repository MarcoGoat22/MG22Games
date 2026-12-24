"use strict";
{
  /* l lunghezza, h altezza, colori, disegno, coda, velocita' */
  const PESCI = {
    pagliaccio: { n: 'un pesce pagliaccio', l: 46, h: 21, c: '#ee8136', c2: '#f7a85c', bande: [[.3, .1], [-.08, .1], [-.62, .07]], v: 1 },
    chirurgo: { n: 'un pesce chirurgo blu', l: 60, h: 32, c: '#2f62b8', c2: '#4c86d6', macchia: '#1c2547', coda: '#f2c647', v: 1.2 },
    neon: { n: 'un banco di pesci neon', l: 19, h: 6, c: '#4a6b86', c2: '#cfe3ea', neon: 1, v: 1.6, banco: 9 },
    scalare: { n: 'un pesce angelo', l: 42, h: 36, c: '#e8e2d2', c2: '#f8f3e6', bandeV: '#4b4650', vele: 1, v: .6 },
    disco: { n: 'un pesce disco', l: 50, h: 46, c: '#d9673f', c2: '#f0a560', onde: '#5bb6c4', v: .6 },
    betta: { n: 'un pesce combattente', l: 44, h: 17, c: '#7d3f8f', c2: '#b05c9e', velo: 1, v: .7 },
    palla: { n: 'un pesce palla', l: 46, h: 40, c: '#d9b45f', c2: '#f9efd2', punti: '#8a6a34', tondo: 1, v: .5 },
    farfalla: { n: 'un pesce farfalla', l: 46, h: 38, c: '#f4cb4a', c2: '#fbe9a4', bande: [[.52, .08]], bc: '#3a3238', v: .9 },
    rosso: { n: 'un pesce rosso', l: 48, h: 26, c: '#e4672f', c2: '#f6a25c', velo: .7, v: .8 },
    donzella: { n: 'un banco di damigelle', l: 26, h: 15, c: '#4a7fd6', c2: '#8fc1ee', coda: '#f2c647', v: 1.3, banco: 5 },
    cardinale: { n: 'un pesce cardinale', l: 34, h: 24, c: '#d9d3cf', c2: '#f2eeea', bande: [[.2, .07], [-.2, .07]], bc: '#3a3238', v: .7 }
  };
  const ARR = ['pagliaccio', 'chirurgo', 'neon', 'scalare', '*cavalluccio', 'farfalla', 'disco', '*tartaruga', 'rosso', 'donzella', '*stella', 'betta', 'pagliaccio', 'palla', '*medusa', 'cardinale', 'neon', '*razza', 'scalare', 'farfalla', '*granchio', 'chirurgo', 'disco', '*cavalluccio', 'donzella', 'rosso', 'betta', '*medusa', 'palla', 'pagliaccio', 'cardinale', 'scalare', '*stella', 'neon', 'farfalla', 'disco', 'chirurgo', 'rosso', 'betta', 'donzella'];
  const ALTRI = { cavalluccio: 'un cavalluccio marino', tartaruga: 'una tartarughina di mare', stella: 'una stella marina', medusa: 'una medusa', razza: 'una razza', granchio: 'un granchietto' };
  const che = k => k[0] === '*' ? ALTRI[k.slice(1)] : PESCI[k].n;
  const F = (c, k = 0) => css(misto(misto(cl(c), c, E.notte * .32), misto('#2f7f92', '#152f55', E.notte), k));
  const pesce = (g, P, fase) => {
    const w = fase * TAU, l = P.l, h = P.h, s = sin(w), cx = -l * .5, code = P.coda || P.c;
    const co = (x, y) => [x, y + s * l * .07 * clamp(-x / l + .1)];
    g.fillStyle = F(misto(code, '#ffffff', .08)); const tl = P.velo ? l * .75 * P.velo : l * .34, th = P.velo ? h * .95 : h * .62;
    g.globalAlpha = P.velo ? .85 : 1; forma(g, [[cx + l * .1, 0], [cx - tl * .5, -th * .62 + s * 4], [cx - tl, -th + s * 7], [cx - tl * .72, s * 6], [cx - tl, th * .9 + s * 7], [cx - tl * .5, th * .55 + s * 4]]);
    g.fillStyle = F(misto(P.coda || P.c, '#2a1a30', .14));
    if (P.vele) { forma(g, [[l * .1, -h * .4], [-l * .2, -h * .95], [-l * .55, -h * 1.35 + s * 2], [-l * .42, -h * .3]]); forma(g, [[l * .1, h * .4], [-l * .2, h * .95], [-l * .5, h * 1.35 + s * 2], [-l * .42, h * .3]]); } else { forma(g, [[l * .24, -h * .38], [-l * .02, -h * (P.velo ? .95 : .66)], [-l * .34, -h * (P.velo ? .8 : .5) + s], [-l * .36, -h * .16]]); forma(g, [[0, h * .36], [-l * .16, h * (P.velo ? .95 : .62)], [-l * .36, h * (P.velo ? .7 : .42) + s], [-l * .36, h * .14]]); }
    g.globalAlpha = 1;
    g.save(); curva(g, P.tondo ? [[l * .5, 0], [l * .3, -h * .42], [0, -h * .5], [-l * .3, -h * .36], [-l * .5, s], [-l * .3, h * .4], [0, h * .54], [l * .3, h * .42]] : [[l * .52, h * .03], [l * .34, -h * .3], [l * .05, -h * .5], [-l * .28, -h * .27], co(-l * .5, -h * .09), co(-l * .5, h * .09), [-l * .28, h * .28], [l * .05, h * .5], [l * .36, h * .3]]);
    g.fillStyle = sfuma(g, -h * .5, h * .5, F(P.c), F(P.c), F(P.c2)); g.fill(); g.clip();
    if (P.bande) for (const [x, q] of P.bande) { g.fillStyle = F(P.bc || '#fbf6ea'); g.beginPath(); g.ellipse(x * l, 0, q * l, h * .7, 0, 0, TAU); g.fill(); if (!P.bc) { g.strokeStyle = F('#4a2a22'); g.lineWidth = 1.2; g.stroke(); } }
    if (P.bandeV) { g.fillStyle = F(P.bandeV); for (const x of [.26, -.02, -.34]) ell(g, x * l, 0, l * .05, h * .8); }
    if (P.macchia) { g.strokeStyle = F(P.macchia); g.lineWidth = h * .17; g.beginPath(); g.moveTo(l * .3, -h * .1); g.quadraticCurveTo(0, -h * .5, -l * .3, -h * .1); g.quadraticCurveTo(-l * .1, h * .26, l * .08, -h * .04); g.stroke(); g.fillStyle = F(P.coda); ell(g, -l * .52, s * 2, l * .13, h * .13); }
    if (P.neon) { g.fillStyle = css('#58e0f0'); g.fillRect(-l * .4, -h * .26, l * .84, h * .24); g.fillStyle = css('#e2504e', .9); g.fillRect(-l * .5, h * .02, l * .5, h * .3); }
    if (P.onde) { g.strokeStyle = F(P.onde); g.lineWidth = 1.7; for (let i = 0; i < 7; i++) { g.beginPath(); for (let x = -l * .5; x < l * .5; x += 3) g.lineTo(x, -h * .44 + i * h * .145 + sin(x * .35 + i) * 1.6); g.stroke(); } }
    if (P.punti) { g.fillStyle = F(P.punti); const r = caso(2); for (let i = 0; i < 22; i++) ell(g, r.tra(-l * .4, l * .35), r.tra(-h * .5, h * .04), 1.7); }
    g.fillStyle = 'rgba(255,255,255,.2)'; ell(g, l * .02, -h * .32, l * .3, h * .1); g.restore();
    g.fillStyle = F(misto(P.c2, '#ffffff', .1)); const pw = sin(w * 2) * .35; g.save(); g.translate(l * .12, h * .1); g.rotate(.5 + pw); ell(g, -l * .1, 0, l * .12, h * .1); g.restore();
    const q = P.neon ? 1.2 : max(1.9, h * .085 + 1); g.fillStyle = '#fffdf5'; ell(g, l * .36, -h * .07, q * 1.35); g.fillStyle = '#15161d'; ell(g, l * .37, -h * .07, q);
  };
  const alga = (g, x, y, h, tipo, c, t, i, k) => {
    const s = u => sin(t * .55 + i + u * 2.4) * 15 * u * (h / 160) + sin(t * .23 + i * 2) * 8 * u; g.fillStyle = F(c, k);
    if (tipo === 0) { const P = [], W = []; for (let j = 0; j <= 5; j++) { const u = j / 5; P.push([x + s(u), y - h * u]); W.push(mix(6.5, .6, u * u) * (h / 190)); } arto(g, P, W); g.fillStyle = F(misto(c, '#ffffff', .16), k); arto(g, P.map(p => [p[0] - 1, p[1]]), W.map(q => q * .2)); }
    else { const P = []; for (let j = 0; j <= 4; j++) P.push([x + s(j / 4), y - h * j / 4]); arto(g, P, [2, 1.8, 1.5, 1.1, .5]); const n = floor(h / 11); for (let j = 1; j < n; j++) { const u = j / n, X = x + s(u), Y = y - h * u, l = mix(22, 8, u) * (h > 90 ? 1 : .7); for (const d of [-1, 1]) arto(g, [[X, Y], [X + d * l * .55, Y - l * .32], [X + d * l, Y - l * .12 + sin(t + j) * 1.5]], [.8, tipo === 1 ? 3.2 : 1.5, .3]); } }
  };
  const medusa = (g, x, y, s, t, i) => { const p = sin(t * 1.3 + i), a = 1 + p * .1; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(sin(t * .2 + i) * .2); g.strokeStyle = css('#f3cfe0', .5); g.lineWidth = 1.8; for (let j = 0; j < 7; j++) { g.beginPath(); for (let u = 0; u <= 1; u += .12) g.lineTo((j - 3) * 6.5 * a + sin(t * 1.3 + i - u * 5 + j) * 7 * u, 6 + u * (52 + (j % 3) * 14)); g.stroke(); } lucina(g, 0, 0, 62, '#f7c9e2', .28); g.fillStyle = css('#f1bcd6', .72); g.beginPath(); g.moveTo(-28 * a, 8); g.bezierCurveTo(-30 * a, -34 / a, 30 * a, -34 / a, 28 * a, 8); g.quadraticCurveTo(14, 2, 0, 9); g.quadraticCurveTo(-14, 2, -28 * a, 8); g.fill(); g.fillStyle = css('#fdeaf4', .6); ell(g, -8, -12 / a, 11, 5, -.4); g.restore(); };
  ambiente({
    id: 'acquario', nome: "L'acquario", gruppo: 'Animali', suono: 'bolle', cura: ['Dai da mangiare', 'Hanno mangiato tutti'], tocco: 'Clicca nell’acqua per dare un po’ di mangime',
    stato: g => `${min(ARR.length, g + 2)} arrivi`,
    oggi: g => g === 1 ? 'Primo giorno: un pagliaccio, un chirurgo blu e un banco di neon' : g + 2 > ARR.length ? 'Le piante sono cresciute ancora un po’' : (n => `${arrivo(n)}, ${che(ARR[g + 1])}`)(nomePer(g, che(ARR[g + 1]))),
    crea(S) {
      const { W, H, giorno: G } = E, r = caso(21), Z = H > W ? 1.15 : 1.25, fondo = H * .86, V = [], Q = [];
      ARR.slice(0, G + 2).forEach((k, i) => { if (k[0] === '*') { V.push({ k: k.slice(1), i, x: r() * W, y: r.tra(.2, .62) * H, f: r() }); return; } const P = PESCI[k], n = P.banco || 1, cap = { x: r() * W, y: H * r.tra(.16, .72), dir: r() < .5 ? 1 : -1, mx: 0, my: 0 }; for (let j = 0; j < n; j++) Q.push({ k, P, cap, j, ox: j ? r.tra(-60, 60) : 0, oy: j ? r.tra(-34, 34) : 0, s: r.tra(.85, 1.18) * Z * (G - i > 20 ? 1.12 : 1), f: r(), z: r(), x: cap.x, y: cap.y, giro: cap.dir, v: P.v * r.tra(20, 30), cam: r.tra(2, 16) }); });
      Q.sort((a, b) => a.z - b.z);
      const na = min(34, 7 + floor(G / 2)), A = []; for (let i = 0; i < na; i++) { const z = r(); A.push({ x: W * (i % 2 ? r.tra(.52, 1.02) : r.tra(-.02, .42)), z, tipo: floor(r() * 3), h: r.tra(90, 260) * min(1, .5 + (E.gf + 6 - i) / 40) * mix(.7, 1.15, z) * (H > W ? 1.35 : 1), c: r.uno(['#3f8f5c', '#5aa86a', '#7fae4f', '#b0563f', '#2f7a66', '#96b55a']), i }); } A.sort((a, b) => a.z - b.z);
      const bolle = []; for (let i = 0; i < 30; i++) bolle.push([i < 20 ? W * .78 + r.tra(-7, 7) : r() * W, r(), r.tra(1.5, 5), r.tra(36, 70)]);
      const pf = (g, p) => { const y = mix(fondo - 14, H * .97, p.z); alga(g, p.x, y, p.h, p.tipo, p.c, this_t, p.i, .55 * (1 - p.z)); }; let this_t = 0;
      const cibo = [], versa = (x, n) => { for (let i = 0; i < n; i++) cibo.push([x + (Math.random() - .5) * 110, -10 - Math.random() * 50, .6 + Math.random() * .8, Math.random() * 9]); };
      return {
        cura() { for (const u of [.25, .5, .75]) versa(W * u, 12); }, tocca(x) { versa(x, 9); return true; },
        disegna(g, t, dt) {
          this_t = t; const nt = E.notte; S.nuovi = 0;
          S.usa(g, 'acqua', E.lk, x => {
            x.fillStyle = sfuma(x, 0, H, css(misto('#7fd0d2', '#1d4a78', nt)), css(misto('#3f9fb3', '#163862', nt)), css(misto('#22708f', '#10284c', nt)), css(misto('#195872', '#0c1d3b', nt))); x.fillRect(0, 0, W, H);
            const q = caso(31); for (let j = 0; j < 2; j++) { x.fillStyle = F('#4f7d80', .72 - j * .22); x.beginPath(); x.moveTo(0, H); for (let X = 0; X <= W + 20; X += 20) x.lineTo(X, H * (.66 + j * .09) - 90 * max(0, onda(X * .005, 3 + j)) - 18 * onda(X * .03, 8 + j)); x.lineTo(W + 20, H); x.fill(); }
            x.fillStyle = sfuma(x, fondo - 30, H, F('#d9c79c', .3), F('#d8c08c'), F('#b3966a')); x.beginPath(); x.moveTo(0, H); for (let X = 0; X <= W + 20; X += 20) x.lineTo(X, fondo - 14 + onda(X * .007, 2) * 15); x.lineTo(W + 20, H); x.fill();
            for (let i = 0; i < 340; i++) { x.fillStyle = F(q.uno(['#f0e2bd', '#a58a62', '#c9ad7a', '#e8d2a0', '#8f7c66'])); const Y = q.tra(fondo + 6, H); ell(x, q() * W, Y, q.tra(1.5, 5) * mix(.6, 1.4, (Y - fondo) / (H - fondo)), q.tra(1, 2.6)); }
            const sasso = (X, Y, a, b, c, sd) => { const z = caso(sd), p = []; for (let i = 0; i < 9; i++) { const an = PI + i / 8 * PI, k = z.tra(.86, 1.1); p.push([X + cos(an) * a * k, Y + sin(an) * b * k]); } p.push([X + a * .9, Y + b * .16], [X - a * .9, Y + b * .16]); x.fillStyle = F(c); forma(x, p); x.save(); curva(x, p); x.clip(); x.fillStyle = 'rgba(255,255,255,.16)'; ell(x, X - a * .25, Y - b * .72, a * .75, b * .4, -.2); x.fillStyle = 'rgba(10,20,50,.22)'; ell(x, X + a * .4, Y + b * .05, a * .9, b * .4); for (let i = 0; i < 16; i++) { x.fillStyle = z() < .5 ? 'rgba(255,255,255,.1)' : 'rgba(10,20,40,.12)'; ell(x, X + z.tra(-a, a), Y - z() * b, z.tra(2, 7), z.tra(1, 4)); } x.restore(); };
            const m = min(1, W / 1100); sasso(W * .2, fondo + 14, 150 * m, 128, '#6f7f86', 1); sasso(W * .2 + 120 * m, fondo + 30, 90 * m, 66, '#83919a', 2); sasso(W * .84, fondo + 20, 120 * m, 88, '#78828c', 3); sasso(W * .84 - 96 * m, fondo + 34, 56 * m, 38, '#94a0a6', 4);
            /* corallo, che si allarga coi giorni */
            const cor = (X, Y, h, c, sd) => { const z = caso(sd); const ramo = (a, b, l, an, w, liv) => { const u = a + cos(an) * l, v = b + sin(an) * l; x.fillStyle = F(misto(c, '#ffffff', liv * .09)); arto(x, [[a, b], [(a + u) / 2 + z.tra(-3, 3), (b + v) / 2], [u, v]], [w, w * .85, w * .72]); if (liv < 4) { ramo(u, v, l * z.tra(.62, .82), an - z.tra(.25, .6), w * .72, liv + 1); ramo(u, v, l * z.tra(.62, .82), an + z.tra(.25, .6), w * .72, liv + 1); } }; ramo(X, Y, h, -PI / 2, h * .16, 0); };
            const gc = min(1, .45 + E.gf / 50); cor(W * .2 - 64 * m, fondo - 66, 40 * gc, '#e0705e', 5); cor(W * .2 + 142 * m, fondo + 8, 32 * gc, '#e8a0b0', 6); if (G > 5) cor(W * .84 + 38 * m, fondo - 44, 38 * min(1, .3 + (E.gf - 5) / 40), '#c78bd0', 7); if (G > 12) cor(W * .55, fondo + 40, 30 * min(1, .3 + (E.gf - 12) / 40), '#f0a24e', 8);
          });
          g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 7; i++) { const X = W * (i / 6) + sin(t * .11 + i * 2) * 60, a = (.1 + .07 * sin(t * .37 + i * 1.9)) * mix(1, .35, nt); g.fillStyle = sfuma(g, 0, H * .85, css('#dffaf0', a), css('#dffaf0', 0)); g.beginPath(); g.moveTo(X, -5); g.lineTo(X + 46 + i * 6, -5); g.lineTo(X - 60 + i * 9, H * .9); g.lineTo(X - 230, H * .9); g.fill(); } g.restore();
          const nuota = f => {
            const c = f.cap; if (!f.j) { f.cam -= dt; if (f.cam < 0) { f.cam = 5 + f.f * 14; c.dir = c.x > W * .85 ? -1 : c.x < W * .15 ? 1 : (h1(t + f.f * 99) < .5 ? -1 : 1); c.my = (h1(t * 3 + f.f * 50) - .5) * 14; } if (c.x > W + 30) c.dir = -1; if (c.x < -30) c.dir = 1; let m = null; if (cibo.length) { let md = 700; for (const q of cibo) { const l = hypot(q[0] - f.x, q[1] - f.y); if (q[1] > 0 && l < md) { md = l; m = q; } } if (m) { if (abs(m[0] - c.x) > 12) c.dir = m[0] > c.x ? 1 : -1; c.my = clamp((m[1] - c.y) * 1.4, -90, 90); f.fretta = 1; if (md < 26) cibo.splice(cibo.indexOf(m), 1); } } f.fretta = mix(f.fretta || 0, m ? 1 : 0, min(1, dt)); if (!m && abs(c.my) > 8) c.my *= .9; c.y += c.my * dt * .6; if (c.y < H * .12) c.my = 6; if (c.y > H * .76) c.my = -6; f.giro = mix(f.giro, c.dir, min(1, dt * 1.6)); c.x += f.v * (1 + f.fretta * 1.7) * dt * f.giro; c.giro = f.giro; }
            const d = c.giro ?? c.dir; f.x = mix(f.x, c.x + f.ox, min(1, dt * (f.j ? 1.4 : 9))); f.y = mix(f.y, c.y + f.oy + sin(t * .8 + f.f * 9) * 6, min(1, dt * 2)); f.f += dt * (.55 + f.P.v * .55) / (f.P.banco ? .8 : 1.1);
            const i = floor((f.f % 1) * 12), P = f.P, m = P.l * 1.5 + 6, mh = P.h * 1.6 + 6, k = S.fig(f.k + i, E.lk, -m, -mh, m * 2, mh * 2, Z * 1.15, x => pesce(x, P, i / 12)); const gx = clamp(d * 1.3, -1, 1), sx = abs(gx) < .16 ? .16 * (gx < 0 ? -1 : 1) : gx;
            g.save(); g.translate(f.x, f.y); g.rotate(clamp(c.my * .012, -.2, .2) * (gx < 0 ? -1 : 1)); g.scale(f.s * sx, f.s); g.globalAlpha = mix(.82, 1, f.z); g.drawImage(k.c, k.x0, k.y0, k.w, k.h); g.restore();
          };
          let ia = 0; for (; ia < A.length && A[ia].z < .5; ia++) pf(g, A[ia]);
          for (const f of Q) if (f.z < .6) nuota(f);
          for (const v of V) { const c = c => F(c);
            if (v.k === 'medusa') { v.y -= dt * (7 + 5 * sin(t * 1.3 + v.i)); if (v.y < -80) { v.y = H * .8; v.x = h1(t) * W; } medusa(g, v.x + sin(t * .15 + v.i) * 40, v.y, 1.15 * Z, t, v.i); }
            if (v.k === 'cavalluccio') { const X = W * (v.i > 10 ? .7 : .33) + sin(t * .13) * 24, Y = H * .55 + sin(t * .5 + v.i) * 12; g.save(); g.translate(X, Y); g.scale(1.25 * Z * (v.i > 10 ? -1 : 1), 1.25 * Z); g.rotate(sin(t * .4) * .06); const cc = v.i > 10 ? '#d9736a' : '#eeb24c'; g.fillStyle = c(cc); arto(g, [[2, -26], [10, -8], [2, 14], [-6, 30], [2, 40], [8, 34], [4, 31]], [7, 11, 8, 4.4, 3, 2, 1]); arto(g, [[2, -28], [12, -34], [26, -30]], [8, 7, 2.6]); g.fillStyle = c(misto(cc, '#ffffff', .3)); arto(g, [[13, -12], [12, 4], [6, 16]], [3, 5, 2]); g.save(); g.translate(-6, -4); g.scale(.7 + .3 * sin(t * 16), 1); forma(g, [[0, -9], [-10, -5], [-9, 6], [0, 8]]); g.restore(); g.fillStyle = c(cc); for (const q of [-8, -2, 4]) arto(g, [[q + 4, -36], [q + 1, -43]], [2.6, .6]); g.fillStyle = '#17171d'; ell(g, 12, -35, 1.9); g.restore(); }
            if (v.k === 'stella') { const X = W * (v.i > 20 ? .24 : .66), Y = v.i > 20 ? fondo - 40 : H * .945; g.fillStyle = c(v.i > 20 ? '#e8a24e' : '#e0705e'); const p = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - PI / 2 + sin(t * .05) * .1, R = i % 2 ? 9 : 25; p.push([X + cos(a) * R * Z, Y + sin(a) * R * .72 * Z]); } forma(g, p); g.fillStyle = 'rgba(255,240,220,.6)'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - PI / 2; for (const q of [6, 12, 17]) ell(g, X + cos(a) * q * Z, Y + sin(a) * q * .72 * Z, 1.3); } }
            if (v.k === 'granchio') { const X = W * .5 + sin(t * .09) * W * .24, Y = H * .93, m = cos(t * .09) * sin(t * 7) * 3; g.save(); g.translate(X, Y); g.scale(Z, Z); g.strokeStyle = c('#c9523a'); g.lineWidth = 3; g.lineCap = 'round'; for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(d * 12, -7); g.lineTo(d * (22 + i * 4), -12 + i * 4 + m * (i % 2 ? 1 : -1)); g.lineTo(d * (26 + i * 4), 3); g.stroke(); } g.fillStyle = c('#e0694a'); ell(g, 0, -10, 18, 12); for (const d of [-1, 1]) { arto(g, [[d * 14, -14], [d * 25, -22]], [3, 3]); ell(g, d * 28, -27 + sin(t * 1.2 + d) * 2, 7.4, 6); g.fillStyle = '#fff'; ell(g, d * 6, -24, 3.6); g.fillStyle = '#17171d'; ell(g, d * 6 + 1, -24, 1.9); g.fillStyle = c('#e0694a'); } g.restore(); }
            if (v.k === 'tartaruga' || v.k === 'razza') { const T = v.k === 'razza' ? 95 : 120, u = ((t + v.f * T + 20) % (T * 2)) / T, d = u < 1 ? 1 : -1, X = mix(-140, W + 140, u < 1 ? u : 2 - u), Y = H * (v.k === 'razza' ? .74 : .32) + sin(t * .23) * 40, p = sin(t * 1.5); g.save(); g.translate(X, Y); g.scale(d * 1.3 * Z, 1.3 * Z); g.rotate(sin(t * .23 + 1.5) * -.1);
              if (v.k === 'razza') { g.fillStyle = c('#7a8ba0'); arto(g, [[-34, 0], [-70, 4 + p * 3], [-112, p * 8]], [3.4, 2, .4]); forma(g, [[42, 0], [14, -11 - p * 5], [-6, -26 - p * 17], [-26, -12 - p * 5], [-40, 0], [-24, 8], [10, 9]]); g.fillStyle = c('#dde5ea'); arto(g, [[34, 4], [0, 8], [-26, 5]], [2, 4, 1]); g.fillStyle = c('#93a4b6'); forma(g, [[30, -2], [8, -5 - p * 3], [-6, -18 - p * 15], [-16, -8 - p * 4], [-20, 1]]); g.fillStyle = '#17171d'; ell(g, 29, -4, 1.9); }
              else { g.fillStyle = c('#6f8f62'); g.save(); g.translate(16, 8); g.rotate(.5 + p * .5); arto(g, [[0, 0], [-10, 18], [-26, 32]], [7, 8, 2]); g.restore(); arto(g, [[-28, 4], [-44, 12 + p * 4]], [6, 3]); arto(g, [[30, -2], [46, -7]], [8, 9]); g.fillStyle = c('#7a6238'); forma(g, [[-36, 4], [-22, -18], [6, -25], [30, -10], [34, 5], [0, 12]]); g.fillStyle = c('#a58a52'); for (const [a, b, q] of [[-16, -7, 8], [4, -12, 9], [21, -5, 6]]) { g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(a + cos(i / 6 * TAU) * q, b + sin(i / 6 * TAU) * q * .7); g.fill(); } g.fillStyle = '#17171d'; ell(g, 50, -10, 2); g.fillStyle = c('#87a878'); g.save(); g.translate(20, 6); g.rotate(p * .55); arto(g, [[0, 0], [-8, 20], [-24, 36]], [7, 8, 2]); g.restore(); } g.restore(); }
          }
          for (const f of Q) if (f.z >= .6) nuota(f);
          for (let i = cibo.length - 1; i >= 0; i--) { const c = cibo[i]; c[1] += dt * 24 * c[2]; c[0] += sin(t * 1.6 + c[3]) * .3; if (c[1] > H * .94) { cibo.splice(i, 1); continue; } g.fillStyle = css(i % 2 ? '#f0a45c' : '#e2705a'); ell(g, c[0], c[1], 3, 2, c[3] + t * .4); }
          for (; ia < A.length; ia++) pf(g, A[ia]);
          for (const b of bolle) { const u = (b[1] + t * b[3] / H) % 1, X = b[0] + sin(t * 2 + b[1] * 40) * 5, Y = (fondo + 20) * (1 - u) + 4, q = b[2] * (.7 + u * .6); g.strokeStyle = css('#e6fbff', .5); g.lineWidth = 1.1; g.beginPath(); g.arc(X, Y, q, 0, TAU); g.stroke(); g.fillStyle = css('#ffffff', .55); ell(g, X - q * .35, Y - q * .35, q * .24); }
          for (let i = 0; i < 24; i++) lucina(g, (h1(i) * W + t * 3) % W, H * (h1(i + 3) * .85) + sin(t * .2 + i) * 14, 3, '#e6fbff', .3);
          vignetta(S, g, .34);
        }
      };
    }
  });
}
