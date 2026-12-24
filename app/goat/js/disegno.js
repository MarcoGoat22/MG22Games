// Camera, stadio, porta, rete, pallone. Metri veri: la linea di porta è z = 0, il campo va verso z positivo.
const tela = document.querySelector('#campo'), q = tela.getContext('2d');
let W = 0, H = 0, D = 1;
const cam = { x: 0, y: 2.4, z: 18.5, yaw: 0, f: 800, cx: 0, cy: 0 };
const TAU = Math.PI * 2, RAD = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const liscio = t => (t = clamp(t), t * t * (3 - 2 * t)), esce = t => 1 - (1 - clamp(t)) ** 3;
const PL = 3.66, TR = 2.44; // mezza porta, traversa

/* ---------- camera ---------- */
const occhio = p => { const dx = p[0] - cam.x, dz = cam.z - p[2], c = Math.cos(cam.yaw), s = Math.sin(cam.yaw); return [dx * c - dz * s, p[1] - cam.y, dz * c + dx * s]; };
const sch = e => [cam.cx + cam.f * e[0] / e[2], cam.cy - cam.f * e[1] / e[2], cam.f / e[2]];
const pro = (x, y, z) => { const e = occhio([x, y, z]); if (e[2] < .25) e[2] = .25; return sch(e); };
// dallo schermo al piano della porta
function suPorta(sx, sy) {
  const a = (sx - cam.cx) / cam.f, c = Math.cos(cam.yaw), s = Math.sin(cam.yaw), t = cam.z / Math.max(.05, c - a * s);
  return [cam.x + t * (a * c + s), cam.y - (sy - cam.cy) / cam.f * t];
}
// poligono 3D tagliato davanti alla camera
function poli(g, pp, col) {
  const e = pp.map(occhio), o = [];
  for (let i = 0; i < e.length; i++) {
    const a = e[i], b = e[(i + 1) % e.length], N = .3;
    if (a[2] >= N) o.push(a);
    if ((a[2] >= N) !== (b[2] >= N)) { const t = (N - a[2]) / (b[2] - a[2]); o.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), N]); }
  }
  if (o.length < 3) return;
  g.beginPath(); for (const p of o) { const k = sch(p); g.lineTo(k[0], k[1]); } g.closePath(); g.fillStyle = col; g.fill();
}

/* ---------- luoghi ---------- */
const LUOGHI = {
  tramonto: { cielo: ['#5d4a78', '#c9727a', '#f3a873', '#fbd9a0'], erba: ['#5f9a4a', '#558f43'], tribuna: '#6d4a5a', buio: '#4a3350', luce: 'rgba(255,190,120,.20)', ombra: 'rgba(38,40,60,.34)', linee: '#fff3df', tetto: '#54395a', faro: .5 },
  notte: { cielo: ['#131a36', '#1f2b52', '#34467a', '#5a6ea0'], erba: ['#3f8f56', '#37844e'], tribuna: '#2e3a63', buio: '#1c2546', luce: 'rgba(220,235,255,.12)', ombra: 'rgba(8,20,40,.4)', linee: '#f6fbff', tetto: '#182040', faro: 1 },
  giorno: { cielo: ['#4f9fd4', '#83c1e4', '#b9def0', '#e6f3f2'], erba: ['#6fb04e', '#65a646'], tribuna: '#8a97a6', buio: '#66717f', luce: 'rgba(255,255,230,.12)', ombra: 'rgba(20,50,40,.32)', linee: '#ffffff', tetto: '#e8ecee', faro: 0 },
  mare: { cielo: ['#5fb0d2', '#93cfe0', '#cbe8e4', '#fbeccb'], erba: ['#86ab58', '#7da150'], luce: 'rgba(255,240,200,.14)', ombra: 'rgba(50,60,40,.32)', linee: '#fffdf2', faro: 0 }
};
let luogo = 'tramonto', tifo = ['#c4122f', '#0d6b3f', '#f4ead8'], sfondo = null, folla = [], follaY = [0, 0], lampi = [];
let semeN = 1; const cas = () => { semeN = (semeN * 16807) % 2147483647; return semeN / 2147483647; };
const nuova = () => { const c = document.createElement('canvas'); c.width = tela.width; c.height = tela.height; const g = c.getContext('2d'); g.scale(D, D); return [c, g]; };
const CARTELLI = [['IL SOLITO', '#5d3a28', '#f7dcae'], ['SIUUU', '#c4122f', '#ffffff'], ['LA FORCHETTA DI CLAUDE', '#f3e4c8', '#4b2d5f'], ['MONTESILVANO', '#1f6f8b', '#ffffff'], ['FINESTRE', '#f0b25a', '#4a2f20'], ['FOCOLARE', '#2c3d5c', '#f5cf8c']];

