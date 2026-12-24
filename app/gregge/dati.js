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
`).map(r => r.split('|'));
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
`).map(r => r.split('|'));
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
`);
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
`);
