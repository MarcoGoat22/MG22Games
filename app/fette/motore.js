// Lanci, tagli e comande. Misure in unità: il campo è largo 7
const FETTE = (() => {
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mis = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const K = typeof CIBO !== 'undefined' ? CIBO : require('./cibo.js'), MIS = .8, NL = 24, DUELLO = 45;
  // una comanda: «taglia questi» oppure «tutto tranne»
  function comanda(k) { const r = semi(k * 613 + 21), pool = mis(K.BUONI, r).slice(0, 4 + Math.min(4, Math.floor(k / 4))); if (k % 4 === 3) { const n = 10 + Math.floor(k * .55); return { pool, no: pool[0], n, tempo: 13 + n * 1.150, pent: k > 4 }; } const q = 1 + (k > 1) + (k > 9), v = pool.slice(0, q).map(x => [x, (q === 1 ? 4 : 2) + Math.floor(r() * 2) + Math.floor(k / 8)]), tot = v.reduce((a, x) => a + x[1], 0); return { pool, v, tempo: 14 + tot * 2.100, pent: k > 4 }; }
  class Campo {
    constructor({ h = 13, modo = 'inf', seme = 1, liv = 0 }) { Object.assign(this, { w: 7, h, modo, r: semi(seme), f: semi(seme + 99), G: 1.180 * h, t: 0, ob: [], coda: [], ond: 0, att: .5, punti: 0, vite: 3, tagli: 0, maxC: 0, sw: { n: 0, t: -9, x: 0, y: 0 }, fren: 0, ft: 0, ev: [], fine: null, id: 0, errori: 0 }); if (modo === 'com') { this.c = comanda(liv); this.fatti = {}; this.liv = liv; } this.durata = modo === 'min' ? 60 : modo === 'due' ? DUELLO : this.c ? this.c.tempo : Infinity; }
    get resta() { return Math.max(0, this.durata - this.t); }
    lancia(k, r = this.r, o = {}) { const R = K.T[k].r * MIS, x = 1 + r() * 5, tx = 1 + r() * 5, ya = this.h * (.14 + r() * .3), y = this.h + 1, vy = -Math.sqrt(2 * this.G * (y - ya)); this.ob.push({ id: ++this.id, k, x, y, vx: (tx - x) / (-2 * vy / this.G), vy, r: R, a: r() * 6, va: (r() - .5) * 5, ...o }); }
    onda() { const r = this.r, n = ++this.ond, buoni = K.BUONI; let q, pz = [], pp = 0, passo = .16;
      if (this.modo === 'inf') { q = 1 + Math.floor(Math.min(4.600, n / 5) * (.55 + r() * .6)); pp = n < 4 ? 0 : Math.min(.55, .1 + n * .012); this.att = Math.max(.75, 1.900 - n * .028); passo = r() < .5 ? .1 : .3; }
      else if (this.c) { q = 2 + Math.floor(r() * (1.600 + Math.min(1.500, this.liv / 12))); pp = this.c.pent ? .12 + this.liv * .008 : 0; this.att = 1.250; passo = .22; }
      else { q = 2 + Math.floor(r() * (2 + this.t / 22)); pp = n < 3 ? 0 : .28; this.att = 1.150 - Math.min(.35, this.t / 160); passo = r() < .6 ? .08 : .22; }
      const chiesti = this.c?.v?.filter(([k, m]) => (this.fatti[k] || 0) < m).map(x => x[0]) || [];
      for (let i = 0; i < q; i++) pz.push(this.c ? (this.c.v ? (chiesti.length && (i === 0 || r() < .4) ? chiesti[Math.floor(r() * chiesti.length)] : this.c.pool[Math.floor(r() * this.c.pool.length)]) : r() < .3 ? this.c.no : this.c.pool[Math.floor(r() * this.c.pool.length)]) : buoni[Math.floor(r() * buoni.length)]);
      if (r() < pp) pz.splice(Math.floor(r() * (pz.length + 1)), 0, 'pentola'); if (this.modo === 'inf' && n > 26 && r() < .3) pz.push('pentola'); if (!this.c && this.modo !== 'due' && n % 9 === 6) pz.push('stella');
      pz.forEach((k, i) => this.coda.push({ t: this.t + i * passo, k })); this.att += (pz.length - 1) * passo; }
    passo(dt) { if (this.fine) { for (const o of this.ob) this.muovi(o, dt); return; } this.t += dt; if (this.fren > 0) { this.fren -= dt; this.ft -= dt; if (this.ft <= 0) { this.ft = .17; const s = this.f() < .5; this.ob.push({ id: ++this.id, k: K.BUONI[Math.floor(this.f() * 10)], x: s ? -.8 : 7.800, y: this.h * (.45 + this.f() * .3), vx: (s ? 1 : -1) * (2.600 + this.f() * 2), vy: -this.G * (.45 + this.f() * .22), r: .6, a: 0, va: 3, lib: true }); } } else { this.att -= dt; if (this.att <= 0) this.onda(); }
      this.coda = this.coda.filter(q => q.t > this.t || (this.lancia(q.k), false)); for (const o of this.ob) this.muovi(o, dt);
      this.ob = this.ob.filter(o => { if (o.y < this.h + 1.100 || o.vy < 0) return true; if (o.k !== 'pentola' && o.k !== 'stella' && !o.lib && this.modo === 'inf') { this.vite--; this.ev.push(['caduto', o.x, this.h - .7]); if (this.vite <= 0) this.chiudi('perso'); } return false; });
      this.combo(); if (this.t >= this.durata) this.chiudi(this.c ? 'perso' : 'tempo'); }
    muovi(o, dt) { o.vy += this.G * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.va * dt; }
    chiudi(e) { if (this.fine) return; this.combo(true); this.fine = e; this.ev.push(['fine', e]); }
    combo(ora) { const s = this.sw; if (s.n && (ora || this.t - s.t > .26)) { if (s.n >= 3) { if (!this.c) this.punti += s.n; this.maxC = Math.max(this.maxC, s.n); this.ev.push(['combo', s.x, s.y, s.n]); } s.n = 0; } }
    taglia(x0, y0, x1, y1) { if (this.fine) return 0; let n = 0; const dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy; if (L < .0009) return 0; const an = Math.atan2(dy, dx);
      this.ob = this.ob.filter(o => { if (this.fine) return true; const q = Math.max(0, Math.min(1, ((o.x - x0) * dx + (o.y - y0) * dy) / L)), d = Math.hypot(x0 + dx * q - o.x, y0 + dy * q - o.y); if (d > o.r * (o.k === 'pentola' ? .72 : 1)) return true; n++;
        if (o.k === 'pentola') { this.sw.n = 0; this.errori++; this.ev.push(['pentola', o.x, o.y, o, an]); if (this.modo === 'inf') { if (--this.vite <= 0) this.chiudi('perso'); } else if (this.c) { if (this.errori >= 3) this.chiudi('perso'); } else this.punti = Math.max(0, this.punti - 5); return false; }
        const s = this.sw; if (this.t - s.t <= .26 && s.n) s.n++; else { this.combo(true); s.n = 1; } s.t = this.t; s.x = o.x; s.y = o.y; this.tagli++; let ok = true;
        if (this.c) { const c = this.c; ok = c.v ? c.v.some(x => x[0] === o.k) : o.k !== c.no; if (ok) this.fatti[c.v ? o.k : 'x'] = (this.fatti[c.v ? o.k : 'x'] || 0) + 1; else this.errori++; } else this.punti += o.k === 'stella' ? 5 : 1;
        this.ev.push([ok ? 'taglio' : 'sbaglio', o.x, o.y, o, an]); if (o.k === 'stella') { this.fren = 3.600; this.ft = 0; this.ev.push(['frenesia', o.x, o.y]); }
        if (this.c) { if (this.errori >= 3) this.chiudi('perso'); else if (this.c.v ? this.c.v.every(([k, m]) => (this.fatti[k] || 0) >= m) : (this.fatti.x || 0) >= this.c.n) this.chiudi('vinto'); } return false; }); return n; }
    pentola() { if (!this.fine && this.ob.filter(o => o.k === 'pentola').length < 2) { this.lancia('pentola', this.f); this.ev.push(['arriva']); } }
  }
  return { Campo, comanda, NL, MIS, semi };
})();
if (typeof module !== 'undefined') module.exports = FETTE;
