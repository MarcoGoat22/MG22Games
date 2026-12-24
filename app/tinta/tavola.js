// La tavola: 12 tinte in orizzontale, 15 gradini dal chiaro allo scuro. Colori calcolati in OKLCH, restando dentro quelli che lo schermo sa fare.
const COL = 12, RIG = 15;
const lab = (() => {
  const H = [358, 18, 40, 62, 86, 108, 134, 164, 208, 250, 286, 326], cache = {};
  const rgb = (L, C, h) => { const a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180), l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; };
  const g = v => Math.round(255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055));
  return (c, r) => { const k = c + ',' + r; if (cache[k]) return cache[k]; const L = .955 - r * (.955 - .27) / 14; let C = .3, v; do { C -= .004; v = rgb(L, C, H[c]); } while (C > .01 && v.some(x => x < 0 || x > 1)); v = rgb(L, C * .97, H[c]); return cache[k] = '#' + v.map(x => Math.max(0, Math.min(255, g(Math.max(0, x)))).toString(16).padStart(2, '0')).join(''); };
})();
if (typeof module !== 'undefined') module.exports = { COL, RIG, lab };
