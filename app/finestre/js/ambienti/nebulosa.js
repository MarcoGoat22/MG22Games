"use strict";
{
  const n_ = g => min(240, 12 + g * 3), NOMI_S = 'Mira,Alba,Vesper,Orla,Nives,Selva,Ambra,Livia,Perla,Rena,Iride,Zefira,Cora,Stilla,Lume,Aura'.split(',');
  ambiente({
    id: 'nebulosa', nome: 'La nebulosa', gruppo: 'Cielo', suono: 'spazio', luce: 'notte', cura: ['Soffia sulla nebulosa', 'La polvere si è messa a girare'], tocco: 'Clicca il cielo per accendere una stella: resterà lì',
    stato: g => `${n_(g)} stelle nate`, oggi: g => g === 1 ? 'Una nuvola di gas, e le prime quindici stelle' : g % 7 === 0 ? 'Stanotte la nebulosa ha cambiato sfumatura' : 'Nella notte sono nate tre stelle',
    crea(S) {
      const { W, H, giorno: G } = E, vert = H > W, w = vert ? 130 : 200, h = round(w * H / W), PALS = [[[214, 92, 132], [70, 132, 214], [244, 178, 118]], [[92, 178, 196], [150, 84, 190], [250, 200, 150]], [[232, 128, 88], [84, 92, 196], [250, 214, 160]], [[108, 196, 160], [66, 104, 190], [240, 220, 170]]], A = PALS[floor(G / 7) % 4]; let soffio = 0, gira = 0;
      const no = (x, y, s) => { const a = floor(x), b = floor(y), u = x - a, v = y - b, f = u * u * (3 - 2 * u), k = v * v * (3 - 2 * v), q = (i, j) => h1(i * 1.37 + j * 57.31 + s * 13.7); return mix(mix(q(a, b), q(a + 1, b), f), mix(q(a, b + 1), q(a + 1, b + 1), f), k); }, fb = (x, y, s) => { let v = 0, a = .5; for (let i = 0; i < 5; i++) { v += a * no(x, y, s + i); x *= 2.03; y *= 2.03; a *= .5; } return v; };
      const strato = (sd, col, k, off) => { const c = tela(w, h), x = c.getContext('2d'), im = x.createImageData(w, h), d = im.data; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = i / w * (vert ? 2.6 : 4.4), Y = j / w * (vert ? 2.6 : 4.4), wx = fb(X + off, Y, sd), wy = fb(X, Y + off, sd + 9), v = fb(X + wx * 2.4, Y + wy * 2.4, sd + 3), dx = (i / w - .5) * (vert ? 1.7 : 2), dy = (j / h - .5) * (vert ? 2.1 : 1.9), m = exp(-(dx * dx * .9 + dy * dy * 1.15) * 1.15), a = pow(clamp((v - .29) * 2.7), 1.7) * m * k, p = (j * w + i) * 4, z = clamp((v - .52) * 3.4) * m; d[p] = min(255, col[0] + z * 90); d[p + 1] = min(255, col[1] + z * 90); d[p + 2] = min(255, col[2] + z * 90); d[p + 3] = a * 255; } x.putImageData(im, 0, 0); return c; };
      const N = [strato(2, A[1], .95, 4), strato(7, A[0], .9, 9), strato(13, A[2], .62, 2)], buio = strato(21, [6, 8, 24], .95, 6);
      const r = caso(31), ST = []; for (let i = 0; i < n_(G); i++) { const a = r() * TAU, d = pow(r(), .7) * .46; ST.push([W * (.5 + cos(a) * d), H * (.5 + sin(a) * d * .92), .7 + pow(r(), 4) * 3, r() * 9, r.uno(['#cfe0ff', '#ffffff', '#ffe3c0', '#ffc9b0', '#b9d4ff'])]); }
      const stella = (g, x, y, z, c, t, f) => { const k = 1 + .22 * sin(t * 1.3 + f); lucina(g, x, y, z * 8 * k, c, .75); g.fillStyle = '#fff'; ell(g, x, y, z * .9); if (z > 1.7) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = css(c, .4 * k); g.lineWidth = .9; const l = z * 9 * k; g.beginPath(); g.moveTo(x - l, y); g.lineTo(x + l, y); g.moveTo(x, y - l); g.lineTo(x, y + l); g.stroke(); g.restore(); } };
      let att = 0; const nuove = [];
      return {
        cura() { soffio = 1; }, tocca(x, y) { const L_ = E.segni || []; for (const s of L_) if (hypot(s[0] * W - x, s[1] * H - y) < 20) { FX.scritta(x, y - 16, NOMI_S[s[2] % 16]); return true; } const i = floor(Math.random() * 16); if (E.pianta?.([round(x / W * 1e4) / 1e4, round(y / H * 1e4) / 1e4, i, G])) { nuove.push([x, y, 0]); FX.scritta(x, y - 20, NOMI_S[i]); if (typeof AUDIO !== 'undefined') AUDIO.suona('cristallo'); } return true; },
        disegna(g, t, dt) {
          soffio = max(0, soffio - dt * .06); gira += dt * (1 + soffio * 16); const s = gira; void att;
          S.usa(g, 'fondo', 1, x => { x.fillStyle = sfuma(x, 0, H, '#070918', '#0b0f26', '#080a1b'); x.fillRect(0, 0, W, H); const q = caso(8); for (let i = 0; i < W * H / 750; i++) { x.fillStyle = css(q.uno(['#ffffff', '#cfdcff', '#ffe6cc']), q.tra(.1, .75)); ell(x, q() * W, q() * H, .35 + pow(q(), 8) * 1.4); } });
          g.save(); g.imageSmoothingQuality = 'high'; g.globalCompositeOperation = 'screen'; N.forEach((c, i) => { g.save(); g.translate(W / 2, H / 2); g.rotate(sin(s * .006 + i * 2) * .1 * (i % 2 ? -1 : 1)); const k = 1.16 + .05 * sin(s * .014 + i * 1.7); g.scale(k, k); g.globalAlpha = .84 + .16 * sin(t * .1 + i * 2); g.drawImage(c, -W / 2 + sin(s * .011 + i) * 18, -H / 2 + cos(s * .009 + i) * 14, W, H); g.restore(); }); g.restore();
          g.save(); g.translate(W / 2, H / 2); g.rotate(-sin(s * .005) * .07); g.scale(1.22, 1.22); g.globalAlpha = .55; g.drawImage(buio, -W / 2, -H / 2, W, H); g.restore();
          lucina(g, W * .5, H * .5, H * .42, '#ffe0b4', .2 + .04 * sin(t * .3)); for (const q of ST) stella(g, q[0] + sin(s * .01 + q[3]) * 5, q[1] + cos(s * .01 + q[3]) * 5, q[2], q[4], t, q[3]);
          for (const q of E.segni || []) stella(g, q[0] * W, q[1] * H, 2.2 + .5 * min(1, (G - q[3]) / 10), ['#cfe0ff', '#ffe3c0', '#ffc9d8', '#c9ffe9'][q[2] % 4], t, q[2]);
          for (let i = nuove.length - 1; i >= 0; i--) { const q = nuove[i]; q[2] += dt * .7; if (q[2] > 1) { nuove.splice(i, 1); continue; } lucina(g, q[0], q[1], 40 + q[2] * 190, '#fff0d4', (1 - q[2]) * .9); g.strokeStyle = css('#ffe8c4', (1 - q[2]) * .7); g.lineWidth = 2; g.beginPath(); g.arc(q[0], q[1], q[2] * 130, 0, TAU); g.stroke(); }
          for (let i = 0; i < 40; i++) { const a = h1(i) * TAU + s * .012 * (1 + h1(i + 3)), d = .1 + h1(i + 7) * .42; lucina(g, W * (.5 + cos(a) * d), H * (.5 + sin(a) * d), 3 + h1(i + 9) * 5, '#ffe6c8', .32 + .3 * sin(t * .8 + i)); } vignetta(S, g, .4);
        }
      };
    }
  });
}
