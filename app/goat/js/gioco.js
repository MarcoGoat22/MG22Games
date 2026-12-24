// Motore: un tiro alla volta. T è il tiro in corso, P il portiere (guidato dai guanti), B il pallone.
let T = null, P = null, B = null, scossa = 0, zoom = { k: 1, a: 1, x: 0, y: 0 }, coriandoli = [], festaFolla = 0, orologio = 0;
const G0 = 9.8, rnd = (a, b) => a + Math.random() * (b - a), segno = v => v < 0 ? -1 : 1;
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- preparazione ---------- */
function inquadra() {
  const alto = H > W;
  if (!T) return;
  const { bx, bz } = T, d = Math.hypot(bx, bz), k = 7.5 / d;
  cam.x = bx * (1 + k); cam.z = bz * (1 + k); cam.y = 2.4; cam.yaw = Math.atan2(-bx, bz);
  const largo = T.tipo === 'punizione' ? .66 : .88;
  cam.f = Math.min(largo * W * (d + 7.5) / 7.32, H * (T.tipo === 'punizione' ? 1.62 : 1.3)); cam.cx = W / 2; cam.cy = H * (alto ? .37 : .36);
  // il pallone resta sopra i comandi in basso
  const by = cam.cy + cam.f * 2.4 / 7.5, max = H * (!alto ? .8 : T.tipo === 'punizione' ? .66 : .76); if (by > max) cam.y = 2.4 - (by - max) * 7.5 / cam.f;
  preparaSfondo();
}
/* c: { tipo, bx, bz, tira, porta, ioTiro, ioParo, d (0-1 bravura avversario), segreto, fine(esito) } */
function nuovoTiro(c) {
  T = { fase: 'attesa', t: 0, mira: null, forza: 0, effetto: 0, colpo: '', bx: 0, bz: 11, muro: [], passato: 0, sca: 1, modo: 'forza', ...c };
  const gg = Math.atan2(-T.bx, T.bz); T.giro = gg; T.av = [Math.sin(gg), -Math.cos(gg)]; T.de = [Math.cos(gg), Math.sin(gg)];
  B = { x: T.bx, y: .11, z: T.bz, rx: 0, rz: 0, vx: 0, vy: 0, vz: 0, modo: 'fermo', scia: [] };
  let base = 0;
  if (T.tipo === 'punizione') {
    const lato = Math.abs(T.bx) > 1.5 ? segno(T.bx) : T.latoMuro || 1, dx = lato * 2.1 - T.bx, dz = -T.bz, l = Math.hypot(dx, dz), n = T.uomini || 4; base = -lato * .55;
    for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * .5; T.muro.push({ x: T.bx + dx / l * 9.15 + T.de[0] * o, z: T.bz + dz / l * 9.15 + T.de[1] * o, alt: .96 + (i * 37 % 5) * .02, su: 0 }); }
  }
  if (T.tipo === 'punizione' && T.ioTiro && T.modo !== 'linea') T.mira = [segno(-base) * 2.6, 1.85];
  P = { x: base, y: 1.05, base, mx: base, my: 1.05, v: 0, vy: 0, rit: 0, pronto: 1, giu: 0 };
  zoom = { k: 1, a: 1, x: 0, y: 0 }; coriandoli = []; urto.t = 9; inquadra();
  if (!T.ioTiro && !T.segreto) T.attesa = 1.15;
}
const DIST = () => Math.hypot(T.bx, T.bz);
const VOLO = (p, pot) => T.tipo === 'punizione' ? DIST() / (lerp(15, 27.5, p) * (.93 + .09 * pot)) : lerp(.95, .43, p) / (.92 + .1 * pot);
const grav = () => T.tipo === 'punizione' ? 15 : G0;
function traiettoria(m, tf, c, colpo) { const g = grav(); return s => { let x = lerp(T.bx, m[0], s) + c * 4 * s * (1 - s); if (colpo === 'foglia') x += .3 * Math.sin(s * 13) * Math.sin(Math.PI * Math.min(1, s)); return [x, Math.max(.11, .11 + (m[1] - .11) * s + .5 * g * tf * tf * s * (1 - s)), T.bz * (1 - s)]; }; }
const curva = () => T.modo === 'linea' ? T.arco || 0 : T.effetto * 3.1 * DIST() / 22 * lerp(.75, 1.05, T.tira.eff);

