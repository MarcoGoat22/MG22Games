"use strict";
{
  const OSPITI = [[2, 'coniglio', 'un coniglio'], [4, 'cerva', 'una cerva'], [6, 'scoiattolo', 'uno scoiattolo'], [8, 'volpe', 'una volpe'], [11, 'riccio', 'un riccio'], [14, 'cervo', 'un cervo'], [17, 'cerbiatto', 'un cerbiatto'], [21, 'gufo', 'un gufo'], [26, 'orso', 'un orso marsicano'], [31, 'coniglio', 'un altro coniglio'], [36, 'cinghiale', 'un cinghiale'], [42, 'lupo', 'un lupo'], [50, 'cerva', "un'altra cerva"], [60, 'orso', 'un secondo orso']];
  const alberi = g => 6 + min(104, g - 1);
  ambiente({
    id: 'foresta', nome: 'La foresta', gruppo: 'Crescono', suono: 'bosco', meteo: 1, cura: ['Fai piovere', 'Gli alberi hanno bevuto'], tocco: 'Clicca un animale per dargli da mangiare',
    stato: g => `${alberi(g)} alberi, ${OSPITI.filter(o => o[0] <= g).length || 'ancora nessun'} animal${OSPITI.filter(o => o[0] <= g).length === 1 || g < 2 ? 'e' : 'i'}`,
    oggi: g => { const o = OSPITI.find(o => o[0] === g); return o ? `Nel bosco è arrivato ${o[2]}`.replace('arrivato una', 'arrivata una').replace("arrivato un'", "arrivata un'") : g === 1 ? 'Sei piantine in una radura. Il resto verrà' : g < 105 ? 'Oggi è spuntato un albero nuovo' : 'Il bosco è grande e tranquillo'; },
    crea(S) {
      const { W, H, giorno: G } = E, Z = H > W ? 1.2 : 1, r = caso(11), P = [], n = alberi(G), autunno = [9, 10].includes(E.mese), inverno = [11, 0, 1].includes(E.mese);
      for (let i = 0; i < 110; i++) {
        const z = i < 6 ? [.62, .4, .75, .2, .5, .9][i] : pow(r(), .8); let x = ((i * .618034 + .13) % 1) * 1.08 - .04;
        if (z > .45) x = x < .5 ? x * .62 : 1 - (1 - x) * .62;
        const q = r(), tipo = q < .5 ? 'abete' : 'lati', pal = tipo === 'abete' ? (r() < .75 ? 'verde' : 'blu') : r.uno(['quercia', 'faggio', 'tiglio', 'faggio']);
        if (i < n) { const eta = i < 6 ? E.gf + 7 : E.gf - (i - 5) + .02; P.push({ i, z, x: x * W, y: H * mix(.595, .95, pow(z, 1.25)), tipo, pal: autunno && tipo === 'lati' ? r.uno(['acero', 'oro', 'faggio']) : pal, k: min(1, pow(clamp(.02 + eta / 34, .035, 1), .8)) * r.tra(.8, 1.12) * mix(.34, 1.28, z) * Z, seme: i * 13 + 5 }); } else { r(); r(); }
      }
      P.sort((a, b) => a.z - b.z);
      const dietro = P.filter(p => p.z < .55), avanti = P.filter(p => p.z >= .55);
      const B = OSPITI.filter(o => o[0] <= G).map((o, i) => { const z = [.72, .55, .8, .62, .86, .5, .58, .3, .42, .84, .66, .47, .52, .4][i], b = new Bestia(o[1], W * .2, W * .8, H * mix(.6, .95, pow(z, 1.25)), mix(.5, 1.35, z) * Z * .85, i * 7 + 3); b.z = z; if (o[1] === 'scoiattolo') { b.x = W * .69; } return b; }).filter(b => b.nome !== 'gufo');
      const gufo = G >= 21;
      const pianta = (g, p) => { g.save(); g.translate(p.x, p.y); const f = c => L(c, .5 * pow(1 - p.z, 1.6)); g.fillStyle = css('#14202c', .22); ell(g, 6, 1, 52 * p.k + 3, 9 * p.k + 1); (p.tipo === 'abete' ? abete : latifoglia)(g, p.seme, p.k, p.tipo === 'abete' ? ABETI[inverno && E.meteo === 'neve' ? 'neve' : p.pal] : FOGLIE[p.pal], { f, d: 6.5 }); g.restore(); };
      return {
        cura() { FX.scroscio = 9; }, tocca: (x, y) => toccaBestie(B, x, y) || (y > H * .6 && (FX.fiorellino(x, y), true)),
        disegna(g, t, dt) {
          cielo(S, g, t, { oriz: .62 }); nuvole(S, g, t, { n: 5, y1: .3 }); stormo(g, t);
          S.usa(g, 'fondo', E.lk, x => {
            for (let i = 0; i < 4; i++) { const b = H * (.46 + i * .042), k = .86 - i * .17, c = ['#6f8fa0', '#5d8385', '#4c7568', '#446b52'][i]; colle(x, b, H * [.17, .1, .07, .04][i], [.0021, .003, .004, .006][i], 20 + i, L(c, k)); if (i > 0) { const q = caso(i + 40); for (let j = 0; j < W / (9 - i); j++) { const X = q() * W, h = (9 + i * 9) * q.tra(.6, 1.2), Y = colleY(X, b, H * [.17, .1, .07, .04][i], [.0021, .003, .004, .006][i], 20 + i) + q.tra(0, 14 * i); x.fillStyle = L(q() < .5 ? c : '#34584a', k - .05); x.beginPath(); x.moveTo(X, Y - h); x.lineTo(X + h * .27, Y + 3); x.lineTo(X - h * .27, Y + 3); x.fill(); } } const m = x.createLinearGradient(0, b, 0, b + H * .08); m.addColorStop(0, css(E.foschia, 0)); m.addColorStop(1, css(E.foschia, .5)); x.fillStyle = m; x.fillRect(0, b, W, H * .3); }
            const f = c => C(c); x.fillStyle = sfuma(x, H * .575, H, L('#8fae6c', .42), f('#86a862'), f('#6b9152'), f('#4a7044')); x.beginPath(); x.moveTo(0, H); for (let X = 0; X <= W + 10; X += 10) x.lineTo(X, H * .59 + onda(X * .006, 9) * 7); x.lineTo(W, H); x.fill();
            const q = caso(8); x.fillStyle = css(cl('#d8e08f'), .22); for (let i = 0; i < 16; i++) ell(x, W * q.tra(.15, .85), H * q.tra(.63, .9), q.tra(40, 170), q.tra(5, 16)); x.fillStyle = css(cl('#2f5540'), .2); for (let i = 0; i < 14; i++) ell(x, W * q(), H * q.tra(.64, 1), q.tra(60, 200), q.tra(5, 17));
            prato(x, H * .6, H * 1.03, q, 2600, ['#a9c274', '#86aa5c', '#5f8a4c', '#c9d58a', '#4d7845'].map(f), 2.4, 15);
            const nf = min(170, 14 + G * 4); for (let i = 0; i < nf; i++) { const u = q(), Y = H * mix(.62, .99, u), X = q() * W; fiore(x, X, Y, mix(1.8, 6, u), q.uno(['#f7efdc', '#f3c9b8', '#c9b6e0', '#f2d071']), { sch: .7 }); }
            for (const p of dietro) pianta(x, p);
          });
          S.nuovi = 0; let iB = 0; const bb = B.slice().sort((a, b) => a.y - b.y), vento = (.6 + .5 * onda(t * .12)) * .014;
          for (const b of B) b.passo(dt);
          for (const p of avanti) { while (iB < bb.length && bb[iB].y < p.y) bb[iB++].disegna(S, g); const f = S.fig('a' + p.i, E.lk, -190 * p.k - 14, -372 * p.k - 14, 380 * p.k + 28, 395 * p.k + 26, 1, x => pianta(x, { ...p, x: 0, y: 0 })); posa(g, f, p.x, p.y, 1, 1, 0, sin(t * .9 + p.x * .01) * vento); }
          while (iB < bb.length) bb[iB++].disegna(S, g);
          /* ceppo in primo piano, con i funghi e il gufo quando arriva */
          const cx = W * .5 + min(W * .17, 230), cy = H * .955; g.save(); g.translate(cx, cy); g.fillStyle = css('#14202c', .25); ell(g, 0, 4, 60, 11); g.fillStyle = C('#6d5240'); forma(g, [[-40, 0], [-31, -20], [-29, -46], [29, -46], [31, -20], [44, 2], [0, 8]]); g.fillStyle = C('#c9a77c'); ell(g, 0, -46, 29, 9.5); g.strokeStyle = C('#a8855e'); g.lineWidth = 1.4; for (const q of [8, 15, 22]) { g.beginPath(); g.ellipse(1, -46, q, q * .32, 0, 0, TAU); g.stroke(); }
          for (const [a, b, q] of [[-48, 3, 1], [-58, 6, .7], [47, 6, .85]].slice(0, G > 9 ? 3 : G > 3 ? 1 : 0)) { g.fillStyle = C('#f1e6d2'); arto(g, [[a, b], [a + 1, b - 13 * q]], [3 * q, 2.4 * q]); g.fillStyle = C('#b5553f'); g.beginPath(); g.ellipse(a + 1, b - 13 * q, 11 * q, 9 * q, 0, PI, TAU); g.fill(); g.fillStyle = C('#f7ead8'); ell(g, a - 3 * q, b - 17 * q, 1.8 * q); ell(g, a + 5 * q, b - 16 * q, 1.4 * q); } g.restore();
          if (gufo) animale(S, g, 'gufo', cx, cy - 46, { fase: t * .13, s: 1.35, ombra: 0 });
          if (E.oro > .1) { g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 4; i++) { const X = W * (.2 + i * .2) + sin(t * .05 + i) * 40; g.fillStyle = sfuma(g, H * .15, H * .9, css('#ffd9a0', .1 * E.oro * (.7 + .3 * sin(t * .2 + i))), css('#ffd9a0', 0)); g.beginPath(); g.moveTo(X, 0); g.lineTo(X + 70, 0); g.lineTo(X - 120, H); g.lineTo(X - 320, H); g.fill(); } g.restore(); }
          farfalle(g, t, min(7, 1 + floor(G / 4)), .6, .9); pulviscolo(g, t, 26); lucciole(g, t, min(60, 8 + G), .55, .95); meteo(g, t); vignetta(S, g, .22);
        }
      };
    }
  });
}
