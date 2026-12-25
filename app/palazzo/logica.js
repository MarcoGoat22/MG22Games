// Palazzo dei sospetti: 5 piani (riga 0 = quarto piano) per 4 scale. Un caso = 20 bit, 1 = colpevole.
// Un indizio è una lista di condizioni sui bit; così lo stesso codice controlla il gioco, gli aiuti e il generatore.
const LOG = (() => {
  const W = 4, H = 5, N = 20, POP = new Uint8Array(1 << N); for (let i = 1; i < 1 << N; i++) POP[i] = POP[i >> 1] + (i & 1);
  const bit = i => 1 << i, lista = m => { const o = []; for (let i = 0; i < N; i++) if (m >> i & 1) o.push(i); return o; };
  const VIC = [...Array(N)].map((_, i) => { let m = 0; const y = i / W | 0, x = i % W; for (let a = y - 1; a <= y + 1; a++) for (let b = x - 1; b <= x + 1; b++) if ((a !== y || b !== x) && a >= 0 && b >= 0 && a < H && b < W) m |= bit(a * W + b); return m; });
  const PIA = [...Array(H)].map((_, y) => 15 << y * W), SCA = [...Array(W)].map((_, x) => 0x11111 << x);
  const sopra = i => { let m = 0; for (let k = i - W; k >= 0; k -= W) m |= bit(k); return m; }, sotto = i => { let m = 0; for (let k = i + W; k < N; k += W) m |= bit(k); return m; };
  const ANG = bit(0) | bit(3) | bit(16) | bit(19);
  // zona: 'p2' piano, 's1' scala, 'v7' vicini di 7, 'j3' mestiere, 'u7' sopra 7, 'd7' sotto 7, 'a' angoli
  const zona = (z, me) => { const k = +z.slice(1); switch (z[0]) { case 'p': return PIA[k]; case 's': return SCA[k]; case 'v': return VIC[k]; case 'j': return me.reduce((a, x, i) => x === k ? a | bit(i) : a, 0); case 'u': return sopra(k); case 'd': return sotto(k); default: return ANG; } };
  // indizio [tipo, ...]; compila in una funzione s -> vero/falso, e nella maschera delle caselle che tocca
  function compila(c, me) { const [t, a, b, k, j] = c, A = typeof a === 'string' ? zona(a, me) : 0, B = typeof b === 'string' ? zona(b, me) : 0;
    switch (t) {
      case 'n': return { m: A, f: s => POP[s & A] === b };                       // colpevoli in a = b
      case 'i': return { m: A, f: s => POP[A] - POP[s & A] === b };              // innocenti in a = b
      case 'o': return { m: A, f: s => POP[s & A] & 1 };                         // colpevoli dispari
      case 'q': return { m: A, f: s => POP[s & A] === k && POP[s & A & B] === j }; // k colpevoli in a, j di loro anche in b
      case 'c': return { m: A & B, f: s => POP[s & A & B] === k };               // in comune tra a e b
      case '>': return { m: A | B, f: s => POP[s & A] > POP[s & B] };
      case '=': return { m: A | B, f: s => POP[s & A] === POP[s & B] };
      case 'x': { const M = bit(a) | bit(b); return { m: M, f: s => POP[s & M] === 1 }; }                // uno solo dei due
      case 'l': { const l = lista(A); const ok = new Set(); for (let i = 0; i < l.length; i++) for (let e = i + 1; e < l.length; e++) { let q = 0; for (let h = i; h <= e; h++) q |= bit(l[h]); ok.add(q); } return { m: A, f: s => ok.has(s & A) }; } // tutti in fila, almeno due
      case 'g': return { m: bit(N) - 1, f: s => { for (const p of a === 'P' ? PIA : SCA) if (!(s & p)) return false; return true; } };    // ovunque almeno uno
      case 'm': { const Z = a[0] === 'p' ? PIA : SCA; return { m: bit(N) - 1, f: s => { const n = POP[s & A]; for (const p of Z) if (p !== A && POP[s & p] >= n) return false; return true; } }; } // a ne ha più di ogni altro
    } }
  // dai colpevoli noti (val) sulle caselle note, quali altre sono certe? conta tutte le possibilità sulle caselle coinvolte
  function certe(ind, note, val, solo = 0) { let U = 0; for (const c of ind) U |= c.m; U &= ~note; const l = lista(U); if (!l.length) return { si: 0, no: 0 }; let e = U, o = 0, vivi = 0; const base = val & note, f = ind.map(c => c.f), n = l.length;
    if (solo && n > solo) return { si: 0, no: 0, troppo: true };
    for (let s = U; ; s = (s - 1) & U) { let ok = true; for (let i = 0; i < f.length; i++) if (!f[i](base | s)) { ok = false; break; } if (ok) { e &= s; o |= s; vivi++; if (!e && o === U) break; } if (!s) break; }
    return vivi ? { si: e, no: U & ~o } : { si: 0, no: 0, rotto: true }; }
  // il gruppo più piccolo di indizi che dimostra qualcosa di nuovo
  function perche(ind, note, val, max = 3) { const vivi = ind.filter(c => c.m & ~note); const prova = l => { const r = certe(l, note, val, 15); return r.si | r.no ? { l, ...r } : null; };
    for (const a of vivi) { const r = prova([a]); if (r) return { k: 1, ...r }; }
    if (max > 1) for (let i = 0; i < vivi.length; i++) for (let j = i + 1; j < vivi.length; j++) { if (!(vivi[i].m & vivi[j].m & ~note)) continue; const r = prova([vivi[i], vivi[j]]); if (r) return { k: 2, ...r }; }
    if (max > 2) for (let i = 0; i < vivi.length; i++) for (let j = i + 1; j < vivi.length; j++) for (let h = j + 1; h < vivi.length; h++) { const r = prova([vivi[i], vivi[j], vivi[h]]); if (r) return { k: 3, ...r }; }
    return null; }
  return { W, H, N, POP, bit, lista, VIC, PIA, SCA, ANG, zona, compila, certe, perche };
})();
if (typeof module !== 'undefined') module.exports = LOG;
