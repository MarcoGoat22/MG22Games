// Il flipper: piano, fisica e regole, senza grafica (gira anche in node). Unità: 100 x 185
const PIA = (() => {
  const R = 2.5, GR = 125, DT = 1 / 500, W = 100, H = 186, sp = x => 94 - x;
  const S = []; // [x1,y1,x2,y2,spessore,rimbalzo,tipo]
  const seg = (a, b, c, d, w = .6, e = .45, t = '') => { const s = { a, b, c, d, w, e, t, i: S.length }; S.push(s); return s; };
  // contorno
  for (let i = 0; i < 30; i++) { const a = Math.PI * (1 + i / 30), b = Math.PI * (1 + (i + 1) / 30); seg(50.5 + 47.5 * Math.cos(a), 50 + 47.5 * Math.sin(a), 50.5 + 47.5 * Math.cos(b), 50 + 47.5 * Math.sin(b), .6, .3, 'arco'); }
  seg(3, 50, 3, H + 8); seg(98, 50, 98, H + 8); seg(91, 48, 91, H + 8, .7); const PORTA = seg(91, 48, 88.5, 24, .5, .3, 'porta');
  // corsie in basso, da tutte e due le parti
  for (const m of [x => x, sp]) { seg(m(10), 131, m(10), 151.5, .7); seg(m(10), 151.5, m(27.5), 161, .7, .3); seg(m(17), 128, m(17), 145.5, .8); seg(m(17), 145.5, m(26), 151, .8); seg(m(17), 128, m(26), 151, .9, .5, 'fionda'); }
  // corsie in alto (L A V A = tre corsie) e corsia dell'orbita a sinistra col mulinello
  for (const x of [30, 41, 52, 63]) seg(x, 20, x, 28.5, 1.1, .4); seg(14, 47, 13.2, 70, .9, .4);
  // tasca del cratere a destra
  seg(76, 58, 80, 53, .8, .3); seg(80, 53, 90.5, 52, .8, .3); seg(77, 70, 90.5, 77, .8, .3);
  const BUM = [[35, 48, 6.2], [57, 46, 6.2], [46, 64, 6.2]], BER = [0, 1, 2, 3].map(i => ({ x: 5.4, y: 84 + i * 7.2, h: 5.6 })), DES = [0, 1, 2].map(i => ({ x: 88.8, y: 90 + i * 8.5, h: 6 })), COR = [35.5, 46.5, 57.5], CRA = [84.5, 63.5];
  const PAL = [{ x: 28.5, y: 163, L: 15.8, s: 1 }, { x: 65.5, y: 163, L: 15.8, s: -1 }], GIU = .5, SU = -.52, OM = 17;
  function crea() {
    const g = { palle: [], an: [GIU, GIU], om: [0, 0], tasti: [false, false], ev: [], pt: 0, ber: [0, 0, 0, 0], des: [0, 0, 0], cor: [0, 0, 0], mol: 1, cal: 0, liv: 1, cra: false, eru: 0, multi: false, salva: 0, tira: [0, 0], palo: 0, muli: 0, giri: 0, t: 0, tieni: null, colpi: 0, jack: 0, lucky: Math.random() * 3 | 0, resto: 0 };
    const P = (n, x, y) => { n *= g.multi ? 2 : 1; g.pt += n; g.ev.push(['p', n, x, y]); }, E = (...a) => g.ev.push(a);
    g.nuova = () => { g.palle.push({ x: 94.85, y: 176, vx: 0, vy: 0, a: 0, corsia: true, f: 0 }); g.salva = 0; g.lucky = Math.random() * 3 | 0; g.prima = true; };
    g.lancia = q => { const b = g.palle.find(b => b.corsia && b.y > 165); if (!b) return false; b.vy = -(205 + q * 85); b.y -= .5; g.salva = 14; E('lancio', q); return true; };
    const scalda = n => { g.cal += n; if (g.cal >= 40 + g.liv * 20) { g.cal = 0; g.liv = Math.min(9, g.liv + 1); P(2000 * g.liv, 46, 80); E('livello', g.liv); } };
    function urto(b, px, py, w, e, vx = 0, vy = 0, k = 0) { let dx = b.x - px, dy = b.y - py; const d = Math.hypot(dx, dy) || .001, s = R + w; if (d >= s) return 0; dx /= d; dy /= d; b.x = px + dx * s; b.y = py + dy * s; const vn = (b.vx - vx) * dx + (b.vy - vy) * dy; if (vn < 0) { const j = -(1 + (vn < -25 ? e : e * -vn / 25)) * vn; b.vx += dx * j; b.vy += dy * j; } if (k) { const v = b.vx * dx + b.vy * dy; if (v < k) { b.vx += dx * (k - v); b.vy += dy * (k - v); } } return Math.max(.01, -vn); }
    const vicino = (s, b) => { const ex = s.c - s.a, ey = s.d - s.b, t = Math.max(0, Math.min(1, ((b.x - s.a) * ex + (b.y - s.b) * ey) / (ex * ex + ey * ey))); return [s.a + ex * t, s.b + ey * t]; };
    function passoP(b) {
      if (b.presa > 0) { b.presa -= DT; b.vx = b.vy = 0; if (b.presa <= 0) { b.vx = -70 - Math.random() * 25; b.vy = 25 + Math.random() * 20; b.x = CRA[0] - 4; b.cd = 1; if (g.daLanciare) { g.daLanciare = false; for (let i = 0; i < 2; i++) g.coda = (g.coda || 0) + 1; g.tc = .5; } } return; }
      if (b.cd > 0) b.cd -= DT;
      const y0 = b.y, x0 = b.x; b.vy += GR * DT; const v = Math.hypot(b.vx, b.vy); const mx = 290; if (v > mx) { b.vx *= mx / v; b.vy *= mx / v; } b.vx *= .99985; b.vy *= .99985; b.x += b.vx * DT; b.y += b.vy * DT; b.a += b.vx * DT / R;
      if (b.corsia) { if (b.x < 88) { b.corsia = false; } if (b.y > 176) { b.y = 176; b.vy = b.vy > 20 ? -b.vy * .2 : 0; } }
      for (const s of S) { if (s === PORTA && b.corsia) continue; if (Math.abs(b.x - (s.a + s.c) / 2) > Math.abs(s.a - s.c) / 2 + 5 || Math.abs(b.y - (s.b + s.d) / 2) > Math.abs(s.b - s.d) / 2 + 5) continue; const [px, py] = vicino(s, b); if (s.t === 'fionda') { const h = urto(b, px, py, s.w, s.e); if (h > 18 && py > 131 && py < 149) { const m = s.a < 47 ? 1 : -1; b.vx += m * 95; b.vy -= 42; P(50, px, py); E('fionda', m > 0 ? 0 : 1); } } else { const h = urto(b, px, py, s.w, s.e); if (h > 40) E('muro', h); } }
      for (let i = 0; i < 3; i++) { const u = BUM[i]; if (urto(b, u[0], u[1], u[2], .6, 0, 0, 118)) { g.colpi++; P(100 * g.liv, u[0], u[1]); scalda(1); E('bum', i); } }
      // bersagli a scomparsa a sinistra, fissi a destra
      BER.forEach((q, i) => { if (g.ber[i]) return; const py = Math.max(q.y - q.h / 2, Math.min(q.y + q.h / 2, b.y)); const h = urto(b, q.x, py, .9, .5); if (h > 6) { g.ber[i] = 1; P(500, q.x, q.y); scalda(2); E('bers', i); if (g.ber.every(Boolean)) { P(3000, 12, 95); g.ber = [0, 0, 0, 0]; if (!g.multi) { g.cra = true; E('cratere'); } else E('banco'); } } });
      DES.forEach((q, i) => { const py = Math.max(q.y - q.h / 2, Math.min(q.y + q.h / 2, b.y)); const h = urto(b, q.x, py, .9, .5); if (h > 6 && !(b.d > g.t)) { b.d = g.t + .15; if (!g.des[i]) { g.des[i] = 1; P(400, q.x, q.y); E('dest', i); if (g.des.every(Boolean)) { g.des = [0, 0, 0]; g.palo = 2; P(2000, 80, 95); E('paracadute'); } } else P(50, q.x, q.y); } });
      // corsie in alto
      COR.forEach((x, i) => { if (Math.abs(b.x - x) < 4.2 && y0 < 24 && b.y >= 24) { P(300, x, 24); if (g.prima) { g.prima = false; if (i === g.lucky) { P(5000, x, 34); E('mira'); } } if (!g.cor[i]) { g.cor[i] = 1; E('cor', i); if (g.cor.every(Boolean)) { g.cor = [0, 0, 0]; g.mol = Math.min(6, g.mol + 1); P(2500, 47, 34); E('mol', g.mol); } } else E('tic'); } });
      if (b.x < 13 && (y0 - 58) * (b.y - 58) < 0) { g.muli = Math.min(40, Math.abs(b.vy) / 6); E('muli'); } if (!b.corsia && b.y < 30) g.prima = g.prima && b.y < 30;
      if (Math.hypot(b.x - CRA[0], b.y - CRA[1]) < 2.6 && !(b.cd > 0)) { b.presa = 1; b.x = CRA[0]; b.y = CRA[1]; if (g.cra) { g.cra = false; g.multi = true; g.eru++; g.daLanciare = true; b.presa = 1.7; P(10000, ...CRA); E('eruzione', g.eru); } else if (g.multi) { g.jack++; P(7500, ...CRA); E('jackpot'); } else { P(1000 + 500 * g.liv, ...CRA); scalda(4); E('buca'); } }
      // palette
      for (let i = 0; i < 2; i++) { const q = PAL[i], a = g.an[i], cx = q.x + Math.cos(a) * q.L * q.s, cy = q.y + Math.sin(a) * q.L, [px, py] = vicino({ a: q.x, b: q.y, c: cx, d: cy }, b), t = Math.hypot(px - q.x, py - q.y) / q.L, w = 2.5 - .9 * t, om = g.om[i] * q.s; const rx = px - q.x, ry = py - q.y; urto(b, px, py, w, .32, -om * ry, om * rx); }
      // paracadute: le corsie esterne rimandano su
      if (g.palo > 0 && b.y > 166 && (b.x < 9.5 || (b.x > 84.5 && b.x < 91))) { g.palo--; b.vy = -215; b.vx = 0; b.x = b.x < 47 ? 6.500 : 87.500; E('salvata'); }
      b.f = Math.hypot(b.x - x0, b.y - y0) < 2 * DT && !b.corsia && !g.tasti[0] && !g.tasti[1] ? b.f + DT : 0; if (b.f > 1.2) { b.vx += (Math.random() - .5) * 90; b.vy -= 60; b.f = 0; }
    }
    g.passo = () => { g.t += DT; if (g.salva > 0 && !g.palle.every(b => b.corsia)) g.salva -= DT; for (let i = 0; i < 2; i++) { const m = g.tasti[i] ? SU : GIU, d = m - g.an[i], v = g.tasti[i] ? OM : OM * .6, st = Math.sign(d) * Math.min(Math.abs(d), v * DT); g.an[i] += st; g.om[i] = st / DT; }
      if (g.muli > .5) { const k = g.muli * DT; g.giri += k; g.muli -= g.muli * 1.1 * DT; if (Math.floor(g.giri) !== Math.floor(g.giri - k)) { P(60 * g.liv, 8.500, 58); scalda(.4); E('giro'); } }
      if (g.coda && (g.tc -= DT) <= 0) { g.coda--; g.tc = .9; const b = { x: 94.85, y: 170, vx: 0, vy: -235 - Math.random() * 40, a: 0, corsia: true, f: 0 }; g.palle.push(b); g.salva = 12; E('lancio', .6); }
      const n = g.palle.length; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = g.palle[i], b = g.palle[j]; if (a.presa > 0 || b.presa > 0) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d && d < 2 * R) { const nx = dx / d, ny = dy / d, o = (2 * R - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { const k = v * .92; a.vx += nx * k; a.vy += ny * k; b.vx -= nx * k; b.vy -= ny * k; } } }
      g.palle.forEach(passoP); for (const b of g.palle.filter(b => b.y > H + 4)) { g.palle = g.palle.filter(x => x !== b); if (g.salva > 0) { g.coda = (g.coda || 0) + 1; g.tc = .6; E('ancora'); } else { E('persa', g.palle.length); } } if (g.multi && !g.daLanciare && !g.coda && g.palle.length < 2) { g.multi = false; E('finemulti'); } };
    g.avanti = dt => { g.resto = Math.min(.05, g.resto + dt); while (g.resto >= DT) { g.passo(); g.resto -= DT; } };
    g.premio = () => Math.round((g.colpi * 40 + g.eru * 5000 + g.liv * 1000) / 10) * 10;
    g.finePalla = () => { const p = g.premio(), t = p * g.mol; g.pt += t; const r = [p, g.mol, t]; g.colpi = 0; g.mol = 1; g.palo = 0; g.cor = [0, 0, 0]; return r; };
    return g;
  }
  return { R, W, H, S, BUM, BER, DES, COR, CRA, PAL, DT, PORTA, crea };
})();
if (typeof module !== 'undefined') module.exports = PIA;
