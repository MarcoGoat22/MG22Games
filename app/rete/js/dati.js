// Giocatori, campetti, modalità, livelli. Tutto il resto del gioco legge da qui.
// tiro = quanto è larga la zona verde, lungo = quanto regge la distanza, freddo = quanto regge l'ultimo secondo, mano = rapidità del gesto (0-1)
const FONT = '"Dela Gothic One", Impact, sans-serif';
const GIOCATORI = [
  { id: 'jordan', nome: 'Michael Jordan', corto: 'Jordan', n: 23, tiro: .84, lungo: .7, freddo: 1, mano: .85, alt: 1.03, pelle: '#7a4c33', cap: '#171110', taglio: 'rasato', maglia: ['#cf1530', '#17171b', ''], num: '#ffffff', orlo: '#17171b', pant: '#cf1530', calze: '#f5f5f5', scarpe: ['#17171b', '#f5f5f5', '#cf1530'], polsini: '#17171b' },
  { id: 'curry', nome: 'Stephen Curry', corto: 'Curry', n: 30, tiro: 1, lungo: 1, freddo: .88, mano: 1, alt: .97, pelle: '#c98f66', cap: '#2a1c15', taglio: 'corto', barba: 1, maglia: ['#1d49a0', '#ffc72c', 'fianchi'], num: '#ffc72c', pant: '#1d49a0', calze: '#f5f5f5', scarpe: ['#f5f5f5', '#ffc72c', '#1d49a0'] },
  { id: 'kobe', nome: 'Kobe Bryant', corto: 'Kobe', n: 24, tiro: .86, lungo: .82, freddo: .98, mano: .84, alt: 1.03, pelle: '#6f442e', cap: '#171110', taglio: 'rasato', barba: 1, maglia: ['#5a2a90', '#fdb927', ''], num: '#fdb927', pant: '#5a2a90', calze: '#f5f5f5', scarpe: ['#17171b', '#fdb927', '#5a2a90'], manica: 'D', colManica: '#17171b' },
  { id: 'lebron', nome: 'LeBron James', corto: 'LeBron', n: 23, tiro: .82, lungo: .84, freddo: .9, mano: .78, alt: 1.05, larg: 1.08, pelle: '#7d5138', cap: '#1d1512', taglio: 'rasato', barba: 2, maglia: ['#fdb927', '#5a2a90', 'fianchi'], num: '#5a2a90', orlo: '#ffffff', pant: '#fdb927', calze: '#5a2a90', scarpe: ['#f5f5f5', '#fdb927', '#5a2a90'], fascia: '#5a2a90' },
  { id: 'belinelli', nome: 'Marco Belinelli', corto: 'Belinelli', n: 3, tiro: .93, lungo: .88, freddo: .88, mano: .9, alt: .99, pelle: '#e6b790', cap: '#3a271c', taglio: 'corto', barba: 1, maglia: ['#1f6fd0', '#f5f5f5', ''], num: '#ffffff', pant: '#1f6fd0', calze: '#f5f5f5', scarpe: ['#f5f5f5', '#1f6fd0', '#17171b'] },
  { id: 'bird', nome: 'Larry Bird', corto: 'Bird', n: 33, tiro: .95, lungo: .84, freddo: .96, mano: .76, alt: 1.05, pelle: '#f0cbb0', cap: '#d9b36a', taglio: 'riccioli', baffi: 1, maglia: ['#0b8043', '#f5f5f5', ''], num: '#ffffff', pant: '#0b8043', calze: '#f5f5f5', scarpe: ['#17171b', '#f5f5f5', '#0b8043'] },
  { id: 'magic', nome: 'Magic Johnson', corto: 'Magic', n: 32, tiro: .8, lungo: .72, freddo: .94, mano: .82, alt: 1.05, pelle: '#8a5a3c', cap: '#171110', taglio: 'corto', baffi: 1, maglia: ['#fdb927', '#5a2a90', ''], num: '#5a2a90', orlo: '#ffffff', pant: '#fdb927', calze: '#f5f5f5', scarpe: ['#5a2a90', '#f5f5f5', '#fdb927'] },
  { id: 'doncic', nome: 'Luka Dončić', corto: 'Dončić', n: 77, tiro: .85, lungo: .92, freddo: .94, mano: .74, alt: 1.03, larg: 1.06, pelle: '#f0c8a8', cap: '#8a6238', taglio: 'ciuffo', barba: 1, maglia: ['#1b6ac9', '#d3dbe2', 'sfuma'], num: '#ffffff', pant: '#1b6ac9', calze: '#17171b', scarpe: ['#f5f5f5', '#1b6ac9', '#17171b'] },
  { id: 'shaq', nome: "Shaquille O'Neal", corto: 'Shaq', n: 34, tiro: .5, lungo: .25, freddo: .7, mano: .55, alt: 1.12, larg: 1.18, pelle: '#6d4430', cap: '#171110', taglio: 'rasato', maglia: ['#15151a', '#1a7fd4', 'fianchi'], num: '#ffffff', orlo: '#1a7fd4', pant: '#15151a', calze: '#f5f5f5', scarpe: ['#f5f5f5', '#1a7fd4', '#15151a'] },
  { id: 'clark', nome: 'Caitlin Clark', corto: 'Clark', n: 22, tiro: .94, lungo: 1, freddo: .88, mano: .94, alt: .94, larg: .94, pelle: '#efc4a4', cap: '#5b3a26', taglio: 'coda', maglia: ['#0f2c5c', '#e63946', ''], num: '#ffd23f', pant: '#0f2c5c', calze: '#f5f5f5', scarpe: ['#f5f5f5', '#e63946', '#ffd23f'] },
  { id: 'wemby', nome: 'Victor Wembanyama', corto: 'Wemby', n: 1, tiro: .8, lungo: .86, freddo: .82, mano: .62, alt: 1.16, larg: .94, pelle: '#6f442e', cap: '#171110', taglio: 'ricci', maglia: ['#17171b', '#c4ced4', ''], num: '#ffffff', pant: '#17171b', calze: '#17171b', scarpe: ['#17171b', '#c4ced4', '#ffffff'] }
];
const IO = { id: 'io', nome: 'Il tuo giocatore', corto: 'Tu', n: 7, tiro: .88, lungo: .84, freddo: .88, mano: .84, alt: .97, pelle: '#e6b790', cap: '#3a271c', taglio: 'corto', maglia: ['#ff5a36', '#ffd23f', 'fianchi'], num: '#ffffff', orlo: '', pant: '#ff5a36', calze: '#f5f5f5', scarpe: ['#f5f5f5', '#ff5a36', '#0f3d46'] };
const GUARDAROBA = { pelle: ['#f3cfb4', '#e6b790', '#c98f66', '#a97450', '#7d5138', '#5e3a28'], cap: ['#171110', '#3a271c', '#6b4327', '#a3552c', '#d9b36a', '#8d8d8d', '#e36fa5'], taglio: [['corto', 'Corti'], ['ciuffo', 'Ciuffo'], ['ricci', 'Ricci'], ['afro', 'Afro'], ['coda', 'Coda'], ['lungo', 'Lunghi'], ['treccine', 'Treccine'], ['rasato', 'Rasati'], ['calvo', 'Senza']], maglia: [['#ff5a36', '#ffd23f'], ['#0f6e6e', '#ffd23f'], ['#6b4fd8', '#ffffff'], ['#17171b', '#ff5a36'], ['#f4f4f4', '#1f6fd0'], ['#e36fa5', '#17171b'], ['#74b4dd', '#f4f4f4']] };

