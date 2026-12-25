// Fisica dei castelli (motore planck.js, licenza MIT). Unità: 1 = circa un gatto. Terra a y = 0.
const FIS = (() => {
  const P = typeof planck !== 'undefined' ? planck : require('./planck.min.js'), V = (x, y) => P.Vec2(x, y);
  const G = 10, L = { x: 1.850, y: 2.100 }, VMAX = 18.500, DT = 1 / 60, LARGO = 14.600;
  const MAT = { l: { d: .55, f: .6, hp: 7 }, p: { d: 1.250, f: .7, hp: 19 }, v: { d: .7, f: .35, hp: 2.200 }, b: { d: .7, f: .5, hp: 3 } };
  const GAT = { r: { r: .5, d: 1.700 }, n: { r: .46, d: 1.700 }, g: { r: .44, d: 1.800 }, c: { r: .72, d: 2.300 }, e: { r: .52, d: 1.600 } };
  const LUM = [{ r: .5, hp: 2.200 }, { r: .52, hp: 7.500 }, { r: .72, hp: 14 }];
  class Campo {
    // k = { b: [[materiale, forma, x, y, w, h, angolo]], l: [[x, y, tipo]], r: [[x, y, w, h]] }
    constructor(k, ev = () => {}) {
      this.ev = ev; this.w = new P.World({ gravity: V(0, -G), allowSleep: true }); this.t = 0; this.cose = new Set(); this.gatti = []; this.dopo = []; this.muto = true; this.punti = 0;
      const s = this.w.createBody(); s.createFixture(new P.Box(60, 2, V(0, -2)), { friction: .8, restitution: .1 }); s.setUserData({ t: 't' });
      for (const [x, y, w, h] of k.r || []) { const b = this.w.createBody({ position: V(x, y) }); b.createFixture(new P.Box(w / 2, h / 2), { friction: .8, restitution: .1 }); b.setUserData({ t: 't' }); }
      for (const [m, f, x, y, w, h, a = 0] of k.b) {
        const M = MAT[m], b = this.w.createBody({ type: 'dynamic', position: V(x, y), angle: a });
        const sh = f === 't' ? new P.Polygon([V(-w / 2, -h / 2), V(w / 2, -h / 2), V(0, h / 2)]) : f === 'o' ? new P.Circle(w / 2) : new P.Box(w / 2, h / 2);
        b.createFixture(sh, { density: M.d, friction: M.f, restitution: .06 }); const hp = M.hp * Math.min(1.600, .55 + Math.sqrt(w * h) * .5); this.cosa(b, { t: 'b', m, f, w, h, hp, hp0: hp });
      }
      for (const [x, y, q = 0] of k.l) { const U = LUM[q], r = U.r, b = this.w.createBody({ type: 'dynamic', position: V(x, y), angularDamping: 2.500 }); b.createFixture(new P.Polygon([V(-r * .8, -r), V(r * .8, -r), V(r, -r * .5), V(r * .8, r * .55), V(r * .3, r), V(-r * .4, r), V(-r, r * .3), V(-r, -r * .6)]), { density: .9, friction: .7, restitution: .1 }); this.cosa(b, { t: 'l', q, r, hp: U.hp, hp0: U.hp }); }
      this.w.on('post-solve', (c, imp) => { if (this.muto) return; let I = 0; for (const n of imp.normalImpulses || []) I = Math.max(I, n || 0); if (I < 1) return; this.urto(c.getFixtureA().getBody(), I, c.getFixtureB().getBody()); this.urto(c.getFixtureB().getBody(), I, c.getFixtureA().getBody()); });
      for (let i = 0; i < 80; i++) this.w.step(DT, 8, 3); this.muto = false; for (const b of this.cose) { b.setLinearVelocity(V(0, 0)); b.setAngularVelocity(0); b.setAwake(false); }
    }
    cosa(b, u) { u.id = this.id = (this.id || 0) + 1; b.setUserData(u); this.cose.add(b); }
    urto(b, I, o) {
      const u = b.getUserData(); if (!u || u.via) return; const z = o.getUserData() || {};
      if (u.t === 'g') { if (!u.colpito) { u.colpito = true; u.tc = this.t; this.ev('tocca', b, I); } return; }
      if (u.t === 't') return; const d = (I - 1.100) * (z.t === 'g' ? u.t === 'l' ? 2 : 1.450 : 1); if (d <= 0) return; if (d > .8 && u.t === 'b') this.ev('botta', b, d); u.hp -= d; if (u.hp <= 0) this.rompi(b); else if (u.t === 'l' && d > .5) this.ev('ahi', b, d);
    }
    rompi(b) { const u = b.getUserData(); if (u.via) return; u.via = true; this.dopo.push(b); this.punti += u.t === 'l' ? [500, 800, 1500][u.q] : u.m === 'v' ? 40 : u.m === 'l' ? 60 : 100; this.ev(u.t === 'l' ? 'lumaca' : 'rotto', b); }
    scoppio(x, y, R, F, chi) { this.ev('scoppio', { x, y, R }); for (const b of [...this.cose, ...this.gatti]) { if (b === chi) continue; const u = b.getUserData(), p = b.getPosition(), dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || .1; if (d > R || u.via) continue; const k = 1 - d / R, f = F * k * Math.min(2.500, Math.sqrt(b.getMass()) + .3); b.applyLinearImpulse(V(dx / d * f, dy / d * f + f * .25), p, true); if (u.t !== 'g') { u.hp -= F * 1.300 * k + 1; if (u.hp <= 0) this.rompi(b); } } }
    // vx, vy da velocità(tiro)
    lancia(q, vx, vy) { const b = this.gatto(q, L.x, L.y, vx, vy); this.att = { q, usato: false, corpi: [b], t0: this.t, ferma: 0 }; return b; }
    gatto(q, x, y, vx, vy) { const U = GAT[q], b = this.w.createBody({ type: 'dynamic', position: V(x, y), bullet: true, linearVelocity: V(vx, vy), angularDamping: 1.500 }); b.createFixture(new P.Circle(U.r), { density: U.d, friction: .6, restitution: .22 }); b.setUserData({ t: 'g', q, r: U.r, id: this.id = (this.id || 0) + 1, t0: this.t }); this.gatti.push(b); return b; }
    puo() { const a = this.att; return a && !a.usato && a.corpi.some(b => !b.getUserData().via && (a.q === 'e' || !b.getUserData().colpito)); }
    usa() { if (!this.puo()) return false; const a = this.att, b = a.corpi[0], p = b.getPosition(), v = b.getLinearVelocity(); a.usato = true; this.ev('mossa', b, a.q);
      if (a.q === 'r') b.setLinearVelocity(V(v.x * 1.050, 8.500));
      else if (a.q === 'n') { const s = Math.hypot(v.x, v.y) || 1; b.setLinearVelocity(V(v.x / s * 27, v.y / s * 27)); }
      else if (a.q === 'g') { for (const g of [-.2, .2]) { const c = Math.cos(g), s = Math.sin(g); a.corpi.push(this.gatto('g', p.x - s * .95, p.y + Math.sign(g) * .95, v.x * c - v.y * s, v.x * s + v.y * c)); } }
      else if (a.q === 'c') b.setLinearVelocity(V(v.x * .12, -24));
      else this.scoppia(b);
      return true; }
    scoppia(b) { const p = b.getPosition(); this.att.usato = true; this.scoppio(p.x, p.y, 3.300, 9, b); b.getUserData().via = true; this.dopo.push(b); }
    passo() {
      this.w.step(DT, 8, 3); this.t += DT; const a = this.att;
      if (a && a.q === 'e' && !a.usato) { const u = a.corpi[0].getUserData(); if (u.colpito && this.t - u.tc > .7) this.scoppia(a.corpi[0]); }
      for (const b of this.cose) { const p = b.getPosition(); if (p.x < -3 || p.x > 27) this.rompi(b); }
      for (const b of this.gatti) { const u = b.getUserData(), p = b.getPosition(); if (u.via) continue; const v = b.getLinearVelocity(); if (v.lengthSquared() < .16) u.fermo = (u.fermo || 0) + DT; else u.fermo = 0; if (p.x < -6 || p.x > 30 || u.fermo > .6 || (u.colpito && this.t - u.tc > 5)) { u.via = true; this.dopo.push(b); this.ev('puf', b); } }
      const q = this.dopo; this.dopo = []; for (const b of q) { const u = b.getUserData(), p = b.getPosition(); if (u.m === 'b') this.scoppio(p.x, p.y, 3, 8, b); this.cose.delete(b); const i = this.gatti.indexOf(b); if (i >= 0) this.gatti.splice(i, 1); this.w.destroyBody(b); }
    }
    get lumache() { let n = 0; for (const b of this.cose) if (b.getUserData().t === 'l') n++; return n; }
    // tutto fermo (o quasi)
    quieto() { if (this.gatti.length) return false; for (const b of this.cose) if (b.isAwake() && (b.getLinearVelocity().lengthSquared() > .02 || Math.abs(b.getAngularVelocity()) > .15)) return false; return true; }
    stato() { return { b: [...this.cose].map(b => b.getUserData()).filter(u => u.t === 'b').length, l: this.lumache }; }
    // copia per provare un tiro senza farlo
    foto() { const o = []; for (const b of this.cose) { const p = b.getPosition(); o.push([b.getUserData(), p.x, p.y, b.getAngle()]); } return o; }
  }
  // punto della traiettoria dopo t secondi
  const arco = (vx, vy, t) => ({ x: L.x + vx * t, y: L.y + vy * t - G * t * t / 2 });
  return { Campo, L, VMAX, DT, GAT, LUM, MAT, LARGO, arco, V, P };
})();
if (typeof module !== 'undefined') module.exports = FIS;
