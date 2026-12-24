"use strict";
/* Cose vive usate da piu' ambienti: animali che passeggiano, uccelli in volo, farfalle, lucciole, erba. */
const NOMI = 'Nino,Gina,Pippo,Lola,Oreste,Mimì,Tobia,Zoe,Ettore,Nuvola,Bruno,Perla,Gigi,Cloe,Rocco,Stella,Ugo,Dora,Leo,Viola,Carlo,Penny,Achille,Luna,Totò,Greta,Elio,Iris,Fausto,Mela,Olmo,Bice,Dante,Ninfa,Pino,Alba,Sandro,Tea,Ciro,Marta,Zeno,Rosa,Aldo,Fiamma,Milo,Emma,Otto,Lilla,Romeo,Brina,Vasco,Ambra,Teo,Gemma,Nello,Neve,Berto,Ortensia,Lapo,Pina'.split(',');
const nomeDi = i => NOMI[i % NOMI.length] + (i >= NOMI.length ? ' ' + ['II', 'III', 'IV', 'V'][min(3, floor(i / NOMI.length) - 1)] : '');
const FEMMINE = new Set('Gina,Lola,Mimì,Zoe,Nuvola,Perla,Cloe,Stella,Dora,Viola,Penny,Luna,Greta,Iris,Mela,Bice,Ninfa,Alba,Tea,Marta,Rosa,Fiamma,Emma,Lilla,Brina,Ambra,Gemma,Neve,Ortensia,Pina'.split(','));
const NOMI_F = [...FEMMINE], NOMI_M = NOMI.filter(n => !FEMMINE.has(n));
/* nome giusto per 'una tigre' o 'un panda' */
const nomePer = (i, che) => { const l = /^un[a']/.test(che) ? NOMI_F : NOMI_M; return l[(i * 7 + 3) % l.length]; };
const arrivo = n => FEMMINE.has(n.split(' ')[0]) ? 'È arrivata ' + n : 'È arrivato ' + n;

const PASSO = { tartaruga: 9, riccio: 13, elefante: 26, ippopotamo: 17, foca: 0, koala: 0, scimmia: 0, pavone: 0, gufo: 0, pappagallo: 0, scoiattolo: 0, pinguino: 17, coccodrillo: 15, coniglio: 34, volpe: 40 };
class Bestia {
  constructor(nome, x0, x1, y, s, seme) { const r = this.r = caso(seme); Object.assign(this, { nome, x0, x1, y, s, seme, x: r.tra(x0, x1), dir: r() < .5 ? 1 : -1, fase: r(), modo: 'fermo', fino: r.tra(1, 7) }); this.v = (PASSO[nome] ?? 25) * r.tra(.85, 1.1); this.notturno = 'volpe,gufo,riccio,gatto'.includes(nome); this.scegli(1); }
  scegli(primo) {
    const r = this.r, U = SPECIALI[this.nome], dorme = E.notte > .6 && !this.notturno && r() < .85 && !U;
    if (dorme) { this.modo = 'dorme'; this.fino = r.tra(30, 80); return; }
    const q = r(); if (this.v && q < .42) { this.modo = 'passo'; this.meta = r.tra(this.x0, this.x1); this.dir = this.meta > this.x ? 1 : -1; this.fino = 60; } else if (q < .72 && (!U || this.nome === 'fenicottero' || this.nome === 'struzzo') && !'gatto,leone,tigre,volpe,lupo,leopardo,leonessa'.includes(this.nome)) { this.modo = 'bruca'; this.fino = r.tra(5, 12); } else { this.modo = 'fermo'; this.fino = r.tra(4, 11); if (!primo && r() < .2) this.dir *= -1; }
  }
  passo(dt) {
    const b = (SPECIE[this.nome] || SPECIALI[this.nome]).s * this.s; this.fino -= dt;
    if (this.modo === 'passo') { const v = this.v * b * 1.5; this.x += this.dir * v * dt; this.fase += v * dt / (72 * b); if ((this.meta - this.x) * this.dir < 0) this.fino = 0; } else this.fase += dt * (this.modo === 'dorme' ? .16 : this.modo === 'bruca' ? .3 : .23);
    if (this.fino <= 0) this.scegli();
  }
  disegna(S, g) { animale(S, g, this.nome, this.x, this.y, { fase: this.fase, modo: this.modo, dir: this.dir, s: this.s }); }
}
/* stormo che ogni tanto attraversa il cielo */
const stormo = (g, t, o = {}) => {
  const { W, H } = E, per = o.ogni || 46, u = (t + (o.sfasa || 12)) % per / per, giro = floor((t + (o.sfasa || 12)) / per), n = o.n || 6; if (E.notte > .75 && !o.notte) return;
  const d = giro % 2 ? 1 : -1, X = d > 0 ? mix(-160, W * 1.9, u) : mix(W + 160, -W * .9, u), Y = H * (.12 + .16 * h1(giro + 3)) - sin(u * 4) * 26;
  g.strokeStyle = css(misto(cl('#3a3a48'), E.medio, .35), .85); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const k = (i + 1) >> 1, s = i % 2 ? 1 : -1, x = X - d * k * 24 - h1(i) * 9, y = Y + s * k * 12 + sin(t * .8 + i) * 4, a = sin(t * 7.5 + i * 1.3) * 5.5, z = o.z || 9; g.lineWidth = z * .2; g.beginPath(); g.moveTo(x - z, y - a); g.quadraticCurveTo(x - z * .4, y - 2.4, x, y); g.quadraticCurveTo(x + z * .4, y - 2.4, x + z, y - a); g.stroke(); }
};
const farfalle = (g, t, n, y0, y1, cols = ['#f0b64e', '#e98a6a', '#f6f0e0', '#8fb3d9', '#d99ac0']) => {
  if (E.notte > .5) return; const { W, H } = E;
  for (let i = 0; i < n; i++) { const x = W * (.5 + .5 * sin(t * .043 * (1 + h1(i)) + i * 2.1)) + sin(t * .7 + i * 3) * 40, y = H * mix(y0, y1, .5 + .5 * sin(t * .09 + i * 1.7)) + sin(t * 1.7 + i) * 14, a = .25 + .75 * abs(sin(t * 6.5 + i)), z = 6 + h1(i + 4) * 3; g.save(); g.translate(x, y); g.rotate(sin(t * .7 + i) * .4); g.fillStyle = C(cols[i % cols.length]); for (const q of [-1, 1]) { ell(g, q * z * .55 * a, -z * .35, z * .62 * a, z * .68, q * .5); ell(g, q * z * .42 * a, z * .4, z * .42 * a, z * .46, -q * .4); } g.fillStyle = C('#3b2f2c'); ell(g, 0, 0, .9, z * .6); g.restore(); }
};
const lucciole = (g, t, n, y0, y1, a = 1) => {
  const f = liscia(.45, .8, E.notte) * a; if (f <= 0) return; const { W, H } = E;
  for (let i = 0; i < n; i++) { const x = (h1(i) * W + sin(t * .21 + i * 2) * 60 + sin(t * .57 + i) * 18), y = H * mix(y0, y1, h1(i + 40)) + sin(t * .33 + i * 1.3) * 26, b = pow(max(0, sin(t * .9 + i * 2.4)), 2) * f; lucina(g, x, y, 17, '#ffe58a', b * .8); if (b > .3) { g.fillStyle = css('#fffbd8', b); g.beginPath(); g.arc(x, y, 1.5, 0, TAU); g.fill(); } }
};
const pulviscolo = (g, t, n, a = .5) => { const f = (1 - E.notte) * a; if (f < .03) return; const { W, H } = E; for (let i = 0; i < n; i++) { const x = (h1(i + 5) * W + t * (3 + h1(i) * 5)) % W, y = H * (.2 + .7 * h1(i + 8)) + sin(t * .3 + i) * 20; lucina(g, x, y, 3 + h1(i) * 4, '#fff2cf', f * (.4 + .6 * sin(t * .6 + i))); } };
/* prato a pennellate: piu' grandi davanti */
const prato = (g, y0, y1, r, n, cols, z0 = 2, z1 = 12) => { const { W } = E; for (let i = 0; i < n; i++) { const u = (i + r()) / n, y = mix(y0, y1, pow(u, 1.35)), z = mix(z0, z1, u); g.fillStyle = cols[floor(r() * cols.length)]; g.globalAlpha = .55; const x = r() * W, a = r.tra(-.45, .45); arto(g, [[x, y], [x + a * z * .5, y - z * .7], [x + a * z * 1.4, y - z * 1.5]], [z * .11, z * .09, .1]); } g.globalAlpha = 1; };
/* luce diversa per gli interni: tutto quello che si disegna dentro usa questo colore di luce */
const conLuce = (amb, fai) => { const a = E.amb, k = _ck; E.amb = amb; const id = amb.map(round).join(); _ck = conLuce.m.get(id) || new Map(); conLuce.m.set(id, _ck); if (conLuce.m.size > 12) conLuce.m.clear(); try { fai(); } finally { E.amb = a; _ck = k; } };
conLuce.m = new Map();
const luceStanza = (k = .66) => misto(E.amb, [255, 214, 168], k * liscia(.3, .8, E.notte));
/* Claude, il gatto arancione col collarino, acciambellato: largo circa 150 a s=1 */
const gattoAcciambellato = (g, x, y, s, t, o = {}) => {
  const b = sin(t * 1.15) * 1.6, c = o.c || '#dd8a45', sc = o.sc || '#b9652c', ch = o.ch || '#f9ead4';
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s); g.fillStyle = 'rgba(40,24,34,.2)'; ell(g, 2, 1, 78, 8);
  g.fillStyle = C(c); forma(g, [[-70, -14], [-62, -38 - b * .5], [-32, -56 - b], [8, -60 - b], [46, -48 - b], [70, -24], [66, -6], [30, 1], [-40, 1], [-64, -3]]);
  g.save(); curva(g, [[-70, -14], [-62, -38 - b * .5], [-32, -56 - b], [8, -60 - b], [46, -48 - b], [70, -24], [66, -6], [30, 1], [-40, 1], [-64, -3]]); g.clip(); g.fillStyle = C(sc, .75); for (let i = 0; i < 6; i++) { const a = -14 + i * 15; arto(g, [[a, -66 - b], [a + 7, -47 - b], [a + 4, -34 - b]], [2.4, 3, .4]); } g.fillStyle = sfuma(g, -30, 4, 'rgba(60,24,30,0)', 'rgba(60,24,30,.2)'); g.fillRect(-80, -40, 160, 50); g.restore();
  g.fillStyle = C(misto(c, sc, .18).map(round)); arto(g, [[66, -14], [46, -3], [6, -2], [-24, -4 + sin(t * .7) * .8]], [9, 9.6, 8.6, 6]); g.fillStyle = C(ch); ell(g, -26, -5 + sin(t * .7) * .8, 7, 5.6);
  g.save(); g.translate(-44, -23 - b * .35); g.rotate(.08);
  g.fillStyle = C(sc); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 23, -10); g.quadraticCurveTo(d * 24, -29, d * 18, -33); g.quadraticCurveTo(d * 7, -26, d * 4, -18); g.fill(); } g.fillStyle = C('#f0b9a0'); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 20, -14); g.quadraticCurveTo(d * 20, -25, d * 17, -28); g.quadraticCurveTo(d * 10, -23, d * 9, -18); g.fill(); }
  g.fillStyle = C(c); ell(g, 0, 0, 27, 21.5); g.fillStyle = C(ch); ell(g, 0, 9, 15, 10.5); g.fillStyle = C(sc); for (const d of [-6, 0, 6]) arto(g, [[d, -20], [d * .8, -11]], [1.8, .4]);
  g.strokeStyle = C('#5b3524'); g.lineWidth = 1.9; g.lineCap = 'round'; for (const d of [-11, 11]) { g.beginPath(); g.arc(d, -2, 4.6, .35, PI - .35); g.stroke(); } g.lineWidth = 1.2; g.beginPath(); g.moveTo(-4, 9.4); g.quadraticCurveTo(-2, 11.4, 0, 9); g.quadraticCurveTo(2, 11.4, 4, 9.4); g.stroke(); g.fillStyle = C('#d97b74'); ell(g, 0, 6.6, 2.6, 1.9);
  g.strokeStyle = 'rgba(255,250,240,.6)'; g.lineWidth = .8; for (const d of [-1, 1]) for (const q of [-2, 2]) { g.beginPath(); g.moveTo(d * 13, 7 + q * .6); g.lineTo(d * 32, 5 + q * 2); g.stroke(); }
  g.restore(); if (!o.nudo) { g.strokeStyle = C('#3f7f8c'); g.lineWidth = 4; g.beginPath(); g.arc(-42, -21, 27, .25, 1.15); g.stroke(); g.fillStyle = C('#f2c95c'); ell(g, -25, 0, 3.6); } g.restore();
};
/* acqua con riflesso di quello che c'e' sopra: righe chiare che tremano */
const luccichii = (g, t, x0, x1, y0, y1, n, c, a = .5, passo = 1) => { for (let i = 0; i < n; i++) { const u = pow(h1(i + 2), 1.5), y = mix(y0, y1, u), l = mix(8, 60, u) * (.6 + h1(i)), x = mix(x0, x1, h1(i + 70)) + sin(t * .4 + i) * 9 * passo, q = a * (.5 + .5 * sin(t * (.8 + h1(i + 5)) + i * 2)); if (q < .03) continue; g.fillStyle = css(c, q); g.beginPath(); g.ellipse(x, y, l, mix(.7, 2.6, u), 0, 0, TAU); g.fill(); } };
/* scia del sole o della luna sull'acqua */
const scia = (g, t, y0, y1, forte = 1) => { const giorno = E.e > -.1, x = giorno ? E.solex ?? E.W * .5 : E.W * .77, c = giorno ? misto('#ffcf96', '#fffbe9', clamp(E.e * 2.2)) : [226, 232, 255], a = (giorno ? .28 + .5 * E.oro : .4 * E.stelle) * forte; for (let i = 0; i < 46; i++) { const u = i / 46, y = mix(y0, y1, u * u * .92 + .012), w = mix(12, 90, u) * (.55 + .45 * sin(t * 1.3 + i * 1.7)), q = a * (.45 + .55 * sin(t * 1.9 + i * 2.6)) * (1 - u * .55); if (q > .02) { g.fillStyle = css(c, q); g.beginPath(); g.ellipse(x + sin(t * .9 + i) * mix(1, 14, u), y, w, mix(.8, 2.8, u), 0, 0, TAU); g.fill(); } } };
/* gatto seduto di spalle, che guarda fuori: alto circa 150 a s=1, piede nell'origine */
const gattoDiSpalle = (g, x, y, s, t, o = {}) => {
  const c = o.c || '#dd8a45', sc = o.sc || '#b9652c', b = sin(t * 1.2) * 1.2, or = pow(max(0, sin(t * .37)), 30) * .5;
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(20,12,24,.24)'; ell(g, 0, 1, 56, 7);
  const k = sin(t * .9) * 12; g.fillStyle = C(misto(c, sc, .3).map(round)); arto(g, [[34, -8], [66, -6], [84, -20], [92 + k * .5, -44 + k * .3]], [9, 8.4, 7.4, 5.4]);
  g.fillStyle = C(c); forma(g, [[0, -104 - b], [25, -90], [42, -46], [44, -12], [26, 1], [-26, 1], [-44, -12], [-42, -46], [-25, -90]]);
  g.save(); curva(g, [[0, -104 - b], [25, -90], [42, -46], [44, -12], [26, 1], [-26, 1], [-44, -12], [-42, -46], [-25, -90]]); g.clip(); g.fillStyle = C(sc, .72); if (!o.liscio) { for (let i = 0; i < 5; i++) for (const d of [-1, 1]) arto(g, [[d * 48, -76 + i * 16], [d * 26, -70 + i * 16], [d * 12, -66 + i * 16]], [4, 3.4, .4]); arto(g, [[0, -96], [0, -40], [0, -4]], [2.4, 4, 2]); } g.fillStyle = sfuma(g, -60, 0, 'rgba(50,24,40,0)', 'rgba(50,24,40,.22)'); g.fillRect(-50, -60, 100, 64); g.restore();
  g.save(); g.translate(0, -112 - b); g.rotate(sin(t * .21) * .1); for (const d of [-1, 1]) { g.save(); g.rotate(d * or * .3); g.fillStyle = C(sc); g.beginPath(); g.moveTo(d * 25, -6); g.quadraticCurveTo(d * 29, -30, d * 22, -39); g.quadraticCurveTo(d * 9, -30, d * 3, -19); g.fill(); g.restore(); } g.fillStyle = C(c); ell(g, 0, 0, 29, 25); if (!o.liscio) { g.fillStyle = C(sc, .72); for (const d of [-7, 0, 7]) arto(g, [[d, -23], [d * .7, -8]], [2.2, .4]); } g.restore();
  if (!o.nudo) { g.strokeStyle = C(o.col || '#3f7f8c'); g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-21, -92 - b); g.quadraticCurveTo(0, -84 - b, 21, -92 - b); g.stroke(); } g.restore();
};
/* gatto seduto di fronte */
const gattoSeduto = (g, x, y, s, t, o = {}) => {
  const c = o.c || '#dd8a45', sc = o.sc || '#b9652c', ch = o.ch || '#f9ead4', b = sin(t * 1.2 + x) * 1.2, chiude = (t + x) % 5.3 < .16, gu = sin(t * .3 + x) * 2.4;
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s); g.fillStyle = 'rgba(40,24,34,.2)'; ell(g, 0, 1, 50, 6);
  g.fillStyle = C(misto(c, sc, .3).map(round)); arto(g, [[28, -8], [54, -8], [62, -18 + sin(t * .8 + x) * 5]], [8, 7.4, 5.6]);
  g.fillStyle = C(c); const B = [[0, -92 - b], [20, -82], [36, -40], [36, -8], [20, 1], [-20, 1], [-36, -8], [-36, -40], [-20, -82]]; forma(g, B); g.save(); curva(g, B); g.clip(); if (!o.liscio) { g.fillStyle = C(sc, .7); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) arto(g, [[d * 40, -58 + i * 14], [d * 24, -53 + i * 14]], [3.6, .5]); } g.fillStyle = C(ch); ell(g, 0, -58, 15, 26); g.fillStyle = sfuma(g, -40, 0, 'rgba(50,24,40,0)', 'rgba(50,24,40,.16)'); g.fillRect(-40, -40, 80, 44); g.restore();
  g.fillStyle = C(o.zampe || c); for (const d of [-11, 11]) { arto(g, [[d, -44], [d, -8]], [8, 7.6]); } g.fillStyle = C(ch); for (const d of [-11, 11]) ell(g, d, -4, 10, 5.6);
  g.save(); g.translate(0, -104 - b); g.rotate(sin(t * .26 + x) * .08); for (const d of [-1, 1]) { g.fillStyle = C(o.orec || sc); g.beginPath(); g.moveTo(d * 27, -7); g.quadraticCurveTo(d * 31, -32, d * 24, -41); g.quadraticCurveTo(d * 9, -31, d * 3, -20); g.fill(); g.fillStyle = C('#f0b9a8'); g.beginPath(); g.moveTo(d * 24, -12); g.quadraticCurveTo(d * 26, -28, d * 22, -34); g.quadraticCurveTo(d * 13, -27, d * 9, -20); g.fill(); }
  g.fillStyle = C(c); ell(g, 0, 0, 31, 26); if (o.maschera) { g.fillStyle = C(o.maschera); ell(g, 0, 4, 20, 17); } if (o.mezza) { g.save(); g.beginPath(); g.ellipse(0, 0, 31, 26, 0, 0, TAU); g.clip(); g.fillStyle = C(o.mezza); g.fillRect(2, -30, 34, 32); g.fillStyle = C('#3c3336'); g.fillRect(-34, -30, 18, 24); g.restore(); } if (!o.maschera) { g.fillStyle = C(ch); ell(g, 0, 11, 14, 10); } if (!o.liscio) { g.fillStyle = C(sc, .72); for (const d of [-7, 0, 7]) arto(g, [[d, -24], [d * .8, -12]], [2, .4]); }
  for (const d of [-12, 12]) { if (chiude || o.sonno) { g.strokeStyle = C('#3a2a28'); g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(d, -3, 5, .3, PI - .3); g.stroke(); } else { g.fillStyle = C(o.occhi || '#9fb650'); ell(g, d, -1, 6.4, 7); g.fillStyle = '#1b1618'; ell(g, d + gu * .5, -1, 2.4 + E.notte * 1.8, 5.8); g.fillStyle = 'rgba(255,255,255,.9)'; ell(g, d + 2, -3.6, 1.6); } }
  g.fillStyle = C('#d97b74'); ell(g, 0, 7, 3, 2.1); g.strokeStyle = C('#4a3230'); g.lineWidth = 1.3; g.beginPath(); g.moveTo(-5, 11); g.quadraticCurveTo(-2.5, 13.6, 0, 10); g.quadraticCurveTo(2.5, 13.6, 5, 11); g.stroke(); g.strokeStyle = 'rgba(255,250,240,.65)'; g.lineWidth = .8; for (const d of [-1, 1]) for (const q of [-2, 2]) { g.beginPath(); g.moveTo(d * 13, 9 + q * .6); g.lineTo(d * 37, 7 + q * 2.2); g.stroke(); } g.restore();
  if (!o.nudo) { g.strokeStyle = C(o.col || '#3f7f8c'); g.lineWidth = 4.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-18, -80 - b); g.quadraticCurveTo(0, -71 - b, 18, -80 - b); g.stroke(); g.fillStyle = C('#f2c95c'); ell(g, 0, -71 - b, 4.2); } g.restore();
};
/* ---------- piccoli effetti quando si tocca qualcosa ---------- */
const FX = {
  l: [], scroscio: 0,
  metti(o) { if (this.l.length < 260) this.l.push({ e: 0, T: 1.6, vx: 0, vy: 0, g: 0, r: Math.random() * TAU, ...o }); },
  cuori(x, y, n = 5) { for (let i = 0; i < n; i++) this.metti({ k: 'cuore', x: x + (Math.random() - .5) * 44, y: y - Math.random() * 14, vy: -26 - Math.random() * 26, T: 1.7 + Math.random(), e: -i * .13, s: 6 + Math.random() * 6 }); },
  brilla(x, y, n = 6) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU; this.metti({ k: 'luce', x, y, vx: cos(a) * 34, vy: sin(a) * 34 - 12, T: 1.2, s: 9 }); } },
  petali(x, y, n) { for (let i = 0; i < n; i++) this.metti({ k: 'petalo', x: x + (Math.random() - .5) * 150, y: y + (Math.random() - .5) * 90, vx: 40 + Math.random() * 90, vy: -30 + Math.random() * 40, g: 26, T: 4 + Math.random() * 2, s: 5 }); },
  terra(x, y) { for (let i = 0; i < 9; i++) this.metti({ k: 'punto', c: '#6b4a34', x, y, vx: (Math.random() - .5) * 90, vy: -50 - Math.random() * 60, g: 260, T: .7, s: 2.6 }); },
  spruzzo(x, y) { for (let i = 0; i < 12; i++) this.metti({ k: 'punto', c: '#e6f6fa', x, y, vx: (Math.random() - .5) * 90, vy: -60 - Math.random() * 90, g: 300, T: .8, s: 2.3 }); },
  cerchio(x, y, sch = .3) { for (const e of [0, -.3]) this.metti({ k: 'cerchio', x, y, sch, e, T: 2.4 }); },
  scritta(x, y, testo) { this.metti({ k: 'testo', x, y, vy: -14, T: 2.6, testo }); },
  fiorellino(x, y) { this.metti({ k: 'fiore', x, y, T: 60, s: mix(4, 9, clamp((y / E.H - .6) / .4)), c: ['#f7efdc', '#f3b8b0', '#c9b6e0', '#f2d071'][floor(Math.random() * 4)] }); },
  cibo(x, y, s) { for (let i = 0; i < 5; i++) this.metti({ k: 'mela', x: x + (i - 2) * 9 * s, y: y - 2 - (i % 2) * 4 * s, T: 6.5, s: 5 * s, c: ['#d9573f', '#e88a3a', '#8fb850'][i % 3] }); },
  volo(x, y, n) { for (let i = 0; i < n; i++) this.metti({ k: 'uccello', x, y, vx: (Math.random() - .5) * 190, vy: -50 - Math.random() * 60, T: 5, s: 8 }); },
  disegna(g, t, dt) {
    if (this.scroscio > 0) { this.scroscio -= dt; g.globalAlpha = min(1, this.scroscio * .8); pioggia(g, t, 170, 1.5); g.globalAlpha = 1; }
    for (let i = this.l.length - 1; i >= 0; i--) {
      const p = this.l[i]; p.e += dt; if (p.e < 0) continue; if (p.e > p.T) { this.l.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; const u = p.e / p.T, a = min(1, (1 - u) * 3) * min(1, p.e * 7), s = p.s; g.save(); g.globalAlpha = a; g.translate(p.x, p.y);
      switch (p.k) {
        case 'cuore': { const z = s * (.6 + .4 * min(1, p.e * 5)) / 10; g.translate(sin(p.e * 3 + p.r) * 6, 0); g.scale(z, z); g.fillStyle = '#ef7a78'; g.beginPath(); g.moveTo(0, 9); g.bezierCurveTo(-16, -2, -9, -14, 0, -6); g.bezierCurveTo(9, -14, 16, -2, 0, 9); g.fill(); break; }
        case 'luce': lucina(g, 0, 0, s * 2, '#ffe3a0', 1); break;
        case 'petalo': g.rotate(p.r + p.e * 2); g.scale(1, .4 + .6 * abs(sin(p.e * 3 + p.r))); g.fillStyle = C('#f9d3db'); ell(g, 0, 0, s, s * .62); break;
        case 'punto': g.fillStyle = C(p.c); ell(g, 0, 0, s); break;
        case 'cerchio': g.strokeStyle = css(misto(E.basso, '#ffffff', .6), .6 * (1 - u)); g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 8 + u * 74, (8 + u * 74) * p.sch, 0, 0, TAU); g.stroke(); break;
        case 'testo': g.font = '500 21px Jost,sans-serif'; g.textAlign = 'center'; g.shadowColor = 'rgba(20,14,24,.6)'; g.shadowBlur = 8; g.fillStyle = '#fff'; g.fillText(p.testo, 0, 0); break;
        case 'nota': g.font = `400 ${22 + s * 3}px Jost,sans-serif`; g.fillStyle = '#fff6e4'; g.shadowColor = 'rgba(30,20,40,.5)'; g.shadowBlur = 5; g.fillText(s % 2 ? '♪' : '♫', sin(p.e * 4) * 5, 0); break;
        case 'foglia': g.rotate(p.r + sin(p.e * 2.4) * 1.1); g.fillStyle = C('#a9cc74'); ell(g, 0, 0, s, s * .26 * abs(cos(p.e * 2 + p.r)) + .4); break;
        case 'fiore': { const z = min(1, p.e * 2); fiore(g, 0, -s, s * z, p.c, { sch: .8 }); break; }
        case 'mela': g.fillStyle = C(p.c); ell(g, 0, 0, s, s * .9); g.fillStyle = 'rgba(255,255,255,.4)'; ell(g, -s * .3, -s * .3, s * .26); g.fillStyle = C('#5f7a3c'); g.fillRect(-.7, -s * 1.4, 1.4, s * .6); break;
        case 'uccello': { const w = sin(p.e * 16 + p.r) * 6; g.strokeStyle = C('#3a3a48'); g.lineWidth = 2; g.beginPath(); g.moveTo(-s, -w); g.quadraticCurveTo(-3, -2, 0, 0); g.quadraticCurveTo(3, -2, s, -w); g.stroke(); break; }
      }
      g.restore();
    }
  }
};
/* un animale che mangia: si ferma, abbassa la testa se puo', e ringrazia */
const sfama = b => { const U = SPECIALI[b.nome]; b.modo = !U || b.nome === 'fenicottero' || b.nome === 'struzzo' ? 'bruca' : 'fermo'; b.fino = 6; };
const toccaBestie = (B, x, y, dx = 0) => {
  let m = null; for (const b of B) { const A = SPECIE[b.nome] || SPECIALI[b.nome], k = A.s * b.s, l = max(26, (A.L ? A.L * 1.25 : 48) * k), h = max(40, (A.collo ? 150 + max(0, A.collo[0] - 60) : 150) * k); if (abs(x + dx - b.x) < l && y < b.y + 10 && y > b.y - h && (!m || b.y > m.y)) m = b; }
  if (!m) return false; const A = SPECIE[m.nome] || SPECIALI[m.nome], k = A.s * m.s; sfama(m); FX.cibo(m.x - dx + m.dir * (A.L ? A.L * 1.35 + 26 : 52) * k, m.y + 2, max(.7, m.s)); FX.cuori(m.x - dx, m.y - (A.collo ? 130 + max(0, A.collo[0] - 60) : 130) * k, 4); return true;
};