const CAMPI = [
  { id: 'mare', nome: 'Lungomare', dove: 'Montesilvano, al tramonto' },
  { id: 'neve', nome: 'Sotto la neve', dove: 'Sulmona, la sera della vigilia' },
  { id: 'palazzo', nome: 'Palazzetto', dove: 'La finale, tutto esaurito' }
];
const MODI = [
  { id: 'gara', nome: 'Gara da tre', dice: 'Cinque carrelli, 45 secondi', due: 1 },
  { id: 'uno', nome: 'Uno contro uno', dice: 'Finte, dribbling e stoppate' },
  { id: 'schi', nome: 'Schiacciate', dice: 'Salta, inventa, fatti dare 50', due: 1 },
  { id: 'sirena', nome: 'Ultimo secondo', dice: 'Quindici finali, un tiro solo' },
  { id: 'asino', nome: 'Asino', dice: 'Ripeti il tiro o prendi la lettera', due: 1 },
  { id: 'fila', nome: 'Passo indietro', dice: 'Ogni canestro ti allontana' }
];
const modo = i => MODI.find(m => m.id === i);
// angolo in gradi attorno al canestro (0 = davanti, + a destra guardando il canestro), distanza in metri
const CARRELLI = [[-84, 6.75], [-44, 6.95], [0, 6.95], [44, 6.95], [84, 6.75]];