/* ---------- il tiro parte ---------- */
function rincorsa() { T.fase = 'rincorsa'; T.t = 0; T.dur = T.tipo === 'bersaglio' ? .32 : T.ioTiro || T.segreto ? .85 : 1.15; }
function sbaglio() { // quanto si allarga il tiro
  const p = T.forza, pr = T.tira.pre, resp = T.modo === 'mira' ? .3 + 3 * (.5 + .5 * Math.cos((T.tp || 0) * 4.4)) : 1; return resp * (1.08 - pr) * .62 + Math.max(0, p - .86) * 5 + (T.tipo === 'punizione' ? .07 : 0);
}
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
function calcia() {
  Suono.di('calcio'); T.fase = 'volo'; T.t = 0; T.tc = orologio;
  if (T.ioTiro) {
    const s = sbaglio(), over = Math.max(0, T.forza - .86); T.m = [T.mira[0] + gauss() * s, Math.max(.13, T.mira[1] + gauss() * s * .7 + over * 5.5)];
    T.tf = VOLO(Math.min(1, T.forza), T.tira.pot); T.c = T.tipo === 'punizione' || T.modo === 'linea' ? curva() : 0;
    if (T.colpo) { T.m = [lerp(T.m[0], T.mira[0], .6), lerp(T.m[1], T.mira[1], .6)]; if (T.colpo === 'bomba') T.tf *= .74; if (T.colpo === 'giro') T.c += -segno(T.m[0] - T.bx * .2) * (T.tipo === 'punizione' ? .6 : 1.25); if (T.colpo === 'cucchiaio') { T.tf = T.tipo === 'punizione' ? T.tf * 1.15 : 1.02; T.m[1] = clamp(T.m[1], .9, 2.1); } }
    if (!T.vuota) portiereAI();
  } else if (!T.segreto) tiratoreAI();
  T.via = traiettoria(T.m, T.tf, T.c, T.colpo); B.modo = 'via'; B.s = 0;
  if (T.ioParo) T.sca = T.tipo === 'punizione' ? lerp(.85, 1.05, T.d) : lerp(.55, .77, T.d);
  for (const m of T.muro) m.vs = 2.3 + Math.random() * .3;
}
function portiereAI() {
  const d = T.d, pun = T.tipo === 'punizione', K = T.porta; P.v = (pun ? lerp(4.2, 5.4, d) : lerp(6, 7.5, d)) * lerp(.93, 1.05, K.sca); P.allungo = 3.02 + K.all * .17; P.presa = lerp(.4, .46, d);
  const X = clamp(T.m[0], -3.6, 3.6), Y = clamp(T.m[1], .15, 2.5), col = Math.abs(X) < 1.1 ? 0 : segno(X), ab = (T.memoria || []).slice(-4), freq = ab.filter(v => v === col).length / 4;
  let rumore = lerp(.42, .2, d); if (T.colpo === 'foglia') rumore = .85;
  if (pun) { P.rit = lerp(.36, .24, d) + rnd(-.12, .2) + (Math.abs(T.c) > 1 ? .04 : 0) + (T.colpo ? .12 : 0); P.v *= rnd(.86, 1.2); rumore += .22; P.mx = X + gauss() * rumore; P.my = Y + gauss() * rumore; return; }
  if (T.colpo === 'bomba') P.v *= .8; if (T.tf > .64 && T.colpo !== 'cucchiaio' && Math.random() < .5 + d * .4) P.ripensa = [X, Y];
  P.rit = -.05; let legge = lerp(.26, .5, d) + freq * .22; if (Math.abs(T.c) > .6) legge *= .8; if (T.colpo === 'giro') legge *= .3; if (T.colpo === 'cucchiaio') legge = .1;
  if (Math.random() < legge) { P.mx = X + gauss() * rumore; P.my = Y + gauss() * rumore; T.letto = 1; }
  else { const o = [-1, 0, 1].filter(v => v !== col), v = Math.random() < .22 && o.includes(0) ? 0 : o.filter(Boolean)[Math.random() * o.filter(Boolean).length | 0]; P.mx = v * rnd(2, 2.9); P.my = rnd(.35, 1.7); }
}
function sceltaAI() { // dove tira l'avversario, decisa prima della rincorsa: lo sguardo a volte lo tradisce
  const u = Math.random(), c = T.tipo === 'punizione' ? (Math.random() < .62 ? segno(P.base) * 1 : -segno(P.base)) : u < .45 ? -1 : u < .9 ? 1 : 0;
  T.lato = c; T.guarda = Math.random() < .74 ? c : -c;
}
function tiratoreAI() {
  const d = T.d, pun = T.tipo === 'punizione'; let c = T.lato; const off = P.x - P.base;
  if (Math.abs(off) > .55 && Math.random() < lerp(.45, .9, d)) c = -segno(off);
  let y = Math.random() < .56 ? rnd(.25, .8) : Math.random() < lerp(.3, .65, d) ? rnd(1.6, 2.15) : rnd(.8, 1.5), x = c * rnd(lerp(1.8, 2.5, d), lerp(2.9, 3.35, d)) + (c ? 0 : rnd(-.5, .5));
  if (Math.random() < .07) Math.random() < .5 ? x *= 1.22 : y = rnd(2.4, 2.9);
  T.tf = pun ? DIST() / lerp(21, 26, d) : lerp(.68, .5, d) + rnd(0, .07); T.c = pun ? -c * rnd(.6, 2.2) : 0;
  if (T.speciale) { T.colpo = T.tira.colpo; if (T.colpo === 'bomba') T.tf *= .82; if (T.colpo === 'giro') T.c = -c * (pun ? 2.2 : 1.1); if (T.colpo === 'cucchiaio' && !pun) { x = rnd(-.4, .4); y = 1.5; T.tf = .95; } }
  if (pun) { // passa sopra o accanto alla barriera
    for (let i = 0; i < 14; i++) { const v = traiettoria([x, y], T.tf, T.c); if (!colpitoMuro(v, .3)) break; y = Math.min(2.2, y + .12); T.c += -c * .15; T.tf *= 1.015; }
  }
  T.m = [x, y]; P.v = pun ? 5.7 : 7.7; P.rit = 0; P.presa = lerp(.52, .43, d); P.allungo = 3.3;
}
function colpitoMuro(v, su) { const c = T.muro[0]; if (!c) return null; for (let s = .2; s < .8; s += .01) { const p = v(s), d = (p[0] - T.bx) * T.av[0] + (p[2] - T.bz) * T.av[1], dm = (c.x - T.bx) * T.av[0] + (c.z - T.bz) * T.av[1]; if (d >= dm) { for (const m of T.muro) { const l = (p[0] - m.x) * T.de[0] + (p[2] - m.z) * T.de[1]; if (Math.abs(l) < .33 && p[1] < 1.8 * m.alt + (su ?? m.su) + .05 && p[1] > (su ?? m.su) - .02) return m; } return null; } } return null; }

