// Regole per Regola segreta: # gruppo, poi regola|entrano|non entrano. Aggiungere solo in fondo ai gruppi.
const REG = `
# Lettere e suoni
Solo parole con una doppia|gatto, palla, tetto|cane, sedia, luna
Solo parole che iniziano per vocale|ape, isola, uovo|cane, treno, pane
Solo parole che finiscono per A|casa, luna, scarpa|gatto, neve, tè
Solo parole di quattro lettere|naso, pane, luna|gatto, tetto, re
Solo parole con la lettera R|treno, mare, porta|gatto, luna, cane
Solo parole senza la lettera O|luna, neve, scarpa|gatto, sole, topo
Solo parole che iniziano e finiscono con la stessa lettera|ala, oro, osso|gatto, casa, sole
Solo parole con più di otto lettere|cioccolato, coccodrillo, astronave|gatto, luna, treno
Solo parole con la Z|pizza, zucchero, pozzo|gatto, treno, mare
Solo parole con l'accento sull'ultima lettera|caffè, città, tribù|gatto, treno, mare
Solo parole con tre A o più|banana, patata, salamandra|cane, treno, gelato
Solo parole con la H|chiave, occhio, ghiro|gatto, sedia, luna
Solo parole di due sillabe|gatto, luna, treno|banana, re, telefono
Solo parole con la Q|quadro, acqua, cinque|gatto, cuoco, luna
Solo parole con dentro un'altra parola|castello, sottopassaggio, mandorla|re, tè, gru
Solo parole che si leggono anche al contrario|osso, anna, ala|gatto, treno, mare
Solo parole con la GN|ragno, montagna, sogno|gatto, treno, pane
Solo parole con SC|pesce, sciarpa, scuola|gatto, treno, pane
Solo parole al plurale|gatti, scarpe, nuvole|gatto, scarpa, nuvola
Solo parole al femminile|sedia, luna, forchetta|tavolo, sole, coltello
Solo parole con tutte le vocali uguali|banana, sette, cocco|gatto, treno, luna
Solo parole che iniziano per S|sole, scarpa, sedia|gatto, luna, treno
Solo parole che iniziano per C|casa, cuore, cinema|gatto, luna, treno
Solo parole che contengono un numero|treno, seicento, ottone|gatto, casa, luna
Solo parole composte|cavatappi, portafoglio, arcobaleno|gatto, treno, sedia
Solo parole straniere che usiamo in italiano|computer, bar, weekend|gatto, sedia, forchetta
Solo verbi|mangiare, correre, dormire|gatto, rosso, forchetta
Solo aggettivi|alto, rosso, simpatico|gatto, correre, forchetta
Solo diminutivi|gattino, casetta, librino|gatto, casa, libro
Solo parole con meno di tre lettere diverse|mamma, osso, oro|gatto, treno, casa
# Com'è fatto
Solo cose tonde|palla, arancia, moneta|libro, letto, ombrello
Solo cose rosse|pomodoro, semaforo, cuore|banana, mare, neve
Solo cose verdi|rana, insalata, prato|neve, banana, carbone
Solo cose bianche|latte, neve, sale|carbone, sangue, erba
Solo cose gialle|limone, sole, banana|carbone, latte, rana
Solo cose nere|carbone, liquirizia, pipistrello|latte, limone, rana
Solo cose fredde|gelato, neve, frigorifero|forno, sole, tè
Solo cose calde|forno, sole, zuppa|neve, gelato, ghiaccio
Solo cose morbide|cuscino, gatto, pane fresco|sasso, coltello, tavolo
Solo cose che pungono|cactus, ago, riccio|cuscino, sapone, uovo
Solo cose di metallo|chiave, forchetta, ancora|libro, pane, tenda
Solo cose di carta|libro, biglietto, aquilone|chiave, pentola, mela
Solo cose di vetro|bottiglia, finestra, lampadina|scarpa, pane, martello
Solo cose di legno|matita, sedia, violino|chiave, nuvola, calza
Solo cose bagnate|mare, spugna, rana|deserto, libro, forno
Solo cose lunghe e strette|spaghetto, matita, serpente|palla, uovo, pizza
Solo cose col buco|ciambella, anello, ago|sasso, libro, uovo
Solo cose col manico|padella, ombrello, valigia|palla, cuscino, pietra
Solo cose con le gambe|tavolo, cane, ballerina|serpente, libro, pesce
Solo cose con i denti|squalo, pettine, sega|gallina, cuscino, ruota
Solo cose con le ali|aereo, farfalla, angelo|cane, treno, sasso
Solo cose con le ruote|treno, monopattino, valigia|barca, cavallo, slitta
Solo cose con un tappo|bottiglia, vasca, penna|sedia, cane, pane
Solo cose con i tasti|pianoforte, telecomando, computer|flauto, sedia, pane
Solo cose a strisce|zebra, materasso, tigre|neve, pomodoro, gatto nero
Solo cose trasparenti|acqua, vetro, medusa|latte, legno, sasso
Solo cose che profumano|rosa, sapone, caffè|sasso, chiodo, calza sporca
Solo cose che puzzano|spazzatura, gorgonzola, calza sporca|rosa, sapone, pane
Solo cose più piccole di un pugno|moneta, noce, anello|valigia, cane, ruota
Solo cose più grandi di una casa|montagna, nave, stadio|cane, sedia, moto
Solo cose che pesano meno di una mela|piuma, moneta, foglio|cavallo, sedia, anguria
Solo cose lisce|vetro, uovo, delfino|corteccia, riccio, ghiaia
Solo cose fragili|bicchiere, uovo, specchio|martello, sasso, gomma
Solo cose elastiche|gomma, molla, trampolino|sasso, vetro, legno
Solo cose che si vedono solo di notte|stelle, lucciole, gufo|sole, arcobaleno, gallo
Solo cose vuote dentro|palloncino, tamburo, scatola|sasso, mattone, mela
# A che serve
Solo cose che si mangiano|pane, mela, pizza|sedia, treno, gatto
Solo cose che si bevono|latte, tè, vino|pane, sasso, sedia
Solo cose che si mangiano con le mani|pizza, panino, uva|minestra, risotto, tè
Solo cose che si indossano|cappello, scarpa, anello|sedia, pane, treno
Solo cose che si trovano in cucina|padella, forno, sale|letto, vasca, albero
Solo cose che si trovano in bagno|spazzolino, vasca, sapone|padella, letto, albero
Solo cose che si trovano in camera da letto|cuscino, armadio, comodino|forno, vasca, albero
Solo cose che vanno a corrente|frigorifero, phon, lampada|cucchiaio, cane, sasso
Solo cose che fanno rumore|tamburo, tuono, martello pneumatico|nuvola, cuscino, ombra
Solo cose che si aprono|porta, ombrello, bocca|sasso, forchetta, chiodo
Solo cose che si accendono|candela, televisione, forno|sasso, cucchiaio, prato
Solo cose che si piegano|ombrello, camicia, giornale|sasso, bicchiere, mattone
Solo cose che si tagliano|pane, capelli, erba|acqua, luce, aria
Solo cose che si possono rompere|vetro, cuore, record|acqua, aria, nebbia
Solo cose che si lanciano|palla, dado, bouquet|casa, divano, lago
Solo cose che si leggono|libro, giornale, cartello|pane, sasso, sedia
Solo cose che si lavano|piatto, macchina, mano|nuvola, carta, fumo
Solo cose che si gonfiano|palloncino, gomma, materassino|sasso, tavolo, chiave
Solo cose che scadono|latte, patente, abbonamento|sasso, amicizia, montagna
Solo cose che si regalano|fiori, profumo, libro|spazzatura, multa, sasso
Solo cose che si perdono spesso|chiavi, calzini, pazienza|casa, frigorifero, divano
Solo cose che si comprano in farmacia|cerotto, sciroppo, termometro|pane, chiodo, gonna
Solo cose che si trovano al mare|sabbia, ombrellone, granchio|neve, scrivania, trattore
Solo cose che si trovano in montagna|neve, sci, stambecco|sabbia, ombrellone, delfino
Solo cose che si trovano a scuola|gesso, zaino, maestra|letto, padella, balena
Solo cose che si trovano in ospedale|barella, siringa, dottore|ombrellone, padella, trattore
Solo cose che si trovano in cielo|nuvola, aereo, luna|talpa, tavolo, barca
Solo cose che si trovano sottoterra|talpa, metropolitana, carota|nuvola, aereo, nido
Solo cose che si trovano in un castello|fossato, re, torre|frigorifero, semaforo, gommone
Solo cose che si trovano in borsa|chiavi, portafoglio, fazzoletti|frigorifero, cavallo, albero
Solo cose che si trovano in macchina|volante, sedile, clacson|letto, forno, albero
Solo cose che galleggiano|barca, papera di gomma, sughero|sasso, chiave, moneta
Solo cose che si usano quando piove|ombrello, stivali, tergicristallo|occhiali da sole, ventaglio, sci
Solo cose che servono a pulire|scopa, spugna, sapone|forchetta, letto, libro
Solo cose che servono per scrivere|penna, gesso, tastiera|cucchiaio, scarpa, letto
Solo cose che si usano in due|altalena basculante, tandem, scacchi|spazzolino, casco, cerotto
Solo cose da neonati|biberon, culla, ciuccio|birra, patente, cravatta
Solo cose di Natale|albero, presepe, panettone|ombrellone, zucca, colomba
Solo cose che costano più di mille euro|macchina, casa, diamante|pane, penna, calzino
Solo cose gratis|abbraccio, aria, tramonto|biglietto, scarpa, pizza
# Chi è
Solo animali|gatto, balena, formica|sedia, rosa, treno
Solo animali con quattro zampe|cane, mucca, rana|gallina, pesce, ragno
Solo animali che volano|aquila, ape, pipistrello|gallina, cane, pesce
Solo animali che vivono in acqua|pesce, delfino, polpo|cane, aquila, talpa
Solo animali della fattoria|mucca, gallina, maiale|leone, squalo, panda
Solo animali più grandi di te|elefante, cavallo, balena|gatto, gallina, topo
Solo animali che mordono|squalo, cane, vipera|lumaca, farfalla, gallina
Solo animali con le corna|cervo, toro, capra|cavallo, cane, maiale
Solo animali bianchi e neri|zebra, panda, pinguino|leone, rana, volpe
Solo animali che fanno le uova|gallina, tartaruga, serpente|mucca, balena, cane
Solo mestieri|cuoco, pilota, maestra|gatto, sedia, luna
Solo mestieri con la divisa|poliziotto, pompiere, hostess|pittore, scrittore, contadino
Solo persone famose vive|cantanti e attori di oggi|Napoleone, Dante, Mozart
Solo persone del passato|Napoleone, Dante, Cleopatra|cantanti e attori di oggi
Solo personaggi inventati|Pinocchio, Batman, Biancaneve|Napoleone, Dante, Einstein
Solo personaggi dei cartoni|Topolino, Shrek, Bart Simpson|Garibaldi, Mozart, Sherlock Holmes
Solo gente con la barba|Babbo Natale, Garibaldi, Mosè|Biancaneve, neonato, Topolino
Solo gente con la corona|re, regina, miss Italia|cuoco, pilota, tennista
Solo nomi di persona|Anna, Luca, Giulia|gatto, Roma, sedia
Solo parenti|zio, nonna, cugino|amico, vicino, collega
Solo supereroi|Batman, Superman, Hulk|Pinocchio, Napoleone, Topolino
Solo cose che hanno paura del gatto|topo, canarino, pesce rosso|leone, sasso, elefante
Solo gente che lavora di notte|panettiere, guardiano, fornaio|maestra, bagnino, postino
Solo cose vive|albero, cane, fungo|sasso, robot, nuvola
Solo cose che nascono da un seme|quercia, girasole, zucca|gatto, sasso, fungo
# Luoghi e mondo
Solo città italiane|Roma, Napoli, Bari|Parigi, Francia, mare
Solo città di mare|Napoli, Genova, Barcellona|Milano, Madrid, Torino
Solo capitali|Roma, Parigi, Tokyo|Milano, New York, Barcellona
Solo paesi del mondo|Francia, Giappone, Brasile|Roma, Europa, Sardegna
Solo isole|Sicilia, Islanda, Capri|Milano, Toscana, Francia
Solo cose italiane|pizza, Colosseo, gondola|sushi, Tour Eiffel, tacos
Solo cose americane|hamburger, Hollywood, rodeo|pizza, sushi, gondola
Solo posti dove si fa silenzio|biblioteca, chiesa, cinema|stadio, mercato, discoteca
Solo posti dove si paga per entrare|museo, cinema, zoo|spiaggia libera, parco, chiesa
Solo posti dove si fa la fila|posta, supermercato, aeroporto|bosco, casa, prato
Solo posti dove si va in due|ristorante romantico, terme, cinema|dentista, ufficio, sala operatoria
Solo posti con tanta acqua|piscina, mare, fontana|deserto, biblioteca, garage
Solo posti dove si dorme|albergo, tenda, ospedale|ufficio, stadio, supermercato
Solo cose della natura|montagna, pioggia, albero|treno, sedia, telefono
Solo cose fatte dall'uomo|ponte, sedia, telefono|montagna, pioggia, gatto
Solo cose che c'erano nel Medioevo|spada, pane, cavallo|telefono, treno, plastica
Solo cose inventate da poco|smartphone, drone, monopattino elettrico|ruota, pane, spada
Solo cose che si vedono dal finestrino|campagna, mucche, cartelli|frigorifero, letto, tesoro
Solo cose dello spazio|luna, razzo, astronauta|cavallo, forno, treno
Solo mezzi di trasporto|treno, bici, elicottero|sedia, gatto, strada
# Per finta o per davvero
Solo cose che si sentono ma non si vedono|vento, musica, odore|sedia, luna, gatto
Solo cose che non si possono toccare|ombra, sogno, idea|sedia, gatto, acqua
Solo cose che non esistono|unicorno, fata, drago|cavallo, luna, medico
Solo sentimenti|gioia, rabbia, gelosia|sedia, corsa, pane
Solo cose che fanno paura|ragno, buio, temporale|cuscino, gelato, gattino
Solo cose che fanno ridere|solletico, barzelletta, clown|tasse, dentista, multa
Solo cose che fanno piangere|cipolla, film triste, addio|gelato, vacanza, vincita
Solo cose che si fanno in due|tango, tandem, matrimonio|sbadiglio, starnuto, solitario
Solo cose che si fanno di nascosto|spiare, copiare, mangiare la Nutella|applaudire, salutare, cantare
Solo cose che si fanno di domenica|dormire, partita, pranzo dalla nonna|scuola, ufficio, posta
Solo cose che capitano una volta sola|nascita, primo giorno di scuola, diciott'anni|colazione, starnuto, lunedì
Solo sport|calcio, nuoto, tennis|pianoforte, cucina, sonno
Solo sport con la palla|calcio, tennis, basket|nuoto, sci, ciclismo
Solo giochi|scacchi, nascondino, carte|libro, treno, forno
Solo film|Titanic, Shrek, Lo squalo|libri di ricette, canzoni, quadri
Solo canzoni|Volare, Azzurro, Bella ciao|Titanic, Shrek, Monna Lisa
Solo strumenti musicali|chitarra, tromba, violino|martello, radio, forchetta
Solo cose che hanno a che fare con l'amore|bacio, anello, San Valentino|trapano, multa, ragioniere
Solo cose che iniziano come il tuo nome|parole con la tua iniziale|parole con altre iniziali
Solo cose che piacciono a me|scegli tu, sinceramente|scegli tu, sinceramente
Solo cose che abbiamo in casa|quello che avete davvero|quello che non avete
Solo cose che l'altro sa fare|quello che l'altro sa fare davvero|quello che non sa fare
Solo cose che vorrei in regalo|i tuoi desideri veri|quello che non vorresti mai
Solo cose che abbiamo fatto insieme|i vostri ricordi|quello che non avete mai fatto
Solo cose che si vedono da qui|guarda intorno a te|quello che qui non c'è
`.trim().split('\n').reduce((o, r) => { if (r[0] === '#') o.gr.push(r.slice(2)); else { const [k, s, n] = r.split('|'); o.push({ k, s, n, g: o.gr.length - 1 }); } return o; }, Object.assign([], { gr: [] }));
// Regole che il telefono sa controllare da solo: [testo, funzione sulla parola senza accenti]
const voc = p => p.replace(/[^aeiou]/g, ''), diff = p => new Set(p).size;
const AUTO = [
  ['Ha una doppia', p => /(.)\1/.test(p)], ['Non ha doppie', p => !/(.)\1/.test(p)], ['Inizia per vocale', p => /^[aeiou]/.test(p)], ['Inizia per consonante', p => /^[^aeiou]/.test(p)],
  ['Ha un numero pari di lettere', p => p.length % 2 === 0], ['Ha un numero dispari di lettere', p => p.length % 2 === 1], ['Ha più di sette lettere', p => p.length > 7], ['Ha meno di sei lettere', p => p.length < 6], ['Ha esattamente cinque lettere', p => p.length === 5], ['Ha esattamente sei lettere', p => p.length === 6],
  ['Inizia e finisce con la stessa lettera', p => p[0] === p.at(-1)], ['Inizia e finisce per vocale', p => /^[aeiou].*[aeiou]$/.test(p)], ['Ha almeno tre vocali', p => voc(p).length >= 3], ['Ha solo due vocali', p => voc(p).length === 2], ['Ha almeno quattro vocali', p => voc(p).length >= 4], ['Ha più consonanti che vocali', p => p.length > voc(p).length * 2], ['Ha tante vocali quante consonanti', p => p.length === voc(p).length * 2],
  ['Ha due vocali vicine', p => /[aeiou]{2}/.test(p)], ['Non ha mai due vocali vicine', p => !/[aeiou]{2}/.test(p)], ['Ha tre consonanti di fila', p => /[^aeiou]{3}/.test(p)], ['Ha tutte le lettere diverse', p => diff(p) === p.length], ['Ha una lettera ripetuta', p => diff(p) < p.length], ['Ha tutte le vocali uguali', p => new Set(voc(p)).size === 1], ['La seconda lettera è una vocale', p => /^.[aeiou]/.test(p)], ['La seconda lettera è una consonante', p => /^.[^aeiou]/.test(p)],
  ['Le lettere sono metà dell\'alfabeto: inizia tra A e L', p => p[0] <= 'l'], ['Inizia tra M e Z', p => p[0] >= 'm'], ['Finisce per consonante', p => /[^aeiou]$/.test(p)], ['Contiene CI, CE, GI o GE', p => /[cg][ie]/.test(p)], ['Contiene CH o GH', p => /[cg]h/.test(p)], ['Contiene TR, PR, BR, CR, DR, FR o GR', p => /[tpbcdfg]r/.test(p)], ['Contiene una S seguita da consonante', p => /s[^aeiou]/.test(p)],
  ['Contiene il nome di una nota (do, re, mi, fa, sol, la, si)', p => /do|re|mi|fa|sol|la|si/.test(p)], ['Contiene la parola «re» o «tre»', p => /re/.test(p)], ['Contiene un articolo: il, lo, la, le, gli', p => /il|lo|la|le|gli/.test(p)], ['La prima lettera torna più avanti', p => p.slice(1).includes(p[0])], ['L\'ultima vocale è uguale alla prima vocale', p => { const v = voc(p); return v.length > 1 && v[0] === v.at(-1); }],
  ...'abcdefgilmnoprstuvz'.split('').map(l => [`Contiene la ${l.toUpperCase()}`, p => p.includes(l)]),
  ...'aeioulnrstc'.split('').map(l => [`Non contiene la ${l.toUpperCase()}`, p => !p.includes(l)]),
  ...'aeio'.split('').map(l => [`Finisce per ${l.toUpperCase()}`, p => p.endsWith(l)]),
  ...'bcdfgilmnprstv'.split('').map(l => [`Inizia per ${l.toUpperCase()}`, p => p[0] === l]),
  ...[['a', 'e'], ['a', 'o'], ['i', 'o'], ['r', 't'], ['s', 't'], ['c', 'a'], ['l', 'n']].map(([a, c]) => [`Contiene sia la ${a.toUpperCase()} sia la ${c.toUpperCase()}`, p => p.includes(a) && p.includes(c)]),
  ...'aeiorst'.split('').map(l => [`Contiene la ${l.toUpperCase()} due volte`, p => p.split(l).length > 2]),
  ...[3, 4].map(n => [`La lettera numero ${n} è una vocale`, p => /[aeiou]/.test(p[n - 1] || '')])
];
AUTO.forEach(a => a[0] = a[0].replace('Le lettere sono metà dell\'alfabeto: inizia', 'Inizia'));
