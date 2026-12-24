// Il Solito: sale, locali sulla mappa, personale, marchio e scelte. Solo testi e numeri.
(function (G) {
'use strict';
const D = G.D;
// ---------- le sale: stesse misure di gen/scenaG.js ----------
// v, a, d: sigle dei disegni (sala, bancone, vostro tavolo). tavoli: x, z, strato di profondità, verso delle sedie. L'ultimo è il tavolo davanti.
D.SALE = {
  m: { nome: 'Bar di quartiere', testo: 'Nove tavolini', v: 'B', a: 'A', d: 'D', x: [-4.6, 4.6], z: 9.3, h: 3.15, xl: -5, xr: 5, k: 1, squadra: 3, spese: 1, cam: { p: [4.3, 2.25, 8.5], l: [-1.05, 2.25, -.35] }, soglie: [8.4, 6.1, 5.2], entra: [-1.0, 7.3],
    tavoli: [[-3.7, 1.1, 1, 'z'], [-3.7, 3, 1, 'z'], [-3.7, 4.9, 1, 'z'], [-1.9, 2.9, 2, 'z'], [-2, 4.9, 2, 'z'], [3.6, 2.1, 2, 'z'], [.6, 5.5, 4, 'x'], [2.65, 4.25, 4, 'x'], [.95, 3.35, 3, 'x']], gatto: [-.75, 6.05], musica: [-2.45, .75], attesa: [2.55, 1.35],
    anc: { lampade: [1252, 345], pareti: [860, 300], quadri: [1853, 375], pavimento: [1180, 1010], bancone: [1090, 600], tavoli: [998, 660], sedie: [1155, 740], piante: [1530, 540], macchina: [1025, 455] } },
  p: { nome: 'Bar piccolo', testo: 'Sei tavolini, tutto a portata di mano', v: 'E', a: 'A', d: 'D', x: [-3.2, 3.9], z: 6.7, h: 3.05, xl: -3.5, xr: 4.2, k: .8, squadra: 2, spese: .8, cam: { p: [3.55, 2.15, 6.55], l: [-1.15, 2.15, -.4] }, soglie: [5.35, 3.84, 3.55], entra: [-1.7, 6.2],
    tavoli: [[-2.5, 2.0, 1, 'z'], [-2.5, 4.05, 1, 'z'], [3.35, 2.0, 2, 'z'], [-.5, 3.0, 2, 'z'], [-.1, 4.95, 4, 'x'], [1.55, 3.35, 3, 'x']], gatto: [2.5, 2.5], musica: [-2.1, .8], attesa: [2.45, 1.3],
    anc: { lampade: [1212, 370], pareti: [560, 430], quadri: [722, 385], pavimento: [1080, 1080], bancone: [1040, 610], tavoli: [710, 690], sedie: [900, 860], piante: [1930, 640], macchina: [1010, 480] } },
  g: { nome: 'Bar grande', testo: 'Tredici tavolini e grandi vetrate', v: 'F', a: 'A', d: 'D', x: [-6.6, 5.8], z: 11.7, h: 3.75, xl: -7, xr: 6.2, k: 1.55, squadra: 6, spese: 1.6, cam: { p: [5.4, 2.6, 10.6], l: [-1.45, 2.6, -.35] }, soglie: [9.9, 6.9, 5.9], entra: [-1.6, 9.7],
    tavoli: [[-5.8, 1.2, 1, 'z'], [-5.8, 3.4, 1, 'z'], [-5.8, 5.6, 1, 'z'], [-5.7, 7.8, 2, 'z'], [-3.7, 2.5, 1, 'z'], [-3.6, 4.8, 2, 'z'], [-3.4, 7.2, 2, 'z'], [4.8, 2.2, 2, 'z'], [-1.4, 3.6, 2, 'z'], [.2, 7.3, 4, 'x'], [2.9, 6.1, 4, 'x'], [3.0, 3.6, 2, 'z'], [-.9, 5.55, 3, 'x']], gatto: [1.9, 4.6], musica: [-3.9, .9], attesa: [2.7, 1.5],
    anc: { lampade: [1004, 440], pareti: [760, 370], quadri: [1725, 425], pavimento: [1350, 1000], bancone: [1090, 580], tavoli: [600, 655], sedie: [850, 720], piante: [1470, 600], macchina: [1060, 478] } },
  k: { nome: 'Chiosco all’aperto', testo: 'Nove tavolini sotto la pergola', v: 'G', a: 'H', d: 'I', aperto: 1, x: [-4.6, 4.6], z: 9.3, h: 3.15, xl: -5, xr: 5, k: .95, squadra: 2, spese: .7, cam: { p: [4.3, 2.25, 8.5], l: [-1.05, 2.25, -.35] }, soglie: [8.4, 6.1, 5.2], entra: [-1.0, 7.3],
    tavoli: null, gatto: [-.75, 6.05], musica: [-2.45, .75], attesa: [2.55, 1.35],
    anc: { lampade: [1252, 380], pareti: [1400, 160], quadri: [1853, 375], pavimento: [1180, 1010], bancone: [1090, 600], tavoli: [998, 660], sedie: [1155, 740], piante: [1530, 540], macchina: [1025, 455] } },
};
D.SALE.k.tavoli = D.SALE.m.tavoli;
// ---------- i locali ----------
// sala, pano: cosa si vede fuori. ore: quando c'è gente. staz: quanto conta la stagione
D.LOCALI = {
  lungo: { nome: 'Lungomare di Montesilvano', zona: 'Montesilvano', x: 842, y: 318, sala: 'm', pano: 'mare', canone: 900, prezzo: 48000, stelle: 0, k: 1, testo: 'Il primo, quello di Tonino.', gente: 'Un po’ di tutti, dal mattino alla sera.' },
  chiosco: { nome: 'Chiosco sulla spiaggia', zona: 'Montesilvano', x: 925, y: 452, sala: 'k', pano: 'mare', canone: 650, prezzo: 27000, stelle: 2.8, k: 1.05, staz: { estate: 1.7, primavera: 1, autunno: .75, inverno: .5 }, testo: 'Pergola, sabbia e onde a venti metri.', gente: 'D’estate è pieno di bagnanti, d’inverno passano solo i cani e i loro padroni.' },
  corso: { nome: 'Corso Umberto', zona: 'Montesilvano', x: 700, y: 330, sala: 'p', pano: 'citta', canone: 720, prezzo: 31000, stelle: 2.6, k: 1.05, testo: 'Una vetrina piccola in mezzo ai negozi.', gente: 'Chi fa la spesa, chi lavora in zona, i ragazzi dopo la scuola.' },
  stazione: { nome: 'Davanti alla stazione', zona: 'Montesilvano', x: 742, y: 440, sala: 'p', pano: 'citta', canone: 780, prezzo: 33000, stelle: 2.8, k: 1.1, ore: 'mattino', testo: 'Il treno per Pescara, un caffè al volo.', gente: 'Pendolari: mattina di corsa, sera tranquilla.' },
  colle: { nome: 'Terrazza di Montesilvano Colle', zona: 'Montesilvano', x: 500, y: 408, sala: 'k', pano: 'colle', canone: 690, prezzo: 29000, stelle: 3, k: .98, ore: 'sera', testo: 'Il borgo vecchio, con il mare in fondo.', gente: 'Coppie e famiglie, soprattutto verso il tramonto.' },
  salotto: { nome: 'Piazza Salotto', zona: 'Pescara', x: 905, y: 610, sala: 'g', pano: 'citta', canone: 1950, prezzo: 98000, stelle: 3.8, k: 1.12, testo: 'Il cuore di Pescara, grandi vetrate sulla piazza.', gente: 'Tantissima, a tutte le ore.' },
  centrale: { nome: 'Pescara Centrale', zona: 'Pescara', x: 800, y: 642, sala: 'm', pano: 'citta', canone: 1350, prezzo: 66000, stelle: 3.4, k: 1.2, ore: 'mattino', testo: 'Il bar della stazione, sotto l’orologio.', gente: 'Viaggiatori con la valigia e studenti.' },
  vecchia: { nome: 'Corso Manthoné', zona: 'Pescara', x: 868, y: 742, sala: 'p', pano: 'citta', canone: 990, prezzo: 43000, stelle: 3.2, k: 1.15, ore: 'sera', testo: 'Pescara vecchia, muri di mattoni e tavolini.', gente: 'La sera non si passa più.' },
  porto: { nome: 'Porto turistico', zona: 'Pescara', x: 1062, y: 742, sala: 'k', pano: 'porto', canone: 1300, prezzo: 62000, stelle: 3.6, k: 1.2, ore: 'sera', staz: { estate: 1.4, primavera: 1.05, autunno: .9, inverno: .75 }, testo: 'Una terrazza davanti alle barche.', gente: 'Chi passeggia sul molo e chi torna dal mare.' },
  pineta: { nome: 'Vicino alla Pineta', zona: 'Pescara', x: 1000, y: 838, sala: 'm', pano: 'colle', canone: 1050, prezzo: 52000, stelle: 3.2, k: 1.05, testo: 'Alberi alti, biciclette e silenzio.', gente: 'Famiglie, chi corre al mattino, chi studia al pomeriggio.' },
  silvi: { nome: 'Silvi Marina', zona: 'La costa', x: 668, y: 100, sala: 'k', pano: 'mare', canone: 600, prezzo: 25000, stelle: 2.8, k: .98, staz: { estate: 1.6, primavera: 1, autunno: .75, inverno: .5 }, testo: 'Una pergola sul mare, verso nord.', gente: 'Turisti d’estate, gente del posto il resto dell’anno.' },
  angelo: { nome: 'Città Sant’Angelo', zona: 'La costa', x: 345, y: 196, sala: 'p', pano: 'colle', canone: 560, prezzo: 24000, stelle: 2.7, k: .95, ore: 'sera', testo: 'Un locale piccolo nel corso del borgo.', gente: 'Il fine settimana salgono tutti a mangiare qui.' },
  franca: { nome: 'Francavilla al Mare', zona: 'La costa', x: 1160, y: 930, sala: 'g', pano: 'mare', canone: 1500, prezzo: 78000, stelle: 3.6, k: .98, staz: { estate: 1.35, primavera: 1, autunno: .85, inverno: .7 }, testo: 'Grandi vetrate sulla spiaggia larga.', gente: 'Famiglie, turisti e chi scende da Chieti.' },
};
D.MAXBAR = 5; D.APERTURA = 1500;
// ---------- personale ----------
D.RUOLI = { barista: { nome: 'Barista', stip: 1150, testo: 'Sta al bancone quando tu sei seduto e ti dà una mano nella ressa.' }, cameriere: { nome: 'Cameriere', stip: 1050, testo: 'Serve ai tavoli e sparecchia: chi vuole si siede e ordina da lì, un po’ più caro.' } };
D.RUOLO_F = { barista: 'Barista', cameriere: 'Cameriera' };
D.TURNI = { tutto: ['Tutto il giorno', 1], mattina: ['Mattina', .6], sera: ['Pomeriggio e sera', .6] };
D.LIVELLI = ['', 'Alle prime armi', 'Se la cava', 'In gamba', 'Un punto fermo', 'Meglio di così non si può']; D.ESPER = [0, 0, 6, 16, 32, 60];
// carattere: presentazione, risposte al colloquio, come va la prova
D.CARATTERI = {
  solare: { scheda: 'Sorride già nella foto.', v: .1, r: { perche: 'Perché qui dentro si sta bene. Si vede da fuori.', ressa: 'Più gente c’è, più mi diverto.', orari: 'Nessun problema. La mattina presto canto, però.', errore: 'Ho servito un caffè salato. Abbiamo riso in due.' }, prova: 'I clienti ci hanno parlato tutto il giorno. Bella energia.' },
  preciso: { scheda: 'Curriculum di una pagina, senza un errore.', v: .12, r: { perche: 'Cerco un posto serio dove restare.', ressa: 'Un ordine alla volta, senza correre.', orari: 'Basta saperli prima. Arrivo sempre cinque minuti in anticipo.', errore: 'Ho sbagliato un resto di dieci centesimi. Ci penso ancora.' }, prova: 'Tazzine tutte dalla stessa parte. Non si è persa una comanda.' },
  timido: { scheda: 'Poche righe e una bella calligrafia.', v: .04, r: { perche: 'Mi piace fare le cose per bene, anche se parlo poco.', ressa: 'All’inizio mi agito. Poi mi passa.', orari: 'Vanno bene tutti.', errore: 'Ho rotto un vassoio di bicchieri il primo giorno. Da allora nessuno.' }, prova: 'La mattina era un po’ in soggezione. La sera sorrideva.' },
  veloce: { scheda: 'Tre stagioni al mare, sempre in piedi.', v: .1, r: { perche: 'Ho lavorato sempre d’estate. Voglio un posto per tutto l’anno.', ressa: 'La ressa è il mio momento.', orari: 'Più ore ci sono, meglio è.', errore: 'Vado di fretta. Una volta ho portato lo spritz a un bambino. L’ho ripreso in tempo.' }, prova: 'Una scheggia. Ogni tanto bisogna dire: piano.' },
  chiacchierone: { scheda: 'La lettera di presentazione è lunga tre pagine.', v: .05, r: { perche: 'Allora, tutto è cominciato quando mia zia...', ressa: 'Parlo e servo insieme, giuro.', orari: 'Dipende, posso raccontarle la mia settimana?', errore: 'Mi sono messo a parlare e si è freddato un cappuccino.' }, prova: 'Conosce già la vita di mezza Montesilvano. I clienti si fermano di più.' },
};
D.NOMI_S = { f: ['Beatrice', 'Alice', 'Giada', 'Rosa', 'Ludovica', 'Camilla', 'Emma', 'Viola', 'Irene', 'Nadia', 'Amina', 'Carla'], m: ['Tommaso', 'Lorenzo', 'Diego', 'Riccardo', 'Mattia', 'Emanuele', 'Samuele', 'Ivan', 'Leonardo', 'Omar', 'Filippo', 'Bruno'] };
D.DOMANDE_C = { perche: 'Perché proprio qui?', ressa: 'E quando c’è ressa?', orari: 'Come vanno gli orari?', errore: 'Un errore che hai fatto?' };
D.SCONTENTO = ['Ultimamente mi sento un po’ in disparte. Ne possiamo parlare?', 'Sono un po’ a terra in questi giorni. Volevo dirvelo prima io.', 'Mi hanno offerto un posto a Pescara. Io resterei, però volevo dirvelo.'];
// ---------- marchio ----------
D.LOGHI = [
  ['Tazzina', '<path d="M14 26h30v9a14 14 0 0 1-14 14h-2a14 14 0 0 1-14-14zM44 30h4a5 5 0 0 1 0 11h-5M24 20q-3-4 0-8M34 20q-3-4 0-8"/>'], ['Gatto', '<path d="M16 48V18l9 7h14l9-7v30q-16 8-32 0zM26 36v2M38 36v2M30 42l2 2 2-2"/>'], ['Onda', '<path d="M8 38q8-12 16 0t16 0 16 0M8 28q8-12 16 0t16 0 16 0"/>'], ['Sole', '<circle cx="32" cy="32" r="10"/><path d="M32 12v5M32 47v5M12 32h5M47 32h5M18 18l3.500 3.500M42.500 42.500L46 46M46 18l-3.500 3.500M21.500 42.500L18 46"/>'],
  ['Gabbiano', '<path d="M8 28q12-10 24 6 12-16 24-6"/><path d="M20 42q12 6 24 0"/>'], ['Barca', '<path d="M12 42h40l-6 9H18zM32 12v30M32 14l14 22H32M29 20L17 36h12"/>'], ['Cornetto', '<path d="M10 40q4-22 22-22t22 22q-6 4-12-2-4-6-10-6t-10 6q-6 6-12 2zM24 20l-2 14M40 20l2 14"/>'], ['Chicco', '<ellipse cx="32" cy="32" rx="14" ry="20" transform="rotate(30 32 32)"/><path d="M40 16q-14 14-6 18t-10 14"/>'],
  ['Ancora', '<circle cx="32" cy="16" r="5"/><path d="M32 21v30M22 28h20M14 38q2 13 18 13t18-13"/>'], ['Cuore', '<path d="M32 50Q10 34 14 22q6-10 18 2 12-12 18-2 4 12-18 28z"/>'], ['Stella', '<path d="M32 10l6 15 16 1-12 11 4 16-14-9-14 9 4-16-12-11 16-1z"/>'], ['Luna', '<path d="M40 10a22 22 0 1 0 12 32A18 18 0 0 1 40 10z"/>'],
  ['Foglia', '<path d="M14 50Q8 18 50 12q2 40-36 38zM14 50l22-24"/>'], ['Limone', '<path d="M12 40q-2-22 20-26 8-2 12-6l6 6q-4 4-4 12-2 22-26 20-6 0-8-6z"/><path d="M26 26q6-5 12-4"/>'], ['Ombrellone', '<path d="M8 32Q12 12 32 12t24 20zM32 12v40M20 32q2-14 12-20 10 6 12 20"/>'], ['Conchiglia', '<path d="M32 50L12 30Q14 14 32 14t20 16zM32 50V14M32 50L22 17M32 50l10-33"/>'],
  ['Trabocco', '<path d="M10 40h32M16 40v14M26 40v14M36 40v14M20 40V26h16v14M18 26l10-8 10 8M36 30l20-14M36 32l18 2"/>'], ['Montagna', '<path d="M6 48l16-26 8 12 8-18 20 32zM18 29l4 4 4-5"/>'], ['Chiave', '<circle cx="20" cy="24" r="10"/><path d="M27 31l22 22M42 46l6-6M36 40l4-4"/>'], ['Casa', '<path d="M12 30L32 12l20 18M16 27v24h32V27M27 51V38h10v13"/>'],
];
D.DIVISE = [['Verde bottiglia', '#3f5c4c', '#2f473a', 0], ['Blu notte', '#36465f', '#26334a', 180], ['Terracotta', '#a85f47', '#874632', 180], ['Sabbia', '#c6a97f', '#a58862', 180], ['Antracite', '#45413f', '#302c2b', 180], ['Azzurro mare', '#6e97a4', '#527884', 180]]; D.TAZZE = 220;
D.PUBB = { volantini: ['Volantini', 'Per una settimana passa un po’ più di gente.', 70, 1.08, 7], radio: ['Radio locale', 'Uno spot allegro, due settimane.', 220, 1.12, 14], giornale: ['Un articolo sul giornale', 'Una bella foto del bar. Se ne parla per un mese.', 480, 1.15, 30] };
D.PROMO.tessera = { nome: 'Tessera del caffè', testo: 'Il decimo caffè è gratis. I clienti tornano più volentieri.' };
// ---------- scelte tranquille ----------
D.SCELTE = [
  { id: 'calcetto', t: 'La squadra di calcetto vuole festeggiare qui stasera. Venti panini e tanto rumore.', s: [['Venite, vi aspettiamo.', 'Hanno cantato fino a chiusura e hanno lasciato il tavolo pulito.', { soldi: 95, rep: -.01 }], ['Stasera no, la prossima volta.', 'Hanno capito. Il più piccolo ha chiesto di salutare Claude.', { rep: .01 }]] },
  { id: 'pittore', t: 'Un signore con la barba dipinge il mare ogni mattina. Chiede se può lasciare un quadro da voi.', s: [['Certo, qui sta bene.', 'Lo guardano tutti. Uno ha chiesto il prezzo.', { rep: .04 }], ['Meglio di no, grazie.', '«Allora ve ne regalo uno piccolo.» L’ha lasciato lo stesso.', { rep: .01 }]] },
  { id: 'nonni', t: 'Quattro signori cercano un posto dove giocare a carte il pomeriggio. Consumano poco, dicono subito.', s: [['Il tavolo in fondo è vostro.', 'Un caffè a testa, tre ore di partita. Il bar sembra più vivo.', { rep: .03 }], ['Solo se fate vedere le carte a Claude.', 'Ridono. Restano due ore e prendono anche il dolce.', { soldi: 14, rep: .02 }]] },
  { id: 'ragazzo', t: 'Una ragazza ha dimenticato il portafoglio. Il cappuccino l’ha già bevuto.', s: [['Fa niente, offre la casa.', 'È tornata dopo due ore con i soldi e una pianta grassa.', { rep: .03 }], ['Me lo porti domani.', 'Il giorno dopo era qui alle sette, con le monete contate.', { rep: .02 }]] },
  { id: 'scuola', t: 'La maestra della scuola qui vicino chiede se può portare la classe a vedere come si fa il caffè.', s: [['Che bella idea, portali.', 'Ventidue bambini, ventidue bicchieri di latte. Hanno disegnato Claude.', { rep: .05 }], ['Magari un’altra volta.', 'Ha detto che ripassa in primavera.', {}]] },
  { id: 'temporale', t: 'Il vento ha portato via una sedia fuori. L’ha riportata un signore dal lido accanto.', s: [['Offrigli un caffè.', 'È rimasto un’ora. Adesso è un cliente.', { rep: .02, soldi: -1 }], ['Ringrazialo e basta.', 'Ha salutato con la mano, contento lo stesso.', {}]] },
  { id: 'musicista', t: 'Una ragazza con la chitarra chiede se può suonare mezz’ora, senza essere pagata.', s: [['Suona, ci fa piacere.', 'Tre canzoni piano piano. Nessuno si è alzato.', { rep: .04 }], ['Oggi preferiamo il silenzio.', '«Anche il silenzio è bello», ha detto. E ha preso un caffè.', { soldi: 1 }]] },
  { id: 'frigo', t: 'Il frigo delle bibite fa un rumore strano.', s: [['Chiama il tecnico, 60 €.', 'Era solo una vite. Adesso non si sente più.', { soldi: -60 }], ['Un colpetto di lato.', 'Tonino aveva ragione: basta un colpetto.', {}]] },
];
// ---------- il vostro tavolo ----------
D.PASTI = { colazione: [6.5, 11.5], pranzo: [12.5, 15.5], cena: [18, 21.5] };
D.FA = { libro: ['Senti questa frase, è bellissima.', 'Ancora una pagina e poi parliamo.', 'Il protagonista ti somiglia un po’.'], telefono: ['Guarda che foto!', 'Mia madre chiede come stiamo.', 'Un video di un gatto. Claude, non guardare.'], scrive: ['Mi interroghi dopo?', 'Questo capitolo non finisce mai.', 'Se ripeto ad alta voce mi ascolti?'] };
// una domanda ogni tanto: risposta e reazione
D.DOMANDE = [
  ['Se domani il bar fosse chiuso, dove mi porti?', ['Al mare, anche se fa freddo.', 'Però mi presti il cappotto.'], ['A dormire fino alle dieci.', 'Undici. Non accetto meno.']],
  ['Dolce o salato, adesso?', ['Dolce, sempre.', 'Lo sapevo. Ti conosco.'], ['Salato.', 'Allora il dolce lo mangio io.']],
  ['Ti piace di più il bar quando è pieno o quando è vuoto?', ['Pieno, con le voci.', 'Anche a me. Sembra una festa piccola.'], ['Vuoto, con te.', 'Dai, che mi fai arrossire.']],
  ['La prossima cosa che cambiamo?', ['Le lampade.', 'Una luce più calda. Sì.'], ['Niente, va bene così.', 'Per oggi. Domani ne riparliamo.']],
  ['Che musica metteresti adesso?', ['Qualcosa di lento.', 'Così ci addormentiamo come Claude.'], ['Una da ballare.', 'Qui? Davanti a tutti? Ci sto.']],
  ['Montagna o mare, quest’estate?', ['Mare.', 'Ce l’abbiamo davanti. Costa pure poco.'], ['Montagna.', 'Campo Imperatore, con le felpe. Mi piace.']],
  ['Secondo te Claude a cosa pensa?', ['Al tonno.', 'Tutto il giorno. Che vita.'], ['A noi due.', 'E poi al tonno.']],
  ['Se dovessi dare il mio nome a un dolce, che dolce è?', ['Una torta alta così.', 'Con le fragole però.'], ['Un bombolone alla crema.', 'Non so se è un complimento.']],
  ['Hai mangiato qualcosa di vero oggi?', ['Sì, promesso.', 'Va bene, ti credo.'], ['Un caffè conta?', 'No che non conta!']],
  ['Ti ricordi il nostro primo appuntamento?', ['Come se fosse ieri.', 'Avevi le mani fredde.'], ['Raccontamelo tu.', 'Prima però prendo un altro sorso.']],
  ['Se avessimo una barca, come la chiamiamo?', ['Il Solito.', 'Ovvio. E Claude fa il capitano.'], ['Come te.', 'Allora deve essere bella davvero.']],
  ['Mi aiuti a scegliere: capelli lunghi o corti?', ['Così sei perfetta.', 'Risposta giusta.', 'Così sei perfetto.'], ['Prova a cambiare.', 'Ci penso. Forse in primavera.']],
  ['Facciamo una foto con Claude?', ['Sì, adesso.', 'Ha chiuso gli occhi. Come sempre.'], ['Dopo, dorme.', 'Hai ragione, non si disturba.']],
  ['Cosa cuciniamo stasera?', ['Pasta al forno.', 'Ne facciamo per tre giorni.'], ['Arrosticini.', 'Chiamo io il macellaio.']],
  ['Stai bene?', ['Sì, qui sì.', 'Anch’io.'], ['Un po’ di stanchezza.', 'Allora appoggiati. Ci penso io.']],
  ['Quale cliente ti sta più simpatico?', ['Ennio, senza dubbio.', 'Quando racconta di sua moglie mi commuovo.'], ['Quelli del tavolo in fondo.', 'Ridono sempre. Chissà di cosa.']],
  ['Vuoi sentire una cosa che ho imparato oggi?', ['Dimmi.', 'I gatti dormono sedici ore al giorno. Claude ne fa venti.'], ['Solo se è breve.', 'Allora niente, è lunga. Te la dico a casa.']],
  ['Se vincessimo un viaggio?', ['Giappone.', 'Con tutti quei gatti nei bar!'], ['Un giro in Italia.', 'Piano, un paese alla volta.']],
];
D.SOGNI.tesoro = { nome: 'Un secondo bar', testo: 'Trovare un altro locale sulla mappa e aprirlo.', prog: S => { const n = 1 + Object.keys(S.bar || {}).length; return [Math.max(0, n - 1), 1, n > 1 ? 'Aperto' : 'Guarda gli annunci sulla mappa']; } };
D.SOGNI.catena = { nome: 'Cinque bar sulla costa', testo: 'Da Silvi a Francavilla, con il vostro nome sopra.', prog: S => { const n = 1 + Object.keys(S.bar || {}).length; return [n, 5, n + (n === 1 ? ' bar su 5' : ' bar su 5')]; } };
D.TRAGUARDI.push(['squadra', 'Non siamo più soli', 'Assumi la prima persona.', S => S.staff.length > 0 || Object.values(S.bar).some(b => b.staff.length)], ['due', 'Il secondo bar', 'Apri un altro locale.', S => Object.keys(S.bar).length >= 1], ['nostro', 'Le chiavi sono nostre', 'Compra le mura di un locale.', S => S.contratto.tipo === 'proprio' || Object.values(S.bar).some(b => b.contratto.tipo === 'proprio')], ['cinque', 'La costa è nostra', 'Arriva a cinque bar.', S => Object.keys(S.bar).length >= 4]);
// i dolci delle feste cambiano nome e l'atmosfera cambia colore
D.DOLCI = { 'Carnevale': ['Cicerchiata', 'una fetta di cicerchiata'], 'Pasqua': ['Fetta di fiadone', 'una fetta di fiadone'], 'Pasquetta': ['Fetta di fiadone', 'una fetta di fiadone'], 'San Valentino': ['Torta al cuore', 'una fetta di torta al cuore'], 'Il compleanno di Emma': ['Torta di Emma', 'una fetta di torta'], 'Il compleanno di Leo': ['Torta di Leo', 'una fetta di torta'] };
D.ADDOBBI = { natale: ['#d9534a', '#f1c35b', '#5f8f6a', '#f7efe0'], carnevale: ['#e0803f', '#6a9fb5', '#e6c14e', '#a2688f'], tricolore: ['#4f8a5b', '#f7f1e4', '#c4473d'], mare: ['#f7f1e4', '#5f9fb5', '#e9c794'], amore: ['#d9616a', '#f3c4bd', '#f7efe6'], festa: ['#e8954a', '#f7efe0', '#7d9aa8', '#d9776a'], pasqua: ['#e9cf7a', '#b9cf9c', '#f3d1cf', '#bcd3dc'] };
})(window.IS = window.IS || {});