/* ---------- passo ---------- */
function libera(p) { // dal binario alla fisica
  const s = Math.min(B.s, 1), e = .004, a = T.via(s - e), b = T.via(s), k = e * T.tf; Object.assign(B, { modo: 'libero', vx: (b[0] - a[0]) / k, vy: (b[1] - a[1]) / k, vz: (b[2] - a[2]) / k }, p);
}
function esito(tipo) {
  if (T.esito) return; T.esito = tipo; T.te = 0; const gol = tipo === 'gol';
  T.mia = T.ioTiro ? gol : T.ioParo ? !gol && tipo !== 'fuori' : gol; const bene = T.ioTiro ? gol : T.ioParo ? !gol : gol;
  Suono.di(tipo === 'gol' ? 'rete' : tipo === 'palo' ? 'legno' : tipo === 'parata' ? 'guanti' : 'calcio');
  Suono.di(bene || (T.segreto && gol) ? 'boato' : 'ohh'); festaFolla = bene ? 1 : .25; if (tipo === 'palo') trema = 1; scossa = gol ? .7 : .4;
  if (gol && !T.ioParo) { const a = T.tira.maglia; for (let i = 0; i < (calmo ? 0 : 70); i++) coriandoli.push({ x: rnd(0, W), y: rnd(-H * .5, 0), v: rnd(90, 210), a: rnd(0, 6), w: rnd(4, 8), c: [a[0], a[1], '#f0b84a', '#fff4e2'][i % 4] }); }
  T.durEsito = T.tipo === 'bersaglio' ? .55 : gol && !T.ioParo ? 2.7 : 1.75; T.grida?.(tipo);
}
function passo(dt) {
  T.t += dt;
  if (T.fase === 'attesa' && T.attesa !== undefined) { if (!T.lato && T.lato !== 0) sceltaAI(); if (T.t > T.attesa) { Suono.di('fischio'); rincorsa(); } }
  if (T.fase === 'rincorsa' && T.t >= T.dur) { if (T.segreto) { P.mx = T.segreto.gx; P.my = T.segreto.gy; P.v = 8; P.rit = -.05; P.presa = T.segreto.para ? 1.6 : .1; P.allungo = 3.4; T.m = T.segreto.m; T.tf = T.segreto.tf; T.c = 0; } calcia(); }
  if (T.esito) T.te += dt;
  // barriera
  for (const m of T.muro) if (m.vs !== undefined) { m.su += m.vs * dt; m.vs -= G0 * dt; if (m.su < 0) { m.su = 0; m.vs = 0; } }
  // portiere
  const inVolo = T.fase === 'volo';
  if (T.ioParo) {
    if (T.dito) { const lim = inVolo ? 3.45 : .95; P.mx = clamp(T.dito[0], P.base - (inVolo ? 9 : lim), P.base + (inVolo ? 9 : lim)); P.mx = clamp(P.mx, -3.45, 3.45); P.my = clamp(T.dito[1], .15, 2.5); }
    if (!inVolo) P.v = 3.4;
  }
  if (!P.preso && (T.ioParo || (inVolo && T.t > P.rit) || (T.fase === 'rincorsa' && P.rit < 0 && T.t > T.dur + P.rit)) && P.v && !(T.esito && T.te > .06)) {
    const tx = clamp(P.mx, -(P.allungo || 3.4), P.allungo || 3.4), dx = tx - P.x, dy = P.my - P.y, l = Math.hypot(dx, dy), k = Math.min(l, P.v * dt); if (l > .001) { P.x += dx / l * k; P.y += dy / l * k; }
  }
  if ((T.esito && T.te > .06) || (T.t > T.tf + .1 && inVolo)) { if (Math.abs(P.x - P.base) > .8 || P.y > 2) { P.vy -= G0 * dt * 1.2; P.y = Math.max(Math.abs(P.x - P.base) > .8 ? .16 : .95, P.y + P.vy * dt); } }
  if (P.ripensa && inVolo && T.t > .26) { [P.mx, P.my] = P.ripensa; P.ripensa = 0; }
  P.pronto = 1 - liscio((Math.hypot(P.x - P.base, P.y - 1.05) - .1) / .7);
  // pallone
  if (B.modo === 'via') {
    const n = 6; for (let i = 0; i < n && B.modo === 'via'; i++) {
      B.s += dt / n / T.tf; const p = T.via(B.s); B.x = p[0]; B.y = p[1]; B.z = p[2];
      if (T.muro.length && !T.passato) { const c = T.muro[0], d = (B.x - c.x) * T.av[0] + (B.z - c.z) * T.av[1]; if (d >= 0) { T.passato = 1; for (const m of T.muro) { const l = (B.x - m.x) * T.de[0] + (B.z - m.z) * T.de[1]; if (Math.abs(l) < .33 && B.y < 1.8 * m.alt + m.su + .05 && B.y > m.su - .02) { libera(); B.vx = B.vx * -.22 + rnd(-3, 3); B.vz *= -.25; B.vy = rnd(1, 4); esito('barriera'); break; } } } }
      if (B.modo === 'via' && !T.vuota && B.z <= .5 && B.z > .05) { if (tocca()) break; }
      if (B.modo === 'via' && B.z <= .07) { traversata(); break; }
    }
  } else if (B.modo === 'libero') {
    B.vy -= G0 * dt; B.x += B.vx * dt; B.y += B.vy * dt; B.z += B.vz * dt;
    if (B.y < .11) { B.y = .11; if (B.vy < -1) Suono.di; B.vy *= -.52; B.vx *= .8; B.vz *= .8; if (Math.abs(B.vy) < .5) B.vy = 0; }
    if (B.dentro) { const zr = -lerp(2, 1, clamp(B.y / TR)); if (B.z < zr + .1) { if (Math.abs(B.vz) > 2) { Object.assign(urto, { x: B.x, y: B.y, t: 0, f: clamp(Math.abs(B.vz) / 24, .25, 1) }); } B.z = zr + .1; B.vz *= -.06; B.vx *= .3; B.vy *= .4; } if (Math.abs(B.x) > PL - .12) { B.x = segno(B.x) * (PL - .12); B.vx *= -.2; } if (B.y > TR - .12) { B.y = TR - .12; B.vy *= -.2; } }
    else if (B.z < -7 && B.y < 1.1) { B.z = -7; B.vz *= -.3; }
  } else if (B.modo === 'preso') { B.x = P.x; B.y = P.y; B.z = .56; }
  const vv = B.modo === 'fermo' || B.modo === 'preso' ? 0 : B.modo === 'via' ? DIST() / T.tf : Math.hypot(B.vx, B.vz); B.rx -= vv * dt * (T.colpo === 'foglia' ? .12 : 1.1); B.rz += (T.c || 0) * dt * 5;
  if (B.modo === 'via' || (B.modo === 'libero' && vv > 6)) { B.scia.push([B.x, B.y, B.z]); if (B.scia.length > 16) B.scia.shift(); } else B.scia.shift();
  if (T.fase === 'volo' && !T.esito && T.t > T.tf + 1.2) esito('fuori');
  if (T.esito && T.te > T.durEsito && !T.finito) { T.finito = 1; const f = T.fine, e = T.esito; f(e); }
}
function tocca() {
  const dg = Math.hypot(P.x - B.x, P.y - B.y), j = ossaPortiere(P, .35, P.pronto), sg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((B.x - a[0]) * dx + (B.y - a[1]) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(a[0] + dx * t - B.x, a[1] + dy * t - B.y); };
  const corpo = Math.min(sg(j.b, j.testa) - .3, sg(j.aL, j.gL) - .16, sg(j.gL, j.pL) - .15, sg(j.aR, j.gR) - .16, sg(j.gR, j.pR) - .15, sg(j.sL, j.mL) - .15, sg(j.sR, j.mR) - .15);
  if (T.segreto ? !T.segreto.para || B.z > .4 : dg > P.presa && corpo > 0) return false;
  if (dg < .3 && T.tf > .46 && Math.random() < .55) { B.modo = 'preso'; P.preso = 0; T.bloccata = 1; }
  else { libera(); const f = segno(B.x - P.base || 1); B.vz = rnd(2.5, 6); B.vx = B.vx * .3 + f * rnd(2, 5); B.vy = rnd(.5, 3.5); }
  esito('parata'); return true;
}
function traversata() {
  const ax = Math.abs(B.x), px = ax - (PL + .06), py = B.y - (TR + .06), R = .19;
  libera({ z: .05 });
  if (T.bersagli) for (const b of T.bersagli) if (!b.preso && Math.hypot(b.x - B.x, b.y - B.y) < b.r + .06) { T.centrato = b; break; }
  const palo = Math.abs(px) < R && B.y < TR + .2, trav = Math.abs(py) < R && ax < PL + .15;
  if (palo || trav) {
    const dentro = palo ? px < -.05 : py < -.05; Suono.di('legno'); trema = 1;
    if (dentro) { B.dentro = 1; if (palo) B.vx = -segno(B.x) * Math.abs(B.vz) * .3; else B.vy = -4; T.colLegno = 1; esito('gol'); }
    else { B.vz *= -.45; B.z = .16; if (palo) B.vx = segno(B.x) * rnd(2, 5); else B.vy = rnd(2, 5); esito('palo'); }
    return;
  }
  if (ax < PL && B.y < TR) { B.dentro = 1; T.incrocio = ax > 2.75 && B.y > 1.65; esito('gol'); } else esito('fuori');
}

