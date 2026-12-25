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
|O|m>44|Se vince ancora, emigro. Ho già scelto le tende.|Le porto le valigie|n+8 g-4|Resti, mi mancherebbe|g+7 n+3`.trim().split('\n').map((r, i) => { const [id, w, co, t, a, ea, b, eb] = r.split('|'), ef = s => { const o = { m: {}, su: [], giu: [], poi: 0 }; for (const x of s.split(' ')) { if (x[0] === '+') o.su.push(x.slice(1)); else if (x[0] === '-') o.giu.push(x.slice(1)); else if (x[0] === '>') o.poi = x.slice(1); else o.m[x[0]] = +x.slice(1); } return o; }; return { k: id || 'c' + i, w, co, t, a, b, ea: ef(ea), eb: ef(eb) }; });
if (typeof module !== 'undefined') module.exports = CARTE;
