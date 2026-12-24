// Campioni, portieri, nazionali, modalità. Tutto il resto del gioco legge da qui.
// maglia: [colore, secondo colore, disegno: '' | righe | scacchi], num = colore del numero
const NAZ = {
  por: { nome: 'Portogallo', maglia: ['#c4122f', '#0d6b3f', ''], pant: '#0d6b3f', calze: '#c4122f', num: '#f6d98a' },
  arg: { nome: 'Argentina', maglia: ['#f6f8fa', '#74b4dd', 'righe'], pant: '#22252e', calze: '#f6f8fa', num: '#22252e' },
  fra: { nome: 'Francia', maglia: ['#22386f', '#c9303e', ''], pant: '#f3f3f1', calze: '#c9303e', num: '#ffffff' },
  ita: { nome: 'Italia', maglia: ['#2164b4', '#f5f5f0', ''], pant: '#f5f5f0', calze: '#2164b4', num: '#ffffff' },
  bra: { nome: 'Brasile', maglia: ['#f6cf2f', '#1c8a4c', ''], pant: '#2557a8', calze: '#f5f5f0', num: '#1c7a45' },
  nor: { nome: 'Norvegia', maglia: ['#c8202f', '#1d2f5d', ''], pant: '#f5f5f0', calze: '#1d2f5d', num: '#ffffff' },
  spa: { nome: 'Spagna', maglia: ['#b8182b', '#f1bf3a', ''], pant: '#1f2f5a', calze: '#1f2f5a', num: '#f1bf3a' },
  ger: { nome: 'Germania', maglia: ['#f4f4f1', '#2a2a2c', ''], pant: '#2a2a2c', calze: '#f4f4f1', num: '#2a2a2c' },
  ing: { nome: 'Inghilterra', maglia: ['#f5f6f8', '#26335f', ''], pant: '#26335f', calze: '#f5f6f8', num: '#26335f' },
  ola: { nome: 'Olanda', maglia: ['#ef7a22', '#26262a', ''], pant: '#ef7a22', calze: '#ef7a22', num: '#26262a' },
  cro: { nome: 'Croazia', maglia: ['#f6f6f4', '#d2263a', 'scacchi'], pant: '#f6f6f4', calze: '#2b4d9b', num: '#23407f' }
};

// tipo di colpo speciale
const COLPI = {
  foglia: { nome: 'Foglia morta', dice: 'La palla balla in aria e il portiere non la legge.' },
  giro: { nome: 'Tiro a giro', dice: 'Parte da una parte e rientra dall\'altra.' },
  bomba: { nome: 'Bomba', dice: 'Velocissima: il portiere arriva tardi.' },
  cucchiaio: { nome: 'Cucchiaio', dice: 'Un pallonetto lento mentre il portiere si butta.' }
};

// pot = potenza, pre = precisione, eff = effetto (0-1). sx = calcia di sinistro
const CAMPIONI = [
  { id: 'cr7', nome: 'Cristiano Ronaldo', corto: 'Ronaldo', naz: 'por', n: 7, pot: .95, pre: .86, eff: .78, colpo: 'foglia', festa: 'siu', pelle: '#e0ac82', cap: '#2a1c15', taglio: 'ciuffo' },
  { id: 'messi', nome: 'Lionel Messi', corto: 'Messi', naz: 'arg', n: 10, sx: 1, pot: .78, pre: .95, eff: .97, colpo: 'giro', festa: 'cielo', pelle: '#eabf9c', cap: '#6b4327', taglio: 'corto', barba: 1, alt: .94 },
  { id: 'mbappe', nome: 'Kylian Mbappé', corto: 'Mbappé', naz: 'fra', n: 10, pot: .93, pre: .84, eff: .78, colpo: 'bomba', festa: 'conserte', pelle: '#8a5a3c', cap: '#1d1512', taglio: 'rasato' },
  { id: 'haaland', nome: 'Erling Haaland', corto: 'Haaland', naz: 'nor', n: 9, sx: 1, pot: .99, pre: .82, eff: .66, colpo: 'bomba', festa: 'medita', pelle: '#f3cfb4', cap: '#ecd08b', taglio: 'coda', alt: 1.05 },
  { id: 'yamal', nome: 'Lamine Yamal', corto: 'Yamal', naz: 'spa', n: 19, sx: 1, pot: .8, pre: .88, eff: .94, colpo: 'giro', festa: 'conserte', pelle: '#a87350', cap: '#231813', taglio: 'ricci' },
  { id: 'fenomeno', nome: 'Ronaldo il Fenomeno', corto: 'Fenomeno', naz: 'bra', n: 9, pot: .94, pre: .88, eff: .8, colpo: 'bomba', festa: 'aereo', pelle: '#a97450', cap: '#2a1e18', taglio: 'rasato' },
  { id: 'totti', nome: 'Francesco Totti', corto: 'Totti', naz: 'ita', n: 10, pot: .9, pre: .9, eff: .84, colpo: 'cucchiaio', festa: 'pollice', pelle: '#e8b893', cap: '#8a6238', taglio: 'corto' },
  { id: 'delpiero', nome: 'Alessandro Del Piero', corto: 'Del Piero', naz: 'ita', n: 7, pot: .8, pre: .93, eff: .95, colpo: 'giro', festa: 'aereo', pelle: '#e9ba95', cap: '#33231a', taglio: 'ricci', barba: 1, alt: .97 },
  { id: 'baggio', nome: 'Roberto Baggio', corto: 'Baggio', naz: 'ita', n: 10, pot: .8, pre: .94, eff: .92, colpo: 'foglia', festa: 'pugno', pelle: '#e6b48d', cap: '#4a3020', taglio: 'codino', barba: 1, alt: .97 },
  { id: 'maradona', nome: 'Diego Maradona', corto: 'Maradona', naz: 'arg', n: 10, sx: 1, pot: .82, pre: .94, eff: .98, colpo: 'giro', festa: 'pugno', pelle: '#cf9a70', cap: '#1c1412', taglio: 'riccioli', alt: .92 },
  { id: 'pele', nome: 'Pelé', corto: 'Pelé', naz: 'bra', n: 10, pot: .9, pre: .91, eff: .85, colpo: 'foglia', festa: 'pugno', pelle: '#6d4430', cap: '#171110', taglio: 'corto', alt: .96 },
  { id: 'zidane', nome: 'Zinédine Zidane', corto: 'Zidane', naz: 'fra', n: 10, pot: .88, pre: .92, eff: .86, colpo: 'cucchiaio', festa: 'cielo', pelle: '#dfae88', cap: '#4a3a30', taglio: 'chierica' }
];
const camp = id => CAMPIONI.find(c => c.id === id) || CAMPIONI[0];

