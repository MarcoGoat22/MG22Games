"use strict";
{
  const n_ = g => min(26, 2 + g), COL = [['#ff9ec4', '#ffd0e4'], ['#8fc4ff', '#dcedff'], ['#c9a2ff', '#eadcff'], ['#ffc48a', '#ffe8cc'], ['#8ff0dc', '#dcfff6']];
  ambiente({
    id: 'meduse', nome: 'Le meduse', gruppo: 'Acqua', suono: 'bolle', luce: 'notte', cura: ['Accendi il plancton', 'Il mare si è riempito di lucine'], tocco: 'Clicca una medusa per farla brillare',
    stato: g => `${n_(g)} meduse`, oggi: g => g === 1 ? 'Tre meduse salgono piano dal buio' : n_(g - 1) < 26 ? `È arrivata una medusa ${['rosa', 'azzurra', 'viola', 'ambra', 'verde acqua'][(n_(g) - 1) % 5]}` : 'Il banco è al completo, e danza',
    crea(S) {
      const { W, H, giorno: G } = E, vert = H > W, r = caso(12), M = []; let pl = 0;
      for (let i = 0; i < n_(G); i++) { const p = i === 0 ? 1 : pow(r(), 1.2) * .86 + .12; M.push({ i, p, s: (i === 0 ? 1.12 : mix(.22, .92, p)) * (vert ? .72 : 1), x: i === 0 ? .56 : r(), y: i === 0 ? .3 : r(), v: r.tra(5, 11), f: r() * 9, w: r.tra(.55, .85), c: COL[i % 5], on: 0, k: i % 3, X: 0, Y: 0 }); } M.sort((a, b) => a.p - b.p);
      const med = (g, m, t) => {
        const { s, c, f } = m, b = t * m.w * 2 + f, sp = pow(.5 + .5 * sin(b), 1.6), wd = (62 - sp * 13), hh = (54 + sp * 13), l = min(1, m.on), a = mix(.4, 1, m.p); g.save(); g.translate(m.X, m.Y); g.rotate(sin(t * .13 + f) * .2); g.scale(s, s); g.globalCompositeOperation = 'lighter'; lucina(g, 0, -6, 150 + l * 90, c[0], (.26 + l * .5) * a);
        g.lineCap = 'round'; const nt = m.k === 1 ? 15 : 11; for (let i = 0; i < nt; i++) { const u = i / (nt - 1) * 2 - 1, L_ = (150 + 90 * h1(i + m.i)) * (m.k === 1 ? 1.3 : 1), x0 = u * wd * .86; g.strokeStyle = css(c[0], (.2 + l * .25) * a); g.lineWidth = 1.5; g.beginPath(); for (let j = 0; j <= 12; j++) { const v = j / 12; g.lineTo(x0 * (1 - v * .3) + sin(t * .9 - v * 4.6 + i * .5 + f) * 17 * v, 4 + v * L_ * (1 - sp * .08)); } g.stroke(); }
        for (let i = 0; i < 4; i++) { const x0 = (i - 1.5) * 15, L_ = 120 + i % 2 * 44, P = []; for (let j = 0; j <= 7; j++) { const v = j / 7; P.push([x0 + sin(t * .7 - v * 4 + i + f) * 14 * v, v * L_]); } g.fillStyle = css(c[1], (.2 + l * .2) * a); arto(g, P, [6, 9, 8, 9, 7, 6, 4, 1].map((w, j) => w * (1 + .3 * sin(t * 1.4 + j * 2 + i)))); }
        const camp = () => { g.beginPath(); g.moveTo(-wd, 4); g.bezierCurveTo(-wd * 1.08, -hh * .9, -wd * .5, -hh * 1.2, 0, -hh * 1.2); g.bezierCurveTo(wd * .5, -hh * 1.2, wd * 1.08, -hh * .9, wd, 4); for (let i = 0; i < 8; i++) { const x = wd - (i + .5) * wd / 4; g.quadraticCurveTo(x, 13 + 4 * sin(b + i), wd - (i + 1) * wd / 4, 4); } }; camp(); const q = g.createRadialGradient(-wd * .2, -hh * .75, 4, 0, -hh * .4, wd * 1.15); q.addColorStop(0, css(c[1], (.62 + l * .3) * a)); q.addColorStop(.6, css(c[0], (.3 + l * .3) * a)); q.addColorStop(1, css(c[0], (.55 + l * .3) * a)); g.fillStyle = q; g.fill();
        g.fillStyle = css(c[1], (.24 + l * .3) * a); for (let i = 0; i < 4; i++) { const x = (i - 1.5) * wd * .34; ell(g, x, -hh * .5, wd * .13, hh * .2, x * .012); } g.strokeStyle = css(c[1], .3 * a); g.lineWidth = 1.2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 3, -hh * 1.14); g.quadraticCurveTo(i * wd * .24, -hh * .7, i * wd * .38, 2); g.stroke(); } g.fillStyle = css('#ffffff', .4 * a); ell(g, -wd * .36, -hh * .84, wd * .17, hh * .07, -.6); g.restore();
      };
      return {
        cura() { pl = 1; for (const m of M) m.on = 1.6; }, tocca(x, y) { for (const m of M.slice().reverse()) if (hypot(x - m.X, y - m.Y + 20 * m.s) < 80 * m.s + 10) { m.on = 2.6; m.su = 1; if (typeof AUDIO !== 'undefined') AUDIO.suona('cristallo'); return true; } },
        disegna(g, t, dt) {
          pl = max(0, pl - dt * .09);
          S.usa(g, 'mare', 1, x => { x.fillStyle = sfuma(x, 0, H, '#1b5a94', '#123f78', '#0b2857', '#071839', '#040d22'); x.fillRect(0, 0, W, H); const q = caso(5); for (let i = 0; i < 24; i++) alone(x, q() * W, H * q.tra(.2, 1), q.tra(150, 420), q.uno(['#1f5fa8', '#3a3f9c', '#1a7a9c', '#5a2f8c']), .13); });
          g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x = W * (i + .5) / 7 + sin(t * .05 + i * 2) * 70, w = 60 + 40 * h1(i), q = g.createLinearGradient(0, 0, 0, H * .8); q.addColorStop(0, css('#7fc4f4', .034 + .016 * sin(t * .21 + i * 1.7))); q.addColorStop(1, 'rgba(120,190,240,0)'); g.fillStyle = q; for (let k = 1; k < 7; k++) { const z = w * k / 4.4; g.beginPath(); g.moveTo(x - z * .5, 0); g.lineTo(x + z * .5, 0); g.lineTo(x + z * 1.6 - 90, H * .8); g.lineTo(x - z * 1.6 - 90, H * .8); g.fill(); } } g.restore();
          for (let i = 0; i < 120; i++) { const p = h1(i), y = H - ((h1(i + 3) * (H + 40) + t * (4 + p * 9)) % (H + 40)) + 20, x = h1(i + 7) * W + sin(t * .3 + i) * 16; g.fillStyle = css('#bfe4ff', .14 + .3 * p); ell(g, x, y, .7 + p * 1.4); if (pl > 0) lucina(g, x, y, 10 + p * 15, i % 3 ? '#7ff0ff' : '#c9a2ff', pl * (.5 + .5 * sin(t * 2 + i)) * .9); }
          for (const m of M) { m.on = max(0, m.on - dt * .5); m.e = (m.e || 0) + dt * m.v * mix(.5, 1.5, m.p) * (1 + 1.1 * pow(.5 + .5 * sin(t * m.w * 2 + m.f), 3)) * (m.on > .1 && m.su ? 3 : 1); const h = H + 560 * m.s; m.Y = H + 200 * m.s - (((1 - m.y) * h + 200 * m.s * 0 + m.e) % h) + 80 * m.s; m.X = m.x * W * 1.04 - W * .02 + sin(t * .045 + m.f) * 80 * m.p; med(g, m, t); }
          vignetta(S, g, .42);
        }
      };
    }
  });
}
