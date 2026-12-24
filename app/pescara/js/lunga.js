// La lunga distanza: promesse ai tifosi, sogni in fila, leggende del club e opere per la citta'. Solo regole, niente schermo.
const mieGare = f => Object.entries(S.ris || {}).filter(([i]) => S.cal[i]?.t === 'lega').map(x => x[1]).filter(f).length; // [avversario, gol nostri, loro, V N P]
const inCasa = i => M.giornata(S.lega, S.cal[i].g).some(x => x[0] === 'pescara');
const PROMESSE = {
  porta: { t: 'Porta blindata', x: n => n + ' partite di campionato senza subire gol', n: { C: 11, B: 11, A: 11 }, val: () => mieGare(r => !r[2]) },
  gol: { t: 'Attacco e divertimento', x: n => n + ' gol in campionato', n: { C: 68, B: 60, A: 58 }, val: () => S.tab[S.lega].pescara.gf },
  casa: { t: 'L\'Adriatico è casa nostra', x: n => n + ' vittorie in casa in campionato', n: { C: 11, B: 10, A: 10 }, val: () => Object.entries(S.ris || {}).filter(([i, r]) => r[3] === 'V' && S.cal[i]?.t === 'lega' && inCasa(i)).length },
  viaggio: { t: 'Mai soli in trasferta', x: n => n + ' vittorie fuori casa in campionato', n: { C: 10, B: 8, A: 7 }, val: () => Object.entries(S.ris || {}).filter(([i, r]) => r[3] === 'V' && S.cal[i]?.t === 'lega' && !inCasa(i)).length },
  giovani: { t: 'Spazio ai ragazzi', x: n => n + ' presenze di giocatori fino a 21 anni', n: { C: 110, B: 150, A: 200 }, val: () => S.rosa.reduce((a, p) => a + (p.eta <= 21 ? p.s.p : 0), 0) },
  bomber: { t: 'Un bomber da ricordare', x: n => 'un giocatore con ' + n + ' gol in stagione', n: { C: 19, B: 18, A: 17 }, val: () => Math.max(0, ...S.rosa.map(p => p.s.g)) },
  coppa: { t: 'Strada in Coppa Italia', x: n => n === 1 ? 'passare un turno di Coppa Italia' : 'passare ' + n + ' turni di Coppa Italia', n: { C: 1, B: 1, A: 2 }, val: () => S.coppa.ris.filter((r, k) => r.p.some(x => x.includes('pescara')) && ((S.coppa.ris[k + 1]?.p || []).some(x => x.includes('pescara')) || S.coppa.vive.includes('pescara'))).length },
  derby: { t: 'Il derby è sacro', x: () => 'vincere almeno un derby', se: () => M.squadre(S.lega).some(id => DERBY[id]), n: { C: 1, B: 1, A: 1 }, val: () => Object.values(S.ris || {}).filter(r => DERBY[r[0]] && r[3] === 'V').length }
};
const PREMIO_P = { C: 15e4, B: 8e5, A: 4e6 };
M.promessa = () => { const P = S.prom && PROMESSE[S.prom]; if (!P) return null; const n = P.n[fasciaLega(S.lega)], v = Math.min(n, P.val()); return { t: P.t, x: P.x(n), n, v, ok: v >= n }; };
M.offriPromesse = () => { S.prom = null; const k = Object.keys(PROMESSE).filter(k => k !== S.promV && (!PROMESSE[k].se || PROMESSE[k].se())); S.promO = []; while (S.promO.length < 3) S.promO.push(k.splice(Math.floor(Math.random() * k.length), 1)[0]); };
M.saldaPromessa = () => { const P = M.promessa(); if (!P) return null; S.promV = S.prom; if (P.ok) { S.tif = tra(S.tif + 10, 0, 100); S.fid = tra(S.fid + 5, 0, 100); M.soldi('premi', PREMIO_P[fasciaLega(S.lega)]); S.mant = (S.mant || 0) + 1; } else S.tif = tra(S.tif - 5, 5, 100); return [P.t, P.ok]; };

