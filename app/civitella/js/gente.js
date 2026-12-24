"use strict";
/* Chi si muove: abitanti, animali, carri, automobili, barche. Le strade le trovano da soli. */
const VITA = { bloc: new Uint8Array(GN * GN), costo: new Uint8Array(GN * GN), ag: new Map(), lista: [], best: [], mezzi: [], barche: [], cantieri: [], campi: [], pecore: [], amici: [], rive: [], gf: 1, ver: '' };
/* ---------- trovare la strada ---------- */
const _gs = new Float32Array(GN * GN), _da = new Int32Array(GN * GN), _vis = new Uint32Array(GN * GN); let _giro = 0;
const libera = (x, y) => dentroG(x, y) && !VITA.bloc[idx(x, y)];
const strada = (x0, y0, x1, y1, solo) => {
  x0 = round(x0); y0 = round(y0); x1 = round(x1); y1 = round(y1); if (!dentroG(x0, y0) || !dentroG(x1, y1)) return null; const A = idx(x0, y0), Z = idx(x1, y1); if (A === Z) return [];
  _giro++; const H = [[0, A]]; _gs[A] = 0; _da[A] = -1; _vis[A] = _giro; let n = 0;
  const su = v => { H.push(v); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break;[H[p], H[i]] = [H[i], H[p]]; i = p; } };
  const giu = () => { const t = H[0], u = H.pop(); if (H.length) { H[0] = u; let i = 0; for (; ;) { let m = i, a = i * 2 + 1, b = a + 1; if (a < H.length && H[a][0] < H[m][0]) m = a; if (b < H.length && H[b][0] < H[m][0]) m = b; if (m === i) break;[H[m], H[i]] = [H[i], H[m]]; i = m; } } return t; };
  while (H.length && n++ < 5200) {
    const [, c] = giu(); if (c === Z) { const p = []; let q = c; while (q !== A) { p.push([q % GN - G0, floor(q / GN) - G0]); q = _da[q]; } return p.reverse(); }
    const cx = c % GN - G0, cy = floor(c / GN) - G0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      const X = cx + a, Y = cy + b; if (!dentroG(X, Y)) continue; const j = idx(X, Y); if (VITA.bloc[j] && j !== Z) continue; if (solo && VITA.costo[j] !== 1) continue; if (a && b && (solo || VITA.bloc[idx(cx + a, cy)] || VITA.bloc[idx(cx, cy + b)])) continue;
      const g = _gs[c] + (a && b ? 1.41 : 1) * (VITA.costo[j] === 1 ? 1 : 2.1); if (_vis[j] === _giro && _gs[j] <= g) continue; _vis[j] = _giro; _gs[j] = g; _da[j] = c; su([g + hypot(X - x1, Y - y1), j]);
    }
  }
  return null;
};
/* aggiorna muri, cantieri e campi quando la citta' cambia */
const aggiornaMappa = (gf, lotti, strade) => {
  const V = VITA; V.gf = gf; V.guaio = guaioOra(gf); V.bloc.fill(0); V.costo.fill(2); V.cantieri = []; V.campi = []; V.recinti = [];
  for (let i = 0; i < V.bloc.length; i++) { if (BAGNATO[i] || FUORI[i]) V.bloc[i] = 1; }
  for (const i of strade) { V.costo[i] = 1; V.bloc[i] = 0; } for (let y = PIAZZA.y0; y <= PIAZZA.y1; y++) for (let x = PIAZZA.x0; x <= PIAZZA.x1; x++) V.costo[idx(x, y)] = 1;
  for (const { l, s } of lotti) { const T = TIPI[s.j.k]; if (s.p < 1) V.cantieri.push({ l, s, x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1 }); if (T?.piatto) { if (s.p >= 1) (s.j.k === 'recinto' ? V.recinti : V.campi).push(l); continue; } for (let y = l.y0; y <= l.y1; y++) for (let x = l.x0; x <= l.x1; x++) V.bloc[idx(x, y)] = 1; }
  for (const k in LUOGHI) { const L = LUOGHI[k], o = inLuogoOra(k, gf); if (!o) continue; const m = k === 'colle' && o.id === 'tumulo' || k === 'menhir' ? -9 : -.1; for (let y = ceil(L.y - L.d / 2 - m * 0); y <= L.y + L.d / 2; y++) for (let x = ceil(L.x - L.w / 2); x <= L.x + L.w / 2; x++) if (m > -1 && dentroG(x, y)) V.bloc[idx(x, y)] = 1; if (gf < o.a) V.cantieri.push({ o, x0: ceil(L.x - L.w / 2), y0: ceil(L.y - L.d / 2), x1: floor(L.x + L.w / 2), y1: floor(L.y + L.d / 2) }); }
  for (const [x, y] of [[1, 1], [2, 1], [1, 2], [2, 2]]) V.bloc[idx(x, y)] = 1;
  if (!V.rive.length) for (let y = -G0; y <= G0; y++) for (let x = -G0; x <= G0; x++) { const i = idx(x, y); if (BAGNATO[i] || FUORI[i]) continue; const [a, b] = iso(x, y), d = riva(a, b); if (d < 24 && d > 9 && b < ALT - 10 && a < LARG - 10) V.rive.push([x, y, hypot(x, y)]); }
  V.boschi = ALBERI.filter(a => a.vis); V.boschiV = V.boschi.filter(a => hypot(a.x, a.y) < 24);
  for (const a of V.lista) if (a.path && a.path.some(([x, y]) => V.bloc[idx(x, y)])) a.path = null;
};
const vicinoLibero = (x, y, r) => { x = round(x); y = round(y); for (let k = 0; k < 40; k++) { const X = x + floor(r() * (3 + k / 4)) - floor((3 + k / 4) / 2), Y = y + floor(r() * (3 + k / 4)) - floor((3 + k / 4) / 2); if (libera(X, Y)) return [X, Y]; } return [3, 4]; };
const bordoDi = (c, r) => { for (let k = 0; k < 20; k++) { const l = floor(r() * 4), p = l === 0 ? [r.tra(c.x0, c.x1), c.y1 + 1] : l === 1 ? [c.x1 + 1, r.tra(c.y0, c.y1)] : l === 2 ? [r.tra(c.x0, c.x1), c.y0 - 1] : [c.x0 - 1, r.tra(c.y0, c.y1)]; if (libera(round(p[0]), round(p[1]))) return p.map(round); } return null; };

/* ---------- abitanti ---------- */
const PELLE = ['#e8b48f', '#d99f78', '#c78a63', '#eec3a2', '#b87a55'], CAPELLI = ['#3a2a22', '#5b3a26', '#1f1a1a', '#8a5a34', '#c79a5a', '#6e3a24'];
const VESTI = [
  ['#6b4a30', '#8a5a38', '#54402f', '#7a4030', '#94703f'], ['#c2a57a', '#a98a5e', '#d6c19a', '#8f6f4c'], ['#a9553f', '#6f7f5c', '#c79c58', '#7c5a46', '#4f6d78'],
  ['#f1e8d6', '#efe2c4', '#c9583f', '#e2c27a', '#7c96a8', '#f6f0e2'], ['#7a4b3a', '#4f6a55', '#a5503c', '#6b5a7c', '#b08a4e', '#47627c'], ['#9c3f3f', '#2f5d6b', '#c08a35', '#5c4a7a', '#3f6b4f', '#d8b98a'],
  ['#4a4e5c', '#6d4a44', '#8a7a62', '#3f5a68', '#7c5a78', '#a8785a'], ['#c65a4a', '#4f7f94', '#e0b25a', '#5f7a5a', '#d9d0c0', '#7a6a8c'], ['#e2574c', '#3f8fb0', '#f0b84a', '#5aa67a', '#efe9df', '#41506b', '#c77aa6'], ['#e9f0ec', '#8fd0c4', '#f2b38a', '#b9a4dc', '#f4e3a4', '#79b0d9']];
