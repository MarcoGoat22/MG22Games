/* Regole del gioco, senza schermo: ore, smentite, punti, finali */
const Motore = (() => {
  const caso = q => CASI[q.c];
  const oreDi = fid => fid > 75 ? 5 : fid < 25 ? 3 : 4;
  const nuovo = (c, fid, arch) => ({ c, arch: !!arch, ore: oreDi(fid), tot: oreDi(fid), pv: [], dm: [], sm: [], err: 0, tab: 'dep', oE: B.mischia(CASI[c].e.map((_, i) => i)), oP: B.mischia(CASI[c].pe.map((_, i) => i)), ver: null, pen: null, dice: null });
  /* esaminare una prova o fare una domanda costa un'ora */
  function esamina(q, i) { if (q.pv.includes(i) || q.ore < 1) return false; q.ore--; q.pv.push(i); return true; }
  function chiedi(q, i) { if (q.dm.includes(i) || q.ore < 1) return false; q.ore--; q.dm.push(i); return true; }
  /* contestare: gratis se è giusta, un'ora se è sbagliata */
  function contesta(q, dep, con) { const k = caso(q).sm.findIndex(s => s[0] === dep && s[1] === con); if (k >= 0) { if (!q.sm.includes(k)) q.sm.push(k); return k; } q.err++; q.ore = Math.max(0, q.ore - 1); return -1; }
  const smentita = (q, dep) => caso(q).sm.findIndex((s, k) => s[0] === dep && q.sm.includes(k));
  const vuolePena = (q, v = q.ver) => v != null && !!caso(q).e[v][4];
  /* il conto: verdetto 60, smentite 10 l'una, pena fino a 20 */
  function conto(q) { const c = caso(q), e = c.e[q.ver], giusto = !!e[1], r = [['Verdetto', giusto ? 'giusto' : 'sbagliato', giusto ? 60 : 0, 60], ['Bugie smontate', q.sm.length + ' su ' + c.sm.length, q.sm.length * 10, 20]];
    const p = !giusto ? 0 : e[4] ? c.pe[q.pen][1] : 20; r.push(['Pena', !giusto ? 'su un verdetto sbagliato non conta' : !e[4] ? 'nessuna, ed è giusto così' : p >= 18 ? 'su misura' : p >= 10 ? 'ragionevole' : 'troppo dura, o fuori posto', p, 20]);
    return { r, giusto, tot: r.reduce((s, x) => s + x[2], 0), fid: (e[2] > 0 ? Math.ceil(e[2] * .6) : e[2]) + (giusto && e[4] ? (p >= 18 ? 1 : p < 7 ? -5 : 0) : 0) }; }
  const nome = n => n >= 95 ? 'Sentenza esemplare' : n >= 80 ? 'Giustizia fatta' : n >= 60 ? 'Giustizia, con qualche ombra' : 'Errore giudiziario';
  const media = v => v.length ? Math.round(v.reduce((s, x) => s + x.n, 0) / v.length) : 0;
  function finale(car) { const u = car.voti[CASI.length - 1], m = media(car.voti), ok = CASI[CASI.length - 1].e[u.v][1]; if (ok && u.p === 2) return 'imbarazzo'; if (ok) return m >= 80 ? 'sette' : 'letto'; return m >= 60 ? 'undici' : 'chiusa'; }
  return { caso, oreDi, nuovo, esamina, chiedi, contesta, smentita, vuolePena, conto, nome, media, finale };
})();
const FINALI = {
  sette: ['Il fascicolo sette', 'Il processo ad Alfredo Quinto, falegname, si rifà. Dura undici giorni invece di undici minuti. Assolto. La casa sul molo ha di nuovo il suo nome sulla porta, e l\'ha inciso Amedeo, col permesso di uscire la domenica. Le etichette adesso le scrive lei: in nero.'],
  letto: ['Qualcuno ha letto fino in fondo', 'Il fascicolo sette si riapre, piano, tra un mucchio di altri. Non tutte le sue sentenze reggono, e il paese lo sa. Però adesso, prima di condannare qualcuno, in quest\'aula si legge anche l\'etichetta.'],
  imbarazzo: ['Creerebbe imbarazzo', 'Lei sa, Amedeo sa, e il verbale dice «nulla da segnalare». Il fascicolo sette torna sullo scaffale. Trentun anni dopo, qualcuno ha rifatto la stessa scelta. Con una calligrafia migliore.'],
  undici: ['Undici minuti anche lei', 'Le sentenze erano buone, quasi tutte. L\'ultima no. Le lettere smettono per un mese, poi ricominciano. La prima è per lei. La grafia le pare familiare, ma ha sempre avuto troppo da fare per guardare le etichette.'],
  chiusa: ['L\'aula vuota', 'Troppi errori, uno dopo l\'altro, davanti a tutti. Il tribunale di Roccamarina viene chiuso. Amedeo consegna le chiavi, spegne la luce e tira fuori dalla tasca una penna. Verde. Non gli serve più.']
};
const PIAZZA = [
  [76, ['In piazza le tengono il posto al bar. L\'udienza durerà un\'ora in più: nessuno ha fretta, con lei.', 'Le hanno lasciato un vasetto di acciughe sulla porta. È un buon segno. Ha un\'ora in più.']],
  [55, ['In piazza, quando passa, qualcuno si tocca il cappello.', 'Al bar dicono che ascolta. È già qualcosa.']],
  [40, ['Il paese aspetta di capire che giudice è lei.', 'Al bar si scommette sulle sue sentenze. Quote pari.']],
  [25, ['In piazza, quando passa, le conversazioni rallentano.', 'Qualcuno ha disegnato una bilancia storta sul muro. Somiglia.']],
  [0, ['Fuori protestano. Dovrà fare in fretta: un\'ora in meno.', 'Le hanno tolto il posto auto. L\'aula chiude un\'ora prima.']]
];
