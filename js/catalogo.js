const CATALOGO = [
 {
  "id": "due",
  "nome": "In due",
  "app": [
   {
    "id": "lucine",
    "tinta": "#453f5e",
    "nome": "Lucine",
    "dice": "Per voi due: ogni intesa accende una luce",
    "testo": "Gioco tenero sull'intesa. Rispondete e scegliete insieme: ogni volta che vi trovate d'accordo, sulla terrazza si accende una luce.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "parlare",
     "calma"
    ],
    "url": "app/lucine/"
   },
   {
    "id": "siepi",
    "tinta": "#93a37e",
    "nome": "Siepi",
    "come": "Quoridor",
    "dice": "Due gatti, un giardino, chi attraversa per primo",
    "testo": "Gioco di strategia. Il tuo gatto deve attraversare il giardino: a ogni turno fai un passo, oppure pianti una siepe per allungare la strada all'altro.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "url": "app/siepi/"
   },
   {
    "id": "bugia",
    "tinta": "#7c2233",
    "nome": "La bugia",
    "dice": "Verità o bugia? Il naso dirà com'era",
    "testo": "Gioco di bluff. Racconti una storia vera o inventata, l'altro ti fa domande e decide se crederti. Se era una bugia, al burattino cresce il naso.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "bluff",
     "parlare"
    ],
    "url": "app/bugia/"
   },
   {
    "id": "parola",
    "tinta": "#a9bac2",
    "nome": "La parola infilata",
    "dice": "Nascondi nel discorso una parola che non c'entra",
    "testo": "Gioco di chiacchiere e furbizia. Mentre parli di un argomento devi infilare una parola che non c'entra niente, senza farla scoprire.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "url": "app/parola/"
   },
   {
    "id": "dogana",
    "tinta": "#2f6a66",
    "nome": "La dogana",
    "come": "Sheriff of Nottingham",
    "dice": "Nascondi, menti, fatti aprire la valigia",
    "testo": "Gioco di bluff. Riempi la valigia, magari con qualcosa di vietato, e reggi lo sguardo di chi fa la dogana. Poi vi scambiate i ruoli.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "bluff"
    ],
    "url": "app/dogana/"
   },
   {
    "id": "idem",
    "tinta": "#ff9a62",
    "nome": "Idem",
    "come": "JinxO",
    "dice": "Pensate la stessa cosa?",
    "testo": "Gioco sull'intesa. Esce una domanda e scrivete tre risposte di nascosto: più sono uguali a quelle dell'altro, più punti fate.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "url": "app/idem/"
   },
   {
    "id": "dadi",
    "tinta": "#3a2114",
    "nome": "Dadi bugiardi",
    "come": "Perudo",
    "dice": "Dadi nascosti e grandi bugie",
    "testo": "Gioco di dadi e bugie. Vedi solo i tuoi dadi e dichiari quanti ce ne sono uguali in tutto. L'altro rilancia, oppure grida «Bugiardo!».",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "bluff"
    ],
    "url": "app/dadi/"
   },
   {
    "id": "caso",
    "tinta": "#1c2c5c",
    "nome": "Un caso per due",
    "come": "Cluedo",
    "dice": "Metà degli indizi a testa, un ladro da trovare",
    "testo": "Un giallo da risolvere insieme. Ognuno legge metà degli indizi e li racconta: spostate persone e oggetti nelle stanze finché trovate il ladro.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/caso/"
   },
   {
    "id": "atterraggio",
    "tinta": "#5bbcd6",
    "nome": "Atterraggio",
    "come": "Sky Team",
    "dice": "Due piloti, un aereo, dadi segreti",
    "testo": "Gioco di squadra coi dadi. Siete ai comandi di un aereo: parlate prima del lancio, poi mettete i dadi in silenzio e provate ad atterrare.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/atterraggio/"
   },
   {
    "id": "asta",
    "tinta": "#eab0a3",
    "nome": "L'asta dei falsi",
    "dice": "Quadri veri, quadri falsi, facce di bronzo",
    "testo": "Gioco di bluff e soldi finti. Presenti un quadro raccontando quello che vuoi, e l'altro decide se comprarlo. Attenti: tre sono falsi.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "bluff"
    ],
    "url": "app/asta/"
   },
   {
    "id": "apnea",
    "tinta": "#6fd3d6",
    "nome": "Apnea",
    "dice": "Un batiscafo per due",
    "testo": "Gioco di squadra e di intesa. Con un esempio fai capire quanto è profonda una creatura del mare, poi le mettete in ordine senza parlare.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "parlare"
    ],
    "url": "app/apnea/"
   },
   {
    "id": "maschera",
    "tinta": "#33296f",
    "nome": "Sotto la maschera",
    "come": "Coup",
    "dice": "Chi siete davvero? Mentite pure",
    "testo": "Gioco di carte e bluff. Ogni maschera ha un potere: usi quello che hai, o quello che dici di avere. Perde chi resta senza maschere.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "bluff"
    ],
    "url": "app/maschera/"
   },
   {
    "id": "ciak",
    "tinta": "#f6cf7a",
    "nome": "Ciak, ti amo",
    "come": "Fog of Love",
    "dice": "Una commedia romantica con voi due",
    "testo": "Una commedia romantica da recitare. Avete un carattere segreto a testa, leggete le scene e fate scelte: alla fine indovinate com'era l'altro.",
    "gio": [
     2,
     2
    ],
    "min": 30,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "url": "app/ciak/"
   },
   {
    "id": "tetti",
    "tinta": "#8f9cff",
    "nome": "Gatti sui tetti",
    "come": "Mr. Jack",
    "dice": "Uno degli otto gatti è il ladro",
    "testo": "Gioco di deduzione. Uno degli otto gatti è il ladro e solo uno di voi lo sa. La guardia elimina gli innocenti notte dopo notte.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/tetti/"
   },
   {
    "id": "tipo",
    "tinta": "#ffc933",
    "nome": "Che tipo!",
    "come": "Indovina chi?",
    "dice": "Indovinate i personaggi dal carattere",
    "testo": "Gioco di domande. Trovate il personaggio segreto chiedendo com'è di carattere, mai com'è fatto: «Piange ai matrimoni?».",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "url": "app/tipo/"
   },
   {
    "id": "colori",
    "tinta": "#ff6b5a",
    "nome": "Di tutti i colori",
    "come": "Hues and Cues",
    "dice": "Un colore da dire con una parola sola",
    "testo": "Gioco sull'intesa. Dici una parola che ricordi un colore, senza nominarlo, e l'altro cerca la sfumatura giusta fra tante.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "parlare",
     "calma"
    ],
    "url": "app/colori/"
   },
   {
    "id": "mani",
    "tinta": "#e5352b",
    "nome": "Giù le mani!",
    "come": "Dobble",
    "dice": "Telefono in mezzo, vince chi è più svelto",
    "testo": "Gioco di riflessi. Fra il tuo piatto e quello dell'altro c'è un solo cibo uguale: trovalo e toccalo per primo.",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "url": "app/mani/"
   },
   {
    "id": "dimostralo",
    "tinta": "#0d2338",
    "nome": "Dimostralo!",
    "dice": "Quante ne sai dire? Rilancia, bluffa e poi dimostralo",
    "testo": "Gioco di parole e coraggio. Dite quante cose sapete nominare di una categoria, sempre di più, finché uno dice «Dimostralo!».",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/dimostralo/"
   },
   {
    "id": "cactus",
    "tinta": "#d6f0ea",
    "nome": "Attenti al cactus!",
    "come": "Skull",
    "dice": "Fiori e un cactus sotto i coperchi: scommetti e bluffa",
    "testo": "Gioco di bluff. Metti in fila i tuoi vasi coperti: quasi tutti hanno un fiore, uno ha il cactus. Poi scommetti quanti fiori riesci a scoprire.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "bluff",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/cactus/"
   },
   {
    "id": "trulli",
    "tinta": "#f7e3c4",
    "nome": "Trulli",
    "come": "Santorini",
    "dice": "Costruisci il paese e arriva in cima per primo",
    "testo": "Gioco di strategia. Muovi una persona, poi costruisci un piano accanto. Vince chi sale per primo su un terzo piano.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/trulli/"
   },
   {
    "id": "quadrifoglio",
    "tinta": "#e4f3cf",
    "nome": "Quadrifoglio",
    "come": "So Clover!",
    "dice": "Un indizio che lega due parole, quattro volte, in squadra",
    "testo": "Gioco di parole, in squadra. Uno scrive un indizio che unisce due parole vicine, quattro volte; l'altro rimette a posto le foglie.",
    "gio": [
     2,
     2
    ],
    "min": 15,
    "voglia": [
     "parlare",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/quadrifoglio/"
   },
   {
    "id": "pallina",
    "tinta": "#ffd9e3",
    "nome": "Una pallina di troppo",
    "come": "Flip 7",
    "dice": "Ancora un gusto o ti fermi? Se si ripete, crolla tutto",
    "testo": "Gioco di fortuna e coraggio. Aggiungi palline al gelato o ti fermi e incassi: se un gusto si ripete, cade tutto.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/pallina/"
   },
   {
    "id": "matrioske",
    "tinta": "#a5161c",
    "nome": "Matrioske",
    "come": "Gobblet",
    "dice": "Tris con le bambole: la grande nasconde la piccola",
    "testo": "Un tris con le bambole. Ne metti tre in fila, ma le grandi possono coprire le piccole: ricordati che cosa c'è sotto.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/matrioske/"
   },
   {
    "id": "naso",
    "tinta": "#1c2b7c",
    "nome": "Col naso all'insù",
    "come": "Hanabi",
    "dice": "Tu vedi i suoi fuochi, l'altra persona i tuoi",
    "testo": "Gioco di squadra con le carte. Vedi le carte dell'altro e non le tue: con pochi indizi dovete accendere i fuochi nell'ordine giusto.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/naso/"
   },
   {
    "id": "vasca",
    "tinta": "#ffe27a",
    "nome": "Guerra in vasca",
    "come": "Battaglia navale",
    "dice": "Battaglia navale con le paperelle sotto la schiuma",
    "testo": "Colpisci e affonda. Nascondi i tuoi giocattoli nella vasca, poi spruzza una casella alla volta per trovare quelli dell'altro.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/vasca/"
   },
   {
    "id": "spie",
    "tinta": "#ef5a24",
    "nome": "Spie innamorate",
    "come": "Codenames Duet",
    "dice": "Una parola sola per indicare più agenti segreti",
    "testo": "Gioco di parole, in squadra. Con una parola sola fai capire quali agenti salvare fra quelli sul tavolo. Attenti alla spia nemica.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "parlare",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/spie/"
   },
   {
    "id": "bigliettini",
    "tinta": "#fff38a",
    "nome": "Bigliettini",
    "come": "Love Letter",
    "dice": "Una carta segreta in mano: capisci la sua, nascondi la tua",
    "testo": "Gioco di carte veloce. Hai una carta segreta, ne peschi una e ne giochi una: ogni personaggio fa qualcosa per eliminare l'altro.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "bluff",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/bigliettini/"
   },
   {
    "id": "cartelli",
    "tinta": "#ffc800",
    "nome": "Seguire i cartelli",
    "come": "Concept",
    "dice": "Fai indovinare una parola solo coi cartelli",
    "testo": "Gioco di indovinelli senza parlare. Fai capire una parola solo coi disegni sui cartelli, e l'altro dice tutto quello che gli viene in mente.",
    "gio": [
     2,
     2
    ],
    "min": 15,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/cartelli/"
   },
   {
    "id": "bazar",
    "tinta": "#0f4c81",
    "nome": "Il bazar",
    "come": "Jaipur",
    "dice": "Prendi, baratta e vendi le merci al momento giusto",
    "testo": "Gioco di carte e commercio. Prendi le merci dal banco, le scambi coi cammelli e le vendi al momento buono per guadagnare di più.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/bazar/"
   },
   {
    "id": "gomme",
    "tinta": "#8fd0cb",
    "nome": "Quattro gomme",
    "come": "Forza 4",
    "dice": "Falle cadere e mettine quattro in fila, anche a testa in giù",
    "testo": "Gioco di logica. Fai cadere le gomme nelle colonne: vince chi ne mette quattro in fila. In certe modalità la macchina si capovolge.",
    "gio": [
     2,
     2
    ],
    "min": 4,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/gomme/"
   },
   {
    "id": "frittella",
    "tinta": "#ffd9cf",
    "nome": "Gira la frittella",
    "come": "Othello",
    "dice": "Chiudi le frittelle dell'altro e falle saltare",
    "testo": "Gioco di strategia. Chiudi le frittelle dell'altro fra due delle tue e diventano tue. Alla fine vince chi ne ha di più.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/frittella/"
   },
   {
    "id": "chideidue",
    "tinta": "#1f6b4f",
    "nome": "Chi dei due?",
    "dice": "Telefono in mezzo e centinaia di domande su voi due",
    "testo": "Domande su di voi. Leggete la stessa domanda, toccate chi dei due è, e scoprite insieme se la pensate allo stesso modo.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/chideidue/"
   },
   {
    "id": "cinquina",
    "tinta": "#2a1050",
    "nome": "Cinquina!",
    "come": "Yahtzee",
    "dice": "Cinque dadi, tre lanci e la casella giusta da segnare",
    "testo": "Gioco di dadi. Hai tre lanci per fare tris, scale e altre combinazioni, poi scegli la casella dove segnare i punti.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/cinquina/"
   },
   {
    "id": "coperta",
    "tinta": "#35588a",
    "nome": "Coperta di toppe",
    "come": "Patchwork",
    "dice": "Compra le toppe coi bottoni e non lasciare buchi",
    "testo": "Gioco di incastri. Compri le toppe coi bottoni e le cuci sulla tua coperta, cercando di lasciare meno buchi possibile.",
    "gio": [
     2,
     2
    ],
    "min": 15,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/coperta/"
   },
   {
    "id": "cassaforte",
    "tinta": "#0a4a3f",
    "nome": "Apriti, cassaforte!",
    "come": "Mastermind",
    "dice": "Inventa la combinazione e falla scoprire: gemme, numeri o parole",
    "testo": "Gioco di logica. Uno inventa la combinazione, l'altro prova ad aprire: dopo ogni tentativo le spie dicono quanto ci è andato vicino.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/cassaforte/"
   },
   {
    "id": "calzini",
    "tinta": "#8fd3f7",
    "nome": "Calzini spaiati",
    "come": "Quarto",
    "dice": "Il calzino da stendere te lo sceglie l'altro: attento alla fila",
    "testo": "Gioco di logica. Fai una fila di quattro calzini che si somigliano in qualcosa. Il bello è che il calzino da stendere lo sceglie l'altro.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/calzini/"
   },
   {
    "id": "quattromani",
    "tinta": "#24124f",
    "nome": "A quattro mani",
    "dice": "Otto prove da pochi secondi, un dito a testa",
    "testo": "Prove di riflessi da pochi secondi, col telefono in mezzo e un dito a testa. In sfida o in squadra.",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/quattromani/"
   },
   {
    "id": "fagioli",
    "tinta": "#23344a",
    "nome": "Fagioli contati",
    "come": "Mancala",
    "dice": "Semina, cattura e riempi la pentola",
    "testo": "Gioco di strategia antichissimo. Semini i fagioli nelle ciotole, uno per una, e provi a riempire la tua pentola più dell'altro.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/fagioli/"
   },
   {
    "id": "mossedite",
    "tinta": "#5a2a44",
    "nome": "Mosse di tè",
    "come": "Onitama",
    "dice": "Cinque carte che girano: porta la teiera dall'altra parte",
    "testo": "Una specie di piccoli scacchi. Le mosse sono scritte sulle carte, e la carta che usi passa poi all'altro. Vince chi prende la teiera.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/mossedite/"
   },
   {
    "id": "pupazzo",
    "tinta": "#2d5f8a",
    "nome": "Prima che si sciolga",
    "come": "L'impiccato",
    "dice": "Indovina la parola finché c'è il pupazzo",
    "testo": "Indovina la parola una lettera alla volta. A ogni errore il pupazzo di neve si scioglie un po'.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/pupazzo/"
   },
   {
    "id": "zitti",
    "tinta": "#111111",
    "nome": "Zitti zitti",
    "come": "The Mind",
    "dice": "Numeri segreti da posare in ordine, senza una parola",
    "testo": "Gioco di intesa, in squadra. Avete dei numeri segreti e dovete posarli dal più basso al più alto senza parlare e senza fare gesti.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/zitti/"
   },
   {
    "id": "dovelho",
    "tinta": "#6b3a2e",
    "nome": "Dove l'ho visto?",
    "come": "Memory",
    "dice": "Coppie di carte da ritrovare, con quattro modi di giocare",
    "testo": "Gioco di memoria. Apri due pacchi alla volta in una vecchia soffitta e ritrova gli oggetti uguali.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/dovelho/"
   },
   {
    "id": "pecorelle",
    "tinta": "#3f7a35",
    "nome": "Conta le pecore",
    "come": "Punti e quadretti",
    "dice": "Chi chiude il recinto si prende la pecora",
    "testo": "Gioco di strategia. A turno mettete un pezzo di staccionata: chi chiude un recinto si prende la pecora e gioca ancora.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/pecorelle/"
   },
   {
    "id": "direfare",
    "tinta": "#b02a43",
    "nome": "Dire, fare, baciare",
    "come": "Obbligo o verità",
    "dice": "Cioccolatini, prove tenere e promesse da mantenere",
    "testo": "Gioco di prove tenere e buffe. Dalla scatola esce un cioccolatino con una cosa da dire, da fare o da promettere: se la fai, è tuo.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/direfare/"
   },
   {
    "id": "nanna",
    "tinta": "#232a5c",
    "nome": "Tutti a nanna",
    "come": "Shut the Box",
    "dice": "Dadi e finestre: spegni tutte le luci del palazzo",
    "testo": "Gioco di dadi. Tiri, sommi e spegni le finestre che fanno quel numero. Vince chi lascia meno luci accese.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "sfida",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/nanna/"
   },
   {
    "id": "tavolareale",
    "tinta": "#3b2417",
    "nome": "Tavola reale",
    "come": "Backgammon",
    "dice": "Due dadi e quindici pedine da portare a casa",
    "testo": "Un classico con dadi e pedine. Fai il giro del tavolo, mangi le pedine rimaste sole e porti a casa tutte le tue per primo.",
    "gio": [
     2,
     2
    ],
    "min": 15,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/tavolareale/"
   },
   {
    "id": "nomicose",
    "tinta": "#22338f",
    "nome": "Nomi, cose, città",
    "come": "Fiori, frutta, città",
    "dice": "Una lettera, cinque caselle e poi si discute",
    "testo": "Il gioco di scuola. Esce una lettera e si riempiono le caselle prima che finisca il tempo: le risposte diverse valgono di più.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/nomicose/"
   },
   {
    "id": "dominoavana",
    "tinta": "#17a398",
    "nome": "Domino all'Avana",
    "come": "Domino",
    "dice": "In sfida, o insieme contro la nonna",
    "testo": "Il domino classico: accosta i numeri uguali e finisci le tessere per primo. Si può anche giocare insieme contro la nonna.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/dominoavana/"
   },
   {
    "id": "tristris",
    "tinta": "#1c6e6a",
    "nome": "Tris nel tris",
    "come": "Ultimate Tic-Tac-Toe",
    "dice": "La tua mossa decide in quale tris gioca l'altro",
    "testo": "Un tris dentro il tris. La casella che scegli decide in quale riquadro giocherà l'altro: conta pensare una mossa avanti.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/tristris/"
   },
   {
    "id": "cinquevette",
    "tinta": "#1f3440",
    "nome": "Cinque vette",
    "come": "Lost Cities",
    "dice": "Scegli che cosa scalare e fin dove rischiare",
    "testo": "Gioco di carte e di rischio. Su ogni montagna i numeri devono sempre salire: se parti e ti fermi presto, perdi punti.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/cinquevette/"
   },
   {
    "id": "saltostagno",
    "tinta": "#27968f",
    "nome": "Salto nello stagno",
    "come": "Dama",
    "dice": "La dama con le rane e le ninfee",
    "testo": "La dama, con le rane. Muovi in diagonale, salta le rane dell'altro e arriva in fondo per prendere la corona.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/saltostagno/"
   },
   {
    "id": "achepiano",
    "tinta": "#c8452f",
    "nome": "A che piano?",
    "come": "Ito",
    "dice": "Un ascensore pieno di idee da mettere in fila",
    "testo": "Gioco di intesa. Hai un numero segreto e lo fai capire con un esempio sul tema; poi mettete tutte le idee in fila, dalla più bassa alla più alta.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/achepiano/"
   },
   {
    "id": "fazzoletto",
    "tinta": "#2f6b4a",
    "nome": "Fazzoletto di terra",
    "come": "Kingdomino",
    "dice": "Campi e casette da incastrare con furbizia",
    "testo": "Gioco di tessere. Costruisci il tuo campo cinque per cinque unendo terreni uguali: chi prende la tessera migliore, poi sceglie dopo.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/fazzoletto/"
   },
   {
    "id": "grandecosi",
    "tinta": "#e4502b",
    "nome": "Grande così!",
    "come": "Dubito",
    "dice": "Frottole al banco del pesce, senza farsi scoprire",
    "testo": "Gioco di carte e bugie. Metti le carte coperte e dici che pesce sono. L'altro ti crede, oppure grida «Frottola!».",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "bluff",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/grandecosi/"
   },
   {
    "id": "annodati",
    "tinta": "#7d58c9",
    "nome": "Annodati",
    "come": "Twister",
    "dice": "Dita sui colori e mani che si intrecciano: chi molla perde",
    "testo": "Gioco di equilibrio con le dita. Il telefono chiama un colore, ci metti il dito e non lo alzi più: le mani si intrecciano da sole.",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/annodati/"
   },
   {
    "id": "puntapiedi",
    "tinta": "#1c2350",
    "nome": "In punta di piedi",
    "come": "Mosca cieca",
    "dice": "Uno cammina a occhi chiusi, l'altro lo guida a voce",
    "testo": "Gioco di fiducia. Chi cammina ha gli occhi chiusi e segue la voce dell'altro, senza urtare niente fino al letto.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/puntapiedi/"
   },
   {
    "id": "romanzo",
    "tinta": "#c81e52",
    "nome": "Romanzo a quattro mani",
    "come": "Mad Libs",
    "dice": "Parole a caso dentro una storia da leggere ad alta voce",
    "testo": "Gioco per ridere. Scrivete parole a caso senza sapere a che cosa servono, poi leggete la storia assurda che ne esce.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/romanzo/"
   },
   {
    "id": "ultimocioccolatino",
    "tinta": "#40160f",
    "nome": "L'ultimo cioccolatino",
    "come": "Azul",
    "dice": "Pesca tutti gli uguali e riempi la scatola più bella",
    "testo": "Gioco di strategia. Prendi da un vassoio tutti i cioccolatini uguali e completa le righe della tua scatola, senza farne avanzare.",
    "gio": [
     2,
     2
    ],
    "min": 15,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/ultimocioccolatino/"
   },
   {
    "id": "tiravento",
    "tinta": "#d2502e",
    "nome": "Tira vento",
    "come": "Tria",
    "dice": "Tre pedine in fila fanno mulino, e il mulino ne porta via una",
    "testo": "Gioco antico di pedine. Ogni volta che ne metti tre in fila ne porti via una all'altro.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/tiravento/"
   },
   {
    "id": "infronte",
    "tinta": "#ffd400",
    "nome": "Ce l'hai in fronte",
    "come": "Heads Up!",
    "dice": "Telefono in fronte: l'altro racconta, mima o fa i rumori",
    "testo": "Indovina la parola che hai in fronte. Tu non la vedi: l'altro la racconta, la mima o ne fa i rumori prima che finisca il tempo.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/infronte/"
   },
   {
    "id": "capolavoro",
    "tinta": "#0d5f4e",
    "nome": "Capolavoro!",
    "dice": "Guardate un quadro pochi secondi e rifatelo a memoria",
    "testo": "Gioco di memoria e disegno. Guardate un quadro per pochi secondi, poi lo rifate col dito. Il gioco dà il voto alla somiglianza.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/capolavoro/"
   },
   {
    "id": "sichef",
    "tinta": "#bfe0ee",
    "nome": "Sì, chef!",
    "come": "Spaceteam",
    "dice": "Telefono in mezzo: l'ordine lo leggi tu, il comando ce l'ha l'altro",
    "testo": "Gioco frenetico, in squadra. Ti arriva un ordine da leggere a voce alta, ma il comando giusto ce l'ha quasi sempre l'altro.",
    "gio": [
     2,
     2
    ],
    "min": 7,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/sichef/"
   },
   {
    "id": "borghiecolline",
    "tinta": "#8fbf6a",
    "nome": "Borghi e colline",
    "come": "Carcassonne",
    "dice": "Accosta le tessere e prenditi strade, borghi e abbazie",
    "testo": "Gioco di tessere. Costruite un paesaggio di borghi, strade e campi, e ci mettete i segnalini per fare punti quando un pezzo si chiude.",
    "gio": [
     2,
     2
    ],
    "min": 15,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/borghiecolline/"
   },
   {
    "id": "incarrozza",
    "tinta": "#1c6e7d",
    "nome": "In carrozza!",
    "come": "Ticket to Ride",
    "dice": "Prenditi i binari fra le città d'Italia e completa i biglietti",
    "testo": "Gioco di treni e carte. Raccogli carte dello stesso colore, prendi i binari fra le città d'Italia e unisci quelle scritte sui tuoi biglietti.",
    "gio": [
     2,
     2
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/incarrozza/"
   },
   {
    "id": "classificabuio",
    "tinta": "#2b0f54",
    "nome": "Classifica al buio",
    "dice": "Top 5 e top 10 senza sapere che cosa arriva dopo",
    "testo": "Gioco di scelte e discussioni. Le cose da mettere in classifica arrivano una alla volta, e ogni posto che dai non si cambia più.",
    "primo": true,
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/classificabuio/"
   },
   {
    "id": "iltram",
    "tinta": "#ff9db5",
    "nome": "Il tram",
    "come": "Absurd Trolley Problems",
    "dice": "Tiri la leva o no? E l'altro indovina che cosa hai fatto",
    "testo": "Un tram senza freni, due binari e due cose assurde che stanno per finire male. Scegli di nascosto se tirare la leva, e l'altra persona deve indovinare che cosa hai fatto.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-30",
    "url": "app/iltram/"
   },
   {
    "id": "quantisoldi",
    "tinta": "#0b6e4f",
    "nome": "Per quanti soldi?",
    "dice": "Lo faresti? E per quale cifra? L'altro la indovina",
    "testo": "Arriva una proposta assurda, tipo niente pizza per un anno. Uno decide di nascosto per quanti soldi la accetterebbe, l'altro prova a indovinare la cifra.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/quantisoldi/"
   },
   {
    "id": "tieniscambia",
    "tinta": "#b98a55",
    "nome": "Tieni, scambia, butta",
    "come": "Keep, Trade, Cut",
    "dice": "Tre cose: una la tieni, una la scambi, una la butti",
    "testo": "Arrivano tre cose e devi essere spietato: una la tieni, una la scambi, una finisce nel bidone. Decidi di nascosto, poi l'altra persona prova a indovinare i tre timbri.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/tieniscambia/"
   },
   {
    "id": "chivincerebbe",
    "tinta": "#1b1464",
    "nome": "Chi vincerebbe?",
    "dice": "Cento galline contro un leone: scommetti e difendi",
    "testo": "Cento galline contro un leone, un gladiatore contro venti zombi lenti. Scommettete di nascosto su chi vince, poi avete pochi secondi per convincere l'altra persona.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-30",
    "url": "app/chivincerebbe/"
   },
   {
    "id": "iltorneo",
    "tinta": "#e30613",
    "nome": "Il torneo",
    "dice": "Sedici cose, due alla volta, un solo campione",
    "testo": "Sedici cose entrano, una sola esce: due alla volta, scegli chi passa il turno fino alla finale. L'altra persona deve indovinare i tuoi semifinalisti e il campione.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/iltorneo/"
   },
   {
    "id": "infasce",
    "tinta": "#008080",
    "nome": "In fasce",
    "come": "Tier list",
    "dice": "Da leggenda a bocciato: indovina dove le ho messe",
    "testo": "Otto cose da sistemare in cinque fasce, da leggenda a bocciato, su un vecchio computer. Fatelo di nascosto: l'altra persona deve indovinare dove hai messo ognuna.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/infasce/"
   },
   {
    "id": "finchenoncedi",
    "tinta": "#0d2b26",
    "nome": "Finché non cedi",
    "dice": "L'offerta sale: a che punto dirà di sì?",
    "testo": "Un anno senza pizza in cambio di un caffè? No. Di un viaggio? Forse. L'offerta sale a ogni giro, e l'altra persona deve capire a che punto dirai di sì.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/finchenoncedi/"
   },
   {
    "id": "sullorlo",
    "tinta": "#ff5a4d",
    "nome": "Sull'orlo",
    "come": "Cliffle",
    "dice": "Decimo in classifica: dieci punti. Undicesimo: cadi",
    "testo": "C'è una classifica vera e solo i primi dieci posti contano. Più la tua risposta è in basso, più punti prendi, ma se finisce undicesima cadi e perdi tutto.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-30",
    "url": "app/sullorlo/"
   },
   {
    "id": "doppioni",
    "tinta": "#ff48b0",
    "nome": "Doppioni",
    "come": "Jinxed",
    "dice": "Trenta secondi, un tema: le risposte uguali valgono metà",
    "testo": "Un tema e trenta secondi per scrivere tutto quello che vi viene in mente, prima uno e poi l'altro. Le risposte che avete dato tutti e due valgono la metà.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/doppioni/"
   },
   {
    "id": "stessaparola",
    "tinta": "#0b3d91",
    "nome": "Stessa parola",
    "come": "Say the Same Thing",
    "dice": "Da due parole lontane fino alla stessa, insieme",
    "testo": "Due parole lontanissime, tipo neve e chitarra. Ognuno ne scrive di nascosto una che le unisce, e si riparte dalle due nuove finché non pensate alla stessa.",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "parlare",
     "pensare"
    ],
    "dal": "2026-12-30",
    "url": "app/stessaparola/"
   },
   {
    "id": "triscategorie",
    "tinta": "#f4c300",
    "nome": "Tris di categorie",
    "come": "Anything Grid",
    "dice": "Una parola per riga e colonna, e la casella è tua",
    "testo": "Un tris dove le caselle si conquistano con le parole: ne serve una che va bene sia per la riga sia per la colonna, tipo un animale di mare che inizia con la P.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-30",
    "url": "app/triscategorie/"
   },
   {
    "id": "lapiulunga",
    "tinta": "#1a1a1a",
    "nome": "La più lunga",
    "come": "Deep Dish",
    "dice": "Vince la risposta giusta con più lettere",
    "testo": "Un animale? Una cosa che vola? Ognuno scrive di nascosto una risposta: se è giusta, conta quanto è lunga. Il bassotto con più lettere arriva prima al traguardo.",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/lapiulunga/"
   },
   {
    "id": "acquafuochino",
    "tinta": "#c2185b",
    "nome": "Acqua, fuochino",
    "come": "Contexto",
    "dice": "Cerca la parola segreta: più scotta, più ci sei",
    "testo": "C'è una parola segreta. Scrivi quello che ti viene in mente e il termometro ti dice quanto sei vicino di significato: acqua, fuochino, fuoco. In sfida o in squadra.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "parlare"
    ],
    "dal": "2026-12-30",
    "url": "app/acquafuochino/"
   },
   {
    "id": "ventidomande",
    "tinta": "#0e6e78",
    "nome": "Venti domande",
    "dice": "Indovina a cosa pensa l'altro, solo con sì e no",
    "testo": "Uno pensa a una cosa, l'altro ha venti domande da sì o no per scoprirla. Se manca l'ispirazione le cose da pensare le dà la Sfinge, e chi osa può puntare su meno domande.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "parlare",
     "pensare"
    ],
    "dal": "2026-12-30",
    "url": "app/ventidomande/"
   },
   {
    "id": "regolasegreta",
    "tinta": "#5c0f20",
    "nome": "Regola segreta",
    "dice": "Capisci la regola di chi sta alla porta",
    "testo": "Stasera si entra solo con la parola giusta. Uno fa il buttafuori e conosce la regola, per esempio solo cose tonde. L'altro propone, ascolta sì e no, e prova a capirla.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "parlare",
     "bluff"
    ],
    "dal": "2026-12-30",
    "url": "app/regolasegreta/"
   },
   {
    "id": "catenaregole",
    "tinta": "#0039a6",
    "nome": "Catena di regole",
    "come": "Random Relay",
    "dice": "Due regole per ogni parola, e il tempo stringe",
    "testo": "Una cosa che si mangia, ma più corta di «castello»? Ogni parola deve rispettare due regole, e la prossima la decide la tua risposta. Tre linee tra cui scegliere, poco tempo.",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-30",
    "url": "app/catenaregole/"
   },
   {
    "id": "dipiudimeno",
    "tinta": "#ff5fa2",
    "nome": "Di più o di meno",
    "come": "Higher Lower",
    "dice": "Pesa, costa, corre di più? Incassa o rischia",
    "testo": "Pesa di più un ippopotamo o una Fiat Panda? Costa di più un divano o un impianto dal dentista? Confronti veri, uno dopo l'altro: incassi i punti o rischi ancora?",
    "gio": [
     2,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-30",
    "url": "app/dipiudimeno/"
   },
   {
    "id": "ilpiuvicino",
    "tinta": "#e0322b",
    "nome": "Il più vicino",
    "come": "Jetish",
    "dice": "Trova qualcosa di 300 chili: vince il più vicino",
    "testo": "Trova qualcosa che pesi 300 chili. O un paese con 10 milioni di abitanti. Ognuno scrive la sua di nascosto, poi si guarda il bersaglio: vince chi ci va più vicino.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-30",
    "url": "app/ilpiuvicino/"
   },
   {
    "id": "verainventata",
    "tinta": "#c8102e",
    "nome": "Vera o inventata?",
    "dice": "Notizie assurde: è successa davvero o l'hai inventata?",
    "testo": "Un esercito che perde contro gli emù, un orso promosso caporale: è successo davvero? Leggete la notizia senza ridere e fate cadere l'altro nel tranello.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "bluff",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/verainventata/"
   },
   {
    "id": "loghiamemoria",
    "tinta": "#2f9e5b",
    "nome": "Loghi a memoria",
    "dice": "Rifai a memoria un logo famoso, poi arriva il vero",
    "testo": "Li vedi ogni giorno, ma sapresti disegnarli? Uno alla volta rifate a memoria un logo famoso, poi arriva quello vero e il telefono dice quanto ci siete andati vicino.",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-30",
    "url": "app/loghiamemoria/"
   },
   {
    "id": "chisono",
    "tinta": "#e8501f",
    "nome": "Chi sono?",
    "dice": "Indovina il personaggio solo dalle sue categorie",
    "testo": "Nati a Zanzibar, amanti dei gatti, disegnatori di loghi: chi è? Le categorie escono una alla volta, dalla più vaga alla più precisa. Prima indovinate, più vale.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-30",
    "url": "app/chisono/"
   },
   {
    "id": "alchimia2",
    "tinta": "#2d62a3",
    "nome": "Alchimia",
    "dice": "Unisci acqua, fuoco, terra e aria: 662 cose da scoprire",
    "testo": "Acqua, fuoco, terra e aria: unite due cose e ne nasce una terza. Con pazienza si arriva alla carbonara, a Godzilla e alla nonna arrabbiata. Ce ne sono 662.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-31",
    "url": "app/alchimia2/"
   },
   {
    "id": "passwordimpossibile",
    "tinta": "#ffb52e",
    "nome": "La password impossibile",
    "dice": "Una password con regole sempre più assurde",
    "testo": "Basta una password di cinque caratteri. Con un numero. E un formaggio. E la somma delle cifre che fa trenta. Chi si arrende per primo resta fuori dal computer.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-31",
    "url": "app/passwordimpossibile/"
   },
   {
    "id": "identikit",
    "tinta": "#34373a",
    "nome": "Identikit",
    "dice": "Descrivi il colpevole, l'altro lo ricostruisce e lo cerca",
    "testo": "Hai visto il colpevole per dieci secondi. Adesso descrivilo: naso storto, baffoni, un cerotto. L'altro compone l'identikit e poi lo cerca tra nove facce sospette.",
    "gio": [
     2,
     2
    ],
    "min": 10,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-31",
    "url": "app/identikit/"
   },
   {
    "id": "telefonoassurdo",
    "tinta": "#c81d8a",
    "nome": "Il telefono assurdo",
    "dice": "Monta il telefono più brutto: l'altro capisce a che serve",
    "testo": "Ruote, baffi, una moka e un paracadute: montate il telefono più brutto di sempre. L'altro deve capire a che cosa serve, oppure comprarlo in trentasei comode rate.",
    "gio": [
     2,
     2
    ],
    "min": 12,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-31",
    "url": "app/telefonoassurdo/"
   },
   {
    "id": "restooscappo",
    "tinta": "#e8112d",
    "nome": "Resto o scappo",
    "dice": "Una persona perfetta, ma... Resti o scappi?",
    "testo": "Cucina benissimo, ti ascolta davvero, ma si trasforma in capra a mezzanotte. Decidete di nascosto se restare o scappare, e vedete quanto vi conoscete.",
    "gio": [
     2,
     2
    ],
    "min": 7,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "dal": "2026-12-31",
    "url": "app/restooscappo/"
   },
   {
    "id": "bandierine",
    "tinta": "#5cc9de",
    "nome": "Bandierine",
    "come": "Red flag, green flag",
    "dice": "Bandiera rossa o verde? Voto segreto, poi si scopre",
    "testo": "Gioco di domande. Leggete come si comporta qualcuno e votate di nascosto: bandiera rossa, che fa scappare, o verde, che piace?",
    "gio": [
     2,
     2
    ],
    "min": 6,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "dal": "2026-12-30",
    "url": "app/bandierine/"
   },
   {
    "id": "schiena",
    "tinta": "#0f5f55",
    "nome": "Sulla schiena",
    "dice": "Un dito disegna sulla schiena, l'altro lo rifà qui",
    "testo": "Gioco tenero di disegno. Uno disegna col dito sulla schiena dell'altro, che prova a rifare sul telefono quello che ha sentito.",
    "gio": [
     2,
     2
    ],
    "min": 8,
    "voglia": [
     "ridere",
     "calma"
    ],
    "dal": "2026-12-30",
    "url": "app/schiena/"
   }
  ]
 },
 {
  "id": "compagnia",
  "nome": "In compagnia",
  "app": [
   {
    "id": "nonsidice",
    "tinta": "#1450a0",
    "nome": "Non si dice!",
    "come": "Tabù",
    "dice": "Una parola da indovinare, cinque vietate",
    "testo": "Gioco di parole a squadre. Fai indovinare la parola grande senza dire le cinque scritte sotto, prima che finisca il tempo.",
    "gio": [
     3,
     20
    ],
    "min": 20,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "url": "app/nonsidice/"
   },
   {
    "id": "dito",
    "tinta": "#a8322c",
    "nome": "Punta il dito",
    "come": "Most Likely To",
    "dice": "Chi di voi lo farebbe davvero?",
    "testo": "Gioco per ridere. Si legge una domanda e al tre tutti indicano la persona più adatta. Chi si prende più dita, paga.",
    "gio": [
     4,
     20
    ],
    "min": 10,
    "voglia": [
     "ridere",
     "parlare"
    ],
    "url": "app/dito/"
   },
   {
    "id": "passo",
    "tinta": "#4a3370",
    "nome": "Ancora un passo",
    "come": "Diamant",
    "dice": "Gatti archeologi: avanti o fuori?",
    "testo": "Gioco di fortuna e coraggio. Entrate in una tomba piena di gemme: a ogni passo decidi se andare avanti o scappare col bottino.",
    "gio": [
     3,
     10
    ],
    "min": 20,
    "voglia": [
     "bluff",
     "sfida"
    ],
    "url": "app/passo/"
   },
   {
    "id": "frasi",
    "tinta": "#1a438f",
    "nome": "Frasi fatte",
    "come": "Cards Against Humanity",
    "dice": "Completa la frase nel modo peggiore, da 3 a 10",
    "testo": "Gioco per ridere. C'è una frase con un buco e tu scegli la carta più assurda per riempirlo. Vince la risposta che piace di più.",
    "gio": [
     3,
     10
    ],
    "min": 20,
    "voglia": [
     "ridere"
    ],
    "url": "app/frasi/"
   },
   {
    "id": "palio",
    "tinta": "#2453a0",
    "nome": "Il palio delle lumache",
    "corto": "Il palio",
    "come": "Camel Up",
    "dice": "Corsa lentissima e scommesse furibonde, da 2 a 8",
    "testo": "Gioco di corsa e scommesse. Le lumache avanzano pianissimo e si salgono in groppa: tu punti su chi arriverà davanti.",
    "gio": [
     2,
     8
    ],
    "min": 20,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "url": "app/palio/"
   },
   {
    "id": "regalo",
    "tinta": "#9a1c31",
    "nome": "Regalo riciclato",
    "come": "Cockroach Poker",
    "dice": "Rifila i regali brutti agli altri, mentendo con dolcezza, da 3 a 8",
    "testo": "Gioco di bluff. Porti un regalo a qualcuno e dici che cos'è: può crederti, non crederti o rifilarlo a un altro.",
    "gio": [
     3,
     8
    ],
    "min": 20,
    "voglia": [
     "bluff"
    ],
    "url": "app/regalo/"
   },
   {
    "id": "sogni",
    "tinta": "#35407c",
    "nome": "Sogni in tasca",
    "come": "Dixit",
    "dice": "Carte ad acquerello e indizi misteriosi, da 3 a 10",
    "testo": "Gioco di fantasia. Dai un indizio misterioso su una carta dipinta e gli altri devono riconoscerla, ma non tutti, se no non fai punti.",
    "gio": [
     3,
     10
    ],
    "min": 30,
    "voglia": [
     "parlare",
     "calma"
    ],
    "url": "app/sogni/"
   },
   {
    "id": "avaria",
    "tinta": "#1a2258",
    "nome": "Avaria!",
    "come": "The Resistance",
    "dice": "Missioni spaziali e alieni travestiti",
    "testo": "Gioco di ruoli segreti. Siete su un'astronave e fra voi ci sono alieni travestiti: scegliete le squadre, discutete e scoprite chi sabota.",
    "gio": [
     5,
     10
    ],
    "min": 30,
    "voglia": [
     "bluff"
    ],
    "url": "app/avaria/"
   },
   {
    "id": "occhio",
    "tinta": "#ffcf3a",
    "nome": "A occhio e croce",
    "come": "Wits & Wagers",
    "dice": "Stime, scommesse e pomodori",
    "testo": "Gioco di stime e scommesse. Nessuno sa il numero esatto: ognuno prova a occhio, poi puntate sulla stima che vi convince di più.",
    "gio": [
     3,
     14
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "url": "app/occhio/"
   },
   {
    "id": "falsario",
    "tinta": "#1a4439",
    "nome": "Il falsario",
    "come": "Fake Artist",
    "dice": "Un quadro a più mani, e un impostore",
    "testo": "Gioco di disegno e sospetti. Dipingete lo stesso quadro un tratto a testa, ma uno di voi non sa che cosa sia. Trovatelo.",
    "gio": [
     3,
     10
    ],
    "min": 20,
    "voglia": [
     "bluff",
     "ridere"
    ],
    "url": "app/falsario/"
   },
   {
    "id": "dichiarare",
    "tinta": "#8a4f30",
    "nome": "Niente da dichiarare",
    "corto": "Da dichiarare",
    "come": "Sheriff of Nottingham",
    "dice": "Cosa c'è davvero nella valigia?",
    "testo": "Gioco di bluff. Metti gli oggetti in valigia, dichiari solo cose innocenti e speri che chi fa la dogana non ti faccia aprire.",
    "gio": [
     3,
     8
    ],
    "min": 30,
    "voglia": [
     "bluff"
    ],
    "url": "app/dichiarare/"
   },
   {
    "id": "alibi",
    "tinta": "#ece2cd",
    "nome": "L'alibi",
    "dice": "Due sospettati, le stesse domande",
    "testo": "Gioco di interrogatori. I sospettati hanno un minuto per inventarsi un alibi, poi rispondono separati alle stesse domande.",
    "gio": [
     3,
     10
    ],
    "min": 20,
    "voglia": [
     "bluff",
     "parlare"
    ],
    "url": "app/alibi/"
   },
   {
    "id": "lupo",
    "tinta": "#2a3558",
    "nome": "Al lupo!",
    "come": "Lupus in Fabula",
    "dice": "Di notte i lupi, di giorno i sospetti",
    "testo": "Gioco di ruoli e sospetti. Di notte i lupi scelgono una vittima, di giorno il paese discute e manda via qualcuno. Il telefono racconta tutto.",
    "gio": [
     4,
     16
    ],
    "min": 30,
    "voglia": [
     "bluff",
     "parlare"
    ],
    "url": "app/lupo/"
   },
   {
    "id": "gregge",
    "tinta": "#8fc4e0",
    "nome": "Il gregge",
    "come": "Herd Mentality",
    "dice": "Rispondi come gli altri, o sei la pecora nera",
    "testo": "Gioco sulla testa degli altri. Non conta la risposta giusta, conta quella che daranno tutti: chi resta da solo prende la pecora nera.",
    "gio": [
     4,
     20
    ],
    "min": 20,
    "voglia": [
     "ridere"
    ],
    "url": "app/gregge/"
   },
   {
    "id": "bottiglia",
    "tinta": "#f8d9b8",
    "nome": "In bottiglia",
    "come": "Just One",
    "dice": "Un indizio a testa, e guai a chi copia",
    "testo": "Gioco di parole, tutti insieme. Date un indizio a testa per far indovinare la parola, ma quelli uguali affondano.",
    "gio": [
     3,
     8
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "url": "app/bottiglia/"
   },
   {
    "id": "tinta",
    "tinta": "#ffd34d",
    "nome": "Che tinta!",
    "come": "Hues and Cues",
    "dice": "Una parola per far trovare un colore",
    "testo": "Gioco di intesa. Uno vede un colore segreto e lo racconta con una parola: gli altri mettono il segnalino dove pensano che sia.",
    "gio": [
     3,
     10
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/tinta/"
   },
   {
    "id": "gatto",
    "tinta": "#4b3930",
    "nome": "Chi è il gatto?",
    "come": "L'impostore",
    "dice": "Qualcuno a cena non sa la parola segreta",
    "testo": "Gioco di parole e sospetti. Tutti sanno la parola segreta tranne il gatto: a turno dite un indizio, poi votate chi secondo voi finge.",
    "gio": [
     3,
     12
    ],
    "min": 10,
    "voglia": [
     "bluff",
     "parlare"
    ],
    "url": "app/gatto/"
   },
   {
    "id": "sintonia",
    "tinta": "#b9ac9b",
    "nome": "Sintonia",
    "come": "Wavelength",
    "dice": "Un indizio per trovare la stazione giusta",
    "testo": "Gioco di intesa. Con un esempio fai capire in che punto sta la stazione fra due opposti, come caldo e freddo; il gruppo gira la manopola.",
    "gio": [
     2,
     12
    ],
    "min": 20,
    "voglia": [
     "parlare",
     "ridere"
    ],
    "url": "app/sintonia/"
   },
   {
    "id": "moka",
    "tinta": "#d6cbbf",
    "nome": "La moka",
    "come": "Passa la bomba",
    "dice": "Dite una cosa e passate il telefono",
    "testo": "Gioco di velocità. Dici una cosa sul tema e passi il telefono in fretta: chi ce l'ha in mano quando esce il caffè si macchia.",
    "gio": [
     2,
     12
    ],
    "min": 10,
    "voglia": [
     "ridere"
    ],
    "url": "app/moka/"
   },
   {
    "id": "acqua",
    "tinta": "#5f9d9b",
    "nome": "Acqua in bocca",
    "come": "Tabù",
    "dice": "Fai indovinare senza dire le parole vietate",
    "testo": "Gioco di parole a squadre. Fai indovinare più parole che puoi senza dire quelle vietate, mentre l'acqua sale.",
    "gio": [
     4,
     20
    ],
    "min": 20,
    "voglia": [
     "ridere"
    ],
    "url": "app/acqua/"
   },
   {
    "id": "telefono",
    "tinta": "#dcb9b2",
    "nome": "Telefono senza fili",
    "come": "Telestrations",
    "dice": "Si disegna, si indovina, si ridisegna",
    "testo": "Gioco di disegno per ridere. Uno disegna una frase, il prossimo scrive che cosa vede, quello dopo lo ridisegna. Alla fine si guarda che pasticcio è uscito.",
    "gio": [
     3,
     12
    ],
    "min": 20,
    "voglia": [
     "ridere"
    ],
    "url": "app/telefono/"
   },
   {
    "id": "cappello",
    "tinta": "#a9b798",
    "nome": "Il cappello",
    "come": "Time's Up!",
    "dice": "Gli stessi biglietti in tre giri",
    "testo": "Gioco a squadre in tre giri con gli stessi biglietti: prima si descrive, poi si dice una parola sola, infine si mima.",
    "gio": [
     4,
     20
    ],
    "min": 30,
    "voglia": [
     "ridere"
    ],
    "url": "app/cappello/"
   },
   {
    "id": "dizionario",
    "tinta": "#e9cd84",
    "nome": "Il dizionario bugiardo",
    "corto": "Dizionario bugiardo",
    "come": "Balderdash",
    "dice": "Parole rare vere, definizioni inventate",
    "testo": "Gioco di parole e bluff. Esce una parola rarissima e ognuno inventa una definizione credibile: bisogna trovare quella vera.",
    "gio": [
     3,
     10
    ],
    "min": 30,
    "voglia": [
     "bluff",
     "ridere"
    ],
    "url": "app/dizionario/"
   },
   {
    "id": "scarabocchio",
    "tinta": "#b7c5d6",
    "nome": "Scarabocchio",
    "come": "Pictionary",
    "dice": "Uno disegna, gli altri indovinano",
    "testo": "Gioco di disegno. Uno guarda la parola e la disegna col dito, gli altri devono indovinarla prima che finisca il tempo.",
    "gio": [
     3,
     20
    ],
    "min": 20,
    "voglia": [
     "ridere"
    ],
    "url": "app/scarabocchio/"
   },
   {
    "id": "incognito",
    "tinta": "#2d2838",
    "nome": "Parole in incognito",
    "come": "Nomi in codice",
    "dice": "Un indizio solo, e attenti al cane",
    "testo": "Gioco di parole a squadre. Il capo dice una parola sola e la squadra deve capire quali toccare sul tavolo. Se tocca il cane, sono guai.",
    "gio": [
     4,
     20
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/incognito/"
   }
  ]
 },
 {
  "id": "parole",
  "nome": "Parole",
  "app": [
   {
    "id": "vadoafondo",
    "tinta": "#0b2a44",
    "nome": "Vado a fondo",
    "come": "Krillion",
    "dice": "Più la risposta è rara, più il gatto scende nel mare",
    "testo": "Quiz sulle risposte rare. Ti chiede, per esempio, un animale: vanno bene tutti, ma quelli a cui non pensa nessuno ti portano più giù nel mare.",
    "gio": [
     1,
     8
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/vadoafondo/"
   },
   {
    "id": "pastina",
    "tinta": "#d8402c",
    "nome": "Pastina",
    "come": "Wordle",
    "dice": "La parola nascosta nel brodo, in sei cucchiaiate",
    "testo": "Gioco di parole. Trova la parola nascosta in sei tentativi: i colori ti dicono quali lettere ci sono e se sono al posto giusto.",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/pastina/"
   },
   {
    "id": "centra",
    "tinta": "#9ed9c6",
    "nome": "Che c'entra?",
    "come": "Connections",
    "dice": "Sedici calamite sul frigo, quattro gruppi da trovare",
    "testo": "Gioco di parole e logica. Sul frigo ci sono sedici parole: dividile in quattro gruppi che hanno qualcosa in comune.",
    "gio": [
     1,
     1
    ],
    "min": 4,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/centra/"
   }
  ]
 },
 {
  "id": "rompicapo",
  "nome": "Rompicapo",
  "app": [
   {
    "id": "linea",
    "tinta": "#0a4fd0",
    "nome": "Linea libera",
    "come": "Arrows Puzzle Escape",
    "dice": "Treni incastrati: tocca quelli che possono uscire",
    "testo": "Rompicapo. I treni sono incastrati e ognuno esce solo dritto: trova l'ordine giusto per liberarli senza tamponare.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/linea/"
   },
   {
    "id": "sumisura",
    "tinta": "#58303c",
    "nome": "Su misura",
    "come": "Size It Up",
    "dice": "Allarga o stringi la sagoma finché è a grandezza vera",
    "testo": "Gioco a occhio. Allarga o stringi una sagoma finché ti sembra della misura vera rispetto all'altra. Più ci vai vicino, più punti fai.",
    "gio": [
     1,
     8
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/sumisura/"
   },
   {
    "id": "cuscino",
    "tinta": "#14595a",
    "nome": "Un gatto per cuscino",
    "corto": "Gatto per cuscino",
    "come": "Queens",
    "dice": "Un gatto per riga, colonna e cuscino, mai vicini",
    "testo": "Rompicapo di logica. Metti un gatto solo in ogni riga, in ogni colonna e su ogni cuscino colorato, senza farli toccare.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/cuscino/"
   },
   {
    "id": "maioliche",
    "tinta": "#ffd84f",
    "nome": "Maioliche",
    "come": "Block Blast",
    "dice": "Incastra le mattonelle e svuota la parete",
    "testo": "Gioco di incastri. Metti i pezzi sulla parete e completa righe e colonne per farle sparire, finché c'è posto.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "calma",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/maioliche/"
   },
   {
    "id": "ricamo",
    "tinta": "#2e6f8e",
    "nome": "Punto croce",
    "come": "Nonogram",
    "dice": "I numeri dicono dove ricamare, poi esce il disegno",
    "testo": "Rompicapo di logica. I numeri dicono quanti punti ricamare in ogni riga e colonna: alla fine viene fuori un disegno.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/ricamo/"
   },
   {
    "id": "spritz",
    "tinta": "#123c38",
    "nome": "Ancora un goccio",
    "come": "Water Sort",
    "dice": "Travasa i colori finché ogni bicchiere ne ha uno solo",
    "testo": "Rompicapo di colori. Travasa le bevande da un bicchiere all'altro finché ognuno contiene un colore solo.",
    "gio": [
     1,
     2
    ],
    "min": 4,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/spritz/"
   },
   {
    "id": "nove",
    "tinta": "#e9f1fb",
    "nome": "Nove in riga",
    "come": "Sudoku",
    "dice": "Sudoku sul quaderno, a gabbie, tascabile o in due",
    "testo": "Il sudoku. Metti i numeri in modo che non si ripetano nelle righe, nelle colonne e nei riquadri. Ci sono anche versioni più piccole e a gabbie.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/nove/"
   },
   {
    "id": "fortuna",
    "tinta": "#ef8a1d",
    "nome": "Porta fortuna",
    "come": "Campo minato",
    "dice": "Attraversa il parco senza pestare le sorprese dei cani",
    "testo": "Gioco di logica. Attraversi il parco casella per casella: i numeri dicono quante sorprese dei cani ci sono intorno. Non pestarle.",
    "gio": [
     1,
     2
    ],
    "min": 4,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/fortuna/"
   },
   {
    "id": "fila",
    "tinta": "#0a4fa3",
    "nome": "Doppia fila",
    "come": "Rush Hour",
    "dice": "Sposta i mezzi e libera la tua macchina",
    "testo": "Rompicapo. La tua macchina è bloccata nel parcheggio: sposta gli altri mezzi avanti e indietro finché può uscire.",
    "gio": [
     1,
     2
    ],
    "min": 4,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/fila/"
   },
   {
    "id": "battelli",
    "tinta": "#a9d9e4",
    "nome": "Tutti a bordo",
    "come": "Mini Metro",
    "dice": "Traccia le linee dei battelli fra le isole",
    "testo": "Gioco di organizzazione. Traccia le linee dei battelli fra le isole e porta i passeggeri dove vogliono, prima che i moli si riempiano.",
    "gio": [
     1,
     1
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/battelli/"
   },
   {
    "id": "martorana",
    "tinta": "#ffcf33",
    "nome": "Martorana",
    "come": "Candy Crush",
    "dice": "Tre frutti in fila su sessanta vassoi",
    "testo": "Gioco di abbinamenti. Scambia due frutti vicini e mettine tre uguali in fila per farli sparire e completare il vassoio.",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/martorana/"
   }
  ]
 },
 {
  "id": "sport",
  "nome": "Sport",
  "app": [
   {
    "id": "goat",
    "tinta": "#0d6b3f",
    "nome": "Ronaldo the GOAT",
    "come": "Rigori",
    "dice": "Rigori, punizioni e parate da campioni",
    "testo": "Gioco di calcio. Tiri rigori e punizioni, e poi vai in porta a parare. C'è anche una coppa da vincere.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "sfida"
    ],
    "url": "app/goat/"
   },
   {
    "id": "rete",
    "tinta": "#ff8f6b",
    "nome": "Solo rete",
    "come": "Basket",
    "dice": "Gara da tre, uno contro uno e schiacciate",
    "testo": "Gioco di basket. Gara da tre, uno contro uno, schiacciate e tiri all'ultimo secondo sul campetto.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "sfida"
    ],
    "url": "app/rete/"
   },
   {
    "id": "palleggi",
    "tinta": "#ffcf1f",
    "nome": "Celo, manca",
    "come": "Palleggi",
    "dice": "Palleggi e trucchi per finire l'album",
    "testo": "Gioco di ritmo. Tieni su il pallone a tempo, fai i trucchi e guadagna le figurine per finire l'album.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "sfida"
    ],
    "url": "app/palleggi/"
   },
   {
    "id": "minigolf",
    "tinta": "#8edfe0",
    "nome": "In buca",
    "come": "Minigolf",
    "dice": "Minigolf in Abruzzo, da uno a sei",
    "testo": "Minigolf fra mare e montagna. Tira col dito e manda la pallina in buca con meno colpi possibile, fra ostacoli e dispetti.",
    "gio": [
     1,
     6
    ],
    "min": 20,
    "voglia": [
     "sfida"
    ],
    "url": "app/minigolf/"
   },
   {
    "id": "bowling",
    "tinta": "#ff6446",
    "nome": "Tutti giù",
    "come": "Bowling",
    "dice": "Bowling coi birilli impauriti, da uno a sei",
    "testo": "Bowling coi birilli impauriti. Lancia la boccia e cerca lo strike, oppure prova i turni matti con ghiaccio, vento e bocce giganti.",
    "gio": [
     1,
     6
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "url": "app/bowling/"
   },
   {
    "id": "gesso",
    "tinta": "#159063",
    "nome": "Gesso",
    "come": "Biliardo",
    "dice": "Biliardo del bar, da uno a sei",
    "testo": "Biliardo in tre dimensioni. Prendi la mira, scegli la forza e manda le palle in buca.",
    "gio": [
     1,
     6
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "url": "app/gesso/"
   },
   {
    "id": "freccette",
    "tinta": "#e8503f",
    "nome": "Centottanta",
    "come": "Freccette",
    "dice": "Freccette di carta, da uno a sei",
    "testo": "Freccette di carta. Lancia col dito e scegli il gioco: scendere da 301 a zero, il cricket, il giro dell'orologio e altri.",
    "gio": [
     1,
     6
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "url": "app/freccette/"
   },
   {
    "id": "biliardino",
    "tinta": "#19b3b1",
    "nome": "Vietato rullare",
    "come": "Biliardino",
    "dice": "Biliardino sulla spiaggia, in due o in quattro",
    "testo": "Il biliardino della spiaggia. Muovi le stecche col dito, tira e para. Come dice il cartello, vietato rullare.",
    "gio": [
     2,
     4
    ],
    "min": 5,
    "voglia": [
     "sfida"
    ],
    "url": "app/biliardino/"
   },
   {
    "id": "ping",
    "tinta": "#9fd0ba",
    "nome": "Ti spiazzo",
    "come": "Ping pong",
    "dice": "Ping pong sul laghetto, telefono in mezzo",
    "testo": "Ping pong veloce, col telefono in mezzo. Rispondi alla pallina e metti in difficoltà chi hai davanti.",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "sfida"
    ],
    "url": "app/ping/"
   },
   {
    "id": "disco",
    "tinta": "#4b0f33",
    "nome": "Disco volante",
    "come": "Air hockey",
    "dice": "Hockey da tavolo in due, telefono in mezzo",
    "testo": "Hockey da tavolo. Colpisci il disco col dito e mandalo nella porta dall'altra parte. Con le sorprese succede di tutto.",
    "gio": [
     1,
     8
    ],
    "min": 5,
    "voglia": [
     "sfida"
    ],
    "url": "app/disco/"
   },
   {
    "id": "tappi",
    "tinta": "#fdfdf6",
    "nome": "Fuoriclasse",
    "come": "Calcio coi tappi",
    "dice": "Il calcio coi tappi sul banco di scuola",
    "testo": "Calcio coi tappi sul banco di scuola. Tira i tappi col dito e segna fra righelli, gomme e quaderni.",
    "gio": [
     1,
     6
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "url": "app/tappi/"
   },
   {
    "id": "bocce",
    "tinta": "#ffc98f",
    "nome": "Boccio io!",
    "come": "Bocce",
    "dice": "Bocce in piazza, tutte di plastilina",
    "testo": "Le bocce in piazza, fatte di plastilina. Tira il più vicino possibile al pallino, o manda via la boccia degli altri.",
    "gio": [
     1,
     6
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "url": "app/bocce/"
   },
   {
    "id": "curling",
    "tinta": "#cfe6f1",
    "nome": "Ramazza!",
    "come": "Curling",
    "dice": "Curling di lana: uno tira, uno spazza",
    "testo": "Curling con le pietre di lana. Fai scivolare la pietra sul ghiaccio e spazza col dito per farla arrivare più lontano.",
    "gio": [
     1,
     6
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "url": "app/curling/"
   }
  ]
 },
 {
  "id": "calcio",
  "nome": "Calcio",
  "app": [
   {
    "id": "undici",
    "tinta": "#1f9a55",
    "nome": "Ne mancano undici",
    "come": "Missing 11",
    "dice": "Una partita famosa, undici nomi da ritrovare",
    "testo": "Quiz di calcio. C'è una partita famosa e devi scrivere i cognomi degli undici in campo, aiutandoti con le lettere colorate.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/undici/"
   },
   {
    "id": "arrivi",
    "tinta": "#ffc917",
    "nome": "Arrivi e partenze",
    "come": "Career Path",
    "dice": "Tutti i trasferimenti di un calciatore: chi è?",
    "testo": "Quiz di calcio. Vedi le squadre in cui ha giocato un calciatore, con gli anni, e devi capire chi è.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "pensare"
    ],
    "url": "app/arrivi/"
   },
   {
    "id": "chie",
    "tinta": "#f4f8fb",
    "nome": "E questo chi è?",
    "come": "Who Are Ya?",
    "dice": "Ruolo, squadra, nazione: ricostruisci il calciatore",
    "testo": "Quiz di calcio. Provi un nome e scopri che cosa ha in comune col calciatore misterioso: ruolo, squadra, nazione, età.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "pensare"
    ],
    "url": "app/chie/"
   },
   {
    "id": "incroci",
    "tinta": "#22b8b4",
    "nome": "Incrocio dei pali",
    "come": "Tiki Taka Toe",
    "dice": "Un calciatore per ogni incrocio della porta",
    "testo": "Quiz di calcio. A ogni casella serve un calciatore che vada bene per la squadra a sinistra e per quella in alto.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "url": "app/incroci/"
   },
   {
    "id": "spogliatoio",
    "tinta": "#7fc4b0",
    "nome": "Dimmi con chi giochi",
    "corto": "Con chi giochi",
    "dice": "Indovina il calciatore dai suoi compagni",
    "testo": "Quiz di calcio. Apri gli armadietti: dentro ci sono i compagni di squadra del calciatore misterioso. Chi è?",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "pensare"
    ],
    "url": "app/spogliatoio/"
   },
   {
    "id": "ragnatele",
    "tinta": "#1f8fe0",
    "nome": "Via le ragnatele",
    "come": "Top Binz",
    "dice": "Il calciatore che nessuno ricorda va all'incrocio",
    "testo": "Quiz di calcio sui nomi dimenticati. Chiede, per esempio, uno che ha giocato nel Milan: più il nome è raro, più il tiro è bello.",
    "gio": [
     1,
     8
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/ragnatele/"
   }
  ]
 },
 {
  "id": "sapere",
  "nome": "Storia e geografia",
  "app": [
   {
    "id": "primadopo",
    "tinta": "#d9472f",
    "nome": "Prima o dopo?",
    "come": "Timeline",
    "dice": "Un anno, un fatto: è successo prima o dopo?",
    "testo": "Quiz di storia. Vedi un anno e un fatto vero: è successo prima o dopo? Poi il timbro svela la data.",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/primadopo/"
   },
   {
    "id": "cheanno",
    "tinta": "#f2b430",
    "nome": "Che anno era?",
    "dice": "Quattro indizi per trovare l'anno",
    "testo": "Quiz di storia. Quattro fatti dello stesso anno, dal più difficile al più facile: capisci quale anno era.",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/cheanno/"
   },
   {
    "id": "incrociati",
    "tinta": "#5a4691",
    "nome": "Si sono incrociati?",
    "dice": "Due personaggi: erano vivi insieme?",
    "testo": "Quiz di storia. Due personaggi famosi di epoche qualsiasi: sono stati vivi nello stesso momento oppure no?",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/incrociati/"
   },
   {
    "id": "dovesta",
    "tinta": "#1c6f9c",
    "nome": "Dove sta?",
    "come": "GeoGuessr",
    "dice": "Metti lo spillo sulla carta muta",
    "testo": "Quiz di geografia. Leggi il nome di un posto e tocca il punto giusto su una carta senza scritte.",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/dovesta/"
   },
   {
    "id": "chepaese",
    "tinta": "#1e7a50",
    "nome": "Che Paese è?",
    "dice": "Sagome, bandiere e capitali",
    "testo": "Quiz di geografia. Riconosci i Paesi dalla sagoma, dalla bandiera o dalla capitale. Più vai avanti, più si fanno rari.",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/chepaese/"
   },
   {
    "id": "piugrande",
    "tinta": "#f29bb2",
    "nome": "Chi è più grande?",
    "dice": "Due Paesi, uno solo è il più grande",
    "testo": "Quiz di geografia. Due Paesi disegnati grandi uguali: quale ha più territorio, o più abitanti?",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "url": "app/piugrande/"
   }
  ]
 },
 {
  "id": "gialli",
  "nome": "Gialli",
  "app": [
   {
    "id": "tascabile",
    "tinta": "#ffd21f",
    "nome": "Giallo tascabile",
    "come": "Murdle",
    "dice": "Sessanta casi: chi, con che cosa e dove?",
    "testo": "Un giallo di logica. Con gli indizi e il taccuino capisci chi è stato, con che cosa e dove. Sessanta casi.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/tascabile/"
   },
   {
    "id": "palazzo",
    "tinta": "#1d1745",
    "nome": "Palazzo dei sospetti",
    "corto": "Palazzo sospetto",
    "come": "Clues by Sam",
    "dice": "Venti inquilini alla finestra: chi è stato?",
    "testo": "Un giallo di logica. Venti inquilini alla finestra: ognuno che scopri ti dice qualcosa sui vicini, finché sai chi è colpevole.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/palazzo/"
   },
   {
    "id": "porta",
    "tinta": "#ff6b8b",
    "nome": "Si è chiusa la porta",
    "corto": "Porta chiusa",
    "come": "Escape room",
    "dice": "Cinque stanze da cui scappare, codici sempre nuovi",
    "testo": "Stanze da cui scappare. Tocca gli oggetti, raccogli quello che serve, trova i codici e apri la porta.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/porta/"
   },
   {
    "id": "torna",
    "tinta": "#ffd400",
    "nome": "Qui non torna",
    "come": "Ace Attorney",
    "dice": "Trova la bugia, smentiscila con la prova, prendi il colpevole",
    "testo": "Un giallo di bugie. Leggi i racconti dei testimoni, trova la frase falsa e smontala con la prova giusta.",
    "gio": [
     1,
     8
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/torna/"
   },
   {
    "id": "testimone",
    "tinta": "#12908c",
    "nome": "Testimone oculare",
    "dice": "Guarda la scena per pochi secondi, poi ricorda tutto",
    "testo": "Gioco di memoria. Guardi una scena per pochi secondi, poi rispondi alle domande o trovi che cosa è cambiato.",
    "gio": [
     1,
     8
    ],
    "min": 6,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/testimone/"
   },
   {
    "id": "lettere",
    "tinta": "#c99f69",
    "nome": "Lettere anonime",
    "come": "Cryptogram",
    "dice": "Messaggi in codice e un colpevole da trovare",
    "testo": "Gioco di codici. A ogni numero corrisponde una lettera: decifra i messaggi e scopri chi li ha scritti.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/lettere/"
   },
   {
    "id": "udienza",
    "tinta": "#c79a62",
    "nome": "Udienza alle nove",
    "dice": "Il giudice sei tu: 18 processi, prove e bugie da smontare",
    "testo": "Gioco di indagine in tribunale. Il giudice sei tu: esamini le prove, fai domande, trovi chi mente e decidi la sentenza.",
    "gio": [
     1,
     1
    ],
    "min": 10,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-27",
    "url": "app/udienza/"
   },
   {
    "id": "altrariva",
    "tinta": "#145356",
    "nome": "L'altra riva",
    "come": "Papers, Please",
    "dice": "Sportello del traghetto di Caronte: chi sale e chi resta?",
    "testo": "Gioco di controlli e di storie. Lavori allo sportello del traghetto di Caronte: confronti i documenti e decidi chi può salire.",
    "gio": [
     1,
     1
    ],
    "min": 8,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-27",
    "url": "app/altrariva/"
   },
   {
    "id": "sonoio",
    "tinta": "#7a2320",
    "nome": "Sono io",
    "come": "That's Not My Neighbor",
    "dice": "Bussano al rifugio: chi è vero e chi è una copia?",
    "testo": "Gioco di mistero, un po' da brividi. Bussano al rifugio nella bufera: confronti faccia e racconti col quaderno e decidi a chi aprire.",
    "gio": [
     1,
     1
    ],
    "min": 8,
    "voglia": [
     "pensare",
     "bluff"
    ],
    "dal": "2026-12-27",
    "url": "app/sonoio/"
   }
  ]
 },
 {
  "id": "carte",
  "nome": "Carte",
  "app": [
   {
    "id": "pazienza",
    "tinta": "#bca6ff",
    "nome": "Santa pazienza",
    "dice": "Quattro solitari, anche in due sulla stessa mano",
    "testo": "Solitari con le carte. Ce ne sono quattro, dal più classico alle scale lunghe, da fare con calma.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/pazienza/"
   },
   {
    "id": "panettone",
    "tinta": "#ffb3c1",
    "nome": "Dopo il panettone",
    "corto": "Panettone",
    "come": "tombola, sette e mezzo",
    "dice": "Tombola, sette e mezzo e mercante in fiera",
    "testo": "I giochi delle feste. Il telefono estrae i numeri della tombola, dà le carte del sette e mezzo e tiene il mercante in fiera.",
    "gio": [
     1,
     8
    ],
    "min": 15,
    "voglia": [
     "ridere",
     "bluff"
    ],
    "dal": "2026-12-25",
    "url": "app/panettone/"
   },
   {
    "id": "sbanca",
    "tinta": "#0f3a5f",
    "nome": "Sbanca!",
    "come": "Balatro",
    "dice": "Combinazioni, compari strani e una sagra da sbancare",
    "testo": "Gioco di carte e combinazioni. Fai coppie, tris e scale per arrivare al traguardo, e fra un tavolo e l'altro prendi compari che cambiano le regole.",
    "gio": [
     1,
     1
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/sbanca/"
   },
   {
    "id": "settebello",
    "tinta": "#98222b",
    "nome": "Settebello",
    "come": "Scopa e briscola",
    "dice": "Scopa e briscola, da soli, in due o a coppie",
    "testo": "Scopa e briscola con le carte italiane. Il gioco conta i punti da solo.",
    "gio": [
     1,
     2
    ],
    "min": 15,
    "voglia": [
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/settebello/"
   },
   {
    "id": "gusto",
    "tinta": "#ffa9bd",
    "nome": "Ultimo gusto",
    "come": "Uno",
    "dice": "Colori, numeri e dispetti: resta senza carte per primo",
    "testo": "Gioco di carte veloce. Metti lo stesso gusto o lo stesso simbolo, fai dispetti agli altri e resta senza carte per primo.",
    "gio": [
     1,
     6
    ],
    "min": 10,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/gusto/"
   },
   {
    "id": "pinella",
    "tinta": "#0fa3a8",
    "nome": "Pinella",
    "come": "Burraco",
    "dice": "Il burraco sotto l'ombrellone, da soli, a coppie o in due",
    "testo": "Gioco di carte classico da ombrellone. Cali scale e gruppi di carte uguali, raccogli gli scarti e provi a farle lunghe.",
    "gio": [
     1,
     2
    ],
    "min": 10,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/pinella/"
   },
   {
    "id": "cucu",
    "tinta": "#1f4a38",
    "nome": "Chi ha il cucù?",
    "come": "Cucù",
    "dice": "Una carta a testa: la tieni o la rifili al vicino",
    "testo": "Gioco di carte semplicissimo. Hai una carta sola: la tieni o la dai al vicino. Chi ha la più bassa perde una vita.",
    "gio": [
     1,
     8
    ],
    "min": 10,
    "voglia": [
     "ridere",
     "bluff"
    ],
    "dal": "2026-12-25",
    "url": "app/cucu/"
   },
   {
    "id": "scala",
    "tinta": "#1b57a8",
    "nome": "Scala B",
    "come": "Slay the Spire",
    "dice": "Quindici piani di vicini da zittire a colpi di carte",
    "testo": "Avventura con le carte. Sali piano per piano e zittisci i vicini a colpi di battute; dopo ogni vittoria il tuo mazzo cresce.",
    "gio": [
     1,
     1
    ],
    "min": 20,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/scala/"
   }
  ]
 },
 {
  "id": "salagiochi",
  "nome": "Sala giochi",
  "app": [
   {
    "id": "gomitoli",
    "tinta": "#1c5a55",
    "nome": "Gomitoli",
    "come": "Suika Game",
    "dice": "Due uguali si fondono, fino al gatto acciambellato",
    "testo": "Gioco di incastri. Lascia cadere i gomitoli: due uguali si fondono in uno più grande, fino al gatto acciambellato.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "calma",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/gomitoli/"
   },
   {
    "id": "vulcano",
    "tinta": "#2a0a33",
    "nome": "Flipper Vulcano",
    "dice": "Respingenti, bersagli e un cratere che erutta palle",
    "testo": "Un flipper. Muovi le palette, colpisci i bersagli e apri il cratere per far eruttare tante palle insieme.",
    "gio": [
     1,
     4
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/vulcano/"
   },
   {
    "id": "gallina",
    "tinta": "#8fdc6a",
    "nome": "Gallina in fuga",
    "come": "Crossy Road",
    "dice": "Un salto alla volta tra Vespe, barche e treni",
    "testo": "Gioco di riflessi. Fai saltare la gallina fra strade, fiumi e binari e cerca di arrivare più lontano possibile.",
    "gio": [
     1,
     8
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/gallina/"
   },
   {
    "id": "orto",
    "tinta": "#34543f",
    "nome": "Giù le zampe",
    "come": "Vampire Survivors",
    "dice": "Difendi l'orto dagli animali affamati fino all'alba",
    "testo": "Gioco di sopravvivenza. Ti muovi con un dito e gli attrezzi colpiscono da soli: resisti agli animali affamati fino all'alba.",
    "gio": [
     1,
     6
    ],
    "min": 5,
    "voglia": [
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/orto/"
   },
   {
    "id": "tovaglia",
    "tinta": "#7cc162",
    "nome": "Giù dalla tovaglia",
    "come": "Difesa a torri",
    "dice": "Difendi il picnic dalle formiche con pepe, toast e peperoncino",
    "testo": "Gioco di difesa. Metti pepe, toast e altri attrezzi lungo la strada per fermare le formiche prima che arrivino alla torta.",
    "gio": [
     1,
     1
    ],
    "min": 8,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/tovaglia/"
   },
   {
    "id": "ghiaccio",
    "tinta": "#12305f",
    "nome": "Rompighiaccio",
    "come": "Ballz",
    "dice": "Palle di neve a rimbalzi per liberare i pinguini",
    "testo": "Gioco di mira. Lancia una raffica di palle di neve che rimbalzano, rompi i blocchi e libera i pinguini.",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/ghiaccio/"
   },
   {
    "id": "fette",
    "tinta": "#ffd400",
    "nome": "Tagliato corto",
    "come": "Fruit Ninja",
    "dice": "Affetta al volo la spesa che salta, mai le pentole",
    "testo": "Gioco di riflessi. La spesa salta in aria e tu la affetti col dito. Le pentole, però, non vanno toccate.",
    "gio": [
     1,
     2
    ],
    "min": 2,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/fette/"
   },
   {
    "id": "pila",
    "tinta": "#ffd7a6",
    "nome": "Torre di pizza",
    "come": "Stack",
    "dice": "Impila i cartoni senza far crollare la torre",
    "testo": "Gioco di precisione. Lascia cadere i cartoni della pizza al momento giusto e tieni la torre in equilibrio.",
    "gio": [
     1,
     6
    ],
    "min": 3,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/pila/"
   },
   {
    "id": "virtuale",
    "tinta": "#2a8f49",
    "nome": "Punta al sette",
    "come": "Calcio virtuale",
    "dice": "Schedine e partite animate, coi gettoni finti",
    "testo": "Schedine per finta. Scegli i risultati, punti gettoni che non valgono niente e guardi le partite animate.",
    "gio": [
     1,
     8
    ],
    "min": 4,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/virtuale/"
   },
   {
    "id": "ruota",
    "tinta": "#0bb3ad",
    "nome": "Gira e rigira",
    "come": "Crazy Time",
    "dice": "La ruota della sagra coi giochi bonus e i gettoni finti",
    "testo": "Una ruota della fortuna da sagra. Punti gettoni finti sulle caselle e speri nei giochi bonus.",
    "gio": [
     1,
     8
    ],
    "min": 3,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/ruota/"
   },
   {
    "id": "sindaco",
    "tinta": "#ffd166",
    "nome": "Fascia tricolore",
    "come": "Reigns",
    "dice": "Sei sindaco di un paesino: resisti cinque anni",
    "testo": "Gioco di scelte. Sei sindaco di un paesino: a ogni richiesta rispondi di sì o di no e tieni in equilibrio cassa, gente, decoro e nervi.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "ridere",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/sindaco/"
   },
   {
    "id": "gattolancio",
    "tinta": "#25418f",
    "nome": "Gatto da lancio",
    "come": "Angry Birds",
    "dice": "Fionda, gatti e castelli pieni di lumache",
    "testo": "Gioco di mira. Tira i gatti con la fionda e fai crollare i castelli pieni di lumache. Ogni gatto ha la sua specialità.",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "ridere",
     "sfida"
    ],
    "dal": "2026-12-25",
    "url": "app/gattolancio/"
   },
   {
    "id": "luminarie",
    "tinta": "#3a2280",
    "nome": "Luminarie",
    "come": "Peggle",
    "dice": "Una pallina che rimbalza e accende la festa di paese",
    "testo": "Gioco di mira e rimbalzi. Lancia la pallina e accendi tutte le lampadine rosse della festa di paese.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/luminarie/"
   },
   {
    "id": "briciole",
    "tinta": "#2f9c95",
    "nome": "Briciole",
    "come": "Pac-Man",
    "dice": "Un robot aspirapolvere, quaranta case e i gatti alle calcagna",
    "testo": "Gioco di labirinti. Guidi un robot aspirapolvere: raccogli tutte le briciole senza farti prendere dai gatti.",
    "gio": [
     1,
     1
    ],
    "min": 4,
    "voglia": [
     "sfida",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/briciole/"
   },
   {
    "id": "mokainfinita",
    "tinta": "#12707a",
    "nome": "Moka infinita",
    "come": "Cookie Clicker",
    "dice": "Tocca la moka: il caffè cresce anche quando chiudi",
    "testo": "Gioco che va avanti da solo. Tocchi la moka, compri migliorie e il caffè cresce anche quando chiudi.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma",
     "ridere"
    ],
    "dal": "2026-12-25",
    "url": "app/mokainfinita/"
   },
   {
    "id": "trasloco",
    "tinta": "#e6ebee",
    "nome": "Trasloco",
    "come": "Tetris",
    "dice": "Mobili che cadono: incastrali nel furgone",
    "testo": "Gioco di incastri. I mobili cadono dall'alto: girali e riempi le file del furgone per farle partire.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "sfida",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/trasloco/"
   },
   {
    "id": "allasbarra",
    "tinta": "#cf4436",
    "nome": "Alla sbarra",
    "dice": "Sei tu l'imputato: convinci il giudice e scendi sotto 50",
    "testo": "Gioco di parlantina. Ti accusano di qualcosa di assurdo: scegli le risposte e convinci il giudice a mandarti a casa.",
    "gio": [
     1,
     10
    ],
    "min": 5,
    "voglia": [
     "ridere",
     "pensare"
    ],
    "dal": "2026-12-27",
    "url": "app/allasbarra/"
   },
   {
    "id": "serenissimo",
    "tinta": "#33172b",
    "nome": "Serenissimo",
    "come": "Reigns",
    "dice": "Sei il doge: ogni scelta sposta la città, che si ricorda",
    "testo": "Gioco di scelte e di storie. Sei il doge di una città sul mare: decidi a sinistra o a destra, e la città si ricorda.",
    "gio": [
     1,
     1
    ],
    "min": 10,
    "voglia": [
     "pensare",
     "ridere"
    ],
    "dal": "2026-12-27",
    "url": "app/serenissimo/"
   }
  ]
 },
 {
  "id": "gestionali",
  "nome": "Gestionali",
  "app": [
   {
    "id": "solito",
    "tinta": "#5d3a28",
    "nome": "Il Solito",
    "dice": "Il tuo bar sul lungomare di Montesilvano",
    "testo": "Gestisci il tuo bar sul lungomare. Servi al bancone, conosci i clienti abituali e fai crescere il locale con calma.",
    "gio": [
     1,
     1
    ],
    "min": 20,
    "voglia": [
     "calma"
    ],
    "url": "app/solito/"
   },
   {
    "id": "forchetta",
    "tinta": "#4b2d5f",
    "nome": "La Forchetta di Claude",
    "corto": "La Forchetta",
    "dice": "Una catena di ristoranti in Abruzzo",
    "testo": "Gestisci una catena di ristoranti. Cominci da un locale piccolo in Abruzzo, scegli menù e personale, poi ti allarghi.",
    "gio": [
     1,
     1
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/forchetta/"
   },
   {
    "id": "pescara",
    "tinta": "#0f8fd6",
    "nome": "Mister Pescara",
    "come": "Football Manager",
    "dice": "Dalla Serie C all'Europa, con te in panchina",
    "testo": "Gestisci una squadra di calcio. Scegli la formazione, fai mercato e decidi nei momenti importanti, dalla Serie C all'Europa.",
    "gio": [
     1,
     1
    ],
    "min": 20,
    "voglia": [
     "pensare"
    ],
    "url": "app/pescara/"
   }
  ]
 },
 {
  "id": "relax",
  "nome": "Relax",
  "app": [
   {
    "id": "finestre",
    "tinta": "#5a4336",
    "nome": "Finestre",
    "dice": "Ambienti animati che crescono ogni giorno",
    "testo": "Schermi rilassanti da lasciare aperti. Scegli un ambiente, senti i suoi suoni e guardalo crescere un po' ogni giorno.",
    "gio": [
     1,
     2
    ],
    "min": 20,
    "voglia": [
     "calma"
    ],
    "url": "app/finestre/"
   },
   {
    "id": "civitella",
    "tinta": "#2c3d5c",
    "nome": "Focolare",
    "dice": "Una città che cresce dal paleolitico a oggi",
    "testo": "Una piccola città che vive da sola, dal paleolitico a oggi. Passi ogni tanto, fai un gesto e vedi che cosa è cambiato.",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "url": "app/civitella/"
   }
  ]
 },
 {
  "id": "utili",
  "nome": "Utili",
  "app": [
   {
    "id": "scadenze",
    "tinta": "#2b3233",
    "nome": "Scadenze",
    "dice": "Abbonamenti, bollette e documenti",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "url": "app/scadenze/"
   },
   {
    "id": "bustine",
    "tinta": "#2b2a2f",
    "nome": "Bustine",
    "dice": "Tre frasi da scartare ogni giorno",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "url": "app/bustine/"
   },
   {
    "id": "cielo",
    "tinta": "#121a40",
    "nome": "Il tuo cielo",
    "dice": "I tuoi ricordi diventano stelle",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "url": "app/cielo/"
   },
   {
    "id": "dilemmi",
    "tinta": "#2f2b37",
    "nome": "Dilemmi",
    "dice": "Un dubbio al giorno, con i filosofi",
    "gio": [
     1,
     2
    ],
    "min": 5,
    "voglia": [
     "pensare"
    ],
    "url": "app/dilemmi/"
   },
   {
    "id": "oggi",
    "tinta": "#2a303d",
    "nome": "Oggi nella storia",
    "dice": "Un fatto accaduto proprio in questa data",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "url": "app/oggi/"
   },
   {
    "id": "conto",
    "tinta": "#274638",
    "nome": "Alla romana",
    "come": "Splitwise",
    "dice": "Il conto del ristorante e i gruppi, divisi senza litigi",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma",
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/conto/"
   },
   {
    "id": "contialvolo",
    "tinta": "#22402a",
    "nome": "Conti al volo",
    "dice": "Sconti, percentuali, rate e viaggi, su uno scontrino",
    "gio": [
     1,
     1
    ],
    "min": 1,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/contialvolo/"
   },
   {
    "id": "pesacisu",
    "tinta": "#33234a",
    "nome": "Pesaci su",
    "dice": "I pro e i contro su una bilancia che si inclina davvero",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/pesacisu/"
   },
   {
    "id": "bucato",
    "tinta": "#2c5f69",
    "nome": "Bucato",
    "dice": "Macchie, etichette e che cosa va insieme in lavatrice",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/bucato/"
   },
   {
    "id": "soleluna",
    "tinta": "#2c2a48",
    "nome": "Sole e luna",
    "dice": "Alba, tramonto, luna di stasera e cosa arriva in cielo",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/soleluna/"
   },
   {
    "id": "valigia",
    "tinta": "#1c3f44",
    "nome": "Valigia",
    "dice": "Dimmi dove vai: ti dico cosa mettere e quanti",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/valigia/"
   },
   {
    "id": "dove",
    "tinta": "#1f2945",
    "nome": "Dove l'ho messo?",
    "dice": "Segna dove hai messo le cose e ritrovale in un attimo",
    "gio": [
     1,
     1
    ],
    "min": 1,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/dove/"
   },
   {
    "id": "ceralacca",
    "tinta": "#2a2033",
    "nome": "Ceralacca",
    "dice": "Lettere e previsioni sigillate fino al giorno che vuoi",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma",
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/ceralacca/"
   },
   {
    "id": "fiocco",
    "tinta": "#5a2f38",
    "nome": "Fiocco",
    "dice": "Idee regalo tutto l'anno, compleanni e cosa hai già dato",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/fiocco/"
   },
   {
    "id": "quantomanca",
    "tinta": "#234c70",
    "nome": "Quanto manca",
    "dice": "Giorni che mancano, e l'ultima volta che hai fatto una cosa",
    "gio": [
     1,
     1
    ],
    "min": 1,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/quantomanca/"
   },
   {
    "id": "tieniloamente",
    "tinta": "#1a4a45",
    "nome": "Tienilo a mente",
    "come": "Anki",
    "dice": "Schedine per ricordare, cinque minuti al giorno",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-25",
    "url": "app/tieniloamente/"
   },
   {
    "id": "comesidice",
    "tinta": "#2c3f74",
    "nome": "Come si dice?",
    "dice": "Frasi da viaggio in sei lingue, con pronuncia e cartello",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/comesidice/"
   },
   {
    "id": "chisegna",
    "tinta": "#27443a",
    "nome": "Chi segna?",
    "dice": "Il segnapunti per le carte: fa le somme e dice chi ha vinto",
    "gio": [
     1,
     1
    ],
    "min": 20,
    "voglia": [
     "parlare"
    ],
    "dal": "2026-12-25",
    "url": "app/chisegna/"
   },
   {
    "id": "sete",
    "tinta": "#4a5a2c",
    "nome": "Sete",
    "dice": "Le piante di casa si afflosciano quando è ora di bagnarle",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/sete/"
   },
   {
    "id": "fresco",
    "tinta": "#28566a",
    "nome": "Fresco",
    "dice": "Che cosa hai in frigo e quanti giorni dura ancora",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/fresco/"
   },
   {
    "id": "cartacanta",
    "tinta": "#303f70",
    "nome": "Carta canta",
    "dice": "Diciotto lettere già pronte: disdette, reclami, rimborsi",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/cartacanta/"
   },
   {
    "id": "sanguefreddo",
    "tinta": "#6e2a22",
    "nome": "Sangue freddo",
    "dice": "Primo soccorso passo per passo, con i disegni e il ritmo",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/sanguefreddo/"
   },
   {
    "id": "fotocopia",
    "tinta": "#6b4c1a",
    "nome": "Fotocopia",
    "dice": "Fotografi un foglio e diventa un PDF dritto e pulito",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/fotocopia/"
   },
   {
    "id": "inquadraqui",
    "tinta": "#24564a",
    "nome": "Inquadra qui",
    "dice": "Codici QR per il Wi-Fi, un link, un contatto, WhatsApp",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/inquadraqui/"
   },
   {
    "id": "alloragiusta",
    "tinta": "#3a2d3c",
    "nome": "All'ora giusta",
    "dice": "Dici a che ora arrivare, ti dice quando cominciare",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/alloragiusta/"
   },
   {
    "id": "duerighe",
    "tinta": "#6b3b30",
    "nome": "Due righe",
    "dice": "Le parole giuste per auguri, scuse, grazie e no",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/duerighe/"
   },
   {
    "id": "ultimavolta",
    "tinta": "#4a5a2a",
    "nome": "L'ultima volta",
    "dice": "Da quanto non cambi lo spazzolino? Un tocco e lo sai",
    "gio": [
     1,
     1
    ],
    "min": 1,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/ultimavolta/"
   },
   {
    "id": "cista",
    "tinta": "#234a3f",
    "nome": "Ci sta?",
    "dice": "Sposta i mobili col dito e vedi se passano dalla porta",
    "gio": [
     1,
     1
    ],
    "min": 5,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/cista/",
    "tema": "casa"
   },
   {
    "id": "tegliagiusta",
    "tinta": "#6b3218",
    "nome": "Teglia giusta",
    "dice": "Incolli la ricetta e le dosi cambiano per la tua teglia",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/tegliagiusta/",
    "tema": "casa"
   },
   {
    "id": "cheoresonola",
    "tinta": "#17264f",
    "nome": "Che ore sono là?",
    "dice": "L'ora nel mondo, quando chiamare e quanto dura il volo",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/cheoresonola/",
    "tema": "fuori"
   },
   {
    "id": "leggio",
    "tinta": "#43326e",
    "nome": "Leggio",
    "dice": "Il testo scorre mentre parli, più cartelli giganti",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/leggio/",
    "tema": "scrivere"
   },
   {
    "id": "cheturnofaccio",
    "tinta": "#2b5f8c",
    "nome": "Che turno faccio?",
    "dice": "Il giro dei turni si ripete da solo, coi liberi in due",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/cheturnofaccio/",
    "tema": "tempo"
   },
   {
    "id": "quantaneserve",
    "tinta": "#a9602a",
    "nome": "Quanta ne serve?",
    "dice": "Vernice, piastrelle, parquet, carta e terriccio da comprare",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/quantaneserve/",
    "tema": "casa"
   },
   {
    "id": "daldottore",
    "tinta": "#2f7f76",
    "nome": "Dal dottore",
    "dice": "Disturbi, medicine e misure, col foglio per la visita",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/daldottore/",
    "tema": "me"
   },
   {
    "id": "scatoloni",
    "tinta": "#3f6a94",
    "nome": "Scatoloni",
    "dice": "Il trasloco in ordine: cosa c'è in ogni scatola",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/scatoloni/",
    "tema": "casa"
   },
   {
    "id": "qualecasa",
    "tinta": "#a94f38",
    "nome": "Quale casa?",
    "dice": "Cosa guardare in una visita, e le case a confronto",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/qualecasa/",
    "tema": "casa"
   },
   {
    "id": "ilpieno",
    "tinta": "#a96424",
    "nome": "Il pieno",
    "dice": "Quanto consuma l'auto, quanto costa un viaggio, le scadenze",
    "gio": [
     1,
     1
    ],
    "min": 1,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/ilpieno/",
    "tema": "fuori"
   },
   {
    "id": "chevotomiserve",
    "tinta": "#5a48a6",
    "nome": "Che voto mi serve?",
    "dice": "Media, voto di laurea e quanto prendere la prossima volta",
    "gio": [
     1,
     1
    ],
    "min": 2,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/chevotomiserve/",
    "tema": "tempo"
   },
   {
    "id": "quanteorehofatto",
    "tinta": "#2f7a55",
    "nome": "Quante ore ho fatto?",
    "dice": "Entrata e uscita dal lavoro, e il foglio ore del mese",
    "gio": [
     1,
     1
    ],
    "min": 1,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/quanteorehofatto/",
    "tema": "tempo"
   },
   {
    "id": "nientepanico",
    "tinta": "#6b4310",
    "nome": "Niente panico",
    "dice": "Salta la luce o perde un tubo? Che cosa fare, a passi",
    "gio": [
     1,
     1
    ],
    "min": 3,
    "voglia": [
     "calma"
    ],
    "dal": "2026-12-25",
    "url": "app/nientepanico/",
    "tema": "casa"
   },
   {
    "id": "vostroonore",
    "tinta": "#161718",
    "nome": "Vostro Onore",
    "dice": "Porti una causa, il giudice dà la sentenza e il conto",
    "gio": [
     1,
     2
    ],
    "min": 3,
    "voglia": [
     "pensare"
    ],
    "dal": "2026-12-27",
    "url": "app/vostroonore/",
    "tema": "me"
   }
  ]
 }
];
