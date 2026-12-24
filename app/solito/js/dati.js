// Il Solito: tutti i testi e i numeri del gioco.
(function (G) {
'use strict';
const D = G.D = {};
D.MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
D.SETT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
// ---------- prodotti ----------
// tipo: subito (si porge) o prep (si prepara); usa: scorte consumate; img: ritaglio usato come icona
D.PROD = {
  caffe:      { nome: 'Caffè', un: 'un caffè', due: 'due caffè', p: 1.2, tipo: 'prep', usa: { caffe: 1 }, img: 'P-caffe-0', peso: 10, ore: [6, 18] },
  cappuccino: { nome: 'Cappuccino', un: 'un cappuccino', p: 1.6, tipo: 'prep', usa: { caffe: 1, latte: 1 }, img: 'P-cappuccino-0', peso: 7, ore: [6, 12] },
  cornetto:   { nome: 'Cornetto', un: 'un cornetto', p: 1.4, tipo: 'subito', usa: { cornetto: 1 }, img: 'P-cornetto-0', cap: 6, peso: 8, ore: [6, 12] },
  bombolone:  { nome: 'Bombolone', un: 'un bombolone', p: 1.8, tipo: 'subito', usa: { bombolone: 1 }, img: 'P-bombolone-0', cap: 6, peso: 4, ore: [7, 18] },
  torta:      { nome: 'Fetta di torta', un: 'una fetta di torta', p: 3.5, tipo: 'subito', usa: { torta: 1 }, img: 'P-fetta-0', cap: 8, peso: 3, ore: [9, 19] },
  tramezzino: { nome: 'Tramezzino', un: 'un tramezzino', p: 3, tipo: 'subito', usa: { tramezzino: 1 }, img: 'P-tramezzino-0', cap: 4, peso: 6, ore: [11, 20] },
  acqua:      { nome: 'Acqua naturale', un: 'un’acqua naturale', p: 1, tipo: 'subito', usa: { acqua: 1 }, img: 'P-acqua-0', cap: 2, peso: 3, ore: [6, 24] },
  frizz:      { nome: 'Acqua frizzante', un: 'un’acqua frizzante', p: 1, tipo: 'subito', usa: { frizz: 1 }, img: 'P-frizz-0', cap: 2, peso: 2, ore: [6, 24] },
  coca:       { nome: 'Coca-Cola', un: 'una Coca-Cola', p: 2.5, tipo: 'subito', usa: { coca: 1 }, img: 'P-coca-0', cap: 2, peso: 4, ore: [11, 24] },
  pepsi:      { nome: 'Pepsi', un: 'una Pepsi', p: 2.5, tipo: 'subito', usa: { pepsi: 1 }, img: 'P-pepsi-0', cap: 1, peso: 2, ore: [11, 24] },
  chinotto:   { nome: 'Chinotto', un: 'un chinotto', p: 2.5, tipo: 'subito', usa: { chinotto: 1 }, img: 'P-chinotto-0', cap: 1, peso: 2, ore: [11, 24] },
  limone:     { nome: 'Limonata', un: 'una limonata', p: 2.5, tipo: 'subito', usa: { limone: 1 }, img: 'P-limone-0', cap: 1, peso: 2, ore: [11, 24] },
  spremuta:   { nome: 'Spremuta', un: 'una spremuta', p: 3.5, tipo: 'prep', usa: { arance: 1 }, img: 'P-spremuta-0', peso: 5, ore: [7, 18], serve: 'spremi' },
  spritz:     { nome: 'Spritz', un: 'uno spritz', p: 6, tipo: 'prep', usa: { aperitivo: 1 }, img: 'P-spritz-0', peso: 11, ore: [17, 24], serve: 'aper' },
  analcolico: { nome: 'Analcolico rosso', un: 'un analcolico rosso', p: 5, tipo: 'prep', usa: { aperitivo: 1 }, img: 'P-analcolico-0', peso: 5, ore: [17, 24], serve: 'aper' },
};
D.NUM = ['', '', 'due', 'tre', 'quattro'];
D.PIU = Object.fromEntries(Object.entries({ caffe: 'caffè', cappuccino: 'cappuccini', cornetto: 'cornetti', bombolone: 'bomboloni', torta: 'fette di torta', tramezzino: 'tramezzini', acqua: 'acque naturali', frizz: 'acque frizzanti', coca: 'Coca-Cola', pepsi: 'Pepsi', chinotto: 'chinotti', limone: 'limonate', spremuta: 'spremute', spritz: 'spritz', analcolico: 'analcolici rossi' }).map(([k, t]) => [k, n => D.NUM[n] + ' ' + t]));
// scorte: costo unitario base, quantità di riferimento al giorno, reparto del fornitore, fresco = a fine giornata si butta
D.SCORTE = {
  caffe: { nome: 'Caffè (dosi)', c: .22, q: 90, r: 'caffe' }, latte: { nome: 'Latte (tazze)', c: .18, q: 45, r: 'caffe' },
  cornetto: { nome: 'Cornetti', c: .5, q: 30, r: 'forno', fresco: 1 }, bombolone: { nome: 'Bomboloni', c: .65, q: 16, r: 'forno', fresco: 1 }, torta: { nome: 'Torta (fette)', c: 1.1, q: 10, r: 'forno', fresco: 1 }, tramezzino: { nome: 'Tramezzini', c: 1.05, q: 18, r: 'forno', fresco: 1 },
  acqua: { nome: 'Acqua naturale', c: .25, q: 14, r: 'bibite' }, frizz: { nome: 'Acqua frizzante', c: .25, q: 12, r: 'bibite' }, coca: { nome: 'Coca-Cola', c: .85, q: 14, r: 'bibite' }, pepsi: { nome: 'Pepsi', c: .8, q: 8, r: 'bibite' }, chinotto: { nome: 'Chinotto', c: .85, q: 8, r: 'bibite' }, limone: { nome: 'Limonata', c: .8, q: 8, r: 'bibite' },
  arance: { nome: 'Arance (spremute)', c: 1, q: 14, r: 'bibite', serve: 'spremi' }, aperitivo: { nome: 'Per l’aperitivo', c: 1.6, q: 24, r: 'bibite', serve: 'aper' },
};
D.REPARTI = { caffe: 'Caffè e latte', forno: 'Dolci e tramezzini', bibite: 'Bibite e aperitivo' };
D.FORN = [
  { id: 0, nome: 'Ingrosso della Statale', testo: 'Costa poco, qualità semplice.', k: .8, q: -.35, stelle: 0 },
  { id: 1, nome: 'Fornitori di zona', testo: 'Prezzo giusto, roba buona.', k: 1, q: 0, stelle: 0 },
  { id: 2, nome: 'Artigiani d’Abruzzo', testo: 'I migliori della provincia. Si sente.', k: 1.35, q: .4, stelle: 3 },
];
D.FASCE = { popolare: { nome: 'Popolare', k: .85, testo: 'Più gente, meno guadagno a cliente.' }, medio: { nome: 'Medio', k: 1, testo: 'I prezzi normali del lungomare.' }, elegante: { nome: 'Elegante', k: 1.25, testo: 'Serve un bel locale per giustificarlo.' } };
// ---------- arredo ----------
// ogni posto: modelli [nome, prezzo, valore 0-5, stile]
D.ARREDO = {
  pavimento: { nome: 'Pavimento', v: 'sala', m: [['Graniglia consumata', 0, 0, ''], ['Rovere caldo', 1250, 4, 'caldo'], ['Rovere chiaro', 1350, 4, 'moderno'], ['Gres grigio', 980, 4, 'moderno'], ['Spina di pesce', 1900, 5, 'classico'], ['Cementine', 1650, 5, 'mare']] },
  pareti: { nome: 'Pareti', v: 'sala', m: [['Intonaco stanco', 0, 0, ''], ['Crema e mattoni', 720, 4, 'caldo'], ['Bianco latte e legno chiaro', 690, 4, 'moderno'], ['Tortora', 760, 5, 'moderno'], ['Verde salvia', 740, 4, 'classico'], ['Azzurro mare', 700, 4, 'mare']] },
  bancone: { nome: 'Bancone', v: 'sala', m: [['Laminato segnato', 0, 0, ''], ['Noce caldo', 1800, 4, 'caldo'], ['Rovere chiaro', 1950, 4, 'moderno'], ['Grigio e legno', 2200, 5, 'moderno'], ['Noce e marmo', 2600, 5, 'classico'], ['Verde salvia', 2050, 4, 'mare']] },
  lampade: { nome: 'Lampade', v: 'sala', m: [['Lampadine nude', 0, 0, ''], ['Campane in ottone', 260, 4, 'caldo'], ['Sfere opaline', 310, 5, 'classico'], ['Cilindri neri', 290, 4, 'moderno'], ['Intrecciate', 240, 4, 'mare'], ['Salvia', 270, 4, 'moderno']] },
  tavoli: { nome: 'Tavolini', v: 'sala', m: [['Formica sbeccata', 0, 0, ''], ['Rovere tondo', 480, 4, 'caldo'], ['Marmo bianco', 690, 5, 'classico'], ['Quadrato chiaro', 460, 4, 'moderno'], ['Nero opaco', 520, 4, 'moderno'], ['Salvia tondo', 450, 4, 'mare']] },
  sedie: { nome: 'Sedie', v: 'sala', m: [['Plastica del vecchio lido', 0, 0, ''], ['Viennesi', 420, 4, 'caldo'], ['Metallo grigio', 380, 4, 'moderno'], ['Nordiche', 460, 5, 'moderno'], ['Velluto terracotta', 620, 5, 'classico'], ['Rattan', 440, 4, 'mare']] },
  quadri: { nome: 'Quadri', v: 'sala', m: [['Vecchi calendari', 0, 0, ''], ['Manifesti del mare', 130, 4, 'mare'], ['Foto dei trabocchi', 170, 5, 'classico'], ['Astratti morbidi', 190, 4, 'moderno'], ['Specchi tondi', 210, 4, 'moderno'], ['Stampe botaniche', 150, 4, 'caldo']] },
  piante: { nome: 'Piante', v: 'sala', m: [['Una pianta secca', 0, 0, ''], ['Palmette ed edera', 160, 5, 'caldo'], ['Olivi in vaso', 220, 5, 'mare'], ['Sansevierie', 140, 4, 'moderno']] },
  insegna: { nome: 'Insegna', v: 'fuori', m: [['Insegna scolorita', 0, 0, ''], ['Legno e ottone', 390, 5, 'caldo'], ['Bianca', 320, 4, 'moderno'], ['Antracite', 360, 4, 'moderno'], ['Azzurra', 330, 4, 'mare'], ['Legno chiaro', 350, 4, 'classico']] },
  tenda: { nome: 'Tenda', v: 'fuori', m: [['Tenda sfilacciata', 0, 0, ''], ['Righe terracotta', 380, 4, 'caldo'], ['Panna', 360, 4, 'classico'], ['Grigia', 370, 4, 'moderno'], ['Righe azzurre', 380, 5, 'mare'], ['Salvia', 370, 4, 'moderno']] },
  facciata: { nome: 'Facciata', v: 'fuori', m: [['Muro scrostato', 0, 0, ''], ['Crema', 840, 4, 'caldo'], ['Bianco', 820, 4, 'moderno'], ['Grigio caldo', 860, 4, 'moderno'], ['Rosa antico', 880, 5, 'classico'], ['Azzurro polvere', 860, 4, 'mare']] },
};
D.STILI = { caldo: ['Caldo', 'alle famiglie'], moderno: ['Moderno sobrio', 'agli studenti e a chi lavora'], classico: ['Classico', 'alle coppie'], mare: ['Di mare', 'ai turisti'] };
D.GUSTI = { caldo: { torta: 1.7, bombolone: 1.4, cappuccino: 1.2 }, moderno: { caffe: 1.3, cornetto: 1.3, tramezzino: 1.4 }, classico: { torta: 1.4, spritz: 1.4, analcolico: 1.3 }, mare: { spremuta: 1.6, spritz: 1.4, limone: 1.6, acqua: 1.3 } };
D.ATTR = {
  macchina: { nome: 'Macchina del caffè', m: [['La vecchia signora', 0, 'Un gruppo solo, vuole il caffè macinato a mano: tre gesti.'], ['Rossa a due gruppi', 1400, 'Macina da sola: due gesti. Due caffè insieme.'], ['Antracite automatica', 3200, 'Due gesti, veloce e silenziosa. Il caffè viene più buono.']] },
  spremi: { nome: 'Spremiagrumi', m: [null, ['Spremiagrumi', 240, 'Apre le spremute d’arancia.']] },
  aper: { nome: 'Angolo aperitivo', m: [null, ['Angolo aperitivo', 380, 'Apre spritz e analcolici, dalle 17 in poi.']] },
};
// ---------- feste ----------
D.FESTE = [
  { m: 1, g: 1, nome: 'Capodanno', dolce: 'panettone' }, { m: 1, g: 6, nome: 'Epifania', dolce: 'panettone' }, { m: 2, g: 14, nome: 'San Valentino' }, { m: 2, g: 24, nome: 'Carnevale' },
  { m: 4, g: 10, nome: 'Pasqua' }, { m: 4, g: 11, nome: 'Pasquetta' }, { m: 4, g: 25, nome: 'Festa della Liberazione' }, { m: 5, g: 1, nome: 'Festa dei lavoratori' }, { m: 5, g: 20, nome: 'Il compleanno di Emma', loro: 'emma' }, { m: 6, g: 2, nome: 'Festa della Repubblica' }, { m: 6, g: 27, nome: 'Il nostro anniversario', loro: 'noi' },
  { m: 8, g: 15, nome: 'Ferragosto' }, { m: 10, g: 9, nome: 'Il compleanno di Leo', loro: 'leo' }, { m: 11, g: 1, nome: 'Ognissanti' }, { m: 12, g: 8, nome: 'Immacolata' }, { m: 12, g: 25, nome: 'Natale', dolce: 'panettone' }, { m: 12, g: 26, nome: 'Santo Stefano', dolce: 'panettone' },
];
D.AUGURI = { 'Natale': 'Buon Natale!', 'Capodanno': 'Buon anno!', 'Pasqua': 'Buona Pasqua!', 'Ferragosto': 'Buon Ferragosto!', 'Epifania': 'Buona Befana!', 'San Valentino': 'Buon San Valentino!' };
// ---------- persone ----------
D.NOMI = { f: ['Anna', 'Sara', 'Giulia', 'Marta', 'Elena', 'Chiara', 'Paola', 'Silvia', 'Rita', 'Federica', 'Teresa', 'Ilaria', 'Lucia', 'Noemi'], m: ['Luca', 'Paolo', 'Andrea', 'Matteo', 'Davide', 'Sergio', 'Nicola', 'Fabio', 'Antonio', 'Stefano', 'Gianni', 'Pietro', 'Enzo', 'Alessio'] };
D.SALUTI = { mattina: ['Buongiorno.', 'Buongiorno!', 'Ciao, buongiorno.', 'Giorno!'], giorno: ['Salve.', 'Buongiorno.', 'Ciao.'], sera: ['Buonasera.', 'Buonasera!', 'Ciao, buonasera.'] };
D.CHIUSE = [', per favore.', ', grazie.', ', quando può.', '.', ', per piacere.'];
D.APRE = ['', '', 'Vorrei ', 'Per me ', 'Mi fa ', 'Prendo '];
D.CAR = {
  allegro: { sbaglio: ['Ahah, non era questo! Però ci sei andato vicino.', 'Eh no, ma mi hai fatto ridere.'], k: 0 },
  brontolone: { sbaglio: ['Mah. Io avevo chiesto un’altra cosa.', 'Non è quello che ho ordinato.'], k: -.7 },
  curioso: { sbaglio: ['Non era questo, ma lo provo volentieri.', 'Sai che non l’avevo mai preso? Lo tengo.'], k: .2, tiene: 1 },
  gentile: { sbaglio: ['Credo ci sia uno scambio, fa niente.', 'Non era il mio, tranquilli.'], k: -.1 },
};
D.GRAZIE = ['Grazie!', 'Perfetto, grazie.', 'Buonissimo.', 'Grazie, buona giornata.', 'Che profumo.'];
D.GRAZIE_L = ['Oh, eccolo. Grazie.', 'Finalmente. Grazie.', 'Grazie, ce n’era di gente.'];
// ---------- chiacchiere ----------
// parlano solo le coppie sedute allo stesso tavolo: una battuta a testa, separate da |
D.DIALOGHI = {
  vita: ['Domani arriva mia sorella da Bologna.|Che bello! Quanto resta?|Tre giorni. Forse quattro.', 'Ho perso l’autobus per un minuto.|Per un minuto tuo o suo?|Suo. Forse mio.', 'Hai visto che mare stamattina?|Bellissimo. Non volevo più andare via.', 'Ho finito quel libro.|E come finisce?|Non te lo dico.', 'Lunedì ricomincio la palestra.|Anche lunedì scorso.|Questo è un altro lunedì.', 'Hai sentito Luca? Si sposa.|Ma dai! E quando?|A giugno. Siamo invitati.', 'Mia nonna dice che domani cambia il tempo.|E lei non sbaglia mai.', 'Domenica andiamo a Città Sant’Angelo?|Volentieri. Pranziamo lì?|Certo, se no che ci andiamo a fare.', 'Quest’anno le arance sono buonissime.|Me ne porti un po’?|Ti porto una cassetta.', 'Mio figlio ha preso otto in storia.|Bravissimo! E come avete festeggiato?|Con un gelato enorme.', 'Il treno per Pescara era in orario.|Segniamoci la data.', 'Che facciamo stasera?|Divano e un film?|Lo scelgo io, però.', 'Ho sognato che andavamo in Grecia.|E com’era?|Avevi dimenticato le valigie.', 'Devo passare da mamma alle sei.|C’è tempo, finisci con calma.', 'Mi assaggi questo?|Un pezzettino solo.|Quello non è un pezzettino.', 'Ho comprato una pianta.|Un’altra? E quella di prima?|Meglio non parlarne.', 'Come va il lavoro nuovo?|Bene. I colleghi sono simpatici.|Si vede, hai un’altra faccia.', 'Ti ricordi il mare di quest’estate?|Eccome. Ci torniamo?|Ci torniamo.', 'Ho cambiato la strada per andare al lavoro.|È più corta?|No, ma si vede il mare.', 'Sai che ho imparato a fare la pizza?|Allora sabato veniamo da te.|Mi serve ancora qualche prova.', 'Come sta tuo nonno?|Bene! Ieri mi ha battuto a carte.', 'Mi hai fatto aspettare dieci minuti.|Otto.|Li hai contati?|Correndo.', 'A che pensi?|A niente. Sto bene così.', 'Ho trovato una vecchia foto nostra.|Fammela vedere. Che capelli avevo?|Meglio che non la vedi.', 'Dopo facciamo due passi?|Sì, fino al pontile e ritorno.'],
  abruzzo: ['Frechete, che freddo stamattina!|Eh, ma qui si sta bene.', 'Stasera faccio le pallotte cacio e ove.|A che ora devo venire?', 'Mo’ ci alziamo, dai.|Lo dici da mezz’ora.', 'Sabato arrosticini?|Non si dice mai di no.'],
  buono: ['Il caffè qui è proprio buono.|Te l’avevo detto.', 'Hai visto che bel posto è diventato?|Sì, viene voglia di restare.', 'Mi piace la luce che c’è a quest’ora.|Anche a me. Restiamo ancora un po’?', 'Qui si ricordano quello che prendi.|È per questo che ci torno.'],
  cosi: ['Il posto va rimesso un po’ a nuovo.|Sì, ma il caffè è buono.', 'Le sedie hanno visto tempi migliori.|Anche noi, se è per quello.', 'Mio padre veniva qui da ragazzo.|Davvero? E com’era?|Uguale. Proprio uguale.', 'Dicono che lo sistemano tutto, piano piano.|Che bello. Ci torniamo a vedere.'],
  cari: ['Un po’ caro, però.|Ogni tanto ce lo meritiamo.', 'Buono, ma non tutti i giorni.|Infatti oggi offri tu.'],
  economici: ['Con quello che costa, torno anche domani.|Allora domani vengo anch’io.', 'Prezzi di una volta.|Offro io, approfittane.'],
  pioggia: ['Con questa pioggia non esco più.|Ordiniamo un’altra cosa?', 'Mi piace il rumore della pioggia da qui.|Anche a me. Fa casa.', 'Hai lasciato l’ombrello in macchina, vero?|Come fai a saperlo?|Ti conosco.'],
  gatto: ['Guarda il gatto, dorme sempre.|Beato lui.', 'Come si chiama il gatto?|Claude. È lui il capo, qui.', 'Secondo me il gatto ci ascolta.|Parla piano, allora.'],
};
// se lui tocca qualcuno che non è in coppia: un saluto e basta
D.SALUTI_SALA = ['Buongiorno!', 'Salve!', 'Che bel posto.', 'Tutto bene, grazie.'];
// chi sta accanto: frasi quando lo tocchi
D.PORTA = ['Ecco a voi.', 'Fresco fresco.', 'Con calma, eh.', 'Buon appetito.']; D.TOGLIE = ['Permesso, porto via.', 'Tolgo questo?', 'Libero un po’ il tavolo.'];
D.ACCANTO = {
  emma: {
    sop: ['Amore', 'Tesoro', 'Stella', 'Gioia'],
    frasi: ['Mi piace stare qui con te.', 'Guarda che bello, è tutto nostro.', 'Dai, ancora cinque minuti.', 'Quel signore viene tutti i giorni, lo sai?', 'Ti ricordi com’era quando siamo entrati?', 'La prossima cosa che cambiamo la scelgo io.', 'Senti che profumo di cornetti.', 'Mi racconti una cosa bella di oggi?', 'Se ci pensi, abbiamo il mare davanti.', 'Stasera cuciniamo insieme?', 'Tu fai finta di niente, ma sei contento.', 'Appoggiati un attimo, ci penso io.'],
    ride: ['Ahah, smettila!', 'Mi fai ridere come una scema.', 'No dai, che ci guardano!'], caffe: ['Ecco il tuo caffè, come piace a te.', 'Te l’ho fatto io, assaggia.'], gatto: ['Claude, sei il più bello del bar.', 'Senti come fa le fusa.'],
    aiuto: ['Arrivo, ci penso io.', 'Tu fai i caffè, io servo.', 'Eccomi!'], aiutoFine: ['Fatto. Torno di là.', 'Tutto a posto!'],
  },
  leo: {
    sop: ['Amore', 'Tesoro', 'Campione', 'Cuore'],
    frasi: ['Si sta bene qui, eh?', 'Guarda che posto abbiamo tirato su.', 'Ancora un caffè e poi mi alzo. Forse.', 'Quel tavolo lì vicino alla finestra è il mio preferito.', 'Ti ricordi com’era quando siamo entrati?', 'Oggi sei bellissima.', 'Senti che calma.', 'La prossima cosa che cambiamo scegli tu.', 'Tra un po’ andiamo a vedere il mare?', 'Ho già fame, è normale?', 'Con te viene tutto più facile.', 'Riposati, se serve mi alzo io.'],
    ride: ['Ahah, ma dai!', 'Questa era bella.', 'Mi fai morire.'], caffe: ['Ti ho preso un caffè.', 'Offre la casa. Cioè, noi.'], gatto: ['Claude, amico mio.', 'Guarda come dorme, beato lui.'],
    aiuto: ['Arrivo, faccio io.', 'Tu ai caffè, io ai clienti.', 'Eccomi!'], aiutoFine: ['Fatto. Sono di là.', 'Tutto a posto!'],
  },
};
// ---------- abituali ----------
D.TONINO = 'Tonino';
D.ABITUALI = {
  ennio: { nome: 'Ennio', cast: 'nonno', ora: 8, ordine: ['caffe'], ep: [
    { t: 'Lo sa che questo bancone lo montò mio cugino, nel settantadue? Io reggevo la scala.', s: [['E la reggeva bene?', 'Ennio ride. «È ancora in piedi, no?»'], ['Magari un giorno lo rifacciamo.', '«Fate, fate. Mio cugino lo rifarebbe pure lui.»']] },
    { t: 'Mia moglie prendeva il cappuccino, sempre a quel tavolo. Io a lei il giornale, lei a me lo zucchero.' },
    { t: 'Domani viene mia nipote da Milano. Le ho detto: ti porto nel mio bar. Va bene se dico mio?', s: [['È anche suo.', 'Ennio si raddrizza la giacca. «Allora domani due caffè.»'], ['Solo se paga lei.', '«Ah, vedi che impari il mestiere!»']], fine: 'La nipote di Ennio è venuta davvero. Ha preso un cappuccino, al tavolo di sua nonna.' }] },
  anna: { nome: 'Anna', cast: 'anna', ora: 9, ordine: ['cappuccino', 'cornetto'], ep: [
    { t: 'Sto studiando per un concorso. Se mi vedi parlare da sola, è il diritto amministrativo.' },
    { t: 'La prova è tra una settimana e io non dormo più. Lascio perdere?', s: [['Ormai sei arrivata fin qui.', 'Anna annuisce piano. «Hai ragione. Mi fai un altro cappuccino?»'], ['Intanto mangia qualcosa.', 'Anna guarda il cornetto. «Questo sì che è un consiglio.»']] },
    { t: 'L’ho passato! Non lo sa ancora nemmeno mia madre. Volevo dirlo prima a voi.', fine: 'Anna ha passato il concorso. Il primo a saperlo è stato il bar.' }] },
  luca: { nome: 'Luca', cast: 'luca', ora: 11, ordine: ['coca', 'tramezzino'], ep: [
    { t: 'Faccio le foto ai palazzi del lungomare. Quelli brutti, soprattutto. Hanno più carattere.' },
    { t: 'Posso fare una foto al bar? Così com’è, prima che lo sistemiate tutto.', s: [['Certo, com’è adesso.', 'Luca scatta tre foto alla lampadina e una a Claude.'], ['Solo se ci siamo anche noi.', 'Luca vi mette in posa. Claude passa davanti proprio in quel momento.']] },
    { t: 'La foto l’hanno presa per una mostra a Pescara. Sotto c’è scritto: Il Solito, mattina.', fine: 'La foto di Luca è finita in una mostra a Pescara.' }] },
  sara: { nome: 'Sara', cast: 'sara', ora: 16, ordine: ['torta'], ep: [
    { t: 'Io le torte le faccio di mestiere. Questa è buona. Non buonissima: buona.' },
    { t: 'Vorrei aprire un laboratorio mio. Ho paura di sbagliare tutto.', s: [['Anche noi avevamo paura.', '«E adesso?» «Adesso abbiamo un gatto e una macchina del caffè.»'], ['Comincia piccola.', 'Sara scrive qualcosa su un tovagliolo e se lo mette in tasca.']] },
    { t: 'Ho firmato. Il laboratorio è qui dietro, in via Verrotti. La prima torta la porto a voi.', fine: 'Sara ha aperto il suo laboratorio. La prima torta l’ha portata al bar.' }] },
  tonino: { nome: 'Tonino', cast: 'barista', ora: 10, dopo: 3, ordine: ['caffe'], ep: [
    { t: 'Da questa parte del bancone il caffè è più buono. Quarant’anni per scoprirlo.' },
    { t: 'La vecchia macchina l’ho comprata io, usata, da un bar di Silvi. Trattala bene. O cambiala, che è ora.', s: [['Finché va, resta.', '«Bravo. È cocciuta, ma onesta.»'], ['Presto la cambiamo.', '«Allora un giorno me la porto a casa. Per compagnia.»']] },
    { t: 'Ieri notte ho sognato che chiudevo il bar. Poi mi sono svegliato e ho pensato: no, è aperto. E sono tornato a dormire.', fine: 'Tonino dorme tranquillo: il bar è aperto.' }] },
};
// ---------- sogno e traguardi ----------
D.SOGNI = {
  stelle: { nome: 'Cinque stelle', testo: 'Il bar di cui parlano tutti sul lungomare.', prog: S => [S.rep, 4.75, S.rep.toFixed(1).replace('.', ',') + ' stelle su 5'] },
  nuovo: { nome: 'Tutto come nuovo', testo: 'Rimettere a posto ogni pezzo, dal pavimento all’insegna.', prog: S => { const k = Object.keys(D.ARREDO), n = k.filter(q => S.arr[q] > 0).length; return [n, k.length, n + ' pezzi su ' + k.length]; } },
  tesoro: { nome: 'Un secondo bar', testo: 'Mettere da parte 20.000 € per il prossimo.', prog: S => [S.soldi, 20000, Math.max(0, Math.floor(S.soldi)).toLocaleString('it-IT', { useGrouping: 'always' }) + ' € su 20.000'] },
};
D.TRAGUARDI = [
  ['primo', 'Il primo caffè', 'Servi il tuo primo cliente.', S => S.tot.clienti >= 1], ['cento', 'Cento clienti', 'Servi cento persone.', S => S.tot.clienti >= 100], ['pezzo', 'Si comincia', 'Cambia il primo pezzo del bar.', S => S.tot.arredi >= 1], ['tre', 'Tre stelle', 'Arriva a tre stelle.', S => S.rep >= 3],
  ['spritz', 'L’ora giusta', 'Servi dieci aperitivi.', S => (S.tot.prod.spritz || 0) + (S.tot.prod.analcolico || 0) >= 10], ['macchina', 'Addio, vecchia signora', 'Cambia la macchina del caffè.', S => S.attr.macchina > 0], ['mese', 'Il primo mese', 'Arriva al giorno 30.', S => S.giorno >= 30], ['claude', 'Amico di Claude', 'Accarezza il gatto venti volte.', S => S.tot.carezze >= 20], ['quattro', 'Quattro stelle', 'Arriva a quattro stelle.', S => S.rep >= 4], ['tutto', 'Come nuovo', 'Cambia tutti i pezzi del bar.', S => Object.keys(D.ARREDO).every(k => S.arr[k] > 0)],
];
// ---------- giornata ----------
D.EVENTI = [
  { id: 'ritardo', t: 'Il fornaio è in ritardo: i cornetti arrivano verso le nove.', w: 1 }, { id: 'comitiva', t: 'Oggi passa una comitiva di ciclisti, verso le undici.', w: 1 }, { id: 'compleanno', t: 'Al tavolo in fondo festeggiano un compleanno: oggi la torta va via presto.', w: 1 }, { id: 'corrente', t: 'Hanno sistemato i lampioni sul lungomare. Stasera passerà più gente.', w: 1 }, { id: 'nonna', t: 'La signora del terzo piano ha lasciato un sacchetto di arance. «Per il bar.»', w: 1 }, { id: 'recensione', t: 'Qualcuno ha scritto bene di voi: «Posto semplice, gente vera».', w: 1 },
];
D.SERATE = { nessuna: { nome: 'Sera normale', testo: 'Nessuna spesa, tutto tranquillo.', costo: 0 }, musica: { nome: 'Musica dal vivo', testo: 'Una chitarra nell’angolo, dalle 18.', costo: 90, k: 1.6 }, partita: { nome: 'La partita', testo: 'Un televisore in prestito e tanta gente.', costo: 45, k: 1.4 } };
D.PROMO = { colazione: { nome: 'Colazione a 2 €', testo: 'Cappuccino e cornetto insieme, fino alle 11.' }, giovedi: { nome: 'Aperitivo del giovedì', testo: 'Il giovedì spritz a 5 € e più gente.', serve: 'aper' } };
D.AFFITTO = 900; D.BOLLETTE = 260;
D.CASA = ['Tutto liscio. Ho pulito io, tu riposati.', 'Il bar è andato bene anche senza di te. Ma con te è meglio.', 'Claude ha dormito tutto il tempo. Il resto l’abbiamo fatto noi.', 'Clienti contenti, vetrina quasi vuota: buon segno.'];
})(window.IS = window.IS || {});