// all = allungo, sca = scatto
const PORTIERI = [
  { id: 'buffon', nome: 'Gigi Buffon', corto: 'Buffon', all: .9, sca: .88, maglia: '#e9a92b', pant: '#2b2b30', pelle: '#e3b28b', cap: '#2b1d16', taglio: 'lungo', n: 1 },
  { id: 'donnarumma', nome: 'Gigio Donnarumma', corto: 'Donnarumma', all: .98, sca: .82, maglia: '#3a9a63', pant: '#2c6d49', pelle: '#e6b790', cap: '#2a1d17', taglio: 'corto', barba: 1, n: 1 },
  { id: 'casillas', nome: 'Iker Casillas', corto: 'Casillas', all: .82, sca: .98, maglia: '#8fc7dd', pant: '#26334f', pelle: '#e7b893', cap: '#3a271c', taglio: 'corto', barba: 1, n: 1 },
  { id: 'neuer', nome: 'Manuel Neuer', corto: 'Neuer', all: .92, sca: .87, maglia: '#5a4b93', pant: '#33295c', pelle: '#f0cbb0', cap: '#c39a5a', taglio: 'corto', n: 1 },
  { id: 'yashin', nome: 'Lev Yashin', corto: 'Yashin', all: .95, sca: .85, maglia: '#26272c', pant: '#26272c', pelle: '#e9bd9b', cap: '#26272c', taglio: 'berretto', n: 1 },
  { id: 'claude', nome: 'Il gatto Claude', corto: 'Claude', all: .8, sca: 1, maglia: '#b9d4c4', pant: '#5c7d70', pelle: '#e58f42', cap: '#e58f42', taglio: 'gatto', n: 9 }
];
const port = id => PORTIERI.find(p => p.id === id) || PORTIERI[0];

const MODI = [
  { id: 'rigori', nome: 'Rigori', dice: 'Cinque a testa: prima tiri, poi pari', luogo: 'tramonto' },
  { id: 'due', nome: 'Duello in due', dice: 'Passatevi il telefono e bluffate', luogo: 'mare' },
  { id: 'duello', nome: 'Sfida campioni', dice: 'Tu contro un altro campione', luogo: 'notte' },
  { id: 'punizioni', nome: 'Punizioni', dice: 'Aggira la barriera, tre errori', luogo: 'giorno' },
  { id: 'coppa', nome: 'Coppa', dice: 'Quattro partite per il trofeo', luogo: 'notte' },
  { id: 'muro', nome: 'Saracinesca', dice: 'Solo parate, sempre più forti', luogo: 'tramonto' },
  { id: 'bersagli', nome: 'Bersagli', dice: 'Quarantacinque secondi di mira', luogo: 'mare' }
];
const modo = id => MODI.find(m => m.id === id);
const TURNI = ['Ottavi', 'Quarti', 'Semifinale', 'Finale'];

// i tre modi di tirare
const TIRI = {
  linea: { nome: 'Linea', aiuto: 'Traccia una linea dal pallone alla porta. Più sei veloce, più il tiro va in alto. Se la curvi, la palla gira.' },
  mira: { nome: 'Mira', aiuto: 'Tieni premuto e trascina il mirino: scegli lato e altezza. Lascia quando il cerchio è piccolo.' },
  forza: { nome: 'Forza', aiuto: 'Tieni premuto e trascina per mirare. Lascia quando la barra è nel verde.' }
};

// carte del duello in due: una per tiro, ognuna si usa una volta a partita
const CARTE = {
  tira: { bomba: ['Bomba', 'Sfonda un guanto: ne resta uno solo'], doppio: ['Tutto o niente', 'Gol vale doppio, parata vale 3'], nebbia: ['Nebbia', 'L\'altro non sa cosa hai detto e non usa carte'] },
  para: { terzo: ['Terzo guanto', 'Copri tre aree invece di due'], spia: ['Spia', 'Scopri due aree dove non tira'], oro: ['Guanti d\'oro', 'Se pari prendi 3 punti'] }
};