function preparaSfondo() {
  semeN = 77; const L = LUOGHI[luogo], [c, g] = nuova(); sfondo = c; lampi = [];
  const hz = cam.cy;
  let s = g.createLinearGradient(0, Math.min(0, hz - H * .5), 0, hz); L.cielo.forEach((k, i) => s.addColorStop(i / 3, k)); g.fillStyle = s; g.fillRect(0, 0, W, H);
  // nuvole sottili
  if (luogo !== 'notte') for (let i = 0; i < 9; i++) { const x = cas() * W, y = hz * (.08 + cas() * .6), w = W * (.1 + cas() * .25); g.fillStyle = luogo === 'tramonto' ? 'rgba(255,214,190,.16)' : 'rgba(255,255,255,.38)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + (k - 2) * w * .2, y - (2 - Math.abs(k - 2)) * 3, w * .2, 5 + (2 - Math.abs(k - 2)) * 3, 0, 0, TAU); g.fill(); } }
  else for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${.15 + cas() * .5})`; g.fillRect(cas() * W, cas() * hz * .75, 1.3, 1.3); }
  // prato
  const [fa, fb] = nuova(), [fc, fd] = nuova(); folla = [fa, fc]; const strati = [fb, fd];
  if (luogo === 'mare') spiaggia(g, strati, L); else tribune(g, strati, L);
  poli(g, [[-90, 0, luogo === 'mare' ? -7.2 : -8], [90, 0, luogo === 'mare' ? -7.2 : -8], [90, 0, 60], [-90, 0, 60]], L.erba[0]);
  for (let z = -8, i = 0; z < 50; z += 4.1, i++) if (i % 2) poli(g, [[-90, 0, z], [90, 0, z], [90, 0, z + 4.1], [-90, 0, z + 4.1]], L.erba[1]);
  // luce radente e profondità
  s = g.createLinearGradient(0, hz, 0, H); s.addColorStop(0, L.luce); s.addColorStop(.35, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(10,30,30,.26)'); g.fillStyle = s; g.fillRect(0, hz, W, H - hz);
  // fili d'erba vicini
  for (let i = 0; i < 900; i++) { const z = cam.z - 2 - cas() * 14, p = pro(cam.x + (cas() - .5) * 14, 0, z); if (p[1] > H + 9 || p[0] < 0 || p[0] > W) continue; g.strokeStyle = i % 2 ? 'rgba(255,255,200,.10)' : 'rgba(10,50,20,.13)'; g.lineWidth = 1; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + 1.5, p[1] - p[2] * .035); g.stroke(); }
  if (luogo === 'mare') { for (const [x, z, r] of [[0, .6, 2.6], [0, 11, 1.1]]) for (let i = 5; i--;) { const p = []; for (let a = 0; a < TAU; a += .3) p.push([x + Math.cos(a) * r * (1 - i * .16), 0, z + Math.sin(a) * r * .5 * (1 - i * .16)]); poli(g, p, 'rgba(205,178,118,.2)'); } }
  // righe
  const riga = (x1, z1, x2, z2, w = .12) => { const l = Math.hypot(x2 - x1, z2 - z1), nx = -(z2 - z1) / l * w / 2, nz = (x2 - x1) / l * w / 2; poli(g, [[x1 + nx, 0, z1 + nz], [x2 + nx, 0, z2 + nz], [x2 - nx, 0, z2 - nz], [x1 - nx, 0, z1 - nz]], L.linee); };
  g.globalAlpha = .9;
  riga(-34, 0, 34, 0);
  for (const [a, b] of [[20.16, 16.5], [9.16, 5.5]]) { riga(-a, 0, -a, b); riga(a, 0, a, b); riga(-a, b, a, b); }
  riga(-34, 0, -34, 60); riga(34, 0, 34, 60);
  { let u; for (let a = 37; a <= 143; a += 5.3) { const v = [Math.cos(a * RAD) * 9.15, 11 + Math.sin(a * RAD) * 9.15]; if (u) riga(u[0], u[1], v[0], v[1]); u = v; } }
  { const p = []; for (let a = 0; a < TAU; a += .5) p.push([Math.cos(a) * .13, 0, 11 + Math.sin(a) * .13]); poli(g, p, L.linee); }
  g.globalAlpha = 1;
  // ombra dentro la porta
  poli(g, [[-PL, 0, 0], [PL, 0, 0], [PL, 0, -2], [-PL, 0, -2]], 'rgba(10,30,20,.14)');
  // fari
  if (L.faro) for (const x of [-34, 34]) { const p = pro(x, 19, -24); alone(g, p[0], p[1], Math.min(W, H) * .32, `rgba(255,248,225,${.5 * L.faro})`); }
}
function alone(g, x, y, r, col) { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, col); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); }

function cartelloni(g, z, lato) {
  const lung = 9;
  for (let i = -8; i < 8; i++) {
    const [t, a, b] = CARTELLI[((i % 6) + 6) % 6], P = (u, y) => lato ? [lato * 40, y, z + (u) * lung] : [(u - .5) * lung, y, z];
    poli(g, [P(i, 0), P(i + .985, 0), P(i + .985, .95), P(i, .95)], a);
    if (!lato) { const m = occhio(P(i + .5, .3)); if (m[2] < 1) continue; const p = sch(m), l = pro(...P(i, .3)), r = pro(...P(i + .985, .3)); g.save(); g.transform((r[0] - l[0]) / lung, (r[1] - l[1]) / lung, 0, p[2], p[0], p[1]); g.scale(.01, .01); g.font = '800 62px "Saira Extra Condensed",sans-serif'; g.textAlign = 'center'; g.fillStyle = b; g.fillText(t, 0, 0, 780); g.restore(); }
  }
}
function tribune(g, strati, L) {
  const col = [...tifo, tifo[0], '#f3e7d6', '#e9c9a4', '#d9dde2', '#3a3a48'], pel = ['#e8bd98', '#d9a27a', '#9a6a48', '#f0cfb4'];
  const spalti = (P, u0, u1) => {
    const lastra = (k0, k1, base, tinta) => poli(g, [P(u0, base(k0)[0], base(k0)[1]), P(u1, base(k0)[0], base(k0)[1]), P(u1, base(k1)[0], base(k1)[1]), P(u0, base(k1)[0], base(k1)[1])], tinta);
    const A = k => [1.1 + k * .42, k * .8], B = k => [7.6 + k * .5, 11.5 + k * .75];
    lastra(12, 0, B, L.buio); lastra(0, 12, A, L.tribuna);
    poli(g, [P(u0, 6.2, 9.8), P(u1, 6.2, 9.8), P(u1, 7.7, 11.3), P(u0, 7.7, 11.3)], L.tetto);
    lastra(0, 11, B, L.tribuna);
    for (const [R, n] of [[B, 11], [A, 12]]) for (let k = n - 1; k >= 0; k--) for (let u = u0; u < u1; u += .62) {
      if (cas() < .06) continue;
      const [y, d] = R(k), w = P(u + (k % 2) * .3 + cas() * .16, y, d), e = occhio(w); if (e[2] < 6) continue;
      const p = sch(e); if (p[0] < -8 || p[0] > W + 8 || p[1] < -30) continue;
      const s = p[2], G = strati[cas() < .5 ? 0 : 1], c = col[cas() * col.length | 0];
      G.fillStyle = c; G.beginPath(); G.roundRect(p[0] - s * .24, p[1] - s * .62, s * .48, s * .8, s * .16); G.fill();
      if (cas() < .22) { G.strokeStyle = c; G.lineWidth = s * .12; G.beginPath(); G.moveTo(p[0] - s * .2, p[1] - s * .5); G.lineTo(p[0] - s * .3, p[1] - s * 1.02); G.moveTo(p[0] + s * .2, p[1] - s * .5); G.lineTo(p[0] + s * .3, p[1] - s * 1.02); G.stroke(); }
      G.fillStyle = pel[cas() * 4 | 0]; G.beginPath(); G.arc(p[0], p[1] - s * .78, s * .17, 0, TAU); G.fill();
      if (cas() < .05) lampi.push([p[0], p[1] - s * .6]);
    }
    // tetto
    poli(g, [P(u0, 15, 21), P(u1, 15, 21), P(u1, 16.4, 9), P(u0, 16.4, 9)], L.tetto);
    poli(g, [P(u0, 16.4, 9), P(u1, 16.4, 9), P(u1, 17, 9), P(u0, 17, 9)], luogo === 'giorno' ? '#ffffff' : '#efe0d2');
    if (L.faro) for (let u = u0 + 3; u < u1; u += 6) { const e = occhio(P(u, 16.2, 9)); if (e[2] < 8) continue; const p = sch(e); if (p[0] < -40 || p[0] > W + 40) continue; alone(g, p[0], p[1], p[2] * 2.6, `rgba(255,246,220,${.34 + .4 * L.faro})`); g.fillStyle = '#fffdf2'; g.fillRect(p[0] - p[2] * .9, p[1] - p[2] * .16, p[2] * 1.8, p[2] * .32); }
  };
  for (const l of [-1, 1]) spalti((u, y, d) => [l * (42 + d), y, u], -14, 34);
  for (const l of [-1, 1]) cartelloni(g, -8, l);
  spalti((u, y, d) => [u, y, -9.5 - d], -41, 41);
  for (const G of strati) { G.globalCompositeOperation = 'source-atop'; const s = G.createLinearGradient(0, cam.cy - H * .4, 0, cam.cy); s.addColorStop(0, L.tribuna); s.addColorStop(1, L.buio); G.globalAlpha = luogo === 'giorno' ? .3 : .46; G.fillStyle = s; G.fillRect(0, 0, W, H); G.globalAlpha = 1; G.globalCompositeOperation = 'source-over'; }
  cartelloni(g, -8.4, 0);
}
function spiaggia(g, strati, L) {
  const hz = cam.cy, m = z => pro(0, 0, z)[1];
  const s = g.createLinearGradient(0, hz, 0, m(-26)); s.addColorStop(0, '#3f93ae'); s.addColorStop(1, '#7cc6c4'); g.fillStyle = s; g.fillRect(0, hz, W, H - hz);
  g.strokeStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 46; i++) { const y = lerp(hz + 1, m(-26), cas() ** .8), x = cas() * W, w = 6 + (y - hz) * 1.4; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); }
  // una vela e la costa
  { const x = W * .73, k = Math.min(W, H) * .045; g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(x, hz - k); g.quadraticCurveTo(x + k * .6, hz - k * .4, x + k * .5, hz + 1); g.lineTo(x, hz + 1); g.fill(); g.fillStyle = '#c4122f'; g.beginPath(); g.moveTo(x - 2, hz - k * .85); g.lineTo(x - k * .35, hz + 1); g.lineTo(x - 2, hz + 1); g.fill(); g.fillStyle = '#5b3a2a'; g.fillRect(x - k * .4, hz + 1, k, k * .13); }
  poli(g, [[-200, 0, -30], [200, 0, -30], [200, 0, -7], [-200, 0, -7]], '#f0d9a6');
  poli(g, [[-200, 0, -30], [200, 0, -30], [200, 0, -28.6], [-200, 0, -28.6]], '#fbf3df');
  // ombrelloni in fila
  const oc = ['#c4122f', '#fff6e2', '#1f6f8b', '#f0b25a'];
  for (const z of [-24, -17]) for (let x = -40; x <= 40; x += 4.6) { const a = pro(x, 0, z), b = pro(x, 2.3, z), r = a[2] * 1.35; if (a[0] < -r || a[0] > W + r) continue; g.strokeStyle = '#9b7a55'; g.lineWidth = a[2] * .07; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); const c = oc[Math.abs(Math.round(x / 4.6) + (z === -17 ? 1 : 0)) % 4]; g.fillStyle = c; g.beginPath(); g.moveTo(b[0] - r, b[1] + r * .42); g.quadraticCurveTo(b[0] - r * .7, b[1] - r * .3, b[0], b[1] - r * .34); g.quadraticCurveTo(b[0] + r * .7, b[1] - r * .3, b[0] + r, b[1] + r * .42); g.closePath(); g.fill(); g.fillStyle = 'rgba(60,30,30,.12)'; g.beginPath(); g.moveTo(b[0] + r * .2, b[1] + r * .42); g.quadraticCurveTo(b[0] + r * .2, b[1] - r * .1, b[0], b[1] - r * .34); g.quadraticCurveTo(b[0] + r * .7, b[1] - r * .3, b[0] + r, b[1] + r * .42); g.fill(); }
  // pini marittimi
  for (const [x, z, h] of [[-13, -11, 9], [-19, -14, 11], [14.5, -11, 10], [22, -13, 8.5], [-29, -12, 10], [32, -13, 11]]) { const a = pro(x, 0, z), b = pro(x + .6, h * .72, z), k = a[2]; g.strokeStyle = '#7b553b'; g.lineCap = 'round'; g.lineWidth = k * .42; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(a[0] - k * .5, (a[1] + b[1]) / 2, b[0], b[1]); g.stroke(); g.lineWidth = k * .2; g.beginPath(); g.moveTo(b[0], b[1] + k * 1.2); g.lineTo(b[0] - k * 1.9, b[1] - k * .7); g.moveTo(b[0], b[1] + k * .8); g.lineTo(b[0] + k * 1.9, b[1] - k * .7); g.stroke(); for (const [ox, oy, rx, c] of [[0, -.6, 3.6, '#3f6f45'], [-1.6, -1.2, 2.2, '#4e8350'], [1.5, -1.3, 2.3, '#4e8350'], [0, -1.8, 2.1, '#649a5b']]) { g.fillStyle = c; g.beginPath(); g.ellipse(b[0] + ox * k, b[1] + oy * k, rx * k, k * .85, 0, 0, TAU); g.fill(); } }
  // muretto con gli amici seduti
  poli(g, [[-60, 0, -7.4], [60, 0, -7.4], [60, .8, -7.4], [-60, .8, -7.4]], '#efe6d4'); poli(g, [[-60, .8, -7.4], [60, .8, -7.4], [60, .92, -7.6], [-60, .92, -7.6]], '#fffaf0');
  const col = [...tifo, '#f0b25a', '#1f6f8b', '#fff6e2'], pel = ['#e8bd98', '#d9a27a', '#9a6a48'];
  for (let x = -24; x < 24; x += 1.15) { if (cas() < .42 || Math.abs(x) < 1.2) continue; const p = pro(x, .9, -7.4), k = p[2], G = strati[cas() * 2 | 0]; G.fillStyle = col[cas() * col.length | 0]; G.beginPath(); G.roundRect(p[0] - k * .22, p[1] - k * .62, k * .44, k * .66, k * .14); G.fill(); G.fillStyle = '#3f4a63'; G.fillRect(p[0] - k * .2, p[1] - k * .02, k * .16, k * .5); G.fillRect(p[0] + k * .04, p[1] - k * .02, k * .16, k * .5); G.fillStyle = pel[cas() * 3 | 0]; G.beginPath(); G.arc(p[0], p[1] - k * .8, k * .16, 0, TAU); G.fill(); G.fillStyle = ['#2a1c15', '#6b4327', '#d9b36a'][cas() * 3 | 0]; G.beginPath(); G.arc(p[0], p[1] - k * .84, k * .165, Math.PI, TAU); G.fill(); }
}

/* ---------- porta e rete ---------- */
const urto = { x: 0, y: 0, t: 9, f: 0, parte: 'dietro' };
const spinta = (x, y) => { const d = ((x - urto.x) ** 2 + (y - urto.y) ** 2) / 1.5; return urto.f * Math.exp(-d) * Math.exp(-urto.t * 2.4) * Math.cos(Math.max(0, urto.t - .08) * 11); };
function rete(g) {
  g.lineWidth = Math.max(.6, cam.f / cam.z * .012); g.strokeStyle = luogo === 'mare' ? 'rgba(255,255,255,.62)' : 'rgba(255,255,255,.5)';
  const dietro = (x, y) => { const z = -lerp(2, 1, y / TR) - spinta(x, y) * .8; return pro(x, y, z); };
  g.beginPath();
  const linea = (f, n) => { for (let i = 0; i <= n; i++) { const p = f(i / n); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } };
  for (let i = 0; i <= 24; i++) linea(t => dietro(lerp(-PL, PL, i / 24), t * TR), 7);
  for (let i = 0; i <= 8; i++) linea(t => dietro(lerp(-PL, PL, t), i / 8 * TR), 16);
  for (const l of [-PL, PL]) { for (let i = 0; i <= 8; i++) { const y = i / 8 * TR; linea(t => pro(l, y, -t * lerp(2, 1, i / 8)), 1); } for (let i = 1; i < 5; i++) linea(t => pro(l, t * TR, -i / 5 * lerp(2, 1, t)), 1); }
  for (let i = 0; i <= 24; i++) linea(t => pro(lerp(-PL, PL, i / 24), TR, -t), 1);
  g.stroke();
}
let trema = 0; // il palo vibra dopo un legno
function pali(g) {
  const k = cam.f / cam.z, o = trema * Math.sin(performance.now() / 14) * .04;
  const P = [pro(-PL - .06, 0, 0), pro(-PL - .06, TR + .06 + o, 0), pro(PL + .06, TR + .06 + o, 0), pro(PL + .06, 0, 0)];
  const tr = (w, c, dx = 0, dy = 0) => { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0] + dx, p[1] + dy) : g.moveTo(p[0] + dx, p[1] + dy)); g.stroke(); };
  g.lineJoin = 'round'; g.lineCap = 'butt'; tr(k * .17, 'rgba(70,60,80,.55)'); tr(k * .13, '#f1eee8'); tr(k * .045, '#ffffff', -k * .025, -k * .025);
}

/* ---------- pallone ---------- */
const PEN = (() => { const f = (1 + 5 ** .5) / 2, o = []; for (const a of [-1, 1]) for (const b of [-f, f]) o.push([0, a, b], [a, b, 0], [b, 0, a]); return o.map(v => v.map(x => x / Math.hypot(1, f))); })();
const RP = .14;
function pallone(g, x, y, z, rx, rz, alfa = 1) {
  const p = pro(x, y, z), r = p[2] * RP; g.save(); g.globalAlpha = alfa; g.translate(p[0], p[1]);
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = '#fdfcf8'; g.fill(); g.save(); g.clip();
  const ca = Math.cos(rx), sa = Math.sin(rx), cb = Math.cos(rz), sb = Math.sin(rz); g.fillStyle = '#2b2733';
  for (const v of PEN) { const Y = v[1] * ca - v[2] * sa, Z0 = v[1] * sa + v[2] * ca, X = v[0] * cb - Z0 * sb, Z = v[0] * sb + Z0 * cb; if (Z < -.1) continue; const a = Math.atan2(Y, X), d = Math.hypot(X, Y); g.save(); g.rotate(a); g.translate(d * r, 0); g.scale(Math.max(.15, Z), 1); g.beginPath(); for (let i = 0; i < 5; i++) g.lineTo(Math.cos(i * TAU / 5) * r * .33, Math.sin(i * TAU / 5) * r * .33); g.closePath(); g.fill(); g.restore(); }
  const s = g.createRadialGradient(-r * .35, -r * .45, r * .2, 0, 0, r * 1.15); s.addColorStop(0, 'rgba(255,255,255,.35)'); s.addColorStop(.55, 'rgba(60,40,70,.02)'); s.addColorStop(1, 'rgba(50,35,70,.5)'); g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore();
  g.lineWidth = Math.max(.7, r * .07); g.strokeStyle = 'rgba(45,35,55,.6)'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.restore();
}
function ombra(g, x, z, r, a = 1) { const p = pro(x, 0, z), pz = Math.abs(pro(x, 0, z + r)[1] - pro(x, 0, z - r)[1]) / 2; g.globalAlpha = a; g.fillStyle = LUOGHI[luogo].ombra; g.beginPath(); g.ellipse(p[0], p[1], p[2] * r, Math.max(1.5, pz), 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