const CALZONI = [['#6b4c33'], ['#8f7350'], ['#5a4636', '#6d6050'], ['#c98f6a'], ['#4a3c34', '#5f5446'], ['#3f3a44', '#6b4a3a'], ['#35343c', '#54483f'], ['#4a4a55', '#6b5a4a'], ['#3a4a6b', '#2f3440', '#8a8478'], ['#5f7f88', '#e0e4dc']];
const casoVivo = () => Math.random(); casoVivo.tra = (a, b) => a + Math.random() * (b - a); casoVivo.uno = l => l[floor(Math.random() * l.length)];
class Abitante {
  constructor(p) { this.p = p; this.path = null; this.att = 'casa'; this.dentro = true; this.fino = 0; this.fase = p.h * 9; this.dir = 1; const d = this.porta(); this.x = d[0]; this.y = d[1]; this.ox = (h1(p.id) - .5) * .55; this.oy = (h1(p.id + 9) - .5) * .55; this.v = 0; this.saluta = 0; }
  porta() { const l = LOTTI[FAM[this.p.fam].casa]; return l.porta; }
  /* che cosa fare adesso, secondo ora, eta', mestiere e tempo */
  scegli(primo) {
    const r = casoVivo, V = VITA, h = E.ora, e = epocaDi(V.gf), a = eta(this.p, V.gf), notte = h < 6.3 || h > 22.3, sera = h >= 18.6 && h <= 22.3, brutto = E.meteo !== 'sereno', m = mestiere(this.p, V.gf); this.porta_ = null; this.verso = 0; let c, att = 'sta', dur = r.tra(8, 26);
    const casa = () => { att = 'casa'; dur = notte ? r.tra(60, 200) : r.tra(12, 45); return this.porta(); }, piazza = () => { att = r() < .5 ? 'parla' : 'sta'; return vicinoLibero(r.tra(PIAZZA.x0, PIAZZA.x1), r.tra(PIAZZA.y0, PIAZZA.y1), r); };
    const fuoco = () => { const A = r() * TAU; att = 'siede'; dur = r.tra(25, 90); return [1.5 + cos(A) * 1.9, 1.5 + sin(A) * 1.9]; };
    const cantiere = () => { const k = V.cantieri.length && r.uno(V.cantieri), b = k && bordoDi(k, r); if (!b) return null; att = 'martella'; dur = r.tra(18, 50); return b; };
    const campo = () => { if (!V.campi.length) return bosco(); const l = r.uno(V.campi); att = 'zappa'; dur = r.tra(18, 45); return [r.tra(l.x0, l.x1), r.tra(l.y0, l.y1)]; };
    const bosco = () => { const b = V.boschiV.length ? V.boschiV : V.boschi; if (!b.length) return piazza(); const t = r.uno(b.slice(0, 160)); att = r() < .5 ? 'raccoglie' : 'taglia'; dur = r.tra(14, 34); this.porta_ = r() < .6 ? 'legna' : 'cesto'; return vicinoLibero(t.x + .9, t.y + .9, r); };
    const pesca = () => { const n = V.rive.filter(q => q[2] < 34), q = r.uno(n.length ? n : V.rive); att = 'pesca'; dur = r.tra(30, 90); return [q[0], q[1]]; };
    const visita = () => { const o = r.uno(V.lista); att = 'parla'; return o ? vicinoLibero(...o.porta(), r) : piazza(); };
    const gioca = () => { att = 'gioca'; dur = r.tra(15, 40); return r() < .65 ? piazza() : vicinoLibero(...this.porta(), r); };
    if (notte) { c = r() < (e < 3 ? .34 : .05) && a > 14 ? e < 3 ? fuoco() : piazza() : casa(); }
    else if (a < 4) c = r() < (e < 2 ? .3 : .6) ? casa() : (att = 'sta', vicinoLibero(...this.porta(), r));
    else if (V.guaio?.k === 'febbre' && r() < .85) c = casa();
    else if (V.guaio && V.guaio.lotti.length && a > 15 && r() < .45) { const l = LOTTI[r.uno(V.guaio.lotti)], b = bordoDi(l, r); if (b) { c = b; att = 'raccoglie'; dur = r.tra(8, 20); this.porta_ = 'cesto'; } }
    else if (brutto && r() < (e < 2 ? .14 : .45)) c = casa();
    else if (sera) { const q = r(); c = q < (e < 2 ? .12 : .34) ? casa() : e < 3 && q < .86 ? fuoco() : q < .85 ? piazza() : visita(); }
    else if (a < 13) c = r() < .82 ? gioca() : casa();
    else if (a > 72) { c = r() < .3 ? casa() : e < 3 && r() < .5 ? fuoco() : piazza(); if (att === 'sta') att = 'siede'; }
    else if (r() < .2) c = piazza(); else if (r() < .13) c = casa(); else if (r() < .1) c = visita();
    else if (r() < .72 && (c = BOTTEGHE.posto(this.p))) { att = c[2]; dur = r.tra(30, 80); this.verso = 1; }
    else if ((c = this.posto(m, e, r)) && r() < .62) { att = c[2]; dur = r.tra(22, 60); this.verso = c[3]; }
    else if (V.cantieri.length && (/murat|Costruisce|Lastrica|Progetta/.test(m) || r() < .14)) c = cantiere();
    else if (/Pesca|mare/.test(m)) c = pesca();
    else if (/Semina|Coltiva|vigna|farro|giardini|Macina/.test(m)) c = campo();
    else if (/pecore/.test(m)) { const q = V.recinti.length && r.uno(V.recinti); if (q) { c = bordoDi(q, r); att = 'sta'; } }
    else if (/bacche|caccia|legna|pelli|cesti/.test(m)) c = bosco();
    else if (e < 3 && r() < .5) c = r() < .5 ? fuoco() : bosco();
    c = c || (r() < .55 ? piazza() : visita()); this.meta = c; this.att = att; this.dur = dur; this.fino = 0;
    if (primo) { this.x = c[0]; this.y = c[1]; this.path = null; this.arrivato(); this.fino = r() * dur; } else { this.dentro = false; this.path = strada(this.x, this.y, c[0], c[1]); if (this.path) { this.path.push(c); } else { this.fino = r.tra(2, 6); this.att = 'sta'; this.meta = null; } }
  }
  /* ogni mestiere ha il suo angolo in piazza: la roccia per chi dipinge, il telaio per chi tesse, il banco per chi vende */
  posto(m, e, r) {
    const P = [[/selce/, 0, 'scheggia'], [/ocra/, 'roccia', 'dipinge'], [/pelli/, 'pelli', 'dipinge'], [/fuoco/, 0, 'cuoce'], [/vasi|cesti|mosaici/, 'vasi', 'scheggia'], [/Tesse|Cuce/, 'telaio', 'dipinge'], [/Vende|Scambia/, 'banco', 'parla'], [/pane/, 'forno', 'cuoce'], [/giornali/, 'edicola', 'indica'], [/gelati/, 'gelati', 'parla'], [/Dipinge|Scolpisce|Cura i giardini/, 'vasofiori', 'dipinge'], [/Suona|musica/, 1, 'suona'], [/Recita|Insegna|legge|Racconta/, 1, 'racconta']].find(p => p[0].test(m)); if (!P) return null;
    if (P[1] === 0) { if (e > 2) return null; const A = r() * TAU; return [1.5 + cos(A) * 2, 1.5 + sin(A) * 2, P[2]]; } if (P[1] === 1) { const c = vicinoLibero(r.tra(-2, 5), r.tra(3, 5), r); return [c[0], c[1], P[2]]; }
    const g = VITA.gf, l = SCENA.ARREDI.filter(a => a.k === P[1] && g >= a.g && g < (a.via || 1e9)); if (!l.length) return null; const a = r.uno(l), d = casoVivo() < .5 ? -1 : 1; return [a.x + .75 * (d > 0 ? 0 : 1), a.y + .75 * (d > 0 ? 1 : 0), P[2]];
  }
  arrivato() { this.fino = this.dur; this.path = null; this.v = 0; this.dentro = this.att === 'casa'; if (this.verso) this.dir = this.verso; else if (this.att === 'parla' || this.att === 'martella' || this.att === 'siede') this.dir = this.att === 'siede' ? ((this.x - this.y) < 0 ? 1 : -1) : casoVivo() < .5 ? 1 : -1; }
  passo(dt) {
    const pic = eta(this.p, VITA.gf) < 2 && this.p.ma !== null ? VITA.ag.get(this.p.ma) : null; this.braccio = !!pic; if (pic) { this.x = pic.x; this.y = pic.y; this.ox = pic.ox + .02; this.oy = pic.oy + .02; this.dentro = pic.dentro || pic.ruolo?.att === 'danza'; this.dir = pic.dir; this.v = pic.v; this.fase = pic.fase; this.path = null; this.fino = 1; this.ruolo = null; if (this.saluta > 0) this.saluta -= dt; return; }
    if (this.saluta > 0) { this.saluta -= dt; this.v = 0; return; }
    if (this.ruolo) { const R = this.ruolo, q = R.pos(), dx = q[0] - this.x, dy = q[1] - this.y, d = hypot(dx, dy), s = (R.corre ? 2.3 : 1.5) * dt; this.dentro = false; if (d > s + .05) { this.x += dx / d * s; this.y += dy / d * s; this.v = 1; this.fase += s * 7; if (abs(dx - dy) > .1) this.dir = dx - dy > 0 ? 1 : -1; this.su = dx + dy < -.3 && d > .6; } else { this.x = q[0]; this.y = q[1]; this.v = 0; this.su = false; this.fase += dt; this.att = R.att; this.dir = R.verso || (sin(this.fase * 1.3 + this.p.h * 9) > 0 ? 1 : -1); } return; }
    if (this.path) {
      const q = this.path[0]; if (!q) { this.arrivato(); return; } const a = eta(this.p, VITA.gf), vel = (a < 5 ? .55 : a < 14 ? 1.25 : a > 70 ? .55 : .9) * (.88 + this.p.h * .25), dx = q[0] - this.x, dy = q[1] - this.y, d = hypot(dx, dy), s = vel * dt; this.v = vel;
      if (d <= s) { this.x = q[0]; this.y = q[1]; this.path.shift(); if (!this.path.length) this.arrivato(); } else { this.x += dx / d * s; this.y += dy / d * s; const vx = dx - dy; if (abs(vx) > .15) this.dir = vx > 0 ? 1 : -1; this.su = dx + dy < -.2; } this.fase += s * 7;
    } else { this.v = 0; this.fase += dt; this.fino -= dt; if (this.att === 'gioca' && !this.dentro) { const c = this.meta || [this.x, this.y], A = this.fase * 1.6 + this.p.h * TAU; const nx = c[0] + cos(A) * .9, ny = c[1] + sin(A * 1.3) * .9; if (libera(round(nx), round(ny))) { this.dir = (nx - ny) - (this.x - this.y) > 0 ? 1 : -1; const k = min(1, dt * 2.4); this.x += (nx - this.x) * k; this.y += (ny - this.y) * k; this.v = 1; this.fase += dt * 3; } } if (this.fino <= 0 && VITA.conti-- > 0) this.scegli(); }
  }
}
/* disegno di una persona: piedi in (x,y), circa 10 di altezza */
const persona = (g, x, y, a, gf, t) => {
  const p = a.p, an = eta(p, gf), e = epocaDi(gf), k = (an < 1 ? .36 : an < 17 ? mix(.46, .97, (an - 1) / 16) : an > 74 ? .92 : 1) * (p.f ? .95 : 1.02) * ([1.42, 1.3, 1.2, 1.14][e] || 1.1), ve = VESTI[e], ab = a.veste || ve[p.m % ve.length], ca = CALZONI[e][p.m % CALZONI[e].length], pe = PELLE[p.id * 7 % 5], cp = an > 62 ? '#d9d6d0' : CAPELLI[p.m % 6], cam = a.v > 0, s = cam ? sin(a.fase) : 0, sied = (a.att === 'siede' || a.att === 'scheggia' || a.att === 'cuoce') && !cam, sal = a.saluta > 0;
  if (a.braccio) { /* i neonati stanno in braccio alla mamma */ const s = a.dir, Y = y - 5.6 - (cam ? abs(sin(a.fase)) * .5 : 0); g.fillStyle = css(e < 2 ? '#d8c09a' : '#f3ece0'); ell(g, x + 1.6 * s, Y, 2.1, 1.35, -.35 * s); g.fillStyle = css(pe); ell(g, x + 2.9 * s, Y - 1, 1.05); if (sal) { g.fillStyle = 'rgba(224,90,96,.9)'; ell(g, x + 2, y - 15, 1.8); } return; }
  g.save(); g.translate(x, y); g.fillStyle = 'rgba(40,34,50,.2)'; ell(g, .8, 0, 3 * k, 1.3 * k); if (!cam && a.att === 'danza') g.translate(0, -abs(sin(t * 5 + p.h * 9)) * 1.8 * k); g.scale(k * a.dir, k); if (an > 74) g.transform(1, 0, -.1, 1, 0, 0);
  const b = cam ? abs(s) * -.5 : 0; g.lineCap = 'round'; g.lineWidth = 1.15; const lungo = p.f && e >= 1 && e <= 6 || !p.f && e === 3 && p.m % 3 === 0;
  if (sied) { g.fillStyle = css(ca); g.fillRect(-1.6, -2.2, 4, 1.8); g.translate(0, 1.6); } else { g.strokeStyle = css(e < 2 || e === 3 ? pe : ca); g.beginPath(); g.moveTo(-.5, -3.6); g.lineTo(-.5 + s * 1.5, -.2); g.moveTo(.5, -3.6); g.lineTo(.5 - s * 1.5, -.2); g.stroke(); }
  g.fillStyle = css(ab); g.beginPath(); if (lungo) { g.moveTo(-1.4, -7.2 + b); g.lineTo(1.4, -7.2 + b); g.lineTo(2.4, -.9); g.lineTo(-2.4, -.9); } else { g.moveTo(-1.6, -7.2 + b); g.lineTo(1.6, -7.2 + b); g.lineTo(e < 5 ? 2.1 : 1.7, e < 5 ? -2.6 : -3.3); g.lineTo(e < 5 ? -2.1 : -1.7, e < 5 ? -2.6 : -3.3); } g.closePath(); g.fill();
  if (e === 0) { g.strokeStyle = css('#54402c'); g.lineWidth = .6; g.beginPath(); g.moveTo(-1.6, -7 + b); g.lineTo(1.9, -3.4); g.stroke(); } if (e >= 2 && e <= 5 && !lungo) { g.fillStyle = css(scala(ab, .6)); g.fillRect(-1.9, -4.9 + b, 3.8, .7); }
  /* braccia e attrezzi */
  g.strokeStyle = css(e < 1 || e === 3 ? pe : scala(ab, .82)); g.lineWidth = 1; g.beginPath(); const F = t * 5 + p.h * 9; let mx = 1.7 + s * -1.2, my = -4.1 + b;
  if (sal) { mx = 2.6 + sin(t * 11) * .8; my = -10; } else if (!cam && (a.att === 'martella' || a.att === 'taglia')) { const q = max(0, sin(F * 1.2)); mx = 3.1; my = -4 - q * 4.5; } else if (!cam && a.att === 'zappa') { const q = .5 + .5 * sin(F * .8); mx = 2.8; my = -3.4 - q * 3; } else if (!cam && a.att === 'raccoglie') { mx = 2.4; my = -2.6 + sin(F) * .8; } else if (!cam && a.att === 'pesca') { mx = 2.8; my = -5; } else if (!cam && a.att === 'parla') { mx = 2.4; my = -5 + sin(F * .7) * 1.1; }
  else if (!cam) switch (a.att) { case 'danza': mx = 2.2 + sin(F) * .6; my = -9.6 + cos(F) * .8; break; case 'scheggia': mx = 2.6; my = -4.6 - max(0, sin(F * 1.5)) * 2.6; break; case 'dipinge': mx = 3; my = -7 + sin(F * .5) * 1.8; break; case 'racconta': mx = 3.1; my = -7 + sin(F * .45) * 2.4; break; case 'suona': mx = 2.2; my = -7.4; break; case 'cuoce': mx = 2.8; my = -4.4; break; case 'indica': mx = 3.2; my = -9.6; break; case 'lotta': mx = 3; my = -7 + sin(F * 1.4) * 2; break; case 'lancia': mx = 2.6; my = -9.500 + max(0, sin(F * .7)) * 4; }
  if (!cam && a.att === 'danza') { g.moveTo(-1.1, -6.4); g.lineTo(-2.2 + sin(F) * .6, -9.4 - cos(F) * .8); }
  g.moveTo(1.1, -6.4 + b); g.lineTo(mx, my); g.stroke();
  g.strokeStyle = '#6b4c33'; g.lineWidth = .8; if (!cam && !sal) { if (a.att === 'martella' || a.att === 'taglia') { g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + 1.8, my - 1.8); g.stroke(); g.fillStyle = e < 2 ? '#8b8a86' : '#4d5256'; g.fillRect(mx + 1, my - 3, 2, 1.5); } else if (a.att === 'zappa') { g.beginPath(); g.moveTo(mx - 1.5, my - 1.5); g.lineTo(mx + 2.4, my + 2.6); g.stroke(); } else if (a.att === 'pesca') { g.lineWidth = .5; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + 6, my - 5); g.lineTo(mx + 7, my + 6); g.stroke(); } }
  if (cam && a.porta_ && a.dentro === false) { if (a.porta_ === 'legna') { g.fillStyle = '#7a5538'; g.fillRect(-3.4, -8 + b, 6, 1.5); g.fillStyle = '#93693f'; g.fillRect(-3, -9.2 + b, 5.4, 1.2); } else { g.fillStyle = '#b78a50'; ell(g, 2.6, -3.6 + b, 1.6, 1.2); } }
  if (!cam && a.att === 'cuoce' && !a.prop) { g.beginPath(); g.moveTo(mx - 1, my + .6); g.lineTo(mx + 5, my + 1.6); g.stroke(); } else if (!cam && a.att === 'scheggia') { g.fillStyle = '#8f8b86'; ell(g, 3, -2.4, 1.5, 1.1); if (sin(F * 1.5) < -.86) { g.fillStyle = '#ffd36b'; for (let i = 0; i < 3; i++) ell(g, 3.4 + i * .9, -4 - i % 2 * 1.4, .45); } }
  switch (a.prop) {
    case 'torcia': g.strokeStyle = '#6b4c33'; g.lineWidth = 1; g.beginPath(); g.moveTo(1.8, -5); g.lineTo(3.2, -11); g.stroke(); g.fillStyle = '#ff9a3c'; ell(g, 3.3, -12.6 + sin(t * 11 + p.h * 9) * .3, 1.2, 2); g.fillStyle = '#ffe08a'; ell(g, 3.3, -12.2, .6, 1.1); if (E.notte > .2) VITA.fari.push([[x + 3 * a.dir, y - 12], '#ffb45a', 26]); break;
    case 'lancia': g.strokeStyle = '#6b4c33'; g.lineWidth = .8; g.beginPath(); g.moveTo(2.4, -1); g.lineTo(3, -14); g.stroke(); g.fillStyle = e < 2 ? '#8b8a86' : '#c3cace'; ell(g, 3, -14.8, .7, 1.5); break;
    case 'bastone': g.strokeStyle = '#6b4c33'; g.lineWidth = .9; g.beginPath(); g.moveTo(2.8, 0); g.lineTo(2.6, -9.500); g.stroke(); break;
    case 'remo': g.strokeStyle = '#8c6845'; g.lineWidth = .9; g.beginPath(); g.moveTo(1, -9); g.lineTo(3 + sin(F * .5) * 2, 2); g.stroke(); break;
    case 'scudo': g.fillStyle = css(e === 3 ? '#b5402f' : '#8c6845'); rr(g, .6, -7.4 + b, 3.2, 5.2, e === 3 ? .6 : 1.6); g.fill(); g.fillStyle = '#d9b24a'; ell(g, 2.2, -4.8 + b, .8); g.strokeStyle = '#6b4c33'; g.lineWidth = .7; g.beginPath(); g.moveTo(-1.8, -2); g.lineTo(-1.8, -13); g.stroke(); break;
    case 'spada': g.strokeStyle = '#c3cace'; g.lineWidth = .9; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + 3.4, my - 3.6); g.stroke(); break;
    case 'bandiera': { g.strokeStyle = '#6b4c33'; g.lineWidth = .8; g.beginPath(); g.moveTo(2.2, -4); g.lineTo(2.8, -17); g.stroke(); const q = sin(t * 4 + p.h * 9); g.fillStyle = css(['#c9483a', '#3f7f94', '#e2a548', '#5f8a5a'][p.m % 4]); g.beginPath(); g.moveTo(2.8, -17); g.quadraticCurveTo(6, -18 + q, 9.500, -16 + q); g.lineTo(9.3, -11.4 + q); g.quadraticCurveTo(6, -13 + q, 2.7, -11.500); g.fill(); break; }
    case 'flauto': g.strokeStyle = '#e6d9b4'; g.lineWidth = .9; g.beginPath(); g.moveTo(1.4, -8.1 + b); g.lineTo(4.6, -6.800 + b); g.stroke(); break;
    case 'tamburo': g.fillStyle = '#a5563a'; g.fillRect(1.2, -5 + b, 3.6, 2.8); g.fillStyle = '#f0e6d2'; ell(g, 3, -5 + b, 1.9, .7); break;
    case 'fiori': g.fillStyle = '#5f8a5a'; ell(g, 2.6, -4.6 + b, 1, 1.2); for (let i = 0; i < 4; i++) { g.fillStyle = ['#e2574c', '#f7f2ea', '#f0b84a', '#c77aa6'][i]; ell(g, 2 + (i % 2) * 1.3, -6 + (i >> 1) * 1.1 + b, .75); } break;
    case 'cesto': g.fillStyle = '#b78a50'; ell(g, 0, -11.4 + b, 2.9, 1.5); g.fillStyle = css(['#c9483a', '#d9b46a', '#7fa05a', '#8a5a7a'][p.m % 4]); ell(g, 0, -12.300 + b, 2.2, 1); break;
    case 'libro': g.fillStyle = '#f4ecd6'; g.fillRect(mx - .4, my - 1.6, 2.6, 2.2); }
  /* testa */
  g.fillStyle = css(pe); ell(g, .15, -8.7 + b, 1.65, 1.8); g.fillStyle = css(cp); g.beginPath(); g.arc(0, -9 + b, 1.85, a.su ? 0 : PI * .95, a.su ? TAU : PI * 1.95); g.fill(); if (p.f || e < 1 && p.m % 2) { ell(g, -1.25, -8.1 + b, .95, 1.9); }
  if (!p.f && an > 16 && (e < 3 && p.m % 2 || p.m % 4 === 0)) { g.fillStyle = css(cp); ell(g, .7, -7.4 + b, 1.1, .8); }
  if (e === 4 && p.m % 3 === 0) { g.fillStyle = css(scala(ab, .75)); g.beginPath(); g.arc(-.1, -9 + b, 2.1, PI * .8, PI * 2.02); g.fill(); } else if (e === 6 && !p.f && an > 16) { g.fillStyle = '#2f2b30'; g.fillRect(-2.2, -10.4 + b, 4.4, .7); g.fillRect(-1.4, -12.4 + b, 2.8, 2.2); } else if (e === 7 && !p.f && p.m % 2 && an > 16) { g.fillStyle = '#6a5a4a'; g.fillRect(-2.2, -10.2 + b, 4.4, .6); g.fillRect(-1.4, -11.5 + b, 2.8, 1.5); } else if (e >= 1 && e <= 4 && p.m % 5 === 1) { g.fillStyle = '#d9b46a'; ell(g, 0, -10 + b, 2.9, .8); ell(g, 0, -10.6 + b, 1.4, 1); }
  if (E.meteo === 'pioggia' && e >= 6 && an > 5) { g.fillStyle = css(ve[(p.m + 2) % ve.length]); g.beginPath(); g.arc(1, -12 + b, 4.4, PI, 0); g.fill(); g.strokeStyle = '#444'; g.lineWidth = .4; g.beginPath(); g.moveTo(1, -12 + b); g.lineTo(1.6, -5); g.stroke(); }
  g.restore();
  /* note di chi suona, nuvolette di chi parla */
  if (!cam && (a.att === 'suona' || a.prop === 'flauto')) for (let i = 0; i < 2; i++) { const u = (t * .4 + i / 2 + p.h) % 1; g.globalAlpha = sin(PI * u); g.fillStyle = '#fff4d0'; const X = x + 4 * a.dir + sin(u * 5 + i * 2) * 4, Y = y - 12 - u * 17; ell(g, X, Y, 1.3, 1); g.fillRect(X + .7, Y - 4.6, .7, 4.6); g.fillRect(X + .7, Y - 4.6, 2.2, .9); g.globalAlpha = 1; }
  if (!cam && !sal && (a.att === 'parla' || a.att === 'racconta')) { const q = (t * .42 + p.h * 31) % (a.att === 'parla' ? 7 : 3); if (q < 1) { const X = x + 5 * a.dir, Y = y - 17 * k, s = min(1, q * 7, (1 - q) * 7), n = floor(t * .06 + p.h * 40) % 6; g.save(); g.translate(X, Y); g.scale(s, s); g.fillStyle = 'rgba(255,253,246,.95)'; rr(g, -4.6, -4.2, 9.2, 7.6, 3); g.fill(); g.beginPath(); g.moveTo(-2 * a.dir, 3); g.lineTo(-3.6 * a.dir, 6); g.lineTo(.4 * a.dir, 3.2); g.fill(); if (n === 0) { g.fillStyle = '#e05a60'; g.beginPath(); g.moveTo(0, 2); g.bezierCurveTo(-4, -.8, -1.8, -3.4, 0, -1.4); g.bezierCurveTo(1.8, -3.4, 4, -.8, 0, 2); g.fill(); } else if (n === 1) { g.fillStyle = '#f0b03a'; ell(g, 0, -.4, 1.7); g.strokeStyle = '#f0b03a'; g.lineWidth = .6; g.beginPath(); for (let i = 0; i < 8; i++) { const A = i / 8 * TAU; g.moveTo(cos(A) * 2.2, sin(A) * 2.2 - .4); g.lineTo(cos(A) * 3.1, sin(A) * 3.1 - .4); } g.stroke(); } else if (n === 2) { g.fillStyle = '#5f94ac'; ell(g, -.4, -.4, 2.300, 1.2); g.beginPath(); g.moveTo(1.4, -.4); g.lineTo(3.4, -1.8); g.lineTo(3.4, 1); g.fill(); } else if (n === 3) { g.fillStyle = '#5f8a5a'; ell(g, 0, -1.2, 2, 1.7); g.fillStyle = '#7a5538'; g.fillRect(-.4, 0, .8, 2.2); } else if (n === 4) { g.fillStyle = '#e8702c'; g.beginPath(); g.moveTo(-1.7, 2); g.quadraticCurveTo(-1.8, -.6, 0, -3.2); g.quadraticCurveTo(1.8, -.6, 1.7, 2); g.fill(); g.fillStyle = '#ffd36b'; ell(g, 0, 1, .7, 1.1); } else { g.fillStyle = '#54463c'; for (const d of [-2, 0, 2]) ell(g, d, -.4, .7); } g.restore(); } }
  if (sal) { const q = clamp(1.8 - a.saluta, 0, 1); g.fillStyle = `rgba(224,90,96,${1 - q * .4})`; const X = x, Y = y - 15 * k - q * 5; g.beginPath(); g.moveTo(X, Y + 2.4); g.bezierCurveTo(X - 4.4, Y - 1, X - 2, Y - 4, X, Y - 1.6); g.bezierCurveTo(X + 2, Y - 4, X + 4.4, Y - 1, X, Y + 2.4); g.fill(); }
};

