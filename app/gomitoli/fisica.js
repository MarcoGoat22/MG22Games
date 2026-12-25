// Gomitoli che cadono, rotolano e si fondono: fisica a posizioni, senza grafica (gira anche in node)
const FIS = (() => {
  const W = 100, H = 124, R = [3.6, 5, 6.7, 8.3, 10.3, 12.6, 15.2, 17.8, 20.8, 24, 27.5], GR = 300, DT = 1 / 120, ULT = R.length - 1;
  function crea(l = []) {
    const f = { p: l.map(([l, x, y, a]) => ({ l, x, y, a: a || 0, vx: 0, vy: 0, w: 0, r: R[l], t: 9, su: 0 })), fusi: [], resto: 0 };
    f.metti = (l, x) => { const r = R[l], b = { l, x: Math.max(r, Math.min(W - r, x)), y: -13, a: 0, vx: 0, vy: 60, w: 0, r, t: 0, su: 0 }; f.p.push(b); return b; };
    f.salva = () => f.p.map(b => [b.l, +b.x.toFixed(2), +b.y.toFixed(2), +b.a.toFixed(2)]);
    f.scuoti = (d) => f.p.forEach(b => { b.vy -= 70 + Math.random() * 70; b.vx += d * (30 + Math.random() * 60); b.w += d * 4; });
    f.fermo = () => f.p.every(b => b.t > .5 && Math.hypot(b.vx, b.vy) < 7);
    f.passo = () => {
      const p = f.p, n = p.length;
      for (const b of p) { b.t += DT; if (b.r < R[b.l]) b.r = Math.min(R[b.l], b.r + R[b.l] * DT * 4); b.vy += GR * DT; b.vx *= .9985; b.px = b.x; b.py = b.y; b.x += b.vx * DT; b.y += b.vy * DT; b.m = b.r * b.r; }
      const con = []; let uni = null;
      for (let k = 0; k < 5; k++) {
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = p[i], b = p[j], dx = b.x - a.x, dy = b.y - a.y, s = a.r + b.r; if (dx > s || dx < -s || dy > s || dy < -s) continue; const d = Math.hypot(dx, dy) || .01; if (d >= s) continue; if (a.l === b.l && !uni && a.r === R[a.l] && b.r === R[b.l]) uni = [a, b]; const nx = dx / d, ny = dy / d, o = (s - d) * .8, q = a.m + b.m; a.x -= nx * o * b.m / q; a.y -= ny * o * b.m / q; b.x += nx * o * a.m / q; b.y += ny * o * a.m / q; if (!k) con.push([a, b, nx, ny]); }
        for (const b of p) { if (b.x < b.r) b.x = b.r; if (b.x > W - b.r) b.x = W - b.r; if (b.y > H - b.r) b.y = H - b.r; }
      }
      for (const b of p) { b.vx = (b.x - b.px) / DT; b.vy = (b.y - b.py) / DT; const v = Math.hypot(b.vx, b.vy), mx = b.t < .8 ? 260 : 130; if (v > mx) { b.vx *= mx / v; b.vy *= mx / v; } b.w *= .985; }
      // attrito: le superfici a contatto si trascinano, così rotolano davvero
      for (const [a, b, nx, ny] of con) { const tx = -ny, ty = nx, vt = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty - (a.w * a.r + b.w * b.r), j = vt / (3 / a.m + 3 / b.m) * .35; a.vx += tx * j / a.m; a.vy += ty * j / a.m; b.vx -= tx * j / b.m; b.vy -= ty * j / b.m; a.w += 2 * j / (a.m * a.r); b.w += 2 * j / (b.m * b.r); }
      for (const b of p) { if (b.y > H - b.r - .05) { const vt = b.vx - b.w * b.r, j = vt / 3 * .5; b.vx -= j; b.w += 2 * j / b.r; b.vx *= .996; } if (b.x < b.r + .05) { const vt = b.vy - b.w * -b.r; b.vy -= vt * .05; } b.a += b.w * DT; b.su = b.t > 1 && b.y - b.r < 0 ? b.su + DT : 0; }
      if (uni) { const [a, b] = uni; f.p = p.filter(x => x !== a && x !== b); const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; if (a.l < ULT) f.p.push({ l: a.l + 1, x, y, a: a.a, vx: (a.vx + b.vx) / 2, vy: (a.vy + b.vy) / 2 - 12, w: 0, r: a.r * 1.08, t: 1, su: 0 }); f.fusi.push({ l: a.l, x, y, r: a.r }); }
    };
    f.avanti = dt => { f.resto = Math.min(.06, f.resto + dt); while (f.resto >= DT) { f.passo(); f.resto -= DT; } };
    f.pieno = () => f.p.some(b => b.su > 1.5);
    return f;
  }
  const punti = l => (l + 1) * (l + 2) / 2;
  // cosa può cadere: solo i cinque più piccoli, i piccoli più spesso
  const pesca = r => { const x = r(); return x < .28 ? 0 : x < .54 ? 1 : x < .76 ? 2 : x < .91 ? 3 : 4; };
  // ordini: [livello da fare, quanti, gomitoli a disposizione]
  const ORD = [[3, 1, 9], [4, 1, 13], [4, 2, 20], [5, 1, 18], [5, 2, 27], [6, 1, 31], [5, 3, 36], [6, 2, 48], [7, 1, 58], [6, 3, 66], [7, 2, 94], [8, 1, 112], [7, 3, 130], [8, 2, 185], [9, 1, 215]];
  return { W, H, R, ULT, DT, crea, punti, pesca, ORD };
})();
if (typeof module !== 'undefined') module.exports = FIS;
