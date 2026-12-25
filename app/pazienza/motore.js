// Motore dei quattro solitari. Carta: 0-103, seme (c % 52) / 13 | 0 (picche, cuori, quadri, fiori), valore c % 13 + 1.
// Stato s = { x gioco, liv, P: pile {nome: [carte]}, giu: {nome: quante coperte sul fondo}, giri }. Una mossa è una lista di passi [da, a, quante, rovescia, giuDa, giuA].
const MOT = (() => {
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const se = c => (c % 52) / 13 | 0, va = c => c % 13 + 1, ro = c => { const s = se(c); return s === 1 || s === 2; }, ul = a => a[a.length - 1], L = { facile: 0, medio: 1, difficile: 2 };
  const COLN = { classico: 7, celle: 8, ragno: 10 };
  // tre cime: riga e posizione (in mezze carte) delle 28 carte, e chi copre chi
  const CIME = []; [[3, 9, 15], [2, 4, 8, 10, 14, 16], [1, 3, 5, 7, 9, 11, 13, 15, 17], [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]].forEach((r, i) => r.forEach(x => CIME.push([i, x])));
  const SOPRA = CIME.map(([r, x]) => CIME.map((c, i) => c[0] === r + 1 && Math.abs(c[1] - x) === 1 ? i : -1).filter(i => i >= 0));
  const libera = (s, i) => s.P['k' + i].length && SOPRA[i].every(j => !s.P['k' + j].length);

  function nuova(x, liv, seme) {
    const r = semi(seme * 7919 + 17), l = L[liv]; let m = Array.from({ length: x === 'ragno' ? 104 : 52 }, (_, i) => i);
    if (x === 'ragno') { const S = [[0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 0, 1, 0, 1, 0, 1], [0, 1, 2, 3, 0, 1, 2, 3]][l]; m = m.map(i => i); m.seme = S; }
    const mm = [...m]; for (let i = mm.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [mm[i], mm[j]] = [mm[j], mm[i]]; }
    const s = { x, liv, P: {}, giu: {}, giri: 0 }, P = s.P;
    if (x === 'classico') { for (let i = 0; i < 4; i++) P['f' + i] = []; for (let i = 0; i < 7; i++) { P['t' + i] = mm.splice(0, i + 1); s.giu['t' + i] = i; } P.s = mm; P.w = []; }
    if (x === 'celle') { for (let i = 0; i < 4; i++) P['f' + i] = []; for (let i = 0; i < 5 - l; i++) P['c' + i] = []; for (let i = 0; i < 8; i++) P['t' + i] = mm.splice(0, i < 4 ? 7 : 6); }
    if (x === 'ragno') { for (let i = 0; i < 8; i++) P['f' + i] = []; for (let i = 0; i < 10; i++) { P['t' + i] = mm.splice(0, i < 4 ? 6 : 5); s.giu['t' + i] = P['t' + i].length - 1; } P.s = mm; }
    if (x === 'cime') { for (let i = 0; i < 28; i++) P['k' + i] = [mm.pop()]; P.w = [mm.pop()]; P.s = mm.slice(0, [23, 20, 18][l]); }
    return s; }
  // nel ragno i semi dipendono dal livello: con un seme solo sono tutte picche
  const seme = (s, c) => s.x !== 'ragno' ? se(c) : s.liv === 'facile' ? 0 : s.liv === 'medio' ? (c / 13 | 0) % 2 : se(c);

  function passo(s, p, ind) { const [da, a, n, rov, gd, ga, d2, a2] = p, P = s.P; if (!ind) { const t = P[da].splice(P[da].length - n, n); if (rov) t.reverse(); P[a].push(...t); if (d2 !== undefined && gd !== d2) s.giu[da] = d2; if (a2 !== undefined && ga !== a2) s.giu[a] = a2; } else { const t = P[a].splice(P[a].length - n, n); if (rov) t.reverse(); P[da].push(...t); if (gd !== d2) s.giu[da] = gd; if (ga !== a2) s.giu[a] = ga; } }
  const g = (s, k) => s.giu[k] || 0;
  const muovi = (s, da, a, n, rov = 0) => { const gd = g(s, da), ga = g(s, a), r = s.P[da].length - n, d2 = da[0] === 't' && r > 0 && gd >= r ? r - 1 : Math.min(gd, Math.max(0, r)), p = [da, a, n, rov, gd, ga, d2, ga]; passo(s, p); return p; };
  const annulla = (s, m) => { for (let i = m.length - 1; i >= 0; i--) if (m[i] === 'g') s.giri--; else passo(s, m[i], true); };

  const scala = (s, k, i) => { const a = s.P[k]; for (let j = i; j < a.length - 1; j++) { if (va(a[j]) !== va(a[j + 1]) + 1) return false; if (s.x === 'ragno' ? seme(s, a[j]) !== seme(s, a[j + 1]) : ro(a[j]) === ro(a[j + 1])) return false; } return true; };
  const vuote = (s, l, tranne) => Object.keys(s.P).filter(k => k[0] === l && k !== tranne && !s.P[k].length).length;
  // si può prendere la carta i della pila k?
  function prendi(s, k, i) { const a = s.P[k], n = a.length - i; if (i < 0 || n < 1) return false; if (s.x === 'cime') return k[0] === 'k' && libera(s, +k.slice(1)); if (k === 's' || (s.x === 'ragno' && k[0] === 'f')) return false; if (k[0] !== 't') return n === 1; if (i < g(s, k)) return false; return scala(s, k, i); }
  function posa(s, k, i, a) { if (k === a) return false; const A = s.P[k], c = A[i], n = A.length - i, D = s.P[a], t = ul(D); if (s.x === 'cime') return a === 'w' && [1, 12].includes(Math.abs(va(c) - va(t)));
    if (a[0] === 'f') return s.x !== 'ragno' && n === 1 && (D.length ? se(c) === se(t) && va(c) === va(t) + 1 : va(c) === 1); if (a[0] === 'c') return n === 1 && !D.length; if (a[0] !== 't') return false;
    if (s.x === 'celle' && n > (vuote(s, 'c', k) + 1) * 2 ** (vuote(s, 't') - (D.length ? 0 : 1))) return false;
    if (!D.length) return s.x !== 'classico' || va(c) === 13; return va(t) === va(c) + 1 && (s.x === 'ragno' || ro(t) !== ro(c)); }
  function completa(s, k) { const a = s.P[k]; if (s.x !== 'ragno' || a.length - g(s, k) < 13 || va(ul(a)) !== 1 || va(a[a.length - 13]) !== 13 || !scala(s, k, a.length - 13)) return null; const f = Object.keys(s.P).find(f => f[0] === 'f' && !s.P[f].length); return muovi(s, k, f, 13, 1); }
  function gioca(s, k, i, a) { const m = [muovi(s, k, a, s.P[k].length - i)], c = a[0] === 't' && completa(s, a); if (c) m.push(c); return m; }
  const GIRI = s => s.x === 'classico' && s.liv === 'difficile' ? 3 : Infinity;
  function pesca(s) { const P = s.P; if (s.x === 'celle') return null; if (!P.s.length) { if (s.x !== 'classico' || !P.w.length || s.giri + 1 >= GIRI(s)) return null; const m = [muovi(s, 'w', 's', P.w.length, 1), 'g']; s.giri++; return m; }
    if (s.x === 'ragno') { if (vuote(s, 't')) return null; const m = []; for (let i = 0; i < 10; i++) m.push(muovi(s, 's', 't' + i, 1)); for (let i = 0; i < 10; i++) { const c = completa(s, 't' + i); if (c) m.push(c); } return m; }
    return [muovi(s, 's', 'w', Math.min(P.s.length, s.x === 'classico' && s.liv !== 'facile' ? 3 : 1), 1)]; }
  const basi = s => s.x === 'cime' ? 28 - Object.keys(s.P).filter(k => k[0] === 'k' && s.P[k].length).length : Object.keys(s.P).reduce((n, k) => n + (k[0] === 'f' ? s.P[k].length : 0), 0), totale = s => s.x === 'cime' ? 28 : s.x === 'ragno' ? 104 : 52, vinta = s => basi(s) === totale(s);

  // mosse sensate con un peso: servono all'aiuto, al tocco e al risolutore
  function mosse(s, solo) { const P = s.P, K = Object.keys(P), r = [];
    if (s.x === 'cime') { for (const k of K) if (k[0] === 'k' && P[k].length && prendi(s, k, 0) && posa(s, k, 0, 'w')) { const n = +k.slice(1); r.push([k, 0, 'w', 10 + SOPRA.filter((v, i) => v.includes(n) && P['k' + i].length).length * 3]); } return r.sort((a, b) => b[3] - a[3]); }
    const minR = c => { let m = 13; for (const k of K) if (k[0] === 'f') { const t = P[k]; if (t.length && ro(t[0]) !== ro(c)) m = Math.min(m, t.length); } return K.filter(k => k[0] === 'f' && P[k].length && ro(P[k][0]) !== ro(c)).length < 2 ? 0 : m; };
    for (const k of K) { const a = P[k]; if (!a.length || k === 's' || (s.x === 'ragno' && k[0] === 'f')) continue; let da = k[0] === 't' ? g(s, k) : a.length - 1; if (solo && solo[0] !== k) continue; const primo = a.length - 1 - (() => { let n = 0; while (a.length - 2 - n >= da && k[0] === 't' && scala(s, k, a.length - 2 - n)) n++; return n; })();
      for (let i = solo ? solo[1] : primo; i <= (solo ? solo[1] : a.length - 1); i++) { if (!prendi(s, k, i)) continue; const c = a[i], n = a.length - i, scopre = k[0] === 't' && i > 0 && i === g(s, k), svuota = k[0] === 't' && i === 0; let vuoto = false, cella = false;
        for (const d of K) { if (!posa(s, k, i, d)) continue; const D = P[d], t = ul(D); let w = 0;
          if (d[0] === 'f') { if (!D.length && K.some(z => z[0] === 'f' && z < d && !P[z].length)) continue; w = va(c) <= minR(c) + 2 ? 100 : 40; if (scopre) w += 20; if (k[0] === 'f') continue; }
          else if (d[0] === 'c') { if (cella || k[0] === 'c') continue; cella = true; w = 1 + (a[i - 1] !== undefined && i > 0 && va(a[i - 1]) < va(c) ? 2 : 0); }
          else if (!D.length) { if (vuoto || (svuota)) continue; vuoto = true; w = s.x === 'classico' ? (k === 'w' ? 14 : scopre ? 30 : 3) : scopre ? 12 : 3; if (i > primo && !scopre) w -= 2; }
          else { w = s.x === 'ragno' ? (seme(s, t) === seme(s, c) ? 34 : 14) : 15; if (scopre) w += 20 + (s.x === 'classico' ? g(s, k) : 0); if (svuota) w += s.x === 'classico' ? 4 : 18; if (k === 'w') w += 6; if (k[0] === 'c') w += 12; if (k[0] === 'f') w = 0.5; if (k[0] === 't' && !scopre && !svuota) { const p = a[i - 1]; if (i > primo) { if (s.x === 'ragno') { w = seme(s, t) === seme(s, c) ? 4 : 0.2; } else w = 1; } else if (s.x === 'classico') w = 1; else if (s.x === 'ragno' && p !== undefined && va(p) === va(c) + 1) w = seme(s, t) === seme(s, c) ? 20 : 0.3; } w += Math.min(n, 5) * .1; }
          r.push([k, i, d, w]); } } }
    return r.sort((a, b) => b[3] - a[3]); }
  const chiave = s => Object.keys(s.P).map(k => k[0] === 't' ? s.P[k].join('.') + '/' + g(s, k) : '').sort().join('|') + '#' + (s.P.s?.length ?? '') + '#' + (s.P.w?.join('.') ?? '') + '#' + Object.keys(s.P).filter(k => k[0] === 'c').map(k => s.P[k][0] ?? '').sort().join();
  // tutto scoperto e mazzo finito: il resto è automatico
  function facile(s) { if (s.x === 'ragno' || s.x === 'cime' || s.P.s?.length || s.P.w?.length || Object.values(s.giu).some(Boolean)) return false; const z = JSON.parse(JSON.stringify(s)); for (let n = 0; n < 60 && !vinta(z); n++) { const m = versoBase(z); if (!m) return false; gioca(z, ...m); } return vinta(z); }
  function versoBase(s) { let b = null, v = 99; for (const k of Object.keys(s.P)) if ('tcw'.includes(k[0]) && s.P[k].length) { const i = s.P[k].length - 1; for (let f = 0; f < 4; f++) if (va(s.P[k][i]) < v && posa(s, k, i, 'f' + f)) { b = [k, i, 'f' + f]; v = va(s.P[k][i]); break; } } return b; }
  return { se, va, ro, seme, nuova, prendi, posa, gioca, pesca, annulla, mosse, basi, totale, vinta, chiave, facile, versoBase, libera, CIME, SOPRA, COLN, GIRI, semi, g, vuote };
})();
if (typeof module !== 'undefined') module.exports = MOT;
