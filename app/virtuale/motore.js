// Squadre, quote e risultati. Le quote nascono dalle stesse probabilità con cui si estraggono i gol: niente trucchi, il banco trattiene il 6%
const VIRT = (() => {
  const BANCO = .94, MAXG = 9, semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mis = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // nome, sigla, colori, disegno della maglia (0 unita, 1 a righe, 2 metà, 3 fascia), attacco, difesa (più alto = subisce meno)
  const SQ = [['Real Brodino', 'BRO', '#f2f2ee', '#c9a227', 0, 1.340, 1.220], ['Atletico Divano', 'DIV', '#d3212d', '#ffffff', 1, 1.220, 1.300], ['Dinamo Moka', 'MOK', '#4a2c1a', '#e9d8b4', 2, 1.280, 1.120], ['Virtus Pennica', 'PEN', '#2456c4', '#ffffff', 3, 1.080, 1.260], ['Pro Secco', 'SEC', '#e8d24a', '#1f6b3a', 0, 1.260, .96], ['Sporting Lisca', 'LIS', '#1a9aa8', '#0b3d4a', 1, 1.120, 1.080], ['Olympia Tiramisù', 'TIR', '#f4e3c8', '#5a2e1a', 3, 1.180, .98], ['Rapid Pausa', 'PAU', '#7a2fb0', '#f4c430', 2, 1.020, 1.120], ['Inter Rotti', 'ROT', '#16181d', '#2f7de0', 1, 1.140, .92], ['Stella Rozza', 'ROZ', '#c4161c', '#f7d038', 3, .98, 1.080], ['Union Sugo', 'SUG', '#e0452a', '#1f7a3a', 2, 1.080, .9], ['Aurora Tardi', 'TAR', '#f08a24', '#2a2f6e', 0, .96, 1.020], ['Pro Ciabatta', 'CIA', '#3fa66a', '#f5f0df', 1, .98, .96], ['Condominio FC', 'CON', '#8b98a8', '#b3202a', 3, .86, 1.100], ['Fortitudo Lunedì', 'LUN', '#23304a', '#8fd0ea', 0, .9, .98], ['Audace Zanzara', 'ZAN', '#111111', '#f2d21b', 1, 1.040, .8], ['Edera Secca', 'EDE', '#4d6b2f', '#d9e2b0', 2, .84, .96], ['Nuova Sciatica', 'SCI', '#efb3c6', '#23304a', 3, .82, .9], ['Vigor Vassoio', 'VAS', '#0f6b5c', '#f2a33a', 0, .8, .86], ['Ultimi Spiccioli', 'SPI', '#b98a4a', '#3a2412', 1, .74, .8]].map(([n, s, a, b, d, at, df], i) => ({ i, n, s, a, b, d, at, df }));
  const pois = l => { const p = [Math.exp(-l)]; for (let k = 1; k <= MAXG; k++) p[k] = p[k - 1] * l / k; const s = p.reduce((a, b) => a + b); return p.map(x => x / s); };
  // gol attesi: [casa, fuori]; fo = momento di forma delle squadre
  const attesi = (h, a, fo, neutro) => [Math.max(.25, (neutro ? 1.300 : 1.480) * SQ[h].at / SQ[a].df * (fo?.[h] ?? 1) / (fo?.[a] ?? 1) ** .5), Math.max(.2, (neutro ? 1.300 : 1.120) * SQ[a].at / SQ[h].df * (fo?.[a] ?? 1) / (fo?.[h] ?? 1) ** .5)];
  /* giocate: nome lungo, nome corto, quando è vinta */
  const GIO = {}, met = (k, n, c, f) => GIO[k] = { k, n, c, f };
  met('1', 'Vince la squadra di casa', '1', (h, a) => h > a); met('X', 'Pareggio', 'X', (h, a) => h === a); met('2', 'Vince la squadra ospite', '2', (h, a) => h < a);
  met('1X', 'Casa o pareggio', '1X', (h, a) => h >= a); met('12', 'Non finisce pari', '12', (h, a) => h !== a); met('X2', 'Ospite o pareggio', 'X2', (h, a) => h <= a);
  for (const n of [1, 2, 3]) { met('O' + n, `Almeno ${n + 1} gol`, `Over ${n},5`, (h, a) => h + a > n); met('U' + n, `Al massimo ${n} gol`, `Under ${n},5`, (h, a) => h + a <= n); }
  met('G', 'Segnano tutte e due', 'Gol', (h, a) => h > 0 && a > 0); met('N', 'Almeno una resta a zero', 'No gol', (h, a) => !h || !a);
  met('1O', 'Vince la casa con almeno 3 gol', '1 + Over', (h, a) => h > a && h + a > 2); met('2O', 'Vince l\'ospite con almeno 3 gol', '2 + Over', (h, a) => h < a && h + a > 2); met('1N', 'Vince la casa senza subire', '1 a zero subìti', (h, a) => h > a && !a); met('2N', 'Vince l\'ospite senza subire', '2 a zero subìti', (h, a) => h < a && !h);
  for (let n = 0; n < 7; n++) met('S' + n, n === 6 ? 'Sei gol o più' : `Esattamente ${n} gol`, n === 6 ? '6+' : '' + n, (h, a) => n === 6 ? h + a > 5 : h + a === n);
  for (let h = 0; h < 4; h++) for (let a = 0; a < 4; a++) met(`E${h}${a}`, `Risultato ${h} a ${a}`, `${h}-${a}`, (x, y) => x === h && y === a); met('EA', 'Un altro risultato', 'Altro', (h, a) => h > 3 || a > 3);
  const GRUPPI = [['Esito finale', ['1', 'X', '2']], ['Doppia possibilità', ['1X', '12', 'X2']], ['Quanti gol', ['U1', 'O1', 'U2', 'O2', 'U3', 'O3']], ['Segnano entrambe?', ['G', 'N']], ['Colpi grossi', ['1O', '2O', '1N', '2N']], ['Somma gol', ['S0', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6']], ['Risultato esatto', ['E00', 'E10', 'E01', 'E11', 'E20', 'E02', 'E21', 'E12', 'E22', 'E30', 'E03', 'E31', 'E13', 'E32', 'E23', 'E33', 'EA']]];
  // probabilità di una giocata; da un punteggio già in corso: g = [casa, fuori], resto = parte di partita che manca
  function prob(k, l, g = [0, 0], resto = 1) { const p = pois(l[0] * resto), q = pois(l[1] * resto), f = GIO[k].f; let s = 0; for (let h = 0; h <= MAXG; h++) for (let a = 0; a <= MAXG; a++) if (f(h + g[0], a + g[1])) s += p[h] * q[a]; return s; }
  const quota = (k, l) => { const p = prob(k, l); return p < .002 ? 0 : Math.min(500, Math.max(1.010, Math.floor(BANCO / p * 100) / 100)); };
  const pesca = (p, r) => { let x = r(); for (let i = 0; i < p.length; i++) if ((x -= p[i]) < 0) return i; return 0; };
  // partita intera: minuti dei gol e occasioni da far vedere. lato 0 casa, 1 fuori
  function partita(h, a, l, r) { const ev = [], n = [pesca(pois(l[0]), r), pesca(pois(l[1]), r)]; n.forEach((x, s) => { for (let i = 0; i < x; i++) ev.push({ m: 1 + Math.floor(r() * 90), s, t: 'gol' }); }); const oc = 2 + Math.floor(r() * 3); for (let i = 0; i < oc; i++) ev.push({ m: 3 + Math.floor(r() * 86), s: r() < l[0] / (l[0] + l[1]) ? 0 : 1, t: ['parata', 'fuori', 'palo'][Math.floor(r() * 2.500)] }); ev.sort((a, b) => a.m - b.m); return { h, a, l, g: n, ev }; }
  // calendario: andata e ritorno, ognuno contro tutti
  function calendario(r) { const n = 20, o = mis(SQ.map(s => s.i), r), G = []; for (let t = 0; t < n - 1; t++) { const p = []; for (let i = 0; i < n / 2; i++) { const a = o[i], b = o[n - 1 - i]; p.push((t + i) % 2 ? [a, b] : [b, a]); } G.push(p); o.splice(1, 0, o.pop()); } return [...G, ...G.map(p => p.map(([a, b]) => [b, a]))]; }
  const gol = (p, m) => { const g = [0, 0]; for (const e of p.ev) if (e.t === 'gol' && e.m <= m) g[e.s]++; return g; };
  // valore attuale di una bolletta mentre si gioca: vincita possibile per probabilità che resti viva, meno un 5%
  function valore(b, P, m, G) { let v = b.imp * .95, morta = false; for (const [i, k, q] of b.g) { const pr = prob(k, P[i].l, G ? G[i] : gol(P[i], m), Math.max(0, 1 - m / 90)); if (pr < 1e-9) morta = true; v *= q * pr; } return morta ? 0 : Math.floor(v); }
  // la dritta del bar: 52 volte su 100 è giusta, su giocate pagate almeno 1,70
  function dritta(P, r) { const giusta = r() < .52; for (let t = 0; t < 400; t++) { const i = Math.floor(r() * P.length), k = ['1', '2', 'X', 'G', 'N', 'O2', 'U2', 'X2', '1X'][Math.floor(r() * 9)], q = quota(k, P[i].l); if (q >= 1.700 && q < 4.500 && !!GIO[k].f(...P[i].g) === giusta) return [i, k, q]; } return null; }
  const vinta = (b, P) => b.g.every(([i, k]) => GIO[k].f(...P[i].g)), quotaTot = g => g.reduce((a, x) => a * x[2], 1);
  return { dritta, SQ, GIO, GRUPPI, BANCO, attesi, prob, quota, partita, calendario, gol, valore, vinta, quotaTot, semi, mis, pois };
})();
if (typeof module !== 'undefined') module.exports = VIRT;
