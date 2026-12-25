// Costruttore di castelli: lo stesso numero dà sempre lo stesso castello. d = difficoltà da 0 a 10.
const CAS = (() => {
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function castello(seme, d) {
    const r = semi(seme * 7919 + 13), k = { b: [], l: [], r: [] }, tra = (a, b) => a + r() * (b - a), uno = a => a[Math.floor(r() * a.length)], pr = p => r() < p;
    const mat = () => { const x = r(); return x < .12 + d * .035 ? 'p' : x < .42 ? 'v' : 'l'; }, B = (m, f, x, y, w, h, a) => k.b.push([m, f, x, y, w, h, a || 0].map(v => typeof v === 'number' ? +v.toFixed(3) : v));
    let nl = 0; const maxl = d < 1.500 ? 2 : d < 5 ? 3 : d < 8 ? 4 : 5, lum = (x, y, forte) => { if (nl >= maxl) return false; nl++; const q = forte && d > 6 && pr(.35) ? 2 : d > 3 && pr(.1 + d * .035) ? 1 : 0; k.l.push([x, y + [.5, .52, .72][q], q]); return true; };
    const tetto = (x, w, y) => { const q = r(); if (q < .45) B(uno(['l', 'v', 'l']), 't', x, y + .6, Math.min(w, 2.600), 1.200); else if (q < .8 && w > 1.600) { const n = Math.floor(w / .95); for (let i = 0; i < n; i++) B(uno(['p', 'l']), 'q', x - w / 2 + (i + .5) * w / n, y + .28, .55, .56); } else lum(x, y); };
    // torre a stanze: pilastri, solaio, magari una lumaca dentro
    const torre = (x, w, y, n) => { for (let i = 0; i < n; i++) { const h = uno([1.400, 1.700, 2]), m = mat(), tre = w > 2.700; for (const q of tre ? [-1, 0, 1] : [-1, 1]) B(m, 'q', x + q * (w / 2 - .25), y + h / 2, .4, h); B(uno(['l', 'l', m, 'p']), 'q', x, y + h + .18, w + .1, .36);
        if (pr(.62) || nl === 0) lum(tre ? x + uno([-1, 1]) * w / 4 : x, y, i === 0); else if (d > 2 && pr(.3)) B('b', 'q', tre ? x - w / 4 : x, y + .45, .7, .9); y += h + .36; } tetto(x, w, y); return y; };
    const pieno = (x, w, y, n) => { const c = Math.max(1, Math.round(w / .95)), m = mat(); for (let i = 0; i < n; i++) for (let j = 0; j < c; j++) B(pr(.7) ? m : mat(), 'q', x - w / 2 + (j + .5) * w / c, y + .4, w / c - .01, .8); return y + n * .8; };
    const alto = d < 1.500 ? 1 : d < 4 ? 2 : d < 7 ? 3 : 4, tipo = Math.floor(r() * 8);
    if (tipo === 0) torre(tra(11, 13.500), tra(2.200, 3.800), 0, 1 + Math.ceil(r() * alto));
    else if (tipo === 1) { torre(tra(9.800, 10.400), 1.900, 0, 1 + Math.floor(r() * alto)); torre(tra(13.600, 14.600), tra(1.900, 2.800), 0, 1 + Math.floor(r() * alto)); }
    else if (tipo === 2) { const h = tra(1, 2 + d * .3), w = tra(3.400, 4.200), x = tra(12.200, 13.600); k.r.push([x, h / 2, w, h]); torre(x, w - 1, h, 1 + Math.floor(r() * alto)); if (pr(.6)) lum(tra(8.600, 9.400), 0); }
    else if (tipo === 3) { const y = pieno(tra(9.200, 9.800), tra(.9, 1.800), 0, 2 + Math.floor(r() * (2 + d * .3))); lum(9.500, y); torre(tra(12.800, 14), tra(2, 3), 0, 1 + Math.floor(r() * alto)); }
    else if (tipo === 4) { for (const x of [9.300, 12.200, 15.100]) { if (pr(.35)) { const y = pieno(x, 1.800, 0, 1 + Math.floor(r() * 3)); lum(x, y); } else torre(x, 1.900, 0, pr(.3 + d * .04) ? 2 : 1); } }
    else if (tipo === 5) { const h = tra(2.600, 4 + d * .25), x = tra(12.800, 14); for (const q of [-1.400, 1.400]) { B(mat(), 'q', x + q, h / 2, .5, h); } B('l', 'q', x, h + .2, 3.600, .4); lum(x - .7, h + .4); if (pr(.5)) lum(x + .8, h + .4); lum(x, 0, true); if (pr(.5)) B(uno(['v', 'l']), 'q', x - 2.800, .9, .5, 1.800); }
    else if (tipo === 6) { const x = tra(12.600, 14), h = tra(3.200, 5.200 + d * .2); k.r.push([x, h, tra(2.600, 3.400), .5]); torre(x, 1.900, h + .25, 1); if (!lum(x, 0)) 0; if (pr(.7)) torre(x - 3.200, 1.800, 0, 1 + Math.floor(r() * (alto - 0))); else B(mat(), 'q', x - 1.600, .8, .5, 1.600); }
    else { let y = 0; const x = tra(11.800, 13.200), n = Math.min(4, 2 + Math.floor(d / 3)); for (let i = n; i > 0; i--) { y = pieno(x, i * .95, y, 1); } lum(x, y); lum(x - n * .475 - 1.100, 0); if (pr(.7)) lum(x + n * .475 + 1, 0, true); if (d > 3) torre(Math.min(15.700, x + n * .475 + 1.050), 1.800, 0, 0); }
    if (d > 4 && pr(.5) && tipo !== 3 && tipo !== 4) k.r.push([7.300, .5 + d * .1, .7, 1 + d * .2]);
    if (!nl) lum(8.400, 0);
    for (const b of k.b) b[2] = +(b[2] - 2.300).toFixed(3); for (const z of [...k.l, ...k.r]) z[0] = +(z[0] - 2.300).toFixed(3); // tutto più vicino alla fionda
    return k;
  }
  const coda = (seme, d, n) => { const r = semi(seme * 31 + 5), a = d < .6 ? ['r'] : d < 1.600 ? ['r', 'n'] : d < 3 ? ['r', 'n', 'g'] : d < 4.500 ? ['r', 'n', 'g', 'c'] : ['r', 'n', 'g', 'c', 'e'], o = []; let b = []; while (o.length < n) { if (!b.length) { b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } } o.push(b.pop()); } return o; };
  return { castello, coda, semi };
})();
if (typeof module !== 'undefined') module.exports = CAS;