/* ---------- animali ---------- */
const BESTIE = {
  mammut: { s: 2.5, c: '#7a5236', v: .35 }, cervo: { s: 1.05, c: '#a8743f', v: .8 }, pecora: { s: .62, c: '#efe9dc', v: .25 }, mucca: { s: 1, c: '#efe6d8', v: .25 }, cane: { s: .5, c: '#9c6b40', v: 1.2 }, gatto: { s: .4, c: '#dd8a45', v: .9 }, gallina: { s: .28, c: '#c9713f', v: .5 }, cinghiale: { s: .7, c: '#5b463a', v: .6 }, volpe: { s: .5, c: '#c9672f', v: 1 }, orso: { s: 1.45, c: '#5e4232', v: .5 }, bisonte: { s: 1.5, c: '#5f4433', v: .5 }, lupo: { s: .66, c: '#85868a', v: .9 }, elefante: { s: 2.3, c: '#8f949a', v: .5 }, cavallo: { s: 1.1, c: '#7c4f32', v: .4 } };
class Animale {
  constructor(n, x, y, r, casa) { Object.assign(this, { n, x, y, r, cx: casa ? casa[0] : x, cy: casa ? casa[1] : y, dir: casoVivo() < .5 ? 1 : -1, fase: casoVivo() * 9, fino: casoVivo() * 8, meta: null, v: 0, gioia: 0 }); }
  passo(dt) {
    const B = BESTIE[this.n], r = casoVivo; this.gioia = max(0, this.gioia - dt); if (this.segue) { this.cx = this.segue.x; this.cy = this.segue.y; if (this.segue.dentro) { this.r = 1.4; } }
    if (this.meta) { const dx = this.meta[0] - this.x, dy = this.meta[1] - this.y, d = hypot(dx, dy), s = B.v * dt * (this.gioia ? 1.7 : 1); this.v = 1; if (d < s + .02) { this.meta = null; this.v = 0; this.fino = r.tra(3, 14); } else { const nx = this.x + dx / d * s, ny = this.y + dy / d * s; if (!libera(round(nx), round(ny)) && libera(round(this.x), round(this.y))) { this.meta = null; this.fino = 1; this.v = 0; return; } this.x = nx; this.y = ny; if (abs(dx - dy) > .1) this.dir = dx - dy > 0 ? 1 : -1; this.fase += s * 5 / B.s; } }
    else { this.v = 0; this.fase += dt; this.fino -= dt; if (this.fino < 0) { if (E.notte > .7 && this.n !== 'gatto' && this.n !== 'volpe' && r() < .8) { this.fino = r.tra(10, 40); return; } const A = r() * TAU, q = sqrt(r()) * this.r; this.meta = [this.cx + cos(A) * q, this.cy + sin(A) * q]; } }
  }
}
const bestia = (g, x, y, b) => {
  const B = BESTIE[b.n], s = B.s, q = b.v ? sin(b.fase) : 0, c = B.c, sc = scala(c, .74), dorme = !b.v && E.notte > .7 && b.n !== 'gatto'; g.save(); g.translate(x, y); g.fillStyle = 'rgba(40,34,50,.2)'; ell(g, 1, 0, 6 * s, 2 * s); g.scale(s * b.dir, s); g.lineCap = 'round';
  const giu = !b.v && !dorme && (b.fino | 0) % 7 < 4 && b.n !== 'gatto' && b.n !== 'cane' ? 1 : 0; if (b.n === 'gallina') { g.fillStyle = css(c); ell(g, 0, -4.500, 4.4, 3.4); g.fillStyle = css('#8a4326'); ell(g, -4, -6, 2, 3, -.5); g.fillStyle = css(c); ell(g, 3.6, giu ? -3 : -8, 1.9, 2.2); g.fillStyle = '#d9392f'; ell(g, 3.6, giu ? -5 : -10.4, 1.2, .9); g.fillStyle = '#e8b04a'; ell(g, 5.6, giu ? -2.6 : -7.8, 1, .7); g.restore(); return; }
  const h = dorme ? 3.4 : 7; if (!dorme) { g.lineWidth = b.n === 'mammut' || b.n === 'elefante' ? 2.6 : b.n === 'orso' ? 2.2 : 1.4; for (const [X, f, k] of [[-3.4, 1, sc], [3.2, -1, sc], [-4.4, -1, c], [4.2, 1, c]]) { g.strokeStyle = css(k); g.beginPath(); g.moveTo(X, -h + 2); g.lineTo(X + q * f * 1.8, -.3); g.stroke(); } }
  g.fillStyle = css(c);
  if (b.n === 'pecora') { for (const [a, d, R] of [[-3.5, -7, 3], [0, -8, 3.4], [3.2, -7.200, 3], [-1.5, -5.8, 3.2], [2, -5.6, 3]]) ell(g, a, d + 7 - h, R, R * .9); g.fillStyle = css('#54463c'); ell(g, 6.4, (giu ? -3.6 : -8.6) + 7 - h, 2, 1.7, .5); g.restore(); return; }
  ell(g, 0, -h, 6.2, b.n === 'mammut' || b.n === 'elefante' ? 4.6 : b.n === 'orso' || b.n === 'bisonte' ? 3.8 : 3.1); if (b.n === 'mucca') { g.fillStyle = css('#5b4436'); ell(g, -2, -h - .6, 2.2, 1.6); ell(g, 2.4, -h + .8, 1.5, 1.1); g.fillStyle = css(c); }
  const hx = giu ? 7.4 : 7.2, hy = giu ? -h + 3.6 : -h - 3.4; g.lineWidth = b.n === 'cane' || b.n === 'gatto' || b.n === 'cinghiale' ? 3 : 2.4; g.strokeStyle = css(c); g.beginPath(); g.moveTo(4.4, -h - .5); g.lineTo(hx - .6, hy); g.stroke(); ell(g, hx + .4, hy, 2.5, 1.7, giu ? .7 : .2);
  if (b.n === 'mammut') { ell(g, 6, -h - 3.6, 3.7, 3.7); g.lineWidth = 1.7; g.beginPath(); g.moveTo(9, -h - 2); g.quadraticCurveTo(11.2, -h + 2, 9.6 + sin(b.fase * .5), -1.4); g.stroke(); g.strokeStyle = '#f2ead6'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(8.4, -h - .4); g.quadraticCurveTo(12, -h + 3.6, 13.6, -h - 1.4); g.stroke(); g.fillStyle = css(sc); for (let i = 0; i < 6; i++) ell(g, -5 + i * 2, -h + 3.4, 1.2, 2.6); ell(g, 4.6, -h - 3.4, 1.5, 2.3); g.fillStyle = css(scala(c, .6)); ell(g, 6, -h - 7, 2.2, 1.4); }
  if (b.n === 'cervo') { g.strokeStyle = css('#6b4a30'); g.lineWidth = .7; g.beginPath(); for (const d of [0, 1.2]) { g.moveTo(hx - .4 + d, hy - 1.4); g.lineTo(hx - 1.4 + d, hy - 5); g.moveTo(hx - 1 + d, hy - 3.4); g.lineTo(hx + 1 + d, hy - 5.6); } g.stroke(); g.fillStyle = '#f4ead8'; ell(g, -5.8, -h - .6, 1, 1.3); }
  if (b.n === 'bisonte') { g.fillStyle = css(scala(c, .72)); ell(g, 3, -h - 1.8, 3.8, 3.8); ell(g, hx, hy + 1.4, 2.6, 2.6); g.strokeStyle = '#e6dcc4'; g.lineWidth = .8; g.beginPath(); g.moveTo(hx - 1, hy - .8); g.quadraticCurveTo(hx - 2.2, hy - 2.6, hx - .6, hy - 3.2); g.stroke(); }
  if (b.n === 'orso') { ell(g, 1, -h - 1, 5, 3.4); ell(g, hx - .4, hy + .8, 2.7, 2.3); ell(g, hx - 2, hy - 1.2, .9); ell(g, hx, hy - 1.500, .9); g.fillStyle = css('#a58668'); ell(g, hx + 1.9, hy + 1.2, 1.2, .9); }
  if (b.n === 'elefante') { ell(g, 6, -h - 2.4, 3.3, 3.3); g.lineWidth = 1.6; g.strokeStyle = css(c); g.beginPath(); g.moveTo(8.8, -h - 1.4); g.quadraticCurveTo(10.6, -h + 2, 9.4 + sin(b.fase * .5), -1.6); g.stroke(); g.fillStyle = css(sc); ell(g, 4.3, -h - 2.4, 1.9, 3); g.fillStyle = '#c9483a'; g.fillRect(-3, -h - 4, 5, 3.4); g.fillStyle = '#e2a548'; g.fillRect(-3, -h - 1, 5, .8); }
  if (b.n === 'mucca') { g.strokeStyle = '#d8c7a4'; g.lineWidth = .8; g.beginPath(); g.moveTo(hx - .6, hy - 1.4); g.quadraticCurveTo(hx - 1.5, hy - 3, hx, hy - 3.6); g.stroke(); }
  if (b.n === 'gatto' || b.n === 'cane' || b.n === 'volpe' || b.n === 'lupo') { g.fillStyle = css(sc); g.beginPath(); g.moveTo(hx - 1.6, hy - 1); g.lineTo(hx - 1.2, hy - 3.6); g.lineTo(hx, hy - 1.4); g.lineTo(hx + 1, hy - 3.6); g.lineTo(hx + 1.6, hy - 1); g.fill(); g.strokeStyle = css(b.n === 'volpe' ? '#e8d6c0' : c); g.lineWidth = b.n === 'volpe' ? 2.4 : 1.5; g.beginPath(); g.moveTo(-5.6, -h - .6); g.quadraticCurveTo(-9, -h - 3, -8.4 + sin(b.fase * 1.3) * 1.2, -h - 7); g.stroke(); if (b.n === 'gatto') { g.strokeStyle = css('#b9652c'); g.lineWidth = .9; for (const d of [-3, -.6, 1.8]) { g.beginPath(); g.moveTo(d, -h - 3); g.lineTo(d + .4, -h - .6); g.stroke(); } g.fillStyle = '#f9ead4'; ell(g, hx + 1.6, hy + .5, 1.1, .9); g.strokeStyle = '#3f7f8c'; g.lineWidth = 1; g.beginPath(); g.moveTo(4.8, -h - 2.4); g.lineTo(6.6, -h - .8); g.stroke(); } }
  g.restore(); if (b.gioia > 0) { g.fillStyle = 'rgba(224,90,96,.9)'; const X = x + 2, Y = y - 12 * s - 5 - (3 - b.gioia) * 2; g.beginPath(); g.moveTo(X, Y + 2.4); g.bezierCurveTo(X - 4.4, Y - 1, X - 2, Y - 4, X, Y - 1.6); g.bezierCurveTo(X + 2, Y - 4, X + 4.4, Y - 1, X, Y + 2.4); g.fill(); }
};