/* ---------- posa di chi tira ---------- */
function tiratore() {
  const c = T.tira, sin = c.sx, lato = sin ? 1 : -1, F = T.av, R = T.de, maxO = Math.min(1.5, .27 * W * 5.6 / cam.f);
  const largo = T.tipo === 'bersaglio' ? .5 : maxO, die = T.tipo === 'bersaglio' ? .9 : 2.1;
  const A = [T.bx + R[0] * lato * largo - F[0] * die, T.bz + R[1] * lato * largo - F[1] * die], Z = [T.bx + R[0] * lato * .27 - F[0] * .08, T.bz + R[1] * lato * .27 - F[1] * .08];
  let u = 0, posa, giro = T.giro, su = 0, x, z; const specc = p => sin ? specchio(p) : p;
  if (T.fase === 'attesa') posa = c.festa === 'siu' ? { ...POSE.largo, lf: 1 + Math.sin(orologio * 2) } : { ...POSE.fermo, lf: 3 + Math.sin(orologio * 2) };
  else if (T.fase === 'rincorsa') {
    const k = T.t / T.dur; u = k < .8 ? .86 * (k / .8) ** 1.35 : lerp(.86, 1, (k - .8) / .2); const pv = liscio(k / .16), cr = corsa(k * 11.5 + .8, .5 + .5 * k);
    posa = k < .76 ? misto(c.festa === 'siu' ? POSE.largo : POSE.fermo, cr, pv) : k < .9 ? misto(corsa(.76 * 11.5 + .8, .9), specc(POSE.carica), liscio((k - .76) / .14)) : misto(specc(POSE.carica), specc(POSE.colpo), (k - .9) / .1);
  } else {
    u = 1; const t = orologio - T.tc; posa = t < .16 ? misto(specc(POSE.colpo), specc(POSE.finito), esce(t / .16)) : misto(specc(POSE.finito), POSE.fermo, liscio((t - .22) / .35));
    if (T.esito && T.tipo !== 'bersaglio') {
      const e = T.te - .28;
      if (e > 0 && T.esito === 'gol') {
        if (c.festa === 'siu') {
          const s = clamp((e - .3) / .62); if (e < .3) posa = misto(posa, { ...POSE.fermo, lf: 16, gL: [40, 8, -40, 6], gR: [40, 8, -40, 6], aL: [-50, 20, -30, 12], aR: [-50, 20, -30, 12] }, liscio(e / .3));
          else { posa = s < .5 ? misto({ ...POSE.fermo, lf: 16, gL: [40, 8, -40, 6], gR: [40, 8, -40, 6], aL: [-50, 20, -30, 12], aR: [-50, 20, -30, 12] }, POSE.salto, esce(s * 2)) : misto(POSE.salto, POSE.siu, esce((s - .5) * 2)); su = Math.sin(Math.PI * s) * .62; giro += Math.PI * liscio(s) * lato * -1; if (s >= 1 && !T.siu) { T.siu = 1; scossa = 1; T.urlo?.('SIUUU!'); Suono.di('boato'); } }
        } else { const s = liscio(e / .45); giro += Math.PI * s * lato * -1; posa = misto(posa, POSE[c.festa], liscio((e - .15) / .35)); su = c.festa === 'pugno' ? Math.abs(Math.sin(Math.max(0, e - .4) * 6)) * .3 : 0; if (c.festa === 'aereo') posa = { ...posa, ls: Math.sin(e * 5) * 13 }; }
      } else if (e > 0) posa = misto(posa, POSE.triste, liscio(e / .5));
    }
  }
  x = lerp(A[0], Z[0], u); z = lerp(A[1], Z[1], u); if (T.esito === 'gol' && T.te > .28 && T.tipo !== 'bersaglio') { const s = liscio((T.te - .28) / .6); x += R[0] * lato * .25 * s; z += R[1] * lato * .25 * s; }
  const j = ossa({ ...posa, su: posa.su + su }, x, z, giro, c.alt || 1); j.guarda = T.ioParo && T.fase === 'rincorsa' ? (T.guarda || 0) * .75 * liscio((T.t / T.dur - .1) / .3) : 0; return [j, x, z];
}

