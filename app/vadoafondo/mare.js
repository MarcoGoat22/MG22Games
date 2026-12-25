// Il mare: un solo disegno a linea che cambia colore scendendo. MARE.monta(canvas), poi MARE.scendi(metri), MARE.vai(metri), MARE.passo(dt)
const MARE = (() => {
  const S = Math.sin, PPM = 1.15, FONDO = 10935; let cv, x, W = 0, H = 0, D = 1, t = 0, y = 0, gira = 0, ult = 0, anim = null, chi = [], bolle = [], neve = [], visti = null, sub = [], alto = .5, attesa = null, fermo = false, ang = 0, capo = 0, botta = null, perla = 0;
  // [metri, acqua sopra, acqua sotto, linea, luce della linea 0..1]
  const TINTE = [[-60, [214, 236, 230], [190, 226, 222], [16, 62, 74], 0], [60, [176, 219, 217], [120, 190, 196], [12, 58, 72], 0], [215, [92, 168, 182], [46, 120, 148], [6, 40, 60], 0], [245, [80, 156, 174], [42, 112, 142], [226, 250, 246], .1], [420, [40, 108, 138], [24, 78, 116], [214, 245, 244], .25], [1000, [18, 62, 100], [12, 42, 80], [190, 244, 246], .6], [2500, [11, 32, 70], [9, 22, 54], [166, 236, 246], .8], [5000, [10, 18, 48], [8, 12, 36], [172, 214, 250], .9], [8000, [16, 10, 38], [10, 6, 26], [206, 200, 252], 1], [11000, [22, 8, 30], [8, 3, 14], [232, 198, 240], 1]];
  const mix = (a, b, q) => a.map((v, i) => v + (b[i] - v) * q), rgb = (a, al = 1) => `rgba(${a.map(Math.round)},${al})`;
  function tinta(m) { let i = 0; while (i < TINTE.length - 2 && TINTE[i + 1][0] < m) i++; const a = TINTE[i], b = TINTE[i + 1], q = Math.min(1, Math.max(0, (m - a[0]) / (b[0] - a[0]))); return { su: mix(a[1], b[1], q), giu: mix(a[2], b[2], q), pen: mix(a[3], b[3], q), lu: a[4] + (b[4] - a[4]) * q }; }
  /* ---------- la penna ---------- */
  const penna = { T: null, a: 1,
    via(P, r) { x.beginPath(); if (r) { x.moveTo((P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2); } else x.moveTo(...P[0]); },
    curva(P, k, chiusa) { // k = quanto è morbida (0 = spezzata)
      if (this.box) for (const p of P) this.conta(p[0], p[1], 2);
      const n = P.length; x.beginPath(); if (n < 2) { return; }
      if (!k) { x.moveTo(...P[0]); for (let i = 1; i < n; i++) x.lineTo(...P[i]); if (chiusa) x.closePath(); return; }
      const g = i => chiusa ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))], q = k / 3; x.moveTo(...P[0]);
      for (let i = 0; i < (chiusa ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); x.bezierCurveTo(b[0] + (c[0] - a[0]) * q, b[1] + (c[1] - a[1]) * q, c[0] - (d[0] - b[0]) * q, c[1] - (d[1] - b[1]) * q, c[0], c[1]); } if (chiusa) x.closePath(); },
    conta(a, b, r) { const q = this.box, o = this.off; a = a * o[2] * o[3] + o[0]; b = b * o[2] + o[1]; q[0] = Math.min(q[0], a - r); q[1] = Math.min(q[1], b - r); q[2] = Math.max(q[2], a + r); q[3] = Math.max(q[3], b + r); }, off: [0, 0, 1, 1],
    segna(al = 1) { const T = this.T, w = x.lineWidth; if (T.lu > .2) { x.strokeStyle = rgb(T.pen, .13 * T.lu * al * this.a); x.lineWidth = w * 4.2; x.stroke(); x.lineWidth = w; } x.strokeStyle = rgb(T.pen, al * this.a); x.stroke(); },
    linea(P, k = .5, al = 1) { this.curva(P, k); this.segna(al); },
    corpo(P, k = .5) { this.curva(P, k, 1); x.fillStyle = rgb(mix(this.T.su, this.T.giu, .5), .9 * this.a); x.fill(); this.segna(); },
    punto(a, b, r) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = rgb(this.T.pen, this.a); x.fill(); },
    cerchio(a, b, r, al = 1, pieno) { x.beginPath(); x.arc(a, b, Math.max(.1, r), 0, 7); if (pieno) { x.fillStyle = rgb(this.T.giu, .9); x.fill(); } this.segna(al); },
    luce(a, b, r) { r = Math.max(.4, r); const g = x.createRadialGradient(a, b, 0, a, b, r * 4.5); g.addColorStop(0, `rgba(255,236,170,${.75 * this.a})`); g.addColorStop(.3, `rgba(255,190,110,${.24 * this.a})`); g.addColorStop(1, 'rgba(255,170,90,0)'); x.fillStyle = g; x.beginPath(); x.arc(a, b, r * 4.5, 0, 7); x.fill(); x.fillStyle = `rgba(255,248,214,${this.a})`; x.beginPath(); x.arc(a, b, r * .75, 0, 7); x.fill(); },
    fascio(a, b, l) { const g = x.createLinearGradient(a, b, a, b + l); g.addColorStop(0, 'rgba(255,240,180,.3)'); g.addColorStop(1, 'rgba(255,240,180,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(a - 4, b); x.lineTo(a - 34, b + l); x.lineTo(a + 34, b + l); x.lineTo(a + 4, b); x.fill(); },
    sposta(a, b, f, k = 1, d = 1) { const v = this.off; this.off = [a, b, k, d]; x.save(); x.translate(a, b); x.scale(k * d, k); f(); x.restore(); this.off = v; }
  };
  /* ---------- dove stanno le creature: sempre negli stessi posti ---------- */
  function semina(seme) {
    const r = B.semi(seme); chi = []; let m = 70, ultima = '';
    while (m < FONDO - 160) { const l = CREATURE.filter(c => m >= c.da && m <= c.a && c.id !== ultima && !['titanic', 'trieste'].includes(c.id)); if (l.length) { const n = chi.slice(-14).map(k => k.c.id), f = l.filter(c => !n.includes(c.id)), c = (f.length ? f : l)[Math.floor(r() * (f.length || l.length))]; ultima = c.id; const s = chi.length % 2 ? 1 : -1; chi.push({ c, m, s, x: (.27 + r() * .1) * s, d: r() < .5 ? 1 : -1, f: r() * 6, k: .88 + r() * .3 }); } m += 62 + r() * 58; }
    for (const [id, m] of [['titanic', 3810], ['trieste', 10880]]) { chi = chi.filter(k => Math.abs(k.m - m) > 110); chi.push({ c: CREATURE.find(c => c.id === id), m, s: 1, x: id === 'trieste' ? .2 : 0, d: 1, f: 0, k: 1, dietro: 1 }); }
  }
  function misura() { const r = cv.getBoundingClientRect(); D = Math.min(2, devicePixelRatio || 1); if (r.width === W && r.height === H) return; W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; }
  /* ---------- il gatto palombaro ---------- */
  function gatto(gx, gy, k, o = {}) {
    const T = penna.T, v = Math.min(1, (o.v || 0) / 500), w = S(t * (2 + v * 5)), rame = [226, 138, 66], rame2 = [176, 92, 42], ocra = [250, 196, 120], nero = [38, 24, 28];
    x.save(); x.translate(gx, gy + S(t * 1.3) * 3 * (1 - v)); x.scale(k, k); x.lineJoin = x.lineCap = 'round'; const A = S(t * .9) * .04 + (o.ang || 0), cp = o.capo || 0, sc = o.sc || 0;
    const pez = (P, c, kk = .5, lw = 2) => { penna.curva(P, kk, 1); x.fillStyle = rgb(c); x.fill(); x.lineWidth = lw; x.strokeStyle = rgb(nero); x.stroke(); }, lin = (P, c = nero, lw = 2, kk = .5) => { penna.curva(P, kk); x.strokeStyle = rgb(c); x.lineWidth = lw; x.stroke(); };
    if (o.tubo) { const tx = 6 * Math.cos(A) + 46 * S(A), ty = 6 * S(A) - 46 * Math.cos(A), L = Math.max(1, o.tubo + ty + 46), o2 = 26 * S(A); x.strokeStyle = rgb(mix(T.pen, rame2, .5), .8); x.lineWidth = 3; x.beginPath(); x.moveTo(tx, ty); x.bezierCurveTo(tx + 16 + o2 * 2.4, ty - L * .3, -14 + o2, ty - L * .6, 8, ty - L); x.stroke(); }
    x.rotate(A); x.scale(1 + sc * .5, 1 - sc); // si schiaccia prima del tuffo e all'arrivo
    lin([[13, 26], [28, 30 - w * 3], [34, 18 - w * 6], [30, 8 - w * 6]], nero, 9); lin([[13, 26], [28, 30 - w * 3], [34, 18 - w * 6], [30, 8 - w * 6]], rame, 5.5); // coda
    for (const s of [-1, 1]) { pez([[s * 4, 26], [s * 6, 44 + w * 4 * s], [s * 14, 46 + w * 4 * s], [s * 15, 26]], [110, 132, 138]); pez([[s * 2, 42 + w * 4 * s], [s * 3, 51 + w * 4 * s], [s * 17, 51 + w * 4 * s], [s * 16, 43 + w * 4 * s]], rame2, .2); }
    const br = v * 14; const zampa = (P, Q) => pez(P.map((p, i) => [p[0] + (Q[i][0] - p[0]) * cp, p[1] + (Q[i][1] - p[1]) * cp]), [132, 154, 158]); if (cp < .5) braccia(); function braccia() { zampa([[-14, 0], [-30, 6 - br], [-34, 14 - br - w * 3], [-26, 19 - br - w * 3], [-14, 13]], [[-15, 6], [-28, -30], [-19, -66], [-10, -64], [-15, -12]]); zampa([[14, 0], [30, 6 - br + w * 2], [35, 14 - br + w * 3], [27, 19 - br + w * 3], [14, 13]], [[15, 6], [28, -30], [19, -66], [10, -64], [15, -12]]); }
    pez([[-15, -6], [-18, 16], [-15, 30], [15, 30], [18, 16], [15, -6]], [132, 154, 158], .4); lin([[-16, 21], [0, 23], [16, 21]], rame2, 4); pez([[-5, 18], [5, 18], [5, 26], [-5, 26]], ocra, 0, 1.6);
    pez([[-21, -4], [-17, 5], [0, 8], [17, 5], [21, -4], [14, -11], [-14, -11]], rame2, .4); for (const a of [-13, 0, 13]) { x.beginPath(); x.arc(a, 0 + (a ? 0 : 2), 1.8, 0, 7); x.fillStyle = rgb(ocra); x.fill(); }
    pez([[-15, -46], [-20, -58], [-6, -51]], rame, .15); pez([[15, -46], [20, -58], [6, -51]], rame, .15); // orecchie di rame sul casco
    x.beginPath(); x.arc(0, -29, 23, 0, 7); const g = x.createRadialGradient(-8, -38, 3, 0, -29, 25); g.addColorStop(0, rgb([255, 214, 150])); g.addColorStop(.5, rgb(rame)); g.addColorStop(1, rgb(rame2)); x.fillStyle = g; x.fill(); x.lineWidth = 2.2; x.strokeStyle = rgb(nero); x.stroke();
    x.beginPath(); x.arc(0, -27, 15.5, 0, 7); x.fillStyle = rgb(T.lu > .3 ? [255, 236, 186] : [226, 246, 246]); x.fill(); x.lineWidth = 3; x.strokeStyle = rgb(rame2); x.stroke(); x.lineWidth = 1.2; x.strokeStyle = rgb(nero); x.stroke();
    x.save(); x.beginPath(); x.arc(0, -27, 14, 0, 7); x.clip(); // muso
    x.fillStyle = rgb([240, 146, 70]); penna.curva([[-11, -32], [-11, -43], [-4, -36], [4, -36], [11, -43], [11, -32], [12, -20], [0, -12], [-12, -20]], .35, 1); x.fill(); x.fillStyle = rgb([255, 240, 218]); x.beginPath(); x.ellipse(0, -19, 6.5, 5, 0, 0, 7); x.fill();
    const giu = o.v > 30 ? 1.4 : 0, sv = t % 4.1 < .13; x.fillStyle = rgb(nero); for (const s of [-1, 1]) { x.beginPath(); if (sv) x.ellipse(s * 5.5, -27, 2.4, .5, 0, 0, 7); else x.ellipse(s * 5.5, -27, 2.5, 3.2, 0, 0, 7); x.fill(); } if (!sv) { x.fillStyle = '#fff'; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 5.5 + .8, -28.2 + giu, 1, 0, 7); x.fill(); } }
    x.fillStyle = rgb([190, 84, 74]); x.beginPath(); x.moveTo(-1.8, -22); x.lineTo(1.8, -22); x.lineTo(0, -20); x.fill(); lin(o.triste ? [[-3, -16.500], [0, -18], [3, -16.500]] : [[-3.4, -19], [-1.400, -17.500], [0, -19.500], [1.400, -17.500], [3.4, -19]], nero, 1.1); for (const a of [-3.500, 0, 3.500]) lin([[a, -39], [a * .8, -35]], [196, 96, 38], 1.600);
    x.restore(); if (cp >= .5) braccia(); x.beginPath(); x.arc(-4, -31, 11, 3.5, 4.4); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.7)'; x.stroke();
    x.restore();
  }
  function lampada(gx, gy, lu, k) { if (lu < .2) return; const R = 210 * k, g = x.createRadialGradient(gx, gy - 20, 8, gx, gy - 10, R); g.addColorStop(0, `rgba(255,226,160,${.3 * lu})`); g.addColorStop(.45, `rgba(255,206,130,${.1 * lu})`); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(0, gy - R - 20, W, R * 2 + 20); }
  /* ---------- il tuffo: si raccoglie, va giù a testa in avanti, passa di poco il segno e torna su ---------- */
  const cubica = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, morbida = q => (1 - Math.cos(Math.PI * q)) / 2;
  function rotta(a, q) { const s = a.a - a.da, c = Math.min(.3, .26 / a.dur), f = Math.max(.74, 1 - .42 / a.dur), oltre = Math.min(20, 5 + s * .02); if (q < c) return a.da - 9 * S(Math.PI * q / c); if (q < f) return a.da + (s + oltre) * cubica((q - c) / (f - c)); return a.a + oltre * (1 - morbida((q - f) / (1 - f))); }
  // tutto quello che segue il gatto: strisce di velocità, onda all'arrivo, luce della perla
  function strisce(v) { const q = Math.min(1, (v - 260) / 600); if (q <= 0) return; x.lineCap = 'round'; for (let i = 0; i < 16; i++) { const z = .5 + (i * 7 % 5) / 8, X = ((i * .618) % 1) * W, L = (30 + 150 * z) * q, Y = H - ((y * PPM * z * 1.25 + i * 137) % (H + 240)) + 60; if (Math.abs(X - W / 2) < 44) continue; x.strokeStyle = rgb(penna.T.pen, .3 * q * z); x.lineWidth = 1 + z * 1.4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X, Y + L); x.stroke(); } x.lineWidth = 1.7; }
  function luci(gx, gy, dt) {
    if (perla) { perla += dt; const q = Math.min(1, perla / .5), k = 1 - Math.pow(1 - q, 3), R = Math.min(W * .62, 270) * k; x.save(); x.translate(gx, gy - 8); const g = x.createRadialGradient(0, 0, 10, 0, 0, R); g.addColorStop(0, 'rgba(255,244,214,.75)'); g.addColorStop(.5, 'rgba(255,214,190,.24)'); g.addColorStop(1, 'rgba(255,214,190,0)'); x.fillStyle = g; x.rotate(t * .12); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, l = i % 2 ? .09 : .16; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a - l) * R, S(a - l) * R); x.lineTo(Math.cos(a + l) * R, S(a + l) * R); x.fill(); } x.beginPath(); x.arc(0, 0, R, 0, 7); x.globalAlpha = .6; x.fill(); x.restore(); }
    if (!botta) return; botta.t += dt; const q = botta.t / botta.dur; if (q >= 1) { botta = null; return; } const e = 1 - Math.pow(1 - q, 3), oro = botta.f > 3;
    for (let i = 0; i <= (botta.f > 1 ? 1 : 0); i++) { const R = (46 + botta.f * 26) * e * (1 - i * .34); x.beginPath(); x.ellipse(gx, gy + 30, R + 18, (R + 18) * .34, 0, 0, 7); x.lineWidth = 3.4 * (1 - q) + .4; x.strokeStyle = rgb(oro ? [255, 220, 150] : penna.T.pen, .8 * (1 - q)); x.stroke(); }
    for (const p of botta.p) { const d = p.d * e, a = p.a, X = gx + Math.cos(a) * d, Y = gy + 4 + S(a) * d * .8 + 60 * q * q; x.globalAlpha = 1 - q * q; if (oro) { x.save(); x.translate(X, Y); x.rotate(p.a + t * 3); x.fillStyle = p.c; const z = p.r * (1 - q * .4); x.beginPath(); for (let k = 0; k < 8; k++) { const l = k % 2 ? z * .4 : z * 1.5; x.lineTo(Math.cos(k * Math.PI / 4) * l, S(k * Math.PI / 4) * l); } x.fill(); x.restore(); } x.globalAlpha = 1; } x.lineWidth = 1.7;
  }
  // la perla sale davanti al gatto e gli resta accanto
  function perlina(gx, gy, k) { if (!perla) return; const q = Math.max(0, Math.min(1, (perla - .18) / .55)); if (!q) return; const c = 1.9, e = 1 + (c + 1) * Math.pow(q - 1, 3) + c * Math.pow(q - 1, 2), X = gx + 44 * k, Y = gy + (58 - 66 * e + S(t * 1.8) * 3) * k, R = 13 * k * Math.max(.01, e), g = x.createRadialGradient(X - R * .35, Y - R * .4, R * .1, X, Y, R); g.addColorStop(0, '#fff'); g.addColorStop(.22, '#9fb4c4'); g.addColorStop(.6, '#3c4260'); g.addColorStop(1, '#1b1428'); x.fillStyle = g; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); x.lineWidth = 2; x.strokeStyle = '#ffe2b0'; x.stroke(); x.lineWidth = 1.7; }
  function sbuffo(X, Y, n) { for (let i = 0; i < n; i++) bolle.push({ x: X + (Math.random() - .5) * 60, y: Y + (Math.random() - .3) * 44, r: 1.6 + Math.random() * 6, v: 60 + Math.random() * 120 }); }
  /* ---------- un fotogramma ---------- */
  function quadro(dt) {
    t += dt; let v = 0;
    if (anim) { anim.q = Math.min(1, anim.q + dt / anim.dur); const q = anim.q, prima = y; y = anim.tuffo ? rotta(anim, q) : anim.da + (anim.a - anim.da) * cubica(q); v = dt ? (y - prima) / dt : 0; anim.su?.(y); if (q >= 1) { const f = anim.fine; anim = null; f?.(); } }
    const giuTesta = anim?.tuffo && anim.capo && anim.q > .26 / anim.dur && anim.q < Math.max(.6, 1 - .75 / anim.dur); { const h = 1 - Math.exp(-dt * 9); ang += ((giuTesta ? anim.lato * Math.PI * .93 : 0) - ang) * h; capo += ((giuTesta ? 1 : 0) - capo) * h; }
    const T = penna.T = tinta(y), g = x.createLinearGradient(0, 0, 0, H); x.setTransform(D, 0, 0, D, 0, 0); g.addColorStop(0, rgb(T.su)); g.addColorStop(1, rgb(T.giu)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const GY = H * alto, sy = m => GY + (m - y) * PPM; x.lineJoin = x.lineCap = 'round'; x.lineWidth = 1.7;
    // raggi di sole
    const sole = Math.max(0, 1 - y / 330); if (sole > 0) for (let i = 0; i < 5; i++) { const a = W * (.1 + i * .2) + S(t * .3 + i) * 14, l = H * 1.1; const r = x.createLinearGradient(0, 0, 0, l); r.addColorStop(0, `rgba(255,255,255,${.24 * sole})`); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + 26, 0); x.lineTo(a - 50, l); x.lineTo(a - 120, l); x.fill(); }
    // superficie: cielo, barca e onde
    const s0 = sy(0); if (s0 > -40) { x.fillStyle = '#ffe9c9'; x.fillRect(0, 0, W, Math.max(0, s0)); if (s0 > 0) { x.fillStyle = '#ff9a5c'; x.beginPath(); x.arc(W * .8, s0 - 58, 24, Math.PI, 0); x.arc(W * .8, s0 - 58, 24, 0, Math.PI); x.fill(); const bx = W * .5 + 10, by = s0 + S(t * 1.2) * 3; x.save(); x.translate(bx, by); x.rotate(S(t * 1.1) * .03); x.lineWidth = 1.9; x.strokeStyle = '#103e4a'; const z = (P, c, k = .2) => { penna.curva(P, k, 1); x.fillStyle = c; x.fill(); x.stroke(); }; z([[-6, -22], [-6, -78], [-3, -78], [-3, -22]], '#a9673a', 0); z([[0, -72], [38, -32], [0, -30]], '#fff6e4', .1); z([[-9, -68], [-36, -34], [-9, -30]], '#e8674a', .1); z([[-62, -18], [-46, 12], [44, 12], [62, -20], [30, -14], [-30, -13]], '#2c8a90', .1); penna.curva([[-56, -8], [0, -3], [57, -9]], .5); x.stroke(); x.restore(); }
      for (const [k, am, al] of [[0, 5, .55], [1, 4, 1]]) { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 8; i += 8) x.lineTo(i, s0 + k * 7 + S(i * .035 + t * (1.4 - k * .5) + k * 2) * am); x.lineTo(W, H); if (!k) { x.fillStyle = rgb(T.su, .75); x.fill(); } else { x.lineTo(W, H); x.fillStyle = g; x.fill(); } x.beginPath(); for (let i = 0; i <= W + 8; i += 8) x.lineTo(i, s0 + k * 7 + S(i * .035 + t * (1.4 - k * .5) + k * 2) * am); penna.a = al; penna.segna(); penna.a = 1; } }
    // neve marina
    const nv = Math.max(0, Math.min(1, (y - 150) / 500)); if (nv) { x.fillStyle = rgb(T.pen, .34 * nv); for (const n of neve) { const yy = ((n.y * H - (y * PPM + t * -9) * n.z) % H + H) % H; x.fillRect(n.x * W + S(t * .5 + n.y * 9) * 5, yy, n.r, n.r * (1 + Math.min(9, Math.abs(v) * .008 * n.z))); } }
    // fondo della fossa
    const fo = sy(FONDO); if (fo < H + 60) { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 12) x.lineTo(i, fo + 26 + S(i * .05) * 5 + S(i * .013) * 9); x.lineTo(W, H); x.fillStyle = rgb([14, 6, 20]); x.fill(); penna.segna(); }
    strisce(v); if (MARE.solo !== false && !MARE.gruppo) lampada(W / 2, GY, T.lu, 1);
    if (MARE.scala) righello(sy, T, s0);
    // creature
    const chiS = Math.min(1.25, W / 390);
    for (const k of chi) { const yy = sy(k.m); if (yy < -170 || yy > H + 170) continue; const largo = k.c.g, sc = k.k * chiS * Math.min(1, W * .46 / largo * (k.dietro ? 1.9 : 1)); x.save(); const amb = S(t * .35 + k.f) * 16; x.translate(W / 2 + k.x * W + (k.dietro ? 0 : amb * k.d * -1), yy + S(t * .6 + k.f) * 6); x.scale(sc * k.d, sc); x.lineWidth = 1.7 / Math.max(.75, sc); penna.a = k.dietro ? .9 : 1; k.c.f(penna, t + k.f); penna.a = 1; x.restore(); if (visti && Math.abs(yy - GY) < H * .42 && !visti.has(k.c.id)) { visti.add(k.c.id); nuovo?.(k.c); } }
    // bolle
    if (sub.length || v > 40) if (Math.random() < dt * (v > 40 ? 34 : 5) && sub.length) { const s = B.uno(sub); bolle.push({ x: s.gx + (Math.random() - .5) * 26, y: s.gy - 46 * s.k, r: 1.5 + Math.random() * 4, v: 46 + Math.random() * 50 }); }
    bolle = bolle.filter(b => b.y > -10 && (s0 < 0 || b.y > s0)); for (const b of bolle) { b.y -= (b.v + v * PPM) * dt; b.x += S(t * 4 + b.r) * .4; penna.cerchio(b.x, b.y, b.r, .75); }
    sub = MARE.gruppo ? MARE.gruppo.map(o => ({ v, ...o, gx: o.x * W, gy: sy(o.m) })) : MARE.solo === false ? [] : [{ gx: W / 2, gy: GY, k: Math.min(1.15, H / 640 + .25), v, triste: MARE.triste, ang, capo, sc: schiaccia() }]; for (const s of sub) s.tubo = Math.max(1, Math.min(H * 1.2, s.gy - s0 - 12 - 46 * s.k) / s.k);
    if (MARE.solo !== false && !MARE.gruppo) luci(W / 2, GY, dt);
    for (const s of sub) { if (s.gy < -120 || s.gy > H + 120) continue; if (s.k > .8 && s.gy > 0 && MARE.gruppo) lampada(s.gx, s.gy, T.lu * .5, .6); gatto(s.gx, s.gy, s.k, s); if (s.nome) etich(s); }
    if (sub.length && !MARE.gruppo) perlina(W / 2, GY, sub[0].k);
    MARE.sopra?.(x, W, H, GY, t, dt, penna);
  }
  const schiaccia = () => { if (anim?.tuffo) { const c = .26 / anim.dur; if (anim.q < c) return .13 * S(Math.PI * anim.q / c); } return botta && botta.t < .34 ? .16 * S(botta.t / .34 * Math.PI) * (1 - botta.t) : 0; };
  // metro sul bordo destro e cartelli delle profondità famose
  const POSTI = [[332, 'Record con le bombole'], [1000, 'Da qui è sempre notte'], [2250, 'Il tuffo di un capodoglio'], [3688, 'Profondità media degli oceani'], [3810, 'Il relitto del Titanic'], [5100, 'Il punto più profondo del Mediterraneo'], [6000, 'Cominciano le fosse'], [8336, 'Il pesce filmato più in basso'], [8849, 'Quanto è alto l\'Everest'], [10935, 'Il fondo del mare']];
  function righello(sy, T) {
    const a = Math.max(0, Math.floor((y - H / PPM) / 50) * 50), z = Math.min(FONDO, y + H / PPM); x.textAlign = 'right'; x.strokeStyle = rgb(T.pen, .55); x.lineWidth = 1.2; x.beginPath();
    for (let m = a; m <= z; m += 50) { const q = sy(m), l = m % 100 ? 7 : 14; x.moveTo(W, q); x.lineTo(W - l, q); } x.stroke(); x.fillStyle = rgb(T.pen, .75); x.font = '600 13px Piazzolla,serif'; for (let m = Math.ceil(a / 100) * 100; m <= z; m += 100) x.fillText(B.num(m), W - 19, sy(m) + 4);
    x.textAlign = 'left'; x.font = 'italic 600 14px Piazzolla,serif'; for (const [m, n] of POSTI) { const q = sy(m); if (q < 150 || q > H + 20) continue; x.strokeStyle = rgb(T.pen, .5); x.setLineDash([2, 5]); x.beginPath(); x.moveTo(0, q); x.lineTo(W - 60, q); x.stroke(); x.setLineDash([]); x.fillStyle = rgb(T.pen, .95); x.fillText(n + ', ' + B.num(m) + ' m', 14, q - 6); }
  }
  function etich(s) { x.font = '700 15px Piazzolla,serif'; x.textAlign = 'center'; const w = x.measureText(s.nome).width + 16, yy = s.gy + 56 * s.k; x.fillStyle = 'rgba(6,24,40,.78)'; x.beginPath(); x.roundRect ? x.roundRect(s.gx - w / 2, yy, w, 22, 11) : x.rect(s.gx - w / 2, yy, w, 22); x.fill(); x.fillStyle = '#fff'; x.fillText(s.nome, s.gx, yy + 16); }
  let nuovo = null;
  function giro(k) { gira = 0; if (fermo) return; const dt = Math.min(.05, (k - ult) / 1000 || .016); ult = k; misura(); if (W) quadro(dt); gira = requestAnimationFrame(giro); }
  const via = () => { if (!gira && !fermo) { ult = performance.now(); gira = requestAnimationFrame(giro); } };
  return {
    monta(c, o = {}) { cv = c; x = c.getContext('2d'); W = H = 0; const r = B.semi(5); if (!neve.length) neve = Array.from({ length: 70 }, () => ({ x: r(), y: r(), r: 1 + r() * 1.8, z: .5 + r() * .5 })); if (!chi.length) semina(o.seme || 11); via(); },
    semina, via, ferma() { fermo = true; cancelAnimationFrame(gira); gira = 0; }, riparti() { fermo = false; via(); },
    vai(m) { anim = null; y = m; bolle = []; botta = null; perla = 0; ang = capo = 0; }, get y() { return y; }, FONDO,
    scendi(m, dur, su, fine) { if (B.calmo()) dur = .3; anim = { da: y, a: m, q: 0, dur, su, fine }; perla = 0; }, // salta la fine se si tocca
    // la discesa di chi gioca da solo: capo = a testa in giù
    tuffa(m, dur, capo, su, fine) { if (B.calmo()) return this.scendi(m, .3, su, fine); botta = null; perla = 0; anim = { da: y, a: m, q: 0, dur, su, fine, tuffo: true, capo, lato: Math.random() < .5 ? 1 : -1 }; },
    // onda, bolle e, per le risposte più rare, scintille; con la perla anche la luce
    arrivo(f) { if (f === 5) perla = .001; if (B.calmo() || !W) return; const C = ['#ffe9b0', '#ffc76a', '#fff', '#ffb3a0']; botta = { f, t: 0, dur: .55 + f * .09, p: f > 3 ? Array.from({ length: f === 5 ? 30 : 16 }, (_, i) => ({ a: i * 2.4, d: (f === 5 ? 90 : 64) + Math.random() * 90, r: 3 + Math.random() * 4, c: C[i % 4] })) : [] }; sbuffo(W / 2, H * alto, 8 + f * 5); },
    sbuffo(fx, m, n = 12) { if (!B.calmo()) sbuffo(fx * W, H * alto + (m - y) * PPM, n); },
    salta() { if (anim) anim.q = Math.max(anim.q, .985); }, get muove() { return !!anim; },
    alto(v) { alto = v; }, incontri(set, f) { visti = set; nuovo = f; }, gruppo: null, solo: true, triste: false, scala: true, sopra: null, POSTI, PPM, get penna() { return `rgb(${tinta(y).pen.map(Math.round)})`; },
    passo(dt) { misura(); quadro(dt); },
    // una creatura ferma su un suo foglio (diario e regole)
    ritratto(c, k, m, tt = 1.2) { const z = c.getContext('2d'), w = c.clientWidth || 120, h = c.clientHeight || 90, px = Math.min(2, devicePixelRatio || 1), v0 = x; c.width = w * px; c.height = h * px; x = z; x.setTransform(px, 0, 0, px, 0, 0); const T = penna.T = tinta(m ?? (k.da + k.a) / 2); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, rgb(T.su)); g.addColorStop(1, rgb(T.giu)); x.fillStyle = g; x.fillRect(0, 0, w, h); penna.box = [99, 99, -99, -99]; x.save(); x.globalAlpha = 0; k.f(penna, tt); x.restore(); const q = penna.box; penna.box = null; const s = Math.min(w * .84 / (q[2] - q[0]), h * .8 / (q[3] - q[1])); x.translate(w / 2, h / 2); x.scale(s, s); x.translate(-(q[0] + q[2]) / 2, -(q[1] + q[3]) / 2); x.lineWidth = 1.6 / Math.min(1.4, Math.max(.6, s)); x.lineJoin = x.lineCap = 'round'; k.f(penna, tt); x = v0; },
    figura(c, f) { const z = c.getContext('2d'), w = c.clientWidth || 300, h = c.clientHeight || 170, px = Math.min(2, devicePixelRatio || 1), v0 = x, W0 = W, H0 = H; c.width = w * px; c.height = h * px; x = z; W = w; H = h; x.setTransform(px, 0, 0, px, 0, 0); x.lineJoin = x.lineCap = 'round'; f(x, w, h, { tinta: m => penna.T = tinta(m), sfondo(m, m2) { const a = tinta(m), b = tinta(m2 ?? m), g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, rgb(a.su)); g.addColorStop(1, rgb(b.giu)); x.fillStyle = g; x.fillRect(0, 0, w, h); penna.T = b; }, gatto, penna, crea: id => CREATURE.find(k => k.id === id).f }); x = v0; W = W0; H = H0; }
  };
})();