/* ---------- mezzi sulle strade: dai carri alle automobili ---------- */
const AUTO = [['#c9483a', '#e6d7b4', '#4f7f94', '#5f7a5a', '#33363c'], ['#e9e6df', '#3c4a5c', '#c4473c', '#8c9aa3', '#2f6f7c', '#e0b04a'], ['#eef2ee', '#bfe0d8', '#f0d9b0']];
class Mezzo {
  constructor(tipo) { this.t = tipo; this.c = casoVivo.uno(AUTO[clamp(tipo - 7, 0, 2)]); this.vel = tipo < 7 ? .75 : tipo === 7 ? 2 : 2.6; this.path = null; this.a = 0; this.att = 0; this.nuovo(1); }
  nuovo(primo) { const S = VITA.strade; if (!S || S.length < 12) { this.via = true; return; } if (primo) { const q = casoVivo.uno(S); this.x = q[0]; this.y = q[1]; } for (let k = 0; k < 4; k++) { const q = casoVivo.uno(S); const p = strada(this.x, this.y, q[0], q[1], true); if (p && p.length > 5) { this.path = p; return; } } this.att = 3; if (++this.err > 5) this.via = true; }
  passo(dt) {
    if (this.att > 0) { this.att -= dt; return; } if (!this.path || !this.path.length) { if (VITA.conti-- > 0) { this.nuovo(); this.att = casoVivo.tra(.5, this.t < 7 ? 9 : 3); } return; } const q = this.path[0], dx = q[0] - this.x, dy = q[1] - this.y, d = hypot(dx, dy);
    if (this.t >= 7) for (const a of VITA.lista) if (!a.dentro && abs(a.x - this.x - dx) < .7 && abs(a.y - this.y - dy) < .7) { this.lento = 1; break; }
    const s = this.vel * dt * (this.lento ? .25 : 1); this.lento = 0; if (d > .01) { this.dx = abs(dx) > abs(dy) ? sign(dx) : 0; this.dy = abs(dx) > abs(dy) ? 0 : sign(dy); } if (d <= s) { this.x = q[0]; this.y = q[1]; this.path.shift(); } else { this.x += dx / d * s; this.y += dy / d * s; } this.a += s;
  }
}
const sign = x => x > 0 ? 1 : x < 0 ? -1 : 0;
const mezzo = (g, m, t) => {
  const dx = m.dx || 0, dy = m.dy || (dx ? 0 : 1), z0 = quota(m.x, m.y), L = m.t < 7 ? .5 : .62, wd = .25, lato = m.t < 7 ? 0 : .22, X = m.x - dy * lato, Y = m.y + dx * lato, P = (a, b, z) => iso(X + dx * a - dy * b, Y + dy * a + dx * b, z0 + z), M = (a0, a1, b, z, z1, c) => { const x0 = X + min(dx * a0, dx * a1) - abs(dy) * b, x1 = X + max(dx * a0, dx * a1) + abs(dy) * b, y0 = Y + min(dy * a0, dy * a1) - abs(dx) * b, y1 = Y + max(dy * a0, dy * a1) + abs(dx) * b, f = (p, k) => { g.beginPath(); p.forEach((q, i) => { const s = iso(q[0], q[1], z0 + q[2]); i ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); }); g.closePath(); g.fillStyle = css(scala(c, k)); g.fill(); }; f([[x0, y1, z], [x1, y1, z], [x1, y1, z1], [x0, y1, z1]], .95); f([[x1, y0, z], [x1, y1, z], [x1, y1, z1], [x1, y0, z1]], .72); f([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 1.14); };
  const o = iso(X, Y, z0); g.fillStyle = 'rgba(40,34,50,.22)'; ell(g, o[0] + 1, o[1] + 1, 12, 5.4);
  if (m.t < 7) { /* carro con cavallo o bue */ M(-L, L * .5, wd, .16, .42, m.t < 5 ? '#8c6845' : '#74503a'); if (m.t > 3 && m.c > '#5') { M(-L, L * .4, wd * .9, .42, .72, '#e6d7b4'); } g.strokeStyle = css('#54402c'); g.lineWidth = 1.2; for (const b of [wd + .03]) for (const a of [-.25]) { const p = P(a, dx ? b * dx : -b * dy * -1, .17); g.beginPath(); g.ellipse(p[0], p[1], 3.1, 3.6, 0, 0, TAU); g.stroke(); } const q = P(L * 1.35, 0, 0); bestia(g, q[0], q[1], { n: m.t < 4 ? 'mucca' : 'cavallo', dir: dx - dy > 0 ? 1 : -1, v: m.att > 0 ? 0 : 1, fase: m.a * 5, fino: 5 }); return; }
  g.fillStyle = '#2b2a2e'; for (const [a, b] of [[-.34, wd], [.34, wd], [-.34, -wd], [.34, -wd]]) { const p = P(a, b, .06); ell(g, p[0], p[1], 2, 2.2); } if (m.t === 7) { M(-L, L, wd, .08, .3, m.c); M(-L * .5, L * .35, wd * .88, .3, .54, '#c8dadd'); M(-L * .55, L * .38, wd * .92, .54, .58, m.c); } else { M(-L, L, wd, .07, .27, m.c); M(-L * .6, L * .45, wd * .86, .27, .47, m.t === 8 ? '#5b7484' : '#bfe3e6'); M(-L * .5, L * .3, wd * .84, .47, .5, m.c); }
  if (E.notte > .4) { VITA.fari.push([P(L + .5, 0, .1), '#ffe9b8'], [P(-L, 0, .2), '#ff5a48']); }
};
/* ---------- barche ---------- */
const barca = (g, x, y, e, t, dir, s = 1) => {
  g.save(); g.translate(x, y + sin(t * 1.1 + x) * .8); g.rotate(sin(t * .8 + x) * .02); g.scale(dir * s, s); g.fillStyle = 'rgba(20,50,70,.22)'; ell(g, 0, 2, 22, 3); const sc = (w, h, c) => { g.fillStyle = css(c); g.beginPath(); g.moveTo(-w, -h); g.quadraticCurveTo(-w * .8, 2, -w * .5, 2); g.lineTo(w * .6, 2); g.quadraticCurveTo(w * .95, 0, w * 1.12, -h * 1.3); g.closePath(); g.fill(); }, vela = (x0, y0, w, h, c) => { g.fillStyle = css(c); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + w * 1.25, y0 + h * .5, x0 + w * .7, y0 + h); g.lineTo(x0, y0 + h); g.closePath(); g.fill(); g.fillStyle = css('#6b4c33'); g.fillRect(x0 - .6, y0 - 2, 1.2, h + 5); };
  if (e < 2) { sc(11, 2.4, '#7a5538'); g.fillStyle = css(PELLE[1]); ell(g, 0, -8, 1.6); g.fillStyle = css('#8c6844'); g.fillRect(-1.6, -6.6, 3.2, 4.4); g.strokeStyle = '#54402c'; g.lineWidth = .8; g.beginPath(); g.moveTo(1, -5); g.lineTo(5 + sin(t * 2) * 2, 2); g.stroke(); }
  else if (e < 4) { sc(20, 5, '#8c5a3a'); vela(-3, -27, 14, 20, e === 3 ? '#c9583f' : '#e6d3ab'); g.strokeStyle = '#6b4c33'; g.lineWidth = .7; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-12 + i * 4, -1); g.lineTo(-15 + i * 4 + sin(t * 1.8) * 2, 3.4); g.stroke(); } }
  else if (e < 6) { sc(22, 7, '#7a4f35'); g.fillStyle = css('#8f623f'); g.fillRect(-21, -12, 8, 5); vela(-8, -30, 10, 20, '#f3ead6'); vela(5, -34, 12, 25, '#f3ead6'); }
  else if (e === 6) { sc(26, 7, '#3f3a40'); g.fillStyle = css('#efe6d6'); g.fillRect(-14, -13, 24, 6.5); g.fillStyle = css('#b34a3c'); g.fillRect(-3, -24, 5, 11); for (let i = 0; i < 6; i++) lucina(g, -1 - i * 6 - (t * 5) % 6, -28 - i * 3.4, 6 + i * 2.4, '#d9d4cf', .5 - i * .07); }
  else if (x % 2 < 1) { sc(12, 3.6, e > 7 ? '#f4f2ec' : '#3f7f8c'); vela(-1, -31, 12, 26, '#fbf8f0'); g.fillStyle = css(e > 8 ? '#f2b38a' : '#c9483a'); g.beginPath(); g.moveTo(-2.4, -27); g.quadraticCurveTo(-11, -14, -10, -6); g.lineTo(-2.4, -6); g.fill(); } else { sc(17, 4.6, '#f4f2ec'); g.fillStyle = css('#5b7484'); g.fillRect(-7, -9.5, 11, 5); g.fillStyle = css('#f4f2ec'); g.fillRect(-8, -11, 12, 1.8); }
  g.restore();
};
/* popola la valle quando cambiano giorno o citta' */
const popola = (gf, primo) => {
  const V = VITA, ora = new Set(), e = epocaDi(gf); for (const p of abitanti(gf)) { ora.add(p.id); let a = V.ag.get(p.id); if (!a) { a = new Abitante(p); V.ag.set(p.id, a); if (primo) a.scegli(1); else if (p.arriva > gf - .02 && p.arriva !== p.nato) { a.dentro = false; a.x = -20; a.y = 12; a.meta = null; a.fino = 0; } } else a.p = p; }
  for (const k of V.ag.keys()) if (!ora.has(k)) V.ag.delete(k); V.lista = [...V.ag.values()];
  const vuoi = {}, met = (n, k, f) => { vuoi[n] = k; let c = V.best.filter(b => b.n === n); while (c.length > k) { V.best.splice(V.best.indexOf(c.pop()), 1); } while (c.length < k) { const b = f(c.length); if (!b) break; V.best.push(b); c.push(b); } };
  const bosco = r => { const t = V.boschi.length ? casoVivo.uno(V.boschi) : { x: -20, y: -10 }; return [t.x, t.y]; };
  met('mammut', gf > 20 ? 0 : gf > 14 ? 1 : 3, i => { const p = vicinoLibero(...[[12, 28], [15, 25], [10, 31]][i], casoVivo); return new Animale('mammut', p[0], p[1], 5); });
  met('cervo', [6, 6, 5, 4, 4, 3, 3, 2, 2, 5][e], () => new Animale('cervo', ...bosco(), 5)); met('cinghiale', [3, 2, 2, 1, 2, 1, 1, 0, 0, 1][e], () => new Animale('cinghiale', ...bosco(), 4)); met('volpe', 1, () => new Animale('volpe', ...bosco(), 8));
  met('gatto', 1, () => { const p = vicinoLibero(3, 4, casoVivo); return new Animale('gatto', p[0], p[1], 9); });
  met('cane', gf < 6 ? 0 : min(9, 1 + floor(V.lista.length / 28)), () => { const b = new Animale('cane', 2, 5, 2.4), s = V.lista.filter(a => eta(a.p, gf) > 6); b.segue = s.length ? casoVivo.uno(s) : null; if (b.segue) { b.x = b.segue.x; b.y = b.segue.y; } return b; });
  for (const b of V.best) if (b.segue && !V.ag.has(b.segue.p.id)) b.segue = V.lista.length ? casoVivo.uno(V.lista) : null;
  V.best = V.best.filter(b => !b.rec || V.recinti.includes(b.rec)); for (const l of V.recinti) if (!V.best.some(b => b.rec === l)) { const n = l.seme % 3 === 2 && e > 2 ? 'mucca' : 'pecora'; for (let i = 0; i < (n === 'mucca' ? 3 : 5); i++) { const b = new Animale(n, casoVivo.tra(l.x0, l.x1), casoVivo.tra(l.y0, l.y1), 1.1, [l.x, l.y]); b.rec = l; V.best.push(b); } }
  met('gallina', e < 1 || e > 7 ? 0 : 9, i => { const l = LOTTI[floor(casoVivo() * min(NL, 24))], p = vicinoLibero(...l.porta, casoVivo); return new Animale('gallina', p[0], p[1], 1.6); });
  const nm = e < 2 ? 0 : e < 7 ? [0, 0, 2, 4, 4, 5, 6][e] : e === 7 ? 9 : e === 8 ? 14 : 8; V.mezzi = V.mezzi.filter(m => !m.via && (m.t < 7 ? 6 : m.t) === (e < 7 ? 6 : e)); while (V.mezzi.length > nm) V.mezzi.pop(); for (let i = V.mezzi.length; i < nm; i++) V.mezzi.push(new Mezzo(e));
  const nb = e === 0 ? 0 : min(5, 1 + (e >> 1)); while (V.barche.length > nb) V.barche.pop(); while (V.barche.length < nb) V.barche.push({ u: casoVivo(), v: .004 + casoVivo() * .005, k: V.barche.length, seme: casoVivo() * 10 });
};