// Ultimo secondo: [titolo, racconto, angolo, distanza, secondi, difensore 0-3, punti che servono, campo]
const FINALI = [
  ['Il primo tiro', 'Si gioca al campetto e chi segna offre il gelato agli altri. Sei libero.', 0, 4.6, 6, 0, 2, 'mare'],
  ['Dalla lunetta', 'Tempo scaduto, un libero solo per vincere. Tutti trattengono il fiato.', 0, 4.6, 5, 0, 1, 'mare'],
  ['Arriva il cugino', 'Ha la mano alta ma è pigro. Basta partire prima di lui.', 28, 5.2, 5, 1, 2, 'mare'],
  ['Angolo scoperto', 'Ti hanno lasciato solo nell\'angolo. Se ne stanno accorgendo adesso.', 84, 6.75, 4, 1, 3, 'mare'],
  ['Il saltatore', 'Questo salta su tutto. Un colpetto rapido è una finta: fallo volare.', -30, 6.0, 6, 2, 2, 'mare'],
  ['La cena della vigilia', 'Chi perde lava i piatti. Sotto di due, serve la bomba.', 40, 6.9, 5, 2, 3, 'neve'],
  ['Mani fredde', 'Nevica, il pallone è duro come una pietra e lui ti sta addosso.', -52, 6.9, 5, 2, 3, 'neve'],
  ['Il muro', 'Due metri e dieci. Scivola di lato e tira prima che torni.', 0, 5.4, 6, 3, 2, 'neve'],
  ['Due secondi', 'Rimessa, ricevi, tiri. Non c\'è tempo per altro.', -84, 6.75, 2.4, 1, 3, 'neve'],
  ['Da metà piazza', 'Il più lontano di tutti. Nessuno ti marca perché nessuno ci crede.', 12, 9.4, 4, 0, 3, 'neve'],
  ['Semifinale', 'Palazzetto pieno. Pari a sette secondi dalla fine.', 32, 6.2, 7, 2, 2, 'palazzo'],
  ['Il recupero', 'Rubata a centrocampo, sotto di uno, difensore che rientra.', -18, 7.2, 4, 2, 3, 'palazzo'],
  ['Raddoppio', 'Il migliore dei loro è tutto per te. Fagli assaggiare la finta.', 58, 6.8, 6, 3, 3, 'palazzo'],
  ['Un secondo e mezzo', 'Prendi e tira. La sirena suonerà mentre la palla è in volo.', -40, 6.9, 1.7, 1, 3, 'palazzo'],
  ['L\'ultimo tiro', 'Gara sette, sotto di due. Il tiro che ti racconteranno per sempre.', 0, 7.6, 6, 3, 3, 'palazzo']
];
// Asino: regole speciali che chi comanda può scegliere
const PROVE = [
  { id: 'libero', nome: 'Come viene', dice: 'Basta che entri' },
  { id: 'rete', nome: 'Solo rete', dice: 'Senza toccare ferro né tabellone' },
  { id: 'tabella', nome: 'Di tabellone', dice: 'Deve toccare il tabellone' },
  { id: 'buio', nome: 'A occhi chiusi', dice: 'Si spegne la luce mentre carichi' },
  { id: 'lampo', nome: 'Alla svelta', dice: 'Il gesto è il doppio più veloce' }
];
const POSTI = [[-86, 6.6], [-60, 4.4], [-45, 7], [-28, 3], [0, 4.6], [0, 7.1], [0, 9.6], [28, 3], [45, 7], [60, 4.4], [86, 6.6], [-30, 8.6], [30, 8.6]];

// Schiacciate: d = difficoltà, seq = strisciate (s d a b = su destra sinistra... vedi FRECCE), stacco = metri dal ferro, liv = da quale livello
const TRUCCHI = [
  { id: 'due', nome: 'A due mani', d: 5.6, seq: 's', stacco: 2.5, liv: 1, dice: 'Semplice e potente' },
  { id: 'tomahawk', nome: 'Tomahawk', d: 6.6, seq: 'gs', stacco: 2.5, liv: 1, dice: 'Palla dietro la testa' },
  { id: 'mulino', nome: 'Mulino a vento', d: 7.4, seq: 'gas', stacco: 2.5, liv: 1, dice: 'Il braccio fa un giro intero' },
  { id: 'gatto', nome: 'Sopra il gatto', d: 7.8, seq: 'ss', stacco: 3.1, liv: 2, dice: 'Claude non si sposta' },
  { id: 'dietro', nome: 'All\'indietro', d: 8.1, seq: 'dds', stacco: 2.5, liv: 3, dice: 'Girato di spalle' },
  { id: 'giro', nome: 'Giro completo', d: 8.6, seq: 'adas', stacco: 2.5, liv: 4, dice: 'Trecentosessanta gradi' },
  { id: 'lunetta', nome: 'Dalla lunetta', d: 9, seq: 'ss', stacco: 4.4, liv: 5, dice: 'Stacchi da quattro metri e mezzo' },
  { id: 'gambe', nome: 'Tra le gambe', d: 9.4, seq: 'gdas', stacco: 2.6, liv: 6, dice: 'La palla cambia mano in volo' },
  { id: 'doppio', nome: 'Doppio giro', d: 10, seq: 'adgas', stacco: 2.6, liv: 8, dice: 'Settecentoventi gradi, roba da matti' }
];
const FRECCE = { s: ['su', 0, -1], g: ['giù', 0, 1], a: ['sinistra', -1, 0], d: ['destra', 1, 0] };
