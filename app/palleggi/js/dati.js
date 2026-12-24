// Campioni, parti del corpo, trucchi, album. Tutto il resto del gioco legge da qui.
const FONT = '"Passion One", Impact, sans-serif';
const DIVISE = { por: { maglia: ['#e0202c', '#0d7a44', ''], num: '#ffd84a', pant: '#0d7a44', calze: '#e0202c' }, arg: { maglia: ['#ffffff', '#6fbdf0', 'righe'], num: '#1d1a5a', pant: '#1d1a5a', calze: '#ffffff' }, ita: { maglia: ['#1f62d6', '#ffffff', ''], num: '#ffffff', pant: '#ffffff', calze: '#1f62d6' }, bra: { maglia: ['#ffd61f', '#12924b', ''], num: '#12924b', pant: '#1f62d6', calze: '#ffffff' }, fra: { maglia: ['#27409e', '#ef3b3b', ''], num: '#ffffff', pant: '#ffffff', calze: '#ef3b3b' }, sve: { maglia: ['#ffd61f', '#1f5fae', ''], num: '#1f5fae', pant: '#1f5fae', calze: '#ffd61f' }, ola: { maglia: ['#ff7a1a', '#ffffff', ''], num: '#ffffff', pant: '#ffffff', calze: '#ff7a1a' }, spa: { maglia: ['#d81f33', '#ffcf1f', ''], num: '#ffcf1f', pant: '#1d2a63', calze: '#1d2a63' } };
const FONDI = { por: ['#ffcf1f', '#ff9d1f'], arg: ['#ffcf1f', '#ffe88a'], ita: ['#ff6a4d', '#ffcf1f'], bra: ['#25b36b', '#8fe0a0'], fra: ['#ffcf1f', '#ff9db0'], sve: ['#4cc4ef', '#b5ecff'], ola: ['#4cc4ef', '#b5ecff'], spa: ['#ffb13d', '#ffe07a'], io: ['#a98bff', '#d8caff'] };
const c_ = (id, nome, corto, naz, n, x) => ({ id, nome, corto, naz, n, ...DIVISE[naz], scarpe: ['#17171b', '#ffffff', '#ffffff'], tipo: 'calcio', sorriso: 1, alt: .95, ...x });
const CAMPIONI = [
  c_('cr7', 'Cristiano Ronaldo', 'Ronaldo', 'por', 7, { forte: 'testa', pelle: '#e3ad82', cap: '#2a1c15', taglio: 'ciuffo', alt: .97, scarpe: ['#ffffff', '#ffd84a', '#e0202c'] }),
  c_('messi', 'Lionel Messi', 'Messi', 'arg', 10, { forte: 'piede', pelle: '#efc3a0', cap: '#74482a', taglio: 'corto', barba: 1, alt: .9, scarpe: ['#6fbdf0', '#ffffff', '#ffffff'] }),
  c_('baggio', 'Roberto Baggio', 'Baggio', 'ita', 10, { forte: 'piede', pelle: '#e8b58e', cap: '#4a3020', taglio: 'codino', barba: 1, alt: .92 }),
  c_('maradona', 'Diego Maradona', 'Maradona', 'arg', 10, { forte: 'ginocchio', pelle: '#d29c72', cap: '#1c1412', taglio: 'riccioli', alt: .88 }),
  c_('dinho', 'Ronaldinho', 'Ronaldinho', 'bra', 10, { forte: 'petto', pelle: '#9a6242', cap: '#1a1210', taglio: 'lungo', fascia: '#ffffff', alt: .94, scarpe: ['#ffffff', '#ffd61f', '#ffd61f'] }),
  c_('totti', 'Francesco Totti', 'Totti', 'ita', 10, { forte: 'piede', pelle: '#ecbb97', cap: '#9a6f3f', taglio: 'ciuffo', alt: .94 }),
  c_('pele', 'Pelé', 'Pelé', 'bra', 10, { forte: 'testa', pelle: '#6d4430', cap: '#171110', taglio: 'corto', alt: .92 }),
  c_('zidane', 'Zinédine Zidane', 'Zidane', 'fra', 10, { forte: 'petto', pelle: '#e2b28c', cap: '#4a3a30', taglio: 'chierica', alt: .97, scarpe: ['#ffd84a', '#ffffff', '#17171b'] }),
  c_('delpiero', 'Alessandro Del Piero', 'Del Piero', 'ita', 7, { forte: 'piede', pelle: '#ecbd98', cap: '#33231a', taglio: 'ricci', alt: .92 }),
  c_('ibra', 'Zlatan Ibrahimović', 'Ibra', 'sve', 10, { forte: 'testa', pelle: '#e0ae88', cap: '#241812', taglio: 'coda', barba: 1, alt: 1.0 }),
  c_('mbappe', 'Kylian Mbappé', 'Mbappé', 'fra', 10, { forte: 'ginocchio', pelle: '#8a5a3c', cap: '#1d1512', taglio: 'rasato', alt: .94, scarpe: ['#ff5fa8', '#ffffff', '#ffffff'] }),
  c_('yamal', 'Lamine Yamal', 'Yamal', 'spa', 19, { forte: 'ginocchio', pelle: '#a87350', cap: '#d9b36a', sopr: '#231813', taglio: 'ricci', alt: .94, scarpe: ['#5affc1', '#ffffff', '#17171b'] })
];
const GUARDAROBA = { pelle: ['#f5d2b8', '#e8b58e', '#cf9366', '#a97450', '#7d5138', '#5e3a28'], cap: ['#171110', '#3a271c', '#74482a', '#b05a2c', '#e0b565', '#9a9a9a', '#ff5fa8'], taglio: [['corto', 'Corti'], ['ciuffo', 'Ciuffo'], ['ricci', 'Ricci'], ['riccioli', 'Riccioli'], ['afro', 'Afro'], ['coda', 'Coda'], ['lungo', 'Lunghi'], ['treccine', 'Treccine'], ['rasato', 'Rasati'], ['calvo', 'Senza']], maglia: [['#6b3fd6', '#ffcf1f', 'fascia'], ['#5bb8f0', '#ffffff', 'righe'], ['#e0202c', '#1d1a5a', 'righe'], ['#17171b', '#ffffff', 'righe'], ['#12924b', '#ffffff', 'fascia'], ['#ff5fa8', '#1d1a5a', ''], ['#ffffff', '#e0202c', 'fascia']] };

