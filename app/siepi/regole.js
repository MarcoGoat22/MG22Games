// Regole pure: niente disegno qui. Una siepe 'h' in (r,c) sta sotto le pietre (r,c) e (r,c+1); 'v' sta a destra di (r,c) e (r+1,c).
const Regole = {
  muro(w, r, c, a, b) { // c'è una siepe tra (r,c) e la vicina (a,b)?
    if (r !== a) { const y = Math.min(r, a); return w.some(s => s.o === 'h' && s.r === y && (s.c === c || s.c === c - 1)); }
    const x = Math.min(c, b); return w.some(s => s.o === 'v' && s.c === x && (s.r === r || s.r === r - 1));
  },
  dentro: (n, r, c) => r >= 0 && c >= 0 && r < n && c < n,
  passi(g, i = g.t) { // un passo; se davanti c'è l'altro gatto lo si salta, e se dietro è chiuso si passa di lato
    const [r, c] = g.pos[i], [R, C] = g.pos[1 - i], D = [[-1, 0], [1, 0], [0, -1], [0, 1]], out = [];
    const libero = (r, c, a, b) => this.dentro(g.n, a, b) && !this.muro(g.w, r, c, a, b);
    for (const [y, x] of D) { const a = r + y, b = c + x; if (!libero(r, c, a, b)) continue;
      if (a !== R || b !== C) { out.push([a, b]); continue; }
      if (libero(a, b, a + y, b + x)) out.push([a + y, b + x]);
      else for (const [u, v] of D) if ((u === 0) !== (y === 0) && libero(a, b, a + u, b + v)) out.push([a + u, b + v]); }
    return out;
  },
  meta: (n, i) => i ? n - 1 : 0,
  strada(n, w, [r, c], riga) { // passi che mancano alla riga d'arrivo, -1 se è chiusa
    const visti = new Set([r * n + c]); let fila = [[r, c]], d = 0;
    while (fila.length) { const poi = []; for (const [a, b] of fila) { if (a === riga) return d;
      for (const [y, x] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const p = a + y, q = b + x, k = p * n + q; if (this.dentro(n, p, q) && !visti.has(k) && !this.muro(w, a, b, p, q)) { visti.add(k); poi.push([p, q]); } } } fila = poi; d++; }
    return -1;
  },
  perche(g, s) { // '' se la siepe si può piantare, altrimenti il motivo
    if (g.w.some(x => (x.r === s.r && x.c === s.c) || (x.o === s.o && (s.o === 'h' ? x.r === s.r && Math.abs(x.c - s.c) === 1 : x.c === s.c && Math.abs(x.r - s.r) === 1)))) return 'Qui c\'è già una siepe.';
    const w = [...g.w, s]; return [0, 1].some(i => this.strada(g.n, w, g.pos[i], this.meta(g.n, i)) < 0) ? 'Chiuderebbe ogni strada: non si può.' : '';
  }
};
