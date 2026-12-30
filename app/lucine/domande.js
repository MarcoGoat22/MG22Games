// Tutte le domande, una per riga. Si possono cambiare, aggiungere o togliere liberamente.
const righe = t => t.trim().split('\n').map(r => r.trim());
const DOMANDE = {
// tema; quattro risposte
indovina: righe(`
Una domenica mattina libera;A letto fino a tardi;Colazione fuori;Una gita;Mettere in ordine casa
La vacanza ideale;Mare e niente altro;Una città da girare;Montagna e silenzio;Un viaggio in macchina
Dopo una giornata storta;Un abbraccio;Stare in pace;Parlarne subito;Mangiare qualcosa di buono
Il regalo più gradito;Una sorpresa;Qualcosa di utile;Un viaggio;Una lettera scritta a mano
La serata perfetta;Film sul divano;Cena fuori;Amici e risate;Una passeggiata
A tavola non deve mancare;La pasta;Il pane;Il dolce;Qualcosa di fritto
In un film sarebbe;Chi risolve tutto;Chi fa ridere;Chi si innamora;Chi sparisce per primo
La colazione giusta;Cappuccino e cornetto;Solo caffè;Qualcosa di salato;Niente, fino a pranzo
Quando piove;Coperta e serie;Esco lo stesso;Cucino;Dormo
Un superpotere;Volare;Leggere nel pensiero;Fermare il tempo;Essere invisibile
Con mille euro trovati per strada;Un viaggio;Li metto via;Un regalo a chi amo;Uno sfizio
La cosa più difficile;Chiedere scusa;Chiedere aiuto;Aspettare;Scegliere
Prima di dormire;Telefono;Un libro;Due chiacchiere;Crollo subito
In valigia c'è sempre;Troppa roba;Il minimo;Qualcosa di dimenticato;Una lista precisa
Il posto preferito in casa;Il letto;Il divano;La cucina;Il balcone
Un animale che somiglia;Gatto;Cane;Orso;Volpe
Una cosa che fa arrabbiare;I ritardi;Il disordine;Essere ignorati;La fame
Il gelato;Creme;Frutta;Cioccolato sempre;Un gusto mai provato
La stagione del cuore;Primavera;Estate;Autunno;Inverno
Sul navigatore;Lo ascolto;Discuto con la voce;Faccio di testa mia;Lascio guidare
A una festa;In pista;Vicino al cibo;A parlare con una persona sola;A guardare l'ora
Il messaggio più bello da ricevere;Buongiorno;Ti penso;Sono sotto casa;Ho preso da mangiare
Un'abitudine da togliere;Rimandare;Il telefono;Preoccuparsi troppo;Dire sempre di sì
In cucina;Chef;Aiutante;Assaggio e basta;Ordino da fuori
Un lavoro da fare per un anno;Aprire un bar;Guida turistica;Scrivere un libro;Contadino
La paura più grande;Gli insetti;Il buio;Le altezze;Il telefono scarico
Per fare pace serve;Un abbraccio;Un po' di tempo;Una battuta;Parlarne bene
La musica in macchina;Si canta forte;Sottofondo;Sceglie chi guida;Meglio parlare
Un ricordo si conserva;In una foto;In un oggetto;In un profumo;In una canzone
Un difetto che fa sorridere;Testardaggine;Distrazione;Lentezza;Golosità
La cosa che si nota per prima in una persona;Gli occhi;Il sorriso;La voce;Come tratta gli altri
Il primo viaggio insieme dei sogni;Giappone;Islanda;America in macchina;Un'isola deserta
Davanti a un problema;Lista;Panico, poi calma;Chiamo qualcuno;Ci dormo su
Il pranzo della domenica;In famiglia;In due;Al ristorante;Avanzi e pigiama
La sveglia;Suona una volta;Suona sei volte;Mi alzo prima;Quale sveglia?
Un complimento che scioglie;Sei bellissimo o bellissima;Mi fai ridere;Mi fido di te;Con te sto bene
In un museo;Leggo tutto;Giro veloce;Cerco il bar;Faccio foto
La spesa;Con la lista;A sentimento;Solo offerte;Entro per il latte, esco con tutto
La casa dei sogni;Vista mare;In centro;In campagna;Piccola ma nostra
Un talento segreto;Imitare le voci;Ricordare tutto;Dormire ovunque;Trovare parcheggio
Il pigiama;Elegante;Una maglietta vecchia;Tuta da casa;Qualunque cosa capiti
Quando perde a un gioco;Rivincita subito;Ride;Non parla per un po';Dice che era solo un gioco
La pizza;Margherita;Con tutto sopra;Sempre la stessa;Metà e metà
Sotto la doccia;Canta;Pensa alla vita;Cinque minuti;Finisce l'acqua calda
Una cosa da imparare insieme;Un ballo;Una lingua;Cucinare davvero;Uno sport
Se potesse tornare indietro nel tempo;All'infanzia;Agli anni Ottanta;Al nostro primo incontro;Resto qui
Il modo di dire ti amo;Dirlo e basta;Con i gesti;Cucinando;Prendendo in giro
In spiaggia;Al sole;Sotto l'ombrellone;In acqua;Al chiosco
`),
// chi dei due
chi: righe(`
si addormenta per primo davanti a un film
ci mette di più a prepararsi
dice «cinque minuti» e poi è mezz'ora
ha più paura degli insetti
mangia dal piatto dell'altra persona
si perderebbe in una città nuova
chiede scusa per primo
piange davanti ai film
sopravvivrebbe più a lungo su un'isola deserta
manda più messaggi
prende tutta la coperta
è più romantico, anche se non lo ammette
parla nel sonno
compra cose che non servono
ricorda meglio le date
cucina meglio
adotterebbe un animale domani stesso
ha detto prima «ti amo»
si arrabbia quando ha fame
fa le foto migliori
balla meglio
sa mantenere un segreto
ride nei momenti sbagliati
dimentica dove ha messo le chiavi
vincerebbe un quiz in televisione
tiene il telefono sempre scarico
sceglie il ristorante
si sveglia di buon umore
farebbe amicizia con chiunque in fila alla cassa
ha la risata più contagiosa
è più testardo
farebbe una pazzia per amore
guida meglio
canta più forte in macchina
arriva in anticipo
finisce i biscotti e non dice niente
organizza le vacanze
vede il lato buono delle cose
resisterebbe una settimana senza telefono
si commuove con i bambini e gli animali
legge le istruzioni prima di montare un mobile
ha più scarpe
vuole l'ultima parola
fa i regali più belli
si preoccupa di più
parla con gli oggetti di casa
ruba le felpe
cede per primo al solletico
`),
// da 1 a 10
quanto: righe(`
Cantare in macchina
Svegliarsi presto
Essere al centro dell'attenzione
Le sorprese
Il piccante
Dormire abbracciati
I film dell'orrore
Fare tardi la sera
Parlare al telefono
Le montagne russe
Cucinare per qualcuno
Il silenzio
Ballare davanti a tutti
Fare ordine
Il mare d'inverno
I giochi da tavolo
Ricevere complimenti
Il campeggio
Le foto di coppia
Il caffè
Programmare tutto
I baci in pubblico
I dolci
La montagna
Guardare la stessa serie due volte
Il solletico
Camminare senza meta
Le feste piene di gente
Fare la spesa insieme
I temporali
Fare regali
Le telefonate lunghe
Gli animali in casa
Le gite improvvisate
Restare in pigiama tutto il giorno
Le canzoni d'amore
`),
// piccoli gesti da fare subito
gesti: righe(`
Guardatevi negli occhi per venti secondi. Chi ride ricomincia.
Un bacio sulla fronte a testa.
Ditevi una cosa bella che avete notato oggi.
Abbracciatevi finché non rallenta il respiro.
Ballate un lento qui, anche senza musica.
Fatevi una foto brutta apposta.
Raccontate il primo pensiero che avete avuto l'uno dell'altra.
Inventate un saluto segreto con le mani.
Ditevi grazie per una cosa piccola di questa settimana.
Imitate il modo in cui l'altra persona risponde al telefono.
Tenetevi per mano fino alla prossima lucina.
Un bacio sul naso a testa.
Scegliete una canzone e cantatene il ritornello insieme.
Dite insieme, al tre, un posto dove vorreste essere adesso.
Scambiatevi di posto e sedetevi come si siede l'altra persona.
Fatevi un complimento che non avete mai fatto.
Appoggiate la fronte una contro l'altra e contate fino a dieci.
Raccontate la volta in cui avete riso di più insieme.
Inventate un nomignolo ridicolo che vale fino a domani.
Scrivetevi una lettera sul palmo della mano: l'altra persona indovina.
Un massaggio alle spalle di trenta secondi a testa.
Brindate con quello che avete vicino.
Ditevi «ti amo» in tre lingue, anche inventate.
Mandatevi un messaggio dolce, da leggere solo domani mattina.
`),
// per parlare: leggere, poi più profonde
parla1: righe(`
Qual è il momento della giornata in cui ti vengo in mente più spesso?
Che cosa ti ha fatto ridere di noi due negli ultimi tempi?
Se la nostra storia fosse un film, come si intitolerebbe?
Qual è la cosa più piccola che faccio e che ti piace?
C'è una canzone che ti fa pensare a noi? Perché proprio quella?
Che cosa hai pensato la prima volta che mi hai visto?
Qual è il pasto più buono che abbiamo mangiato insieme?
Quale nostra giornata rifaresti domani, uguale?
Che cosa ti piace di me che gli altri non notano?
Qual è il complimento che ti è rimasto in testa?
Che cosa facevi da bambino o da bambina quando nessuno guardava?
Se avessimo un giorno libero e nessun telefono, che cosa faremmo?
Qual è il profumo che ti riporta indietro nel tempo?
Che cosa ti fa sentire a casa?
Quale abitudine abbiamo preso l'uno dall'altra?
Qual è la cosa più coraggiosa che hai fatto?
`),
parla2: righe(`
Quando hai capito che tra noi era una cosa seria?
In quale momento ti sei sentito o sentita più vicino a me?
Che cosa ti aiuta davvero quando stai male?
Che cosa hai imparato stando con me?
C'è una cosa che vorresti facessimo più spesso?
Qual è un sogno che non racconti quasi mai?
Che cosa ammiri di più in me?
Quando ti senti più te stesso o te stessa?
Che cosa hai cambiato idea negli ultimi anni?
Di che cosa vai fiero o fiera, anche se non lo dici?
Qual è una difficoltà che abbiamo superato bene?
Che cosa ti ha insegnato la tua famiglia sull'amore?
Quando ti senti ascoltato o ascoltata davvero?
Che cosa ti rende tranquillo o tranquilla di noi due?
Quale paura hai meno, da quando ci conosciamo?
Che cosa ti manca di me quando non ci vediamo?
`),
parla3: righe(`
Come ci immagini tra dieci anni, in una mattina qualunque?
Che cosa vorresti che non cambiasse mai tra noi?
C'è qualcosa che vorresti chiedermi e non hai mai chiesto?
Che cosa significa per te volersi bene ogni giorno?
Quale promessa piccola possiamo farci stasera?
Che cosa vorresti ricordare di questo periodo, da vecchi?
Quando hai bisogno di me, come posso accorgermene?
C'è una cosa per cui non mi hai mai ringraziato?
Quale posto nel mondo vorresti che diventasse nostro?
Che cosa ti fa credere in noi?
Se dovessi spiegare a uno sconosciuto perché stai con me, che cosa diresti?
Quale parte di te vorresti che conoscessi meglio?
`),
// sfide dal vivo: decide la coppia chi ha vinto
sfide: righe(`
Fissatevi negli occhi. Perde chi ride per primo.
Dite a turno un nome di pasta. Perde chi si blocca o ripete.
Imitate un attore famoso. Vince chi si fa indovinare prima.
Sasso, carta, forbice al meglio di tre.
In equilibrio su un piede, a occhi chiusi. Vince chi resiste di più.
Dite a turno una canzone con la parola «amore» nel titolo. Perde chi si ferma.
Braccio di ferro coi pollici, al meglio di tre.
Dite a turno una città che comincia per M. Perde chi si blocca.
Lanciate un calzino in una scarpa da tre passi. Tre tiri a testa.
Raccontate una barzelletta. Vince chi fa ridere di più.
Trattenete il respiro. Vince chi dura di più, senza esagerare.
Recitate «ti ho finito il gelato» come in una tragedia. Vince la prova migliore.
Trovate qualcosa di rosso in casa. Vince chi torna per primo.
Dite a turno un ingrediente della pizza. Perde chi ripete.
Disegnate un gatto in venti secondi, a occhi chiusi. Vince il più riconoscibile.
Parlate senza mai dire «sì» e «no» per un minuto. Perde chi ci casca.
Canticchiate una canzone a bocca chiusa. Punto a chi se la fa indovinare prima.
Dite uno scioglilingua veloce, tre volte. Vince chi sbaglia meno.
Contate insieme fino a venti senza parlare sopra l'altra persona. Perde chi si sovrappone.
Fate la faccia più seria possibile mentre l'altra persona vi parla in rima. Perde chi cede.
Dite a turno un animale in ordine alfabetico. Perde chi si blocca.
Indovinate che ore sono senza guardare. Vince chi si avvicina di più.
`),
pegni: righe(`
Offre la prossima cena
Prepara la colazione domani
Un massaggio di dieci minuti
Lava i piatti per tre giorni
Lascia scegliere il film, senza commenti
Scrive un biglietto dolce, a mano
Porta un gelato a sorpresa
Cucina il piatto preferito dell'altra persona
Un favore a scelta, entro la settimana
Risponde «hai ragione» fino a domani
Canta una canzone intera, con convinzione
Organizza la prossima uscita, da cima a fondo
Fa la spesa la prossima volta
Racconta un ricordo imbarazzante
Cede il lato migliore del divano per una settimana
Fa dieci complimenti di fila, tutti diversi
Porta il caffè a letto
Lascia scegliere la musica in macchina per due viaggi
Prepara un dolce
Mette il telefono via per tutta la sera
Balla da solo o da sola per una canzone intera
Porta un fiore, senza dire quando
Fa da autista per la prossima gita
Paga il prossimo caffè, e anche il cornetto
Lascia vincere la prossima discussione
Un abbraccio lungo a richiesta, valido sempre
`),
telepatia: righe(`
Una cosa che si porta al mare
Un frutto
Una parola che fa pensare al Natale
Una città italiana
Una cosa che si trova in cucina
Un animale con la coda
Un colore
Una cosa che si fa la domenica
Un gusto di gelato
Una parola che fa pensare all'amore
Una cosa rotonda
Uno sport
Una cosa che vola
Un mestiere
Una cosa che fa rumore
Un cibo da festa
Una cosa morbida
Una parola che fa pensare all'inverno
Un film che conoscono tutti
Una cosa che si perde sempre
Una cosa gialla
Uno strumento musicale
Una parola che fa pensare a noi due
Una cosa che si trova in una borsa
Un personaggio delle fiabe
Una cosa che si mangia con le mani
Una parola che fa pensare alla notte
Una cosa che si regala
Un posto dove ci si bacia
Una cosa fredda
`),
// cose da fare insieme: chi dice sì?
idee: righe(`
Vedere l'alba in spiaggia
Cucinare una ricetta di un paese mai visitato
Un weekend in una città scelta a caso
Un corso di ballo
Una notte in tenda
Un picnic, anche in salotto
Fare il pane in casa
Una giornata intera senza telefono
Una gita in treno, senza programma
Dipingere un quadro a quattro mani
Vedere tutti i film di una saga
Un giro in barca
Una cena elegante, ma a casa
Dormire in un rifugio di montagna
Fare un album con le foto vere
Un concerto all'aperto
Imparare venti parole di una lingua nuova
Guardare le stelle da un posto buio
Una giornata alle terme
Andare a cavallo
Scrivere una lettera da aprire tra un anno
Raccogliere frutta e farci la marmellata
Un giro in bicicletta di un giorno intero
Una serata di giochi da tavolo
Provare il ristorante più strano della zona
Un viaggio in aereo più lungo di sei ore
Vestirsi bene senza motivo e uscire
Ciaspole e cioccolata calda
Piantare qualcosa e farlo crescere
Una maratona di serie con le coperte
Un parco divertimenti
Rifare il primo appuntamento
Una lezione di ceramica
Fare colazione in un'altra città
Un bagno di notte
Un karaoke
Fare volontariato insieme
Cantina e assaggio di vini
Un puzzle da mille pezzi
Visitare un castello
`)
};
/* aggiunte del 31/12 */
DOMANDE.indovina.push(...`Il viaggio in treno;Finestrino;Dormire;Chiacchierare;Mangiare qualcosa
La merenda;Dolce;Salata;Frutta;Salto e poi ceno prima
Un sabato pomeriggio;In giro per negozi;Sul divano;Sport;Una cosa mai fatta
Una cena con amici;A casa nostra;Al ristorante;Da loro;Ognuno porta qualcosa
Un film da vedere stasera;Che fa ridere;Che fa paura;Che fa piangere;Un cartone animato
Il mare;Presto la mattina;Fino al tramonto;Solo d'inverno;Meglio la piscina
Il letto;Tante coperte;Finestra aperta;Tre cuscini;Al centro e basta
Il telefono di notte;Spento;In un'altra stanza;Sotto il cuscino;In mano
Una giornata di neve;Fuori a giocare;Cioccolata calda;Sotto le coperte;Che freddo, no
Un vestito nuovo;Elegante;Comodo;Colorato;Uguale agli altri
Un matrimonio altrui;Piango;Ballo;Mangio;Guardo l'orologio
Un parente noioso;Ascolto con pazienza;Scappo in cucina;Cambio discorso;Mi addormento
Il primo caffè;In silenzio;Con due chiacchiere;In piedi;A letto
La scusa migliore;Il traffico;La sveglia;Il telefono scarico;Dico la verità
Una notte in tenda;Che bello;Solo se c'è il bagno;Mai più;Dipende da chi russa
Il gioco preferito;Di carte;Di parole;Di corsa;Al telefono
Un biglietto vinto;Per un concerto;Per una partita;Per un volo;Per le terme
Un pomeriggio di pioggia;Biscotti nel forno;Un gioco;Un libro;Un pisolino
La colpa di una discussione;La stanchezza;La fame;Un malinteso;Il telecomando
La camera d'albergo;Vista bella;Letto grande;Colazione ricca;Costa poco
La torta;Cioccolato;Frutta;Crema;Quella della nonna
Un mestiere di una volta;Fornaio;Lustrascarpe;Pescatore;Orologiaio
Un regalo da fare all'ultimo;Una pianta;Un libro;Una bottiglia;Un buono
La prima cosa in vacanza;Tuffo;Pisolino;Giro del posto;Cercare dove mangiare
Quando non trova una cosa;Chiede a me;Rovescia la casa;Dice che gliel'hanno presa;Ne compra un'altra
La foto sullo schermo del telefono;Noi due;Un animale;Un paesaggio;Quella di fabbrica
Un complimento a me;Sugli occhi;Sul carattere;Su come cucino;Su come rido
La cosa che ruberebbe da casa mia;Una felpa;Un libro;Il cuscino;Qualcosa dal frigo
Un'ora libera, senza di me;Dormire;Camminare;Telefono;Sistemare
Il rumore più bello;Il mare;La pioggia;La moka;Una risata
Il gusto della pizza da provare;Con la frutta;Tutta bianca;Piccantissima;Nessuno, va bene così
La canzone in macchina;Italiana vecchia;Straniera;Quella dell'estate;Quella che piace a me
Se arrivano ospiti tra dieci minuti;Pulisce di corsa;Nasconde tutto in camera;Mette su il caffè;Finge di non essere in casa
Il primo giorno di dieta;Ce la fa;Dura fino a pranzo;Comincia domani;Non esiste
In un labirinto;Segue il muro;Va a caso;Chiama aiuto;Si siede e aspetta
Il sogno nel cassetto;Una casa;Un viaggio lungo;Un lavoro diverso;Un piccolo negozio
Un pomeriggio con un bambino;Giochi in terra;Un cartone;Gelato;Lo restituisco presto
Il posto in macchina;Al volante;Accanto a chi guida;Dietro, a dormire;Dove c'è la musica
Una parola dolce;Amore;Tesoro;Un nome buffo;Il nome e basta
La cosa più romantica;Una cena preparata;Una lettera;Una sorpresa;Esserci sempre
Un sabato sera;Fuori fino a tardi;Cena e a casa;Cinema;Pigiama alle nove
La cosa da non perdere mai;Le chiavi;Il telefono;La pazienza;La memoria
Un quadro da appendere;Un paesaggio;Una nostra foto;Un'opera strana;Niente, muro bianco
Il pesce;Alla griglia;Fritto;Crudo;Solo nell'acquario
Un biglietto trovato in tasca;Un numero di telefono;Una lista della spesa;Una frase d'amore;Uno scontrino del 2015
Un film su noi due;Una commedia;Una storia d'amore;Un'avventura;Un documentario
La nostra canzone;Lenta;Allegra;Quella che detestiamo tutti;Non l'abbiamo ancora
La cena quando non c'è voglia;Uova;Pasta in bianco;Toast;Telefonata alla pizzeria
A una lotteria di paese;Vince un prosciutto;Non vince mai;Compra dieci biglietti;Organizza la lotteria
Il cartello sulla porta di casa;Benvenuti;Attenti al gatto;Torno subito;Non c'è nessuno
Un animale da adottare;Gatto vecchio;Cagnolino;Tartaruga;Tutti quanti
Un pranzo in famiglia;Parla con tutti;Aiuta in cucina;Mangia in silenzio;Gioca coi piccoli
La passeggiata;In centro;Nel bosco;Lungo il mare;Fino alla gelateria
La cosa più bella del mattino;Il silenzio;Il profumo di caffè;La luce;Altri cinque minuti
Quando ha torto;Lo ammette;Cambia argomento;Dà ragione a metà;Non ha mai torto
Un anno sabbatico;Giro del mondo;In una casa di campagna;A studiare;A dormire
In un parco divertimenti;Montagne russe;Ruota panoramica;Tiro a segno;Zucchero filato
Uno strumento da suonare;Chitarra;Pianoforte;Batteria;Campanello
La cosa che mi invidia;La calma;La memoria;I capelli;Come dormo
Il voto alla nostra ultima vacanza;Dieci;Sette, colpa del tempo;Dieci al cibo;Da rifare
Una serata senza corrente;Candele e chiacchiere;A letto presto;Storie di paura;Si cerca il contatore
Il suo eroe da piccolo o da piccola;Un cartone;Uno sportivo;Un nonno;Un cantante
Quando sente un complimento;Arrossisce;Dice grazie;Scherza;Non ci crede
Un corso serale;Ballo;Cucina;Lingue;Teatro
La cosa più pesante in valigia;Le scarpe;I libri;Le medicine;I dubbi
Al mercato;Assaggia tutto;Tratta sul prezzo;Compra fiori;Si perde
L'ora migliore;Le sette di mattina;Mezzogiorno;Le sei di sera;Mezzanotte
Il finale di un film;Lieto;Triste ma bello;A sorpresa;Dormiva già
Dopo una vittoria;Balla;Telefona a tutti;Fa finta di niente;Vuole un premio
La cosa che fa piano piano;Svegliarsi;Mangiare;Decidere;Innamorarsi
Una casa con un difetto;Rumorosa;Piccola;Fredda;Al quinto piano senza ascensore
L'ultimo giorno di vacanza;Malinconia;Ultimo bagno;Valigia già pronta;Prenota la prossima
Un messaggio a mezzanotte;Buonanotte;Sei sveglio?;Una foto buffa;Non scrive, dorme
Che cosa salverebbe del nostro primo incontro;Lo sguardo;Una frase;L'imbarazzo;Tutto
La cosa più buona del mondo;Il pane caldo;Il gelato;Il ragù;Quella che cucino io
Che cosa fa mentre aspetta;Guarda la gente;Conta i minuti;Telefona;Si addormenta
Il freddo ai piedi;Calzini a letto;I piedi addosso a me;Borsa dell'acqua calda;Non ha mai freddo
Il pubblico prima di un discorso;Trema;Improvvisa;Legge tutto;Manda me
La domanda che fa sempre;Che mangiamo?;Dove sono le chiavi?;Che ore sono?;Mi vuoi bene?
Una bugia piccola;Sto arrivando;L'ho già fatto;Non ho fame;È buonissimo`.split('\n'));
DOMANDE.chi.push(...`ha pianto al cinema più volte
direbbe di sì a una gita all'alba
si perde guardando le vetrine
sceglie il regalo mesi prima
ha il cassetto più disordinato
fa la lista delle liste
parla con chi non conosce sul treno
canta mentre cucina
assaggia dieci volte prima di servire
lascia l'ultimo boccone all'altra persona
nasconde le sorprese peggio
si fa venire le idee di notte
ricorda i sogni al mattino
racconta i sogni per mezz'ora
ha più pazienza con i parenti
si fa voler bene dalle nonne
farebbe un discorso senza prepararlo
scriverebbe una poesia
la leggerebbe ad alta voce
metterebbe le radici in campagna
vivrebbe in una città enorme
tiene i biglietti del cinema
sa quando l'altra persona mente
fa pace con un dolce
fa pace con una battuta
dice prima «mi sei mancato» o «mi sei mancata»
manda la buonanotte anche da un metro
controlla se l'altra persona ha mangiato
porta l'altra persona dal medico
si prende cura delle piante
prepara la merenda
ha freddo ai piedi e li scalda sull'altra persona
occupa il bagno nel momento peggiore
risponde «niente» quando c'è qualcosa
aspetta che l'altra persona indovini
si offende per scherzo e poi davvero
ride per primo durante un litigio
propone un viaggio al giorno
apre la mappa e sogna
mette la sveglia per vedere le stelle
si addormenta prima delle stelle
ha più bisogno di coccole
le chiede senza parlare
fa il solletico nel momento sbagliato
fa le foto di nascosto all'altra persona
ha più foto dell'altra persona sul telefono
sa a memoria il numero dell'altra persona
riconosce i passi sulle scale
direbbe «ti amo» in mezzo a una piazza
si vergogna in pubblico
prende per mano per primo
si siede sempre dallo stesso lato
rinuncerebbe all'ultimo cioccolatino
farebbe finta di averlo lasciato per caso
porterebbe la colazione a letto domani
farebbe cadere il vassoio
sarebbe il più bravo in un gioco a quiz sulla coppia
bara guardando la faccia dell'altra persona
vincerebbe una gara di abbracci
si commuove con una canzone vecchia
sa consolare meglio
sa ascoltare meglio
trova sempre le parole giuste
trova sempre le parole sbagliate, ma fa ridere
prende la decisione quando nessuno decide
dice «decidi tu» e poi non è d'accordo
organizzerebbe un matrimonio in una settimana
arriverebbe in ritardo al proprio matrimonio
piangerebbe leggendo le promesse
farebbe ridere tutti leggendo le promesse
aprirebbe le danze
adotterebbe un gatto trovato per strada
gli darebbe un nome assurdo
dormirebbe con il gatto sul cuscino
invecchierà con più capelli
invecchierà più brontolone
racconterà la nostra storia ai nipoti
la racconterà con qualche aggiunta
ha detto agli amici «questa volta è diverso»
si è messo o messa il vestito migliore al primo appuntamento
ha parlato di più al primo appuntamento
ha guardato l'orologio sperando che non finisse`.split('\n'));
DOMANDE.quanto.push(...`Le candele accese in casa
I messaggi del buongiorno
Le foto dall'infanzia
Il karaoke
Svegliarsi tardi la domenica
I lunghi viaggi in macchina
Le terme
Il calcio in televisione
I film romantici
I film in bianco e nero
I musical
I documentari sugli animali
La cucina giapponese
Il gelato d'inverno
Il formaggio che puzza
I peperoni
Le olive sulla pizza
La liquirizia
Il cioccolato fondente
Mangiare in piedi
Mangiare a letto
Provare cibi mai visti
Le cene eleganti
Le feste a sorpresa
Il Carnevale
Il Natale
Le fotografie in posa
Scrivere a mano
Ricevere una lettera
I libri lunghi
I giochi di parole
Perdere a un gioco
Vincere a un gioco
Le scommesse
Le gare
I tatuaggi
I profumi forti
Il silenzio in casa
La musica ad alto volume
Il temporale di notte
La neve
Il caldo di agosto
Il vento
L'odore di benzina
L'odore dei libri
Il rumore del mare
Dormire in treno
Volare
Andare in moto
Le barche
I ponti altissimi
Le grotte
Il bosco di notte
Gli insetti
I serpenti
I cani grandi
I gatti che salgono ovunque
Fare la valigia
Tornare a casa da un viaggio
I supermercati enormi
I mercatini
I negozi di vestiti
Stirare
Cucinare i dolci
Lavare la macchina
Montare i mobili
Le istruzioni
Parlare in pubblico
Conoscere gente nuova
Rivedere i vecchi compagni di scuola
I pranzi con tutta la famiglia
Le telefonate della mamma
Le battute pessime
Gli scherzi telefonici
Il ballo lento
Tenersi per mano
Gli abbracci lunghi
I massaggi
Il bacio della buonanotte
I soprannomi dolci
Le sorprese al lavoro o a scuola
Le discussioni che finiscono in risata
Pianificare il futuro
Vivere alla giornata`.split('\n'));
DOMANDE.gesti.push(...`Guardate insieme una vostra foto e dite dove eravate.
Fatevi l'occhiolino, uno alla volta, nel modo più serio.
Sussurratevi all'orecchio una parola bella.
Tenetevi le mani e indovinate quale delle due è più calda.
Un bacio sulla guancia destra e uno sulla sinistra.
Dite insieme, al tre, il cibo che volete mangiare domani.
Datevi un cinque al rallentatore.
Raccontate la cosa più bella successa oggi.
Fatevi una carezza sui capelli.
Mettetevi schiena contro schiena e respirate insieme cinque volte.
Dite una cosa che ammirate dell'altra persona, senza scherzare.
Fate la faccia che avevate al primo appuntamento.
Cantate due versi di una canzone d'amore, anche stonando.
Fate dieci secondi di silenzio, sorridendo.
Scambiatevi un bacio lentissimo.
Mettete la mano sul cuore dell'altra persona e contate dieci battiti.
Dite che cosa vi ha fatto ridere questa settimana.
Fatevi un inchino e presentatevi come se foste a corte.
Inventate il titolo del capitolo che state vivendo.
Datevi la mano e fate un giro della stanza.
Disegnate con un dito un cuore sulla schiena dell'altra persona.
Ditevi «sono contento» o «sono contenta che ci sei».
Scegliete insieme un colore per descrivere oggi.
Fate un brindisi con le mani vuote.
Ricordate il primo messaggio che vi siete mandati.
Fatevi un complimento sulle mani.
Baciatevi la mano, come in un vecchio film.
Dite una parola che esiste solo tra voi due.
Mettete la vostra canzone e ascoltatene un pezzo.
Fate una linguaccia, poi una faccia elegante.
Promettetevi una cosa piccola per domani.
Appoggiate la testa sulla spalla dell'altra persona per venti secondi.
Dite dove vorreste svegliarvi domani.
Abbracciatevi e dondolate come una barca.
Contate insieme alla rovescia da dieci e poi baciatevi.
Raccontate la cosa più buffa che avete visto fare all'altra persona.
Dite un grazie per qualcosa di vecchio, mai detto.
Fate una foto bella. Questa volta sul serio.
Trovate un oggetto nella stanza che vi ricorda un momento insieme.
Dite tre cose che vedete negli occhi dell'altra persona.
Fatevi il solletico per cinque secondi. Poi tregua.
Ditevi «buonanotte» come se foste in un film dell'orrore.
Mettetevi in piedi e fate un casquè, con prudenza.
Scegliete il prossimo film insieme, in trenta secondi.
Toccatevi naso contro naso.
Raccontate che cosa avete pensato stamattina appena svegli.
Fate un applauso all'altra persona, da fan scatenati.
Dite che cosa vi è piaciuto dell'ultima serata insieme.
Date un nome alla prossima lucina che si accende.
Chiudete gli occhi e riconoscete l'altra persona dal profumo.
Accarezzate la guancia dell'altra persona con il dorso della mano.
Dite una frase d'amore in dialetto.
Tenetevi il mignolo e fate una promessa.
Scambiatevi un oggetto da tenere fino a domani.
Guardate fuori dalla finestra insieme per mezzo minuto.`.split('\n'));
DOMANDE.parla1.push(...`Qual è la cosa più bella che hai mangiato quest'anno, e con chi eri?
Quale oggetto di casa ti fa pensare a me?
Se potessi mangiare in un solo ristorante per sempre, quale sarebbe?
Qual è il soprannome che ti piace di più?
Che cosa ti mette subito di buon umore?
Qual è la tua parte preferita della giornata, e perché?
Quale film potresti rivedere anche stasera?
Se potessimo partire domani, dove andremmo?
Che cosa ti piaceva di più quando andavi a scuola?
Quale personaggio di una storia ti somiglia?
Qual è la cosa più buffa che hai pensato oggi?
Se avessimo un negozio, che cosa venderemmo?
Quale canzone metteresti nella colonna sonora di quest'anno?
Qual è il regalo che ti è piaciuto di più in tutta la vita?
Che cosa ti fa sentire subito in vacanza?
Quale cosa inutile compreresti se fossimo ricchi?
Chi è la persona più divertente che conosci?
Che cosa facevamo un anno fa in questi giorni?
Quale nostra foto stamperesti in grande?
Se fossimo due animali, quali saremmo?
Quale piatto vorresti imparare a cucinare con me?
Qual è la tradizione di famiglia che ti piace di più?
Che cosa ti fa ridere sempre, anche da solo o da sola?
Quale stagione somiglia di più a noi due?
Se potessi rivivere una festa, quale sarebbe?
Che cosa noti per prima quando entri in una casa?
Qual è il posto più bello dove hai dormito?
Che cosa hai imparato a fare quest'anno?
Quale lavoro faresti per un mese, solo per provare?
Che cosa vorresti trovare a casa quando torni stanco o stanca?
Quale giorno della settimana preferisci passare con me?
Qual è la cosa più gentile che uno sconosciuto ha fatto per te?
Se scrivessimo un libro in due, di che cosa parlerebbe?
Quale mio vestito ti piace di più?
Qual è la prima cosa che racconteresti di noi a un bambino?
Che cosa ti piaceva fare da piccolo o da piccola nei giorni di pioggia?
Quale profumo di cucina ti fa venire fame anche dopo pranzo?
Che cosa faresti se domani non suonasse la sveglia?
Qual è il momento più buffo dei nostri primi tempi?
Quale posto della nostra città o del nostro paese ti piace di più?
Che cosa ti piace fare con me che prima facevi da solo o da sola?
Se avessi un'ora con una persona del passato, chi sceglieresti?`.split('\n'));
DOMANDE.parla2.push(...`Quando hai sentito che potevi contare su di me?
Che cosa ti pesa di più in questo periodo?
Che cosa ti aiuta a sentirti al sicuro?
Quale parte del tuo carattere hai imparato a voler bene?
Che cosa vorresti che ti dicessi più spesso?
Quando ti sei sentito o sentita davvero fiero o fiera di noi?
Quale tua abitudine è nata da una difficoltà?
Che cosa hai perdonato, e quanto ti è costato?
Quale persona ti ha insegnato di più?
Che cosa faresti diversamente, se tornassi ai nostri primi mesi?
Quale litigio ci ha insegnato qualcosa?
Quando preferisci che ti ascolti e basta, senza consigli?
Che cosa ti dà energia, e che cosa te la toglie?
Quale tua qualità pensi che io non veda abbastanza?
Che cosa ti manca di quando eri più piccolo o più piccola?
Quale cambiamento ti ha fatto bene, anche se all'inizio faceva paura?
In che cosa siamo più diversi, e che cosa c'è di bello?
Che cosa hai capito di te stesso o di te stessa quest'anno?
Quando ti viene più facile dire che cosa provi?
Quale piccola cosa ti fa sentire amato o amata?
Che cosa ti preoccupa e non mi hai ancora raccontato bene?
Quale decisione prenderesti, se fossi sicuro o sicura di non sbagliare?
Che cosa vorresti che la gente capisse di te?
Che cosa ti rende geloso o gelosa, e che cosa ti tranquillizza?
Quale momento difficile, a ripensarci, ci ha avvicinati?
Che cosa significa per te sentirsi a casa con qualcuno?
Di che cosa hai bisogno quando dici che non hai bisogno di niente?
Quale tua regola vorresti imparare a infrangere?
Che cosa ti piace del modo in cui facciamo pace?
Qual è una cosa che fai per me e che forse non ho notato?
Che cosa ti ha sorpreso della nostra vita insieme?
Quando ti senti più libero o libera, con me?
Quale paura hai superato, e come?
Che cosa vorresti smettere di rimandare?
Che cosa ti fa sentire importante per me?
Quale ricordo ti fa ancora un po' male, e come posso esserti vicino?
Che cosa rispetti di più nel modo in cui vivo?
Che cosa ti renderebbe più leggero o leggera la settimana?`.split('\n'));
DOMANDE.parla3.push(...`Che cosa vuoi che sappia di te, e che è difficile dire?
Quale sogno vorresti realizzare anche se nessuno lo capisse?
Come vorresti che ci prendessimo cura l'uno dell'altra quando saremo vecchi?
Quale parte della nostra storia racconteresti a qualcuno che ha smesso di credere nell'amore?
Che cosa ti fa paura del futuro, e che cosa ti dà speranza?
Quando ti sei sentito o sentita più amato o amata in vita tua?
Che cosa vorresti che imparassimo a fare meglio insieme?
C'è una cosa che hai perso e che ti manca ancora?
Che cosa ti ha cambiato di più, in questi anni?
Quale valore non vorresti perdere mai, qualunque cosa succeda?
Se potessi lasciarmi una sola frase da ricordare, quale sarebbe?
Che cosa ti fa sentire di essere nel posto giusto?
Quale cosa di te hai avuto paura di mostrarmi?
Che cosa vorresti che dicessero di noi quelli che ci vogliono bene?
Quale nostro ricordo porteresti con te, se potessi portarne uno solo?
Che cosa significa per te essere una famiglia?
C'è qualcosa per cui vorresti chiedermi scusa, anche se è passato tanto tempo?
Quale domanda vorresti che ti facessi più spesso?
Che cosa ti ha insegnato il dolore, e che cosa la felicità?
Come ti accorgi che una persona ti vuole bene davvero?
Che cosa vorresti che facessimo almeno una volta nella vita?
Quale parte del tuo passato vorresti che capissi meglio?
Che cosa ti tiene sveglio o sveglia la notte, ogni tanto?
Se tra vent'anni ascoltassimo questa sera, che cosa vorresti sentirci dire?
Per che cosa sei grato o grata, adesso?
In che cosa speri per noi due, quest'anno?
Quale promessa vorresti rinnovare?
Che cosa ti farebbe dire: «abbiamo vissuto bene»?`.split('\n'));
DOMANDE.sfide.push(...`Dite a turno un film con un animale. Perde chi si blocca.
Dite a turno un cantante italiano. Perde chi ripete.
Dite a turno una cosa che si trova in bagno. Perde chi si ferma.
Dite a turno una nazione. Perde chi si blocca o ripete.
Dite a turno un cartone animato. Perde chi si ferma.
Dite a turno una parola che finisce in «ello». Perde chi si blocca.
Dite a turno un mestiere che comincia per P. Perde chi si ferma.
Dite a turno un gusto di gelato. Perde chi ripete.
Dite a turno una cosa verde. Perde chi si blocca.
Dite a turno un verso di animale. Perde chi ride o ripete.
Fate rotolare una moneta sul tavolo. Vince chi arriva più vicino al bordo senza cadere.
Tenete un cucchiaino in equilibrio sul naso. Vince chi dura di più.
Lanciate una pallina di carta in un bicchiere. Cinque tiri a testa.
Costruite una torre di oggetti in un minuto. Vince la più alta che resta in piedi.
Fate il verso del gallo. Vince il più convincente.
Trovate un oggetto che cominci per B. Vince chi torna per primo.
Recitate l'alfabeto al contrario. Vince chi arriva più lontano.
Fate una faccia da emoji. Vince chi si fa indovinare prima.
Fischiate un ritornello. Punto a chi se lo fa riconoscere.
Tenete le braccia aperte in fuori. Perde chi le abbassa per primo.
Scrivete con la mano sbagliata il nome dell'altra persona. Vince il più leggibile.
Battete le mani a tempo sempre più veloce. Perde chi sbaglia.
Dite «sedici sassi secchi» cinque volte di fila. Vince chi sbaglia meno.
Fate finta di starnutire. Vince lo starnuto più credibile.
Inventate una scusa per un ritardo di tre ore. Vince la migliore.
Vendete all'altra persona un oggetto inutile in trenta secondi. Vince chi convince.
Contate i secondi in silenzio e dite «stop» a trenta. Vince chi si avvicina di più.
Imitate un parente. Vince chi si fa riconoscere prima.
Fate ridere l'altra persona senza parlare, trenta secondi a testa.
Disegnate l'altra persona in trenta secondi. Vince il ritratto più somigliante.
Dite a turno una cosa che amate mangiare, ricordando tutta la catena. Perde chi sbaglia l'ordine.
Fate un passo di ballo e aggiungetene uno a turno. Perde chi dimentica.
Pari o dispari, al meglio di cinque.
Schiaffo delle mani: uno tiene i palmi sotto, l'altro sopra. Vince chi arriva prima a tre.
Lanciate una calza più lontano possibile. Vince la distanza.
Trovate la moneta: nascondetela in un pugno. Tre tentativi a testa.
Dite a turno una bugia sull'altra persona. Perde chi ride.
Dite la data di tre eventi vostri. Vince chi ne azzecca di più.
Guardate la stanza per dieci secondi, poi chiudete gli occhi: chi ricorda più oggetti?
Fate una rima con l'ultima parola detta dall'altra persona. Perde chi si ferma.
Bevete un sorso d'acqua senza usare le mani. Vince chi non si bagna.
Camminate con un libro in testa. Vince chi va più lontano.
Fate la voce più grave possibile. Poi la più acuta. Vince chi ha più differenza.
Raccontate una storia di dieci secondi con le parole «gatto», «luna» e «multa». Vince la più bella.
Fate a turno una domanda. Chi risponde invece di fare un'altra domanda perde.
Dite più marche di automobili possibile in venti secondi. Vince chi ne dice di più.
Dite più animali possibile in venti secondi. Vince chi ne dice di più.`.split('\n'));
DOMANDE.pegni.push(...`Prepara la merenda per due giorni
Porta fuori la spazzatura per una settimana
Rifà il letto per cinque mattine
Cede l'ultimo pezzo di qualunque cosa, per una settimana
Prepara il bagno caldo all'altra persona
Lascia un biglietto nella tasca dell'altra persona
Fa una telefonata noiosa al posto dell'altra persona
Mette a posto un cassetto a scelta
Guarda una puntata della serie che non gli piace, senza sbuffare
Racconta una barzelletta al giorno per tre giorni
Fa un massaggio ai piedi
Prepara una sorpresa entro domenica
Cucina una ricetta mai provata
Dice una cosa carina a ogni pasto, per un giorno
Paga il gelato, doppio
Fa una foto bella all'altra persona, ci vuole pazienza
Lascia scegliere dove andare sabato
Prepara la playlist del prossimo viaggio
Annaffia tutte le piante per una settimana
Tiene la mano dell'altra persona per tutta la passeggiata
Prepara un picnic, anche sul tappeto
Fa il cameriere per una cena intera
Non si lamenta di niente fino a domani sera
Sveglia l'altra persona con un bacio
Stira tre capi a scelta
Impara una canzone e la canta
Disegna un ritratto dell'altra persona e lo appende
Fa il caffè per tre giorni
Lascia dormire l'altra persona fino a tardi
Scrive tre motivi per cui le vuole bene
Offre la colazione al bar
Accompagna l'altra persona a fare una cosa noiosa, sorridendo
Prepara la valigia di tutti e due, la prossima volta
Fa un complimento davanti ad altre persone
Balla un lento, adesso
Racconta una storia della buonanotte
Lascia la coperta migliore per una settimana
Rinuncia al telefono durante la cena, per tre giorni
Porta il dolce preferito dell'altra persona
Organizza una serata a tema
Fa le pulizie di una stanza a scelta
Accetta un soprannome ridicolo per un giorno
Pettina o asciuga i capelli all'altra persona
Prenota il prossimo ristorante
Regala un libro scelto apposta
Dice «ti amo» in un momento inaspettato
Porta la borsa della spesa più pesante
Fa vincere l'altra persona a un gioco a sua scelta
Spegne la luce e chiude casa per una settimana
Un desiderio piccolo, da esaudire entro ventiquattro ore`.split('\n'));
DOMANDE.telepatia.push(...`Una verdura
Una cosa che si porta in montagna
Un personaggio dei cartoni
Una città straniera
Una cosa che si trova in bagno
Un dolce
Una cosa che si fa in vacanza
Un animale che fa paura
Una cosa rossa
Una cosa verde
Una cosa quadrata
Una parola che fa pensare all'estate
Una cosa che si trova a scuola
Un cantante italiano
Un attore o un'attrice
Una canzone che sanno tutti
Una pizza
Una cosa che si beve
Una cosa che si trova in macchina
Una parte del corpo
Una cosa che si mette in testa
Una cosa che si rompe facilmente
Una cosa che brilla
Una cosa che puzza
Una cosa che profuma
Una cosa che scotta
Un nome da gatto
Un nome da cane
Un nome di donna
Un nome di uomo
Una nazione europea
Una cosa che si fa la mattina
Una cosa che si fa di nascosto
Una cosa che si compra al supermercato
Una cosa che si compra e non si usa
Una cosa che si trova sotto il letto
Un condimento per la pasta
Un piatto della nonna
Una cosa che cade
Una cosa che si apre
Una cosa che si chiude
Una cosa lentissima
Una cosa velocissima
Un mezzo di trasporto
Un numero da uno a dieci
Un mese dell'anno
Un giorno della settimana
Una lettera dell'alfabeto
Un fiore
Un albero
Un insetto
Un uccello
Un pesce o un animale del mare
Una parola che fa ridere
Una parolaccia gentile
Una parola che fa pensare al freddo
Una parola che fa pensare alla scuola
Una parola che fa pensare alla felicità
Una parola che fa pensare alla domenica
Una parola che fa pensare a un matrimonio
Una cosa che si trova dal dentista
Una cosa che si trova in ospedale
Una cosa che si trova sulla Luna
Una cosa che fa paura di notte
Una cosa che si dice al telefono
Una cosa che si dice a un bambino
Una cosa che si dice prima di mangiare
Un regalo per una nonna
Un regalo sbagliato
Una scusa per un ritardo
Un motivo per litigare
Un motivo per brindare
Una cosa da fare in due
Una cosa che manca sempre in casa
Una cosa che mette fame
Una cosa che si mangia a Natale
Una cosa che si mangia al cinema
Un gioco da bambini
Un gioco di carte
Una squadra di calcio
Un mostro
Un supereroe
Un personaggio della storia
Una cosa che si trova nel cielo
Una cosa che si trova nel deserto
Una cosa che si trova al circo
Una cosa che si trova in un castello
Una cosa che fa un gatto
Una cosa che si presta
Una cosa che non si presta
Una cosa che costa troppo
Una cosa gratis`.split('\n'));
DOMANDE.idee.push(...`Una lezione di surf
Un giro in mongolfiera
Un'escape room
Una cena al buio
Una notte in un faro o in un mulino
Una gita in un borgo mai visto
Una caccia al tesoro in città
Un giro in vespa
Una partita allo stadio
Uno spettacolo a teatro
L'opera, vestiti eleganti
Un corso di cucina
Preparare la pasta fresca
Fare i biscotti e regalarli
Una cena con piatti di tre paesi diversi
Cucinare solo con quello che c'è
Uno scambio: ognuno cucina per l'altro
Una serata senza luce elettrica
Una serata vestiti anni Settanta
Un film all'aperto
Un cinema di pomeriggio, in un giorno feriale
Un weekend senza orologio
Un weekend in baita
Una settimana di vita in campagna
Una notte in un albergo della propria città
Un viaggio con lo zaino in spalla
Un viaggio in moto
Un viaggio in nave
Vedere un deserto
Vedere una balena
Vedere l'aurora boreale
Vedere un vulcano
Una notte sotto le stelle cadenti
Contare i ponti di una città
Fare tutto il giro di un lago
Una camminata di venti chilometri
Imparare a sciare
Imparare a pattinare
Imparare a giocare a scacchi
Imparare il tango
Imparare una canzone alla chitarra
Una partita a bowling
Una sfida a minigolf
Un pomeriggio in sala giochi
Una giornata in piscina
Una discesa in gommone
Un giro in canoa
Un pomeriggio in fattoria
Dipingere una parete di casa
Cambiare posto a tutti i mobili
Costruire qualcosa con il legno
Fare un orto sul balcone
Costruire una capanna di coperte
Dormire in salotto, tutti e due
Un album con i biglietti dei viaggi
Scrivere insieme un racconto
Fare un video dei nostri posti
Un servizio di foto buffe
Riguardare tutte le foto dall'inizio
Scrivere una lista di cento desideri
Stampare una foto al mese
Regalarsi un libro a testa e scambiarselo
Leggere lo stesso libro
Ascoltare un disco intero in silenzio
Un concerto di musica classica
Una notte bianca in un museo
Una visita guidata nella nostra città
Un giro tra i mercatini
Comprare un oggetto strano e dargli un nome
Una giornata con cinque euro a testa
Una giornata a dire sempre sì
Una giornata a ruoli scambiati
Invitare gli amici per una cena a tema
Conoscere i vicini
Andare a trovare un parente lontano
Portare i nonni a fare un giro
Adottare un animale
Piantare un albero
Donare le cose che non usiamo
Fare colazione all'alba
Un brunch infinito
Un aperitivo sul tetto
Una passeggiata sotto la pioggia
Un bagno caldo con la musica
Una maratona di film di Natale
Una gara di torte
Provare uno sport mai visto
Andare a un matrimonio e ballare tutto
Correre una gara insieme, anche piano
Un viaggio di compleanno
Mandarci una cartolina da ogni posto
Imparare a fare le foto
Una lezione di teatro
Una notte in igloo o in una casa sull'albero
Tornare nel posto del primo bacio
Festeggiare un giorno qualunque`.split('\n'));
