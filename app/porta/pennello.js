// Disegni in tre inchiostri (rosa, blu, giallo) con il colore un po' fuori registro, come una stampa artigianale. Tela 360x500.
const K = (() => {
  const P = '#ff6b8b', B = '#3c5be0', D = '#1b1c5a', Y = '#ffd23f', W = '#fdfcf8', PP = 'url(#pp)', PB = 'url(#pb)', PY = 'url(#py)', PD = 'url(#pd)';
  const ret = (id, c, r = 1.700, s = 6) => `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="${c}"/></pattern>`;
  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${ret('pp', P)}${ret('pb', B, 1.600)}${ret('py', Y, 2.200)}${ret('pd', D, 1.500)}</defs></svg>`;
  const f = n => +(+n).toFixed(1);
  // ogni forma: colore spostato di 2, contorno al suo posto
  const r = (x, y, w, h, c = 'none', rx = 0, s = 2.400) => `${c !== 'none' ? `<rect x="${f(x + 2)}" y="${f(y + 2)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${c}"/>` : ''}${s ? `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="none" stroke="${D}" stroke-width="${s}"/>` : ''}`;
  const c = (x, y, q, k = 'none', s = 2.400) => `${k !== 'none' ? `<circle cx="${f(x + (s ? 2 : 0))}" cy="${f(y + (s ? 2 : 0))}" r="${f(q)}" fill="${k}"/>` : ''}${s ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(q)}" fill="none" stroke="${D}" stroke-width="${s}"/>` : ''}`;
  const p = (d, k = 'none', s = 2.400) => `${k !== 'none' ? `<path d="${d}" fill="${k}" ${s ? 'transform="translate(2 2)"' : ''}/>` : ''}${s ? `<path d="${d}" fill="none" stroke="${D}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"/>` : ''}`;
  const l = (d, s = 2.400, k = D) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const t = (x, y, s, n = 16, k = D, a = 'middle', tit) => `<text x="${f(x)}" y="${f(y)}" font-size="${n}" text-anchor="${a}" fill="${k}" ${tit ? 'font-family="Shrikhand,serif"' : 'font-weight="700"'}>${s}</text>`;
  const g = (x, y, s, h) => `<g transform="translate(${f(x)} ${f(y)})${s && s !== 1 ? ` scale(${s})` : ''}">${h}</g>`, gira = (x, y, a, h) => `<g transform="rotate(${f(a)} ${f(x)} ${f(y)})">${h}</g>`;
  // zona toccabile, con un'area larga almeno quanto un dito
  const z = (id, nome, area, h = '') => `<g data-z="${id}" role="button" tabindex="0" aria-label="${nome}">${h}<rect x="${f(area[0])}" y="${f(area[1])}" width="${f(area[2])}" height="${f(area[3])}" fill="#fff" fill-opacity="0"/></g>`;
  const stanza = (muro, pav, y = 400) => `<rect width="360" height="500" fill="${W}"/><rect width="360" height="500" fill="${muro}"/><rect y="${y}" width="360" height="${500 - y}" fill="${pav}"/>${l(`M0 ${y}H360`)}`;
  const freccia = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${p('M-12 7 0-7 12 7Z', Y)}</g>`;
  // rulli con frecce sopra e sotto
  const rulli = (id, vv, y, w = 62, c1 = W) => { const n = vv.length, x0 = 180 - (n * w + (n - 1) * 8) / 2; return vv.map((v, i) => { const x = x0 + i * (w + 8); return z(`${id}:${i}:1`, `Colonna ${i + 1}, avanti`, [x - 3, y - 50, w + 6, 48], freccia(x + w / 2, y - 22, 0)) + r(x, y, w, 72, c1, 6) + t(x + w / 2, y + 50, v, String(v).length > 2 ? 24 : 40, D, 'middle', 1) + z(`${id}:${i}:-1`, `Colonna ${i + 1}, indietro`, [x - 3, y + 74, w + 6, 48], freccia(x + w / 2, y + 95, 180)); }).join(''); };
  const lancetta = (x, y, a, q, s) => l(`M${f(x)} ${f(y)}L${f(x + q * Math.sin(a * Math.PI / 180))} ${f(y - q * Math.cos(a * Math.PI / 180))}`, s);
  const orologio = (x, y, q, h, m, k = W) => c(x, y, q, k) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return l(`M${f(x + q * .8 * Math.sin(a))} ${f(y - q * .8 * Math.cos(a))}L${f(x + q * .9 * Math.sin(a))} ${f(y - q * .9 * Math.cos(a))}`, i % 3 ? q / 26 : q / 12); }).join('') + lancetta(x, y, (h % 12) * 30 + m / 2, q * .5, q / 9) + lancetta(x, y, m * 6, q * .74, q / 15) + c(x, y, q / 14, P, 0);
  const ruota = (x, y, q, n, k, a = 0) => { let d = ''; for (let i = 0; i < n * 4; i++) { const u = [q - 4, q + 4, q + 4, q - 4][i % 4], v = (i + [.1, .15, -.15, -.1][i % 4]) / (n * 4) * 2 * Math.PI; d += (i ? 'L' : 'M') + f(u * Math.sin(v)) + ' ' + f(-u * Math.cos(v)); } return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})">${p(d + 'Z', k)}${c(0, 0, q * .5, W)}${l(`M0 ${f(-q * .5)}V${f(q * .5)}M${f(-q * .5)} 0H${f(q * .5)}`, 3)}${c(0, 0, 5, D, 0)}</g>`; };
  // porta comune, con quello che le sta accanto
  const porta = (x, y, w, h, k, aperta) => aperta ? `${r(x, y, w, h, Y)}${p(`M${x} ${y}L${x + w * .32} ${y + 14}V${y + h - 6}L${x} ${y + h}Z`, k)}${l(`M${x + w * .5} ${y + h}L${x + w * .7} ${y + h * .6}M${x + w * .95} ${y + h}L${x + w * .8} ${y + h * .6}`, 2)}` : `${r(x - 6, y - 6, w + 12, h + 6, W)}${r(x, y, w, h, k)}${r(x + 12, y + 14, w - 24, h * .36, 'none', 3, 2)}${r(x + 12, y + h * .52, w - 24, h * .4, 'none', 3, 2)}`;
  const cartello = (h, k = W) => `<rect width="360" height="500" fill="${D}"/><g transform="translate(30 50)">${r(0, 0, 300, 400, k, 4)}${h}</g>`, piano = (muro, h) => `<rect width="360" height="500" fill="${W}"/><rect width="360" height="500" fill="${muro}" ${muro[0] === 'u' ? 'opacity=".38"' : ''}/>${h}`;
  return { P, B, D, Y, W, PP, PB, PY, PD, defs, r, c, p, l, t, g, gira, z, stanza, freccia, rulli, lancetta, orologio, ruota, porta, cartello, piano, f };
})();
if (typeof module !== 'undefined') module.exports = K;
