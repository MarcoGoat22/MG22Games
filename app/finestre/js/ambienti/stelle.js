"use strict";
{
  /* stelle [x,y,grandezza] in un riquadro 0..1 e linee tra loro */
  const C_ = [
    ['il Grande Carro', .24, .2, .3, [[0, .35, 2], [.2, .22, 2], [.36, .3, 2], [.52, .42, 1.6], [.58, .68, 2], [.86, .72, 2], [.93, .4, 2.3]], [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 3]],
    ['Orione', .8, .5, .27, [[.22, .08, 2.6], [.68, .13, 2], [.4, .47, 2], [.48, .5, 2], [.56, .53, 2], [.3, .9, 1.8], [.76, .88, 2.8], [.45, 0, 1.3]], [0, 2, 1, 4, 2, 3, 3, 4, 2, 5, 4, 6, 0, 7, 7, 1]],
    ['Cassiopea', .5, .13, .17, [[0, .3, 1.9], [.25, .72, 2], [.47, .4, 2.2], [.72, .78, 1.7], [1, .28, 1.7]], [0, 1, 1, 2, 2, 3, 3, 4]],
    ['il Cigno', .14, .53, .27, [[.5, 0, 2.6], [.5, .33, 2], [.1, .5, 1.8], [.9, .22, 1.8], [.48, .62, 1.3], [.46, 1, 1.9]], [0, 1, 1, 4, 4, 5, 2, 1, 1, 3]],
    ['la Lira', .32, .52, .13, [[.3, 0, 2.9], [.48, .28, 1.4], [.8, .38, 1.5], [.68, .92, 1.5], [.36, .8, 1.5]], [0, 1, 1, 2, 2, 3, 3, 4, 4, 1]],
    ['il Leone', .64, .28, .28, [[.92, .68, 2.5], [.88, .42, 1.8], [.74, .3, 1.6], [.78, .12, 1.6], [.9, .06, 1.4], [.24, .36, 1.8], [.22, .62, 1.7], [0, .58, 2]], [0, 1, 1, 2, 2, 3, 3, 4, 2, 5, 5, 7, 7, 6, 6, 0]],
    ['i Gemelli', .9, .24, .21, [[.2, 0, 2.3], [.44, .04, 2.4], [.12, .45, 1.5], [.5, .4, 1.5], [.02, .95, 1.8], [.3, .88, 1.5], [.68, .82, 1.9]], [0, 2, 2, 4, 1, 3, 3, 6, 2, 3, 3, 5]],
    ['la Corona', .45, .4, .11, [[0, .3, 1.4], [.1, .66, 1.6], [.34, .88, 2.3], [.6, .86, 1.5], [.84, .62, 1.5], [.96, .24, 1.4]], [0, 1, 1, 2, 2, 3, 3, 4, 4, 5]],
    ['Pegaso', .56, .55, .25, [[.1, .1, 2], [.56, .04, 2], [.6, .52, 2], [.14, .56, 2], [.86, .68, 1.6], [1, .5, 1.9]], [0, 1, 1, 2, 2, 3, 3, 0, 2, 4, 4, 5]],
    ['l’Aquila', .3, .7, .17, [[.5, .3, 2.7], [.36, .16, 1.6], [.62, .44, 1.5], [.02, .52, 1.7], [.94, .1, 1.7], [.66, .94, 1.6]], [1, 0, 0, 2, 3, 0, 0, 4, 2, 5]],
    ['il Delfino', .43, .6, .08, [[.2, .1, 1.6], [.5, .06, 1.6], [.6, .36, 1.5], [.28, .42, 1.6], [.1, .98, 1.5]], [0, 1, 1, 2, 2, 3, 3, 0, 3, 4]],
    ['l’Orsa Minore', .4, .22, .16, [[0, .1, 2.2], [.2, .22, 1.3], [.38, .4, 1.3], [.56, .5, 1.4], [.84, .44, 2], [.92, .76, 1.7], [.64, .82, 1.3]], [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 3]],
    ['il Toro', .7, .14, .2, [[.5, .5, 2.7], [.4, .4, 1.4], [.32, .5, 1.4], [.04, .02, 1.9], [0, .3, 1.7], [.62, .62, 1.3], [.96, .9, 1.5]], [0, 1, 1, 3, 0, 4, 0, 2, 2, 5, 5, 6]],
    ['Boote', .08, .3, .2, [[.42, 1, 2.9], [.2, .6, 1.7], [.28, .18, 1.6], [.54, 0, 1.6], [.78, .26, 1.7], [.66, .62, 1.9]], [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 0]],
    ['lo Scorpione', .7, .7, .23, [[.86, .04, 1.8], [.92, .2, 1.8], [.72, .26, 2.6], [.6, .46, 1.6], [.56, .72, 1.6], [.36, .92, 1.7], [.12, .84, 1.6], [.06, .6, 2]], [0, 2, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7]],
    ['Andromeda', .62, .42, .16, [[0, .9, 2], [.34, .62, 1.9], [.66, .36, 1.9], [1, .06, 1.8], [.54, .1, 1.3]], [0, 1, 1, 2, 2, 3, 2, 4]]], N = g => min(C_.length, g);
  ambiente({
    id: 'stelle', nome: 'Le costellazioni', gruppo: 'Cielo', suono: 'prato', luce: 'notte', cura: ['Esprimi un desiderio', 'Desiderio affidato a una stella cadente'], tocco: 'Clicca il cielo per una stella cadente',
    stato: g => N(g) === 1 ? '1 costellazione' : `${N(g)} costellazioni`, oggi: g => g <= C_.length ? `Stanotte si riconosce ${C_[g - 1][0]}` : 'Il cielo d’Abruzzo è tutto lì, senza una nuvola',
    crea(S) {
      const { W, H, giorno: G } = E, vert = H > W, or = H * .84, cad = [], M = vert ? W * 1.15 : W * .62;
      const lancia = (x, y) => cad.push({ x, y, a: PI * (.14 + Math.random() * .2) * 1, d: Math.random() < .5 ? 1 : -1, e: 0, T: .9 + Math.random() * .5 });
      const pos = c => [c[1] * W, (c[2] * (vert ? 1 : .98)) * or, c[3] * M];
      return {
        cura() { lancia(W * .3, H * .15); setTimeout(() => lancia(W * .62, H * .1), 500); }, tocca(x, y) { if (y > or) return false; lancia(x, y); return true; },
        disegna(g, t, dt) {
          S.usa(g, 'notte', 1, x => { x.fillStyle = sfuma(x, 0, or, '#070d22', '#0e1836', '#1c2a52', '#33416e', '#5a5a83'); x.fillRect(0, 0, W, H); const q = caso(6);
            x.save(); x.translate(W * .52, or * .5); x.rotate(vert ? -1.05 : -.5); const l = hypot(W, H) * .62; x.globalCompositeOperation = 'screen'; for (let i = 0; i < 420; i++) { const u = q() * 2 - 1, v = (q() + q() + q() - 1.5) * .62, R = q.tra(26, 100) * (1 - abs(u) * .3); alone(x, u * l, v * 190 * (1 + .4 * onda(u * 3, 2)), R, q.uno(['#5b6cb0', '#7a6ab0', '#8a7ab4', '#4a78b0', '#b08a9c']), .06); } for (let i = 0; i < 2600; i++) { const u = q() * 2 - 1, v = (q() + q() + q() - 1.5) * .7; x.fillStyle = css(q() < .2 ? '#ffe2c4' : '#eaf0ff', q.tra(.15, .75)); ell(x, u * l, v * 210, pow(q(), 5) * 1.4 + .35); } x.globalCompositeOperation = 'source-over'; for (let i = 0; i < 60; i++) { const u = q() * 2 - 1, R = q.tra(20, 70); alone(x, u * l, onda(u * 4, 6) * 34, R, '#0b1230', .12); } x.restore();
            for (let i = 0; i < W * or / 1300; i++) { const y = pow(q(), 1.1) * or; x.fillStyle = css(q.uno(['#ffffff', '#dfe8ff', '#ffe9cf', '#ffd9c0']), q.tra(.2, .9) * (1 - pow(y / or, 4))); ell(x, q() * W, y, .4 + pow(q(), 7) * 1.7); } alone(x, W * .3, or + 40, H * .5, '#f0a878', .16); });
          for (let i = 0; i < 60; i++) { const s = STELLE[i], y = s[1] * or * .9; lucina(g, s[0] * W, y, 5 + s[2] * 3, '#ffffff', max(0, sin(t * (.6 + s[4]) + s[3])) * .75); }
          /* le costellazioni si disegnano a turno, l'ultima arrivata piu' spesso */
          const n = N(G); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const c = C_[i], [x, y, s] = pos(c), P = c[4].map(p => [x + (p[0] - .5) * s, y + (p[1] - .5) * s, p[2]]), gi = (t * .055 + i * .618) % 1, a = i === n - 1 ? .55 + .35 * sin(t * .5) : liscia(0, .12, gi) * (1 - liscia(.5, .7, gi)), tr = i === n - 1 ? 1 : liscia(0, .22, gi); if (a > .01) { g.strokeStyle = css('#a9c6ff', .55 * a); g.lineWidth = 1.5; const L_ = c[5].length / 2; for (let j = 0; j < L_; j++) { const u = clamp(tr * L_ - j); if (u <= 0) break; const p = P[c[5][j * 2]], q = P[c[5][j * 2 + 1]]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(mix(p[0], q[0], u), mix(p[1], q[1], u)); g.stroke(); } const my = max(...P.map(p => p[1])), nm = c[0].replace(/^(il|lo|la|i) |^l’/, ''); g.font = '400 19px Jost,sans-serif'; g.textAlign = 'center'; g.fillStyle = css('#cfdcff', .85 * a); g.fillText(nm[0].toUpperCase() + nm.slice(1), clamp(x, 70, W - 70), min(my + 32, or - 20)); } for (const p of P) { const k = 1 + .16 * sin(t * 1.7 + p[0]); lucina(g, p[0], p[1], p[2] * 7 * k, '#cfe0ff', .5 + .3 * a); g.fillStyle = '#fff'; ell(g, p[0], p[1], p[2] * .85); } }
          if (h1(floor(t / 9)) > .45 && S.ult !== floor(t / 9)) { S.ult = floor(t / 9); lancia(W * h1(t), H * .35 * h1(t + 4)); }
          for (let i = cad.length - 1; i >= 0; i--) { const c = cad[i]; c.e += dt; const u = c.e / c.T; if (u > 1) { cad.splice(i, 1); continue; } const l = 620 * u, X = c.x + cos(c.a) * l * c.d, Y = c.y + sin(c.a) * l, k = 150 * min(1, u * 4), q = g.createLinearGradient(X, Y, X - cos(c.a) * k * c.d, Y - sin(c.a) * k), a = sin(u * PI); q.addColorStop(0, css('#ffffff', a)); q.addColorStop(1, css('#a9c6ff', 0)); g.strokeStyle = q; g.lineWidth = 2.6; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - cos(c.a) * k * c.d, Y - sin(c.a) * k); g.stroke(); lucina(g, X, Y, 18, '#ffffff', a); }
          S.usa(g, 'terra', 1, x => { colle(x, or, H * .11, .0032, 5, '#1d2748'); colle(x, or + H * .02, H * .05, .006, 9, '#141c38'); const q = caso(4); for (let i = 0; i < W / 12; i++) { const X = q() * W, h = q.tra(14, 40), Y = colleY(X, or + H * .02, H * .05, .006, 9) + 6; x.fillStyle = '#121931'; x.beginPath(); x.moveTo(X, Y - h); x.lineTo(X + h * .26, Y); x.lineTo(X - h * .26, Y); x.fill(); } x.fillStyle = '#0c1226'; x.beginPath(); x.moveTo(0, H); for (let X = 0; X <= W + 10; X += 10) x.lineTo(X, H * .925 - 46 * exp(-pow((X - W * .5) / (W * .3), 2)) + onda(X * .02, 7) * 4); x.lineTo(W, H); x.fill(); x.fillStyle = '#0c1226'; for (let i = 0; i < W / 3; i++) { const X = q() * W, Y = H * .93 - 46 * exp(-pow((X - W * .5) / (W * .3), 2)), a = q.tra(-8, 8); arto(x, [[X, Y + 6], [X + a * .4, Y - 8], [X + a, Y - q.tra(8, 26)]], [1.4, 1, .2]); }
            const X = W * .5 + 90, Y = H * .925 - 40; x.strokeStyle = '#0a0f20'; x.lineWidth = 5; for (const d of [-32, 4, 34]) { x.beginPath(); x.moveTo(X, Y - 84); x.lineTo(X + d, Y + 6); x.stroke(); } x.save(); x.translate(X, Y - 90); x.rotate(-.72); x.fillStyle = '#0d1328'; rr(x, -46, -10, 112, 21, 5); x.fill(); rr(x, 58, -13, 16, 27, 4); x.fill(); rr(x, -62, -6, 20, 12, 3); x.fill(); x.fillStyle = 'rgba(160,180,230,.3)'; x.fillRect(-44, -9, 108, 3); x.restore(); });
          conLuce([60, 66, 104], () => gattoDiSpalle(g, W * .5 - 20, H * .925 - 34, vert ? .8 : .95, t)); lucciole(g, t, 16, .84, .98); vignetta(S, g, .3);
        }
      };
    }
  });
}