// h = altezza della palla quando la tocca (m, per un omino alto 1)
const PARTI = { piede: { nome: 'Piede', h: .56, p: 10 }, ginocchio: { nome: 'Ginocchio', h: 1.03, p: 15 }, petto: { nome: 'Petto', h: 1.47, p: 20 }, testa: { nome: 'Testa', h: 2.03, p: 20 } }, ORDINE = ['piede', 'ginocchio', 'petto', 'testa'];
// cod = strisciate da fare con la palla in aria, poi si tocca con "parte". dur in secondi di gioco
const TRUCCHI = [
  { id: 'giro', nome: 'Giro del mondo', cod: 'd', parte: 'piede', p: 60, dur: .62, dice: 'Il piede fa un giro intorno al pallone' },
  { id: 'doppia', nome: 'Tamburello', cod: 'g', parte: 'ginocchio', p: 60, dur: .95, dice: 'Tre colpetti veloci, un ginocchio e l\'altro' },
  { id: 'picchio', nome: 'Picchio', cod: 's', parte: 'testa', p: 80, dur: 1, dice: 'Quattro testatine corte corte' },
  { id: 'incrocio', nome: 'Incrocio', cod: 'a', parte: 'piede', p: 90, dur: .7, dice: 'La gamba scavalca il pallone in salto' },
  { id: 'tacco', nome: 'Colpo di tacco', cod: 'ga', parte: 'piede', p: 130, dur: 1, dice: 'Passa dietro e ti scavalca la testa' },
  { id: 'piroetta', nome: 'Piroetta', cod: 'dd', parte: 'petto', p: 130, dur: .95, dice: 'Giri su te stesso mentre il pallone è in alto' },
  { id: 'fermo', nome: 'Foca', cod: 'ss', parte: 'testa', p: 150, dur: 1.5, dice: 'Il pallone resta in equilibrio sulla fronte' },
  { id: 'doppio', nome: 'Doppio giro', cod: 'dad', parte: 'piede', p: 200, dur: .95, dice: 'Due giri del mondo in un colpo solo' },
  { id: 'spalle', nome: 'Arcobaleno', cod: 'as', parte: 'petto', p: 200, dur: 1.4, dice: 'Rotola da una mano all\'altra lungo le spalle' },
  { id: 'rovesciata', nome: 'Rovesciata', cod: 'sgs', parte: 'testa', p: 300, dur: 1.25, dice: 'In volo, di spalle, e lo tieni ancora su' }
];
const trucco = id => TRUCCHI.find(t => t.id === id), FRECCE = { s: ['su', 0, 1], g: ['giù', 0, -1], a: ['sinistra', -1, 0], d: ['destra', 1, 0] };
const POSTI = [{ id: 'cortile', nome: 'Il cortile', dice: 'Dove si impara' }, { id: 'stadio', nome: 'Lo stadio', dice: 'Tutti guardano te' }, { id: 'luna', nome: 'La Luna', dice: 'Il pallone pesa un sesto' }];

/* Album: ogni figurina è una prova. ob = obiettivo:
   tocchi n | parti {x:n} | trucchi {id:n} | seq [parti] ripetuta giri volte | punti n | puliti n di fila | alterna n senza ripetere la stessa parte
   v = velocità, premio: campione | trucco nuovo | posto | nulla */
