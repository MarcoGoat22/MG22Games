"use strict";
{
  const COSE = [[3, 'una panchina sotto il ciliegio'], [8, 'una lanterna di carta'], [15, 'una seconda lanterna'], [22, 'un coniglio curioso'], [30, "un'altalena legata al ramo grande"], [40, 'una terza lanterna'], [52, 'una cerva, che ogni tanto si ferma qui']];
  ambiente({
    id: 'ciliegio', nome: 'Il ciliegio', gruppo: 'Crescono', suono: 'vento', meteo: 1, cura: ['Annaffia', 'Il ciliegio ha bevuto'], tocco: 'Clicca la chioma per far volare i petali',
    stato: g => g < 90 ? `Alto ${(1.4 + min(90, g) * .058).toFixed(1).replace('.', ',')} metri` : 'Alto quasi sette metri',
    oggi: g => { const o = COSE.find(o => o[0] === g); return o ? 'Sulla collina c’è ' + o[1] : g === 1 ? 'Un ciliegio giovane, già in fiore' : g < 90 ? 'I rami si sono allungati di qualche centimetro' : 'Il ciliegio è adulto e continua a fiorire'; },
    crea(S) {
      const { W, H, giorno: G, gf } = E, vert = H > W, k = mix(.36, 1, pow(clamp((gf - 1) / 88), .75)), Z = (vert ? .82 : 1.02) * k, x0 = vert ? W * .47 : W * .56, colY = x => H * .83 - (vert ? 46 : 84) * exp(-pow((x - x0) / (vert ? 330 : 520), 2)) + onda(x * .008, 4) * 6, y0 = colY(x0) + 8;
      const rami = [], bolle = [], r = caso(42);
      const cresci = (x, y, l, a, w, d) => { const a2 = a + r.tra(-.16, .16), mx = x + cos(a) * l * .5, my = y + sin(a) * l * .5, X = mx + cos(a2) * l * .5, Y = my + sin(a2) * l * .5; rami.push([[x, y], [mx, my], [X, Y], w, w * .68]); if (d >= 2) bolle.push([X, Y - 6, r.tra(30, 50) * (d > 3 ? 1 : 1.12)]); if (d > 4) return; const n = d === 0 ? 3 : r() < .75 ? 2 : 3; for (let i = 0; i < n; i++) { const s = n === 1 ? 0 : i / (n - 1) * 2 - 1; cresci(X, Y, l * r.tra(.68, .84), mix(a2, -PI / 2, .1) + s * r.tra(.42, .66) + r.tra(-.1, .1), w * .62, d + 1); } };
      cresci(0, 0, 150, -PI / 2 - .12, 25, 0);
      const Bx = rami.reduce((m, q) => q[2][1] > -260 && q[2][0] > m[2][0] ? q : m, rami[0]), petali = min(90, 22 + G), con = B => new Bestia(B, W * .12, W * .9, 0, 1, 9), an = [];
      if (G >= 22) an.push(Object.assign(con('coniglio'), { s: 1.15 })); if (G >= 52) an.push(Object.assign(con('cerva'), { s: .8, x: W * .2 }));
      let folata = 0;
      return {
        cura() { FX.scroscio = 7; }, tocca(x, y) { if (toccaBestie(an, x, y)) return true; if (hypot((x - x0) / (430 * Z), (y - y0 + 420 * Z) / (260 * Z)) < 1.1) { folata = 1; FX.petali(x, y, 26); return true; } },
        disegna(g, t, dt) {
          S.nuovi = 0; const or = .63; cielo(S, g, t, { oriz: or, luna: .26 }); nuvole(S, g, t, { n: 4, y1: .3 }); stormo(g, t);
          S.usa(g, 'monti', E.lk, x => {
            const MO = (vert ? [[.1, .2, .5], [.86, .19, .46], [.45, .29, .6]] : [[.06, .17, .17], [.3, .2, .19], [.93, .2, .2], [.74, .17, .16], [.47, .15, .14], [.17, .27, .23], [.62, .31, .26]]).map(([a, h, w]) => [W * a, H * h, W * w * (vert ? .9 : .8)]), monti = a => vette(x, H * or, MO, L('#9db0c8', a), L('#7389aa', a), L('#ffffff', a * .55), L('#c9d8ea', a * .8)); monti(.45); colle(x, H * .625, H * .05, .006, 12, L('#6d9580', .3));
            const q = caso(3); for (let i = 0; i < W / 7; i++) { const X = q() * W, h = q.tra(9, 24), Y = H * .633; x.fillStyle = L(q() < .5 ? '#54806c' : '#6d9a7c', .3); x.beginPath(); x.moveTo(X, Y - h); x.lineTo(X + h * .3, Y); x.lineTo(X - h * .3, Y); x.fill(); }
            x.fillStyle = sfuma(x, H * or, H * .86, css(misto(E.basso, E.medio, .35)), css(misto(E.medio, E.alto, .45)), css(misto(E.alto, [20, 40, 70], .25))); x.fillRect(0, H * or, W, H); x.save(); x.globalAlpha = .28; x.translate(0, H * or * 2); x.scale(1, -1); x.beginPath(); x.rect(0, H * (or - .32), W, H * .32); x.clip(); monti(.35); colle(x, H * .625, H * .05, .006, 12, L('#4d7565', .15)); x.restore();
          });
          scia(g, t, H * or, H * .84); luccichii(g, t, 0, W, H * (or + .01), H * .84, 70, misto(E.basso, '#ffffff', .4), .32);
          S.usa(g, 'colle', E.lk + '.' + G, x => {
            x.fillStyle = sfuma(x, H * .73, H, C('#a5c172'), C('#7ba35c'), C('#4f7a4b')); x.beginPath(); x.moveTo(0, H); for (let X = 0; X <= W + 10; X += 10) x.lineTo(X, colY(X)); x.lineTo(W, H); x.fill(); const q = caso(12);
            for (let i = 0; i < 1900; i++) { const X = q() * W, u = pow(q(), 1.2), Y = mix(colY(X) + 3, H + 8, u), z = mix(4, 16, u), a = q.tra(-.5, .5); x.globalAlpha = .6; x.fillStyle = C(q.uno(['#b9cf82', '#8fb365', '#649350', '#d5de98', '#527f4b'])); arto(x, [[X, Y], [X + a * z * .5, Y - z * .7], [X + a * z * 1.4, Y - z * 1.4]], [z * .1, z * .08, .1]); } x.globalAlpha = 1;
            for (let i = 0; i < 80 + min(500, G * 7); i++) { const a = q() * TAU, R = sqrt(q()) * 380 * Z, X = x0 + cos(a) * R, Y = colY(X) + 12 + abs(sin(a)) * R * .3; x.fillStyle = C(q.uno(['#f6cdd6', '#eeb0bf', '#fce6e8']), .85); ell(x, X, Y, q.tra(1.6, 3.4), 1.4, q() * 3); }
          });
          /* albero */
          const f = S.fig('albero', E.lk, -520 * Z, -700 * Z, 1040 * Z, 720 * Z, 1, x => { x.scale(Z, Z); const q = caso(7), c1 = '#5d4540'; for (const [a, b, c, w1, w2] of rami) { x.fillStyle = C(c1); arto(x, [a, b, c], [w1, (w1 + w2) / 2, w2]); } x.fillStyle = C('#8a6a5c', .6); for (const [a, b, c, w1, w2] of rami) if (w1 > 6) arto(x, [[a[0] - w1 * .4, a[1]], [b[0] - w1 * .36, b[1]], [c[0] - w2 * .4, c[1]]], [w1 * .22, w1 * .2, w2 * .15]); x.fillStyle = C(c1); arto(x, [[-46, 14], [-22, -4], [-8, -44]], [4, 12, 18]); arto(x, [[48, 14], [24, -6], [6, -46]], [4, 11, 16]); const B = bolle.slice().sort((a, b) => b[1] - a[1]); for (let i = 0; i < 3; i++) { x.globalAlpha = 1; chioma(x, B.filter((_, j) => j % 3 === i), FOGLIE.ciliegio, q, { d: 7, dens: .8 }); } });
          g.save(); g.beginPath(); g.moveTo(0, H); for (let X = 0; X <= W + 20; X += 20) g.lineTo(X, colY(X)); g.lineTo(W, H); g.clip(); g.fillStyle = css('#22183a', .2); ell(g, x0 + 20, y0 + 16 * Z, 270 * Z, 28 * Z + 4); g.restore(); folata *= 1 - dt * .9; const v = sin(t * 5) * .012 * folata + sin(t * .5) * .006 + onda(t * .17) * .008;
          for (const b of an) { b.passo(dt); b.y = colY(b.x) + 22; b.disegna(S, g); }
          posa(g, f, x0, y0, 1, 1, 0, v);
          const appeso = (rx, ry) => [x0 + rx * Z - v * ry * Z * -1 * -1, y0 + ry * Z];
          const lant = (rx, ry, i) => { const [X, Y] = appeso(rx, ry), a = sin(t * .8 + i) * .07, s = .55 + .45 * k; g.save(); g.translate(X, Y); g.rotate(a); g.scale(s, s); g.strokeStyle = C('#4a3a38'); g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 46); g.stroke(); const n = liscia(.25, .7, E.notte); if (n > .02) lucina(g, 0, 66, 130, '#ffb46a', .7 * n); g.fillStyle = n > .3 ? css(misto(cl('#e9836a'), '#ffb277', n)) : C('#e58a72'); ell(g, 0, 66, 19, 22); g.strokeStyle = 'rgba(90,30,30,.22)'; g.lineWidth = 1; for (const w of [6, 13]) { g.beginPath(); g.ellipse(0, 66, w, 22, 0, 0, TAU); g.stroke(); } g.fillStyle = C('#4a3a38'); g.fillRect(-9, 42, 18, 5); g.fillRect(-9, 85, 18, 5); g.restore(); };
          if (G >= 8) lant(-210, -330, 1); if (G >= 15) lant(190, -350, 2); if (G >= 40) lant(-90, -300, 3);
          if (G >= 30) { const X = x0 + 150 * Z, Y = y0 - 300 * Z, l = colY(X) - Y - 30, a = sin(t * .75) * .07; g.save(); g.translate(X, Y); g.rotate(a); g.strokeStyle = C('#cbb491'); g.lineWidth = 2.2; for (const d of [-20, 20]) { g.beginPath(); g.moveTo(d * .85, 0); g.lineTo(d, l); g.stroke(); } g.fillStyle = C('#9a7152'); rr(g, -27, l, 54, 7, 2); g.fill(); g.restore(); }
          if (G >= 3) { const X = x0 - (vert ? 118 : 190), Y = colY(X) + 24, s = 1.05; g.save(); g.translate(X, Y); g.scale(s, s); g.fillStyle = css('#22183a', .2); ell(g, 0, 2, 62, 7); g.fillStyle = C('#6b4f3e'); for (const d of [-44, 40]) { g.fillRect(d, -26, 6, 28); g.fillRect(d - 1, -62, 5, 36); } g.fillStyle = C('#a37a58'); for (const y of [-62, -48]) { rr(g, -54, y, 108, 10, 2); g.fill(); } g.fillStyle = C('#b58a65'); rr(g, -57, -30, 114, 8, 2); g.fill(); g.restore(); }
          /* petali al vento */
          for (let i = 0; i < petali; i++) { const T = 11 + h1(i) * 10, u = (t / T + h1(i + 3)) % 1, gi = floor(t / T + h1(i + 3)), X = x0 + (h1(i + gi * 3) - .45) * 700 * Z + u * (60 + 150 * h1(i + 9)) + sin(t * 1.1 + i) * 16, Y = mix(y0 - (300 + 260 * h1(i + 6)) * Z, colY(X) + 20 + h1(i) * 70, u); g.save(); g.translate(X, Y); g.rotate(t * (1 + h1(i)) + i); g.scale(1, .35 + .65 * abs(sin(t * 1.6 + i))); g.globalAlpha = min(1, u * 8, (1 - u) * 9); g.fillStyle = C(i % 3 ? '#f9d3db' : '#efb2c1'); g.beginPath(); g.ellipse(0, 0, 4.6, 3, 0, 0, TAU); g.fill(); g.restore(); }
          lucciole(g, t, 16, .7, .95, .8); meteo(g, t); vignetta(S, g, .22);
        }
      };
    }
  });
}
