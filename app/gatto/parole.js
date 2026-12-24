// Ogni riga: parola segreta ; parola simile (per il procione) ; indizio vago (per il gatto). Mille parole in tutto.
const PAROLE = {
'A tavola': `
Pizza;Focaccia;Forno
Lasagne;Cannelloni;Domenica
Carbonara;Amatriciana;Roma
Gelato;Granita;Estate
Tiramisù;Cheesecake;Cucchiaino
Cornetto;Krapfen;Mattina
Risotto;Paella;Mescolare
Parmigiano;Pecorino;Grattugia
Prosciutto;Salame;Fette
Mozzarella;Burrata;Latte
Patatine fritte;Crocchette;Olio
Hamburger;Panino con la salsiccia;Mani
Sushi;Tartare;Crudo
Minestrone;Vellutata;Inverno
Cioccolata calda;Tè;Tazza
Nutella;Marmellata;Barattolo
Panettone;Pandoro;Dicembre
Uovo sodo;Uovo fritto;Guscio
Anguria;Melone;Fette
Castagne;Noci;Autunno
Peperoncino;Pepe;Coraggio
Miele;Zucchero;Dolce
Gnocchi;Ravioli;Giovedì
Popcorn;Noccioline;Film
Limone;Arancia;Spremere
Polenta;Purè;Nord
Aglio;Cipolla;Alito
Frittata;Omelette;Girare
Bruschetta;Crostino;Pomodoro
Pesto;Ragù;Condire
Arancino;Supplì;Ripieno
Bistecca;Cotoletta;Secondo
Pollo arrosto;Tacchino;Domenica
Tonno;Salmone;Scatoletta
Cozze;Vongole;Aprire
Gamberi;Scampi;Sgusciare
Insalata;Rucola;Verde
Pomodoro;Peperone;Rosso
Carciofo;Asparago;Primavera
Zucca;Patata dolce;Arancione
Melanzana;Zucchina;Orto
Funghi;Tartufo;Bosco
Fagioli;Ceci;Scatola
Banana;Mango;Sbucciare
Fragola;Ciliegia;Rosso
Uva;Fichi;Settembre
Ananas;Cocco;Tropici
Kiwi;Avocado;Verde
Cannoli;Cassata;Sicilia
Babà;Sfogliatella;Napoli
Panna cotta;Budino;Tremolare
Crepes;Pancake;Padella
Biscotti;Cracker;Pacco
Birra;Sidro;Schiuma
Spritz;Negroni;Aperitivo
Vino rosso;Vino bianco;Bottiglia
Spumante;Champagne;Tappo
Acqua frizzante;Aranciata;Bollicine
Kebab;Piadina;Rotolo
Tramezzino;Toast;Bar
Aceto;Senape;Aspro
Maionese;Ketchup;Salsa`,
'Animali': `
Cane;Lupo;Fedele
Cavallo;Asino;Correre
Delfino;Squalo;Mare
Pinguino;Foca;Freddo
Giraffa;Struzzo;Alto
Elefante;Rinoceronte;Grande
Leone;Tigre;Savana
Zanzara;Mosca;Fastidio
Farfalla;Libellula;Ali
Ape;Vespa;Pungere
Gallina;Oca;Cortile
Pappagallo;Canarino;Voce
Tartaruga;Lumaca;Lenta
Serpente;Lucertola;Strisciare
Riccio;Istrice;Spine
Volpe;Lince;Furba
Orso;Panda;Letargo
Pipistrello;Gufo;Notte
Rana;Rospo;Stagno
Polpo;Calamaro;Tentacoli
Scoiattolo;Criceto;Provviste
Cammello;Lama;Deserto
Coccodrillo;Ippopotamo;Fiume
Pavone;Fagiano;Vanità
Granchio;Aragosta;Pinze
Mucca;Capra;Prato
Ragno;Scorpione;Angolo
Piccione;Gabbiano;Piazza
Gatto;Furetto;Divano
Coniglio;Lepre;Orecchie
Topo;Talpa;Buco
Pecora;Alpaca;Lana
Maiale;Cinghiale;Fango
Gorilla;Scimpanzé;Imitare
Zebra;Antilope;Savana
Canguro;Koala;Australia
Balena;Orca;Enorme
Medusa;Riccio di mare;Attenzione
Stella marina;Cavalluccio marino;Fondale
Pesce rosso;Pesce palla;Boccia
Aquila;Falco;Alto
Cigno;Fenicottero;Collo
Anatra;Pellicano;Becco
Gallo;Allodola;Alba
Corvo;Cornacchia;Nero
Rondine;Passero;Primavera
Formica;Termite;Fila
Coccinella;Scarabeo;Fortuna
Grillo;Cicala;Rumore
Bruco;Verme;Mela
Camaleonte;Iguana;Colore
Dinosauro;Mammut;Museo
Puzzola;Tasso;Naso
Lontra;Castoro;Fiume
Ghepardo;Giaguaro;Macchie
Toro;Bufalo;Corna`,
'In casa': `
Divano;Poltrona;Riposo
Frigorifero;Congelatore;Freddo
Lavatrice;Lavastoviglie;Girare
Specchio;Finestra;Vetro
Letto;Amaca;Dormire
Doccia;Vasca;Acqua
Aspirapolvere;Scopa;Pavimento
Televisore;Computer;Schermo
Telecomando;Joystick;Tasti
Cuscino;Coperta;Morbido
Forchetta;Coltello;Posate
Tappeto;Tenda;Tessuto
Caffettiera;Bollitore;Fuoco
Lampada;Candela;Luce
Scala;Ascensore;Salire
Balcone;Giardino;Fuori
Chiavi;Lucchetto;Tasca
Ferro da stiro;Phon;Caldo
Orologio;Sveglia;Tempo
Armadio;Cassettiera;Ante
Spazzolino;Pettine;Mattina
Carta igienica;Fazzoletti;Rotolo
Citofono;Telefono;Rispondere
Camino;Stufa;Inverno
Libreria;Mensola;Scaffali
Ombrello;Impermeabile;Pioggia
Forno;Microonde;Cottura
Lavandino;Bidet;Rubinetto
Porta;Cancello;Entrare
Pattumiera;Cestino della carta;Buttare
Comodino;Scrivania;Accanto
Termosifone;Condizionatore;Temperatura
Tazza;Bicchiere;Bere
Piatto;Vassoio;Tavola
Pentola;Padella;Fornello
Frullatore;Tritatutto;Rumore
Tostapane;Griglia;Colazione
Apribottiglie;Cavatappi;Tirare
Tovaglia;Tovagliolo;Macchia
Strofinaccio;Spugna;Bagnato
Sapone;Shampoo;Schiuma
Dentifricio;Collutorio;Menta
Rasoio;Pinzetta;Specchio
Quadro;Poster;Parete
Vaso;Portaombrelli;Ingresso
Soffitta;Cantina;Polvere
Tapparella;Persiana;Buio
Materasso;Futon;Schiena
Zanzariera;Insetticida;Estate`,
'Tutti i giorni': `
Traffico;Fila alla posta;Pazienza
Lunedì;Domenica sera;Voglia
Sbadiglio;Starnuto;Bocca
Raffreddore;Allergia;Fazzoletto
Password;Codice PIN;Segreto
Gruppo WhatsApp;Riunione;Troppi
Multa;Bolletta;Pagare
Sveglia;Gallo;Rumore
Dieta;Palestra;Promessa
Vicino di casa;Coinquilino;Muro
Parcheggio;Garage;Manovra
Nonna;Zia;Mangiare
Ritardo;Appuntamento mancato;Scusa
Influencer;Modella;Fotografie
Meteo;Oroscopo;Domani
Abbraccio;Stretta di mano;Contatto
Tatuaggio;Cicatrice;Pelle
Risata;Pianto;Lacrime
Pisolino;Meditazione;Occhi
Segreto;Bugia;Silenzio
Autobus;Tram;Fermata
Mutuo;Affitto;Mese
Solletico;Pizzicotto;Dita
Sogno;Ricordo;Notte
Caffè;Tè;Pausa
Batteria scarica;Niente campo;Panico
Doccia fredda;Tuffo in mare;Brivido
Fare la spesa;Fare benzina;Pieno
Stirare;Piegare i panni;Sbuffare
Lavare i piatti;Pulire i vetri;Olio di gomito
Barba;Baffi;Specchio
Colloquio di lavoro;Esame orale;Agitazione
Stipendio;Mancia;Soldi
Ferie;Ponte;Libertà
Straordinario;Turno di notte;Stanchezza
Capo;Professore;Comandare
Collega;Compagno di banco;Vicino
Pausa pranzo;Merenda;Fame
Riunione di condominio;Assemblea di classe;Discutere
Messaggio vocale;Videochiamata;Lungo
Emoji;Adesivo;Faccina
Inciampare;Scivolare;Vergogna
Singhiozzo;Tosse;Rumore
Mal di testa;Mal di denti;Pastiglia
Insonnia;Incubo;Notte
Russare;Parlare nel sonno;Letto
Sete;Fame;Bisogno
Complimento;Ringraziamento;Gentile
Litigio;Malinteso;Pace
Pettegolezzo;Notizia;Raccontare
Barzelletta;Indovinello;Risposta
Proverbio;Slogan;Frase
Coda in autostrada;Posto di blocco;Fermi
Sconto;Rimborso;Risparmio
Tinta ai capelli;Permanente;Cambiamento
Manicure;Pedicure;Lima`,
'Posti': `
Spiaggia;Piscina;Costume
Montagna;Collina;Salita
Ospedale;Farmacia;Salute
Aeroporto;Stazione;Partenza
Cinema;Teatro;Buio
Supermercato;Mercato;Carrello
Chiesa;Cimitero;Silenzio
Palestra;Campo da calcio;Sudore
Biblioteca;Museo;Silenzio
Ristorante;Mensa;Tavoli
Discoteca;Concerto;Musica
Scuola;Università;Esame
Castello;Fortezza;Pietra
Zoo;Circo;Animali
Luna park;Parco acquatico;Fila
Autogrill;Benzinaio;Sosta
Albergo;Campeggio;Notte
Isola deserta;Faro;Solitudine
Barbiere;Estetista;Appuntamento
Tribunale;Prigione;Legge
Lavanderia;Sartoria;Vestiti
Fattoria;Vigna;Campagna
Bosco;Parco;Alberi
Vulcano;Grotta;Pericolo
Casinò;Sala giochi;Fortuna
Terme;Sauna;Vapore
Bar;Pasticceria;Vetrina
Pizzeria;Rosticceria;Asporto
Edicola;Tabaccheria;Angolo
Panificio;Gelateria;Profumo
Municipio;Questura;Documenti
Banca;Ufficio postale;Sportello
Stadio;Palazzetto dello sport;Tifo
Porto;Cantiere navale;Ancora
Asilo;Ludoteca;Piccoli
Fiume;Lago;Acqua
Ponte;Galleria;Attraversare
Piazza;Cortile;Centro
Rotonda;Incrocio;Precedenza
Autostrada;Tangenziale;Veloce
Centro commerciale;Outlet;Negozi
Acquario;Rettilario;Vetro
Igloo;Tenda;Riparo
Grattacielo;Campanile;In alto
Mulino;Frantoio;Macinare
Monastero;Eremo;Pace
Pronto soccorso;Studio medico;Attesa
Ripostiglio;Garage;Disordine
Oasi;Miraggio;Palme
Foresta;Giungla;Fitto`,
'Mestieri': `
Medico;Infermiere;Camice
Pompiere;Poliziotto;Sirena
Cuoco;Pasticciere;Cappello
Insegnante;Preside;Classe
Barista;Cameriere;Bancone
Pilota;Autista;Guida
Avvocato;Notaio;Firma
Dentista;Oculista;Poltrona
Muratore;Architetto;Casa
Idraulico;Elettricista;Riparare
Contadino;Giardiniere;Terra
Pescatore;Marinaio;Barca
Attore;Regista;Applausi
Cantante;Musicista;Palco
Arbitro;Allenatore;Fischio
Postino;Corriere;Consegna
Veterinario;Domatore;Animali
Fotografo;Pittore;Immagine
Astronauta;Sommozzatore;Tuta
Mago;Clown;Pubblico
Bagnino;Istruttore di nuoto;Estate
Tatuatore;Parrucchiere;Mano ferma
Giornalista;Scrittore;Parole
Meccanico;Gommista;Officina
Detective;Spia;Segreto
Macellaio;Pescivendolo;Banco
Calciatore;Ciclista;Allenamento
Ballerina;Ginnasta;Equilibrio
Giudice;Politico;Decidere
Commesso;Cassiere;Negozio
Falegname;Fabbro;Bottega
Sarto;Calzolaio;Su misura
Farmacista;Erborista;Rimedio
Psicologo;Confessore;Ascoltare
Bidello;Custode;Chiavi
Vigile urbano;Controllore;Biglietto
Carabiniere;Finanziere;Divisa
Soldato;Guardia del corpo;Difendere
Prete;Suora;Abito
Babysitter;Maestra d'asilo;Pazienza
Commercialista;Bancario;Conti
Programmatore;Grafico;Schermo
Comico;Imitatore;Ridere
DJ;Animatore;Festa
Truccatore;Estetista;Pennello
Scultore;Ceramista;Mani
Archeologo;Geologo;Scavare
Chirurgo;Anestesista;Guanti
Fioraio;Fruttivendolo;Fresco
Spazzino;Lavavetri;Pulito
Camionista;Tassista;Chilometri
Apicoltore;Pastore;Campagna
Pizzaiolo;Panettiere;Farina
Sommelier;Barman;Bicchiere`,
'Tempo libero': `
Calcio;Rugby;Squadra
Tennis;Ping pong;Rete
Sci;Snowboard;Inverno
Nuoto;Surf;Acqua
Scacchi;Dama;Mossa
Carte;Dadi;Fortuna
Pesca;Caccia;Pazienza
Ballo;Pattinaggio;Coppia
Karaoke;Coro;Voce
Bowling;Bocce;Tirare
Puzzle;Cruciverba;Incastro
Yoga;Pilates;Respiro
Corsa;Bicicletta;Fiato
Pallavolo;Basket;Saltare
Picnic;Grigliata;Domenica
Videogioco;Gioco da tavolo;Sfida
Nascondino;Mosca cieca;Bambini
Tombola;Bingo;Numeri
Lettura;Scrittura;Silenzio
Chitarra;Violino;Corde
Shopping;Saldi;Buste
Falò;Fuochi d'artificio;Scintille
Boxe;Karate;Colpo
Golf;Biliardo;Buca
Paracadutismo;Parapendio;Coraggio
Selfie;Video;Sorriso
Scherma;Tiro con l'arco;Mira
Ciclismo;Motociclismo;Curva
Maratona;Triathlon;Traguardo
Arrampicata;Trekking;Montagna
Vela;Canottaggio;Lago
Immersioni;Snorkeling;Maschera
Judo;Lotta libera;Tappeto
Pallanuoto;Nuoto sincronizzato;Cuffia
Baseball;Cricket;Mazza
Sudoku;Parole intrecciate;Matita
Domino;Memory;Tessere
Monopoly;Risiko;Ore
Briscola;Scopa;Mazzo
Poker;Burraco;Tavolo verde
Freccette;Birilli;Bersaglio
Altalena;Scivolo;Parco giochi
Girotondo;Campana;Cortile
Origami;Decoupage;Carta
Maglia;Uncinetto;Filo
Cucito;Ricamo;Ago
Giardinaggio;Bonsai;Cura
Fotografia;Disegno;Ritratto
Collezione di francobolli;Album di figurine;Mancante
Lego;Modellismo;Pezzi
Escape room;Caccia al tesoro;Indizi
Serie TV;Telenovela;Puntata
Podcast;Audiolibro;Ascoltare
Luna di miele;Weekend romantico;Coppia
Sagra;Festa patronale;Paese
Giostra;Ruota panoramica;Girare
Autoscontro;Montagne russe;Urlare`,
'Oggetti': `
Occhiali;Lente d'ingrandimento;Vedere
Zaino;Valigia;Portare
Forbici;Taglierino;Taglio
Penna;Matita;Scrivere
Martello;Cacciavite;Attrezzo
Portafoglio;Borsa;Soldi
Cuffie;Microfono;Suono
Palloncino;Bolla di sapone;Aria
Accendino;Fiammifero;Scintilla
Bussola;Mappa;Strada
Moneta;Medaglia;Metallo
Anello;Bracciale;Regalo
Ventaglio;Ventilatore;Caldo
Libro;Giornale;Pagine
Calendario;Agenda;Giorni
Binocolo;Telescopio;Lontano
Corda;Catena;Legare
Torcia;Faro dell'auto;Buio
Salvagente;Pinne;Galleggiare
Colla;Nastro adesivo;Attaccare
Secchio;Annaffiatoio;Acqua
Bandiera;Aquilone;Vento
Dado;Trottola;Gioco
Caricabatterie;Prolunga;Filo
Passaporto;Patente;Fotografia
Bottiglia;Borraccia;Sete
Lampadina;Neon;Accendere
Ombrellone;Sdraio;Spiaggia
Righello;Compasso;Misurare
Gomma da cancellare;Correttore;Errore
Quaderno;Diario;Righe
Busta;Pacco;Spedire
Francobollo;Etichetta;Appiccicare
Chiodo;Vite;Fissare
Trapano;Avvitatore;Buco
Sega;Accetta;Legno
Pala;Rastrello;Terra
Scala a pioli;Sgabello;Più in alto
Ago;Spillo;Pungere
Bottone;Cerniera;Chiudere
Collana;Orecchini;Brillare
Orologio da polso;Braccialetto;Allacciare
Profumo;Deodorante;Spruzzo
Rossetto;Smalto;Colore
Fazzoletto;Salvietta;Tasca
Termometro;Barometro;Gradi
Cerotto;Benda;Ferita
Siringa;Provetta;Laboratorio
Stampella;Bastone;Appoggio
Calamita;Ventosa;Attaccato
Fischietto;Campanello;Avviso
Tamburo;Tamburello;Ritmo
Bambola;Peluche;Abbracciare
Yo-yo;Fionda;Elastico
Maschera;Parrucca;Travestimento
Bacchetta magica;Scettro;Potere
Clessidra;Meridiana;Tempo
Salvadanaio;Cassaforte;Risparmio
Assegno;Bancomat;Pagare
Estintore;Idrante;Emergenza`,
'Vestiti': `
Cravatta;Papillon;Elegante
Jeans;Pantaloncini;Gambe
Pigiama;Vestaglia;Sera
Costume da bagno;Muta;Mare
Cappello;Casco;Testa
Sciarpa;Collana;Collo
Guanti;Moffole;Mani
Stivali;Scarponi;Fango
Infradito;Ciabatte;Piedi
Tacchi;Zeppe;Altezza
Giacca;Cappotto;Appendiabiti
Maglietta;Canottiera;Estate
Calzini;Collant;Paio
Abito da sposa;Abito da sera;Bianco
Cintura;Bretelle;Reggere
Occhiali da sole;Visiera;Luce
Grembiule;Camice;Macchie
Accappatoio;Asciugamano;Bagnato
Maglione;Felpa;Lana
Gonna;Vestito;Girare
Orecchini;Piercing;Buco
Uniforme;Tuta;Uguali
Camicia;Polo;Colletto
Pantaloni;Leggings;Gambe
Minigonna;Shorts;Corto
Mutande;Boxer;Sotto
Reggiseno;Bikini;Due pezzi
Smoking;Frac;Serata
Tailleur;Completo;Ufficio
Kimono;Sari;Seta
Mantello;Poncho;Spalle
Bandana;Foulard;Nodo
Berretto di lana;Paraorecchie;Freddo
Cappello di paglia;Sombrero;Sole
Corona;Diadema;Testa
Sandali;Zoccoli;Aperti
Mocassini;Ballerine;Senza lacci
Scarpe da ginnastica;Scarpe da calcio;Correre
Piumino;Pelliccia;Caldo
Giubbotto di pelle;Giubbotto di jeans;Moto
Gilet;Cardigan;A strati
Marsupio;Tracolla;Cerniera
Borsetta;Pochette;Dentro
Lacci;Velcro;Stringere`,
'Natura': `
Sole;Luna;Cielo
Stella cadente;Cometa;Desiderio
Arcobaleno;Tramonto;Colori
Neve;Grandine;Bianco
Nebbia;Fumo;Vedere
Fulmine;Tuono;Temporale
Vento;Corrente d'aria;Capelli
Tornado;Uragano;Girare
Terremoto;Frana;Paura
Marea;Onda;Riva
Cascata;Fontana;Cadere
Ghiacciaio;Iceberg;Punta
Sabbia;Ghiaia;Piedi
Roccia;Mattone;Duro
Fango;Argilla;Sporco
Margherita;Camomilla;Petali
Girasole;Papavero;Campo
Orchidea;Giglio;Elegante
Cactus;Aloe;Spine
Quercia;Pino;Tronco
Ulivo;Mandorlo;Campagna
Palma;Banano;Caldo
Edera;Muschio;Muro
Foglia;Petalo;Leggera
Radice;Ramo;Albero
Seme;Nocciolo;Piantare
Conchiglia;Corallo;Mare
Perla;Diamante;Prezioso
Oro;Argento;Medaglia
Carbone;Petrolio;Nero
Prato;Radura;Erba
Palude;Laguna;Zanzare
Valle;Canyon;In mezzo
Scogliera;Dirupo;Bordo
Duna;Collina;Vento
Alba;Crepuscolo;Orizzonte
Autunno;Primavera;Stagione
Rugiada;Brina;Mattino
Eco;Riflesso;Ritorno
Polline;Polvere;Naso
Trifoglio;Quadrifoglio;Fortuna
Pigna;Ghianda;Terra
Lavanda;Rosmarino;Profumo
Basilico;Prezzemolo;Foglie
Alga;Ninfea;Acqua
Galassia;Buco nero;Infinito
Marte;Saturno;Lontano`,
'Corpo e salute': `
Naso;Orecchio;Faccia
Occhio;Ciglia;Guardare
Bocca;Lingua;Parlare
Dente;Unghia;Bianco
Capelli;Peli;Tagliare
Mano;Piede;Cinque
Gomito;Ginocchio;Piegare
Pollice;Mignolo;Dita
Pancia;Schiena;Dormire
Ombelico;Neo;Piccolo
Cuore;Polmone;Dentro
Cervello;Nervi;Pensare
Stomaco;Fegato;Digerire
Sangue;Sudore;Goccia
Osso;Muscolo;Rompersi
Scheletro;Mummia;Museo
Pelle;Guancia;Toccare
Rughe;Occhiaie;Specchio
Lentiggini;Brufoli;Puntini
Lacrima;Saliva;Bagnato
Febbre;Brividi;Coperta
Influenza;Varicella;Letto
Vaccino;Prelievo;Ago
Gesso;Stampelle;Frattura
Apparecchio per i denti;Dentiera;Sorriso
Lenti a contatto;Collirio;Occhi
Pillola;Sciroppo;Ricetta
Aspirina;Camomilla;Sollievo
Pomata;Crema solare;Spalmare
Massaggio;Agopuntura;Lettino
Radiografia;Ecografia;Dentro
Ambulanza;Barella;Urgenza
Vitamina;Proteina;Energia
Scottatura;Puntura d'insetto;Prurito
Crampo;Strappo;Corsa
Vertigini;Mal di mare;Equilibrio
Fossette;Mento;Sorridere
Calvizie;Forfora;Testa`,
'Mezzi': `
Automobile;Furgone;Volante
Bicicletta elettrica;Tandem;Pedalare
Moto;Scooter;Casco
Vespa Piaggio;Fiat 500;Anni Sessanta
Ferrari;Lamborghini;Rosso
Camion;Rimorchio;Carico
Trattore;Ruspa;Campo
Scuolabus;Pullman;Gita
Carro armato;Blindato;Guerra
Go-kart;Formula 1;Pista
Triciclo;Monopattino;Bambini
Skateboard;Pattini;Ruote
Barca a vela;Catamarano;Vento
Gommone;Pedalò;Mare
Sottomarino;Batiscafo;Profondo
Nave cargo;Petroliera;Lenta
Nave pirata;Galeone;Tesoro
Zattera;Canoa;Fiume
Razzo;Navicella spaziale;Lancio
Disco volante;Dirigibile;Avvistamento
Aliante;Deltaplano;Silenzio
Funivia;Seggiovia;Sospesi
Carretto;Carriola;Spingere
Risciò;Calesse;Trainare
Motoslitta;Gatto delle nevi;Pista
Frecciarossa;Treno regionale;Orario
Sidecar;Ape Piaggio;Tre ruote
Macchina d'epoca;Limousine;Matrimonio
Taxi giallo;Noleggio con conducente;Tariffa
Car sharing;Autonoleggio;In prestito
Sedia a rotelle;Deambulatore;Ruote
Ruota di scorta;Cric;Bagagliaio
Clacson;Freccia;Avvisare
Cintura di sicurezza;Airbag;Protezione
Freno a mano;Frizione;Discesa
Tergicristallo;Parabrezza;Pioggia`,
'Tecnologia': `
Smartphone;Tablet;Mano
Computer portatile;Computer fisso;Lavoro
Tastiera;Pianoforte;Dita
Mouse;Touchpad;Clic
Stampante;Fotocopiatrice;Foglio
Chiavetta USB;Hard disk;Memoria
Wi-Fi;Bluetooth;Collegare
Batteria;Presa elettrica;Energia
Robot;Drone;Comando
Intelligenza artificiale;Motore di ricerca;Domande
Email;SMS;Inviare
Spam;Pubblicità;Fastidio
Virus informatico;Hacker;Pericolo
Aggiornamento;Backup;Più tardi
App;Sito web;Aprire
Instagram;TikTok;Scorrere
YouTube;Netflix;Guardare
Facebook;LinkedIn;Profilo
WhatsApp;Telegram;Spunte
Google Maps;Waze;Arrivare
Amazon;eBay;Pacco
Spotify;Shazam;Musica
Wikipedia;Enciclopedia;Sapere
Like;Commento;Dito
Screenshot;Fotocopia;Copiare
QR code;Codice a barre;Quadretti
Webcam;Videocamera;Riprendere
Cuffie wireless;Auricolari;Perdere
Altoparlante;Megafono;Forte
Orologio intelligente;Contapassi;Polso
PlayStation;Nintendo;Giocare
Super Mario;Sonic;Saltare
Tetris;Pac-Man;Classico
Minecraft;The Sims;Costruire
Telefono a gettoni;Telefono fisso;Una volta
Videocassetta;DVD;Riavvolgere
Giradischi;Mangianastri;Vecchio
Radio;Walkie-talkie;Voce
Macchina da scrivere;Fax;Ufficio
Calcolatrice;Abaco;Conti
Pannello solare;Pala eolica;Pulita
Auto elettrica;Monopattino elettrico;Carica
Allarme;Videosorveglianza;Ladri`,
'Scuola e lavoro': `
Compito in classe;Interrogazione;Ansia
Pagella;Attestato;Voti
Campanella;Appello;Inizio
Lavagna;Proiettore;Davanti
Evidenziatore;Pastello;Giallo
Vocabolario;Atlante;Pesante
Tema;Riassunto;Pagine
Poesia a memoria;Copione;Ripetere
Tabelline;Alfabeto;Imparare
Matematica;Fisica;Formule
Geometria;Tecnologia;Squadra
Storia;Geografia;Passato
Italiano;Latino;Grammatica
Inglese;Francese;Pronuncia
Scienze;Chimica;Esperimento
Educazione fisica;Educazione musicale;Leggera
Bigliettino;Suggerimento;Copiare
Nota sul registro;Sospensione;Guai
Secchione;Ripetente;Classe
Supplente;Tirocinante;Provvisorio
Maturità;Patente di guida;Prova
Tesi di laurea;Romanzo;Mesi
Borsa di studio;Premio;Merito
Appunti;Scaletta;Veloce
Grembiulino;Divisa;Bottoni
Curriculum;Lettera di presentazione;Esperienza
Contratto;Ricevuta;Firma
Pensione;Congedo;Riposo
Promozione;Aumento;Festeggiare
Licenziamento;Dimissioni;Scatolone
Sciopero;Manifestazione;Cartelli
Biglietto da visita;Badge;Nome
Graffetta;Puntina;Metallo
Pinzatrice;Perforatrice;Fogli
Post-it;Segnalibro;Ricordare
Timbro;Sigillo;Ufficiale
Presentazione;Conferenza;Pubblico
Macchinetta del caffè;Distributore di merendine;Moneta
Lavoro da casa;Lezione online;Pigiama`,
'Musica e arte': `
Pianoforte a coda;Organo;Tasti
Batteria musicale;Xilofono;Bacchette
Flauto;Clarinetto;Soffiare
Tromba;Sassofono;Fiato
Fisarmonica;Armonica;Aria
Arpa;Lira;Corde
Contrabbasso;Violoncello;Grande
Ukulele;Mandolino;Piccolo
Maracas;Nacchere;Mano
Triangolo;Gong;Suono
Direttore d'orchestra;Capitano di nave;Guidare
Opera lirica;Musical;Cantare
Rap;Trap;Parole
Rock;Metal;Rumore
Jazz;Blues;Notte
Reggaeton;Salsa;Fianchi
Valzer;Tango;Coppia
Tarantella;Saltarello;Sud
Ninna nanna;Filastrocca;Bambini
Inno nazionale;Marcia nuziale;In piedi
Ritornello;Strofa;Ripetere
Festival di Sanremo;Eurovision;Fiori
X Factor;Amici;Giudici
Disco in vinile;CD;Tondo
Beatles;Rolling Stones;Gruppo
Queen;Pink Floyd;Inglesi
Michael Jackson;Elvis Presley;Re
Madonna;Lady Gaga;Pop
Vasco Rossi;Ligabue;Emilia
Pavarotti;Bocelli;Voce
Mozart;Beethoven;Vienna
Vivaldi;Verdi;Classica
La Gioconda;La Venere di Botticelli;Donna
L'urlo di Munch;La notte stellata;Quadro
L'Ultima Cena;La Creazione di Adamo;Affresco
Leonardo da Vinci;Michelangelo;Genio
Picasso;Dalí;Spagna
Van Gogh;Monet;Fiori
Statua;Manichino;Immobile
Mosaico;Vetrata;Pezzetti
Graffito;Insegna;Muro
Autoritratto;Caricatura;Faccia
Fumetto;Manga;Nuvolette
Pennello;Rullo;Pittura
Tela;Cornice;Quadro
Acquerello;Tempera;Acqua
Circo;Teatro di strada;Stupore
Marionetta;Burattino;Fili
Danza classica;Pattinaggio artistico;Punte`,
'Film e storie': `
Cenerentola;Biancaneve;Principe
Pinocchio;Peter Pan;Crescere
Harry Potter;Il Signore degli Anelli;Magia
Titanic;Pirati dei Caraibi;Nave
Batman;Zorro;Maschera
Spider-Man;Superman;Volare
Shrek;La Bella e la Bestia;Diverso
Il Re Leone;Il Libro della Giungla;Animali
Dracula;Frankenstein;Paura
Cappuccetto Rosso;I tre porcellini;Lupo
Sherlock Holmes;Indiana Jones;Cappello
Star Wars;Star Trek;Spazio
Jurassic Park;King Kong;Gigante
Babbo Natale;La Befana;Doni
La Sirenetta;Alla ricerca di Nemo;Mare
Robin Hood;Ali Babà;Rubare
Aladdin;Le mille e una notte;Desiderio
Frozen;La Regina delle Nevi;Ghiaccio
Ratatouille;Masterchef;Cucina
Romeo e Giulietta;Paolo e Francesca;Amore
Il Gladiatore;Ben-Hur;Arena
Mary Poppins;Mrs. Doubtfire;Tata
La Divina Commedia;L'Odissea;Viaggio
Toy Story;Lo Schiaccianoci;Giocattoli
La Bella Addormentata;Raperonzolo;Torre
Hansel e Gretel;Pollicino;Briciole
Il gatto con gli stivali;Il pifferaio magico;Seguire
Il brutto anatroccolo;Dumbo;Trasformazione
Il Piccolo Principe;La Storia Infinita;Pianeta
Bambi;Lassie;Bosco
La carica dei 101;Gli Aristogatti;Macchie
Inside Out;Soul;Emozioni
Cars;Fast and Furious;Motore
E.T.;Avatar;Alieno
Matrix;Terminator;Futuro
Ritorno al futuro;Interstellar;Tempo
Rocky;Karate Kid;Allenamento
Il Padrino;Scarface;Famiglia
La vita è bella;Schindler's List;Guerra
Forrest Gump;Rain Man;Panchina
Pretty Woman;Notting Hill;Amore
Dirty Dancing;Grease;Ballo
Mission: Impossible;James Bond;Agente
Lo Squalo;Anaconda;Morso
L'esorcista;Shining;Paura
Fantozzi;Mr. Bean;Disastri
Don Camillo;Don Matteo;Bicicletta
Il commissario Montalbano;Tenente Colombo;Caso
La Casa di Carta;Squid Game;Maschere
Stranger Things;Mercoledì;Mistero
Friends;The Big Bang Theory;Divano
Game of Thrones;Vikings;Spade
I Simpson;I Griffin;Giallo
Tom e Jerry;Willy il Coyote;Inseguire
Scooby-Doo;Topolino;Cane
I Puffi;I Minions;Piccoli
Heidi;Candy Candy;Trecce
Dragon Ball;Naruto;Combattere
Pokémon;Digimon;Catturare
La spada nella roccia;Excalibur;Re
Il conte di Montecristo;I tre moschettieri;Vendetta
I promessi sposi;Orgoglio e pregiudizio;Matrimonio`,
'Personaggi': `
Napoleone;Giulio Cesare;Comando
Cleopatra;Nefertiti;Egitto
Cristoforo Colombo;Marco Polo;Partire
Garibaldi;Mazzini;Italia
Dante Alighieri;Petrarca;Versi
Galileo Galilei;Isaac Newton;Scienza
Albert Einstein;Stephen Hawking;Mente
Regina Elisabetta;Lady Diana;Londra
Papa Francesco;Papa Giovanni Paolo II;Bianco
Gandhi;Nelson Mandela;Pace
Barack Obama;John Kennedy;Presidente
Steve Jobs;Bill Gates;Garage
Maradona;Pelé;Numero dieci
Messi;Cristiano Ronaldo;Gol
Totti;Del Piero;Capitano
Buffon;Zoff;Mani
Valentino Rossi;Marc Márquez;Curve
Schumacher;Senna;Volante
Federica Pellegrini;Michael Phelps;Vasca
Jannik Sinner;Rafael Nadal;Racchetta
Marco Pantani;Fausto Coppi;Salita
Charlie Chaplin;Stanlio e Ollio;Bianco e nero
Totò;Alberto Sordi;Commedia
Sophia Loren;Gina Lollobrigida;Diva
Marilyn Monroe;Audrey Hepburn;Icona
Roberto Benigni;Massimo Troisi;Toscana
Leonardo DiCaprio;Brad Pitt;Oscar
Maria De Filippi;Barbara D'Urso;Salotto
Gerry Scotti;Paolo Bonolis;Quiz
Alberto Angela;Piero Angela;Documentario
Chef Cannavacciuolo;Chef Barbieri;Assaggio
Hulk;La Cosa;Forza
Wonder Woman;Catwoman;Costume
Iron Man;Capitan America;Scudo
Joker;Pennywise;Risata
Darth Vader;Voldemort;Cattivo
Gandalf;Silente;Barba
Barbie;Bratz;Rosa
Paperino;Pippo;Disney
Winnie the Pooh;Orso Yoghi;Miele
Peppa Pig;Masha e Orso;Cartone
Zeus;Poseidone;Olimpo
Ercole;Achille;Forte
Ulisse;Enea;Nave
Adamo ed Eva;Romolo e Remo;Primi
Noè;Mosè;Acqua
Fantasma;Zombie;Paura
Vampiro;Lupo mannaro;Notte
Strega;Fata;Magia
Drago;Unicorno;Leggenda
Angelo;Diavolo;Ali
Pirata;Cowboy;Cappello
Ninja;Samurai;Giappone
Principe azzurro;Cavaliere;Cavallo`,
'In viaggio': `
Parigi;Londra;Torre
Venezia;Amsterdam;Canali
Roma;Atene;Antico
Egitto;Marocco;Sabbia
New York;Tokyo;Grattacieli
Napoli;Palermo;Sole
Islanda;Norvegia;Freddo
Giappone;Cina;Oriente
Australia;Sudafrica;Lontano
Sardegna;Corsica;Traghetto
Muraglia cinese;Colosseo;Pietre
Polo Nord;Siberia;Bianco
Crociera;Traghetto;Onde
Camper;Roulotte;Libertà
Cartolina;Calamita da frigo;Ricordo
Treno;Metropolitana;Binario
Mongolfiera;Elicottero;Alto
Gondola;Canoa;Remi
Safari;Zoo;Jeep
Autostop;Taxi;Strada
Brasile;Argentina;Pallone
Torre di Pisa;Torre Eiffel;Fotografia
Milano;Torino;Lavoro
Spagna;Portogallo;Vicini
Barcellona;Lisbona;Tram
Berlino;Varsavia;Muro
Dubai;Las Vegas;Lusso
India;Thailandia;Spezie
Messico;Perù;Piramidi
Hawaii;Maldive;Palme
Grecia;Croazia;Isole
Svizzera;Austria;Montagne
Irlanda;Scozia;Prati
Firenze;Siena;Arte
Bologna;Modena;Tortellini
Puglia;Calabria;Tacco
Sicilia;Malta;Isola
Cinque Terre;Costiera Amalfitana;Curve
Lago di Garda;Lago di Como;Barca
Dolomiti;Alpi;Sci
Statua della Libertà;Cristo Redentore;Braccia
Big Ben;Torre dell'orologio;Ora
Piramidi;Stonehenge;Mistero
Hollywood;Broadway;Fama
Deserto del Sahara;Death Valley;Sete
Foresta amazzonica;Giungla del Borneo;Verde
Aurora boreale;Eclissi;Cielo
Aereo;Jet privato;Nuvole
Check-in;Dogana;Controllo
Guida turistica;Navigatore;Direzione
Ostello;Bed and breakfast;Economico
Souvenir;Scontrino;Comprare
Villaggio turistico;Resort;Tutto compreso
Casello;Frontiera;Fermarsi`,
'Abruzzo': `
Arrosticini;Spiedini;Brace
Trabocco;Palafitta;Pesce
Gran Sasso;Maiella;Vetta
Confetti di Sulmona;Torrone;Matrimonio
Montepulciano d'Abruzzo;Cerasuolo;Calice
Pescara;Montesilvano;Lungomare
Lago di Scanno;Lago di Villalago;Cuore
Orso marsicano;Camoscio;Parco
Pallotte cacio e ove;Polpette;Sugo
Maccheroni alla chitarra;Tagliatelle;Corde
Parrozzo;Panettone;Cupola
Bocconotto;Crostata;Ripieno
Rocca Calascio;Castello dell'Aquila;Panorama
Pastore;Contadino;Gregge
Transumanza;Processione;Cammino
Zafferano;Curcuma;Giallo
Ferratelle;Waffle;Piastra
L'Aquila;Teramo;Novantanove
Genziana;Limoncello;Amaro
Gabriele D'Annunzio;Ovidio;Versi
Roccaraso;Campo Imperatore;Neve
Ponte del Mare;Pista ciclabile;Vento
Brodetto;Zuppa di cozze;Cucchiaio
Porchetta;Agnello;Fiera
Fiadoni;Pizza rustica;Pasqua
Scrippelle 'mbusse;Tortellini in brodo;Inverno
Timballo teramano;Lasagna;Strati
Pecorino di Farindola;Caciocavallo;Forma
Centerba;Grappa;Forte
Pizzelle;Cialde;Ferro
Cane pastore abruzzese;Maremmano;Guardia
Lupo appenninico;Volpe;Notte
Grotte di Stiffe;Grotte di Frasassi;Buio
Eremo di Celestino;Abbazia di San Clemente;Silenzio
Costa dei Trabocchi;Riviera adriatica;Binari
Vasto;Ortona;Porto
Giulianova;Roseto;Lido
Chieti;Lanciano;Colle
Sulmona;Avezzano;Valle
Scanno;Pescasseroli;Borgo
Lago di Campotosto;Lago di Bomba;Diga
Gole del Sagittario;Gole di Celano;Stretto
Perdonanza;Giubileo;Porta
Giostra cavalleresca;Palio di Siena;Cavalli
Pineta di Pescara;Villa comunale;Ombra
Ennio Flaiano;Ignazio Silone;Libri`,
'Feste': `
Albero di Natale;Presepe;Dicembre
Compleanno;Onomastico;Auguri
Matrimonio;Battesimo;Invitati
Capodanno;Ferragosto;Mezzanotte
Carnevale;Halloween;Travestirsi
Pasqua;Pasquetta;Primavera
San Valentino;Anniversario;Due
Laurea;Diploma;Corona
Torta;Candeline;Soffiare
Regalo;Biglietto di auguri;Sorpresa
Brindisi;Discorso;Bicchieri
Cenone;Pranzo della domenica;Parenti
Coriandoli;Stelle filanti;Colori
Bacio sotto il vischio;Primo appuntamento;Imbarazzo
Uovo di Pasqua;Calza della Befana;Cioccolato
Addio al celibato;Festa di laurea;Amici
Tombolata;Lotteria;Numeri
Pupazzo di neve;Spaventapasseri;Carota
Slitta;Carrozza;Trainare
Lenticchie;Cotechino;Fortuna
Serenata;Concerto;Finestra
Letterina;Cartolina;Buca
Vigilia;Santo Stefano;Pranzo
Festa della mamma;Festa del papà;Lavoretto
Festa a sorpresa;Festa in maschera;Segreto
Pigiama party;Notte in bianco;Cuscini
Diciottesimo;Cinquantesimo;Grande
Nozze d'oro;Nozze d'argento;Anni
Prima comunione;Cresima;Bomboniera
Bouquet;Corona di fiori;Lancio
Fede nuziale;Anello di fidanzamento;Dito
Viaggio di nozze;Gita scolastica;Partire
Palline di Natale;Luci di Natale;Appendere
Puntale;Stella cometa;In cima
Ghirlanda;Festone;Porta
Renna;Alce;Slitta
Elfo;Folletto;Piccolo
Calendario dell'Avvento;Conto alla rovescia;Aspettare
Mercatini di Natale;Fiera dell'artigianato;Bancarelle
Canzoni di Natale;Zampogna;Dicembre
Zucca di Halloween;Lanterna;Intagliare
Dolcetto o scherzetto;Pesce d'aprile;Scherzo
Botti;Petardi;Rumore
Torta nuziale;Millefoglie;Piani`
};