const ALBUM = [
  { nome: 'Primi tocchi', ob: { tocchi: 5 }, v: .8, dice: 'Tocca lo schermo quando il pallone arriva al piede.', pr: { fig: 'cr7' } },
  { nome: 'Dieci', ob: { tocchi: 10 }, v: .85, dice: 'Con qualunque parte del corpo.', pr: { fig: 'messi' } },
  { nome: 'Di testa', ob: { parti: { testa: 3 } }, v: .85, dice: 'Tocca prima: il pallone deve essere ancora in alto.', pr: { fig: 'baggio' } },
  { nome: 'Giro del mondo', ob: { trucchi: { giro: 1 } }, v: .85, impara: 'giro', pr: { trucco: 'giro' } },
  { nome: 'La scaletta', ob: { seq: ['piede', 'ginocchio', 'testa'], giri: 2 }, v: .85, dice: 'Piede, ginocchio, testa. Due volte, in ordine.', pr: { campione: 'maradona' } },
  { nome: 'Tamburello', ob: { trucchi: { doppia: 2 } }, v: .9, impara: 'doppia', pr: { trucco: 'doppia' } },
  { nome: 'Pulito', ob: { puliti: 6 }, v: .9, dice: 'Sei tocchi perfetti di fila, nel centro del cerchio.', pr: { posto: 'stadio' } },
  { nome: 'Picchio', ob: { trucchi: { picchio: 1 }, tocchi: 12 }, v: .95, impara: 'picchio', pr: { trucco: 'picchio' } },
  { nome: 'Mai uguale', ob: { alterna: 12 }, v: .95, dice: 'Dodici tocchi senza usare due volte di fila la stessa parte.', pr: { campione: 'dinho' } },
  { nome: 'Incrocio', ob: { trucchi: { incrocio: 2 } }, v: 1, impara: 'incrocio', pr: { trucco: 'incrocio' } },
  { nome: 'Il riscaldamento', ob: { punti: 800 }, v: 1, dice: 'Cambia parte e infila i trucchi: valgono di più.', pr: { campione: 'totti' } },
  { nome: 'Colpo di tacco', ob: { trucchi: { tacco: 1 } }, v: 1, impara: 'tacco', pr: { trucco: 'tacco' } },
  { nome: 'Da capo a piedi', ob: { seq: ['testa', 'petto', 'ginocchio', 'piede'], giri: 3 }, v: 1.05, dice: 'Testa, petto, ginocchio, piede. Tre volte.', pr: { campione: 'pele' } },
  { nome: 'Piroetta', ob: { trucchi: { piroetta: 2 } }, v: 1.05, impara: 'piroetta', pr: { trucco: 'piroetta' } },
  { nome: 'Il ruota tutto', ob: { trucchi: { giro: 2, incrocio: 2, piroetta: 1 } }, v: 1.1, dice: 'Cinque trucchi, un solo pallone.', pr: { posto: 'luna' } },
  { nome: 'La foca', ob: { trucchi: { fermo: 1 }, parti: { testa: 6 } }, v: 1.1, impara: 'fermo', pr: { trucco: 'fermo' } },
  { nome: 'Quaranta', ob: { tocchi: 40 }, v: 1.1, dice: 'Senza fretta, ma il ritmo sale.', sale: .008, pr: { campione: 'zidane' } },
  { nome: 'Doppio giro', ob: { trucchi: { doppio: 2 } }, v: 1.15, impara: 'doppio', pr: { trucco: 'doppio' } },
  { nome: 'Testa e tacco', ob: { trucchi: { tacco: 2, picchio: 2 }, parti: { ginocchio: 4 } }, v: 1.15, dice: 'Un po\' di tutto, senza farlo cadere.', pr: { campione: 'delpiero' } },
  { nome: 'Arcobaleno', ob: { trucchi: { spalle: 2 } }, v: 1.2, impara: 'spalle', pr: { trucco: 'spalle' } },
  { nome: 'Quattromila', ob: { punti: 4000 }, v: 1.2, dice: 'Il moltiplicatore cresce se non ti ripeti.', sale: .004, pr: { campione: 'ibra' } },
  { nome: 'Rovesciata', ob: { trucchi: { rovesciata: 2 } }, v: 1.2, impara: 'rovesciata', pr: { trucco: 'rovesciata' } },
  { nome: 'Orologio svizzero', ob: { puliti: 8 }, v: 1.12, dice: 'Otto tocchi perfetti di fila.', pr: { campione: 'mbappe' } },
  { nome: 'Il repertorio', ob: { trucchi: { giro: 1, doppia: 1, picchio: 1, incrocio: 1, tacco: 1, piroetta: 1, fermo: 1, doppio: 1, spalle: 1, rovesciata: 1 } }, v: 1.2, dice: 'Tutti e dieci i trucchi con un pallone solo.', pr: { campione: 'yamal' } }
];
const MODI = [{ id: 'album', nome: 'Album' }, { id: 'infinito', nome: 'Senza fine', dice: 'Un pallone solo, il ritmo sale' }, { id: 'minuto', nome: 'Un minuto', dice: 'Più punti che puoi in 60 secondi', due: 1 }, { id: 'specchio', nome: 'Fai come lui', dice: 'Guarda i tocchi e ripetili a memoria' }, { id: 'catena', nome: 'Aggiungi un tocco', dice: 'In due: ripeti tutto e aggiungine uno' }];
