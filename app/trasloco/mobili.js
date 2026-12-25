/* Trasloco: i mobili, disegnati a tratto come nelle istruzioni di montaggio. Una casella è 20 per 20. */
const MOB = (() => {
  const { F, W, H, SU } = TRA, N = '#1c1f24', B = '#fff', TINTE = { I: '#ffd84a', O: '#a8dcec', T: '#ff9e8a', S: '#a5dba0', Z: '#cfb4ee', L: '#8fb4f5', J: '#ffbd73', X: '#d9b184' };
  // [tracciato, riempimento]: solo i particolari, il contorno si ricava dalle caselle
  const PART = {
    I: [['M3 25H77M3 35H77', 0], ['M12 25V35M24 25V35M36 25V35M48 25V35M60 25V35M70 25V35', 0]],
    O: [['M20 9H60', 0], ['M29 24a11 11 0 1 0 22 0a11 11 0 1 0-22 0', B], ['M33 25q3.500-4 7 0t7 0', 0], ['M24 3.500H36V6H24Z', B], ['M50 4.800a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0', N]],
    T: [['M15 20V30H45V20', 0], ['M4 25H11M49 25H56', 0], ['M15 30V36H45V30', B], ['M26 7h.1M34 7h.1M30 13h.1', 0], ['M22 20H38', 0]],
    S: [['M43 5H55V15H43Z', B], ['M5 27H36', 0], ['M10 27V37M18 27V37M26 27V37M34 22V37', 0], ['M22 14q8-8 16 0', 0]],
    Z: [['M4 4H36V16H4Z', B], ['M24 24H56V36H24Z', B], ['M20 4V16M40 24V36', 0], ['M16 10h.1M24 10h.1M36 30h.1M44 30h.1', 0]],
    L: [['M44 4V16M50 4V16M56 4V16', 0], ['M43 24H56V33H43Z', B], ['M37 21V39', 0], ['M4 27q8-4 16 0t16 0M4 34q8-4 16 0t16 0', 0]],
    J: [['M10 20V9Q10 5 14 5', 0], ['M10 5H17L18 10H9Z', B], ['M4 26H56', 0], ['M24 23a3 3 0 1 0 6 0a3 3 0 1 0-6 0M32 24a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0M42 23a3 3 0 1 0 6 0a3 3 0 1 0-6 0', B], ['M12 33H20', 0]]
  }, SCAT = [[['M8 1V8H12V1', B], ['M4 14H9', 0]], [['M10 5V15M6.500 8.500L10 5L13.500 8.500', 0]], [['M7 4H13L12 10H8ZM10 10V15M7 15H13', B]]];
  /* contorno esterno di un gruppo di caselle, con angoli morbidi */
  const bordo = (cs, m = .9) => { const S = new Set(cs.map(([x, y]) => x + ',' + y)), ha = (x, y) => S.has(x + ',' + y), seg = []; for (const [x, y] of cs) { const X = x * 20, Y = y * 20; if (!ha(x, y - 1)) seg.push([X, Y, X + 20, Y]); if (!ha(x + 1, y)) seg.push([X + 20, Y, X + 20, Y + 20]); if (!ha(x, y + 1)) seg.push([X + 20, Y + 20, X, Y + 20]); if (!ha(x - 1, y)) seg.push([X, Y + 20, X, Y]); } const pt = [], s0 = seg.shift(); pt.push([s0[0], s0[1]]); let c = [s0[2], s0[3]], dir = [Math.sign(s0[2] - s0[0]), Math.sign(s0[3] - s0[1])]; while (seg.length) { let i = seg.findIndex(s => s[0] === c[0] && s[1] === c[1]); if (i < 0) break; const s = seg.splice(i, 1)[0], d = [Math.sign(s[2] - s[0]), Math.sign(s[3] - s[1])]; if (d[0] !== dir[0] || d[1] !== dir[1]) pt.push([s[0], s[1]]); dir = d; c = [s[2], s[3]]; }
    const n = pt.length, q = pt.map((p, i) => { const a = pt[(i + n - 1) % n], b = pt[(i + 1) % n], u = [Math.sign(p[0] - a[0]), Math.sign(p[1] - a[1])], v = [Math.sign(b[0] - p[0]), Math.sign(b[1] - p[1])]; return { p: [p[0] - u[1] * m - v[1] * m, p[1] + u[0] * m + v[0] * m], u, v }; }), r = 3; return q.map(({ p, u, v }, i) => `${i ? 'L' : 'M'}${(p[0] - u[0] * r).toFixed(1)} ${(p[1] - u[1] * r).toFixed(1)}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${(p[0] + v[0] * r).toFixed(1)} ${(p[1] + v[1] * r).toFixed(1)}`).join('') + 'Z'; };
  const FORMA = {}; for (const t in F) FORMA[t] = bordo(F[t]); FORMA.X = bordo([[0, 0]]);
  const RIQ = { I: [0, 20, 80, 20], O: [20, 0, 40, 40] }, riq = t => RIQ[t] || [0, 0, 60, 40];
  const interno = (t, k = 0) => `<g stroke="${N}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="${FORMA[t]}" fill="${TINTE[t]}"/>${(t === 'X' ? SCAT[k] : PART[t]).map(([d, f]) => `<path d="${d}" fill="${f || 'none'}"/>`).join('')}</g>`;
  const svg = (t, h = 38) => { const [x, y, w, a] = riq(t); return `<svg viewBox="${x - 1} ${y - 1} ${w + 2} ${a + 2}" style="height:${h * a / 40}px" aria-hidden="true">${interno(t)}</svg>`; };
  /* immagini pronte per tipo e rotazione: ogni casella ne ritaglia la sua parte */
  let spr = {}, q0 = 0;
  function pronto(q) { if (q === q0) return; q0 = q; spr = {}; }
  function img(t, r, k = 0) { const n = t + r + k; if (spr[n]) return spr[n]; const L = t === 'X' ? 1 : TRA.lato(t) === 3 ? 3 : 4, e = document.createElement('canvas'), z = q0 / 20; e.width = e.height = L * q0; const c = e.getContext('2d'); c.scale(z, z); if (t !== 'O' && t !== 'X') { c.translate(L * 10, L * 10); c.rotate(r * Math.PI / 2); c.translate(-L * 10, -L * 10); } c.lineWidth = 1.700; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = N; const f = new Path2D(FORMA[t]); c.fillStyle = TINTE[t]; c.fill(f); for (const [d, col] of t === 'X' ? SCAT[k] : PART[t]) { const p = new Path2D(d); if (col) { c.fillStyle = col; c.fill(p); } c.stroke(p); } c.stroke(f); return spr[n] = e; }
  return { N, TINTE, interno, svg, img, pronto, riq };
})();
