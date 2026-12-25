// Torre di cartoni: ogni cartone è largo circa 1 e alto ALT. La torre regge finché, a ogni piano, il peso di sopra cade dentro l'appoggio
const PILA = (() => {
  const ALT = .27, semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // consegne: quanti cartoni, fretta, misure diverse, vento
  const CONS = [['Tavolo sei', 5, .8, 0, 0], ['Il condominio', 7, .85, 0, 0], ['La maestra', 8, .95, 0, 0], ['Compleanno', 10, .9, .15, 0], ['Il calcetto', 11, 1, .1, 0], ['Sul lungomare', 10, .95, 0, .35], ['Ufficio, piano nove', 13, 1.080, .1, 0], ['Cena di classe', 14, 1, .3, 0], ['La nonna ha fame', 15, 1.150, .15, 0], ['Il faro', 13, 1.050, .1, .5], ['Notte bianca', 17, 1.150, .2, 0], ['Il trasloco', 16, 1.100, .4, .2], ['Tifosi in trasferta', 19, 1.150, .2, .2], ['Il matrimonio', 20, 1.150, .3, 0], ['Sul traghetto', 18, 1.150, .2, .7], ['Sagra del paese', 23, 1.180, .3, .2], ['Il rifugio in quota', 22, 1.180, .2, .6], ['Tutta la scuola', 26, 1.200, .3, .3], ['Il ministero', 28, 1.220, .4, .3], ['La torre di Pisa', 32, 1.220, .3, .5]];
  class Torre {
    constructor({ seme = 1, fretta = 0, varia = 0, vento = 0, meta = 0 } = {}) { Object.assign(this, { r: semi(seme), p: [], t: 0, fretta, varia, vento, meta, bacio: 0, serie: 0, crollo: -1, n: 0 }); this.prossimo(); }
    prossimo() { const r = this.r, k = this.meta ? 0 : Math.min(1, this.p.length / 40), va = Math.max(this.varia, k * .3); this.w = +(1 + (r() - .5) * 2 * va * .8).toFixed(3); this.v = this.meta ? this.fretta : .85 + Math.min(.75, this.p.length * .019); this.am = 1.150 + r() * .25; this.f0 = (r() < .5 ? 0 : Math.PI) + Math.PI / 2; this.t0 = this.t; this.tipo = Math.floor(r() * 4); }
    get cima() { const c = this.p[this.p.length - 1]; return c ? c.x : 0; }
    // dove si trova ora il cartone appeso, rispetto alla base; il vento aggiunge un ondeggio
    mano(t = this.t) { const q = t - this.t0; return Math.sin(this.f0 + q * this.v * 2.300) * this.am + Math.sin(t * 1.900) * this.vento * .3; }
    passo(dt) { this.t += dt; }
    posa() { const x0 = this.mano(), sotto = this.p[this.p.length - 1], sw = sotto ? sotto.w : 1.300, sx = sotto ? sotto.x : 0; let x = x0, d = x - sx; const e = { x: x0, w: this.w, tipo: this.tipo, d };
      if (Math.abs(d) >= (sw + this.w) / 2 - .02 || Math.abs(d) > sw / 2) { this.serie = 0; e.esito = 'giu'; e.lato = Math.sign(d); this.prossimo(); return e; }
      if (Math.abs(d) < .065 && sotto) { x = sx; e.esito = 'bacio'; this.bacio++; this.serie++; } else { e.esito = 'ok'; this.serie = 0; }
      this.p.push({ x, w: this.w, tipo: this.tipo }); this.n++; if (this.serie && this.serie % 3 === 0) { e.assesta = true; const b = this.p[0].x; this.p.forEach(c => c.x = b + (c.x - b) * .6); } const k = this.cede(); if (k >= 0) { this.crollo = k; e.esito = 'crollo'; e.k = k; } else this.prossimo(); return e; }
    // primo piano che non regge, -1 se la torre sta in piedi
    cede() { let m = 0, s = 0; for (let i = this.p.length - 1; i > 0; i--) { const c = this.p[i], b = this.p[i - 1]; m += c.w; s += c.w * c.x; const g = s / m, a = Math.max(c.x - c.w / 2, b.x - b.w / 2), z = Math.min(c.x + c.w / 2, b.x + b.w / 2); if (g < a || g > z) return i; } return -1; }
    // quanto pende: da -1 a 1, ai bordi crolla
    pende() { let m = 0, s = 0, w = 0; for (let i = this.p.length - 1; i > 0; i--) { const c = this.p[i], b = this.p[i - 1]; m += c.w; s += c.w * c.x; const g = s / m, a = Math.max(c.x - c.w / 2, b.x - b.w / 2), z = Math.min(c.x + c.w / 2, b.x + b.w / 2), q = (g - (a + z) / 2) / ((z - a) / 2); if (Math.abs(q) > Math.abs(w)) w = q; } return w; }
  }
  return { Torre, CONS, ALT, semi };
})();
if (typeof module !== 'undefined') module.exports = PILA;