const SOGNI = {
  A: { t: 'Riportare il Pescara in Serie A', x: 'Un sogno serio, a portata di mano.', ok: () => S.lega === 'A' || S.storia.some(h => h.l === 'A') },
  europa: { t: 'Una notte europea all’Adriatico', x: 'Fari accesi, inno e brividi.', ok: () => !!S.euroQ || S.storia.some(h => h.eu) },
  scudetto: { t: 'Uno scudetto con la maglia a righe', x: 'Non è mai successo. Finora.', ok: () => S.albo.some(a => a.n === 'Scudetto') },
  champions: { t: 'La Champions League sul lungomare', x: 'La coppa più grande, in giro sul pullman scoperto.', dopo: 1, ok: () => S.albo.some(a => a.n === 'Champions League') },
  tripla: { t: 'Tre trofei nella stessa stagione', x: 'Ci sono riusciti in pochissimi.', dopo: 1, ok: () => S.albo.some(a => S.albo.filter(b => b.a === a.a).length >= 3) },
  dieci: { t: 'Dieci trofei in bacheca', x: 'Il falegname è già al lavoro.', dopo: 1, ok: () => S.albo.length >= 10 },
  leggenda: { t: 'Un giocatore da cento gol', x: 'Cento gol con la nostra maglia. Uno di cui si parlerà sempre.', dopo: 1, ok: () => Object.values(S.leg || {}).some(l => l[2] >= 100) }
};
const minuscola = t => t[0].toLowerCase() + t.slice(1), sognoT = k => minuscola(SOGNI[k].t); // in mezzo a una frase
M.sogniLiberi = () => Object.keys(SOGNI).filter(k => k !== S.sogno && !SOGNI[k].ok()).slice(0, 4);

// chi ha giocato di piu' e segnato di piu' con noi: [nome, presenze, gol, ultimo anno]
M.scriviLeggende = () => { const L = S.leg = S.leg || {}; for (const p of S.rosa) if (p.s.p) { const l = L[p.id] = L[p.id] || [p.nome + ' ' + p.cognome, 0, 0, 0]; l[0] = p.nome + ' ' + p.cognome; l[1] += p.s.p; l[2] += p.s.g; l[3] = S.anno; } const k = Object.keys(L); if (k.length > 60) { const qui = new Set(S.rosa.map(p => String(p.id))); k.filter(x => !qui.has(x)).sort((a, b) => L[a][1] + L[a][2] * 3 - L[b][1] - L[b][2] * 3).slice(0, k.length - 60).forEach(x => delete L[x]); } };
M.leggende = n => { const v = Object.values(S.leg || {}).map(x => x.slice()), viva = Object.fromEntries(S.rosa.map(p => [p.id, p])); Object.keys(S.leg || {}).forEach((k, i) => { const p = viva[k]; if (p ) { v[i][1] += p.s.p; v[i][2] += p.s.g; v[i][4] = 1; } }); return v.sort((a, b) => b[n] - a[n]).filter(x => x[n]).slice(0, 5); };

const OPERE = {
  ruota: { nome: 'Ruota panoramica', x: 'Accanto allo stadio, con le cabine a righe. Maglie e gadget rendono molto di più.', costo: 18e6 },
  museo: { nome: 'Museo del Delfino', x: 'Cent’anni di maglie e di storie. I tifosi restano vicini anche nei mesi storti.', costo: 32e6 },
  casa: { nome: 'Casa dei ragazzi', x: 'Scuola, camere e campetto. Ogni primavera arriva un giovane in più, e di quelli buoni.', costo: 45e6 },
  faro: { nome: 'Faro biancazzurro', x: 'Si vede da mezza costa. I campioni vengono più volentieri a Pescara.', costo: 70e6 }
};
M.opera = k => { S.op = S.op || {}; if (S.op[k] || S.cassa < OPERE[k].costo) return false; M.soldi('lavori', -OPERE[k].costo); S.op[k] = S.anno; S.tif = tra(S.tif + 8, 0, 100); return true; };
const haOpera = k => !!(S && S.op && S.op[k]);
