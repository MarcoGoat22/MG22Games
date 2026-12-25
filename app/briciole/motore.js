/* Briciole: stanze, gatti e robot. Nessun disegno qui dentro, così le prove girano anche senza schermo. */
(g => {
  const W = 17, H = 25, DIR = [[0, -1], [-1, 0], [0, 1], [1, 0]], opp = d => (d + 2) % 4;
  const semi = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const id = (x, y) => y * W + x;
  /* pianta simmetrica, senza vicoli ciechi: si scava metà casa e si specchia. 0 muro, 1 pavimento, 2 cuccia, 3 porta della cuccia */
  function stanza(n, seme) {
    const r = semi(seme * 7919 + 13), M = new Uint8Array(W * H), apri = (x, y) => { M[id(x, y)] = 1; M[id(W - 1 - x, y)] = 1; }, cuc = (x, y) => y === 11 && x === 7;
    const via = new Set(), st = [[1, 23]]; via.add(id(1, 23)); apri(1, 23);
    while (st.length) { const [x, y] = st[st.length - 1], o = DIR.map(([a, b]) => [x + a * 2, y + b * 2, x + a, y + b]).filter(([a, b]) => a > 0 && a < 8 && b > 0 && b < H && !cuc(a, b) && !via.has(id(a, b))); if (!o.length) { st.pop(); continue; } const [a, b, m, k] = o[Math.floor(r() * o.length)]; via.add(id(a, b)); apri(m, k); apri(a, b); st.push([a, b]); }
    // passaggi sull'asse di simmetria e gallerie ai lati
    const assi = []; for (let y = 1; y < H; y += 2) if (y !== 11) assi.push(y); const sc = new Set([9, 13, 23]); while (sc.size < 5) sc.add(assi[Math.floor(r() * assi.length)]); for (const y of sc) M[id(8, y)] = 1;
    const gal = [5 + 2 * Math.floor(r() * 3)]; if (r() < .5) gal.push(15 + 2 * Math.floor(r() * 3)); for (const y of gal) apri(0, y);
    const gradi = (x, y) => DIR.filter(([a, b]) => M[id((x + a + W) % W, y + b)]).length;
    for (let y = 1; y < H; y += 2) for (let x = 1; x < 8; x += 2) { if (cuc(x, y)) continue; let k = 0; while (gradi(x, y) < 2 && k++ < 9) { const o = DIR.filter(([a, b]) => { const X = x + a * 2, Y = y + b * 2; return X > 0 && X < 8 && Y > 0 && Y < H && !cuc(X, Y) && !M[id(x + a, y + b)]; }); if (!o.length) { M[id(8, y)] = x === 7 ? 1 : M[id(8, y)]; break; } const [a, b] = o[Math.floor(r() * o.length)]; apri(x + a, y + b); } }
    for (let i = 0; i < 9; i++) { const x = 1 + Math.floor(r() * 7), y = 1 + Math.floor(r() * 23); if ((x + y) % 2 && !M[id(x, y)] && !(y > 9 && y < 13 && x > 5)) apri(x, y); }
    for (const x of [7, 8, 9]) M[id(x, 11)] = 2; M[id(8, 10)] = 3;
    // oggetti: turbo negli angoli, poi pozze (i gatti non ci passano), tappeti (rallentano) e scatole (i gatti ci si fermano)
    const lib = [], C = new Uint8Array(W * H), O = {}; for (let y = 1; y < H; y++) for (let x = 1; x < W - 1; x++) if (M[id(x, y)] === 1 && !(y === 13 && x > 6 && x < 10)) { C[id(x, y)] = 1; lib.push([x, y]); }
    const vic = (x, y) => lib.slice().sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0]; const nT = n > 25 ? 3 : 4; [[1, 3], [15, 3], [1, 21], [15, 21]].slice(0, nT).forEach(([x, y]) => { const [a, b] = vic(x, y); C[id(a, b)] = 2; });
    const metti = (t, q) => { let k = 0; while (q > 0 && k++ < 200) { const [x, y] = lib[Math.floor(r() * lib.length)], i = id(x, y); if (x > 7 || O[i] || C[i] !== 1 || y > 20 || (y > 7 && y < 15 && x > 4) || Object.keys(O).some(j => Math.abs(j % W - x) + Math.abs((j / W | 0) - y) < 3)) continue; O[i] = t; O[id(W - 1 - x, y)] = t; if (t === 'p' && !tutto(M, O)) { delete O[i]; delete O[id(W - 1 - x, y)]; continue; } q--; } };
    if (n >= 4) metti('p', 1 + (n > 14)); if (n >= 8) metti('t', 2 + (n > 18)); if (n >= 12) metti('s', 1 + (n > 22)); return { M, C, O, n, seme, tema: Math.floor(n / 5) % 6, tot: C.reduce((a, c) => a + (c ? 1 : 0), 0) };
  }
  // i gatti devono poter girare tutta la casa anche con le pozze
  function tutto(M, O) { const vis = new Set([id(8, 9)]), q = [[8, 9]]; while (q.length) { const [x, y] = q.pop(); for (const [a, b] of DIR) { const X = (x + a + W) % W, Y = y + b, i = id(X, Y); if (M[i] === 1 && O[i] !== 'p' && !vis.has(i)) { vis.add(i); q.push([X, Y]); } } } let t = 0; for (let i = 0; i < M.length; i++) if (M[i] === 1 && O[i] !== 'p') t++; return vis.size === t; }
  const GATTI = [{ x: 8, y: 9, esce: 0, ang: [15, 0] }, { x: 8, y: 11, esce: 2, ang: [1, 0] }, { x: 7, y: 11, esce: 6, ang: [15, 24] }, { x: 9, y: 11, esce: 11, ang: [1, 24] }];
  class Partita {
    constructor(s, ev, q = {}) { this.s = s; this.ev = ev || (() => {}); this.C = Uint8Array.from(q.C || s.C); this.rest = this.C.reduce((a, c) => a + (c ? 1 : 0), 0); this.vite = q.vite ?? 3; this.punti = q.punti || 0; this.calz = q.calz || 0; this.perse = q.perse || 0; this.visti = q.visti || 0; this.t = 0; this.r = semi(s.seme * 31 + 5); const n = s.n; this.vG = Math.min(5.800, 3.900 + n * .05); this.vP = 6.200; this.durT = Math.max(3.500, 8.500 - n * .13); this.nG = n < 3 ? 2 : n < 10 ? 3 : 4; this.posa(); }
    posa() { this.P = { x: 8, y: 13, d: 1, p: 0, v: null, fermo: true }; this.G = GATTI.slice(0, this.nG).map((g, i) => ({ i, x: g.x, y: g.y, d: 1, p: 0, st: i ? 'dentro' : 'caccia', t: g.esce * (this.s.n < 5 ? 1.300 : 1), sc: 0 })); this.turbo = 0; this.fase = 0; this.tf = 0; this.pronto = 1.300; this.presi = 0; this.calzino = 0; }
    libera(x, y, gatto) { if (y < 0 || y >= H) return false; const i = id((x + W) % W, y), m = this.s.M[i]; return m === 1 && !(gatto && this.s.O[i] === 'p'); }
    gira(d) { this.P.v = d; }
    passo(dt) {
      if (this.fine) return; if (this.pronto > 0) { this.pronto -= dt; return; } this.t += dt; const P = this.P;
      if (this.turbo > 0) { this.turbo -= dt; if (this.turbo <= 0) { this.presi = 0; for (const g of this.G) if (g.st === 'paura') g.st = 'caccia'; this.ev('calmi'); } } else { this.tf += dt; const lim = this.fase % 2 ? 20 : Math.max(2, 6 - this.s.n * .1); if (this.tf > lim) { this.tf = 0; this.fase++; for (const g of this.G) if (g.st === 'caccia') g.gir = true; } }
      if (this.calzino > 0) this.calzino -= dt;
      // robot
      const X = i => (i + W) % W; if (P.v !== null) { if (P.p > 0 && P.v === opp(P.d)) { P.x = X(P.x + DIR[P.d][0]); P.y += DIR[P.d][1]; P.d = P.v; P.p = 1 - P.p; P.v = null; } else if (P.p === 0 && this.libera(P.x + DIR[P.v][0], P.y + DIR[P.v][1])) { P.d = P.v; P.v = null; P.fermo = false; } }
      if (P.p === 0 && !this.libera(P.x + DIR[P.d][0], P.y + DIR[P.d][1])) P.fermo = true; else { P.fermo = false; P.p += dt * this.vP * (this.s.O[id(P.x, P.y)] === 't' ? .62 : 1) * (this.turbo > 0 ? 1.080 : 1); if (P.p >= 1) { P.x = X(P.x + DIR[P.d][0]); P.y += DIR[P.d][1]; const av = P.p - 1; P.p = 0; this.mangia(); if (this.fine) return; if (P.v !== null && this.libera(P.x + DIR[P.v][0], P.y + DIR[P.v][1])) { P.d = P.v; P.v = null; } if (this.libera(P.x + DIR[P.d][0], P.y + DIR[P.d][1])) P.p = av; } }
      for (const g of this.G) this.gatto(g, dt);
      const [px, py] = this.dove(P); for (const g of this.G) { if (g.st === 'dentro' || g.st === 'casa' || g.st === 'esce') continue; const [gx, gy] = this.dove(g); if (Math.abs(px - gx) + Math.abs(py - gy) > .75) continue; if (g.st === 'paura') { this.presi++; const p = 100 * 2 ** this.presi; this.punti += p; g.st = 'casa'; this.ev('scappa', g, p); } else { this.vite--; this.perse++; this.ev('preso', g); if (this.vite <= 0) { this.fine = 2; this.ev('fine', false); } else this.posa(); return; } }
    }
    dove(e) { return [e.x + DIR[e.d][0] * e.p, e.y + DIR[e.d][1] * e.p]; }
    mangia() { const P = this.P, i = id(P.x, P.y), c = this.C[i]; if (P.x === 8 && P.y === 13 && this.calzino > 0) { this.calzino = 0; this.calz++; this.punti += 500; this.ev('calzino'); } if (!c) return; this.C[i] = 0; this.rest--; this.punti += c === 2 ? 50 : 10; if (c === 2) { this.turbo = this.durT; this.presi = 0; for (const g of this.G) if (g.st === 'caccia') { g.st = 'paura'; g.gir = true; } this.ev('turbo'); } else this.ev('briciola'); const f = 1 - this.rest / this.s.tot; if ((this.visti === 0 && f > .3) || (this.visti === 1 && f > .65)) { this.visti++; this.calzino = 10; this.ev('ecco'); } if (!this.rest) { this.fine = 1; this.ev('fine', true); } }
    meta(g) { const P = this.P, [a, b] = DIR[P.d]; if (this.fase % 2 === 0) return GATTI[g.i].ang; if (g.i === 0) return [P.x, P.y]; if (g.i === 1) return [P.x + a * 4, P.y + b * 4]; if (g.i === 2) { const z = this.G[0]; return [2 * (P.x + a * 2) - z.x, 2 * (P.y + b * 2) - z.y]; } return Math.hypot(P.x - g.x, P.y - g.y) > 7 ? [P.x, P.y] : GATTI[3].ang; }
    gatto(g, dt) {
      if (g.st === 'dentro') { g.t -= dt; if (g.t <= 0) { g.st = 'esce'; g.k = 0; g.ox = g.x; } return; }
      if (g.st === 'esce') { g.k += dt * 3; if (g.k >= 1) { g.x = 8; g.y = 9; g.d = this.r() < .5 ? 1 : 3; g.p = 0; g.st = 'caccia'; } return; }
      if (g.sc > 0 && g.st === 'caccia') { g.sc -= dt; return; }
      const v = g.st === 'casa' ? 13 : g.st === 'paura' ? 3.200 : this.vG * (g.i === 0 && this.rest < this.s.tot * .2 ? 1.070 : 1) * (g.x < 1 || g.x > W - 2 ? .6 : 1);
      if (g.gir && g.p > 0) { g.gir = false; g.x = (g.x + DIR[g.d][0] + W) % W; g.y += DIR[g.d][1]; g.d = opp(g.d); g.p = 1 - g.p; }
      g.p += dt * v; if (g.p < 1) return; g.p -= 1; g.x = (g.x + DIR[g.d][0] + W) % W; g.y += DIR[g.d][1];
      if (g.st === 'casa') { if (g.x === 8 && g.y === 9) { g.st = 'dentro'; g.x = 8; g.y = 11; g.p = 0; g.t = 1.800; return; } g.d = this.casa(g); return; }
      if (this.s.O[id(g.x, g.y)] === 's' && g.st === 'caccia' && this.r() < .7) { g.sc = 2.200; g.p = 0; this.ev('scatola', g); }
      let o = [0, 1, 2, 3].filter(d => d !== opp(g.d) && this.libera(g.x + DIR[d][0], g.y + DIR[d][1], true)); if (!o.length) { g.d = opp(g.d); return; } if (g.st === 'paura') { g.d = o[Math.floor(this.r() * o.length)]; return; } const [mx, my] = this.meta(g); g.d = o.sort((a, b) => Math.hypot(g.x + DIR[a][0] - mx, g.y + DIR[a][1] - my) - Math.hypot(g.x + DIR[b][0] - mx, g.y + DIR[b][1] - my))[0];
    }
    casa(g) { this.dc ||= this.mappa([[8, 9]], true); let b = g.d, m = 1e9; for (let d = 0; d < 4; d++) { const x = g.x + DIR[d][0], y = g.y + DIR[d][1]; if (!this.libera(x, y, true)) continue; const v = this.dc[id((x + W) % W, y)]; if (v < m) { m = v; b = d; } } return b; }
    mappa(da, gatto) { const D = new Float32Array(W * H).fill(1e9), q = []; for (const [x, y] of da) { D[id(x, y)] = 0; q.push([x, y]); } for (let i = 0; i < q.length; i++) { const [x, y] = q[i], v = D[id(x, y)] + 1; for (const [a, b] of DIR) { const X = (x + a + W) % W, Y = y + b; if (this.libera(X, Y, gatto) && D[id(X, Y)] > v) { D[id(X, Y)] = v; q.push([X, Y]); } } } return D; }
    /* giocatore automatico: la briciola più vicina a cui arriva prima dei gatti. cura = margine di prudenza */
    auto(cura = 2) { const P = this.P; if (P.p !== 0 && !P.fermo && P.p < .5 && P.v === null && this.r() < .8) return; const cat = this.G.filter(g => g.st === 'caccia').map(g => [Math.max(0, Math.min(W - 1, g.x)), g.y]), D = cat.length ? this.mappa(cat, false) : null, sx = P.p > .02 ? (P.x + DIR[P.d][0] + W) % W : P.x, sy = P.p > .02 ? P.y + DIR[P.d][1] : P.y; const vis = new Map([[id(sx, sy), -1]]), q = [[sx, sy, 0, -1]]; let best = -1; for (let i = 0; i < q.length; i++) { const [x, y, n, pr] = q[i]; if (n && (this.C[id(x, y)] || (this.calzino > 2 && x === 8 && y === 13))) { best = pr; break; } for (let d = 0; d < 4; d++) { const X = (x + DIR[d][0] + W) % W, Y = y + DIR[d][1], k = id(X, Y); if (!this.libera(X, Y) || vis.has(k) || (D && D[k] < n + 1 + cura)) continue; vis.set(k, 1); q.push([X, Y, n + 1, pr < 0 ? d : pr]); } } if (best < 0 && D) { let m = -1; for (let d = 0; d < 4; d++) { const X = (sx + DIR[d][0] + W) % W, Y = sy + DIR[d][1]; if (this.libera(X, Y) && D[id(X, Y)] > m) { m = D[id(X, Y)]; best = d; } } } if (best >= 0 && best !== P.d) P.v = best; }
  }
  const E = { W, H, DIR, id, semi, stanza, Partita }; typeof module !== 'undefined' ? module.exports = E : g.BRI = E;
})(globalThis);
