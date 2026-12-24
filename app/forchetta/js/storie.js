// La Forchetta di Claude: persone, storie, eventi e recensioni.
(function (G) {
'use strict';

// ---------- clienti abituali ----------
// aspetto: pelle, capelli (taglio, colore), vestito, colore, extra
const ABITUALI = [
  { id: 'nives', nome: 'Nives', chi: 'ex maestra elementare', gusti: ['caldo', 'leggero'], odia: 'piccante', ricetta: 'scrippelle',
    p: { pelle: 1, taglio: 'chignon', cap: '#D9D3CB', vestito: 'cardigan', col: '#8A5A7A', occhiali: 1, eta: 3 },
    saluto: ['Buongiorno, caro. Composto, il bancone.', 'Oggi il freddo si fa sentire nelle dita.'],
    cap: ['Ho insegnato quarantun anni nella stessa aula. La finestra dava su un fico. Il fico ha imparato meno di tutti.',
      'Correggo ancora i cartelli dei negozi, la sera, con la matita. Il tuo menù l’ho già guardato: un accento, niente di grave.',
      'Un mio alunno mi ha scritto dopo trent’anni. Fa il pasticciere a Lione. Diceva che le tabelline le ripassa pesando il burro.',
      'Ti ho portato il quaderno di mia madre. C’è la ricetta delle scrippelle. Trattala bene, è scritta con la penna buona.'] },
  { id: 'ettore', nome: 'Ettore', chi: 'pescatore in pensione', gusti: ['mare', 'vino'], odia: 'dolce', ricetta: 'brodetto',
    p: { pelle: 3, taglio: 'corto', cap: '#C9C4BC', vestito: 'maglia', col: '#35576B', barba: 2, cappello: 'berretto', eta: 3 },
    saluto: ['Vento da terra. Domani si sta fermi.', 'Hai un tavolo da cui si vede la porta?'],
    cap: ['La mia barca si chiamava Rosalba. Mia moglie si chiama Ines. Ne abbiamo parlato molto, di questa cosa.',
      'Alle quattro mi sveglio ancora. Faccio il caffè, guardo il buio e torno a letto. È il turno più bello che abbia mai fatto.',
      'Ines dice che da quando vengo qui racconto le storie giuste, quelle corte. Prima cominciavo sempre dal vento.',
      'Il brodetto non si gira mai, si scuote la pentola. Te lo insegno una volta sola, poi faccio finta di non averlo detto.'] },
  { id: 'samira', nome: 'Samira', chi: 'infermiera del turno di notte', gusti: ['caldo', 'sostanzioso'], odia: 'leggero', ricetta: 'timballo',
    p: { pelle: 4, taglio: 'lungo', cap: '#2B1D1A', vestito: 'camice', col: '#7FB0A8', eta: 1 },
    saluto: ['Per me è sera, per te è pranzo. Va bene così.', 'Qualcosa di serio, che poi dormo fino a domani.'],
    cap: ['Stanotte un signore mi ha chiesto se fuori nevicava. Non nevicava, ma ho detto di sì. Si è addormentato contento.',
      'Mangio qui perché è l’unico posto dove nessuno suona un campanello per chiamarmi.',
      'Mi hanno proposto il turno di giorno. Ho detto che ci penso. La verità è che mi piace vedere la città quando si sveglia.',
      'Ho accettato il giorno. La prima domenica libera ho cucinato un timballo per tutto il reparto. Ti lascio le dosi, sono per trenta.'] },
  { id: 'gino', nome: 'Gino', chi: 'corriere sempre in ritardo', gusti: ['terra', 'sostanzioso'], odia: 'fresco', ricetta: 'cheese',
    p: { pelle: 2, taglio: 'spettinato', cap: '#6B4128', vestito: 'giacca', col: '#D48A2A', eta: 1, barba: 1 },
    saluto: ['Ho sei minuti. Anzi cinque.', 'Il furgone è in doppia fila ma con molto garbo.'],
    cap: ['Conosco tutti i citofoni della provincia. Quello di via Roma 12 fa la prima nota di una canzone che non ricordo.',
      'Una signora mi fa trovare sempre un bicchiere d’acqua sul davanzale. Non ci siamo mai visti. Ho iniziato a lasciarle un fiore.',
      'La signora del davanzale ha risposto al fiore con un biglietto. C’era scritto: «Domani limonata».',
      'Ci siamo conosciuti. Ha ottantasei anni e guidava i camion. Mi ha insegnato la scorciatoia e il panino con cui faceva Pescara–Torino.'] },
  { id: 'agata', nome: 'Agata', chi: 'fa la terza media, viene con lo zaino', gusti: ['dolce', 'fresco'], odia: 'vino', ricetta: 'confettogelato', niente: ['spritz', 'genziana', 'birra', 'tagliere'],
    p: { pelle: 1, taglio: 'trecce', cap: '#8A4A2A', vestito: 'felpa', col: '#E0A23A', occhiali: 1, eta: 0 },
    saluto: ['Posso fare i compiti qui? A casa c’è mio fratello.', 'Ho preso sette. Sette e mezzo se lo dici veloce.'],
    cap: ['Il gatto Claude mi ha guardato il quaderno di geometria. Secondo me aveva capito l’errore e non me l’ha detto.',
      'Da grande voglio disegnare le mappe. Quelle dove si vede anche chi abita nelle case.',
      'Ho disegnato il tuo locale visto dall’alto. Qui c’è il bancone, qui c’è Claude, qui ci sono io. Le formiche sono decorazione.',
      'La mia mappa ha vinto alla mostra della scuola! Per festeggiare ho inventato un gelato. Funziona, l’ho provato due volte.'] },
  { id: 'dante', nome: 'Dante', chi: 'accordatore di pianoforti', gusti: ['leggero', 'verdura'], odia: 'sostanzioso', ricetta: 'farro',
    p: { pelle: 1, taglio: 'onde', cap: '#4A3A34', vestito: 'camicia', col: '#6E7F75', eta: 2, barba: 3, sciarpa: '#C4583C' },
    saluto: ['Il tuo frigorifero è in si bemolle. Non è un difetto.', 'Un tavolo lontano dal frigorifero, se si può.'],
    cap: ['Accordo pianoforti che nessuno suona più. Li apro, li sistemo e per un po’ la casa torna a sembrare abitata.',
      'In un paese sopra Sulmona c’è un pianoforte con dentro un nido. Ho accordato intorno.',
      'Non suono mai davanti agli altri. So come dovrebbe essere, e questo rovina tutto.',
      'Ieri ho suonato. In una casa vuota, con le finestre aperte. Giù in strada qualcuno ha applaudito. Ho mangiato farro per tre giorni dalla felicità.'] },
  { id: 'mirella', nome: 'Mirella', chi: 'parrucchiera, sa tutto prima', gusti: ['vino', 'fresco'], odia: 'caffè', ricetta: 'tagliere',
    p: { pelle: 2, taglio: 'ricci', cap: '#C4472F', vestito: 'collana', col: '#B0455E', eta: 2, orecchini: 1 },
    saluto: ['Non l’hai sentito da me, ma siediti.', 'Ti trovo bene. Le punte un po’ meno.'],
    cap: ['Una cliente cambia colore ogni volta che cambia idea. Quest’anno è già al terzo castano.',
      'Il segreto del mestiere è ascoltare e tenere le mani occupate. Vale anche per te, direi.',
      'Mia figlia vuole aprire un salone suo a Vasto. Le ho detto che è una pazzia. Poi le ho regalato le mie forbici buone.',
      'Primo giorno del salone di mia figlia: fila fuori. Brindiamo. Il tagliere te lo compongo io, che ho occhio per le sfumature.'] },
  { id: 'osvaldo', nome: 'Osvaldo', chi: 'pastore, scende una volta a settimana', gusti: ['terra', 'caldo'], odia: 'mare', ricetta: 'agnello',
    p: { pelle: 3, taglio: 'calvo', cap: '#9A9088', vestito: 'gilet', col: '#7C6A4A', eta: 3, barba: 2, cappello: 'coppola' },
    saluto: ['Il cane aspetta fuori. Preferisce.', 'Quassù da voi c’è un rumore continuo. Sarà la gente.'],
    cap: ['Ho centoventi pecore e so il nome di tutte. Loro il mio lo sanno, ma non lo usano.',
      'La transumanza la facevo con mio padre, a piedi fino in Puglia. Al ritorno le scarpe erano altre scarpe.',
      'È venuta una ragazza a filmarmi. Dice che la guardano in quarantamila. Io in quarantamila non ci sto comodo.',
      'La ragazza del video vuole fare il mestiere. Seria, eh. Le ho insegnato il latte, e l’agnello cace e ove come lo faceva mamma.'] },
  { id: 'lin', nome: 'Lin', chi: 'traduttrice, lavora dal tavolo d’angolo', gusti: ['caldo', 'mare'], odia: 'terra', ricetta: 'gyoza',
    p: { pelle: 1, taglio: 'caschetto', cap: '#1F1A1E', vestito: 'collo', col: '#3E4A5C', eta: 1, occhiali: 2 },
    saluto: ['Il wi-fi mi serve lento, così mi concentro.', 'C’è una parola che non riesco a tradurre da stamattina.'],
    cap: ['Come si traduce «magari» in una sola parola? Ho chiesto a sei colleghi. Hanno risposto tutti «magari».',
      'Mia nonna chiudeva i ravioli con diciotto pieghe. Io arrivo a undici e poi improvviso.',
      'Ho finito il romanzo. Novecento pagine. Adesso i personaggi mi mancano e parlo con il gatto.',
      'Il libro è uscito e nella prima pagina c’è un grazie al tavolo d’angolo. Le diciotto pieghe te le mostro, siediti.'] },
  { id: 'tobia', nome: 'Tobia', chi: 'suona il trombone nella banda', gusti: ['sostanzioso', 'dolce'], odia: 'verdura', ricetta: 'cicerchiata',
    p: { pelle: 2, taglio: 'frangia', cap: '#B9793A', vestito: 'bretelle', col: '#F2E4C8', eta: 1 },
    saluto: ['Porta larga, per fortuna. La custodia ringrazia.', 'Oggi prove. Mangio adesso, dopo non ho più fiato.'],
    cap: ['Il trombone è uno strumento timido. Si nasconde dietro le trombe e poi, quando serve, eccolo.',
      'Alla festa del patrono ho sbagliato l’attacco di quattro battute. La banda mi è venuta dietro. Adesso lo facciamo sempre così.',
      'Mi hanno chiamato per un’orchestra vera, a Pescara. Ho detto sì e poi ho mangiato tre dolci di fila.',
      'Ho suonato seduto in fondo, e in fondo si sente tutto. La cicerchiata la faceva la mia vicina per ogni concerto. Ora la fai tu.'] },
  { id: 'fosca', nome: 'Fosca', chi: 'geologa, porta sassi in tasca', gusti: ['piccante', 'terra'], odia: 'dolce', ricetta: 'chili',
    p: { pelle: 4, taglio: 'coda', cap: '#3A2620', vestito: 'giacca', col: '#6F7B52', eta: 2 },
    saluto: ['Appoggio un attimo un pezzo di Maiella.', 'Il tuo pavimento ha circa sei milioni di anni. Tienilo bene.'],
    cap: ['Sulla Maiella ci sono conchiglie a duemila metri. Quando ho un problema penso a loro: anche loro non se l’aspettavano.',
      'Ho perso il martello buono in un canalone. L’ho cercato tre giorni. Ho trovato una sorgente.',
      'La sorgente adesso è sulle carte. Dovevo darle un nome. Ho scritto «Fonte del Martello», così magari torna.',
      'Un pastore ha riportato il martello. Si chiama Osvaldo, lo conosci? Per festeggiare ho cucinato il chili sul fornelletto. Prendi nota.'] },
  { id: 'bruno', nome: 'Bruno', chi: 'vedovo, sta imparando a cucinare', gusti: ['caldo', 'verdura'], odia: 'fresco', ricetta: 'parmigiana',
    p: { pelle: 1, taglio: 'calvo', cap: '#B8AFA6', vestito: 'cardigan', col: '#5F7F6E', eta: 3, occhiali: 1 },
    saluto: ['Ieri ho fatto la frittata. Oggi vengo qui.', 'Mi siedo dove non do fastidio.'],
    cap: ['Per quarant’anni ha cucinato Teresa. Io apparecchiavo. Apparecchio ancora molto bene.',
      'Ho trovato le sue ricette. Dicono «quanto basta». Ma quanto bastava, a lei, io non lo so.',
      'Sto capendo. «Quanto basta» vuol dire fermarsi ad assaggiare. Teresa si fermava sempre.',
      'Domenica vengono i nipoti e cucino io. La parmigiana di Teresa. Te la scrivo, ma al posto delle dosi ti metto quando assaggiare.'] },
];

// ---------- squadra ----------
const NOMI = ['Alba', 'Rocco', 'Ilaria', 'Donato', 'Miriam', 'Nicola', 'Zoe', 'Panfilo', 'Greta', 'Amir', 'Loredana', 'Cesidio', 'Irina', 'Matteo', 'Bianca', 'Yusuf', 'Serena', 'Gaetano', 'Olga', 'Tommaso', 'Marisol', 'Ezio', 'Chiara', 'Kofi', 'Domenica', 'Fabio', 'Noemi', 'Antonio', 'Leda', 'Camillo', 'Priya', 'Silvestro', 'Elisa', 'Remo', 'Diletta', 'Vasile', 'Concetta', 'Leo', 'Aurora', 'Berardo'];
const COGNOMI = ['Di Cesare', 'Santilli', 'D’Amico', 'Colangelo', 'Marinelli', 'Di Pietro', 'Ciccone', 'Palumbo', 'Iezzi', 'Pantalone', 'Di Loreto', 'Carrozza', 'Mancini', 'Sciarra', 'Del Rosso', 'Petrella', 'Ferri', 'Di Marco', 'Lattanzio', 'Rossetti', 'Cerasoli', 'Tarquini'];
const PREGI = {
  veloce:    { nome: 'Veloce', testo: 'Serve più clienti degli altri.', cap: 1.2 },
  preciso:   { nome: 'Precisione', testo: 'I piatti escono sempre uguali, e buoni.', qual: .08 },
  solare:    { nome: 'Buonumore', testo: 'Alza l’umore di tutta la squadra.', squadra: 1.5 },
  risparmio: { nome: 'Occhio alla spesa', testo: 'Si spreca meno.', spreco: .6 },
  memoria:   { nome: 'Memoria di ferro', testo: 'Ricorda i gusti di tutti: più mance.', mance: 1.35 },
  calma:     { nome: 'Sangue freddo', testo: 'Regge bene le giornate piene.', stanca: .6 },
  curiosita: { nome: 'Curiosità', testo: 'Scopre ricette più in fretta.', ricette: 1.6 },
  imparo:    { nome: 'Impara presto', testo: 'Cresce più in fretta.', xp: 1.5 },
  gatti:     { nome: 'Amicizia col gatto', testo: 'Claude gli dorme sui piedi.', claude: 1 },
};
const DIFETTI = {
  ritardo:   { nome: 'Sempre in ritardo', testo: 'La mattina serve qualche cliente in meno.', cap: .9 },
  timido:    { nome: 'Timidezza', testo: 'Parla poco con i clienti.', mance: .75 },
  sbadato:   { nome: 'Sbadataggine', testo: 'Ogni tanto cade un piatto.', spreco: 1.4 },
  permaloso: { nome: 'Permalosità', testo: 'L’umore scende più in fretta.', stanca: 1.4 },
  lento:     { nome: 'Senza fretta', testo: 'Fa le cose per bene, con molta calma.', cap: .85, qual: .03 },
  salato:    { nome: 'Mano pesante col sale', testo: 'I piatti perdono qualcosa.', qual: -.05 },
  chiacchiera:{ nome: 'Parla molto', testo: 'Mance buone, servizio più lento.', cap: .9, mance: 1.15 },
  sonno:     { nome: 'Ha sempre sonno', testo: 'Ha bisogno di riposare più spesso.', stanca: 1.3 },
};
const STORIE_STAFF = [
  ['Sta mettendo da parte i soldi per una vespa usata. Ne ha già scelta una, verde, e la va a trovare il sabato.', 'La vespa verde è stata venduta. Per due giorni ha asciugato lo stesso bicchiere.', 'L’aveva comprata suo zio, per far[gli|le] una sorpresa. Adesso arriva al lavoro con il casco e un sorriso largo così.'],
  ['Scrive poesie sul retro delle comande. Dice che sono «appunti».', 'Una poesia è finita per sbaglio al tavolo quattro. Il tavolo quattro ha chiesto il bis.', 'Un piccolo editore di Lanciano le ha pubblicate. Il titolo è «Due chitarre e un’acqua».'],
  ['La domenica aiuta il nonno nell’orto. Porta pomodori che non sa a chi dare.', 'Il nonno non ce la fa più a zappare. Ha iniziato ad andarci tutte le mattine, prima del turno.', 'L’orto adesso ha un cancello nuovo e un cartello con i vostri nomi. Le zucchine arrivano in cucina ancora tiepide di sole.'],
  ['Si è iscritt[o|a] alla scuola serale e studia nella dispensa, tra la farina e il riso.', 'L’esame è tra poco. Ripete a voce alta e Claude ascolta con pazienza.', 'Diploma preso, con un voto che ha scritto sulla lavagna al posto del piatto del giorno.'],
  ['Ha una sorella lontana, in Belgio. Le telefona ogni sera dal retro, in piedi.', 'La sorella ha detto che forse torna. «Forse» è una parola lunga, dice.', 'È tornata. Si è seduta al bancone e ha ordinato due porzioni di tutto. Si assomigliano solo quando ridono.'],
  ['Colleziona cucchiaini di bar chiusi. Ne ha centodieci e di ognuno sa la storia.', 'Ha trovato il cucchiaino del bar dove si erano conosciuti i suoi genitori.', 'Ha regalato i cucchiaini a un piccolo museo di paese. Ne ha tenuto uno solo, e lo usa ogni mattina.'],
  ['Corre all’alba, da sol[o|a], sempre la stessa strada.', 'Un cane [lo|la] segue ogni mattina. Fa finta di non accorgersene.', 'Il cane ora ha una medaglietta e dorme sotto il tavolo tre. Claude ha deciso che si può fare.'],
  ['Sogna un piatto tutto suo, ma quando glielo chiedi cambia argomento.', 'Ha provato il piatto di notte, a locale chiuso. In cucina è rimasto un profumo buonissimo e nessuna spiegazione.', 'Finalmente l’ha fatto assaggiare a tutti. Silenzio, poi il rumore delle forchette. È il suo modo di dire che resta.'],
  ['Balla, ma non lo dice. Si capisce da come porta tre piatti insieme.', 'C’è un concorso di saltarello in piazza. Ha lasciato il volantino in bella vista, per caso.', 'Terzo posto. La medaglia è appesa accanto al caffè e ogni tanto la raddrizza.'],
  ['Ha paura del forno grande e lo chiama «Lei».', 'Ha bruciato una teglia e non ha detto niente. Ha pulito tutto e lasciato un biglietto di scuse. Al forno.', 'Adesso il forno lo accende per prim[o|a], la mattina. «Lei» si comporta benissimo.'],
];

// ---------- eventi ----------
// se(ctx) decide quando può capitare. eff: cassa, rep, nota, umore, gente:[moltiplicatore, giorni], scorte, ricetta, affetto
const c = (t, esito, eff, caso) => ({ t, esito, eff: eff || {}, caso });
const EVENTI = [
  // feste con data
  { id: 'natale', tono: 'festa', data: [11, 8, 9], nome: 'Natale in sala', testo: 'Fuori ci sono le luci, dentro si appannano i vetri. In molti chiedono se {locale} fa il pranzo di Natale.', scelte: [
    c('Pranzo lungo, tavoli uniti', 'Alle cinque erano ancora tutti lì, con le carte da tombola e le bucce dei mandarini.', { cassa: 260, nota: 6, umore: -4, gente: [1.35, 1] }),
    c('Un tavolo solo, per chi è solo', 'Sette sconosciuti si sono seduti insieme. Adesso hanno un gruppo e un appuntamento per l’anno prossimo.', { rep: .15, nota: 5, umore: 8 }),
    c('Oggi si resta a casa', 'La squadra ti ha mandato una foto con i maglioni brutti.', { umore: 14, gente: [.5, 1] })] },
  { id: 'capodanno', tono: 'festa', data: [0, 1, 1], nome: 'Il primo dell’anno', testo: 'Entrano in pochi, tutti con la voce bassa e una gran voglia di brodo.', scelte: [
    c('Lenticchie offerte dalla casa', 'Hanno contato le lenticchie nel piatto. Qualcuno ha già deciso come spenderle.', { cassa: -40, rep: .12, nota: 5 }),
    c('Apriamo con calma, dopo pranzo', 'Il primo caffè dell’anno è venuto benissimo.', { umore: 8 })] },
  { id: 'fanoglie', tono: 'festa', data: [0, 7, 8], dove: ['Villalago'], nome: 'Le Fanoglie', testo: 'A Villalago si accendono i grandi fuochi per San Domenico. Il paese profuma di legna e la gente gira di rione in rione.', scelte: [
    c('Vino caldo accanto al fuoco', 'Le tazze sono tornate tutte, più due che non erano vostre.', { cassa: 180, nota: 8, gente: [1.3, 1] }),
    c('Porta la legna anche tu', 'Il rione ti ha adottato. Da oggi hai un soprannome, che nessuno vuole dirti.', { rep: .15, nota: 6, umore: 5 })] },
  { id: 'carnevale', tono: 'festa', data: [1, 5, 7], nome: 'Carnevale', testo: 'È entrato un gruppo in maschera: due pirati, un’ape e qualcuno vestito da lavatrice.', scelte: [
    c('Sconto a chi è in maschera', 'La lavatrice ha vinto il premio e ha fatto il giro della sala con l’oblò aperto.', { cassa: 90, nota: 7, gente: [1.2, 1] }),
    c('Mettiti una maschera anche tu', 'Hai servito un’intera sera vestito da oliva. Le foto girano ancora.', { rep: .1, nota: 5, umore: 7 })] },
  { id: 'valentino', tono: 'festa', data: [1, 4, 5], nome: 'San Valentino', testo: 'Tutti vogliono il tavolo vicino alla finestra. La finestra è una.', scelte: [
    c('Candele su tutti i tavoli', 'Con la luce così, ogni tavolo sembrava quello vicino alla finestra.', { cassa: 140, rep: .08, gente: [1.25, 1] }),
    c('Serata per chi è single', 'Undici persone, un solo tavolo lungo. Due se ne sono andate insieme, discutendo di funghi.', { nota: 8, cassa: 80 })] },
  { id: 'pasqua', tono: 'festa', data: [3, 2, 3], dove: ['Sulmona'], nome: 'La Madonna che scappa', testo: 'In piazza Garibaldi la statua corre incontro al Figlio e la folla trattiene il fiato. Tra poco avranno tutti fame.', scelte: [
    c('Fiadoni e vino per la piazza', 'Finiti in venti minuti. Un signore piangeva e mangiava, con grande equilibrio.', { cassa: 220, nota: 9, gente: [1.4, 1] }),
    c('Chiudi un’ora e vai a vedere', 'La squadra ha visto la corsa dalle spalle di uno sconosciuto molto alto.', { umore: 14, rep: .05 })] },
  { id: 'pasquetta', tono: 'festa', data: [3, 2, 4], nome: 'Gita fuori porta', testo: 'C’è il sole e mezza provincia cerca un prato. Ti chiedono cestini da portare via.', scelte: [
    c('Cinquanta cestini, presto', 'Hai imparato a chiudere un cestino con una mano sola.', { cassa: 210, umore: -5 }),
    c('Dieci, fatti bene', 'Uno è tornato indietro vuoto con dentro un disegno e una coccinella.', { cassa: 70, rep: .12 })] },
  { id: 'serpari', tono: 'festa', data: [4, 1, 1], dove: ['Cocullo', 'Anversa degli Abruzzi', 'Villalago', 'Sulmona', 'Scanno'], nome: 'La festa dei serpari', testo: 'A Cocullo la statua di San Domenico passa coperta di serpenti. Una comitiva di turisti è entrata ancora un po’ pallida.', scelte: [
    c('Qualcosa di forte per tutti', 'Il colore è tornato. Una signora ha chiesto dove si compra un cervone.', { cassa: 130, nota: 5 }),
    c('Racconta la tradizione', 'Hanno preso appunti. Uno ha recensito te invece del cibo.', { rep: .15 })] },
  { id: 'virtu', tono: 'stagione', data: [4, 1, 2], nome: 'Il giorno delle virtù', testo: 'Nel Teramano, il primo maggio, si svuota la dispensa in una pentola sola: legumi secchi, verdure nuove, sette tipi di tutto.', scelte: [
    c('Pentolone sul fuoco dall’alba', 'Ne hai regalata una ciotola a ogni porta della via, come si faceva.', { cassa: -30, nota: 9, ricetta: 'virtu' }),
    c('Solo per la squadra', 'Avete mangiato in piedi, in cucina, senza parlare. Buon segno.', { umore: 12, ricetta: 'virtu' })] },
  { id: 'giostra', tono: 'festa', data: [6, 9, 10], dove: ['Sulmona'], nome: 'La Giostra Cavalleresca', testo: 'Tamburi, cavalli, costumi. I sestieri di Sulmona non si salutano più da tre giorni e tutti hanno sete.', scelte: [
    c('Appendi le bandiere di tutti', 'Diplomazia perfetta. Hanno litigato, ma con affetto e a bocca piena.', { cassa: 260, nota: 6, gente: [1.45, 2] }),
    c('Tifa apertamente per uno', 'Il tuo sestiere non ha vinto. Ma adesso hai un sestiere.', { cassa: 170, rep: .1, gente: [1.3, 2] })] },
  { id: 'jazz', tono: 'festa', data: [6, 4, 6], dove: ['Pescara', 'Montesilvano'], nome: 'Notti di jazz', testo: 'C’è il festival. Un contrabbassista ha chiesto un angolo dove aspettare il suo turno.', scelte: [
    c('L’angolo, e una cena', 'Ha suonato mezz’ora tra i tavoli, piano. Nessuno ha chiesto il conto.', { cassa: 60, nota: 11, gente: [1.25, 2] }),
    c('Servizio fino a tardi', 'Cena dopo il concerto per ottanta. Il piatto del giorno era «quello che resta».', { cassa: 290, umore: -7 })] },
  { id: 'andrea', tono: 'festa', data: [6, 8, 9], dove: ['Pescara'], nome: 'La processione in mare', testo: 'Per Sant’Andrea le barche escono in fila con la statua a bordo. Dal lungofiume si sente la banda.', scelte: [
    c('Fritto da passeggio', 'Hai finito i cartocci e poi hai usato gli spartiti della banda, con permesso.', { cassa: 230, gente: [1.35, 1] }),
    c('Offri il pranzo ai pescatori', 'Il giorno dopo hai trovato una cassa di pesce davanti alla porta.', { cassa: -60, scorte: { pesce: 45 }, rep: .1 })] },
  { id: 'ferragosto', tono: 'festa', data: [7, 5, 5], nome: 'Ferragosto', testo: 'Fuori ci sono trentasei gradi. Dentro qualcuno ha chiesto se si può mangiare con i piedi nell’acqua.', scelte: [
    c('Bacinelle sotto i tavoli', 'È stata la tua idea migliore. Hai asciugato fino a mezzanotte.', { cassa: 150, rep: .14, nota: 8 }),
    c('Menù freddo e serrande a metà', 'Penombra, anguria e un ventilatore che faceva del suo meglio.', { cassa: 110, umore: 4 })] },
  { id: 'sandomenico', tono: 'festa', data: [7, 7, 8], dove: ['Villalago'], nome: 'San Domenico a Villalago', testo: 'Sono arrivati i pellegrini a piedi da Fornelli, con le scarpe in mano. La banda è già in piazza.', scelte: [
    c('Tavolata per i pellegrini', 'Hanno cantato. Poi hanno dormito seduti, tutti nella stessa posizione.', { cassa: -50, rep: .2, nota: 8 }),
    c('Banchetto in piazza', 'Hai venduto tutto, compreso il banchetto.', { cassa: 280, gente: [1.4, 1] })] },
  { id: 'perdonanza', tono: 'festa', data: [7, 9, 10], dove: ["L'Aquila"], nome: 'La Perdonanza', testo: 'Si apre la Porta Santa di Collemaggio e la città si riempie di mantelli e di scarpe comode.', scelte: [
    c('Cena in costume', 'Un armigero ha chiesto il bancomat. Gliel’hai indicato con la lancia.', { cassa: 240, gente: [1.4, 2] }),
    c('Perdona un debito', 'Quello del caffè del mese scorso. Ha pianto, era un caffè.', { rep: .15, umore: 5 })] },
  { id: 'vendemmia', tono: 'stagione', data: [8, 5, 8], nome: 'Tempo di vendemmia', testo: 'Un piccolo produttore di Montepulciano cerca mani per due giorni. In cambio, bottiglie.', scelte: [
    c('Manda la squadra', 'Sono tornati viola fino ai gomiti e di ottimo umore.', { umore: 12, scorte: { bevande: 60 }, gente: [.8, 1] }),
    c('Compra il vino e basta', 'Buono, onesto, etichetta storta. Va a ruba.', { cassa: -70, scorte: { bevande: 50 }, nota: 3 })] },
  { id: 'castagne', tono: 'stagione', data: [9, 4, 9], nome: 'Odore di castagne', testo: 'Un signore con un secchio ti offre castagne del suo bosco. Sono lucidissime.', scelte: [
    c('Compra tutto il secchio', 'Dolce di castagne per una settimana. Nessuna lamentela.', { cassa: -35, scorte: { dolci: 30, frutta: 20 }, nota: 4 }),
    c('Caldarroste fuori dalla porta', 'La fila si è formata da sola, seguendo il naso.', { cassa: 120, nota: 6 })] },
  { id: 'novello', tono: 'stagione', data: [10, 3, 5], nome: 'San Martino', testo: 'Per San Martino ogni mosto diventa vino. Il vicino vuole aprire la sua damigiana proprio qui.', scelte: [
    c('Volentieri, con le ferratelle', 'Il vino era discreto. Le ferratelle hanno salvato la sua reputazione.', { nota: 6, rep: .07, cassa: 70 }),
    c('Prima lo assaggi tu', 'Hai consigliato, con tatto, di condirci l’insalata.', { umore: 5, rep: .04 })] },
  { id: 'neve', tono: 'stagione', meteo: 'neve', nome: 'Nevica forte', testo: 'La strada è bianca e il pullman è fermo qui davanti. Dal finestrino vi guardano in ventitré.', scelte: [
    c('Aprite la porta, entrate tutti', 'Tre ore, ventitré minestre, un torneo di briscola. L’autista ha vinto.', { cassa: 240, rep: .15, umore: -3 }),
    c('Porta bevande calde al pullman', 'Hanno applaudito dai finestrini appannati, a guanti.', { cassa: 40, nota: 8, umore: 5 })] },
  { id: 'fiori', tono: 'stagione', mesi: [2, 3, 4], nome: 'La fioraia di passaggio', testo: 'Una signora con un’Ape piena di ranuncoli ha finito la benzina davanti a {locale}.', scelte: [
    c('Compra fiori per i tavoli', 'La sala sembrava più grande. I clienti parlavano più piano.', { cassa: -45, rep: .1, nota: 4 }),
    c('Aiutala a spingere', 'In salita, chiaramente. Ti ha lasciato un vaso che non smette di fiorire.', { umore: 6, rep: .05 })] },
  { id: 'zaff', tono: 'stagione', data: [9, 1, 5], nome: 'I crochi di Navelli', testo: 'Si raccolgono i fiori dello zafferano, all’alba, prima che si aprano. Cercano due mani in più.', scelte: [
    c('Vai anche tu', 'Hai le dita gialle e un vasetto minuscolo che vale quanto il locale.', { ricetta: 'zafferano', umore: 6 }),
    c('Compra un vasetto', 'Lo tieni in cassaforte, accanto alla cassa vera.', { cassa: -60, ricetta: 'miele', nota: 3 })] },

  // imprevisti
  { id: 'frigo', tono: 'imprevisto', nome: 'Il frigorifero tace', testo: 'Quando il frigo smette di ronzare ci si accorge di quanto ronzava. Dentro ci sono le scorte fresche.', scelte: [
    c('Chiama subito il tecnico', 'È arrivato in venti minuti e ha tolto un tappo di sughero dal motore. Nessuno sa niente.', { cassa: -140 }),
    c('Cucina tutto e invita la via', 'Una cena a offerta libera. Il frigo è ripartito da solo durante il dolce.', { cassa: -20, scorte: { carne: -20, pesce: -20, latticini: -15 }, rep: .16, nota: 8 }),
    c('Prova a dargli un colpetto', 'Ha funzionato. Ora però ronza in un’altra tonalità.', {}, [.45, 'Il colpetto ha peggiorato le cose. Il tecnico ha detto soltanto «eh».', { cassa: -210 }])] },
  { id: 'ispezione', tono: 'imprevisto', nome: 'Un controllo in cucina', testo: 'Una persona con una cartellina e scarpe molto pulite chiede di vedere la cucina.', scelte: [
    c('Prego, si accomodi', 'Ha annuito quattro volte. Alla quinta ha chiesto se c’era posto per pranzo.', { rep: .1, nota: 4 }, [.25, 'Tutto bene, tranne un’etichetta. Hai pagato e riscritto tutte le etichette a mano.', { cassa: -110 }]),
    c('Cinque minuti per riordinare', 'Cinque minuti sono diventati dodici, ma la dispensa non è mai stata così bella.', { umore: -5, rep: .04 })] },
  { id: 'tubo', tono: 'imprevisto', nome: 'Piove dal soffitto', testo: 'Una goccia. Poi un’altra. Cadono esattamente nel bicchiere del tavolo due, che per ora non protesta.', scelte: [
    c('Idraulico, subito', 'Ha fischiettato tutto il tempo e ha fatto un lavoro perfetto.', { cassa: -170 }),
    c('Secchi e buon umore', 'I bambini hanno contato le gocce. Il giorno dopo hai chiamato l’idraulico lo stesso.', { cassa: -190, rep: .08, nota: 4 })] },
  { id: 'corrente', tono: 'imprevisto', nome: 'Va via la luce', testo: 'Buio in tutta la via. Per un secondo tacciono tutti, poi qualcuno ride.', scelte: [
    c('Candele e piatti freddi', 'Quando la luce è tornata hanno fatto «oh» di delusione.', { rep: .15, nota: 5, cassa: -20 }),
    c('Chiudi prima', 'Tutti a casa con la torcia del telefono, in fila come lucciole.', { umore: 7, gente: [.75, 1] })] },
  { id: 'fornitore', tono: 'imprevisto', nome: 'Il furgone sbagliato', testo: 'Ti hanno consegnato trecento limoni. Ne avevi chiesti tre.', scelte: [
    c('Tienili e inventa qualcosa', 'Limonata, marmellata, limoni sui tavoli. Per una settimana avete tutti profumato di buono.', { scorte: { frutta: 60 }, cassa: -30, nota: 6 }),
    c('Rimandali indietro', 'Il corriere li ha ricontati uno a uno. Ne mancava uno: ce l’aveva Claude.', { umore: 3 })] },
  { id: 'concorrente', tono: 'imprevisto', nome: 'Apre un locale di fronte', testo: 'Insegna nuova, tutto bianco, un piatto solo in menù che si chiama «Assenza».', scelte: [
    c('Vai a fare gli auguri', 'È una ragazza nervosa e simpatica. Vi scambiate il sale e i clienti.', { rep: .08, nota: 5 }),
    c('Sconti per una settimana', 'La gente è venuta da te. Poi, sazia, è andata a vedere «Assenza».', { cassa: -90, gente: [1.25, 3] }),
    c('Fai finta di niente', 'Per qualche giorno avete avuto più silenzio.', { gente: [.85, 2] })] },
  { id: 'malato', tono: 'imprevisto', staff: true, nome: '{staff} ha la febbre', testo: '{staff} si è presentat[o|a] con due sciarpe e il naso rosso. Dice di stare benissimo. Lo dice alla porta sbagliata.', scelte: [
    c('A casa, con il brodo', 'Il brodo è arrivato caldo. Il biglietto di ringraziamento è arrivato il giorno dopo.', { umoreStaff: 18, gente: [.9, 1] }),
    c('Lavori leggeri alla cassa', 'Ha starnutito a ogni resto. I clienti hanno detto «salute» trentuno volte.', { umoreStaff: -8 })] },
  { id: 'aumento', tono: 'imprevisto', staff: true, nome: '{staff} vuole parlarti', testo: '{staff} ti chiede un minuto. Ha preparato un discorso e lo ha scritto sulla mano.', scelte: [
    c('Un premio, adesso', 'Il discorso era più lungo, ma si è fermat[o|a] alla seconda riga e ti ha abbracciato.', { cassa: -120, umoreStaff: 25 }),
    c('Ascolta, e un giorno libero', 'Voleva solo dirti che è stanc[o|a]. Capita di dirlo male.', { umoreStaff: 14, gente: [.93, 1] }),
    c('Ne parliamo più avanti', 'Ha annuito. Poi si è lavat[o|a] la mano a lungo.', { umoreStaff: -14 })] },
  { id: 'multa', tono: 'imprevisto', nome: 'I tavolini fuori', testo: 'Un tavolino sporge di undici centimetri sul marciapiede. Il vigile ha un metro molto nuovo.', scelte: [
    c('Paga e sposta il tavolino', 'Il vigile ha misurato di nuovo. Era fiero di voi.', { cassa: -75 }),
    c('Offrigli un caffè e sposta', 'Ha accettato il caffè, l’ha pagato e ti ha lasciato la multa. Uomo integro.', { cassa: -72, rep: .03 })] },

  // buffi
  { id: 'piccione', tono: 'buffo', nome: 'Un piccione al tavolo tre', testo: 'È entrato a piedi, ha scelto il tavolo tre e guarda il menù. Claude lo guarda.', scelte: [
    c('Portagli due briciole', 'Ha mangiato, ha fatto un giro della sala ed è uscito dalla porta. Educatissimo.', { nota: 5, rep: .04 }),
    c('Accompagnalo fuori', 'È tornato con un amico. Poi se ne sono andati, offesi in due.', { umore: 4 }),
    c('Ci pensa Claude', 'Si sono fissati per quaranta minuti. Poi si sono addormentati, tutti e due.', { nota: 7, umore: 6 })] },
  { id: 'claudefoto', tono: 'buffo', nome: 'Claude è famoso', testo: 'Qualcuno ha fotografato il gatto che dorme nella cesta del pane. La foto ha fatto il giro della regione.', scelte: [
    c('Mettilo sull’insegna', 'Ora la gente entra e chiede di lui. Lui riceve su appuntamento.', { cassa: -50, nota: 14, gente: [1.2, 3] }),
    c('Lascialo dormire', 'Ha dormito. È la cosa che gli riesce meglio.', { umore: 8 })] },
  { id: 'anello', tono: 'buffo', nome: 'L’anello nel dolce', testo: 'Un ragazzo ti chiede di nascondere un anello nel dolce. È pallido e ripete «quello al tavolo cinque».', scelte: [
    c('Certo, tavolo cinque', 'Ha detto sì. Anche il tavolo quattro, per l’emozione.', { nota: 9, rep: .1 }, [.35, 'L’hai dato al tavolo sei. Una signora di settant’anni ha detto sì. Poi vi siete chiariti, con molto spumante.', { nota: 13, cassa: -40 }]),
    c('Meglio portarlo a parte', 'Prudente. Lei ha detto sì, e nessuno ha perso un dente.', { rep: .1 })] },
  { id: 'critico', tono: 'buffo', nome: 'Il critico in incognito', testo: 'Baffi finti, cappello, taccuino. Ha annusato la forchetta. Tutti sanno che è un critico tranne lui.', scelte: [
    c('Servizio normale', 'Ha scritto: «Finalmente qualcuno che non mi ha riconosciuto».', { rep: .18, nota: 7 }),
    c('Porta tutto il menù', 'I baffi si sono staccati al terzo piatto. Li ha rimessi al contrario e ha continuato.', { cassa: -60, rep: .12, nota: 11 })] },
  { id: 'coro', tono: 'buffo', nome: 'Un coro di quaranta persone', testo: 'Entrano in ordine di altezza. Hanno cantato altrove e adesso hanno fame, in quattro voci.', scelte: [
    c('Uniamo i tavoli', 'Hanno chiesto il sale in armonia. I bassi sono stati gli ultimi ad andarsene.', { cassa: 320, umore: -5, nota: 5 }),
    c('Cena in cambio di due canti', 'Al secondo canto è entrata gente dalla strada e si è seduta per terra.', { cassa: 60, rep: .16, nota: 9 })] },
  { id: 'cinema', tono: 'buffo', nome: 'Girano un film', testo: 'Una troupe vuole girare una scena qui. La scena: un uomo mangia e capisce qualcosa.', scelte: [
    c('Va bene, e fai la comparsa', 'Ventisei prove. Tu eri di spalle, ma con molta presenza.', { cassa: 200, nota: 10, gente: [.8, 1] }),
    c('Solo se il piatto è vero', 'L’attore ha capito qualcosa per davvero. Hanno tenuto quella.', { rep: .15, cassa: 90, nota: 6 })] },
  { id: 'telefono', tono: 'buffo', nome: 'Il telefono del tavolo due', testo: 'Qualcuno ha dimenticato il telefono. Suona. Sul display c’è scritto «Mamma (non rispondere)».', scelte: [
    c('Rispondi', 'Avete parlato venti minuti. Adesso ha chiamato per prenotare domenica, in otto.', { cassa: 130, rep: .08 }),
    c('Mettilo da parte', 'È tornato di corsa, ha guardato le undici chiamate e si è seduto un momento.', { rep: .06 })] },
  { id: 'gara', tono: 'buffo', nome: 'La sfida', testo: 'Due clienti sostengono entrambi di saper mangiare più di chiunque. Si guardano. La sala fa cerchio.', scelte: [
    c('Accetta la sfida, offri tu', 'Ha vinto una signora minuta che stava solo passando.', { cassa: -55, nota: 11 }),
    c('Proponi una gara a chi mastica piano', 'La più silenziosa della storia. È finita il giorno dopo.', { rep: .1, umore: 5 })] },
  { id: 'cane', tono: 'buffo', nome: 'Un cane aspetta', testo: 'È seduto davanti alla porta da un’ora. Ha un collare con scritto «Torno da solo».', scelte: [
    c('Una ciotola d’acqua', 'Ha bevuto, ha salutato Claude con distacco ed è tornato da solo.', { rep: .06, umore: 5 }),
    c('Accompagnalo a casa', 'Abitava lì accanto. Il padrone ti ha regalato una dozzina di uova.', { scorte: { uova: 24 }, rep: .05 })] },
  { id: 'poeta', tono: 'buffo', nome: 'Paga con una poesia', testo: 'Un signore ha finito di mangiare, si è alzato e ha detto che non ha soldi ma ha undici versi.', scelte: [
    c('Va bene, leggila', 'Parlava del tuo sugo. Al nono verso la cucina si è fermata.', { rep: .12, umore: 7, cassa: -15 }),
    c('Lavi i piatti, poi la leggi', 'Bravo in tutte e due le cose, a dire il vero.', { umore: 6, nota: 4 })] },
  { id: 'nonne', tono: 'buffo', nome: 'La commissione delle nonne', testo: 'Quattro signore con le borse sulle ginocchia vogliono «solo assaggiare». Una ha portato la sua forchetta.', scelte: [
    c('Fai assaggiare tutto', 'Verdetto: «Si può mangiare». Ti hanno spiegato che è il massimo.', { cassa: -40, rep: .14, ricetta: true }),
    c('Chiedi consiglio in cucina', 'Hanno preso il comando per un’ora. Il sugo adesso è un’altra cosa.', { ricetta: true, umore: -4, rep: .06 })] },
  { id: 'scuola', tono: 'buffo', nome: 'Una classe in gita', testo: 'Ventidue bambini e una maestra con gli occhi di chi ha contato molte volte fino a ventidue.', scelte: [
    c('Fagli impastare qualcosa', 'Farina ovunque, anche in posti nuovi. La maestra ha bevuto un caffè da seduta.', { cassa: 90, nota: 8, umore: 3 }),
    c('Merenda veloce e saluti', 'Ne avevano lasciato uno. È tornata a prenderlo quasi subito.', { cassa: 120 })] },
  { id: 'vicina', tono: 'buffo', nome: 'La vicina del piano di sopra', testo: 'È scesa in vestaglia. Dice che il profumo le entra in casa e che così non si può andare avanti senza un piatto.', scelte: [
    c('Un cestino con la corda', 'Ora cala il cestino dalla finestra ogni sera. A Natale, dentro, c’era un maglione.', { rep: .1, nota: 5, cassa: -10 }),
    c('Un tavolo fisso per lei', 'Scende in vestaglia. Elegante, però.', { cassa: 60, nota: 4 })] },
  { id: 'ricetta', tono: 'buffo', nome: 'Un biglietto nella cassetta', testo: 'Senza firma. Dice: «Provala così, e poi mi dici». Sotto c’è una ricetta scritta fitta fitta.', scelte: [
    c('Provala stasera', 'Funziona. Hai appeso un cartello in vetrina con scritto «Avevi ragione».', { ricetta: true }),
    c('Falla assaggiare alla squadra', 'Discussione accesa, pentola vuota.', { ricetta: true, umore: 5, cassa: -15 })] },
];
const CRISI = { id: 'crisi', tono: 'imprevisto', nome: 'La cassa è vuota', testo: 'Succede anche ai locali buoni. Claude si è seduto sul registro dei conti e non ha intenzione di spostarsi. Da dove si riparte?', scelte: [
  c('Un prestito dalla nonna', 'Ha contato i soldi due volte e ha aggiunto le uova. Li restituirai un po’ ogni sera.', { prestito: 1500 }),
  c('Una cena di quartiere', 'Ognuno ha portato una sedia e un’offerta. Si riparte da qui, con le gambe più solide.', { portaA: 600, nota: 6, rep: .1 }),
  c('Giorni leggeri: pochi piatti, poche spese', 'Niente affitto per tre sere, il padrone di casa ha capito. Respira.', { portaA: 350, tregua: 3 })] };

// ---------- recensioni ----------
const AUTORI = ['Marta P.', 'Il Conte', 'Giulia e Sandro', 'nonno.piero', 'Tania', 'Luca B.', 'Una di passaggio', 'Famiglia Rosati', 'Andrea V.', 'Ciclista stanco', 'Paola', 'dott. Neri', 'Tavolo 7', 'Emanuele', 'Rita', 'Due di Bologna', 'Sofia', 'Il signor Aldo', 'mangio_piano', 'Veronica'];
const FRASI = {
  alto: ['{piatto}: ho smesso di parlare a metà frase.', 'Siamo entrati per caso e ci siamo alzati due ore dopo.', '{piatto} come lo faceva mia zia, che però non lo dava a nessuno.', 'Mi hanno chiamato per nome al secondo caffè.', 'Ho chiesto la ricetta. Hanno sorriso. Tornerò a chiedere.', 'Un posto dove ti accorgi che avevi fretta.'],
  medio: ['{piatto} buono. Ci ripasso.', 'Tutto giusto, niente di più, niente di meno.', 'Si sta bene. La prossima volta provo altro.', 'Gentili. Porzione onesta.'],
  basso: ['{piatto} mi ha lasciato con delle domande.', 'Forse era una giornata storta. Capita.', 'Ci credevo di più.'],
  attesa: ['Bravi, ma ho avuto il tempo di leggere anche gli ingredienti dell’acqua.', 'Si aspetta un po’. Portatevi qualcuno con cui parlare.'],
  prezzo: ['Buono, ma il conto mi ha guardato negli occhi.', 'Prezzi un po’ alti per la zona.'],
  affare: ['Ho pagato e ho chiesto se si erano sbagliati.', 'Mangiato benissimo spendendo poco.'],
  bello: ['Il posto è bello da starci anche a stomaco pieno.', 'Volevo portarmi via le lampade.'],
  gatto: ['Il gatto arancione ha approvato la mia scelta.', 'Cinque stelle al gatto, il resto segue.', 'Claude mi ha dormito sul cappotto. Ho aspettato.'],
  pioggia: ['Pioveva forte e dentro si stava come in una tasca.'],
  neve: ['Fuori la neve, dentro {piatto}. Fine della recensione.'],
};
const CONSIGLI = [
  'Se un piatto sta per diventare perfetto, il cerchio entra nella parte dorata. Tocca in quel momento.',
  'Gli abituali tornano per il cibo, ma restano per le chiacchiere. Quando sono al bancone, ascoltali.',
  'Quando hai un cuoco e qualcuno in sala, puoi lasciare il bancone a loro. Io resto comunque.',
  'I prezzi bassi portano gente, quelli giusti portano gente che torna.',
  'Con la pioggia vogliono cose calde. Io voglio il termosifone.',
  'La roba fresca non dura. Meglio comprarne poca e spesso.',
  'Il tema dell’arredo piace di più se i pezzi vanno d’accordo tra loro.',
  'Una squadra riposata sbaglia meno. Vale anche per chi comanda.',
];
const TRAGUARDI = [
  { id: 'primo', nome: 'Il primo piatto', testo: 'Servi un cliente con le tue mani', premio: 50 },
  { id: 'perfetti', nome: 'Mano ferma', testo: 'Dieci piatti perfetti', premio: 120 },
  { id: 'cento', nome: 'Cento clienti', testo: 'Servi cento clienti in tutto', premio: 150 },
  { id: 'squadra', nome: 'Non più da solo', testo: 'Prendi qualcuno in squadra', premio: 100 },
  { id: 'delega', nome: 'Le mani in tasca', testo: 'Lascia il bancone alla squadra', premio: 80 },
  { id: 'amico', nome: 'Il solito?', testo: 'Ascolta tutta la storia di un abituale', premio: 250 },
  { id: 'quattro', nome: 'Si parla di te', testo: 'Porta un locale a 4 stelle', premio: 300 },
  { id: 'ricette', nome: 'Quaderno pieno', testo: 'Conosci venti ricette', premio: 300 },
  { id: 'secondo', nome: 'E sono due', testo: 'Apri il secondo locale', premio: 500 },
  { id: 'misto', nome: 'Mescolare le carte', testo: 'Metti due cucine nello stesso locale', premio: 200 },
  { id: 'mare', nome: 'Aria di mare', testo: 'Apri un locale sulla costa', premio: 300 },
  { id: 'monte', nome: 'Aria di montagna', testo: 'Apri un locale nell’Aquilano', premio: 300 },
  { id: 'mille', nome: 'Mille clienti', testo: 'Servi mille clienti in tutto', premio: 700 },
  { id: 'cinque', nome: 'Una piccola catena', testo: 'Cinque locali aperti', premio: 1500 },
  { id: 'gatto', nome: 'Il preferito di Claude', testo: 'Accarezza Claude cinquanta volte', premio: 111 },
  { id: 'tuttiamici', nome: 'Una tavola lunga', testo: 'Ascolta le storie di tutti gli abituali', premio: 3000 },
];

G.STORIE = { ABITUALI, NOMI, COGNOMI, PREGI, DIFETTI, STORIE_STAFF, EVENTI, CRISI, AUTORI, FRASI, CONSIGLI, TRAGUARDI };
})(globalThis);