/* ---------- quadro ---------- */
function disegna(dt) {
  q.setTransform(D, 0, 0, D, 0, 0); q.clearRect(0, 0, W, H);
  zoom.k += (zoom.a - zoom.k) * Math.min(1, dt * 5); scossa *= Math.exp(-dt * 7);
  const sx = calmo ? 0 : Math.sin(orologio * 71) * scossa * 7, sy = calmo ? 0 : Math.cos(orologio * 59) * scossa * 6;
  q.translate(zoom.x + sx, zoom.y + sy); q.scale(zoom.k, zoom.k); q.translate(-zoom.x, -zoom.y);
  q.drawImage(sfondo, 0, 0, W, H);
  festaFolla = Math.max(0, festaFolla - dt * .42); const hf = Math.min(H, cam.cy + H * .16);
  folla.forEach((f, i) => { const y = calmo ? 0 : -Math.abs(Math.sin(orologio * 8.5 + i * 1.6)) * festaFolla * cam.f / 27 * .32 - (Math.sin(orologio * 1.7 + i * 2) + 1) * .35; q.drawImage(f, 0, 0, f.width, hf * D, 0, y, W, hf); });
  if (lampi.length && Math.random() < .05 + festaFolla * .5) { const l = lampi[Math.random() * lampi.length | 0]; q.globalAlpha = .85; q.fillStyle = '#fff'; q.beginPath(); q.arc(l[0], l[1], 1.6, 0, TAU); q.fill(); alone(q, l[0], l[1], 13, 'rgba(255,255,255,.7)'); q.globalAlpha = 1; }
  if (!T) return casaScena(dt);
  trema = Math.max(0, trema - dt * 2.4); urto.t += dt;
  rete(q); if (T.bersagli) bersagli(); if (B.z < 0) palla(); pali(q);
  if (T.tipo !== 'punizione' || Math.abs(T.bx) < 4) { ombra(q, 5.6, -1, .5); capra(q, 5.6, -1, 1.25, orologio, festaFolla > .3 && !calmo ? 1 : 0); }
  if (!T.vuota) { const j = ossaPortiere(P, .35, P.pronto, 1, orologio); ombra(q, j.b[0], .35, .5); persona(q, j, T.porta.v); }
  if (T.guida === 'svela') zone();
  const cose = []; if (T.guida && T.guida !== 'svela') cose.push([97, zone]); for (const m of T.muro) cose.push([m.z, () => { ombra(q, m.x, m.z, .32); persona(q, ossa({ ...POSE.barriera, su: m.su, hp: m.su ? 6 : -6 }, m.x, m.z, T.giro + Math.PI, m.alt), T.muroV); }]);
  const [j, x, z] = tiratore(); if (B.z >= 0) cose.push([B.z, palla]);
  if (T.tratto && (T.premuto || T.fase === 'rincorsa')) cose.push([98, segnoLinea]);
  if (T.fase === 'attesa' && T.ioTiro && T.mira) cose.push([99, mirino]); // sempre sopra a tutti
  cose.push([z, () => { ombra(q, x, z, .38); persona(q, j, { ...T.tira, gioia: T.esito === 'gol' && !!T.te && T.te > .6 }); }]);
  cose.sort((a, b) => a[0] - b[0]).forEach(c => c[1]());
  if (T.esito === 'gol' && T.te > .75 && T.tipo !== 'bersaglio' && !T.ioParo && !calmo) { const p = pro(x, 1.15, z); zoom.x = p[0]; zoom.y = p[1]; zoom.a = 1.24; }
  q.setTransform(D, 0, 0, D, 0, 0);
  for (const c of coriandoli) { c.y += c.v * dt; c.a += dt * 5; q.save(); q.translate(c.x + Math.sin(c.a) * 12, c.y); q.rotate(c.a); q.scale(1, Math.cos(c.a * 1.7)); q.fillStyle = c.c; q.fillRect(-c.w / 2, -c.w * .8, c.w, c.w * 1.6); q.restore(); }
}
function palla() {
  const g = B; ombra(q, g.x, g.z, .17 + g.y * .03, clamp(1 - g.y * .22, .3, 1));
  if (g.scia.length > 2) { q.lineCap = 'round'; for (let i = 1; i < g.scia.length; i++) { const a = pro(...g.scia[i - 1]), b = pro(...g.scia[i]), k = i / g.scia.length; q.strokeStyle = T.colpo ? `rgba(255,200,80,${k * .7})` : `rgba(255,255,255,${k * .42})`; q.lineWidth = b[2] * .24 * k; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); } }
  pallone(q, g.x, g.y, g.z, g.rx, g.rz);
}
// la linea tracciata col dito diventa tiro: dove finisce dà il lato, la velocità l'altezza, la pancia l'effetto
function leggiLinea() {
  const t = T.tratto, a = t[0], b = t[t.length - 1], pb = pro(T.bx, .1, T.bz), pp = pro(0, 0, 0), L = Math.max(60, pb[1] - pp[1]); let lun = 0; for (let i = 1; i < t.length; i++) lun += Math.hypot(t[i].x - t[i - 1].x, t[i].y - t[i - 1].y);
  if (a.y - b.y < L * .3) { T.mira = null; return; }
  let sx = b.x; const y0 = pp[1]; if (b.y > y0) { const c = t[Math.max(0, t.length - 5)], dy = c.y - b.y; sx = dy > 4 ? b.x + clamp((b.x - c.x) / dy, -2, 2) * (b.y - y0) : b.x + (b.x - a.x) / (a.y - b.y) * (b.y - y0); }
  const v = lun / L / Math.max(.04, (b.t - a.t) / 1000), u = Math.log(v / 1.3) / Math.log(10 / 1.3), h = u < 1 ? lerp(.22, 2.12, Math.max(0, u)) : 2.12 + (u - 1) * 2.2;
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy); let pan = 0; for (const p of t) { const d = ((p.x - a.x) * -dy + (p.y - a.y) * dx) / l; if (Math.abs(d) > Math.abs(pan)) pan = d; }
  const m = pan / (cam.f / (DIST() * .5 + 7.5)), lim = T.tipo === 'punizione' ? 3.4 : 1.4; T.arco = Math.abs(m) < .12 ? 0 : clamp(m * (T.tipo === 'punizione' ? 1.5 : 1) * lerp(.85, 1.1, T.tira.eff), -lim, lim);
  T.mira = [clamp(suPorta(sx, y0)[0], -PL - .9, PL + .9), Math.min(3.2, h)];
}
function segnoLinea() {
  const t = T.tratto, a = T.fase === 'rincorsa' ? clamp(1 - T.t / .4) : 1; if (t.length < 2 || !a) return; q.lineCap = q.lineJoin = 'round'; q.globalAlpha = a;
  for (const [c, w] of [['rgba(44,34,51,.7)', 11], [T.mira ? T.mira[1] > TR - .1 ? '#ff6a5c' : '#ffd670' : '#fff4e2', 6]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); t.forEach((p, i) => i ? q.lineTo(p.x, p.y) : q.moveTo(p.x, p.y)); q.stroke(); } q.globalAlpha = 1;
}
function mirino() {
  const [x, y] = T.mira, k = cam.f / DIST() * .62, s = sbaglio();
  if (T.tipo === 'punizione') { const v = traiettoria(T.mira, VOLO(.75, T.tira.pot), curva(), T.colpo === 'foglia' ? '' : T.colpo), hit = colpitoMuro(v, .25); for (let i = 1; i < 26; i++) { const p = pro(...v(i / 26)), a = i < 17 ? .95 : lerp(.95, .15, (i - 17) / 9); q.fillStyle = hit && i > 6 ? `rgba(255,120,100,${a})` : `rgba(255,244,226,${a})`; q.beginPath(); q.arc(p[0], p[1], Math.max(1.7, p[2] * .045), 0, TAU); q.fill(); } }
  const p = pro(x, y, 0), r = Math.max(11, k * (.2 + s)), alto = y > TR - .1, col = T.modo === 'linea' ? alto ? '#ff6a5c' : '#7be39b' : T.modo === 'mira' ? s < .13 && T.premuto ? '#7be39b' : '#fff4e2' : T.forza > .86 ? '#ff6a5c' : T.forza > .6 ? '#7be39b' : '#fff4e2';
  for (const [c, w] of [['rgba(44,34,51,.75)', 6], [col, 3]]) { q.strokeStyle = c; q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(p[0], p[1], r, 0, TAU); for (let a = 0; a < 4; a++) { const u = a * Math.PI / 2, X = Math.cos(u), Y = Math.sin(u); q.moveTo(p[0] + X * (r - 4), p[1] + Y * (r - 4)); q.lineTo(p[0] + X * (r + 6), p[1] + Y * (r + 6)); } q.stroke(); }
  q.fillStyle = col; q.beginPath(); q.arc(p[0], p[1], 2.6, 0, TAU); q.fill();
}
function bersagli() {
  for (const b of T.bersagli) {
    const p = pro(b.x, b.y, -.02), k = p[2] * b.r;
    if (b.preso) { const t = (orologio - b.preso) / .5; if (t < 1) for (let i = 0; i < 9; i++) { const a = i * .7, d = k * (.4 + t * 2.2); q.globalAlpha = 1 - t; q.fillStyle = i % 2 ? '#c4122f' : '#fff4e2'; q.beginPath(); q.arc(p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d + t * t * k, k * .22 * (1 - t * .5), 0, TAU); q.fill(); } q.globalAlpha = 1; if (t < 1.4) { q.font = `800 ${Math.max(20, k * 1.1)}px "Saira Extra Condensed",sans-serif`; q.textAlign = 'center'; q.lineWidth = 5; q.strokeStyle = '#2c2233'; q.fillStyle = '#ffd670'; q.strokeText('+' + b.p, p[0], p[1] - t * k); q.fillText('+' + b.p, p[0], p[1] - t * k); } continue; }
    const e = esce((orologio - b.nato) / .3), w = pro(b.x, TR, -.02); q.strokeStyle = 'rgba(44,34,51,.5)'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(w[0], w[1]); q.lineTo(p[0], p[1] - k); q.stroke();
    q.fillStyle = '#2c2233'; q.beginPath(); q.arc(p[0], p[1], k * e + 1.5, 0, TAU); q.fill(); ['#c4122f', '#fff4e2', '#c4122f', '#ffd670'].forEach((c, i) => { q.fillStyle = c; q.beginPath(); q.arc(p[0], p[1], k * e * (1 - i * .26), 0, TAU); q.fill(); });
  }
}
// zone da toccare nella sfida in due
const ZONE = [[-1, 1], [0, 1], [1, 1], [-1, 0], [0, 0], [1, 0]];
const zonaDi = (x, y) => Math.abs(x) > PL + .5 || y > TR + .5 || y < -.6 ? null : [x < -PL / 3 ? -1 : x > PL / 3 ? 1 : 0, y > TR / 2 ? 1 : 0];
function zone() {
  // T.guida: tira | para | svela. scelte = aree toccate, oro = casella d'oro, spie = aree escluse
  const w = PL * 2 / 3, l = 1 + Math.sin(orologio * 4) * .2, gu = T.guida;
  for (const z of ZONE) {
    const [c, r] = z, k = c + ',' + r, x = c * w, a = pro(x - w / 2 + .06, r * TR / 2 + .05, 0), b = pro(x + w / 2 - .06, (r + 1) * TR / 2 - .05, 0), W1 = b[0] - a[0], H1 = a[1] - b[1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, sel = (T.scelte || []).includes(k), oro = G.oro === k, no = (T.spie || []).includes(k);
    if (gu === 'svela' && !sel && !oro) continue;
    q.fillStyle = no ? 'rgba(44,34,51,.72)' : sel ? gu === 'tira' ? 'rgba(196,18,47,.8)' : 'rgba(13,107,63,.62)' : oro ? `rgba(240,184,74,${.62 * l})` : `rgba(44,34,51,${.34 * l})`; q.strokeStyle = oro ? '#ffd670' : 'rgba(255,244,226,.92)'; q.lineWidth = sel ? 4 : 2; q.beginPath(); q.roundRect(a[0], b[1], W1, H1, 7); q.fill(); q.stroke();
    if (sel && gu !== 'tira') { guanto(mx, my, H1 * .36); continue; }
    if (gu === 'svela') continue;
    const f = Math.min(34, H1 * .62); q.font = `800 ${f}px "Saira Extra Condensed",sans-serif`; q.textAlign = 'center'; q.lineWidth = f * .16; q.lineJoin = 'round'; q.strokeStyle = '#2c2233'; q.fillStyle = oro ? '#ffe9b0' : '#fff4e2'; const s = no ? 'NO' : String(valeZona(z)); q.strokeText(s, mx, my + f * .34); q.fillText(s, mx, my + f * .34);
  }
}
const valeZona = ([c, r]) => (c ? 2 : 1) + r + (G.oro === c + ',' + r ? 2 : 0);
function guanto(x, y, k) {
  q.save(); q.translate(x, y); q.scale(k, k); q.lineJoin = 'round'; const p = new Path2D(); p.roundRect(-.55, -.25, 1.1, .85, .2); for (let i = 0; i < 4; i++) p.roundRect(-.55 + i * .28, -.95 + (i % 3 ? 0 : .12), .26, .95, .13); p.roundRect(.42, -.2, .46, .28, .14); p.roundRect(-.42, .55, .84, .36, .08);
  q.lineWidth = .24; q.strokeStyle = '#2c2233'; q.stroke(p); q.fillStyle = '#fff4e2'; q.fill(p); q.fillStyle = '#c4122f'; q.fillRect(-.42, .58, .84, .3); q.restore();
}

/* ---------- la copertina ---------- */
const casaT = { t: 0, area: null };
function inquadraCasa() {
  const m = document.querySelector('#casa').getBoundingClientRect(), alto = W <= H, a = casaT.area = alto ? { x: 0, w: W, y: 0, h: m.top } : { x: 0, w: m.left, y: 0, h: H };
  const fig = a.h * (alto ? .64 : .66), pm = fig / 1.92, piedi = a.h * (alto ? .955 : .93); cam.x = 0; cam.y = 1.2; cam.z = 17; cam.yaw = 0; cam.f = pm * 4.6; cam.cx = a.x + a.w * .5; cam.cy = piedi - pm * 1.2;
  preparaSfondo();
}
function casaScena(dt) {
  casaT.t += dt; const a = casaT.area, t = casaT.t, C = camp('cr7'), pm = cam.f / 4.6, hx = W <= H ? -.3 : -.12;
  urto.t = 9; rete(q); pali(q);
  // titolo dietro di lui
  const e = esce(t / .6), fam = '"Saira Extra Condensed","Arial Narrow",sans-serif'; q.font = `800 100px ${fam}`; const l1 = q.measureText('RONALDO').width, f1 = Math.min((a.w - 34) / l1 * 100, a.h * (W <= H ? .26 : .3)), y0 = (W <= H ? 58 : Math.max(24, a.h * .05)) + f1 * .74;
  q.save(); q.translate(a.x + a.w / 2, y0 + (1 - e) * 24); q.globalAlpha = e; q.textAlign = 'center'; q.lineJoin = 'round';
  const riga = (s, y, f, c, x = 0) => { q.font = `800 ${f}px ${fam}`; q.lineWidth = f * .07; q.strokeStyle = '#2c2233'; q.strokeText(s, x, y + f * .035); q.fillStyle = c; q.fillText(s, x, y); };
  riga('RONALDO', 0, f1, '#fff4e2'); const f2 = f1 * .84, vuoto = Math.max(pm * .4, f2 * .3); q.font = `800 ${f2}px ${fam}`; const tx = pm * hx; q.textAlign = 'right'; riga('the', f1 * .84, f2, '#ffd670', tx - vuoto / 2); q.textAlign = 'left'; riga('GOAT', f1 * .84, f2, '#ffd670', tx + vuoto / 2); q.restore();
  const k = clamp((t - .35) / .75), s = clamp((k - .2) / .8); let posa, giro, su = Math.sin(Math.PI * s) * .55;
  if (s <= 0) posa = misto(POSE.fermo, { ...POSE.fermo, lf: 16, gL: [40, 8, -40, 6], gR: [40, 8, -40, 6], aL: [-50, 20, -30, 12], aR: [-50, 20, -30, 12] }, k / .2); else posa = s < .5 ? misto(POSE.fermo, POSE.salto, esce(s * 2)) : misto(POSE.salto, POSE.siu, esce((s - .5) * 2));
  giro = Math.PI * liscio(s); if (calmo) { posa = POSE.siu; giro = Math.PI; su = 0; } if (s >= 1 && !casaT.boom) { casaT.boom = 1; if (!calmo) scossa = .9; festaFolla = 1; }
  if (s >= 1) posa = { ...posa, lf: posa.lf + Math.sin(t * 2.2) * 1.3 };
  const gx = Math.min(1.28, a.w / pm * .5 - .56); ombra(q, gx, 11.9, .42); capra(q, gx, 11.9, W <= H ? .88 : .98, t, festaFolla > .2 && !calmo ? .7 : 0);
  ombra(q, hx, 12.4, .5); persona(q, ossa({ ...posa, su }, hx, 12.4, giro, 1), { ...vesti(C), gioia: s > .6 });
}
// ritratto per le carte
function ritratto(c, v, larg, alt) {
  const o = { ...cam }, dpr = Math.min(2, devicePixelRatio || 1), g = c.getContext('2d'); c.width = larg * dpr; c.height = alt * dpr; g.scale(dpr, dpr);
  Object.assign(cam, { x: 0, y: 1.42, z: 4, yaw: 0, f: alt * 4 / .86, cx: larg / 2, cy: alt * .56 });
  persona(g, ossa({ ...POSE.fermo, hp: 4 }, 0, 0, Math.PI - .32, 1), { ...v, gioia: false }); Object.assign(cam, o);
}

/* ---------- giro del motore ---------- */
let ultimo = 0, fermo = false;
function quadro(ms) {
  requestAnimationFrame(quadro); let dt = Math.min(.05, (ms - ultimo) / 1000 || 0); ultimo = ms; if (fermo || !sfondo) return;
  avanza(dt);
}
function avanza(dt) {
  const sc = T && T.fase === 'volo' && !T.esito ? T.sca : 1; let r = dt * sc; orologio += r;
  if (T && T.fase === 'attesa' && T.premuto) { T.tp += dt; if (T.modo === 'forza') { const u = T.tp / 1.05, v = u % 2; T.forza = .22 + .78 * (v < 1 ? v : 2 - v); } }
  if (T) { while (r > 1e-6) { const h = Math.min(r, 1 / 90); passo(h); r -= h; if (!T) break; } }
  disegna(dt); if (T) aggiornaForza(); giroModo?.(dt);
}
let giroModo = null;
function misura() { const w = innerWidth, h = innerHeight; if (w === W && h === H && sfondo) return; W = w; H = h; D = Math.min(2, devicePixelRatio || 1); tela.width = W * D; tela.height = H * D; T ? inquadra() : inquadraCasa(); }
addEventListener('resize', () => { clearTimeout(misura.t); misura.t = setTimeout(misura, 90); });
document.addEventListener('visibilitychange', () => { fermo = document.hidden; Suono.pausa(fermo); });
