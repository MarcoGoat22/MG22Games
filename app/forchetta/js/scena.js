// La Forchetta di Claude: la sala vista dal bancone, con i clienti che entrano.
(function (G) {
'use strict';
const { D, M, A, STORIE: ST } = G, { el, ci, re, pa, li, g, INK, nid } = A._, { mix, sc, ch } = A, { rnd, pick, clamp } = M.util;
const Sc = { clienti: [], tavoli: [], pausa: false }; G.SCENA = Sc;
const val = (l, k) => D.ARREDO[k].voci.find(v => v[0] === l.arredo[k]) || D.ARREDO[k].voci[0];
const SLOT = [290, 520, 750, 980, 1210, 1440], TAV = [405, 635, 865, 1095, 1325, 175], BY = 726;
const X0 = -260, W = 2300;

// ---------- pareti, pavimento ----------
function parete(l) {
  const c = val(l, 'parete')[3], m = l.arredo.motivo, o = sc(c, .1), o2 = sc(c, .2), L = ch(c, .28), id = nid('mo'); let s = re(X0, -900, W, 1520, 0, c), pt = '';
  const pat = (w, h, d) => `<defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${d}</pattern></defs>`;
  if (m === 'righe') s += pat(84, 84, re(0, 0, 42, 84, 0, L, 'opacity=".55"') + re(47, 0, 3, 84, 0, L, 'opacity=".5"') + re(76, 0, 3, 84, 0, L, 'opacity=".5"')) + re(X0, -900, W, 1300, 0, `url(#${id})`) + re(X0, 400, W, 220, 0, o) + re(X0, 392, W, 13, 0, L);
  if (m === 'fiori') s += pat(120, 120, [[30, 32], [90, 92]].map(([x, y]) => [0, 72, 144, 216, 288].map(r => g(el(0, -11, 6.5, 10, L), `translate(${x},${y}) rotate(${r})`)).join('') + ci(x, y, 5, o2)).join('') + li('M88,20 C80,30 84,42 94,46 M28,80 C20,90 24,102 34,106', o2, 3, 'opacity=".6"') + el(82, 32, 8, 4, o2, 'opacity=".5"') + el(22, 92, 8, 4, o2, 'opacity=".5"')) + re(X0, -900, W, 1300, 0, `url(#${id})`) + re(X0, 400, W, 220, 0, o) + re(X0, 392, W, 13, 0, L);
  if (m === 'boiserie') { s += re(X0, 392, W, 230, 0, o) + re(X0, 384, W, 14, 3, L) + re(X0, 398, W, 5, 0, o2, 'opacity=".5"'); for (let x = X0 + 20; x < X0 + W; x += 140) s += re(x, 424, 112, 160, 5, o2, 'opacity=".34"') + re(x + 5, 429, 107, 155, 4, ch(o, .1)); }
  if (m === 'piastrelle') s += pat(64, 34, re(0, 0, 64, 34, 0, o2) + re(1.5, 1.5, 61, 31, 4, ch(c, .4)) + re(6, 5, 38, 4, 2, '#FFF', 'opacity=".5"')) + re(X0, 200, W, 420, 0, `url(#${id})`) + re(X0, 188, W, 14, 0, o2);
  if (m === 'mattoni') s += pat(92, 60, re(0, 0, 92, 60, 0, mix(c, '#F3E6D2', .5)) + [[1, 1, 44, 0], [47, 1, 44, 1], [-22, 31, 44, 1], [24, 31, 44, 2], [70, 31, 44, 1]].map(([x, y, w, k]) => re(x, y, w, 27, 3, [mix(c, '#B5603F', .7), mix(c, '#A7553A', .72), mix(c, '#C77453', .7)][k])).join('')) + re(X0, -900, W, 1520, 0, `url(#${id})`);
  if (m === 'pietra') s += pat(170, 110, re(0, 0, 170, 110, 0, '#A79A84') + [[2, 2, 74, 50], [80, 2, 52, 34], [136, 2, 36, 50], [80, 40, 52, 30], [2, 56, 46, 52], [52, 56, 80, 52, 1], [136, 56, 34, 52]].map(([x, y, w, h], i) => re(x, y, w, h, 12, ['#CBBFA7', '#BDB099', '#D3C8B2', '#C2B59C'][i % 4])).join('')) + re(X0, -900, W, 1520, 0, `url(#${id})`) + re(X0, -900, W, 1520, 0, c, 'opacity=".16"');
  if (m === 'shoji') { s += re(X0, 90, W, 530, 0, '#F9F2E3'); for (let x = X0; x < X0 + W; x += 210) { s += re(x, 90, 14, 530, 0, '#8C6A48') + [70, 140].map(u => re(x + u + 2, 100, 4, 400, 0, '#B08E68')).join('') + re(x + 14, 500, 196, 120, 0, '#CDB48C'); } for (const y of [90, 230, 365, 500]) s += re(X0, y, W, y === 90 || y === 500 ? 13 : 4, 0, y === 90 || y === 500 ? '#8C6A48' : '#B08E68'); }
  // trave in alto
  s += re(X0, -40, W, 34, 0, '#8A6243') + re(X0, -8, W, 8, 0, '#6E4A33') + re(X0, -900, W, 862, 0, sc(c, .16));
  for (let x = X0 + 60; x < X0 + W; x += 260) s += re(x, -900, 40, 862, 0, '#8A6243') + re(x + 30, -900, 10, 862, 0, '#6E4A33');
  return s;
}
function pavimento(l) {
  const [id, , , c] = val(l, 'pavimento'), y = 600, o = sc(c, .14); let s = re(X0, y, W, 260, 0, c); const cx = 800;
  const raggi = (n, col, w) => { let r = ''; for (let i = -n; i <= n; i++) r += li(`M${cx + i * 74},${y} L${cx + i * 190},${y + 260}`, col, w); return r; };
  if (id === 'assi') s += raggi(16, o, 3) + [628, 668].map((Y, i) => li(`M${300 + i * 420},${Y} l60,0 M${900 - i * 300},${Y + 14} l70,0`, o, 3)).join('');
  if (id === 'cotto' || id === 'pietra') s += raggi(14, ch(c, .3), 4) + [622, 652, 694].map(Y => re(X0, Y, W, 4, 0, ch(c, .3))).join('');
  if (id === 'scacchi') { const ys = [600, 622, 652, 694, 750]; for (let k = 0; k < 4; k++) for (let i = -15; i < 15; i++) if ((i + k) % 2 === 0) { const q = Y => (Y - y) / 260, X = (j, Y) => cx + j * (74 + 116 * q(Y)); s += pa(`M${X(i, ys[k])},${ys[k]} L${X(i + 1, ys[k])},${ys[k]} L${X(i + 1, ys[k + 1])},${ys[k + 1]} L${X(i, ys[k + 1])},${ys[k + 1]}Z`, '#8C5A4C'); } }
  if (id === 'graniglia') { const r = M.seme('gr'); for (let i = 0; i < 210; i++) s += el(X0 + r() * W, y + 6 + r() * 130, 3 + r() * 5, 1.500 + r() * 2, ['#A8584A', '#7E8B7A', '#F6EBDC', '#8C7A6A'][Math.floor(r() * 4)], 'opacity=".7"'); }
  if (id === 'stuoia') s += [618, 640, 668].map(Y => re(X0, Y, W, 3, 0, o)).join('') + raggi(7, '#6E7A4A', 9);
  return s + re(X0, y - 14, W, 16, 0, sc(val(l, 'parete')[3], .3)) + re(X0, y, W, 16, 0, '#3B1B24', 'opacity=".13"');
}
// ---------- finestra ----------
function cielo(fase, w) {
  const b = w === 'sole' ? { preparativi: ['#A9D3DA', '#E9EBD5'], pranzo: ['#8CC6D6', '#DCEBDD'], pomeriggio: ['#9CCAD2', '#F3E4BE'], aperitivo: ['#E79A6A', '#F8D690'], cena: ['#2E3A5C', '#6A5478'], chiusura: ['#1F2846', '#473F66'] } : w === 'nuvole' ? { preparativi: ['#B9C9CB', '#E3E0D2'], pranzo: ['#AFC2C6', '#E0DFD2'], pomeriggio: ['#B3BFC0', '#E8DCC4'], aperitivo: ['#B98F86', '#EBC39A'], cena: ['#343C55', '#62566E'], chiusura: ['#262D47', '#4A4460'] } : { preparativi: ['#93A6AD', '#C7CDC8'], pranzo: ['#8DA1A9', '#C3CAC6'], pomeriggio: ['#8697A0', '#BDC2BE'], aperitivo: ['#71727F', '#B99C92'], cena: ['#2B3249', '#4E4C62'], chiusura: ['#212740', '#403E58'] };
  return b[fase];
}
function finestra(l, fase, w) {
  const x = 330, y = 120, W_ = 370, H = 320, f = M.fascia(l.comune), notte = fase === 'cena' || fase === 'chiusura', id = nid('fi'), gr = nid('gr'), [c1, c2] = cielo(fase, w), t = val(l, 'tende')[0], citta = M.comuni()[l.comune].ab > 12000;
  const q = (c, k = .5) => notte ? mix(c, '#262B49', k) : w === 'pioggia' ? mix(c, '#8A9AA0', .3) : c, neve = w === 'neve'; let v = re(x, y, W_, H, 0, `url(#${gr})`);
  if (w === 'sole') v += notte ? pa(`M${x + 292},${y + 44} a24,24 0 1 0 22,34 a19,19 0 0 1 -22,-34Z`, '#FBEFC8') + [[40, 40], [110, 70], [170, 34], [226, 88], [70, 110], [336, 130]].map(([a, b], i) => ci(x + a, y + b, i % 2 ? 1.8 : 2.6, '#FBEFC8')).join('') : ci(x + (fase === 'aperitivo' ? 250 : 280), y + (fase === 'aperitivo' ? 176 : 64), 30, fase === 'aperitivo' ? '#FBE3A0' : '#FFF3C4');
  if (w !== 'sole' || !notte) v += `<g class="nubi" opacity="${w === 'sole' ? .75 : .95}">${[[60, 62, 1], [230, 100, .8], [350, 50, .9]].map(([a, b, k]) => g(pa('M-46,16 a18,18 0 0 1 2,-34 a28,28 0 0 1 52,-6 a20,20 0 0 1 34,40Z', q(w === 'sole' ? '#FFFBEF' : w === 'nuvole' ? '#EFEBE0' : '#A9B5B9', .55)), `translate(${x + a},${y + b}) scale(${k})`)).join('')}</g>`;
  if (f === 'costa') v += re(x, y + 196, W_, 130, 0, q('#5F9FA3')) + pa(`M${x},${y + 200} q46,-8 92,0 t92,0 t92,0 t94,0 v10 h-370Z`, q('#8FC4BF')) + `<g class="onde">${li(`M${x + 30},${y + 226} q14,-7 28,0 M${x + 170},${y + 218} q14,-7 28,0 M${x + 270},${y + 238} q14,-7 28,0`, q('#CFE5DD'), 3)}</g>` + g(li('M0,0 L0,-52', q('#8C6A48'), 4) + pa('M3,-50 L34,-8 L3,-8Z', q('#FBF3E4')) + pa('M-3,-42 L-22,-8 L-3,-8Z', q('#E8A04A')) + pa('M-28,-2 L38,-2 L28,10 L-18,10Z', q('#A8482F')), `translate(${x + 236},${y + 208})`, 'class="barca"') + pa(`M${x},${y + 262} C${x + 100},${y + 246} ${x + 240},${y + 268} ${x + 370},${y + 250} L${x + 370},${y + 330} L${x},${y + 330}Z`, q(neve ? '#F3F1EA' : '#EBD3A0')) + g(li('M0,0 L0,-66', q('#8C6A48'), 5) + pa('M-44,-56 C-36,-86 36,-86 44,-56 C30,-62 -30,-62 -44,-56Z', q('#C4583C')) + pa('M-14,-59 C-10,-80 10,-80 14,-59 C6,-62 -6,-62 -14,-59Z', q('#FBF3E4')), `translate(${x + 84},${y + 306})`);
  else if (f === 'montagna') v += pa(`M${x},${y + 210} L${x + 60},${y + 128} L${x + 104},${y + 170} L${x + 190},${y + 66} L${x + 270},${y + 176} L${x + 316},${y + 126} L${x + 370},${y + 188} L${x + 370},${y + 330} L${x},${y + 330}Z`, q('#8DA09F')) + pa(`M${x + 190},${y + 66} L${x + 156},${y + 108} L${x + 178},${y + 100} L${x + 194},${y + 116} L${x + 212},${y + 102} L${x + 222},${y + 110}Z M${x + 60},${y + 128} L${x + 42},${y + 152} L${x + 60},${y + 146} L${x + 80},${y + 148}Z`, q('#F7F2E6', .35)) + pa(`M${x},${y + 224} C${x + 90},${y + 178} ${x + 200},${y + 220} ${x + 370},${y + 190} L${x + 370},${y + 330} L${x},${y + 330}Z`, q(neve ? '#E9ECE8' : '#8E9A62')) + [30, 66, 318, 346].map((u, i) => pa(`M${x + u},${y + 200 + i % 2 * 12} l-15,44 h30Z`, q(neve ? '#C9D3CD' : '#5F7850'))).join('');
  else v += pa(`M${x},${y + 200} C${x + 80},${y + 140} ${x + 160},${y + 190} ${x + 230},${y + 158} C${x + 290},${y + 132} ${x + 330},${y + 170} ${x + 370},${y + 152} L${x + 370},${y + 330} L${x},${y + 330}Z`, q(neve ? '#E9ECE8' : '#A9AE6E')) + pa(`M${x},${y + 236} C${x + 120},${y + 196} ${x + 220},${y + 242} ${x + 370},${y + 204} L${x + 370},${y + 330} L${x},${y + 330}Z`, q(neve ? '#F3F1EA' : '#8E9A5A')) + [40, 84, 300, 340].map(u => el(x + u, y + 212, 17, 19, q('#7C8A58'))).join('');
  if (f !== 'costa') { const r = M.seme(l.comune); let X = x + (citta ? 6 : 96); while (X < x + (citta ? 350 : 280)) { const w1 = 40 + r() * 26, h1 = (citta ? 80 : 52) + r() * 42, Y = y + 316 - h1, m = q(['#EBCB92', '#DDA57C', '#E9DCC0', '#CDB28A'][Math.floor(r() * 4)]); v += re(X, Y, w1, h1 + 10, 0, m) + pa(`M${X - 5},${Y + 1} L${X + w1 / 2},${Y - 16} L${X + w1 + 5},${Y + 1}Z`, q(neve ? '#F6F3EC' : '#B9603F')) + [0, 1].map(k => re(X + 9 + k * (w1 - 28), Y + 14, 10, 14, 1, notte ? (r() < .75 ? '#F6CE6C' : '#3A3F5C') : '#6F8288')).join('') + (h1 > 90 ? [0, 1].map(k => re(X + 9 + k * (w1 - 28), Y + 42, 10, 14, 1, notte ? (r() < .6 ? '#F6CE6C' : '#3A3F5C') : '#6F8288')).join('') : ''); X += w1 + 3; } if (!citta) v += re(x + 186, y + 168, 26, 100, 0, q('#D9C39A')) + pa(`M${x + 182},${y + 169} L${x + 199},${y + 136} L${x + 216},${y + 169}Z`, q('#B9603F')) + re(x + 194, y + 180, 10, 16, 5, q('#6B5146')); }
  if (neve) v += re(x, y + 300, W_, 30, 0, q('#FBF9F3', .3));
  if (w === 'pioggia') { let p = ''; const r = M.seme('p'); for (let i = 0; i < 46; i++) { const a = r() * 400, b = r() * 320; p += `M${x + a},${y + b - 320} l-7,26 M${x + a},${y + b} l-7,26 `; } v += `<g class="piove">${li(p, '#E4F0F0', 2.2, 'opacity=".6"')}</g>`; }
  if (neve) { let p = ''; const r = M.seme('n'); for (let i = 0; i < 44; i++) { const a = r() * 380, b = r() * 320, k = 2 + r() * 3; p += ci(x + a, y + b - 320, k, '#FFF') + ci(x + a, y + b, k, '#FFF'); } v += `<g class="nevica">${p}</g>`; }
  const leg = '#8A6243', lo = '#6E4A33'; let s = `<defs><clipPath id="${id}">${re(x, y, W_, H, 10, '#000')}</clipPath><linearGradient id="${gr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
  s += re(x - 18, y - 18, W_ + 36, H + 36, 16, leg) + `<g clip-path="url(#${id})">${v}${pa(`M${x + 20},${y + H} L${x + 130},${y} L${x + 176},${y} L${x + 66},${y + H}Z`, '#FFF', 'opacity=".12"')}</g>` + re(x + W_ / 2 - 6, y, 12, H, 0, leg) + re(x, y + 118, W_, 10, 0, leg) + re(x - 34, y + H + 14, W_ + 68, 20, 6, ch(leg, .14)) + re(x - 34, y + H + 28, W_ + 68, 8, 3, lo);
  const col = { lino: ['#F7ECD8', '#E4D3B8'], quadretti: ['#F7ECD8', '#C4583C'], righe: ['#FBF3E4', '#5E9C9A'], noren: ['#35495F', '#F3E6D0'], velluto: ['#8A3B4A', '#6B2A38'] }[t];
  if (t === 'lino' || t === 'velluto') s += re(x - 40, y - 34, W_ + 80, 9, 4, '#C9983F') + [-1, 1].map(k => g(pa('M0,0 L74,0 C78,120 58,200 22,232 C40,270 34,330 40,352 L0,352Z', col[0]) + li('M20,4 C24,120 16,190 8,226 M44,4 C46,110 36,180 20,222', col[1], 5) + re(-2, 222, 32, 12, 5, '#C9983F'), k < 0 ? `translate(${x - 34},${y - 28})` : `translate(${x + W_ + 34},${y - 28}) scale(-1,1)`)).join('');
  if (t === 'quadretti' || t === 'righe') { s += re(x - 36, y - 32, W_ + 72, 9, 4, '#8A6243'); const n = 11, w1 = (W_ + 56) / n; for (let i = 0; i < n; i++) s += pa(`M${x - 28 + i * w1},${y - 26} h${w1} v72 q${-w1 / 2},16 ${-w1},0Z`, i % 2 ? col[1] : col[0]) + (t === 'quadretti' ? re(x - 28 + i * w1, y - 8, w1, 16, 0, i % 2 ? '#8E2E20' : '#DD8A74', 'opacity=".75"') + re(x - 28 + i * w1, y + 22, w1, 14, 0, i % 2 ? '#8E2E20' : '#DD8A74', 'opacity=".75"') : ''); }
  if (t === 'noren') { s += re(x - 40, y - 30, W_ + 80, 10, 4, '#8C6A48'); for (let i = 0; i < 4; i++) s += pa(`M${x - 24 + i * 105},${y - 22} h100 v116 q-50,10 -100,0Z`, col[0]) + ci(x + 26 + i * 105, y + 34, 24, col[1], 'opacity=".92"') + (i % 2 ? li(`M${x + 12 + i * 105},${y + 34} h28`, col[0], 5) : ci(x + 26 + i * 105, y + 34, 10, col[0])); }
  return s;
}
// ---------- porta, mensola, quadri, piante, lampade ----------
function porta(notte) {
  return re(52, 176, 210, 428, 12, '#8A6243') + re(66, 190, 182, 414, 6, '#5F7F6E') + re(204, 190, 44, 414, 0, '#4C6759') + re(86, 212, 142, 200, 8, notte ? '#4A4C6C' : '#CFE0D6') + pa('M96,412 L160,212 L190,212 L126,412Z', '#FFF', 'opacity=".2"') + re(152, 212, 9, 200, 0, '#5F7F6E') + re(86, 440, 142, 130, 6, '#4C6759') + re(93, 447, 135, 123, 5, '#6B8D7B') + ci(228, 428, 8, '#E3A02C') + g(re(-44, 0, 88, 38, 6, '#FBF3E4') + li('M-30,0 L0,-26 L30,0', '#8A6243', 3) + `<text x="0" y="26" text-anchor="middle" font-size="22" fill="#8A3B4A" font-family="Caprasimo,serif">Aperto</text>`, 'translate(157,300)', 'class="dondola"');
}
function mensola(l) {
  const t = val(l, 'mensola')[0], x = 800, y = 318; let s = '';
  const bott = (X, c, h = 84, e = '#F6E9D4') => re(X, y - h * .68, 24, h * .68, 6, c) + re(X + 7.500, y - h, 9, h * .4, 3, c) + re(X + 6.500, y - h - 4, 11, 8, 2, sc(c, .3)) + re(X, y - h * .46, 24, 22, 1, e) + re(X + 4, y - h * .62, 3.500, h * .5, 2, '#FFF', 'opacity=".25"');
  const vaso = (X, c, h, tap) => re(X, y - h, 40, h, 8, '#FFF', 'opacity=".55"') + re(X + 3, y - h * .74, 34, h * .74 - 3, 6, c) + re(X - 2, y - h - 9, 44, 12, 4, tap) + re(X + 6, y - h + 6, 4, h - 16, 2, '#FFF', 'opacity=".5"');
  if (t === 'barattoli') s = vaso(x + 14, '#E3B455', 62, '#8A6243') + vaso(x + 64, '#8C4A2B', 74, '#C4583C') + vaso(x + 114, '#6E8B3D', 56, '#8A6243') + vaso(x + 206, '#F0D9A8', 78, '#5F7F6E') + vaso(x + 256, '#C4583C', 60, '#8A6243');
  if (t === 'vini') s = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => bott(x + 10 + i * 34 + (i > 4 ? 8 : 0), ['#4A2A38', '#3F5D47', '#6B2A38', '#C9A94E'][i % 4], 84 + (i * 7) % 16)).join('');
  if (t === 'tazze') s = [0, 1, 2, 3, 4].map(i => { const c = ['#F6E9D4', '#E8A08E', '#8FB7AE', '#F0C86A', '#C46A5A'][i], X = x + 14 + i * 60; return li(`M${X + 38},${y - 28} q18,-2 14,12 q-4,10 -16,6`, c, 6) + pa(`M${X},${y - 40} h42 v24 q0,16 -14,16 h-14 q-14,0 -14,-16Z`, c) + (i % 2 ? pa(`M${X + 2},${y - 80} h38 v22 q0,15 -13,15 h-12 q-13,0 -13,-15Z`, ch(c, .3)) + li(`M${X + 38},${y - 70} q16,-2 12,10 q-3,9 -14,6`, ch(c, .3), 5) : ''); }).join('');
  if (t === 'libri') { const r = M.seme('li'); let X = x + 8; while (X < x + 296) { const w = 13 + r() * 13, h = 58 + r() * 34, c = ['#8A3B4A', '#5F7F6E', '#C77A1F', '#35576B', '#D9C39A', '#7A5A7E'][Math.floor(r() * 6)]; s += re(X, y - h, w, h, 2, c) + re(X, y - h + 9, w, 4, 0, '#F0D9A8', 'opacity=".8"'); X += w + 1.5; } }
  if (t === 'ceramica') s = pa(`M${x + 20},${y} q-14,-30 6,-52 q4,-12 -2,-20 h34 q-6,8 -2,20 q20,22 6,52Z`, '#F6E9D4') + li(`M${x + 20},${y - 26} q12,-9 22,0 t20,0`, '#3F6478', 5) + pa(`M${x + 96},${y} q-10,-44 26,-44 q36,0 26,44Z`, '#5E9C9A') + pa(`M${x + 186},${y} q-20,-46 8,-66 l-2,-16 h30 l-2,16 q28,20 8,66Z`, '#E3A02C') + li(`M${x + 184},${y - 34} h46`, '#A8482F', 6) + pa(`M${x + 250},${y} q-8,-34 20,-34 q28,0 20,34Z`, '#F6E9D4') + li(`M${x + 252},${y - 16} h36`, '#3F6478', 4);
  if (t === 'sake') s = bott(x + 12, '#EFE6D6', 80, '#A8482F') + bott(x + 44, '#4C6759', 92) + bott(x + 76, '#35495F', 76, '#F6E9D4') + g(pa('M-26,0 C-34,-40 -20,-54 0,-54 C20,-54 34,-40 26,0Z', '#FBF6EC') + ci(0, -58, 24, '#FBF6EC') + pa('M-22,-70 L-22,-92 L-6,-80Z M22,-70 L22,-92 L6,-80Z', '#FBF6EC') + li('M-13,-60 q4,-5 8,0 M5,-60 q4,-5 8,0', INK, 3) + pa('M-4,-53 h8 l-4,4Z', '#D9553F') + re(-20, -38, 40, 7, 3, '#C4432F') + ci(0, -30, 6, '#F0B52E') + `<g class="zampa">${li('M22,-30 C36,-40 36,-62 32,-74', '#FBF6EC', 13)}</g>`, `translate(${x + 156},${y})`) + bott(x + 214, '#8A3B4A', 88) + bott(x + 246, '#EFE6D6', 74, '#35495F') + bott(x + 278, '#4C6759', 84);
  if (t === 'radio') s = re(x + 14, y - 74, 128, 74, 14, '#A8583A') + re(x + 24, y - 64, 66, 54, 8, '#F0D9A8') + [0, 1, 2, 3].map(i => li(`M${x + 32},${y - 54 + i * 12} h50`, '#A8583A', 3)).join('') + ci(x + 116, y - 48, 13, '#F6E9D4') + li(`M${x + 116},${y - 48} l6,-8`, '#8A3B4A', 3) + ci(x + 116, y - 18, 6, '#F0B52E') + li(`M${x + 128},${y - 74} l18,-32`, '#8A7A6A', 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => re(x + 172 + i * 14, y - 78 + i % 3 * 3, 11, 78 - i % 3 * 3, 1, ['#C4583C', '#5E9C9A', '#F0B52E', '#35576B', '#D8A0A8'][i % 5])).join('');
  if (t === 'conserve') s = [0, 1, 2, 3, 4].map(i => vaso(x + 10 + i * 60, ['#C4432F', '#D9702F', '#C4432F', '#8E9A4A', '#C4432F'][i], 56 + (i % 2) * 14, ['#F3E6D0', '#C98718', '#F3E6D0', '#8A3B4A', '#C98718'][i])).join('') + [0, 1, 2, 3, 4, 5].map(i => ci(x + 30 + i * 52, y + 34 + (i % 2) * 9, 8, '#C4432F')).join('') + li(`M${x + 20},${y + 22} q140,36 280,0`, '#6E8B3D', 3);
  s += re(x - 8, y, 326, 15, 4, '#A5774D') + re(x - 8, y + 10, 326, 6, 2, '#7E5636') + [18, 280].map(u => pa(`M${x + u},${y + 15} v30 q0,-22 16,-30Z`, '#6E4A33')).join('');
  // ripiano alto con bicchieri
  s += re(x - 8, y - 126, 326, 12, 4, '#A5774D') + re(x - 8, y - 118, 326, 5, 2, '#7E5636') + [0, 1, 2, 3, 4, 5, 6].map(i => pa(`M${x + 14 + i * 44},${y - 160} h22 l-3,34 h-16Z`, '#FFF', 'opacity=".5"')).join('');
  return s;
}
function quadri(l) {
  const t = val(l, 'quadri')[0], x = 1300, y = 236; const cor = (w, h, d, c = '#8A6243') => re(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 5, c) + `<svg x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${d}</svg>`;
  if (t === 'gransasso') return cor(230, 160, re(0, 0, 230, 160, 0, '#F3D9A8') + ci(176, 42, 18, '#FBF0CC') + pa('M0,120 L52,66 L84,96 L128,22 L176,92 L200,72 L230,110 L230,160 L0,160Z', '#7F97A0') + pa('M128,22 L108,56 L122,50 L132,62 L142,50 L150,54Z', '#FFF9EC') + pa('M0,126 C70,100 140,136 230,108 L230,160 L0,160Z', '#8E9A5A') + pa('M0,146 C70,126 140,156 230,136 L230,160 L0,160Z', '#6E7F45'));
  if (t === 'trabocco') return cor(230, 160, re(0, 0, 230, 160, 0, '#F6D7A0') + re(0, 92, 230, 70, 0, '#5F9FA3') + ci(48, 88, 20, '#FBEBC0') + re(0, 92, 230, 70, 0, '#5F9FA3') + re(96, 62, 62, 34, 2, '#8C5A3A') + pa('M88,64 L127,40 L166,64Z', '#6E4A33') + li('M100,96 L92,140 M120,96 L118,146 M142,96 L146,146 M156,96 L166,138 M158,72 L226,34 M158,80 L228,62 M96,70 L36,42', '#6E4A33', 4) + li('M226,34 L212,104 M228,62 L212,104', '#FBF3E4', 2) + li('M10,118 q12,-6 24,0 M60,130 q12,-6 24,0 M180,126 q12,-6 24,0', '#BFDCD4', 3));
  if (t === 'ceramiche') return [[-76, -34, 40, '#3F6478', '#F0B52E'], [6, -56, 48, '#E3A02C', '#3F6478'], [84, -22, 40, '#5F7F6E', '#C4583C'], [-46, 56, 42, '#C4583C', '#3F6478'], [44, 62, 44, '#3F6478', '#6E8B3D']].map(([a, b, r, c, d]) => ci(x + a, y + b + 4, r, '#3B1B24', 'opacity=".14"') + ci(x + a, y + b, r, '#FBF3E4') + `<circle cx="${x + a}" cy="${y + b}" r="${r - 6}" fill="none" stroke="${c}" stroke-width="5"/>` + [0, 60, 120, 180, 240, 300].map(q => g(el(0, -r * .32, r * .13, r * .24, d), `translate(${x + a},${y + b}) rotate(${q})`)).join('') + ci(x + a, y + b, r * .14, c)).join('');
  if (t === 'lavagna') { const m = l.menu.slice(0, 3).map(k => D.PIATTI[k.id].nome); return cor(236, 170, re(0, 0, 236, 170, 0, '#3E4F48') + `<g fill="#F3EAD8" font-family="Caprasimo,serif" text-anchor="middle"><text x="118" y="38" font-size="24" fill="#F0C35C">Oggi</text>${m.map((n, i) => `<text x="118" y="${74 + i * 32}" font-size="17">${n.length > 25 ? n.slice(0, 24) + '…' : n}</text>`).join('')}</g>`); }
  if (t === 'specchio') return ci(x, y + 5, 100, '#3B1B24', 'opacity=".12"') + ci(x, y, 100, '#C9983F') + ci(x, y, 87, '#DCE6DF') + pa(`M${x - 62},${y + 34} L${x + 14},${y - 74} L${x + 44},${y - 66} L${x - 40},${y + 60}Z`, '#FFF', 'opacity=".45"');
  if (t === 'manifesti') return g(re(-60, -80, 120, 164, 3, '#E9B24C') + ci(0, -16, 36, '#C4432F') + pa('M-20,40 h40 l10,28 h-60Z', '#6B2A38') + re(-44, -68, 88, 9, 2, '#6B2A38'), `translate(${x - 74},${y}) rotate(-3)`) + g(re(-60, -80, 120, 164, 3, '#5E9C9A') + li('M-36,60 L0,-46 L36,60 M-20,20 h40', '#FBF3E4', 10) + ci(26, -48, 13, '#F0B52E'), `translate(${x + 66},${y + 8}) rotate(2.5)`);
  if (t === 'festoni') return [0, 1].map(k => li(`M${1140 + k * 10},${90 + k * 92} q170,70 340,0`, '#8A6243', 3) + [0, 1, 2, 3, 4, 5, 6].map(i => { const u = (i + .5) / 7, X = 1140 + k * 10 + u * 340, Y = 90 + k * 92 + 4 * 35 * u * (1 - u), c = ['#C4432F', '#5E9C9A', '#D87F95', '#7C9A3E', '#6B4A7E'][(i + k * 2) % 5]; return pa(`M${X - 21},${Y} h42 v44 l-7,-8 l-7,8 l-7,-8 l-7,8 l-7,-8 l-7,8Z`, c) + ci(X, Y + 17, 7, ch(c, .6)); }).join('')).join('');
  if (t === 'onda') return cor(240, 160, re(0, 0, 240, 160, 0, '#F3E3C0') + ci(182, 46, 20, '#D9553F') + pa('M0,160 L0,96 C24,40 84,20 124,52 C104,48 88,60 92,78 C96,98 128,110 160,104 C190,98 214,110 240,118 L240,160Z', '#35576B') + pa('M20,92 C36,56 80,34 112,50 C84,50 72,70 80,92 C60,80 38,82 20,92Z', '#6F9DAE') + [[124, 52], [114, 60], [104, 70], [132, 60], [96, 60]].map(([a, b]) => ci(a, b, 6.500, '#FBF6EC')).join('') + li('M10,132 q28,-14 56,0 t56,0 t56,0 t60,0', '#FBF6EC', 4), '#5B4636');
  return '';
}
function piante(l) {
  const t = val(l, 'piante')[0], felce = (x, y, k = 1) => g(li('M0,-170 L-22,0 M0,-170 L22,0', '#8A6243', 2.500) + [-70, -48, -26, 0, 26, 48, 70].map((r, i) => pa(`M0,4 C${r * .5},${-26 + Math.abs(r) * .1} ${r * 1.1},${4 + Math.abs(r) * .1} ${r * 1.2},${50 + (i % 2) * 20} C${r * .8},${34} ${r * .4},16 0,14Z`, i % 2 ? '#6E8B4A' : '#86A05A')).join('') + pa('M-30,0 h60 l-9,34 h-42Z', '#C77B52'), `translate(${x},${y}) scale(${k})`, 'class="dondola"');
  const vaso = (x, y, w, h, c) => pa(`M${x - w / 2},${y - h} h${w} l${-w * .12},${h} h${-w * .76}Z`, c) + re(x - w / 2 - 5, y - h - 5, w + 10, 13, 4, ch(c, .14));
  if (t === 'basilico') return [380, 450, 580, 650].map((x, i) => vaso(x, 452, 40, 32, ['#C77B52', '#E3B455', '#5E9C9A', '#C77B52'][i]) + [[-14, -44], [12, -46], [0, -58], [-18, -56], [18, -58], [0, -40]].map(([a, b], j) => el(x + a, 452 + b, 12, 9, j % 2 ? '#7C9A3E' : '#93B052')).join('')).join('');
  if (t === 'felci') return felce(760, 176, .95) + felce(1160, 160) + felce(292, 150, .9);
  if (t === 'ulivo') return vaso(1500, 610, 96, 78, '#C77B52') + li('M1500,532 C1494,470 1512,430 1500,380 M1502,460 C1520,430 1536,420 1546,400 M1500,440 C1486,416 1470,404 1462,390', '#8A6A4A', 11) + [[1500, 350, 56], [1452, 380, 40], [1550, 380, 42], [1470, 320, 40], [1532, 316, 40]].map(([a, b, r], i) => ci(a, b, r, i % 2 ? '#8FA06A' : '#7E9159')).join('') + [[1480, 350], [1520, 370], [1540, 330], [1464, 384], [1506, 318]].map(([a, b]) => el(a, b, 5, 7, '#4A4A3A')).join('');
  if (t === 'cactus') return vaso(1500, 610, 76, 62, '#5E9C9A') + re(1478, 420, 46, 134, 23, '#7C9A5A') + li('M1478,500 h-22 v-40 M1524,480 h22 v-46', '#7C9A5A', 24) + li('M1490,436 v104 M1502,430 v112 M1513,436 v104', '#5F7F45', 3) + ci(1501, 416, 11, '#E98A9A') + vaso(612, 452, 38, 28, '#E3A02C') + ci(612, 408, 21, '#7C9A5A') + ci(612, 390, 6, '#F0B52E') + vaso(420, 452, 34, 26, '#C4583C') + re(409, 386, 22, 44, 11, '#8FAE6A');
  if (t === 'bonsai') return re(1444, 540, 120, 14, 4, '#6E4A33') + li('M1456,554 v52 M1552,554 v52', '#6E4A33', 9) + re(1462, 512, 84, 28, 6, '#5B7A86') + li('M1504,512 C1486,480 1530,466 1508,432 M1512,470 C1534,462 1540,450 1550,446', '#7E5636', 12) + [[1500, 418, 46, 22], [1552, 436, 30, 15], [1466, 446, 30, 15]].map(([a, b, r, q], i) => el(a, b, r, q, i ? '#7E9159' : '#6E8B4A') + el(a - 5, b - 6, r * .6, q * .45, '#93A86A')).join('');
  if (t === 'limoni') return vaso(1500, 610, 94, 74, '#C77B52') + li('M1500,536 L1500,440', '#8A6A4A', 11) + [[1500, 380, 62], [1456, 410, 38], [1546, 410, 38]].map(([a, b, r], i) => ci(a, b, r, i ? '#6E8B4A' : '#7C9A4E')).join('') + [[1470, 384], [1522, 360], [1534, 408], [1494, 420], [1452, 418], [1500, 340]].map(([a, b]) => el(a, b, 11, 14, '#F6D64E') + el(a - 3, b - 4, 3, 4, '#FFF3B0')).join('');
  return '';
}
function lampade(l, acc) {
  const [t, , , c] = val(l, 'luci'), xs = t === 'filo' ? [] : [286, 750, 1180, 1610]; let s = '';
  if (t === 'filo') { s += li(`M${X0},-10 Q60,130 330,40 T900,44 T1460,40 T2040,-10`, '#5B4636', 4); for (let i = 0; i < 22; i++) { const x = -120 + i * 88, y = 46 + 34 * Math.sin(i * 1.02 + 1.2); s += re(x - 5, y, 10, 12, 2, '#5B4636') + ci(x, y + 22, 12, acc ? '#FBDC8A' : '#F6EBD2'); } }
  for (const x of xs) {
    let k = '';
    if (t === 'smalto') k = pa('M-60,64 C-58,16 -30,0 -14,-6 L14,-6 C30,0 58,16 60,64Z', c) + pa('M20,-2 C44,14 58,34 60,64 L36,64 C36,40 32,18 20,-2Z', sc(c, .2)) + el(0, 64, 60, 9, acc ? '#FBDC8A' : '#F6EBD2');
    if (t === 'vimini') k = pa('M-58,66 C-66,20 -32,-6 0,-6 C32,-6 66,20 58,66Z', c) + li('M-52,46 h104 M-56,26 h112 M-44,8 h88 M-30,60 C-36,30 -20,0 0,-6 M30,60 C36,30 20,0 0,-6 M0,-6 V60', sc(c, .26), 3.500) + el(0, 66, 58, 8, acc ? '#FBDC8A' : '#F6EBD2');
    if (t === 'carta' || t === 'rosse') k = el(0, 40, 52, 48, acc && t === 'carta' ? '#FBE3A4' : c) + [14, 28, 40, 52, 66].map(y => li(`M${-Math.sqrt(1 - ((y - 40) / 48) ** 2) * 52},${y} q${Math.sqrt(1 - ((y - 40) / 48) ** 2) * 52},7 ${Math.sqrt(1 - ((y - 40) / 48) ** 2) * 104},0`, sc(c, .16), 2.500)).join('') + re(-16, -12, 32, 9, 3, '#5B4636') + re(-16, 84, 32, 8, 3, '#5B4636') + (t === 'rosse' ? li('M0,92 v28 M-5,96 v20 M5,96 v20', '#E3A02C', 3) : '');
    if (t === 'ottone') k = pa('M-46,60 L-10,-6 L10,-6 L46,60Z', c) + pa('M46,60 L10,-6 L2,-6 L22,60Z', sc(c, .2)) + el(0, 60, 46, 7, acc ? '#FBDC8A' : '#F6EBD2');
    if (t === 'ferro') k = li('M-62,30 Q0,64 62,30 M0,-10 V44', c, 6) + [-62, 0, 62].map(X => re(X - 6, X ? 6 : 20, 12, 24, 3, '#F6EBD2') + pa(`M${X},${X ? -12 : 2} q9,12 0,19 q-9,-7 0,-19Z`, acc ? '#FBC85A' : '#E3C9A0')).join('');
    s += `<g transform="translate(${x},66)"><g class="lampada">${li('M0,-900 L0,-6', '#5B4636', 4)}${k}</g></g>`;
  }
  return s;
}
const luce = (fase, w) => ({ preparativi: ['#FFE9BE', .06], pranzo: ['#FFF3D0', w === 'sole' ? .08 : 0], pomeriggio: ['#FFE3A6', .1], aperitivo: ['#F6A65A', .2], cena: ['#2A1638', .3], chiusura: ['#1E1234', .38] })[fase];

// ---------- tavoli, bancone ----------
function tavolo(l, i) {
  const c = val(l, 'sedie')[3], t = val(l, 'sedie')[0], x = TAV[i]; const c2 = t === 'colorate' ? ['#D9705A', '#5E9C9A', '#E3B455', '#7C9A3E'][i % 4] : c;
  const sch = t === 'paglia' ? li('M-34,20 V-84 M34,20 V-84 M-34,-74 H34 M-34,-52 H34', c2, 8) : t === 'panche' ? re(-66, -70, 132, 20, 5, c2) + li('M-50,20 V-60 M50,20 V-60', c2, 9) : t === 'velluto' ? pa('M-48,20 V-56 C-48,-94 48,-94 48,-56 V20Z', c2) + pa('M20,-84 C40,-78 48,-68 48,-56 V20 H30 V-50 C30,-66 28,-76 20,-84Z', sc(c2, .2)) : t === 'bistrot' ? li('M-32,20 V-52 C-32,-96 32,-96 32,-52 V20 M-16,20 V-44 C-16,-70 16,-70 16,-44 V20', c2, 7) : t === 'ferro' ? li('M-34,20 V-60 C-34,-92 34,-92 34,-60 V20 M0,-84 V20 M-17,-78 V20 M17,-78 V20', c2, 5) : re(-36, -80, 72, 60, 12, c2) + li('M-28,20 V-24 M28,20 V-24', c2, 9);
  return { sedia: g(sch, `translate(${x},606)`), tavolo: g(el(0, 66, 40, 8, '#3B1B24', 'opacity=".14"') + li('M0,6 V60 M-24,64 H24', '#5B4636', 9) + el(0, 6, 82, 17, '#7E5636') + el(0, 0, 82, 17, t === 'bistrot' || t === 'velluto' ? '#EFE6DA' : t === 'ferro' ? '#8BA091' : '#C08A55') + el(-8, -3, 58, 9, '#FFF', 'opacity=".16"') + re(48, -26, 8, 24, 3, '#6E8B4A') + ci(52, -30, 7, ['#E98A9A', '#F0B52E', '#FBF3E4', '#C4583C'][i % 4]), `translate(${x},612)`) };
}
function bancone(l) {
  const [t, , , c, f] = val(l, 'bancone'), y = 706; let s = re(X0, y, W, 86, 0, c) + re(X0, y, W, 7, 0, ch(c, .45)) + re(X0, y + 78, W, 20, 0, sc(c, .2)) + re(X0, y + 98, W, 900, 0, f) + re(X0, y + 98, W, 16, 0, '#3B1B24', 'opacity=".2"');
  if (t === 'abete' || t === 'noce') { s += [0, 1, 2, 3, 4, 5].map(i => li(`M${X0 + i * 400},${y + 26 + (i % 3) * 14} q90,-9 190,0 t150,0`, sc(c, .12), 3)).join(''); for (let x = X0 + 40; x < X0 + W; x += 190) s += re(x, y + 132, 158, 260, 8, sc(f, .22)) + re(x + 6, y + 138, 152, 254, 6, ch(f, .07)); }
  if (t === 'marmo') { s += li(`M${X0},${y + 40} q200,-40 380,8 t420,-8 t460,12 t600,-10 M200,${y + 74} q120,-30 220,-60 M1000,${y + 76} q90,-20 180,-64`, '#CFC4B6', 3); for (let x = X0 + 30; x < X0 + W; x += 74) s += re(x, y + 126, 50, 300, 25, sc(f, .18)); }
  if (t === 'maiolica') for (let x = X0; x < X0 + W; x += 92) for (let k = 0; k < 4; k++) s += g(re(2, 2, 88, 88, 3, '#F6EBD6') + pa('M46,10 L82,46 L46,82 L10,46Z', '#5F93A0') + ci(46, 46, 17, '#F0B52E') + ci(46, 46, 8, '#F6EBD6') + [[4, 4], [88, 4], [4, 88], [88, 88]].map(([a, b]) => ci(a, b, 12, '#C4583C')).join(''), `translate(${x},${y + 112 + k * 92})`);
  if (t === 'zinco') { s += re(X0, y + 20, W, 10, 0, '#DDE0DC', 'opacity=".7"'); for (let x = X0 + 20; x < X0 + W; x += 40) s += ci(x, y + 88, 4, '#8E928E'); for (let x = X0; x < X0 + W; x += 260) s += re(x, y + 124, 6, 400, 0, sc(f, .25)); }
  if (t === 'bambu') for (let x = X0; x < X0 + W; x += 38) s += re(x, y + 112, 34, 600, 12, (x / 38 | 0) % 2 ? '#A9A45E' : '#9A9552') + [170, 270].map((u, i) => re(x, y + u + (x / 38 | 0) % 3 * 22, 34, 5, 2, '#7C7840')).join('');
  if (t === 'laccato') for (let x = X0 + 30; x < X0 + W; x += 260) s += `<rect x="${x}" y="${y + 134}" width="226" height="240" rx="10" fill="none" stroke="#E3A02C" stroke-width="4"/>`;
  return s;
}
function attrezzi(l, stretto) {
  const t = l.tipi[0], x = stretto ? 455 : 96, y = 752; let a = '';
  if (['bar', 'gelateria', 'pasticceria', 'burger', 'verde'].includes(t)) a = re(-76, -122, 152, 104, 12, '#C4583C') + re(-76, -40, 152, 22, 0, '#8E3A2A') + re(-86, -134, 172, 18, 6, '#E9E2D6') + re(-60, -104, 120, 34, 6, '#F3E6D0') + ci(-40, -87, 8, '#5B4636') + ci(-14, -87, 8, '#5B4636') + re(14, -95, 36, 16, 3, '#5E9C9A') + [-36, 30].map(u => re(u - 14, -62, 28, 14, 3, '#5B4636') + li(`M${u},-54 l-22,12`, '#5B4636', 7)).join('') + re(-80, -20, 160, 20, 5, '#5B4636') + [-52, -20, 12, 44].map(u => pa(`M${u - 11},-136 h22 v-13 q0,-6 -5,-6 h-12 q-5,0 -5,6Z`, '#FBF3E4')).join('') + re(22, -34, 18, 14, 4, '#FBF3E4');
  else if (['sushi', 'ramen'].includes(t)) a = re(-90, -14, 170, 16, 5, '#C9955F') + re(-90, 0, 170, 6, 2, '#A9764A') + pa('M-70,-18 C-20,-26 30,-26 60,-20 L58,-13 L-68,-13Z', '#E9E6DE') + re(-104, -21, 36, 9, 4, '#5B4636') + pa('M30,-70 C30,-20 96,-20 96,-70Z', '#6E4A33') + el(63, -70, 33, 9, '#FBF6EC') + el(63, -73, 25, 7, '#FFFDF7') + li('M86,-104 L60,-72', '#C9955F', 7);
  else if (t === 'pizzeria' || t === 'braceria') a = pa('M-96,0 V-70 C-96,-140 86,-140 86,-70 V0Z', '#B9603F') + pa('M46,-124 C74,-112 86,-94 86,-70 V0 H58 V-66 C60,-94 58,-108 46,-124Z', '#9C4A2E') + pa('M-54,0 V-44 C-54,-88 44,-88 44,-44 V0Z', '#3B1B24') + `<g class="fuoco">${pa('M-34,0 C-40,-30 -20,-34 -20,-54 C-4,-44 -2,-30 2,-24 C6,-38 14,-42 14,-54 C32,-34 34,-18 26,0Z', '#EE8A33')}${pa('M-18,0 C-20,-16 -8,-20 -8,-32 C4,-24 12,-14 10,0Z', '#F9D05A')}</g>` + li('M-90,-30 h30 M-86,-60 h26 M54,-24 h28', '#9C4A2E', 4);
  else a = pa('M-86,-62 H58 V-14 C58,0 48,4 38,4 H-66 C-76,4 -86,0 -86,-14Z', '#A8583A') + pa('M58,-62 V-14 C58,0 48,4 38,4 H16 C32,-4 36,-20 36,-62Z', '#8A4230') + re(-92, -72, 156, 14, 7, '#C77B52') + li('M-88,-46 h-20 M60,-46 h20', '#5B3A2A', 10) + li('M6,-68 L58,-120', '#C9955F', 9) + `<g class="vapore">${li('M-50,-86 C-58,-100 -42,-108 -50,-124 M-14,-86 C-22,-100 -6,-108 -14,-124', '#FFF', 6, 'opacity=".55"')}</g>`;
  let s = `<g transform="translate(${x},${y}) scale(${stretto ? .62 : 1})">${a}</g>`;
  if (!stretto) s += g(re(-58, -78, 116, 66, 9, '#8A3B4A') + re(-46, -108, 92, 38, 6, '#6B2A38') + re(-38, -101, 76, 22, 3, '#CFE0B8') + [0, 1, 2, 3].map(i => [0, 1].map(k => re(-46 + i * 25, -64 + k * 17, 18, 11, 3, k && i === 3 ? '#F0B52E' : '#F3E6D0')).join('')).join('') + re(-66, -16, 132, 18, 5, '#5B2430'), 'translate(1588,752)');
  return s;
}
const passe = (l) => re(1500, 330, 262, 256, 10, '#8A6243') + re(1514, 344, 234, 214, 4, '#F3D58C') + re(1514, 344, 234, 60, 0, '#E3BE74') + [1540, 1580, 1690].map((x, i) => li(`M${x},344 v26`, '#6E4A33', 4) + (i % 2 ? pa(`M${x - 18},370 h36 v12 q0,12 -18,12 t-18,-12Z`, '#7E8B87') : ci(x, 384, 15, '#A8583A'))).join('');

// ---------- montaggio ----------
let svg, V = {}, firma = '';
Sc.monta = (contenitore) => {
  contenitore.innerHTML = '<svg id="sala" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="La sala vista dal bancone"><g id="s-fondo"></g><g id="s-passe"></g><g id="s-sedie"></g><g id="s-seduti"></g><g id="s-tavoli"></g><g id="s-luce"></g><g id="s-clienti"></g><g id="s-banco"></g><g id="s-gatto" tabindex="0" role="button" aria-label="Accarezza Claude"></g><g id="s-piatti"></g><g id="s-nuvole"></g><g id="s-effetti"></g></svg>';
  svg = contenitore.firstChild; for (const k of ['fondo', 'passe', 'sedie', 'seduti', 'tavoli', 'luce', 'clienti', 'banco', 'gatto', 'piatti', 'nuvole', 'effetti']) V[k] = svg.querySelector('#s-' + k);
  new ResizeObserver(() => { misura(); Sc.ridisegna(true); }).observe(contenitore); misura();
  svg.addEventListener('click', e => { const t = e.target.closest('[data-c]'); if (t) tocca(+t.dataset.c); });
  svg.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const t = e.target.closest('[data-c]'); if (t) { e.preventDefault(); tocca(+t.dataset.c); } else if (e.target.closest('#s-gatto')) { e.preventDefault(); carezza(); } });
  V.gatto.addEventListener('click', carezza);
};
let cam = { x: 0, y: 0, w: 1600, h: 900 }, stretto = false;
function misura() {
  const r = svg.parentElement.getBoundingClientRect(), a = Math.max(.3, r.width / Math.max(1, r.height)); let h = 900, w = h * a; if (w < 700) { w = 700; h = w / a; } if (w > 2200) { w = 2200; h = w / a; }
  const k = clamp((w - 700) / 900, 0, 1), cx = 750 + 115 * k, bas = h > 900 ? 940 + (h - 900) * .42 : 905; cam = { x: cx - w / 2, y: bas - h, w, h }; stretto = w < 1180; svg.setAttribute('viewBox', [cam.x, cam.y, w, h].map(n => n.toFixed(1)).join(' '));
}
const liberi = () => SLOT.map((x, i) => [x, i]).filter(([x]) => x - 112 > cam.x - 26 && x + 112 < cam.x + cam.w + 26).filter(([x]) => stretto || Math.abs(x - gattoX()) > 150);
const gattoX = () => stretto ? cam.x + cam.w - 84 : 1385;
Sc.ridisegna = forza => {
  const l = M.qui(); if (!l || !svg) return; const f = M.fase().id, w = M.meteo(l), k = [l.id, f, w, JSON.stringify(l.arredo), l.tipi, l.migl.tavoli, stretto, l.staff.map(p => p.id + p.riposo), l.menu.length, l.arredo.quadri === 'lavagna' && l.menu.slice(0, 3).map(m => m.id)].join();
  if (!forza && k === firma) return; firma = k; const notte = f === 'cena' || f === 'chiusura', acc = notte || f === 'aperitivo' || w === 'pioggia' || w === 'neve';
  V.fondo.innerHTML = parete(l) + pavimento(l) + porta(notte) + finestra(l, f, w) + mensola(l) + quadri(l);
  const cuo = l.staff.find(p => p.ruolo === 'cucina' && !p.riposo), sala = l.staff.find(p => p.ruolo === 'sala' && !p.riposo);
  V.passe.innerHTML = passe(l) + (cuo ? `<svg x="1514" y="344" width="234" height="214" viewBox="1514 344 234 214"><g transform="translate(1640,600) scale(.66)"><g class="respira">${A.persona(cuo.p, 'calmo')}${re(-58, -348, 116, 40, 10, '#FBF6EC')}${[-40, 0, 40].map(x => ci(x, -356, 34, '#FBF6EC')).join('')}</g></g></svg>` : '') + re(1500, 558, 262, 24, 4, '#A5774D') + piante(l) + (sala ? `<g class="cameriere"><g transform="translate(1210,632) scale(.56)">${re(-40, -14, 33, 104, 4, '#4A3A42') + re(7, -14, 33, 104, 4, '#4A3A42') + re(-46, 84, 42, 15, 7, '#2F2229') + re(4, 84, 42, 15, 7, '#2F2229')}<g class="respira">${A.persona(sala.p, 'calmo')}</g></g></g>` : '');
  const n = Math.min(6, 4 + l.migl.tavoli); let a = '', b = ''; for (let i = 0; i < n; i++) { const t = tavolo(l, i); a += t.sedia; b += t.tavolo; } V.sedie.innerHTML = a; V.tavoli.innerHTML = b;
  const [lc, lo] = luce(f, w), gid = nid('al'); V.luce.innerHTML = re(X0, -900, W, 1640, 0, lc, `opacity="${lo}" class="tinta"`) + (acc ? `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="#FFD98A" stop-opacity=".5"/><stop offset=".45" stop-color="#FFC66A" stop-opacity=".2"/><stop offset="1" stop-color="#FFC66A" stop-opacity="0"/></radialGradient></defs>` + [286, 750, 1180, 1610].map(x => el(x, 220, 400, 420, `url(#${gid})`)).join('') : '') + lampade(l, acc);
  V.banco.innerHTML = bancone(l) + attrezzi(l, stretto); gatto();
  svg.dataset.stretto = stretto ? 1 : '';
};
let posa = 'seduto', posaT = 0;
function gatto() {
  const l = M.qui(), t = val(l, 'cuccia')[0], c = val(l, 'cuccia')[3], x = gattoX(), k = stretto ? .68 : 1, d = posa === 'dorme'; let s = '', dy = 0;
  if (t === 'cuscino') { s = pa('M-116,6 C-130,-18 -96,-24 0,-24 C96,-24 130,-18 116,6 C96,18 -96,18 -116,6Z', c) + li('M-104,0 C-60,8 60,8 104,0', sc(c, .2), 4); dy = -16; }
  if (t === 'trono') { s = pa('M-118,8 C-134,-26 -96,-32 0,-32 C96,-32 134,-26 118,8 C96,20 -96,20 -118,8Z', c) + li('M-108,-2 C-60,8 60,8 108,-2', '#E3A02C', 5) + [-120, 120].map(u => ci(u, -2, 9, '#E3A02C') + li(`M${u},6 v16 M${u - 5},6 v13 M${u + 5},6 v13`, '#E3A02C', 3)).join(''); dy = -24; }
  const dav = t === 'cesta' ? pa('M-118,-34 H118 C116,2 98,16 0,16 C-98,16 -116,2 -118,-34Z', c) + li('M-114,-22 H114 M-110,-8 H110 M-98,5 H98', sc(c, .2), 4) + li('M-118,-34 H118', ch(c, .2), 10) : t === 'scatola' ? pa('M-108,-46 H108 V14 H-108Z', c) + re(60, -46, 48, 60, 0, sc(c, .14)) + pa('M-108,-46 L-136,-26 L-130,-18 L-108,-34Z M108,-46 L136,-26 L130,-18 L108,-34Z', ch(c, .1)) + re(-30, -46, 60, 14, 0, '#E3C08A') : '';
  if (dav) dy = -8;
  V.gatto.innerHTML = `<g transform="translate(${x},772) scale(${k})">${el(0, 6, 112, 13, '#3B1B24', 'opacity=".16"')}${s}<g transform="translate(0,${dy})">${A.gatto(posa)}</g>${dav}</g>`;
  V.gatto.classList.toggle('dorme', d);
}
function carezza() {
  const S = M.S; S.stat.carezze++; const era = posa; posa = 'felice'; posaT = 3.2; gatto(); G.AUDIO && G.AUDIO.sfx('fusa');
  const x = gattoX(); for (let i = 0; i < 3; i++) effetto(pa('M0,8 C-14,-2 -12,-14 -4,-14 C-1,-14 0,-11 0,-10 C0,-11 1,-14 4,-14 C12,-14 14,-2 0,8Z', ['#D9553F', '#E98A9A', '#F0B52E'][i]), x - 40 + i * 40, 560 - i % 2 * 24, 'cuore', 1500, i * 120);
  if (S.stat.carezze % 9 === 3) G.UI.gatto(pick(ST.CONSIGLI)); else if (era === 'dorme') G.UI.toast('Claude ha aperto un occhio. Ti ha perdonato.'); M.trag();
}
function effetto(d, x, y, cl, ms = 1400, rit = 0) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('transform', `translate(${x},${y})`); e.innerHTML = `<g class="${cl}" style="animation-delay:${rit}ms">${d}</g>`; V.effetti.append(e); setTimeout(() => e.remove(), ms + rit); }
Sc.effetto = effetto;

// ---------- clienti ----------
let nc = 0; const el_ = (cl, c) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('class', cl); if (c) e.dataset.c = c; return e; };
const K = () => 1 + (M.S.vel - 1) * .22;
const aiuto = l => ({ sala: l.staff.some(p => p.ruolo === 'sala' && !p.riposo), cuoco: l.staff.some(p => p.ruolo === 'cucina' && !p.riposo) });
Sc.fuochi = l => 2 + l.migl.cucina;
Sc.attiva = true;
M.trattieni = () => Sc.attiva && Sc.clienti.some(c => c.stato !== 'via');
Sc.svuota = () => { for (const c of Sc.clienti) { c.g.remove(); c.nu && c.nu.remove(); c.pi && c.pi.remove(); } Sc.clienti = []; for (const t of Sc.tavoli) t && t.g.remove(); Sc.tavoli = []; };
// il motore chiede: questo cliente lo disegniamo?
Sc.accogli = l => {
  if (!Sc.attiva || document.hidden) return false;
  const oc = new Set(Sc.clienti.filter(c => c.slot >= 0).map(c => c.slot)), v = liberi().filter(([, i]) => !oc.has(i)); if (!v.length) return false;
  if (stretto && Sc.clienti.filter(c => c.slot >= 0).length >= 3) return false;
  let chi = null; const pres = Sc.clienti.filter(c => c.chi).map(c => c.chi.id); if (!pres.length && Math.random() < (M.S.stat.mano === 2 && !Object.values(M.S.abituali).some(a => a.v) ? 1 : M.S.stat.mano < 12 && M.S.stat.mano > 1 ? .28 : .11)) chi = M.scegliAbituale(pres);
  const m = M.scegliPiatto(l, chi); if (!m) { l.oggi.finite++; Sc.vuoto = 1; return true; }
  const w = M.meteo(l), [x, slot] = v.length > 1 && Math.random() < .5 ? v[Math.floor(v.length / 2)] : pick(v);
  const c = { id: ++nc, chi, p: chi ? chi.p : A.passante(w === 'neve' || [11, 0, 1].includes(M.S.mese)), m, slot, x, stato: 'entra', t: 0, att: 0, umore: 'calmo' };
  if (!chi && Math.random() < .16 && l.menu.length > 3) { const g_ = D.PIATTI[m.id].gusti; c.voglia = pick(g_.filter(k => VOGLIE[k])); if (c.voglia) c.m = null; }
  if (chi) M.S.viste[chi.id] = 1;
  c.g = el_('cliente', c.id); c.g.setAttribute('role', 'button'); c.g.setAttribute('tabindex', '0'); c.g.setAttribute('aria-label', chi ? chi.nome : 'Cliente'); c.g.style.transform = `translate(150px,${BY - 10}px) scale(.8)`; disegna(c); V.clienti.append(c.g); Sc.clienti.push(c);
  const dur = 1.5 / Math.sqrt(K()); c.g.style.transition = `transform ${dur}s cubic-bezier(.3,.7,.3,1)`; requestAnimationFrame(() => requestAnimationFrame(() => { c.g.style.transform = `translate(${x}px,${BY}px) scale(1)`; })); c.dur = dur; G.AUDIO && G.AUDIO.sfx('porta'); return true;
};
const VOGLIE = { caldo: 'qualcosa di caldo', fresco: 'qualcosa di fresco', dolce: 'qualcosa di dolce', leggero: 'qualcosa di leggero', sostanzioso: 'qualcosa di sostanzioso', piccante: 'qualcosa di piccante', mare: 'un sapore di mare', terra: 'un sapore di terra', verdura: 'tante verdure', vino: 'qualcosa da brindare' };
Sc.VOGLIE = VOGLIE;
const disegna = c => { c.g.innerHTML = `<g class="passo"><g class="respira" style="animation-delay:${-(c.id % 7) * .5}s">${A.persona(c.p, c.umore)}</g></g>${c.chi ? g(re(-62, -34, 124, 34, 10, '#FBF3E4') + `<text y="-11" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="21" fill="#5B2430">${c.chi.nome}</text>`, 'translate(0,-24)') : ''}<rect x="-108" y="-360" width="216" height="360" fill="transparent"/>`; };
const umore = (c, u) => { if (c.umore !== u) { c.umore = u; disegna(c); } };
function nuvola(c, dentro, w, cl = '', h = 104) {
  if (!c.nu) { c.nu = el_('nuvola', c.id); c.nu.setAttribute('transform', `translate(${c.x},${BY - 372})`); V.nuvole.append(c.nu); }
  c.nu.innerHTML = `<g class="nuvi ${cl}">${pa(`M${-w / 2 + 22},${-h} H${w / 2 - 22} Q${w / 2},${-h} ${w / 2},${-h + 22} V-22 Q${w / 2},0 ${w / 2 - 22},0 H13 L0,17 L-13,0 H${-w / 2 + 22} Q${-w / 2},0 ${-w / 2},-22 V${-h + 22} Q${-w / 2},${-h} ${-w / 2 + 22},${-h}Z`, '#FFFAF0', 'stroke="#3B1B24" stroke-opacity=".12" stroke-width="3"')}${dentro}</g>`;
}
const viaNuvola = c => { if (c.nu) { c.nu.remove(); c.nu = null; } };
const anello = (r, sw, c, id) => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" class="${id}" transform="rotate(-90)" stroke-dasharray="0 999"/>`;
const arco = (e, r, v) => { const q = 2 * Math.PI * r; e.setAttribute('stroke-dasharray', `${Math.max(0, v * q)} ${q + 9}`); };
function chiede(c) {
  c.stato = 'chiede'; c.t = 0; umore(c, 'calmo');
  nuvola(c, `<g transform="translate(0,-46)">${anello(33, 6, '#E3A02C', 'paz')}${c.chi ? g(pa('M0,16 C-26,-2 -22,-22 -8,-22 C-2,-22 0,-16 0,-15 C0,-16 2,-22 8,-22 C22,-22 26,-2 0,16Z', '#C4583C'), 'translate(0,2)') : re(-15, -20, 30, 38, 4, '#F6E3C0') + li('M-8,-10 H8 M-8,-1 H8 M-8,8 H3', '#8A3B4A', 3.500)}</g>`, 92, 'chiama', 92);
}
function ordina(c, m, l) {
  if (!m || !M.disponibile(l, m.id)) { m = M.scegliPiatto(l, c.chi); if (!m) return via(c, 'triste'); }
  c.m = m; M.prendiIngredienti(l, m.id); c.stato = 'coda'; c.t = 0; nuvola(c, `<svg x="-44" y="-98" width="88" height="88" viewBox="0 0 100 100">${A.piatto(m.id)}</svg>`, 108); umore(c, 'felice'); G.AUDIO && G.AUDIO.sfx('nota');
}
const DORO = [.76, .97], PERF = [.83, .92];
function cucina(c) {
  c.stato = 'cuoce'; c.t = 0; c.tempo = D.PIATTI[c.m.id].tempo * .5 + 1.2; c.pi = el_('incottura', c.id); c.pi.setAttribute('transform', `translate(${c.x},${BY + 74})`); const q = 2 * Math.PI * 66;
  c.pi.innerHTML = `<g class="entra-piatto">${ci(0, 0, 78, '#FFFAF0')}${ci(0, 0, 66, 'none', 'stroke="#EBDCC4" stroke-width="13"')}<circle r="66" fill="none" stroke="#F0B52E" stroke-width="13" transform="rotate(${-90 + DORO[0] * 360})" stroke-dasharray="${(DORO[1] - DORO[0]) * q} ${q}"/><circle r="66" fill="none" stroke="#C4432F" stroke-width="13" transform="rotate(${-90 + PERF[0] * 360})" stroke-dasharray="${(PERF[1] - PERF[0]) * q} ${q}" opacity=".85"/>${`<g class="cibo"><svg x="-47" y="-50" width="94" height="94" viewBox="0 0 100 100">${A.piatto(c.m.id)}</svg></g>`}<g class="lanc">${li('M0,-54 V-80', '#5B2430', 7)}${ci(0, -82, 7, '#5B2430')}</g></g>`; V.piatti.append(c.pi); c.la = c.pi.querySelector('.lanc');
}
function impiatta(c, qual, mano, perf) {
  const l = M.qui(), r = M.servi(l, c.m, { qual, attesa: clamp(c.att, 0, 1.2), chi: c.chi, mano, perfetto: perf }); c.r = r; c.stato = 'mangia'; c.t = 0; c.qual = qual;
  c.pi.classList.add('servito'); c.pi.style.transform = `translate(${c.x}px,${BY + 74}px)`; c.pi.removeAttribute('transform'); c.pi.innerHTML = `<g><svg x="-56" y="-62" width="112" height="112" viewBox="0 0 100 100">${A.piatto(c.m.id)}</svg></g>`; requestAnimationFrame(() => c.pi && (c.pi.style.transform = `translate(${c.x}px,${BY + 8}px)`));
  viaNuvola(c); umore(c, r.st >= 4 ? 'felice' : r.st >= 3 ? 'gusto' : 'pensa');
  const st = r.st >= 4.5 ? '#C4432F' : '#5B2430'; effetto(`<g font-family="Caprasimo,serif" text-anchor="middle">${re(-74, -36, 148, 50, 25, '#FFFAF0')}<text x="-18" y="0" font-size="27" fill="${st}">${String(r.st).replace('.', ',')}</text><path transform="translate(2,-24) scale(1.02)" d="M12 3.500 14.700 9l6 .9-4.400 4.200 1 6L12 17.300 6.700 20.100l1-6L3.300 9.900l6-.9z" fill="#E3A02C"/></g>`, c.x, BY - 350, 'sale', 1700);
  effetto(`<text font-family="Caprasimo,serif" text-anchor="middle" font-size="25" fill="#FFF3D6" stroke="#5B2430" stroke-width="7" paint-order="stroke">+${String(r.tot).replace('.', ',')}</text>`, c.x + 84, BY - 60, 'sale', 1500, 200); G.AUDIO && G.AUDIO.sfx(perf ? 'perfetto' : 'moneta');
  if (perf) { effetto(`<text font-family="Caprasimo,serif" text-anchor="middle" font-size="34" fill="#FFF3D6" stroke="#8E2E20" stroke-width="9" paint-order="stroke">Perfetto!</text>`, c.x, BY + 60, 'sale', 1500); }
  if (c.chi) { M.visita(c.chi.id, r.st); }
}
function parla(c) { if (!M.storiaPronta(c.chi.id)) return false; c.stato = 'racconta'; c.t = 0; nuvola(c, `<g transform="translate(0,-42)">${[-20, 0, 20].map((x, i) => `<circle class="punto" style="animation-delay:${i * .16}s" cx="${x}" r="7.500" fill="#8A3B4A"/>`).join('')}</g>`, 104, 'chiama', 84); umore(c, 'parla'); return true; }
function siedi(c) {
  const l = M.qui(), n = Math.min(6, 4 + l.migl.tavoli), i = [2, 1, 3, 0, 4, 5].find(k => k < n && !Sc.tavoli[k]); viaNuvola(c); if (c.pi) { c.pi.remove(); c.pi = null; } const u = c.umore === 'pensa' ? 'calmo' : c.umore;
  if (i === undefined || Math.random() < .12) return via(c);
  c.slot = -1; c.stato = 'via'; const e = el_('seduto'); e.innerHTML = `<g transform="translate(${TAV[i]},606) scale(.5)"><g class="respira" style="animation-delay:${-(c.id % 5) * .6}s">${A.persona(c.p, u === 'felice' ? 'felice' : 'gusto')}</g></g>`; const pi = `<svg x="${TAV[i] - 34}" y="556" width="62" height="62" viewBox="0 0 100 100">${A.piatto(c.m.id)}</svg>`; const q = el_('piattino'); q.innerHTML = pi;
  c.g.classList.add('esce'); c.g.style.transition = 'transform .7s cubic-bezier(.4,0,.6,1), opacity .5s .2s'; c.g.style.transform = `translate(${TAV[i]}px,${BY - 70}px) scale(.6)`; c.g.style.opacity = 0;
  Sc.tavoli[i] = { g: e, t: 0, dur: rnd(26, 60), chi: c.chi }; setTimeout(() => { if (Sc.tavoli[i] && Sc.tavoli[i].g === e) { V.seduti.append(e); V.tavoli.append(q); Sc.tavoli[i].q = q; } c.g.remove(); Sc.clienti = Sc.clienti.filter(k => k !== c); }, 560);
}
function via(c, u) {
  viaNuvola(c); if (c.pi) { c.pi.remove(); c.pi = null; } if (u) umore(c, u); c.slot = -1; c.stato = 'via'; c.g.style.transition = `transform 1.2s cubic-bezier(.5,0,.8,.6), opacity .4s .8s`; c.g.style.transform = `translate(120px,${BY - 10}px) scale(.8)`; c.g.style.opacity = 0; setTimeout(() => { c.g.remove(); Sc.clienti = Sc.clienti.filter(k => k !== c); }, 1250);
}
function tocca(id) {
  const c = Sc.clienti.find(k => k.id === id), l = M.qui(); if (!c || Sc.pausa) return;
  if (c.stato === 'chiede') { if (c.voglia) return G.UI.scegliPiatto(c, m => { if (c.stato !== 'chiede') return; c.azz = D.PIATTI[m.id].gusti.includes(c.voglia); ordina(c, m, l); c.mano = true; }); c.mano = true; if (c.chi && !c.sal) { c.sal = 1; G.UI.battuta(c.chi, pick(c.chi.saluto)); } return ordina(c, c.m, l); }
  if (c.stato === 'cuoce') { const v = c.t / c.tempo; if (v < DORO[0]) { c.pi.classList.remove('scuoti'); void c.pi.getBoundingClientRect(); c.pi.classList.add('scuoti'); G.UI.suggerisci('presto', 'Ancora un attimo: tocca quando la lancetta è sulla parte dorata.'); return; } const perf = v >= PERF[0] && v <= PERF[1]; let q = perf ? 1 : v <= DORO[1] ? .84 : clamp(.78 - (v - DORO[1]) * .7, .45, .78); if (c.azz === true) q = Math.min(1.12, q + .16); if (c.azz === false) q -= .2; return impiatta(c, q, true, perf); }
  if (c.stato === 'racconta') { const r = M.leggiStoria(c.chi.id); if (r) { viaNuvola(c); c.stato = 'mangia'; c.t = 3; c.detto = 1; umore(c, 'felice'); G.UI.storia(c.chi, r); } return; }
  if (c.chi && c.stato === 'mangia') G.UI.battuta(c.chi, pick(c.chi.saluto));
}
Sc.tocca = tocca;
Sc.passo = dt => {   // dt in secondi veri
  const l = M.qui(); if (!l || !Sc.attiva) return; const k = K(), a = aiuto(l), del = l.delega;
  posaT -= dt; if (posaT < 0) { const p = Math.random() < (M.fase().id === 'pomeriggio' || M.fase().id === 'chiusura' ? .75 : .4) ? 'dorme' : 'seduto'; posaT = rnd(25, 60); if (p !== posa) { posa = p; gatto(); } }
  if (!Sc.pausa) for (let i = 0; i < Sc.tavoli.length; i++) { const t = Sc.tavoli[i]; if (!t) continue; t.t += dt * k; if (t.t > t.dur) { t.g.classList.add('svanisce'); t.q && t.q.remove(); setTimeout(() => t.g.remove(), 500); Sc.tavoli[i] = null; } }
  if (Sc.pausa) return;
  const cuoc = Sc.clienti.filter(c => c.stato === 'cuoce').length; let posto = Sc.fuochi(l) + (del ? 2 : 0) - cuoc;
  for (const c of [...Sc.clienti]) {
    c.t += dt;
    if (c.stato === 'entra') { if (c.t >= c.dur) chiede(c); }
    else if (c.stato === 'chiede') {
      c.att += dt / 80; const e = c.nu && c.nu.querySelector('.paz'); if (e) { arco(e, 33, clamp(1 - c.att, 0, 1)); if (c.att > .6) e.setAttribute('stroke', '#C4432F'); } if (c.att > .75) umore(c, 'pensa');
      if ((del && c.t > 1.1 / k + .5) || (a.sala && c.t > 16)) { if (c.voglia) { const v = l.menu.filter(m => D.PIATTI[m.id].gusti.includes(c.voglia) && M.disponibile(l, m.id)); c.m = v.length ? pick(v) : null; c.azz = v.length > 0; } ordina(c, c.m, l); }
      else if (c.att > 1.25) { l.oggi.persi++; l.nota = clamp(l.nota - .3, 0, 100); via(c, 'triste'); }
    }
    else if (c.stato === 'coda') { c.att += dt / 110; if (posto > 0) { posto--; cucina(c); } }
    else if (c.stato === 'cuoce') {
      const v = c.t / c.tempo; c.la.style.transform = `rotate(${Math.min(v, 1.22) * 360}deg)`; if (v > DORO[0] && !c.oro) { c.oro = 1; c.pi.classList.add('oro'); if (!del) G.AUDIO && G.AUDIO.sfx('ding'); } if (v > DORO[1] && c.oro === 1) { c.oro = 2; c.pi.classList.remove('oro'); }
      if (del ? v > .88 : a.cuoco ? v > 1.12 : v > 1.22) { let q = a.cuoco ? M.qualStaff(l) + rnd(-.1, .1) : .5; if (c.azz) q += .12; impiatta(c, clamp(q, .2, 1), false); }
    }
    else if (c.stato === 'mangia') { if (c.t > 1.2 && c.chi && !c.detto && M.storiaPronta(c.chi.id)) parla(c); else if (c.t > (c.chi ? 5.5 : 2.6) / Math.sqrt(k)) siedi(c); }
    else if (c.stato === 'racconta') { if (c.t > 45) siedi(c); }
  }
};
})(globalThis);
