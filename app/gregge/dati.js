// Quattro scelte: domanda|1|2|3|4. Vale la risposta più scelta, non quella giusta.
const SCELTE = K.righe(`
Il gelato si mangia…|Cono|Coppetta|Brioche|Dalla vaschetta
La pizza preferita da tutti|Margherita|Diavola|Quattro formaggi|Capricciosa
Se il gregge vincesse un viaggio|Giappone|New York|Maldive|Islanda
L'animale più furbo|Volpe|Gatto|Scimmia|Corvo
Il giorno peggiore della settimana|Lunedì|Martedì|Mercoledì|Domenica sera
Il superpotere che scelgono tutti|Volare|Diventare invisibili|Leggere nel pensiero|Fermare il tempo
La cosa più difficile da trovare in casa|Telecomando|Chiavi|Un calzino|Il caricatore
Il rumore più fastidioso|Zanzara|Trapano|Sveglia|Chi mastica forte
La colazione vera|Cornetto e cappuccino|Latte e biscotti|Uova|Solo caffè
Su un'isola deserta portiamo|Coltello|Libro|Telefono|Un amico
Il mostro più simpatico|Vampiro|Mummia|Fantasma|Lupo mannaro
La pasta che vince|Carbonara|Amatriciana|Pesto|Ragù
Si va tutti|Al mare|In montagna|Al lago|A letto
Il lavoro più pericoloso|Domatore di leoni|Mamma|Pilota|Arbitro
Il film della serata|Commedia|Horror|Avventura|Amore
La stagione migliore|Primavera|Estate|Autunno|Inverno
La verdura più odiata|Broccoli|Melanzane|Finocchi|Cavoletti
Il momento migliore di una festa|L'arrivo|La torta|I balli|Quando si va via
Il colore del gregge|Rosso|Blu|Verde|Giallo
Se foste una macchina|Una Panda|Una Ferrari|Un camper|Un trattore
La bevanda della compagnia|Acqua|Vino|Birra|Spritz
La scusa migliore per il ritardo|Traffico|Sveglia rotta|Parcheggio|Il gatto
La cosa che si perde più facilmente|Pazienza|Ombrello|Occhiali|Soldi
La scuola era bella per|Gli amici|La ricreazione|Le gite|Le vacanze
Il cibo che non si divide|Patatine|Cioccolato|Sushi|Tiramisù
Il miglior posto a sedere al cinema|In fondo al centro|Sul corridoio|In prima fila|Vicino all'uscita
Il regalo che fa contenti tutti|Soldi|Viaggio|Libro|Profumo
Alla fine del mondo resta|Uno scarafaggio|Un gatto|La nonna|Il lievito madre
Lo sport da vedere sul divano|Calcio|Tennis|Pattinaggio|Curling
Il dolce di Natale|Pandoro|Panettone|Torrone|Tutti, grazie
La paura più comune|Ragni|Altezze|Buio|Il dentista
Il primo che si addormenta|Chi guida|Il nonno|Chi ha scelto il film|Il gatto
Come si va al lavoro|Auto|Bici|Treno|Controvoglia
Il personaggio delle favole più antipatico|La matrigna|Il lupo|Il principe|Pinocchio
Quante volte si rimanda la sveglia|Mai|Una|Due o tre|Ho perso il conto
La parte migliore della lasagna|La crosticina|Il centro|L'angolo|Il bis
In ascensore si parla|Del tempo|Di niente|Del piano|Con lo specchio
Il miglior amico in cucina|Aglio|Cipolla|Formaggio|Il telefono per ordinare
Che cosa si fa quando piove|Serie tv|Si dorme|Si cucina|Ci si lamenta
Il vicino peggiore|Chi suona la batteria|Chi trapana|Chi cucina cavoli|Chi parla troppo
Il viaggio in macchina è di chi|Guida|Sceglie la musica|Dorme|Porta i panini
Se il gregge avesse un ristorante|Pizzeria|Trattoria|Sushi|Paninoteca
La cosa più bella del mare|Il bagno|Il sole|Il fritto misto|Tornare a casa
Un milione trovato per strada|Si consegna|Si divide|Si scappa|Si offre da bere
L'elettrodomestico indispensabile|Frigo|Lavatrice|Moka|Lavastoviglie
L'invenzione migliore|La ruota|Internet|Il letto|La pizza
Chi vincerebbe una lotta|Orso|Coccodrillo|Gorilla|Una mamma arrabbiata
La cosa più noiosa|La fila|Le riunioni|Stirare|Le istruzioni
Il gatto pensa sempre|Al cibo|A dormire|A conquistare il mondo|A niente
Il ballo del gregge|Lento|Trenino|Macarena|Nessuno, grazie
La cosa più italiana|La pizza|I gesti|Il caffè|Lamentarsi
L'ora giusta per cenare|Alle 19|Alle 20|Alle 21|Quando è pronto
Il vero capo di casa|Mamma|Papà|Il gatto|Il wifi
Il biscotto da inzuppare|Frollino|Savoiardo|Gocciole|Pane e basta
Il posto dove si pensa meglio|Doccia|Letto|Auto|Bagno
Il messaggio più usato|Ok|Arrivo|Dove sei?|Buongiorno
Il pesce più elegante|Delfino, lo so|Squalo|Pesce rosso|Baccalà
Il numero fortunato del gregge|3|7|13|100
La pianta che sopravvive|Cactus|Basilico|Quella finta|Nessuna
Il dinosauro del cuore|T-rex|Triceratopo|Velociraptor|Quello col collo lungo
Il gusto di gelato del gregge|Cioccolato|Pistacchio|Nocciola|Limone
La festa più bella|Natale|Capodanno|Carnevale|Ferragosto
Il condimento che salva tutto|Olio|Parmigiano|Maionese|Peperoncino
Il panino perfetto|Prosciutto|Mortadella|Salame|Tonno e pomodoro
La parte migliore della pizza|Il bordo|La punta|Il centro|La seconda pizza
Il fritto preferito|Patatine|Calamari|Supplì|Fiori di zucca
La colazione in vacanza|A buffet|Al bar|In camera|Si salta
Il frutto dell'estate|Anguria|Pesca|Ciliegie|Melone
Il frutto dell'inverno|Mandarino|Arancia|Mela|Kiwi
La cosa da non mettere sulla pizza|Ananas|Patatine|Wurstel|Niente, vale tutto
Il dolce al ristorante|Tiramisù|Panna cotta|Cheesecake|Solo il caffè
Il caffè si beve|Espresso|Macchiato|Lungo|Non si beve
La merenda dell'infanzia|Pane e Nutella|Pane e olio|Merendina|Frutta, purtroppo
Il formaggio del gregge|Parmigiano|Mozzarella|Gorgonzola|Pecorino, ovviamente
La salsa per le patatine|Ketchup|Maionese|Tutte e due|Nessuna
L'antipasto migliore|Bruschette|Affettati|Olive|Tutti insieme
Il piatto della domenica|Lasagna|Pasta al forno|Arrosto|Quello che avanza
Lo spuntino di mezzanotte|Pasta|Cereali|Formaggio|Un cucchiaino di Nutella
La bibita del cinema|Cola|Aranciata|Acqua|Portata di nascosto
Il pesce preferito|Tonno|Salmone|Orata|Bastoncini
L'animale da tenere in casa|Cane|Gatto|Pesci|Una pianta
L'animale più carino|Panda|Koala|Gattino|Lontra
L'animale più buffo|Bradipo|Pinguino|Struzzo|Capra
L'animale che comanda nella fattoria|Il gallo|Il cane|L'oca|La mucca
L'insetto da eliminare|Zanzara|Mosca|Scarafaggio|Vespa
Se fossimo un uccello|Aquila|Gabbiano|Pappagallo|Piccione
L'animale più pigro|Bradipo|Gatto|Koala|Mio cugino
L'animale della forza|Leone|Elefante|Formica|Toro
Il cane del gregge|Labrador|Bassotto|Barboncino|Bastardino
Il verso più facile da imitare|Mucca|Pecora|Gallo|Gatto
Il mare più bello è in|Sardegna|Puglia|Sicilia|Un posto segreto
La città italiana da visitare|Roma|Venezia|Firenze|Napoli
La capitale europea preferita|Parigi|Londra|Madrid|Amsterdam
Il viaggio si fa in|Aereo|Treno|Auto|Barca
Il posto in aereo|Finestrino|Corridoio|In mezzo|In prima classe
La valigia si fa|Una settimana prima|Il giorno prima|Un'ora prima|La fa qualcun altro
La cosa che si dimentica in valigia|Spazzolino|Caricatore|Pigiama|Costume
In vacanza si dorme in|Albergo|Appartamento|Tenda|Da amici
Il souvenir che si compra|Calamita|Maglietta|Cibo|Niente
La montagna serve per|Sciare|Camminare|Mangiare|Guardarla da sotto
Il bagno si fa|Subito|Dopo tre ore|Solo i piedi|Mai, è fredda
In spiaggia si sta|Sotto l'ombrellone|Al sole|In acqua|Al bar
La stanza più bella della casa|Cucina|Camera|Salotto|Bagno
Il colore delle pareti|Bianco|Grigio|Giallo|Azzurro
La faccenda più odiata|Stirare|Pulire il bagno|Lavare i piatti|Passare l'aspirapolvere
Chi cucina|Chi ha fame|Chi torna prima|La mamma|Il fattorino
Il lato del letto|Destro|Sinistro|In mezzo|Tutto
Si dorme con|Il pigiama|La maglietta vecchia|Niente|I calzini
La temperatura giusta in casa|18|20|22|Quella che non vuole l'altro
Le chiavi si trovano|In tasca|In borsa|Nella porta|Nel frigo
Il telefono si carica|Di notte|Sempre|All'uno per cento|Quello degli altri
L'applicazione più usata|Messaggi|Foto|Mappe|Banca, con dolore
Un vocale può durare|Dieci secondi|Un minuto|Cinque minuti|Nessun vocale, grazie
La faccina più usata|Quella che ride|Il cuore|Il pollice|Nessuna
La foto del profilo|Sorridente|Di spalle|Col cane|Di dieci anni fa
La suoneria|Silenzioso|Vibrazione|Canzone|Quella di fabbrica
Quando squilla un numero sconosciuto|Si risponde|Si ignora|Si cerca su internet|Si blocca
Il messaggio di gruppo|Si legge|Si ignora|Si silenzia|Si esce
La musica della festa|Anni Ottanta|Latina|Rock|Quella che mette lo zio
Lo strumento da saper suonare|Chitarra|Pianoforte|Batteria|Violino
Il concerto si guarda|Sotto il palco|In tribuna|Attraverso il telefono|Da casa
Il film di sempre|Titanic|Il re leone|Harry Potter|Un film di Natale
Il cartone animato dell'infanzia|Tom e Jerry|Topolino|I Pokémon|Dragon Ball
Il supereroe del gregge|Superman|Batman|Spider-Man|La mamma
Il cattivo più affascinante|Joker|Crudelia|Dracula|Il gatto
La saga da rivedere|Star Wars|Harry Potter|Il Signore degli Anelli|Fantozzi
Il libro si legge|A letto|Sul treno|In spiaggia|Solo la copertina
La materia preferita|Italiano|Matematica|Storia|Ginnastica
La materia più odiata|Matematica|Chimica|Latino|Tutte
Il posto in classe|Primo banco|Ultimo banco|In mezzo|Vicino alla finestra
Si copia|Dal vicino|Dal bigliettino|Dal telefono|Mai, giuro
La merenda a scuola|Pizzetta|Panino|Merendina|Quella degli altri
Lo sport da praticare|Nuoto|Calcio|Corsa|Sollevamento forchetta
Lo sport delle Olimpiadi|Ginnastica|Atletica|Nuoto|Tuffi
In palestra si va|Tre volte a settimana|A gennaio|Per la doccia|Mai
Il ruolo a calcetto|Portiere|Attaccante|Difensore|Chi porta l'acqua
Il gioco da tavolo|Monopoli|Risiko|Scarabeo|Carte
Il gioco di carte|Scopa|Briscola|Scala quaranta|Uno
Quando si perde a un gioco|Si ride|Si chiede la rivincita|Si accusa qualcuno|Si rovescia il tavolo
Il gioco dell'infanzia|Nascondino|Acchiapparella|Campana|Palla avvelenata
Il mestiere da bambini|Astronauta|Calciatore|Veterinario|Maestra
Il lavoro perfetto|Assaggiatore|Bagnino|Viaggiatore|Erede
Il giorno libero ideale|Dormire|Mare|Gita|Divano
Le ferie si fanno|Ad agosto|A giugno|A settembre|Quando decide il capo
La pausa caffè dura|Cinque minuti|Dieci|Venti|Fino a quando ci cercano
Con la lotteria si compra|Una casa|Un viaggio|Un'isola|Il silenzio
La paura in casa di notte|Un rumore|Il buio|Un ragno|La bolletta
La paura in aereo|Decollo|Turbolenza|Atterraggio|Il vicino che parla
Il temporale si guarda|Dalla finestra|Sotto le coperte|Dal balcone|Fuori, bagnati
La neve è|Bellissima|Fredda|Un problema|Una scusa per non uscire
Il caldo si combatte con|Aria condizionata|Ventilatore|Gelato|Lamentele
Il fiore da regalare|Rosa|Girasole|Tulipano|Un cactus
L'albero del gregge|Quercia|Ulivo|Pino|Albero di Natale
Il regalo peggiore|Calzini|Bagnoschiuma|Soprammobile|Niente
Il regalo si apre|Strappando la carta|Con cura|Indovinando prima|Fingendo sorpresa
A un matrimonio conta|Il cibo|La sposa|La musica|Il tavolo dei bambini
Il ballo degli sposi|Valzer|Lento|Coreografia imbarazzante|Saltato
Il momento da foto|Tramonto|Torta|Gruppo|Quando nessuno guarda
La scarpa del gregge|Da ginnastica|Stivale|Sandalo|Ciabatta
Il cappello del gregge|Berretto|Di paglia|Di lana|In testa a un altro
Il vestito dell'armadio più vecchio|Una felpa|Un paio di jeans|Una maglietta|Il cappotto
Il colore dei calzini|Neri|Bianchi|Colorati|Spaiati
Il profumo più buono|Pane caldo|Caffè|Bucato|Pioggia
L'odore peggiore|Piedi|Fogna|Cavolo|Spogliatoio
Il suono più bello|Il mare|Una risata|La pioggia|Il campanello della pizza
La parola più bella|Mamma|Vacanza|Amore|Pronto in tavola
La parola più temuta|Interrogazione|Dentista|Bolletta|Riunione
La frase della mamma|Mettiti la maglia|Hai mangiato?|A che ora torni?|Non sono la tua serva
La frase del papà|Spegni la luce|Chiedi alla mamma|Ai miei tempi|Chi ha finito la benzina?
La frase del nonno|Ai miei tempi|Mangia|Parla più forte|Quanto costa?
Il parente più simpatico|Il nonno|La zia|Il cugino|Quello che arriva tardi
Il soprannome d'amore|Amore|Tesoro|Topolino|Il cognome
Per fare pace serve|Un abbraccio|Del cibo|Tempo|Avere ragione
Il gesto più romantico|Una lettera|Una cena|Un fiore|Portare fuori la spazzatura
Il segreto dell'amicizia|Sincerità|Risate|Fiducia|Non prestarsi soldi
Il vicino ideale|Silenzioso|Che presta lo zucchero|In viaggio|Sordo
In ascensore si guarda|Il soffitto|I numeri|Le scarpe|Lo specchio
Alla cassa si sceglie|La fila corta|La cassiera simpatica|La cassa automatica|Sempre quella sbagliata
Il carrello perfetto|Ordinato|Pieno di dolci|Con una ruota storta|Di qualcun altro
Il parcheggio si trova|Subito|Dopo tre giri|Lontanissimo|In doppia fila
Il semaforo giallo vuol dire|Rallenta|Accelera|Prega|È appena diventato rosso
Chi guida si arrabbia con|I pedoni|Le bici|Gli altri|Il navigatore
La strada la sa|Il navigatore|Il papà|Chi abita lì|Nessuno
Il ladro ruberebbe prima|La tv|I gioielli|Il telefono|Gli avanzi
Se arrivano gli alieni|Si saluta|Si scappa|Si offre un caffè|Si fa un video
Con una macchina del tempo si va|Nel passato|Nel futuro|Dai dinosauri|A lunedì scorso
Il personaggio storico a cena|Leonardo|Cleopatra|Napoleone|Giulio Cesare
Il mistero più grande|Gli alieni|Le piramidi|Il triangolo delle Bermuda|I calzini spariti
Il pianeta del gregge|Marte|Saturno|Venere|La Terra basta
Il segno zodiacale più temuto|Scorpione|Ariete|Gemelli|Il mio
Il numero più sfortunato|13|17|4|Quello del conto
L'ora più bella|L'alba|Mezzogiorno|Il tramonto|Mezzanotte
L'ora più brutta|Le 7|Le 14|Le 18|Qualunque ora di lunedì
Il mese migliore|Maggio|Luglio|Settembre|Dicembre
Il mese peggiore|Gennaio|Febbraio|Novembre|Quello delle tasse
Il proposito di Capodanno|Dieta|Palestra|Risparmiare|Non farne più
Il travestimento di Carnevale|Pirata|Principessa|Fantasma|Se stessi
Il dolce di Carnevale|Chiacchiere|Castagnole|Frittelle|I coriandoli in bocca
Al buffet si comincia da|Fritti|Dolci|Affettati|Tutto insieme
L'ultimo pezzo nel piatto|Lo prende il più veloce|Si divide|Resta lì per ore|È mio
Il conto si|Divide|Offre a turno|Paga chi ha invitato|Aspetta in bagno
Il barbecue lo fa|Il papà|L'esperto|Chi non sa farlo|Il fumo
Il bagaglio di nonna contiene|Medicine|Cibo|Santini|Tutto
Il motivo per alzarsi la mattina|Il caffè|Il lavoro|Il bagno|Il gatto che ha fame
La cosa che si compra e non si usa|Cyclette|Libri|Attrezzi da cucina|L'abbonamento in palestra
L'oggetto da salvare in un trasloco|Il divano|Le foto|Il letto|La moka
La cosa più lenta|La lumaca|La posta|Internet|Le ultime ore di venerdì
Il talento segreto del gregge|Dormire ovunque|Imitare voci|Muovere le orecchie|Trovare scuse
L'invenzione che manca|Teletrasporto|Letti che si rifanno|Calzini che si trovano|Lunedì opzionali
L'eroe di ogni giorno|Il pizzaiolo|L'infermiera|Il nonno|Chi porta i cornetti
Il gregge in una parola|Affamato|Stanco|Bellissimo|Beee`).map(r => r.split('|'));
const SCELTE_P = K.righe(`
Il messaggio da non mandare mai|All'ex|Al capo|Alla mamma dell'ex|Di notte
Il primo segno che l'amore è finito|Il telefono girato|Il silenzio|«Dobbiamo parlare»|Il pigiama
La bugia più detta|Sto arrivando|Sto bene|Ti richiamo|Mi piace tantissimo
Al primo appuntamento si scappa se|Parla dell'ex|Mastica forte|È in ritardo|Porta la mamma
Che cosa si guarda di nascosto|Il telefono altrui|Il conto in banca|L'ex sui social|Le offerte
Il parente più temuto|Suocera|Zia curiosa|Cugino di successo|Nonno senza filtri
Il peggiore al ristorante|Chi divide al centesimo|Chi assaggia dal tuo piatto|Chi fotografa tutto|Chi rimanda indietro
Dopo due bicchieri si diventa|Filosofi|Cantanti|Romantici|Sinceri
La cosa più imbarazzante|Cadere in pubblico|Chiamare «mamma» il capo|Inviare alla persona sbagliata|Salutare chi non salutava te
Il motivo vero di un litigio|I piatti|Il termostato|La strada|La fame
La gelosia comincia da|Un like|Un profumo|Una risata|Un «è solo un amico»
Un segreto dura|Un giorno|Un'ora|Fino al primo aperitivo|Per sempre, giuro
Il difetto che si perdona meno|Tirchieria|Ritardo|Bugie|Russare
La vendetta migliore|Il silenzio|Diventare bellissimi|Rubare la password|Nessuna, forse
Si finge di essere malati per|Lavoro|Matrimoni|Palestra|Cene di famiglia
Chi russa dice sempre|Non sono io|Ero sveglio|Hai sognato|Anche tu
Lo scatto peggiore nel telefono|Selfie allo specchio|Foto ai documenti|Il conto|Non si può dire
A una festa noiosa|Si resta vicino al cibo|Si finge una telefonata|Si beve|Si accarezza il cane
Dopo una lite chi scrive per primo|Chi ha torto|Chi ha ragione|Chi ha fame|Nessuno
L'ex si incontra sempre|Quando sei spettinato|Al supermercato|Con il nuovo amore|Alle feste
Una storia finisce davvero quando|Si restituiscono le cose|Si smette di guardare i social|Se ne inizia un'altra|Mai del tutto
La scusa per non rivedersi|Troppo lavoro|Non è il momento|Non sei tu, sono io|Il cane sta male
Cosa si nasconde agli amici|Quanto si guadagna|Con chi si esce|Che si guardano reality|Di averli silenziati
La bugia sul curriculum|L'inglese|Gli hobby|L'esperienza|La foto
In ufficio si odia|Chi scrive a mezzanotte|Chi ruba le penne|Chi scalda il pesce|Chi dice «al volo»
Il collega peggiore|Il leccapiedi|Il pettegolo|Quello sempre in ferie|Quello che canta
Il capo pensa che siamo|Pigri|Bravissimi|Sostituibili|Qualcun altro
Alla cena di famiglia non si parla di|Politica|Soldi|Matrimoni|Eredità
La domanda da zia|E il fidanzato?|Quando ti sposi?|Hai messo su qualche chilo?|Quanto guadagni?
Si spia il telefono di|Chi si ama|Chi sta davanti in fila|I figli|Nessuno, credeteci
La doccia si può saltare|Mai|Un giorno|Due giorni|Dipende da chi si vede
La cosa più antipatica|Chi arriva tardi|Chi corregge|Chi racconta il finale|Chi mastica
Il vero motivo per andare in palestra|La salute|La prova costume|L'istruttore|La foto
Chi mangia l'ultimo pezzo senza chiedere è|Maleducato|Un genio|Il più affamato|Seduto a questo tavolo
La notte prima dell'esame si|Studia|Dorme|Piange|Esce
L'età in cui si diventa vecchi|40|60|80|Quando fa male la schiena
Il complimento più falso|Non sei cambiato per niente|Che bel taglio|Che bel bambino|Era tutto buonissimo
Il difetto che si nega sempre|Permalosità|Tirchieria|Gelosia|Pigrizia
Si dice «ti voglio bene» più spesso|Alla mamma|Al cane|Dopo due bicchieri|Mai abbastanza
Il primo da eliminare in un film horror|Quello coraggioso|Quello che va da solo|Il più bello|Chi dice «torno subito»
Per una scommessa ci si|Raderebbe a zero|Tufferebbe a gennaio|Tatuerebbe|Tirerebbe indietro
Il matrimonio si salva con|Due bagni|Due televisori|Tanta pazienza|Udito scarso
La foto che si cancella|Quella con l'ex|Quella con il doppio mento|Quella da ubriachi|Nessuna, possono servire
Chi dice «sono sincero»|Sta per offenderti|Sta mentendo|È sincero|È mia cognata`).map(r => r.split('|'));
// Libere: si risponde a voce tutti insieme, oppure con i bigliettini.
const LIBERE = K.righe(`
Dite un animale della fattoria, ma non la pecora.
Una cosa che si trova sempre in fondo alla borsa.
Un frutto rosso.
La prima cosa che si fa al mattino.
Una città italiana dove si mangia bene.
Una cosa che si porta in spiaggia.
Un attrezzo da cucina.
Un nome da gatto.
Una canzone che sanno tutti.
Un piatto della domenica.
Una cosa che si presta e non torna più.
Una scusa per non andare in palestra.
Un film di Natale.
Una parola che dice sempre la nonna.
Un mestiere che i bambini vogliono fare.
Una cosa gialla.
Un gusto di gelato.
Una cosa che fa paura al buio.
Un personaggio dei cartoni animati.
Una cosa che si dimentica prima di partire.
Un condimento per la pizza.
Un colore per una macchina sportiva.
Una cosa rotonda.
Uno sport con la palla, ma non il calcio.
Una cosa che si fa in fila.
Un Paese freddo.
Una cosa che costa troppo.
Un suono che rilassa.
Un oggetto sul comodino.
Una bevanda calda.
Un rumore della notte.
Una cosa che vola, ma non è un uccello.
Un cantante italiano.
Il soprannome che si dà alla persona amata.
Una cosa che si rompe sempre.
Un ingrediente dell'insalata.
Un animale che non vorreste in camera.
Una parola che finisce in «one».
Un posto dove si sussurra.
Una cosa che puzza.
Un personaggio storico.
Una cosa da fare sotto la doccia.
Un supereroe.
Un formaggio.
Una cosa che si compra all'autogrill.
Un regalo che nessuno vuole.
Un numero da uno a dieci.
Una cosa morbida.
Un mezzo di trasporto lento.
Una malattia che si inventa per stare a casa.
Una cosa che i gatti odiano.
Un gioco da spiaggia.
Un vestito che tutti hanno nell'armadio.
Una cosa che si fa in due.
Un dolce al cucchiaio.
Un marchio di automobili.
Una cosa che si trova in un castello.
Una frase che si dice al telefono.
Un pesce.
Una cosa che manca sempre in frigo.
Un animale con le strisce.
Un animale dello zoo.
Un animale che dorme tanto.
Un animale domestico, ma non cane né gatto.
Un uccello.
Un insetto fastidioso.
Un animale velocissimo.
Un animale in una favola.
Un frutto che si sbuccia.
Un frutto giallo.
Una verdura verde.
Una verdura che i bambini odiano.
Un tipo di pasta.
Un sugo per la pasta.
Una cosa che si mangia a Natale.
Una cosa che si mangia al cinema.
Una cosa che si mangia fredda.
Una cosa che si mangia con le mani.
Una cosa che si mette nel caffè.
Una bevanda da aperitivo.
Una bevanda fredda.
Un biscotto famoso.
Un dolce al forno.
Un piatto che sanno fare tutti.
Un salume.
Una cosa che si trova in panetteria.
Una spezia o un'erba da cucina.
Una cosa che si trova sulla tavola.
Una cosa che si trova in bagno.
Una cosa che si trova in garage.
Una cosa che si trova sul balcone.
Una cosa che si trova in un prato.
Una cosa che si trova in fondo al mare.
Una cosa che si trova in tasca.
Una cosa che si trova a scuola.
Una cosa che si trova in ufficio.
Una cosa che si trova in ospedale.
Una cosa che si trova in soffitta.
Una cosa che si trova sotto il divano.
Una cosa che si trova in un parco giochi.
Una cosa che si trova in macchina.
Una cosa rossa.
Una cosa verde.
Una cosa blu.
Una cosa bianca.
Una cosa nera.
Una cosa viola.
Una cosa quadrata.
Una cosa lunga.
Una cosa pesante.
Una cosa fredda.
Una cosa che scotta.
Una cosa che punge.
Una cosa che gira.
Una cosa che suona.
Una cosa con le ruote.
Una cosa con le ali.
Una cosa con i denti, ma non un animale.
Una cosa che si apre.
Una cosa che si accende.
Una cosa che si lancia.
Una cosa che si colleziona.
Una cosa che si perde.
Una cosa che si taglia.
Una cosa che si compra in farmacia.
Una cosa che si compra in edicola.
Una cosa che si regala a un neonato.
Una cosa che si regala alla mamma.
Una cosa che si porta in montagna.
Una cosa che si porta in campeggio.
Una cosa che si porta a un amico malato.
Una cosa che si fa la domenica.
Una cosa che si fa prima di dormire.
Una cosa che si fa in ascensore.
Una cosa che si fa quando piove.
Una cosa che si fa in vacanza.
Una cosa che si fa a Capodanno.
Una cosa che si fa con la neve.
Una cosa che si fa al telefono.
Una cosa che si impara da piccoli.
Una cosa che fa ridere.
Una cosa che fa starnutire.
Una cosa che fa venire sonno.
Una cosa che porta fortuna.
Una cosa che porta sfortuna.
Una cosa che non si presta.
Una cosa che finisce sempre troppo presto.
Una cosa che non finisce mai.
Una cosa che esiste solo in Italia.
Una cosa che tutti hanno in casa.
Una cosa che si vede dal finestrino.
Una cosa che si vede in cielo.
Una cosa più grande di una casa.
Una cosa più piccola di un dito.
Una regione italiana.
Un fiume.
Una montagna.
Un'isola.
Una capitale.
Una città di mare.
Una città americana.
Un Paese caldo.
Un Paese lontanissimo.
Un monumento.
Una lingua straniera.
Uno sport invernale.
Uno sport da soli.
Una squadra di calcio.
Un calciatore.
Un attore o un'attrice.
Un cantante straniero.
Un film che hanno visto tutti.
Un film che fa piangere.
Un cartone animato.
Una favola.
Un cattivo delle favole.
Un programma televisivo.
Uno strumento musicale.
Un ballo.
Un gioco da tavolo.
Un gioco di carte.
Un giocattolo.
Un libro famoso.
Una materia di scuola.
Una scusa per non fare i compiti.
Una scusa per arrivare tardi.
Una scusa per non rispondere al telefono.
Una bugia che dicono i genitori.
Una frase da papà.
Una frase da dentista.
Una frase da film d'amore.
Un proverbio.
Una parolaccia gentile.
Un nome da nonna.
Un nome da nonno.
Un nome da cane.
Un nome che comincia con la G.
Un cognome italiano.
Un mestiere pericoloso.
Un mestiere con la divisa.
Un mestiere che si fa di notte.
Un attrezzo da lavoro.
Un elettrodomestico.
Un mobile.
Un capo di abbigliamento invernale.
Un tipo di scarpa.
Un gioiello.
Un fiore.
Un albero.
Una parte del corpo.
Una parte del viso.
Un mezzo di trasporto veloce.
Un mezzo che va in acqua.
Un'applicazione del telefono.
Un numero fra uno e venti.
Un numero che porta male.
Una lettera dell'alfabeto.
Un giorno della settimana.
Un mese.
Un'ora della notte.
Un colore che non sta bene a nessuno.
Una parola che finisce in «etto».
Una parola che comincia con la Z.
Una parola che fa rima con «cuore».
Una parola che fa rima con «gatto».
Una parola in inglese che usano tutti.
Una parola che fa venire fame.
Un superpotere.
Una creatura fantastica.
Una cosa da chiedere al genio della lampada.
Una cosa da fare con un milione di euro.
Una cosa da portare su Marte.
Una cosa da salvare se la casa si allaga.
Un posto dove nascondersi.
Un posto dove non si può parlare.
Un posto dove ci si annoia.
Un posto pieno di gente.
Un motivo per svegliarsi presto.
Un motivo per restare a letto.
Un regalo da fare a chi ha già tutto.
Una cosa da non dire a un matrimonio.
Una cosa da non toccare al museo.
Una cosa che dice il navigatore.
Una cosa che direbbe un gatto.
Una cosa che chiede sempre un bambino.
Una cosa che fa un turista.
Una cosa che si trova sulla spiaggia dopo una mareggiata.
Una cosa che si rovescia sempre sulla camicia.
Una cosa che si mette in testa.
Un ingrediente segreto della nonna.`);
const LIBERE_P = K.righe(`
Chi al tavolo arriva sempre in ritardo?
Chi al tavolo sopravvivrebbe meno su un'isola deserta?
Chi al tavolo sa mentire meglio?
Chi al tavolo diventerà famoso?
Chi al tavolo ha più scarpe?
Chi al tavolo piange davanti ai film?
Chi al tavolo cucina peggio?
Chi al tavolo guarda di più il telefono?
Chi al tavolo sarebbe il primo a farsi arrestare?
Chi al tavolo ha avuto la cotta più imbarazzante?
Un motivo per lasciare qualcuno.
Una cosa che si nasconde quando arrivano ospiti.
Una cosa che non si dice mai al capo.
Il posto peggiore per un primo appuntamento.
Una parola da dire a un ex.
Una cosa di cui tutti si vantano.
Una brutta abitudine.
Una cosa che si fa solo quando nessuno guarda.
Un complimento che in realtà è un insulto.
Il parente da evitare a Natale.
Chi al tavolo si perderebbe anche con il navigatore?
Chi al tavolo ha il sonno più pesante?
Chi al tavolo parlerebbe per ultimo sotto interrogatorio?
Chi al tavolo spenderebbe tutto in un giorno?
Chi al tavolo risponde dopo tre giorni ai messaggi?
Chi al tavolo farebbe la spia per un gelato?
Chi al tavolo sarebbe un pessimo ladro?
Chi al tavolo ha la risata più riconoscibile?
Chi al tavolo si offende più in fretta?
Chi al tavolo canterebbe a un matrimonio senza invito?
Chi al tavolo ha il frigo più vuoto?
Chi al tavolo vincerebbe un reality?
Chi al tavolo è stato il bambino più terribile?
Chi al tavolo dà i consigli peggiori?
Chi al tavolo inventerebbe una scusa in tre secondi?
Un difetto che si scopre dopo un mese.
Una cosa da non fare a un primo appuntamento.
Una scusa per andarsene da una festa.
Una cosa che si dice quando si ha torto.
Una frase con cui si lascia qualcuno.
Un motivo per bloccare un numero.
Una bugia che si dice al medico.
Una cosa che si cerca su internet e poi si cancella.
Una cosa che non si confessa ai genitori.
Una cosa che fa litigare le coppie.
Una cosa che si fa per farsi notare.
Un soprannome per un ex.
Un argomento da evitare a cena.
Il momento peggiore per una telefonata.
Una cosa che si fa in ufficio invece di lavorare.
Una cosa ridicola che si fa per amore.
Un vestito che nessuno dovrebbe mettere.
Una cosa che si scopre solo vivendo insieme.
Una cosa che tutti negano di fare in macchina.
Una frase che fa arrabbiare subito.`);
