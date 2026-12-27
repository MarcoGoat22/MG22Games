// Da un disegno piatto a un mosaico: il fondo gira ad archi intorno alla testa, le tessere della figura seguono i contorni, sul viso sono più piccole
const MOSAICO = (() => {
  const RIS = 3;
  const caso = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const dipingi = (c, forme) => { for (const f of forme) { const p = new Path2D(f[1]); if (f[2]) { c.strokeStyle = f[0]; c.lineWidth = f[2]; c.lineCap = c.lineJoin = 'round'; c.stroke(p); } else { c.fillStyle = f[0]; c.fill(p); } } };
  // d: { l, h, forme, fondo, cx, cy, viso: [cx, cy, rx, ry], passo, fine, alone }
  function tessere(d, seme = 1) {
    const L = d.l || 100, H = d.h || 120, W = L * RIS, r = caso(seme * 7919 + 13), cv = document.createElement('canvas'); cv.width = W; cv.height = H * RIS;
    const c = cv.getContext('2d', { willReadFrequently: true }); c.scale(RIS, RIS); d.dipinto ? d.dipinto(c) : dipingi(c, d.forme);
    const px = c.getImageData(0, 0, W, H * RIS).data, at = (x, y) => { x = Math.max(0, Math.min(W - 1, x * RIS | 0)); y = Math.max(0, Math.min(H * RIS - 1, y * RIS | 0)); return (y * W + x) * 4; };
    const lum = (x, y) => { const i = at(x, y); return px[i + 3] < 128 ? 300 : px[i] * .3 + px[i + 1] * .6 + px[i + 2] * .1; };
    const T = [], F = rgb(d.fondo || '#d9a42b'), oro = !d.fondo || d.oro, A = d.alone && rgb(d.alone), tinta = (q, v) => { const k = 1 + (r() - .5) * v; return `rgb(${Math.min(255, q[0] * k) | 0},${Math.min(255, q[1] * k) | 0},${Math.min(255, q[2] * k) | 0})`; };
    const cx = d.cx ?? 50, cy = d.cy ?? 46, b = d.largo || 2.9, R = Math.hypot(Math.max(cx, L - cx), Math.max(cy, H - cy));
    for (let q = b; q < R; q += b) { const n = Math.max(6, Math.round(2 * Math.PI * q / b)), o = r(); for (let i = 0; i < n; i++) { const a = (i + o) / n * 2 * Math.PI, x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q; if (x < -1 || y < -1 || x > L + 1 || y > H + 1 || px[at(x, y) + 3] > 127) continue; const al = A && Math.abs(q - (d.ralone || 34)) < b * .8; T.push([x, y, a, b * .84, tinta(al ? A : F, oro && !al ? .5 : .26), oro && !al && r() < .16]); } }
    const sotto = [], fondo = T.length, griglia = (p, dentro) => { for (let y = p / 2; y < H; y += p) for (let x = p / 2 + ((y / p | 0) % 2) * p * .3; x < L + p; x += p) { const X = x + (r() - .5) * p * .22, Y = y + (r() - .5) * p * .22; if (!dentro(X, Y)) continue; const i = at(X, Y); if (px[i + 3] < 128) continue;
      const e = p * 1.2, gx = lum(X + e, Y) - lum(X - e, Y), gy = lum(X, Y + e) - lum(X, Y - e), a = Math.abs(gx) + Math.abs(gy) > 26 ? Math.atan2(gy, gx) : (r() - .5) * .3, q = [px[i], px[i + 1], px[i + 2]], g = q[0] > 190 && q[1] > 130 && q[1] < 190 && q[2] < 90; if (z && Y < z[3]) sotto.push([X, Y, 0, p * 1.7, d.malta]); T.push([X, Y, a, p * .86, tinta(q, g ? .42 : .17), g && r() < .2]); } };
    const v = d.viso, z = d.fini, nel = (x, y) => (v && ((x - v[0]) / v[2]) ** 2 + ((y - v[1]) / v[3]) ** 2 < 1) || (z && x >= z[0] && y >= z[1] && x < z[2] && y < z[3]); griglia(d.passo || 1.75, (x, y) => !nel(x, y)); if (v || z) griglia(d.fine || 1.2, nel);
    if (sotto.length) T.splice(fondo, 0, ...sotto); return { T, L, H, malta: d.malta || '#2c1626' };
  }
  const una = (c, t, k) => { const s = t[3] * k / 2, x = t[0] * k, y = t[1] * k, a = Math.cos(t[2]) * s, b = Math.sin(t[2]) * s; c.beginPath(); c.moveTo(x - a + b, y - b - a); c.lineTo(x + a + b, y + b - a); c.lineTo(x + a - b, y + b + a); c.lineTo(x - a - b, y - b + a); c.fill(); };
  function posa(cv, m, w, da = 0, fin = 1e9, ordine) { const k = w / m.L, c = cv.getContext('2d'); if (!da) { cv.width = w; cv.height = Math.round(m.H * k); c.fillStyle = m.malta; c.fillRect(0, 0, cv.width, cv.height); } const n = Math.min(m.T.length, fin); for (let i = da; i < n; i++) { const t = m.T[ordine ? ordine[i] : i]; c.fillStyle = t[4]; una(c, t, k); } return n >= m.T.length; }
  function luci(cv, m, w) { const k = w / m.L, c = cv.getContext('2d'); cv.width = w; cv.height = Math.round(m.H * k); c.fillStyle = '#fff3bd'; for (const t of m.T) if (t[5]) una(c, t, k); }
  return { tessere, posa, luci, caso };
})();
