// id | chi | condizione | testo | sinistra | effetti | destra | effetti. Effetti: c cassa, g gente, d decoro, n nervi; +x mette un ricordo, -x lo toglie, >id la carta che arriva dopo
const CARTE = `
in1|S|mai|Buongiorno, sindaco. Questa è la scrivania, quella è la gamba che traballa. Cominciamo?|Prima un caffè|n+5|Cominciamo|g+5
|V||Capo, ho fatto novanta multe in via Roma. Ne faccio altre?|Basta così|g+8 c-6|Vai, Settimio|c+12 g-12
|V||In piazza c'è un'auto parcheggiata dal 1998. La rimuovo?|È un monumento|d-8 g+5|Portala via|d+8 c-5
|V||Vorrei un fischietto nuovo. Quello di adesso fischia da solo.|Tienilo così|n-7|Comprato|c-4 n+5
|V|m>8|Mi hanno proposto un autovelox. Mimetizzato da cespuglio.|È sleale|g+9 c-5|Geniale|c+16 g-14 +velox
|V|velox|L'autovelox ha multato una processione. A sei all'ora, ma ha multato.|Annulla tutto|c-10 g+10|La legge è uguale per tutti|c+8 g-16 n-4
|V|velox|Hanno messo un cappello all'autovelox. Gli sta bene.|Togli il cappello|d+5 g-5|Lascialo|g+9 d-4
|P||Sindaco, il tetto della chiesa piove. Dentro.|Pregheremo|c+4 g-10|Paga il Comune|c-14 g+9 d+6
|P||Le campane suonano alle sei. C'è chi si lamenta. Io le trovo squillanti.|Suonino alle otto|g+4 n+7|Alle sei, da sempre|g-4 n-9 d+4
|P||Il santo patrono quest'anno vorrebbe i fuochi. Me l'ha fatto capire.|Bastano le candele|c+5 g-9|Fuochi grandiosi|c-13 g+13
stat|P|m>5|È sparita la statua di San Procopio. Al suo posto c'è un nano da giardino.|Teniamo il nano|g-6 d-6 n+6 +nano|Cercatela ovunque|c-8 n-6 +cerca
|P|nano|Il nano ha fatto un miracolo. Ha smesso di piovere.|È una coincidenza|g-8|Processione del nano|g+14 d-7 c+5
|V|cerca|Trovata la statua! Era dal sarto, per l'orlo.|Ridiamola al don|g+9 d+5 -cerca|Prima una mostra|c+9 g-4 -cerca
|A||Ho un'idea per il centro: togliamo tutte le panchine, così nessuno si lamenta delle panchine.|No, Brando|n-4 g+5|Procedi|d-9 c+7 g-8
|A||Le propongo uno slogan: «Un Comune in Comune». L'ho pensato in vacanza. Pagata dal Comune.|Restituisci i soldi|c+7 n-6|Bello lo slogan|c-8 g+3
|A|m>10|Se per caso lei si dimettesse, io sarei disponibile. Così, per dire.|Fuori di qui|n-7 g+3|Ti nomino vicesindaco|n+8 g-5 +vice
vic2|A|vice|Da vicesindaco ho cambiato la serratura del suo ufficio. Per sicurezza.|Riprendo le chiavi|n-8 -vice|Lavoro da casa|n+10 d-9 g-6
|A||Tagliamo il nastro di qualcosa? Ho il nastro. Manca il qualcosa.|Prima facciamo il qualcosa|c-9 d+9|Taglia il nastro|g+5 d-5 n+3
|S||La stampante ha smesso di funzionare. E l'ufficio anagrafe ha smesso con lei.|Si scrive a mano|g-8 c+4|Stampante nuova|c-8 g+4 d+4
|S||Ho trovato duemila euro in un cassetto. C'è scritto «emergenze o pizza».|Emergenze|c+10|Pizza|n+11 g+4
|S||Le ho segnato le ferie: due giorni ad agosto. Uno è domenica.|Non mi muovo|n-12 g+5|Vado al mare|n+15 g-8
|S||Il bilancio non torna. Manca una virgola. Dipende da dove la mettiamo.|A sinistra|c-10 n+6|A destra|c+12 n-9
|S|m>6|Le dico una cosa da amica: ha firmato lo stesso foglio tre volte. Erano tre rotonde.|Annulla le altre due|c-5 n-4|Tre rotonde siano|d+4 c-14 g-6
|S||C'è un corso per imparare a dire di no. Le ho iscritto l'assessore al suo posto.|Ci vado io|n+9 c-3|Vada lui|n+3 g+4
rot1|G||Sindaco, il paese ha bisogno di una rotonda. Lo sento qui, nel petto.|Curati, Fumagalli|n-4 d-3|Disegnala|c-9 +rot >rot2
rot2|G|rot|La rotonda è pronta sulla carta. Solo che la carta era più grande dell'incrocio.|Falla più piccola|d+4 c-5 >rot3|Allarga l'incrocio|c-14 g-7 >rot3
rot3|M|rot|Per la rotonda ho del cemento avanzato. Quarantamila tonnellate.|Prendo il necessario|c-7 d+5 >rot4|Prendo tutto|c+6 d-14 >rot4
rot4|G|rot|Al centro della rotonda metterei qualcosa. Un ulivo? Una mia statua?|L'ulivo|d+12 g+5 >rot5|La tua statua|d-9 n+5 g-6 +fuma >rot5
rot5|V|rot|La rotonda è aperta. Un signore gira da stamattina. Dice che sta bene.|Fatelo uscire|g+5 n-3 -rot +rotok|Lasciatelo girare|g+8 n+4 -rot +rotok
|G|fuma|La mia statua piange. È condensa, ma a me ha fatto un certo effetto.|Asciugala|d+4|Biglietto d'ingresso|c+11 g-5
|G||Ho misurato il campanile: pende di due gradi. A Pisa ci campano.|Raddrizzalo|c-15 d+8|Chiamiamo i turisti|c+10 d-6 g+4
|G||Il ponte regge. Più o meno. Dipende da chi ci passa.|Chiudilo|g-11 d+5 n+4|Cartello «solo magri»|g-5 c+4 d-7
|B||Sindaco, il caffè è salito a un euro e trenta. La gente è pronta alla rivolta.|Prezzo libero|g-9 c+3|Caffè calmierato|c-8 g+12
|B||Al bar dicono che lei è troppo buono. Lo dicono male.|Fammi un amaro|n+8 g-3|Offro da bere a tutti|c-7 g+11
|B||Vorrei mettere venti tavolini in piazza. E un pianoforte. E una mucca.|Solo i tavolini|c+7 g+4|Anche la mucca|g+9 d-10 +mucca
|F|mucca|La mucca del bar ha mangiato l'aiuola del Comune. E l'ordinanza che lo vietava.|Riportala nei campi|d+7 g-6 -mucca|Falle un contratto|g+8 c-6
|B||Se chiudete la strada per i lavori, io chiudo il bar. E se chiudo il bar, chiude il paese.|Lavori rimandati|d-9 g+8|Si lavora di notte|c-10 n-8 d+8
|O||La invito a dimettersi. Come ogni martedì.|Oggi è mercoledì|n+5 g+2|Parliamone|n-8 g+6
|O||Presento quattrocento emendamenti. Il trecentosettesimo è una ricetta.|Li leggo tutti|n-15 g+8|Leggo solo la ricetta|n+7 g-6
|O||Suo nipote ha vinto l'appalto delle fioriere. Lei non ha un nipote. Curioso, no?|Rifacciamo la gara|c-9 g+9|È bravo con le fioriere|d+8 g-13
|O|m>14|Potremmo fare qualcosa insieme, per una volta. Io la chiamerei tregua armata.|Mai|n+3 g-8|Tregua|n+9 g+9 +treg
|O|treg|La tregua finisce venerdì. Le ho portato una torta. È avvelenata, metaforicamente.|Mangio la torta|n+6 g+4 -treg|La offro a Brando|n+9 g-3 -treg
|N||Giovanotto, la buca davanti a casa mia ha compiuto dieci anni. Le ho fatto la candelina.|Tappatela|c-7 d+7 g+4|Auguri alla buca|d-8 g+3 n+3
|N||Le ho portato le polpette. Sono centododici. Le conto prima e dopo.|Una basta|n+4 g-3|Mangio tutto|n+12 g+7 d-3
|N||Voglio la panchina all'ombra. Quella al sole è per i nemici.|Piantiamo un albero|c-6 d+10|Sposta la panchina|g+7 d-3
|N||Mio nipote fa il deejay. Lo facciamo suonare alla festa? Fa solo una canzone. Lunga.|Meglio la banda|g-5 d+4|Suoni|g+8 n-10
|N|m>20|Ho sognato che lei diventava presidente. Poi è arrivata una capra e mi sono svegliata.|E la capra?|n+7|Buon segno|g+8 n+3
|R||Sono della Gazzetta del Colle. Due domande: perché, e soprattutto, perché?|No comment|g-9 n+5|Racconto tutto|g+9 n-9
|R||Pubblico la sua foto mentre dorme in consiglio. Le va bene di profilo?|Compro tutte le copie|c-9 n+3|Di profilo sono venuto bene|g+9 d-5
|R||Il titolo di domani è «Il sindaco non ha fatto nulla». È un complimento, da queste parti.|Fammi rettificare|n-6 g-3|Incornicialo|g+7 d-3
|R|m>12|Un lettore sostiene che la fontana sa di gassosa.|Fate le analisi|c-8 d+7|Imbottigliamola|c+15 d-8 +gass
|E|gass|LA REGIONE COMUNICA: la gassosa di fontana non è una categoria riconosciuta. Seguirà modulo.|Chiudiamo la fontana|g-9 d+4 -gass|Compiliamo il modulo|n-12 c+9
|K||Sindaco, ci fai una rampa per lo skate? Adesso usiamo la gradinata del municipio.|Usate quella|d-8 g+6|Rampa vera|c-9 g+10
|K||Abbiamo fatto un murale sul muro della scuola. È lei, ma con le ali.|Copritelo|g-9 d+4|Più ali|g+10 d-4 n+4
|K||Il campetto non ha più le porte. Usiamo due nonni.|Porte nuove|c-7 g+8|I nonni sono d'accordo?|g+3 d-6 n+3
|K||Vorremmo il wifi in piazza. Per studiare. Giuro.|Studiate a casa|g-7 c+3|Wifi per tutti|c-9 g+12
|M||Le regalo un parcheggio. In cambio mi serve solo il parco.|Il parco resta|d+9 c-6 n-3|Affare fatto|c+17 d-17 g-6
|M||Ho un progetto: un grattacielo di sei piani. Per il paese è un grattacielo.|Massimo due|d+6 c-5|Sei piani|c+14 d-12 g-4 +grat
|M|grat|Il grattacielo fa ombra a mezzo paese. L'altra metà è invidiosa.|Buttalo giù|c-16 d+13 g+5 -grat|Affittiamo l'ombra|c+10 g-7
|M||Sponsorizzo la festa del paese. Si chiamerebbe «Cemento in fiore».|No, grazie|c-6 d+6|Ci sto|c+13 d-8 g-3
|M|m>18|In questa valigetta c'è un panino. Un panino molto, molto pesante.|Non ho fame|g+5 c-4 n+3|Apro il panino|c+20 g-8 n-14 +busta
|O|busta|Ho saputo del panino. Ho chiesto anche al salumiere.|Confesso|g-17 n+10 -busta|Quale panino?|n-16 g-6
|C||Miao.|Scendi dalla scrivania|n-6 d+4|Resta pure|n+10 d-4 +gatto
gat2|C|gatto|Il gatto ha timbrato quaranta delibere. Con la zampa. Sono valide.|Annullale|c-6 n-4|Vanno rispettate|g+10 c-5 >gat3
gat3|S|gatto|Il gatto è in testa ai sondaggi. Di parecchio.|Fuori il gatto|g-12 n-5 -gatto|Assessore alle Fusa|g+14 n+8 d-4
|D||La banda ha imparato un pezzo nuovo. Finora ne sapevamo uno.|Suonate quello vecchio|n+4 g-3|Concerto in piazza|g+9 n-8 c-3
|D||Ci manca un trombone. La persona c'è, manca lo strumento. Una volta era il contrario.|Suoni la voce|g-3 n-5 c+3|Compriamo il trombone|c-8 g+8
|D||La banda vorrebbe provare in municipio. Di notte. Con la grancassa.|Fuori paese|g-6 n+7|Va bene|n-13 g+9
|F||I cinghiali sono scesi in paese. Educati, eh. Fanno la fila al bar.|Cacciamoli|c-6 g+4 d+5|Benvenuti|g+4 d-10 +cing
|F|cing|I cinghiali adesso sono residenti. Uno ha chiesto la carta d'identità.|Respinta|g-4 n-5 -cing|Sorrida per la foto|g+10 d-6 n+4
|F||Quest'anno zucchine per tutti. Ne ho undici quintali nel suo ufficio.|Portale via|n-5 g-5|Sagra della zucchina|c+9 g+8 d-6
|F||Il trattore fa rumore? E lei allora? Con quei discorsi?|Trattore dopo le otto|n+7 g-7|Hai ragione|g+8 n-5
|F||Serve acqua per i campi. Oppure per la fontana. Tutte e due non si può.|Alla fontana|d+10 g-9|Ai campi|g+8 d-9 c+4
|I||Ciao sindaco! Faccio un video sul borgo più autentico. Potete togliere gli abitanti?|No|g+5 c-5|Solo per un'ora|c+12 g-11
|I||Il mio video ha due milioni di visite. Adesso vogliono tutti il selfie col suo lampione.|Spegnete il lampione|d+3 c-8 n+5|Biglietto per il lampione|c+15 g-6 d-5
|I|m>9|Le insegno il balletto del momento? Aumenta il consenso, garantito.|Ho una dignità|d+6 g-5|Musica!|g+13 n+4 d-10
|E||LA REGIONE COMUNICA: ci sono fondi per piste ciclabili. Scadenza: ieri.|Peccato|n+4 c-3|Retrodatiamo|c+15 n-11
|E||LA REGIONE COMUNICA: il vostro Comune non risulta esistere. Si prega di confermare.|Confermiamo|n-7 g+3|Se non esistiamo, niente tasse|c+15 g+5 d-10
|E||LA REGIONE COMUNICA: è obbligatorio un piano neve. Il paese è al mare.|Compro uno spazzaneve|c-13 g+6|Spieghiamo che è al mare|n-10 c+4
|E|m>15|LA REGIONE COMUNICA: ispezione tra un'ora. Il presente avviso è partito due mesi fa.|Nascondete tutto|n-11 d+6 c-4|Venite pure|d-8 g+6 n+3
|T||Ho sostituito i lampioni con quelli a risparmio. Risparmiano parecchio: sono spenti.|Accendili|c-9 d+7|Che belle stelle|c+9 d-5 g-5
|T||Le luminarie di Natale costano. Però ho quelle di Carnevale.|Natale è Natale|c-10 d+9 g+5|Coriandoli e presepe|c+4 g+5 d-7
|T||È saltata la corrente in tutto il paese. Hanno acceso i forni insieme. È domenica.|Turni per il forno|g-10 d+4 c+3|Centralina nuova|c-13 g+9
arc1|G|m>7|Scavando per una fogna abbiamo trovato un mosaico romano. O un bagno degli anni Settanta.|Ricopritelo|c+7 d-9|Chiamate gli archeologi|c-8 d+10 +scav >arc2
arc2|X|scav|È romano! Raffigura un uomo che aspetta un documento. È un ufficio comunale.|Museo|c-10 d+12 g+4 >arc3|Riapriamo lo sportello|g+10 c+5 d-5 -scav
arc3|X|scav|Per finire gli scavi dovremmo demolire il municipio. Solo il suo ufficio, in realtà.|Il mio ufficio no|d-9 n+6 -scav|Lavoro in giardino|d+12 n-9 c+9 -scav
gem1|A|m>4|Ci hanno proposto un gemellaggio con una città tedesca. Sono puntuali. Ho paura.|Rimandiamo|g-5 n+4|Benvenuti|c-7 g+7 +gem >gem2
gem2|H|gem|Guten Tag! Noi abbiamo portato birra, salsicce e un orario preciso degli autobus.|Accettiamo la birra|g+12 d-7 n+5 -gem|Accettiamo gli orari|d+10 g-6 n-4 -gem
|X||Sono il restauratore. L'affresco del Trecento ora sorride. Prima no.|Rimettilo triste|c-9 d+7|Sorriso assicurato|g+10 d-7
|V||Ho trovato un signore che dorme nella fioriera. È l'assessore al verde.|Sveglialo|d+6 n-4|Innaffialo|g+9 n+6 d-3
|S||Qualcuno ha scritto «grazie» nel libro dei reclami. L'ufficio è nel panico.|Indagate|n-5 c-3|Incorniciamolo|n+10 g+4
|S|m>11|Le slitta la giunta, il consiglio e pure la schiena. Vuole una sedia nuova?|Quella vecchia va bene|n-10 c+3|Poltrona seria|n+12 c-8 g-5
|A||Aumentiamo la tassa sull'ombra. Chi passeggia sotto gli alberi, paga.|Non esiste|g+5 c-5|Esiste da oggi|c+14 g-15
|A||Vendiamo il campanile a un miliardario. Lui lo lascia qui, dice solo che è suo.|Il campanile è nostro|g+9 c-6|Fattura, prego|c+18 g-15 d-3
|N||Sul mio balcone c'è una bandiera. È una tovaglia. La saluti lo stesso.|Saluto la tovaglia|g+7 n+3|Regolamento balconi|d+8 g-9
|B||Settimio multa i miei clienti mentre pagano. Il caffè costa ottanta euro.|Parlo con Settimio|g+8 c-6|La sosta è sosta|c+9 g-10
|P||Hanno chiesto di sposarsi in due: lui, lei e un drone. Il drone riprende.|Niente drone|d+5 g-4|Viva gli sposi|g+8 d-3 c+3
|P|m>16|Mi hanno detto che non viene mai a messa. Non io. In alto.|Domenica ci sono|g+8 n-5|Ho il consiglio|g-8 n+5
|O||Il mio partito è diventato due partiti. Uno le vota contro, l'altro anche.|Che peccato|n+8 g-3|Tenete duro|g+5 n-4
|R||Sondaggio: il 40% la ama, il 40% no, il 20% pensava fosse il farmacista.|Mi presento casa per casa|n-13 g+15|Farmacista va bene|n+6 g-4
|K||Abbiamo votato a scuola: vogliamo un drago in piazza.|Non ci sono fondi per il drago|g-6 c+3|Drago di cartapesta|c-8 g+13 d+3
|K|m>13|Il trenino del parco va più veloce della corriera. Lo usiamo per andare a scuola.|È pericoloso|g-7 d+5|Linea ufficiale|c+6 g+10 d-7
|F||Ho piantato mais nell'aiuola della rotonda. Era sprecata.|Estirpalo|d+7 g-6|Polenta comunale|g+9 d-6 c+3
|D||Vorremmo scrivere l'inno del paese. Per ora abbiamo «Oh».|Basta così|n+4 g-3|Continuate|g+8 c-5
|T||Il semaforo è verde da tutte le parti. Per ora si salutano.|Aggiustalo|c-7 d+7|La gentilezza funziona|g+6 d-9
|X||L'orologio della torre va indietro di un'ora. Il paese si è abituato.|Riparalo|c-8 d+9 n-3|Cambiamo l'ora al paese|g+4 n+6 d-6
|M||Vuole una piscina comunale? Ho già scavato. Pensavo fosse casa mia.|Riempi la buca|d+5 g-6|Tutti in acqua|c-11 g+15
|M|m>22|Mi candido contro di lei. Ho già i manifesti. Ho solo i manifesti.|In bocca al lupo|n-6 g+4 +cand|Le offro un assessorato|n+6 g-8 c+8
|M|cand|I manifesti li ho attaccati col cemento. Non vengono più via.|Martello pneumatico|c-9 d+9 -cand|Disegnateci i baffi|g+12 d-7 -cand
|I||Un marchio vuole dare il nome al paese. Diventeremmo «Materassi Dormibene».|Teniamo il nome|g+8 c-5|Sogni d'oro|c+19 g-14 n+3
|H||Mi sono perso durante il gemellaggio. Sono passati otto mesi. Mi trovo bene.|La accompagno alla stazione|d+4 g-6|Resti|g+9 n+4
|S||Il Wi-Fi del municipio si chiama «Brando è un incapace». Lo cambio?|Cambialo|n-3 d+4|Lascialo|n+9 g+3 d-3
|V||Ho seguito un corso di gentilezza. Adesso dico «prego» prima di multare.|Bravo|g+6 n+3|E le multe?|c+11 g-7
|N||Mi iscrivo alle Olimpiadi. Specialità: attesa alle poste.|Aprite un altro sportello|c-9 g+11|Forza nonna|g+4 n+6 d-3
|A||La festa dell'albero cade il giorno in cui tagliamo gli alberi. Che faccio?|Niente tagli|d+11 c-7|Festa del tronco|d-12 c+9 g+3
|E||LA REGIONE COMUNICA: siete il Comune più virtuoso. In allegato, la multa per eccesso di virtù.|Paghiamo|c-9 g+4|Ricorso|n-9 c+7
|X|m>25|Dal pozzo si sente una voce. Dice i risultati delle partite, ma del giorno dopo.|Chiudete il pozzo|n+6 c-6|Una schedina piccola|c+18 n-9 g-3
|C|m>19|Miao. Miao miao. Miao.|Traducete|c-5 n+5|Sono d'accordo|g+9 n+4
|T|m>26|Ho collegato per sbaglio il citofono del municipio agli altoparlanti della piazza. Da marzo.|Oh no|n-14 g+9|Buonanotte a tutti|g+13 d-5
|P|m>28|Il coro ha scritto una canzone su di lei. Il ritornello è «speriamo».|Commovente|g+8 n-3|Cambiate il ritornello|n+4 g-6
|B|m>30|Le ho dedicato un panino. Prosciutto, due facce di formaggio e pane raffermo.|Lo assaggio|g+8 n+3|Lo vieto|g-10 d+4 n+3
|R|m>32|Scrivo la sua biografia. Il titolo provvisorio è «Boh».|Mi piace|g+7 n+4|Ci vuole più eroismo|c-6 g+4 n+3
|S|m>40|Mancano pochi mesi alle elezioni. Vuole promettere qualcosa?|La verità|g-6 n+9|La luna|g+14 c-8 n-5
|O|m>44|Se vince ancora, emigro. Ho già scelto le tende.|Le porto le valigie|n+8 g-4|Resti, mi mancherebbe|g+7 n+3
|V||Ho fermato un cavallo in divieto di sosta. Non aveva il disco orario.|Lascialo andare|g+6 c-2|Multa al cavallo|c+7 g-9 n+2
|V||Le strisce pedonali sono sbiadite. Sembrano un consiglio.|Riverniciale|c-7 d+7|Un consiglio basta|c+4 d-7
|V||Mi serve una bicicletta di servizio. Quella di adesso ha il cestino con i fiori.|Tieni i fiori|n+4 d+3|Bici nuova|c-7 d+4 g+2
|V|m>10|Ho multato me stesso per eccesso di zelo. Pago in due rate?|Sei perdonato|n+4 c-2|Rata unica|c+5 n-4 g+2
|V||C'è un gregge in tangenziale. Rispetta la precedenza, devo dire.|Fallo spostare|n-5 d+4|Scortalo tu|g+9 c-2
|V||I bambini giocano a pallone contro il cartello «vietato giocare a pallone».|Sequestra il pallone|d+3 g-12|Togli il cartello|g+5 d-5
|P||Il confessionale scricchiola. Si sentono i peccati fino in piazza.|Olio e silenzio|c-4 g-5 n+4|Aggiungiamo le sedie|g+8 d-6
|P||Vorrei un impianto nuovo in chiesa. L'ultima predica è finita sulla radio dei taxi.|Predica più corta|n+6 g+2|Impianto nuovo|c-8 g+4 d+2
|P||La pesca di beneficenza ha solo premi dell'anno scorso. Anzi, gli stessi pesci.|Metto io i premi|c-6 g+8|È la tradizione|g-7 d+4
|P||In oratorio si è rotto il calciobalilla. Ci giocavo solo io, ma si è rotto.|Si aggiusta|c-4 g+4 n+3|Meno gioco, più orto|g-7 d+7
|P|m>14|Per la processione ci manca un portatore. Lei è robusto, dalla parte sinistra.|Porto il santo|g+7 n-9|Porto l'acqua|g+2 n+4
|A||Ho calcolato che chiudendo i giorni pari risparmiamo la metà.|E quelli dispari?|n+4 g+2 c-4|Proviamo|c+13 g-17 d-3
|A||Propongo un monumento all'assessore ignoto. Io poserei.|Proposta respinta|g+3 n-4|Piccolo, di gesso|d-8 c-3 n+6
|A||Ho perso le chiavi della città. Quelle simboliche. Erano anche quelle del garage.|Rifacciamole|c-5 d+5|Cercale tu|n+5 g-5
|A||Mettiamo il tornello all'ingresso del paese? Un euro a testa, i cani gratis.|No, siamo ospitali|g+4 c-4|Tornello sia|c+16 g-16 d-4
|A|m>18|Mi hanno invitato in televisione a parlare di lei. Che cosa dico?|Il meno possibile|n+5 g-5|La verità, Brando|g+3 n-10
|S||Il telefono squilla da stamattina. Ho risposto: era la segreteria telefonica. La nostra.|Staccalo|n+8 g-9|Rispondi sempre|g+7 n-8
|S||C'è una fila lunghissima allo sportello. In fondo c'è una signora che pensava fosse il pane.|Più impiegati|c-9 g+9|Diamo anche il pane|c-4 g+10 d-4
|S||L'archivio è allagato. Le pratiche più urgenti galleggiano.|Si salva tutto|c-8 n-5 d+6|Si salva chi galleggia|n+8 g-7 c+4
|S||Le ho preparato il discorso. Undici pagine. Il pubblico sta in piedi.|Lo leggo tutto|g-11 d+7 n-3|Dico «buffet»|g+11 c-3
|S|m>9|Ha un'ora libera giovedì. È un errore, ma ormai c'è.|La uso per dormire|n+13 g-11|Ricevo i cittadini|g+8 n-8
|S||È arrivata la fattura della carta. Costa più di quello che ci scriviamo.|Tutto al computer|c+9 g-8 n-3|Fogli scritti piccoli|c+4 n-6 g+2
|G||Ho progettato una fontana che va in salita. L'acqua non è d'accordo.|Una fontana normale|c-6 d+9|Convinci l'acqua|c-10 g+5 n-4
|G||La scala del municipio ha un gradino in più. Cade gente importante.|Toglilo|c-6 d+3 g+2|Cartello «inchino»|g+6 d-5
|G||Servono i dossi davanti alla scuola. Li farei a forma di dorso di balena.|Dossi normali|c-5 d+5|Balene|c-7 g+10 d-2
|G||Il parcheggio nuovo ha posto per nove auto. O per dieci, se si vogliono bene.|Nove bastano|d+4 g-5|Dieci strette|c+9 g+2 d-7
|G|m>16|Vorrei rifare la piazza in discesa. Così la pioggia se ne va. Anche i tavolini.|In piano|d+5 n+3 g-5|In discesa|c-9 d-6 g+8
|B||La macchina del caffè è in sciopero. Io la capisco.|Ne compriamo una|c-7 g+7|Tè per tutti|g-10 n-3 c+4
|B||Vorrei fare l'alba in piazza con la musica. Una volta sola. A settimana.|A mezzanotte a letto|n+6 g-9|Musica|g+10 n-9
|B||Hanno inventato un cocktail con il suo nome. È amaro e dura cinque anni.|Lo assaggio|g+6 n+4 d-4|Cambiate la ricetta|g-5 d+3
|B||Un cliente non esce dal 2003. Posso intestargli il tavolo?|Fallo uscire|g-5 d+4|Diamogli la residenza|g+6 c+3 d-3
|B|m>12|La partita è sul maxischermo del bar o su quello del Comune?|Nel tuo bar|g+4 c-3 n+3|In municipio|g+9 d-10
|O||Chiedo la parola. La tengo per tre ore. Ho portato il cuscino.|Ti ascolto|n-11 g+3|Spegni il microfono|n+7 g-14
|O||Ho contato le buche: sono duecentoquattro. Una l'ho chiamata come lei.|Le chiudiamo|c-10 d+8 g+2|Quale mi somiglia?|n+6 g+2 d-7
|O||La mozione contro di lei è pronta. Manca solo il motivo.|Te lo suggerisco|g+7 n-6|Aspetto fuori|n+6 g-4
|O|m>20|Ho votato a favore per sbaglio. Mi si è incastrata la mano.|Grazie lo stesso|g+2 n+6|Rifacciamo il voto|n-7 g+5 d+3
|O||Il suo discorso di ieri era il mio di tre anni fa. Con gli stessi errori.|Un omaggio|n+4 g-6|Mi scuso|g+4 n-6
|N||La corriera non si ferma davanti a casa mia. Davanti si ferma la mia vicina.|Una fermata in più|c-6 g+3|Parlerò con la vicina|n-7 g+3
|N||Ho lavorato a maglia una sciarpa per la statua. È venuta lunga undici metri.|Bella, la mettiamo|g+7 d-5|Meglio per il ponte|g+6 d+4 c-2 n-4
|N||Giovanotto, sta mangiando? La vedo sciupato. Le ho portato le lasagne.|Una porzione|n+7 g+3|Tutta la teglia|n+13 d-4 g+2 c-1
|N||Al telefono un tale mi vendeva la luce. Io ce l'ho già. Gli ho venduto la mia.|Avvisiamo tutti|g+7 c-4|La assumo|c+10 g+3 d-5
|N|m>17|Il torneo di carte del centro anziani è finito a borsettate. Serve un arbitro.|Arbitro io|n-10 g+7|Vietiamo le borsette|d+6 g-7
|R||Ho una domanda scomoda. La faccio seduto, che è più comodo.|Risposta breve|n+4 g-6|Risposta lunga|g+6 n-8
|R||Il giornale non esce se non succede niente. Può inciampare?|Con garbo|g+7 d-6 n-3|Non inciampo|d+5 g-6 n+2
|R||Abbiamo sbagliato la didascalia: sotto la sua foto c'è scritto «zucca da record».|Rettifica|n+3 g-4 d+4|Grazie per il record|g+9 d-5
|R|m>15|Un sondaggio dice che il cittadino medio non sa chi è lei. Lei lo sapeva?|Manifesti ovunque|c-8 g+5 d-4|Meglio così|n+10 g-8
|K||Abbiamo perso la palla nel cortile del municipio. Anche la seconda. Anche la terza.|Le restituisco|g+5 n-4|Giochiamo insieme|g+8 n+4 d-8
|K||Vorremmo votare anche noi. Abbiamo già deciso: gelato obbligatorio.|Siete piccoli|g-8 d+4|Gelato il lunedì|c-7 g+12
|K||La campanella della scuola suona da sola. Noi non c'entriamo. Quasi.|Chi è stato?|d+6 g-7|Uscita anticipata|g+8 d-7 n+3
|K||Possiamo dipingere i bidoni? Uno lo facciamo a forma di preside.|Solo i bidoni verdi|d+3 g+2 c-3|Anche il preside|g+10 d-6
|M||Ho finito il cemento. È la prima volta che piango in un ufficio pubblico.|Un fazzoletto|n+3 d+6 c-4|Ne ordiniamo altro|c-7 g+2 d-6 n+5
|M||Un centro commerciale nel bosco: le radici le lasciamo, sotto i carrelli.|Il bosco resta|d+10 g+4 c-6|Via libera|c+19 d-17 g-4
|M||Le rifaccio il municipio gratis. Poi parliamo di quella collina.|La collina no|d+6 c-5|Quale collina?|c+15 d-15 g-7
|M|m>15|Asfaltiamo il fiume? Così smette di fare rumore.|Mai|d+8 g+4 c-5|Solo un tratto|c+14 d-15 n+4
|C|m>6|Miao? Miao.|Fuori dall'archivio|d+5 g-7|È tuo, l'archivio|n+7 d-6
|C|m>24|Miao. (Ha portato un topo. È il mouse del suo computer.)|Restituiscilo|n-4 d+2|Bravo micio|n+8 g+3 c-4
|D||Abbiamo suonato al funerale e al matrimonio. Lo stesso pezzo. Hanno pianto tutti e due.|Un pezzo a testa|c-3 g+6|Funziona, tenetelo|g+4 n+2 d-4
|D||La grancassa non passa più dalla porta. È cresciuta lei o è calata la porta.|Allargate la porta|c-8 g+6|Suonate fuori|g+7 n-6
|D||Per il concorso ci servono le divise nuove. Quelle di adesso sono di tre bande diverse.|Divise nuove|c-10 d+8 g+2|Tre bande, tre colori|g+6 d-6
|D|m>14|Il maestro ha perso la bacchetta. Dirige con un grissino, ma lo mangia.|Compriamo una bacchetta|c-4 d+5|Più grissini|g+6 c-2 n+3 d-3
|F||La mia capra ha vinto il concorso di bellezza. Vuole una stretta di mano ufficiale.|Una stretta veloce|g+8 d-3|Mando un messo|g-5 d+4
|F||Il profumo del letame disturba i turisti. A me disturba il profumo dei turisti.|Concimi solo di notte|g-11 c+7 d+3|È aria di campagna|g+8 c-7
|F||Ho un pomodoro con la sua faccia. Lo vendo o lo mangio?|Lo comprerei io|c-4 n+4 g+3|Metti in insalata|g+4 n-5
|F||La grandine ha bucato le zucche. Però adesso sono pronte per Halloween.|Un aiuto ai campi|c-10 g+7|Mercatino delle zucche|c+6 g+2 d-5
|F|m>18|Le galline fanno meno uova. Dicono che è la situazione politica.|Parlo alle galline|n-5 g+8|Colpa dell'opposizione|n+5 g-6
|I||Vorrei sposarmi per finta nella sua piazza. Con trecento invitati veri.|Le finte nozze no|d+4 c-3 g+2|Affittiamo la piazza|c+15 g-9 d-5
|I||Il borgo è bellissimo, ma si potrebbe spostare un po' più vicino al tramonto?|No|n+3 c-4 g+2|Orologio avanti|c+10 g-10 d-3
|I||Ho assaggiato il piatto tipico in diretta. Era la decorazione del tavolo.|Menu con le figure|c-5 g+2 d+2|Da oggi è tipico|c+12 g+3 d-8
|I|m>13|Le presto la mia luce ad anello. Così nei video sembra riposato.|Resto stanco|g+3 n-4|Accendi|g+5 n+5 d-8
|E||LA REGIONE COMUNICA: il modulo 12 va compilato in tre copie. Le copie vanno compilate.|Compiliamo|n-11 c+10|Una copia, tre firme|n+3 c-5 g+2
|E||LA REGIONE COMUNICA: da oggi il lunedì conta come festivo. Solo sul sito.|Lavoriamo lo stesso|n-9 d+3 c+5|Festa|g+9 n+6 c-8
|E||LA REGIONE COMUNICA: il vostro fiume risulta in ritardo con i pagamenti.|Paga il Comune|c-8 d+5|Il fiume farà ricorso|n-8 g+5
|E|m>12|LA REGIONE COMUNICA: vince il premio «Borgo fiorito» chi pianta almeno un fiore.|Un fiore solo|c+5 d+3 g-5|Diecimila gerani|c-12 d+13 g+2
|T||Il citofono del municipio risponde da solo. È più educato di prima.|Riparalo|c-2 d+4|Assumiamolo|g+5 c+3 n+3 d-4
|T||Ho messo i sensori ai lampioni: si accendono quando passa un gatto.|Anche per le persone|c-7 g+6|Bravi gatti|n+5 g+2 d-5
|T||Ho collegato la fontana alla musica. Però sa soltanto la marcia nuziale.|Staccala|d+4 g-4 c+3|Che bello|g+8 n-4 c-2
|T|m>19|La colonnina per le auto elettriche carica i telefoni. Le auto le scarica.|Sostituiscila|c-7 d+3|Ricarica telefoni|g+6 c+6 d-7
|X||Ho trovato un'anfora sotto il bar. Dentro c'era uno scontrino. Romano.|In museo|c-5 d+9|In vetrina al bar|g+5 c+6 d-6
|X||Il quercione della piazza ha seicento anni e chiede tranquillità. In un certo senso.|Recinto e silenzio|d+9 g-7 c-2|Festa di compleanno|g+6 d-5 c-2
|X||Il dialetto locale ha undici parole per dire «dopo». Nessuna per «subito».|Un vocabolario|c-5 g+5 d+3|Non traduciamo|n+5 c+2 g+2
|X|m>21|Dalle mie ricerche risulta che questo paese è stato fondato per sbaglio.|Segreto|n+5 d+2 g-4|Festa dello sbaglio|g+6 c+5 d-7
|H|m>12|La vostra corriera è arrivata puntuale. Io ho pianto. Era quella di ieri.|Rifacciamo gli orari|c-7 g+6 d+2|Benvenuto da noi|g+5 n+4 d-4
|H|m>20|A casa mia la raccolta ha sette bidoni. Qui ne vedo uno, e dentro c'è un signore.|Sette bidoni|c-8 d+13 g-6|Il signore sta bene|g+6 d-7
bib1|S|m>5|In biblioteca manca un libro. È quello su come si trovano i libri.|Compriamolo|c-4 d+2 g+2|Cerchiamolo bene|n-6 +libro >bib2
bib2|K|libro|Il libro ce l'ha la nonna Ines da quarant'anni. Dice che non l'ha ancora finito.|Lo renda subito|d+6 g-12 -libro|Le proroghiamo il prestito|g+9 d-3 -libro
fant1|V|m>9|Di notte in municipio si accende una luce. Ho mandato una pattuglia. Cioè sono andato io.|Lascia perdere|n-6 c+5|Che cosa hai visto?|n-5 g+2 +fant >fant2
fant2|S|fant|Il fantasma del municipio è il sindaco del 1910. Vuole finire una riunione.|Chiamiamo il don|g+2 c-2 -fant|Lo facciamo parlare|n-7 g+5 >fant3
fant3|P|fant|Ho parlato col fantasma. Dice che il bilancio del 1910 tornava. Il suo no.|Visite notturne a pagamento|c+15 d-6 n-4 -fant|Consulente a titolo gratuito|c+8 n-6 d+5 -fant
fes1|B|m>8|Il paese qui accanto fa la Sagra del Raviolo. Con la nostra ricetta.|Lasciamo stare|n+5 g-10|Facciamo la nostra|c-6 g+4 +sagra >fes2
fes2|N|sagra|Per la sagra ho impastato da sola duemila ravioli. Il ripieno è un segreto. Anche per me.|Assaggiamo prima|n-6 g+2 >fes3|Ci fidiamo|g+6 d-3 >fes3
fes3|R|sagra|Alla sagra sono venuti in ventimila. Ne avevamo previsti sessanta.|Chiudiamo le strade|g-10 d+6 c+6 -sagra|Raviolo a metà|c+17 g+3 d-12 -sagra
tun1|G|m>11|Scavando un parcheggio ho trovato una galleria. Va verso il paese vicino. In discesa.|Tappala|c-5 d+5|Vediamo dove porta|n-4 g+4 +tunnel >tun2
tun2|T|tunnel|La galleria finisce nella cantina del sindaco vicino. Ha un ottimo rosso.|Torna subito su|d+4 g-4 -tunnel|Un brindisi diplomatico|n+9 g+5 >tun3
tun3|H|tunnel|Ho fatto il giro della galleria con la guida. La guida ero io.|Galleria turistica|c+13 d-5 g+2 -tunnel|Resti un segreto|n+7 c-2 -tunnel
|V|m>5|Hanno rubato il cartello «zona sorvegliata». Mentre la sorvegliavo.|Cartello nuovo|c-3 d+5|Tu va' a riposare|n+5 g+2 d-5
|S||Il distributore del corridoio dà il resto in caramelle. Il bilancio pure.|Ripariamo il bilancio|c+10 n-9|Caramelle|n+7 g+2 c-3
|A||Ho invitato un ministro. Ha confermato un suo sosia.|Annulliamo|g-7 d+4 c+4|Tappeto rosso|g+8 c-7 d+2
|B||Il gelato al gusto «Comune» è pronto: si scioglie prima di arrivare al cliente.|Cambia ricetta|g+2 c-2|Ne prendo due|n+5 g+4 c-4
|N||Le poste mi hanno consegnato una lettera del 1974. Era una multa. La pago?|Condonata|g+7 c-2|Con gli interessi|c+8 g-13
|K||Per la recita ci manca un albero. Lei sta fermo benissimo.|Faccio l'albero|g+11 n-4 d-3|Ho una riunione|g-7 n+3
|F||Lo spaventapasseri ha preso più voti di Brando al comitato agricolo.|Si rivota|g-6 n-3 d+2|Complimenti a lui|g+6 n+3 d-3
|D||Il triangolo si è esibito da solo per quaranta minuti. Un trionfo. Dice lui.|Bis|g+5 n-7|Una medaglia|c-3 g+5 n+4
|O||Le propongo un confronto pubblico. In piazza, a pari sgabello.|Accetto|g+5 n-8|Lo sgabello è rotto|n+4 g-11
|R||Pubblichiamo gli stipendi del Comune. Il suo l'hanno preso per un refuso.|Pubblicate|g+7 n-4|Un anno di abbonamento|c-5 n+6
|I||Il tuo cane può diventare famoso. Come, non hai un cane? Allora il gatto.|Il gatto non si tocca|n+5 g+2 c-2|Calendario del gatto|c+12 g+2 d-5
|P||Ho benedetto i trattori, le moto e un tagliaerba. Adesso c'è la fila dei monopattini.|Benedizione generale|g+5 n+2 c-2|Solo su appuntamento|d+5 g-5
|X|m>8|Ho analizzato l'aria del paese: pulita, con note di soffritto.|La vendiamo in barattolo|c+11 d-6 g-5|Più alberi ancora|c-7 d+10
|T||Il cancello automatico si apre solo se gli si parla con dolcezza.|Un telecomando|c-6 d+4 n+2|Ti prego, cancello|g+5 n-6
|M||Ho una betoniera che fa anche il gelato. Non chieda in che ordine.|Chiudila|d+5 g-5 c-2|Un cono, grazie|g+7 d-7 c+6
|G|m>13|La panchina più lunga del mondo: attraversa il paese e due salotti.|Più corta|c-5 g+5 d+4|Fino al mare|c-11 g+8 d-3
|E|m>22|LA REGIONE COMUNICA: siete stati scelti per provare il silenzio obbligatorio.|Obbediamo|n+9 g-14 c+7|Con la banda|g+10 c-6 n-3
|V|m>27|Ho sognato una giornata senza multe. Mi sono svegliato sudato.|Proviamoci|g+10 c-9 n+3|Era un incubo|c+10 g-8
|S|m>30|Ho trovato il suo primo discorso. Prometteva una sola cosa: di essere breve.|Lo rileggo|n-5 g+4|Lo archiviamo|n+4 g-4
|N|m>33|Quando smette di fare il sindaco, viene a potarmi le rose? Il posto è sicuro.|Volentieri|n+9 g+2|Prima finisco qui|g+4 n-5
|K|m>35|Abbiamo scritto un tema su di lei. Titolo: «Una persona con tante carte».|Bellissimo|g+6 n+4|Il voto?|n-3 d+4 g+2
|B|m>38|Se vince ancora le intitolo il tavolino all'angolo. Quello che balla.|Un onore|g+3 n+6|Prima aggiustalo|d+5 c-2`.trim().split('\n').map((r, i) => { const [id, w, co, t, a, ea, b, eb] = r.split('|'), ef = s => { const o = { m: {}, su: [], giu: [], poi: 0 }; for (const x of s.split(' ')) { if (x[0] === '+') o.su.push(x.slice(1)); else if (x[0] === '-') o.giu.push(x.slice(1)); else if (x[0] === '>') o.poi = x.slice(1); else o.m[x[0]] = +x.slice(1); } return o; }; return { k: id || 'c' + i, w, co, t, a, b, ea: ef(ea), eb: ef(eb) }; });
if (typeof module !== 'undefined') module.exports = CARTE;
