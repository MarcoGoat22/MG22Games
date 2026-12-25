// Mezzi visti dall'alto, muso a destra. 100 = una casella
const MEZZI = (() => {
  const V = '#22384a', R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`, P = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const ombra = L => R(9, 15, L - 14, 80, 24, '#00000038'), ruote = xs => xs.map(x => R(x, 8, 24, 9, 4, '#1a1c20') + R(x, 83, 24, 9, 4, '#1a1c20')).join(''), fari = L => R(L - 15, 20, 8, 15, 4, '#fff3b8') + R(L - 15, 65, 8, 15, 4, '#fff3b8') + R(7, 21, 6, 13, 3, '#c4202c') + R(7, 66, 6, 13, 3, '#c4202c');
  const chiaro = (c, k) => { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  // utilitaria bombata
  const auto = (c, tetto = '', sotto = '') => ombra(200) + ruote([32, 142]) + P('M30 11H150Q194 14 194 50T150 89H30Q6 86 6 50T30 11Z', c) + P('M30 11H150Q194 14 194 50H6Q6 14 30 11Z', '#ffffff1f') + sotto + P('M128 19Q148 50 128 81L112 74Q121 50 112 26Z', V) + P('M44 21Q30 50 44 79L58 73Q50 50 58 27Z', V) + P('M62 17H108L102 23H67ZM62 83H108L102 77H67Z', V) + R(56, 25, 58, 50, 13, chiaro(c, .16)) + fari(200) + tetto;
  const M2 = [
    c => auto(c), // liscia
    c => auto(c, R(68, 31, 34, 38, 5, '#f7f1e3') + [76, 84, 92].map(x => R(x, 31, 2.500, 38, 0, '#cdbfa2')).join('')), // tettuccio di tela
    c => auto(c, R(60, 28, 5, 44, 2, '#3b3f45') + R(100, 28, 5, 44, 2, '#3b3f45') + R(54, 34, 58, 13, 4, '#c98a4b') + R(58, 51, 46, 15, 4, '#5d86a8') + P('M66 34V47M96 34V47M70 51V66M92 51V66', 'none', 'stroke="#3b2a1a" stroke-width="3"')), // valigie sul tetto
    c => auto(c, '', P('M20 40H190V46H20ZM20 54H190V60H20Z', '#ffffffd9')), // strisce sportive
    c => ombra(200) + ruote([32, 142]) + P('M30 11H150Q194 14 194 50T150 89H30Q6 86 6 50T30 11Z', c) + P('M132 19Q150 50 132 81L118 76Q128 50 118 24Z', V) + R(40, 21, 74, 58, 14, '#5b3a26') + R(78, 25, 22, 22, 7, '#e8c79a') + R(78, 53, 22, 22, 7, '#e8c79a') + R(46, 25, 20, 50, 7, '#e8c79a') + C(108, 36, 8, '#1a1c20') + C(108, 36, 4.500, '#5b3a26') + fari(200) // scoperta
  ];
  const ape = c => ombra(200) + R(30, 7, 26, 9, 4, '#1a1c20') + R(30, 84, 26, 9, 4, '#1a1c20') + R(8, 12, 116, 76, 7, chiaro(c, -.25)) + R(15, 19, 102, 62, 4, '#8a6a43') + [[34, 36], [62, 34], [90, 37], [36, 64], [64, 66], [92, 63], [49, 50], [77, 50]].map(([x, y], i) => C(x, y, 14, i % 3 ? '#3f9a4c' : '#57b862') + P(`M${x - 8} ${y - 8}Q${x} ${y} ${x + 8} ${y + 8}`, 'none', 'stroke="#256b34" stroke-width="3"')).join('') + P('M128 16H158Q192 26 192 50T158 84H128Z', c) + P('M160 23Q182 50 160 77L150 71Q165 50 150 29Z', V) + R(130, 26, 20, 48, 6, chiaro(c, .18)) + R(184, 43, 7, 14, 3.500, '#fff3b8');
  const taxi = () => auto('#f6f6f2', R(74, 36, 22, 28, 4, '#ffc83d') + R(82, 40, 6, 20, 2, '#1a1c20'), P('M20 13H60V19H20ZM20 81H60V87H20Z', '#1a1c20'));
  const lungo = (c, d) => ombra(300) + ruote([44, 224]) + R(6, 10, 288, 80, 18, c) + d + R(284, 19, 8, 15, 4, '#fff3b8') + R(284, 66, 8, 15, 4, '#fff3b8') + R(7, 20, 6, 13, 3, '#c4202c') + R(7, 67, 6, 13, 3, '#c4202c');
  const M3 = [
    c => lungo(c, P('M262 19Q274 50 262 81L250 77V23Z', V) + [28, 74, 120, 166].map(x => R(x, 13, 38, 7, 3, V) + R(x, 80, 38, 7, 3, V)).join('') + R(24, 25, 216, 50, 9, chiaro(c, .2)) + R(54, 36, 40, 28, 5, '#ffffff66') + R(150, 36, 40, 28, 5, '#ffffff66')), // autobus
    c => lungo(c, P('M256 19Q276 50 256 81L240 76V24Z', V) + R(12, 15, 210, 70, 7, '#fff7e8') + [22, 62, 102, 142, 182].map(x => R(x, 15, 20, 70, 0, c)).join('') + C(118, 50, 25, '#fff7e8') + P('M108 48H128L118 72Z', '#d79a4e') + C(118, 40, 12, '#ff8fb0') + C(118, 29, 4, '#d4202f')), // gelati
    c => lungo(c, P('M262 20Q278 50 262 80L250 76V24Z', V) + R(12, 14, 222, 72, 4, '#8f6b45') + R(20, 20, 66, 40, 6, '#c2554d') + R(24, 24, 28, 32, 5, '#d8736b') + R(55, 24, 28, 32, 5, '#d8736b') + R(20, 65, 90, 15, 3, '#e9e1cf') + R(94, 20, 36, 40, 3, '#d9a860') + P('M94 40H130M112 20V60', 'none', 'stroke="#a87a3c" stroke-width="4"') + R(138, 20, 42, 58, 20, '#4f8f5a') + C(159, 49, 9, '#7a4a2c') + R(188, 20, 38, 27, 3, '#d9a860') + R(188, 52, 38, 27, 3, '#c79347') + P('M188 33H226M188 65H226', 'none', 'stroke="#a87a3c" stroke-width="4"')), // traslochi
    c => lungo('#fdfdfb', P('M236 20Q256 50 236 80L218 75V25Z', V) + P('M52 22Q38 50 52 78L66 74V26Z', V) + [82, 128, 174].map(x => R(x, 14, 38, 7, 3, V) + R(x, 79, 38, 7, 3, V)).join('') + R(70, 26, 140, 48, 8, '#ffffff') + P('M286 50 240 24M286 50 240 76', 'none', 'stroke="#f29bb5" stroke-width="5"') + [[262, 50], [120, 50], [140, 42], [140, 58], [158, 50]].map(([x, y], i) => C(x, y, 10, i % 2 ? '#f29bb5' : '#e8567f') + C(x, y, 4, '#fff')).join('') + P('M8 30-0 22M8 70-2 78', 'none', 'stroke="#aaa" stroke-width="4"')) // sposi
  ];
  const TINTE = ['#3f8fd2', '#f2a93b', '#5fae72', '#e9dcc0', '#8a6fc0', '#4fb8b0', '#c98f63', '#7f8a96', '#e88fa8'], TL = ['#e8792b', '#f07fa0', '#3c6fb0', '#fff'];
  const mia = () => auto('#e2231a', R(68, 31, 34, 38, 5, '#fff4e0') + P('M85 57C70 46 74 37 80 37Q84 37 85 41 86 37 90 37C96 37 100 46 85 57Z', '#e2231a')) ;
  // disegno del mezzo numero i nella strada «seme»
  function mezzo(i, len, seme) { if (!i) return mia(); if (len === 3) { const k = (i + seme) % 4; return M3[k](TL[k]); } const k = (i * 5 + seme) % 9, c = TINTE[(i * 2 + seme) % 9]; return k === 7 ? ape(c) : k === 8 ? taxi() : M2[k % 5](c); }
  const svg = (i, len, seme, o = 0, st = '') => `<svg viewBox="${o ? `0 0 100 ${len * 100}` : `0 0 ${len * 100} 100`}" ${st}>${o ? `<g transform="translate(100) rotate(90)">${mezzo(i, len, seme)}</g>` : mezzo(i, len, seme)}</svg>`;
  return { mezzo, svg, M2, M3, ape, taxi, mia, TINTE, TL };
})();
if (typeof module !== 'undefined') module.exports = MEZZI;
