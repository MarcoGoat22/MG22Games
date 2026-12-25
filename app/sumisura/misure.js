// Misure: come si scrivono, quanto vale una taglia sbagliata, quali coppie e file si possono chiedere. Nessuna grafica qui
const MIS = (() => {
  const PER = Object.fromEntries(COSE.map(c => [c[0], c])), REP = { misto: 'Un po\' di tutto', animali: 'Animali', casa: 'In casa', cucina: 'In cucina', mezzi: 'Mezzi', monumenti: 'Monumenti', paesi: 'Paesi e regioni', spazio: 'Spazio' };
  const ART = { es: 'la', gb: 'il', pt: 'il', nl: 'i', be: 'il', za: 'il', ke: 'il', mg: 'il', jp: 'il', vn: 'il', us: 'gli', ca: 'il', mx: 'il', cu: '', br: 'il', cl: 'il', pe: 'il', kz: 'il', pk: 'il', rAbruzzo: 'l\'', rLazio: 'il', rPiemonte: 'il' };
  const nome = c => { if (c[2] !== 'paesi') return c[1]; const a = c[0] in ART ? ART[c[0]] : /^[AEIOU]/.test(c[1]) ? 'l\'' : 'la'; return a + (a && !a.endsWith('\'') ? ' ' : '') + c[1]; };
  const Nome = c => nome(c).replace(/^./, x => x.toUpperCase()), DIM = { a: 'altezza', l: 'lunghezza', d: 'diametro', w: 'larghezza' };
  const cifre = (v, n) => v.toLocaleString('it-IT', { maximumFractionDigits: n, useGrouping: true }), tonda = v => { const p = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 2); return Math.round(v / p) * p; };
  const metri = m => m < .0095 ? cifre(m * 1000, 1) + ' mm' : m < .995 ? cifre(m * 100, m < .0995 ? 1 : 0) + ' cm' : m < 995 ? cifre(m, m < 99.5 ? 1 : 0) + ' m' : cifre(m < 9950 ? m / 1000 : tonda(m / 1000), m < 9950 ? 1 : 0) + ' km';
  // la misura come si legge: per i Paesi la superficie, per il resto la lunghezza; k = quante volte la taglia vera
  const scritta = (c, k = 1) => c[6] ? cifre(tonda(c[6] * k * k), 0) + ' km²' : metri(c[4] * k), estesa = c => c[6] ? scritta(c) : `${scritta(c)} di ${DIM[c[3]]}`;
  const lati = c => { const s = SAGOME[c[5]], u = c[4] / (c[3] === 'a' ? s.h : s.w); return [s.w * u, s.h * u]; }, grande = c => Math.max(...lati(c)), vale = c => c[6] || c[4];
  // punti da quante volte è sbagliata la taglia (1 = perfetta)
  const TAB = [[1, 100], [1.05, 100], [1.12, 90], [1.2, 78], [1.35, 60], [2, 30], [3, 12], [5, 0]];
  function punti(r) { if (r < 1) r = 1 / r; for (let i = 1; i < TAB.length; i++) if (r <= TAB[i][0]) { const [a, p] = TAB[i - 1], [b, q] = TAB[i], t = Math.log(r / a) / Math.log(b / a); return Math.round(p + (q - p) * t); } return 0; }
  const voto = r => { const g = r > 1, k = g ? r : 1 / r; return k <= 1.05 ? 'Su misura!' : k <= 1.13 ? 'Solo una piega' : k <= 1.35 ? (g ? 'Un po\' abbondante' : 'Un po\' stretta') : k <= 2 ? (g ? 'Ci balla dentro' : 'Tira sui bottoni') : k <= 4 ? (g ? 'Due taglie di troppo' : 'Taglia da bambola') : (g ? 'Una tenda da circo' : 'Buona per un topolino'); };
  const LIV = { facile: [1.35, 4.5], medio: [1.25, 12], difficile: [1.2, 45] }, doppio = c => /2$/.test(c[0]) && c[0] !== c[5];
  const rap = (a, b) => { const r = grande(a) / grande(b); return r < 1 ? 1 / r : r; }, base = id => PER[id]?.[5] || id;
  /* una coppia: a si vede già a misura, b è da tagliare. usate = b già chieste */
  function coppia({ rep = 'misto', liv = 'medio', usate = [], r = Math.random }) {
    const [lo, hi] = LIV[liv], mix = rep === 'misto', k = mix ? B.uno(['animali', 'casa', 'cucina', 'mezzi', 'monumenti', 'paesi', 'spazio', 'incrocio', 'incrocio'], r) : rep, inc = k === 'incrocio', tutte = COSE.filter(c => inc ? !['paesi', 'spazio'].includes(c[2]) && !doppio(c) : c[2] === k);
    const qui = B.mischia(tutte.filter(c => c[5] !== 'persona' && !doppio(c)), r), b = qui.find(c => !usate.includes(c[0])) || qui[0], ok = f => tutte.filter(a => a[5] !== b[5] && f(a)); let l = ok(a => { const q = rap(a, b); return q >= lo && q <= hi && (!inc || a[2] !== b[2]); }); if (!l.length) l = ok(a => rap(a, b) >= 1.15 && rap(a, b) <= hi * 3); if (!l.length) return coppia({ rep, liv, usate: [...usate, b[0]], r }); return [B.uno(l, r)[0], b[0]];
  }
  // confronto senza dubbi: anche l'occhio, a misura vera, deve dare ragione ai numeri
  const netto = (a, b, q) => { if (a[5] === b[5]) return false; const v = vale(a) / vale(b), s = v > 1 ? 1 : -1, g = grande(a) / grande(b), la = lati(a), lb = lati(b), ar = la[0] * la[1] / (lb[0] * lb[1]); return Math.max(v, 1 / v) >= q && Math.sign(Math.log(g)) === s && Math.max(ar, 1 / ar) >= Math.max(1.35, q) && Math.sign(Math.log(ar)) === s; };
  /* una fila di n cose dello stesso reparto, dalla più piccola alla più grande, che stiano insieme a misura vera */
  function fila({ rep = 'misto', n = 4, q = 1.3, max = 40, r = Math.random }) { for (let g = 0; g < 400; g++) { const k = rep === 'misto' ? B.uno(['animali', 'casa', 'cucina', 'mezzi', 'monumenti', 'paesi', 'spazio'], r) : rep, f = []; for (const c of B.mischia(COSE.filter(c => c[2] === k), r)) { if (f.every(o => netto(o, c, q > 1.2 && k === 'monumenti' ? 1.15 : q) && rap(o, c) <= max)) f.push(c); if (f.length === n) return f.sort((a, b) => vale(a) - vale(b)).map(c => c[0]); } } return fila({ n, q: 1.12, max: 200, r }); }
  /* due cose da confrontare al volo: q e t = quanto deve essere netta la differenza */
  function sfida({ rep, q, t, usate, r = Math.random }) { for (let g = 0; g < 600; g++) { const k = rep === 'misto' ? B.uno(['animali', 'casa', 'cucina', 'mezzi', 'monumenti', 'paesi', 'spazio'], r) : rep, l = COSE.filter(c => c[2] === k), a = B.uno(l, r), b = B.uno(l, r), v = Math.max(vale(a) / vale(b), vale(b) / vale(a)); if (netto(a, b, q) && (v <= t || g > 300) && !usate.includes(a[0] + b[0]) && !usate.includes(b[0] + a[0])) return [a[0], b[0]]; } return ['gatto', 'giraffa']; }
  /* quante volte la piccola per fare la grande: stessa direzione */
  function pila({ rep = 'misto', liv = 'medio', usate = [], r = Math.random }) { const [lo, hi] = { facile: [2, 8], medio: [3, 22], difficile: [5, 60] }[liv], no = c => c[2] === 'paesi' || c[0] === 'saturno', l = COSE.filter(c => !no(c) && !doppio(c) && (rep === 'misto' || rep === 'paesi' || c[2] === rep || c[0] === 'persona')); for (let g = 0; g < 900; g++) { const a = B.uno(l, r), b = B.uno(g > 600 ? COSE.filter(c => !no(c)) : l, r), v = a[4] / b[4]; if ((a[3] === 'a') === (b[3] === 'a') && a[5] !== b[5] && v >= lo && v <= hi && !usate.includes(a[0]) && lati(a)[a[3] === 'a' ? 0 : 1] / a[4] < 2.2) return [a[0], b[0]]; } return ['eiffel', 'pisa']; }
  return { PER, REP, nome, Nome, metri, scritta, estesa, lati, grande, vale, punti, voto, coppia, fila, sfida, pila, rap, cifre };
})();
