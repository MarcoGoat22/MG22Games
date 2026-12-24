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
