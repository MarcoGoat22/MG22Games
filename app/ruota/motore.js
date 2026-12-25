// La ruota della sagra: 54 spicchi, insegna che moltiplica una casella a ogni giro, quattro giochi bonus. Tutto esce dal seme: la ruota non guarda le puntate
const RUOTA = (() => {
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mis = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // caselle: nome, colore, quanto pagano (0 = gioco bonus)
  const C = { 1: { n: '1', c: '#2f6fe4', p: 1 }, 2: { n: '2', c: '#ffc61a', p: 2, s: 1 }, 5: { n: '5', c: '#ff5fa8', p: 5 }, 10: { n: '10', c: '#8b46e0', p: 10 }, M: { n: 'Testa o coda', c: '#e2231a', b: 1 }, L: { n: 'Barattoli', c: '#12a150', b: 1 }, P: { n: 'Pioletti', c: '#ff7a14', b: 1 }, G: { n: 'Giostra matta', c: '#1b1036', b: 1 } }, ORD = ['1', '2', '5', '10', 'M', 'L', 'P', 'G'];
  const SEG = 'G 1 2 5 1 2 M 1 10 2 1 L 1 2 5 1 2 1 M 1 5 2 1 10 1 P 2 1 5 1 2 1 M 10 1 2 1 5 1 L 2 1 5 1 2 M 1 10 1 2 P 1 5 2'.split(' ');
  const pesa = (o, r) => { const t = o.reduce((a, x) => a + x[1], 0); let x = r() * t; for (const [v, p] of o) if ((x -= p) < 0) return v; return o[0][0]; };
  const INS = [['1', 20], ['2', 20], ['5', 13], ['10', 10], ['M', 12], ['L', 9], ['P', 9], ['G', 7]], MOL = [[2, 50], [3, 26], [4, 8], [5, 8], [7, 5], [10, 2], [25, .8], [50, .2]];
  const giro = (seme, n) => { const r = semi(seme * 131 + n * 7919); const i = Math.floor(r() * 54); return { i, s: SEG[i], dove: .15 + r() * .7, ins: { s: pesa(INS, r), m: pesa(MOL, r) }, seme: Math.floor(r() * 1e9) }; };
  /* testa o coda: due facce, due valori */
  const moneta = r => { const f = [[2, 20], [3, 20], [4, 12], [5, 17], [10, 15], [15, 10], [20, 6], [50, 3.200], [100, 1]], v = [pesa(f, r), pesa(f, r)]; while (v[1] === v[0]) v[1] = pesa(f, r); return { v, e: r() < .5 ? 0 : 1 }; };
  /* barattoli: 36 premi nascosti */
  const barattoli = r => { const a = []; for (let i = 0; i < 33; i++) a.push(pesa([[5, 20], [7, 18], [10, 28], [15, 20], [20, 14]], r)); a.push(pesa([[50, 1], [75, 1]], r), pesa([[50, 5], [75, 3], [100, 2]], r), pesa([[100, 6], [200, 3], [400, 1]], r)); return mis(a, r); };
  /* pioletti: nove buche, dieci file; 'D' raddoppia tutto e si rilancia */
  const FILE = 10, buche = r => mis([5, 5, 5, 5, 7, 10, pesa([[10, 1], [15, 1]], r), pesa([[25, 7], [35, 3], [50, .7]], r), 'D'], r);
  const caduta = (c, r) => { const x = [c]; for (let i = 0; i < FILE; i++) { let n = x[i] + (r() < .5 ? -.5 : .5); if (n < 0) n = .5; if (n > 8) n = 7.500; x.push(n); } return x; };
  /* giostra matta: 48 posti, tre frecce, doppio e triplo fanno rigirare */
  const posti = r => { const a = ['D', 'D', 'D', 'T', 200, 200]; const f = [[10, 14], [15, 20], [20, 24], [25, 20], [50, 17], [100, 6]]; while (a.length < 48) a.push(pesa(f, r)); return mis(a, r); };
  const FRE = [-5, 0, 5], TETTO = 5000, val = (x, m) => Math.min(TETTO, x * m);
  // quanto torna in mano: puntata più vincita
  const paga = (imp, mol) => Math.round(imp * (1 + mol));
  const TOUR = [['Sagra della fettuccina', 300, 350, 10], ['Festa del cocomero', 300, 380, 10], ['Palio degli asini', 300, 450, 10, 'ins'], ['Notte delle lucciole', 300, 450, 10], ['Sagra del cinghiale', 300, 500, 10, 'no1'], ['Fiera del bestiame', 400, 650, 10], ['Festa dei fuochi', 400, 750, 10, 'bon'], ['Sagra della polenta', 400, 750, 10], ['Carnevale d\'agosto', 500, 1000, 10, 'ins'], ['Festa del patrono', 500, 1100, 10], ['Sagra senza numeri', 500, 1800, 12, 'solo'], ['La notte più lunga', 500, 1700, 12, 'bon']];
  const REG = { ins: 'L\'insegna vale il doppio', no1: 'Senza la casella 1', bon: 'I giochi bonus pagano doppio', solo: 'Solo giochi bonus, e pagano triplo' };
  const aperta = (s, reg) => !(reg === 'no1' && s === '1') && !(reg === 'solo' && !C[s].b), extra = (s, reg, ins) => (C[s].b ? reg === 'bon' ? 2 : reg === 'solo' ? 3 : 1 : 1) * (ins && ins.s === s ? ins.m * (reg === 'ins' ? 2 : 1) : 1);
  return { semi, mis, C, ORD, SEG, giro, moneta, barattoli, buche, caduta, posti, FILE, FRE, TETTO, val, paga, TOUR, REG, aperta, extra };
})();
if (typeof module !== 'undefined') module.exports = RUOTA;
