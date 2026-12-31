// Il trattino basso è lo spazio da riempire. Le risposte sono sempre cose, persone o gesti, così stanno bene dappertutto.
const righe = t => t.trim().split('\n').map(x => x.trim()).filter(Boolean);
const FRASI = { tranquillo: righe(`
La casa è piccola, ma c'è posto per _.
Il segreto del ragù della nonna? _.
Non è Natale senza _.
Per il compleanno vorrei solo _.
Chi trova _ trova un tesoro.
In valigia non dimentico mai _.
Il medico mi ha proibito _.
Il nuovo sport olimpico: _.
Attenti al cane. E soprattutto: _.
La vera causa dei ritardi dei treni: _.
Sul biglietto c'era scritto: «Grazie di tutto, specialmente per _».
Il museo ha aperto una sala dedicata a questo: _.
Che cosa c'è in fondo al freezer? _.
Gli extraterrestri sono arrivati e cercano _.
Il parroco ha chiuso la predica parlando per un'ora di una cosa sola: _.
Il mio primo amore? _.
Il gatto mi ha guardato come se fossi _.
Offerta speciale al supermercato: prendi tre, paghi _.
A scuola dovrebbero insegnare una cosa sola: _.
Il mio piano per diventare ricco si basa su questo: _.
Nel presepe quest'anno, al posto del bue: _.
Il vicino del piano di sopra ha comprato _.
Che cosa sente il cane che noi non sentiamo? _.
La nonna ha nascosto sotto il materasso _.
Il sindaco inaugura con orgoglio _.
Il gusto di gelato dell'estate: _.
Prima di dormire conto sempre _.
Il mio animale guida: _.
Le tre parole magiche: per favore, grazie e _.
Il film dell'anno: «_, il ritorno».
Ho aperto l'armadio e mi è caduto addosso _.
Nella ricetta c'era scritto «quanto basta», e io ho messo _.
La gita aziendale prevede _.
Il pezzo forte del pranzo di domenica: _.
Il wifi non va. Al suo posto abbiamo _.
Nuova app per telefono: ti trova in dieci minuti _.
Il mio talento nascosto: _.
Quando sarò in pensione, finalmente: _.
Il fantasma del castello ha paura di una cosa sola: _.
Mai uscire di casa senza _.
Il proverbio dice: a caval donato non si guarda _.
Che cosa ha portato la zia, invece del dolce? _.
Il navigatore dice: «Tra cento metri, _».
Il quadro più caro del mondo raffigura _.
L'ingrediente misterioso delle polpette: _.
Le vacanze perfette: sole, mare e _.
Il condominio ha votato contro _.
L'oroscopo di oggi: attenti, sta arrivando _.
Il supereroe che ci meritiamo: l'uomo con _.
Notizia dell'ultima ora: trovato sulla Luna _.
Il corso serale più richiesto: _.
La mia scusa preferita per arrivare tardi: _.
Il regalo degli sposi agli invitati: _.
Il cuoco si scusa: oggi è finito tutto tranne _.
Che cosa farebbe felice il gatto? _.
Aprendo il pacco sbagliato ho trovato _.
Il preside ha convocato i genitori: in classe c'era _.
Il souvenir perfetto da ogni viaggio: _.
Il nuovo inquilino del terzo piano porta sempre con sé _.
Al posto della statua in piazza metteranno _.
Che cosa c'è sotto il letto? _.
La cartomante ha visto nel mio futuro _.
Il campeggio era bellissimo, poi è arrivato tutto insieme: pioggia, vento e _.
Il discorso di fine anno ringraziava soltanto _.
Nella macchina del tempo è rimasto incastrato _.
Il gioco dell'oca, casella trentuno: _. Torna alla partenza.
Il nonno dice che ai suoi tempi non c'era _.
Che cosa si nasconde nella nebbia? _.
Il premio della lotteria di paese: _.
L'allenatore spiega la sconfitta: «Ci è mancato _».
In fondo all'arcobaleno non c'è l'oro, c'è _.
La ninna nanna comincia così: c'era una volta _.
Il dottore mi ha prescritto, due volte al giorno, _.
Il mago ha tirato fuori dal cilindro _.
L'insegna del nuovo locale dice: «Da noi troverete _».
Perché il treno si è fermato in mezzo ai campi? _.
Nel mio zaino di scuola c'era sempre _.
Il pirata ha sepolto sull'isola _.
Il tormentone dell'estate si intitola «_».
La zia ha lavorato a maglia per tre mesi: ecco _.
Che cosa manca in questa casa? _.
Il postino teme una cosa sola: _.
La maestra ha scritto sul registro: «Portava in classe _».
La vera ottava meraviglia del mondo: _.
Il gatto del vicino mi ha portato in dono _.
Il robot da cucina prepara tutto, anche _.
Il testimone ha dimenticato gli anelli, ma ha portato _.
Il museo delle cere ha appena aggiunto _.
In questo ascensore è vietato trasportare _.
Il profumo dell'anno si chiama «_».
Il primo giorno di dieta ho sognato _.
La squadra ha una nuova mascotte: _.
Il castello è in vendita, compreso _.
Il viaggio organizzato comprende colazione, guida e _.
Sul cartello c'era scritto: «Attenzione, _».
Per fare pace mi ha regalato _.
Il segreto della felicità, secondo il barista: _.
La spedizione al Polo ha scoperto _.
Il concorso di bellezza l'ha vinto _.
Il mio vicino colleziona da anni _.
Che cosa fa la Luna quando non la guardiamo? Cerca _.
Il documentario di stasera: «_, un mistero della natura».
La nonna fa il segno della croce quando vede _.
Che cosa ha interrotto il matrimonio? _.
Il corso di sopravvivenza insegna ad affrontare _.
Nella scatola degli attrezzi c'è tutto, tranne _.
Il sarto ha cucito un vestito apposta per _.
Che cosa ci salverà dal traffico? _.
La fiaba finisce così: e vissero felici e contenti con _.
Il campione, sul podio, ha baciato _.
A mezzanotte la carrozza sparì. Al suo posto, _.
La colazione dei campioni: latte, biscotti e _.
Il telegiornale ha aperto con _.
Che cosa ho comprato alle tre di notte? _.
Il cane ha seppellito in giardino _.
In biblioteca non fanno più entrare _.
Il dizionario, alla parola «disastro», dice: vedi «_».
Sulla nuova banconota ci sarà _.
Ho chiesto al genio della lampada una cosa sola: _.
Il traguardo era a un passo, poi è apparso _.
Il cuoco stellato serve, su un letto di rucola, _.
Il palloncino a forma di cuore era finito, mi hanno dato _.
Durante il temporale è volato via _.
L'astronauta ha guardato dall'oblò e ha visto _.
Che cosa c'è di buono in tv? _.
Il parrucchiere giura: «Avevo in mente _».
Il comandante annuncia: a bordo abbiamo _.
La settimana prossima, in edicola con il primo numero: _.
Il monumento al milite ignoto confina con _.
Il corso di pittura ha un solo modello: _.
Lo scienziato ha passato la vita a studiare _.
Il fioraio ha finito le rose, ma consiglia _.
Il costume di Carnevale più venduto: _.
Il mercatino dell'usato vende a due euro _.
Il bagnino ha salvato dalle onde _.
L'ultima pagina del diario diceva soltanto: _.
In questa famiglia si tramanda da generazioni _.
Il detective ha guardato la stanza e ha detto: «Il colpevole è _».
L'abbinamento perfetto con il vino rosso: _.
La vincita al superenalotto? Tutta spesa per _.
Nel bagagliaio c'è posto solo per _.
Il regista cerca una comparsa che sappia imitare _.
La guida turistica si commuove ogni volta che indica _.
Che cosa ha svegliato tutto il condominio? _.
La valigia pesava troppo: dentro c'era _.
Il francobollo più raro mostra _.
Il giardiniere parla tutte le mattine con _.
Il campanile suona, ma al posto della campana c'è _.
La nuova legge protegge finalmente _.
Il fotografo ha detto «sorridete!», e tutti hanno guardato _.
Se fossi invisibile, la prima cosa che cercherei: _.
La colonna sonora della mia vita: _.
L'aperitivo costa dieci euro perché include _.
Il primo a passare sul nuovo ponte è stato lui: _.
Il pubblico in piedi applaudiva _.
Che cosa tiene unita questa compagnia? _.
Il parco giochi ha una nuova attrazione: _.
Il campanello suona, apro, e davanti a me c'è _.
Nel frigo dell'ufficio qualcuno ha lasciato _.
Il premio Nobel va a chi ha inventato _.
Il drago custodiva una principessa e _.
Che cosa ho imparato dalla vita? Mai sottovalutare _.
Sulla mappa del tesoro, al posto della croce, c'era _.
Il lago è famoso per il mostro, ma il vero pericolo è _.
Il coro ha cantato così forte da svegliare _.
Nella casa dei miei sogni c'è una stanza per _.
Nella nuova stagione della serie torna _.
Guardando le nuvole ho riconosciuto _.
Alla fermata dell'autobus aspettavamo in due: io e _.
Il biscotto della fortuna diceva: «Presto incontrerai _».
Il capostazione si scusa: sui binari c'è _.
Per colpa di chi siamo in ritardo? _.
Il bambino ha disegnato la famiglia: mamma, papà e _.
Il veterinario non aveva mai visitato _.
La vacanza alternativa: una settimana chiusi in casa con _.`),
pungente: righe(`
Il motivo vero per cui ci siamo lasciati: _.
Sul profilo per incontri ho scritto che amo i viaggi e _.
Il capo mi ha chiamato in ufficio per parlare di _: era ora.
Al primo appuntamento mai nominare _.
Il testamento dello zio parla chiaro: a tutti voi, _.
La terapia va bene, ma continuo a sognare _.
Che cosa fa mia suocera quando nessuno la vede? _.
Il funerale è stato bellissimo, a parte _.
La mia ex adesso sta con _.
Ho mandato per sbaglio nella chat di famiglia _.
La crisi di mezza età comincia con _.
Il discorso del testimone è finito quando ha nominato _.
Il segreto di un lungo matrimonio: ignorare _.
Nella chat del condominio si litiga da tre giorni per _.
Ho lasciato una stella al ristorante per colpa di _.
Il colloquio andava benissimo, poi ho tirato fuori _.
Che cosa c'è davvero nella crocchetta della mensa? _.
Il mio conto in banca, in due parole: _.
Il personal trainer ha pianto quando ha visto _.
La parte peggiore del cenone: _.
Mi sono licenziato con una lettera brevissima: «_».
La cosa più romantica che mi abbiano mai regalato: _.
Che cosa ha rovinato la foto di gruppo? _.
A letto alle nove, e con me: _.
Quello che i miei genitori non mi hanno mai perdonato: _.
La nuova fiamma di papà ha un difetto: _.
Il vicino mi ha denunciato per _.
La cronologia del mio telefono: ricette, meteo e _.
La foto sulla patente sembra _.
La seduta di coppia si è bloccata quando è saltato fuori _.
Il mio ex mi ha restituito tutto, tranne _.
Che cosa c'è nel cassetto che non si apre? _.
Nel curriculum ho scritto che so gestire _.
La cena aziendale è degenerata quando è arrivato il dolce: _.
Il segreto di famiglia, finalmente svelato: _.
Mia madre al telefono mi chiede sempre se ho visto _.
Che cosa ha fatto scappare il baby sitter? _.
La scusa per non sposarmi: _.
Il vicino mi spia per vedere _.
Al matrimonio dell'ex mi sono presentato con _.
L'eredità della nonna: tre cucchiaini e _.
Il gruppo «Famiglia» è stato chiuso: la zia continuava a mandare _.
Il mio profilo dice «in cerca di amore», ma in realtà cerco _.
Il medico ha guardato la lastra e ha visto _.
La multa dice: «Guidava con _».
Il capo premia l'impiegato del mese con _.
Che cosa mi tiene sveglio alle quattro del mattino? _.
La suocera è rimasta una settimana, con lei anche _.
L'ultima volta che ho pianto? Avevo appena visto _.
Il tatuaggio che rimpiango di più: _.
Il peggior bacio della mia vita mi ha ricordato _.
Ho googlato i miei sintomi: ho _.
Il discorso d'addio al collega è finito con _.
La lista dei desideri di mio marito: birra, silenzio e _.
Il figlio del vicino da grande farà _.
La cosa più strana trovata dopo la festa: _.
Il condominio paga ogni mese per _.
Che cosa mi manca davvero della mia ex? _.
In tribunale ho dovuto descrivere _.
Il mio personal trainer, quando corro, vede _.
Il primo appuntamento è durato dieci minuti: aveva portato _.
La mia faccia quando arriva la bolletta: _.
Il reality mi ha eliminato dopo la lite con _.`) };
const RISPOSTE = { tranquillo: righe(`
un cinghiale
mia suocera
il karaoke
i sensi di colpa
un piccione molto sicuro di sé
la carbonara con la panna
trenta parenti in un bagno solo
un geometra
il silenzio imbarazzato
la pasta scotta
una capra laureata
il parcheggio in doppia fila
un pigiama di flanella
il signore che commenta i cantieri
la vicina che sa tutto
un trattore in centro
una gita in pullman con vendita di pentole
il calzino spaiato
il cugino che fa il DJ
sette chili di pandoro
un ballo di gruppo
la zia che pizzica le guance
il gatto sul tavolo
un tenore in ascensore
il tupperware mai restituito
una riunione che poteva essere un messaggio
l'ultima fetta di torta
un pappagallo pettegolo
il fischietto dell'arbitro
una zanzara alle tre di notte
la moka esplosa
un nano da giardino con gli occhi tristi
il telecomando nel frigorifero
una fila alle poste
un notaio in costume da bagno
il profumo della nonna
la tovaglia delle feste
un mimo che parla troppo
l'aria condizionata a sedici gradi
il cane del vicino, laureando
un'anguria intera
una serenata sotto il balcone sbagliato
la dieta che comincia lunedì
un cavallo in salotto
il selfie con lo zio
le istruzioni in svedese
una vite che avanza sempre
il vigile di buonumore
una medusa timida
un discorso di quaranta minuti
i coriandoli dell'anno scorso
una nonna in motorino
il coro delle voci bianche, ma stonato
un ombrello rotto
un sasso, ma simpatico
una lasagna da competizione
la sabbia nelle lenzuola
il fuorigioco spiegato con le saliere
un maggiordomo pigro
il buongiorno con i fiorellini
un asino di nome Kevin
la password scritta su un foglietto
un trenino di Capodanno a Ferragosto
una stretta di mano sudaticcia
quattro mandarini in tasca
un idraulico puntuale
la felpa rubata a qualcuno
una tromba, suonata male
il bagnino in inverno
lo zaino della seconda media
un tirannosauro educato
un applauso all'atterraggio
la busta piena di altre buste
una partita a briscola finita male
un pesce rosso con le idee chiare
il capotreno che canta
una scala mobile ferma
un cuscino che sa di pollo
il ventilatore a forma di delfino
un ragioniere mascherato
il limoncello fatto in casa
una sedia di plastica che si apre piano piano
un complimento non richiesto
la torta di mele di qualcun altro
la danza della pioggia, riuscita
un orso in cassa integrazione
la foto della carta d'identità
una mozzarella dimenticata in macchina
un astronauta con il torcicollo
il citofono alle sette di domenica
un elefante in punta di piedi
la lista della spesa di uno sconosciuto
un flauto delle medie
il lampadario di zia Pina
una ciabatta volante
un venditore di enciclopedie
il gol della domenica
una statua che ti segue con gli occhi
un frullatore acceso senza coperchio
una lumaca di fretta
il tè freddo caldo
un corso di uncinetto estremo
una foca al volante
l'acqua alta in cucina
un vichingo vegetariano
il panino del casello
un postino innamorato
il piccione di prima, con gli amici
un fenicottero sfrattato
il cugino che sa aggiustare tutto
una cassa di cavolfiori
la bandiera della squadra sbagliata
un bruco con grandi progetti
una sedia a dondolo in corsa
il coro degli alpini
un ornitorinco indeciso
la ricetta segreta di nessuno
un materassino bucato
il pinguino del condizionatore
una collezione di tappi
un pullman di pensionati scatenati
il telegiornale regionale
la sciarpa lunga nove metri
un vaso della zia, purtroppo intatto
il vento contrario
una frittata al volo
il quaderno a quadretti
un torero che ama i tori
una nuvola a forma di naso
il maestro di sci in agosto
un karaoke in finlandese
il pranzo al sacco di ieri
una caccia al tesoro senza tesoro
un gallo che si sveglia a mezzogiorno
la poltrona del nonno
un tostapane con i sentimenti
un litro di aceto
la valigia di qualcun altro
una marmotta con gli occhiali da sole
il termosifone sempre freddo
una cartolina mai spedita
un'orchestra di soli triangoli
il vicino che taglia l'erba all'alba
un cactus bisognoso d'affetto
una gara di sbadigli
la minestra riscaldata
il manuale del perfetto campeggiatore
un cocomero con il pedigree
un bidello filosofo
il costume da bagno di lana
una barca a remi in autostrada
un cammello in affitto
il trapano del sabato mattina
una patata a forma di cuore
un tuffo a bomba
il corso di ballo per principianti assoluti
una scatola vuota molto elegante
il monopattino della nonna
un gufo mattiniero
il sudoku dell'ultima pagina
una montagna di stiro
un maglione che prude
il barista che ricorda tutto
una candela a forma di gatto
un cestino da picnic pieno di formiche
la segreteria telefonica
un cane che capisce il latino
un papavero in un campo di carciofi
il ballo del qua qua
una moneta da due lire
un letto a castello per quattro
l'ultimo dinosauro
il gommista poeta
una foto mossa
un caffè sospeso
una discussione sul bidet
un'ape vegana
il bagaglio a mano gigantesco
la merenda delle quattro
un sindaco in monociclo
un barattolo che non si apre
il lampione che fa cucù
una renna fuori stagione
un tacchino sopravvissuto
il calendario di tre anni fa
una torta a dodici piani
un violino con una corda sola
il riposino pomeridiano
un gettone telefonico
una mongolfiera bucata
il formaggio che cammina da solo
un cuscinetto a forma di ciambella
la cuffia della doccia
un tasso alcolico, inteso come animale
una lezione di sci sul divano
il tappeto volante in riparazione
un orologio che va all'indietro
un rinoceronte in cristalleria
la carta da regalo riciclata
il finale di stagione
un vaso di sottaceti
una squadra di bocce agguerrita
un messaggio in bottiglia, illeggibile
il telefono fisso
una pantofola solitaria
un salvagente a forma di papera
la recita di fine anno
un semaforo innamorato
il freno a mano tirato
uno scoiattolo ragioniere
un budino che trema
una passeggiata sotto la grandine
il cassetto dei cavi misteriosi
un fagiolo magico scaduto
una giraffa in monolocale
il prezzemolo tra i denti
un batterista al piano di sopra
la prozia con la frusta da cucina
un viaggio in Papamobile
un gomitolo grande come una casa
il ragù che bolle da ieri
una capriola venuta male
un pipistrello che ha paura del buio
una panchina ancora fresca di vernice
la felicità in comode rate
un mammut in freezer
il pigiama party dei nonni
una fetta di prosciutto sul cuscino
un bagno chimico con vista
la crema solare in un occhio
il passaggio a livello chiuso
un gioco in scatola senza dadi
una coppia di tartarughe in fuga
il clacson della pescheria
un alieno con la valigetta
una fisarmonica bagnata
la calza bucata della Befana
un cinema all'aperto a gennaio
un raviolo solitario
l'arbitro senza occhiali
un nido sul cappello
la sirena dei pompieri
un'insalata di sole olive
il bigliettino nel cappotto
un giardino zen devastato dal gatto
il miracolo della lavatrice
una bussola ubriaca
un sommelier dell'acqua
la notte dei tortellini viventi
uno stivale pescato
una palla di pelo
la corrente d'aria
un quadro appeso storto
il torcicollo della giraffa
una vasca piena di mandarini
un lombrico ambizioso
il fornaio alle quattro del mattino
la bolla di sapone perfetta
un parente mai visto prima
un trattato sulle ciabatte
uno yeti in cerca di casa
l'abbraccio di un'orsa
un cucchiaio piegato col pensiero
una passata di pomodoro alla finestra
il coniglio del prestigiatore, in pensione
il bis della pasta al forno
un sacco di castagne matte
una zebra a pois
la bicicletta senza sellino
un tuono fuori programma
il congresso mondiale dei nani
un minestrone con vista mare
il raffreddore di un elefante
una zattera di grissini
la vicina con il megafono
un lama da compagnia
tre fratelli identici, ma antipatici
una polpetta contesa
un fantasma allergico alla polvere
la fuga dei piccioni viaggiatori
un treno a vapore giocattolo
un gelato al gusto di niente
una tenda montata al contrario
il profeta del parcheggio
un armadio pieno di primavera
un gabbiano ladro di focaccia
una penna che non scrive
la vetta dell'Everest, ma in ciabatte
un cavolo gigante
un campanaro distratto
una discesa in slittino sulle scale
il sorriso del dentista
un temporale in bottiglia
l'ombrellone in prima fila
una coperta con le maniche
un pesciolino con il complesso di squalo
la ruota di scorta
un gladiatore pacifista
una serata diapositive
un paese intero in cerca del gatto
la banda musicale sotto la finestra
un'oca da guardia
il vaso di Pandora, in offerta
una spada di polistirolo
la crostata intatta
un poeta in fila alle poste
il pulsante da non premere
una formica che solleva il frigo`),
pungente: righe(`
la mia ex
l'avvocato di mia moglie
una vasectomia fai da te
il reparto risorse umane
un tatuaggio con il nome sbagliato
un vecchio conto in Svizzera
la chat segreta senza di me
il costumino leopardato dello zio
una cena di classe con gli stessi rancori
un influencer in lacrime
la mia dignità, usata poco
una scenata al ristorante
un messaggio alle tre: «dormi?»
il mio stipendio
un abbraccio troppo lungo
un esorcista convenzionato
la crisi isterica in corsia
il mutuo trentennale
la mia faccia al mattino
il fidanzato numero sei
una multa da incorniciare
il parrucchino del capo
un pianto liberatorio nel parcheggio
le mutande della fortuna
una setta, ma con un bel giardino
la cugina che vende creme
il divorzio degli altri
tre vodka e una pessima idea
il mio psicologo, che ride
un massaggio dal macellaio
una querela
la foto che doveva restare privata
il testamento cambiato ieri
l'amante, con le valigie
la prova costume, bocciata
una bugia raccontata troppo bene
il vomitino del nipotino
un audio di nove minuti
il coraggio di dire basta
la colite prima degli esami
il mio ex, con la nuova pettinatura
un audio ascoltato in vivavoce
la gelosia retroattiva
il brindisi del cognato
una dieta a base di rimpianti
un avvocato divorzista scontato
la cronologia non cancellata
un matrimonio con il vestito dell'altra volta
la fidanzata immaginaria
tre fidanzati nella stessa pizzeria
il bagno della discoteca
un licenziamento con torta
la zia ubriaca al microfono
un selfie in ospedale
la bilancia che dice la verità
un prestito tra amici, ex amici
il codice fiscale tatuato
un perizoma sul lampadario
il pigiama sexy, ma di pile
una promessa fatta alle quattro del mattino
la perquisizione all'aeroporto
un conto aperto in ogni bar
il segreto di mio cognato
la colonscopia
un ex in saldo
un curriculum pieno di fantasia
il parrucchiere vendicativo
una bolletta con troppi zeri
la seconda famiglia dello zio
un guru con la partita IVA sospetta
il massaggio di coppia, da solo
un alibi traballante
il cugino appena uscito
una notte in caserma
un botox fatto in cantina
la crisi dei quarant'anni in decappottabile
il messaggio letto e ignorato
un corso di autostima, rimborsato
la suocera in vestaglia
il testimone innamorato della sposa
una figuraccia in mondovisione
la dentiera nel bicchiere
un tradimento con ricevuta
il buttafuori sensibile
una confessione non richiesta
il gruppo «Solo noi», senza di te
un funerale con aperitivo
il preservativo della seconda media
il mio peso forma, disperso
un bacio dato per scommessa
una lettera anonima, firmata
lo psicologo del mio psicologo
il ricatto del nipote
un matrimonio lampo, con rimborso
la spazzatura del vicino, analizzata
il cappotto dell'amante
un'amnistia per i miei messaggi
un ballo sul tavolo, e poi senza tavolo`) };
