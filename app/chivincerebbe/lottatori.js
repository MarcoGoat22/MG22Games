// Lottatori: faccina|nome|forza da 1 a 5. Arene: una per riga. Aggiungere solo in fondo.
const LOT = `
🐔|Cento galline|3
🦁|Un leone|3
👵|Una nonna con la ciabatta|3
🐜|Un milione di formiche|3
🦆|Una papera grande come un cavallo|3
🐴|Cento cavalli grandi come papere|3
🥷|Un ninja|3
🏴‍☠️|Dieci pirati|3
🐻|Un orso|3
🦈|Uno squalo con le gambe|3
🧟|Venti zombi lenti|3
🤖|Un robot da cucina arrabbiato|2
🐙|Un polpo con otto spade|4
🦖|Un tirannosauro|5
🐉|Un drago raffreddato|4
🧙|Un mago ubriaco|4
🧛|Un vampiro a dieta|3
🐺|Un lupo mannaro|4
👽|Tre alieni curiosi|3
🦍|Un gorilla|3
🐘|Un elefante|4
🐝|Mille api|3
🦟|Diecimila zanzare|3
🐧|Duecento pinguini|3
🐿️|Trecento scoiattoli|3
🐱|Cinquanta gatti offesi|3
🐶|Venti chihuahua|1
🦢|Un cigno furioso|1
🐐|Una capra che non ha paura di niente|1
🦘|Un canguro pugile|2
🐊|Un coccodrillo|3
🐍|Dieci serpenti|2
🦂|Uno scorpione gigante|4
🕷️|Un ragno grande come una macchina|4
🦅|Un'aquila|2
🦉|Un gufo che sa tutto|1
🐗|Un cinghiale|2
🦏|Un rinoceronte|4
🦛|Un ippopotamo|4
🐆|Un ghepardo|3
🐅|Una tigre|3
🐋|Una balena volante|5
🐬|Dieci delfini molto intelligenti|2
🦑|Un calamaro gigante|4
🦀|Un granchio in armatura|2
🐢|Una tartaruga centenaria esperta di karate|2
🐇|Mille conigli|3
🐁|Diecimila topi|4
🦇|Cinquecento pipistrelli|3
🐓|Un gallo alle cinque del mattino|1
🐄|Dieci mucche|3
🐑|Cento pecore organizzate|3
🐖|Un maiale lottatore|2
🦙|Tre lama che sputano|1
🐪|Un cammello paziente|2
🦒|Una giraffa|3
🦌|Un cervo|2
🦡|Un tasso del miele|2
🦫|Dieci castori con un piano|2
🦔|Un riccio kamikaze|1
🐌|Un milione di lumache|2
🪿|Venti oche|2
🦤|Un dodo in cerca di vendetta|1
🦣|Un mammut|4
🐦|Mille piccioni|3
🧑‍🚒|Dieci pompieri|3
👮|Venti vigili urbani|3
👨‍🍳|Uno chef stellato con i suoi coltelli|2
👩‍🏫|La professoressa di matematica|2
🧑‍⚖️|Un arbitro contestato|1
🤼|Un lottatore di sumo|2
🥊|Un pugile professionista|2
🤺|Uno schermidore olimpico|2
🏹|Un arciere medievale|2
🛡️|Cinque cavalieri medievali|3
🏛️|Una legione romana|5
⚔️|Un gladiatore|3
🪓|Tre vichinghi|3
👸|Una principessa con un drago domestico|4
🤴|Un principe molto vanitoso|1
👶|Cento neonati|1
🧒|Cinquanta bambini pieni di zucchero|3
👴|Dieci nonni al cantiere|2
🧓|Il condominio al completo|3
🤰|Una mamma che ha trovato la stanza in disordine|4
👷|Dieci muratori|3
🧑‍🌾|Un contadino col trattore|3
🚴|Venti ciclisti della domenica|2
🏋️|L'uomo più forte del mondo|3
🧘|Un maestro zen|2
🕺|Un ballerino di tango|1
🎻|Un'orchestra intera|3
🎺|Una banda di paese|2
🤡|Un clown triste|1
🕵️|Un agente segreto|3
🧑‍🚀|Un astronauta|1
🧑‍💻|Un hacker|2
💂|Una guardia reale che non può muoversi|1
🎅|Babbo Natale con le renne|4
🧝|Trenta elfi di Babbo Natale|3
🧹|La Befana|3
🧚|La fata dei denti|2
🧜|Una sirena|2
🧞|Un genio della lampada|5
🧌|Un troll di montagna|4
👹|Un orco|3
👻|Un fantasma permaloso|3
💀|Dieci scheletri ballerini|2
🎃|Una zucca parlante|1
⛄|Un esercito di pupazzi di neve|3
🗿|Una statua che si sveglia|4
🦸|Un supereroe al primo giorno|4
🦹|Un cattivo con un piano complicato|3
⚡|Zeus di cattivo umore|5
🔱|Poseidone|5
🏺|Una mummia|2
🐂|Un minotauro|4
🐴|Un centauro|3
🔥|Una fenice|4
🦄|Un unicorno|3
🐲|Tre draghi cuccioli|3
👾|Un'invasione di alieni pixelati|4
🤖|Un robot gigante con la batteria al due per cento|3
🚗|Un'utilitaria senza guidatore|2
🚜|Un trattore|3
🚛|Un camion dei gelati|2
🚁|Un elicottero|4
🛴|Cento monopattini|2
🛒|Un carrello della spesa indemoniato|1
🧺|Una lavatrice in centrifuga|1
🌀|Un ventilatore gigante|2
🧲|Un magnete enorme|2
🍕|Una pizza larga dieci metri|1
🍝|Un mostro di spaghetti|3
🥖|Un fornaio con cento baguette|2
🍉|Cento angurie che rotolano|2
🌶️|Un peperoncino vivente|1
🧅|Una cipolla gigante|1
🧀|Una forma di parmigiano in discesa|2
🍦|Un gelataio ad agosto|1
☕|Una persona senza caffè|2
😴|Una persona svegliata alle sei di domenica|2
📱|Un influencer con dieci milioni di seguaci|2
📞|Venti operatori di call center|2
🧾|Il commercialista a fine anno|2
🏠|Un agente immobiliare|1
💅|Cinque parrucchiere pettegole|2
🧑‍🎓|Un'aula di studenti il giorno prima dell'esame|2
⚽|Una squadra di calcio amatoriale|3
🏀|Cinque giocatori di basket|3
🏉|Una mischia di rugby|4
🎾|Una tennista con mille palline|2
🏐|Una squadra di pallavolo|3
🛼|Una banda sui pattini|2
🎯|Un campione di freccette|2
🎱|Un tavolo da biliardo volante|1
♟️|Un campione di scacchi|1
🃏|Quattro pensionati che giocano a briscola|1
🌪️|Una tromba d'aria|5
🌋|Un vulcano|5
🌊|Un'onda alta venti metri|5
🌵|Un esercito di cactus|2
🌳|Una foresta che cammina|5
🌻|Mille girasoli che ti fissano|1
🍄|Cento funghi velenosi|2
🪨|Un sasso molto grosso|1
🌩️|Una nuvola che ti segue|2
🕰️|Una persona che ferma il tempo per dieci secondi|4
🫥|Una persona invisibile|3
🪽|Una persona che vola ma pianissimo|2
🧊|Una persona che congela tutto|4
🔊|Una persona con la voce fortissima|2
🐟|Una persona che parla solo coi pesci|1
🍀|La persona più fortunata del mondo|3
🧠|La persona più intelligente del mondo|2
🥸|Dieci agenti in borghese|3
🎩|Un illusionista|2
🪄|Un apprendista stregone|3
📚|Una bibliotecaria silenziosa|2
🧳|Un turista che ha perso l'aereo|2
🎬|Un regista con un megafono|1
🎤|Un cantante lirico|1
🦷|Un dentista|2
💉|Cinque infermiere di ferro|3
🐕|Un branco di cani da pastore|3
🐎|Una carica di cavalli|4
🦎|Mille lucertole|2
🐸|Una pioggia di rane|3
🦭|Venti foche|2
🦥|Un bradipo con un coltello|1
🦝|Dieci procioni ladri|2
🦜|Un pappagallo che conosce i tuoi segreti|1
🦚|Un pavone offeso|1
🦃|Trenta tacchini|2
🐡|Un pesce palla|1
🦞|Un'aragosta grande come un cane|2
`;
const ARE = `
In un campo aperto
In una piscina di gelatina
Al supermercato, di sabato
Su una pista di ghiaccio
In un ascensore fermo
Sul tetto di un treno
In una biblioteca, senza fare rumore
In mezzo al mare, su due pedalò
In un labirinto di siepi
Dentro un castello gonfiabile
Al buio completo
Sotto una pioggia fortissima
In un negozio di cristalli
Sulla Luna
Nel Colosseo
In un parcheggio sotterraneo
In un autogrill ad agosto
Su un ponte di corda
In una cucina di ristorante
Nella neve alta un metro
Dentro un museo
A una cena di matrimonio
In un campo di mais
Su un'isola deserta
Nel deserto a mezzogiorno
In una palude
In una discoteca, con la musica al massimo
Sulla spiaggia di Ferragosto
Dentro una metropolitana piena
In un teatro, davanti al pubblico
Con le mani legate dietro la schiena
Avendo una settimana per prepararsi
Senza preavviso, alle tre di notte
Tutti e due molto stanchi
Tutti e due coi pattini
Vince chi fa ridere l'altro
Vince chi arriva primo in cima a una montagna
Vince chi resiste di più senza dormire
Vince chi mangia più pizze
Vince chi convince la giuria
Vince chi nuota più lontano
Vince chi si nasconde meglio
Vince chi conquista una città
Vince chi balla meglio
Vince chi scappa di prigione per primo
Vince chi sopravvive un anno nel bosco
Vince chi gestisce meglio un bar per un giorno
Vince chi fa più paura
Vince chi monta prima un armadio
Vince chi vince a nascondino
Vince chi governa un paese per un mese
Vince chi fa addormentare un neonato
Vince chi trova prima un tesoro
Vince chi pulisce casa più in fretta
In un parco giochi chiuso
Dentro una vasca di palline
In cima a un grattacielo
In un vicolo stretto
In un campo minato di torte
Su un campo di calcio, con gli spalti pieni
`;
const LO = LOT.trim().split('\n').map(r => { const [e, n, f] = r.split('|'); return { e, n, f: +f }; }), AR = ARE.trim().split('\n');