/* ---------- soldati, per razzie e assedi: tende, stendardi e lance ai margini della valle ---------- */
const CAMPO = [[600, 436], [662, 424], [560, 482], [712, 452], [628, 520], [528, 440]].map(([x, y]) => aTerra(x, y));
const soldati = (g, t, k, gf) => { const n = k === 'razzia' ? 9 : 16, cc = k === 'razzia' ? '#6b4a3a' : '#8a3a34', L = [], l0 = VITA.guaio?.lotti.length ? LOTTI[VITA.guaio.lotti[0]] : null, [cx, cy] = k === 'razzia' && l0 ? [l0.x + 1, l0.y + 2.6] : aTerra(622, 474); if (k !== 'razzia') CAMPO.forEach(([x, y], i) => L.push([x + y, () => { const p = terra3(x, y); g.fillStyle = 'rgba(48,44,58,.2)'; ell(g, p[0] + 3, p[1], 18, 7); g.fillStyle = css(i % 2 ? '#e6d9bd' : '#c98f7a'); g.beginPath(); g.moveTo(p[0] - 15, p[1]); g.lineTo(p[0], p[1] - 24); g.lineTo(p[0] + 4, p[1] + 5); g.fill(); g.fillStyle = css(i % 2 ? '#bfb196' : '#a06a58'); g.beginPath(); g.moveTo(p[0] + 15, p[1] - 1); g.lineTo(p[0], p[1] - 24); g.lineTo(p[0] + 4, p[1] + 5); g.fill(); g.strokeStyle = '#54402c'; g.lineWidth = .9; g.beginPath(); g.moveTo(p[0], p[1] - 22); g.lineTo(p[0], p[1] - 34); g.stroke(); g.fillStyle = '#b5402f'; g.beginPath(); g.moveTo(p[0], p[1] - 34); g.lineTo(p[0] + 9 + sin(t * 3 + i), p[1] - 31); g.lineTo(p[0], p[1] - 28); g.fill(); }]));
  for (let i = 0; i < n; i++) { const u = t * .12 + i * 1.7, x = cx + (i % 4 - 1.5) * 1.5 + sin(u) * 1.2, y = cy + (floor(i / 4) - 1.5) * 1.5 + cos(u * .8) * 1.1, v = cos(u) - -sin(u * .8) * .6; L.push([x + y, () => { const p = terra3(x, y), s = sin(t * 5 + i); g.fillStyle = 'rgba(40,34,50,.2)'; ell(g, p[0] + .8, p[1], 3, 1.3); g.save(); g.translate(p[0], p[1]); g.scale(v > 0 ? 1 : -1, 1); g.strokeStyle = '#3f3430'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-.5, -3.6); g.lineTo(-.5 + s * 1.4, 0); g.moveTo(.5, -3.6); g.lineTo(.5 - s * 1.4, 0); g.stroke(); g.fillStyle = css(cc); g.fillRect(-1.8, -7.300, 3.6, 4.6); g.fillStyle = css(PELLE[i % 5]); ell(g, .2, -8.8, 1.6, 1.7); g.fillStyle = k === 'razzia' ? '#4a3a30' : '#8f979c'; g.beginPath(); g.arc(0, -9.1, 1.9, PI, TAU); g.fill(); g.strokeStyle = '#6b4c33'; g.lineWidth = .8; g.beginPath(); g.moveTo(2.4, 0); g.lineTo(2.4, -14); g.stroke(); g.fillStyle = '#b9c0c4'; ell(g, 2.4, -14.6, .8, 1.6); g.fillStyle = css(k === 'razzia' ? '#8c6845' : '#c9a24a'); ell(g, -1.8, -4.800, 1.9, 2.3); g.restore(); }]); }
  return L; };
