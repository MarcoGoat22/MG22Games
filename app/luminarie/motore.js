// Luminarie: campo 100 x 150, y verso il basso. La stessa serata (numero) dà sempre le stesse lampadine.
const LUM = (() => {
  const W = 100, H = 150, RB = 1.900, RL = 2.200, G = 78, V0 = 78, DT = 1 / 240, BY = 145, CE = 11;
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const arco = (x, y, r, a, b, sy = 1) => { const n = Math.max(3, Math.ceil(Math.abs(b - a) * r / 1.500)), o = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; o.push([x + Math.cos(t) * r, y + Math.sin(t) * r * sy]); } return o; }, PI = Math.PI, linea = (...p) => p;
  // le figure: ognuna restituisce i fili su cui si montano le lampadine
  const FIG = {
    archi: r => { const o = [], n = 3 + Math.floor(r() * 2); for (let i = 0; i < n; i++) { const y = 62 + i * 21, k = 2 + (i + (r() < .5 ? 1 : 0)) % 3, l = 88 / k; for (let j = 0; j < k; j++) { o.push(arco(6 + l * (j + .5), y, l / 2 - 2.500, PI, 2 * PI, k === 2 ? .8 : 1)); if (k < 4) o.push(arco(6 + l * (j + .5), y, l / 4.200, PI, 2 * PI)); } } return o; },
    rosone: r => { const o = [], n = 6 + Math.floor(r() * 3) * 2; for (const q of [8, 19, 31, 42]) o.push(arco(50, 78, q, 0, 2 * PI)); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; o.push(linea([50 + Math.cos(a) * 22, 78 + Math.sin(a) * 22], [50 + Math.cos(a) * 29, 78 + Math.sin(a) * 29])); } return o; },
    cuore: r => { const f = k => { const o = []; for (let i = 0; i <= 90; i++) { const t = i / 90 * 2 * PI; o.push([50 + 16 * Math.sin(t) ** 3 * k, 72 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k]); } return o; }; return [f(2.600), f(1.750), f(.9), arco(12, 118, 9, PI, 2 * PI), arco(88, 118, 9, PI, 2 * PI), arco(50, 128, 13, PI, 2 * PI, .6)]; },
    onde: r => { const o = [], n = 6 + Math.floor(r() * 2), a = 3 + r() * 5, k = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) { const p = []; for (let x = 6; x <= 94; x += 1.500) p.push([x, 40 + i * 88 / n + Math.sin((x - 50) / 88 * PI * 2 * k + PI / 2 + (i % 2) * PI) * a]); o.push(p); } return o; },
    ventagli: r => { const o = []; for (const [x, y] of [[26, 66], [74, 66], [50, 98], [14, 124], [86, 124]]) for (const q of [7, 14, 21]) o.push(arco(x, y, q, PI * 1.050, PI * 1.950)); return o; },
    stella: r => { const o = [], n = r() < .5 ? 5 : 6; for (const q of [40, 27, 14]) { const p = []; for (let i = 0; i <= n * 2; i++) { const a = -PI / 2 + i * PI / n, z = i % 2 ? q * .52 : q; p.push([50 + Math.cos(a) * z, 80 + Math.sin(a) * z]); } o.push(p); } o.push(arco(10, 50, 8, 0, 2 * PI), arco(90, 50, 8, 0, 2 * PI)); return o; },
    colonne: r => { const o = []; for (let i = 0; i < 5; i++) { const x = 14 + i * 18, y = 46 + Math.abs(i - 2) * 9; o.push(linea([x - 4, y + 8], [x - 4, 120]), linea([x + 4, y + 8], [x + 4, 120]), arco(x, y + 8, 6, PI, 2 * PI)); } o.push(arco(50, 134, 34, PI * 1.120, PI * 1.880, .3)); return o; },
    fontana: r => { const o = []; for (const k of [1, .72, .44]) for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 40; i++) { const t = i / 40; p.push([50 + s * (3 + 42 * k * t), 104 - 150 * k * t + 128 * k * t * t + (1 - k) * 8]); } o.push(p); } o.push(arco(50, 112, 22, 0, PI, .45), linea([28, 112], [72, 112]), arco(50, 128, 40, PI * 1.050, PI * 1.950, .12)); return o; },
    farfalla: r => { const o = []; for (const s of [-1, 1]) { for (const q of [19, 11]) o.push(arco(50 + s * 23, 60, q, 0, 2 * PI, 1.050)); for (const q of [14, 6.500]) o.push(arco(50 + s * 20, 99, q, 0, 2 * PI, 1.100)); } o.push(linea([50, 44], [50, 116]), arco(16, 128, 10, PI, 2 * PI), arco(84, 128, 10, PI, 2 * PI)); return o; },
    tende: r => { const o = []; for (let i = 0; i < 5; i++) { const k = i % 2 ? 3 : 2, l = 88 / k; for (let j = 0; j < k; j++) o.push(arco(6 + l * (j + .5), 38 + i * 19, l / 2 - 1, PI, 0, .42)); } for (const x of [28, 50, 72]) o.push(arco(x, 128, 5, 0, 2 * PI)); return o; },
    rombi: r => { const o = [], q = 13 + r() * 3; for (let i = 0; i < 4; i++) for (let j = 0; j < 3 + i % 2; j++) { const x = 50 + (j - (2 + i % 2) / 2) * 27, y = 48 + i * 24, z = q * .78; o.push(linea([x, y - z], [x + z, y], [x, y + z], [x - z, y], [x, y - z])); } return o; },
    spirale: r => { const o = []; for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 150; i++) { const t = i / 150, a = t * PI * 4.500; p.push([50 + s * (23 + Math.cos(a) * (3 + 18 * t) * s), 66 + Math.sin(a) * (3 + 18 * t)]); } o.push(p); } o.push(arco(50, 122, 38, PI * 1.080, PI * 1.920, .55), arco(50, 124, 20, PI * 1.080, PI * 1.920, .6)); return o; }
  }, NF = Object.keys(FIG);
  function serata(n, seme) {
    const r = semi(seme * 9973 + 7), f = NF[(n * 5 + Math.floor(n / 12)) % NF.length], fili = FIG[f](r), L = []; const passo = 6.500;
    for (const [k, p] of fili.entries()) { let resto = 0; for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i], l = Math.hypot(c - a, d - b); let s = i === 1 ? 0 : resto; for (; s <= l + 1e-6; s += passo) { const x = a + (c - a) * s / (l || 1), y = b + (d - b) * s / (l || 1); if (x > 5 && x < 95 && y > 30 && y < 135 && !L.some(q => Math.hypot(q.x - x, q.y - y) < 5.300)) L.push({ x, y, k, t: 'b' }); } resto = s - l; } }
    // ruote che girano, dalla quinta serata: qualche cerchio di lampadine si muove
    let giri = []; if (n > 4 && n % 3 === 2) { const cc = (f === 'rosone' ? [[50, 78, 19], [50, 78, 31]] : f === 'farfalla' ? [[27, 60, 19], [73, 60, 19]] : f === 'stella' ? [[10, 50, 8], [90, 50, 8]] : []); giri = cc.map(([x, y, q], i) => ({ x, y, q, v: (i % 2 ? -1 : 1) * .35 })); for (const l of L) giri.forEach((c, i) => { if (Math.abs(Math.hypot(l.x - c.x, (l.y - c.y)) - c.q) < 1.300) { l.g = i; l.a = Math.atan2(l.y - c.y, l.x - c.x); l.r = Math.hypot(l.x - c.x, l.y - c.y); } }); }
    const ord = L.map((_, i) => i); for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; } const nr = Math.round(Math.min(22, 7 + n * .5) * ({ stella: .62, colonne: .78, farfalla: .72, ventagli: .85, rosone: .9, onde: 1.150, tende: 1.100 }[f] || 1)); ord.slice(0, nr).forEach(i => L[i].t = 'r'); ord.slice(nr, nr + 2).forEach(i => L[i].t = 'v'); L.forEach((l, i) => l.i = i);
    return { L, fili, giri, f, nr, pot: ['due', 'mira', 'botto', 'cesto'][Math.floor(n / 3) % 4] };
  }
  class Festa {
    constructor(k, ev = () => {}) { this.k = k; this.L = k.L.map(l => ({ ...l, on: false, via: false })); this.B = []; this.t = 0; this.ev = ev; this.punti = 0; this.tiro = 0; this.largo = 0; this.mira = 0; this.nt = 0; this.viola(); }
    get rosse() { return this.L.filter(l => l.t === 'r' && !l.on).length; }
    get molt() { const n = this.rosse; return n > 14 ? 1 : n > 9 ? 2 : n > 5 ? 3 : n > 2 ? 5 : 10; }
    viola() { for (const l of this.L) if (l.t === 'p') l.t = 'b'; const c = this.L.filter(l => l.t === 'b' && !l.on && !l.via); if (c.length) c[Math.floor(semi(this.nt * 31 + c.length)() * c.length)].t = 'p'; }
    cesto(t = this.t) { const a = (50 - CE) * .94; return 50 + Math.sin(t * .95) * a; }
    lancia(an) { this.tiro = 0; this.colpi = 0; this.nt++; this.B.push({ x: 50 + Math.cos(an) * 7, y: 12 + Math.sin(an) * 7, vx: Math.cos(an) * V0, vy: Math.sin(an) * V0, f: 0, sx: 0, sy: 0 }); }
    accendi(l, b) { if (l.on || l.via) return; l.on = true; this.colpi++; const p = { b: 10, r: 100, v: 10, p: 500 }[l.t] * this.molt; this.tiro += p; this.ev('luce', l, p); if (l.t === 'v') { const q = this.k.pot; this.ev('potere', l, q); if (q === 'due') this.B.push({ x: l.x, y: l.y - 5, vx: -(b?.vx || 20), vy: -Math.abs(b?.vy || 20) * .8 - 14, f: 0, sx: 0, sy: 0 }); if (q === 'mira') this.mira += 3; if (q === 'cesto') this.largo += 3; if (q === 'botto') for (const z of this.L) if (z !== l && Math.hypot(z.x - l.x, z.y - l.y) < 15) this.accendi(z, null); } }
    passo() {
      this.t += DT; for (const l of this.L) if (l.g !== undefined) { const c = this.k.giri[l.g]; l.a += c.v * DT; l.x = c.x + Math.cos(l.a) * l.r; l.y = c.y + Math.sin(l.a) * l.r; }
      for (const b of this.B) { b.t = (b.t || 0) + DT; b.vy += G * DT; b.x += b.vx * DT; b.y += b.vy * DT; if (b.x < RB) { b.x = RB; b.vx = Math.abs(b.vx) * .82; } if (b.x > W - RB) { b.x = W - RB; b.vx = -Math.abs(b.vx) * .82; } if (b.y < RB) { b.y = RB; b.vy = Math.abs(b.vy) * .8; }
        for (const l of this.L) { if (l.via) continue; const dx = b.x - l.x, dy = b.y - l.y, R = RB + RL; if (dx > R || dx < -R || dy > R || dy < -R) continue; const d = Math.hypot(dx, dy); if (d >= R || !d) continue; const nx = dx / d, ny = dy / d, v = b.vx * nx + b.vy * ny; b.x = l.x + nx * R; b.y = l.y + ny * R; if (v < 0) { const e = v < -12 ? 1.780 : 1.350; b.vx -= e * v * nx; b.vy -= e * v * ny; if (Math.abs(b.vx) < 1.200 && ny < -.97) b.vx += (l.i % 2 ? 1 : -1) * 3; if (l.on) { this.ev('tic', l); if (b.t > 5) { l.via = true; this.ev('via', l); } } } this.accendi(l, b); }
        // se resta incastrata, le lampadine già accese lì vicino cadono
        if (Math.hypot(b.x - b.sx, b.y - b.sy) < 3.500) { b.f += DT; if (b.f > .8) { b.f = 0; for (const l of this.L) if (l.on && !l.via && Math.hypot(l.x - b.x, l.y - b.y) < 9) { l.via = true; this.ev('via', l); } b.vy -= 8; } } else { b.f = 0; b.sx = b.x; b.sy = b.y; }
        if (!b.preso && b.y > BY && b.y < BY + 3 && b.vy > 0 && Math.abs(b.x - this.cesto()) < CE * (this.largo > 0 ? 1.700 : 1)) { b.preso = true; b.y = 999; this.ev('cesto', b); } }
      const n = this.B.length; this.B = this.B.filter(b => b.y < H + 6); if (n && !this.B.length) this.chiudi();
    }
    chiudi() { const tol = this.L.filter(l => l.on && !l.via); const k = this.tiro * Math.max(1, Math.floor(this.colpi / 5)); this.punti += k; if (this.mira) this.mira--; if (this.largo) this.largo--; this.viola(); this.ev('fine', tol, k); }
    pulisci() { for (const l of this.L) if (l.on) l.via = true; }
    copia() { const c = new Festa({ ...this.k, L: [] }); c.L = this.L.map(l => ({ ...l })); c.t = this.t; c.nt = this.nt; c.punti = this.punti; c.largo = this.largo; return c; }
  }
  // la strada della pallina fino a quando tocca qualcosa (o oltre, con la mira lunga)
  function guida(f, an, urti) { const c = f.copia(); c.lancia(an); const b = c.B[0], o = []; let u = 0, w = c.colpi; for (let i = 0; i < 900 && c.B.length; i++) { c.passo(); if (i % 7 === 0) o.push([b.x, b.y]); if (c.colpi > w) { w = c.colpi; if (++u >= urti) { o.push([b.x, b.y]); break; } } if (b.y > H) break; } return o; }
  return { Festa, serata, guida, W, H, RB, RL, BY, CE, DT, semi, NF };
})();
if (typeof module !== 'undefined') module.exports = LUM;
