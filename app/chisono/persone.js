// Personaggi per Chi sono?. Riga: nome (altri modi di scriverlo)|categorie dalla più vaga alla più precisa, separate da ;. Aggiungere solo in fondo a ogni gruppo.
const GRU = ['Storia', 'Arte, libri e scienza', 'Cinema e TV', 'Musica', 'Sport', 'Personaggi inventati', 'Cartoni e fumetti'];
const PERSONE = [`
Napoleone Bonaparte (Napoleone)|Nati nel 1769;Nati ad Ajaccio;Morti su un'isola;Generali francesi;Imperatori;Sconfitti a Waterloo
Giulio Cesare (Cesare)|Scrittori latini;Generali romani;Rapiti dai pirati;Morti assassinati;Dittatori romani;Morti alle Idi di marzo
Cleopatra|Nati ad Alessandria d'Egitto;Morti suicidi, secondo la tradizione;Poliglotti;Sovrani tolemaici;Con un naso famoso;Regine d'Egitto
Cristoforo Colombo (Colombo)|Nati nel XV secolo;Nati a Genova;Morti a Valladolid;Al servizio della Spagna;Navigatori;Partiti con tre caravelle
Giovanna d'Arco|Nati nel XV secolo;Contadini francesi;Morti a 19 anni;Santi patroni della Francia;Condottieri;Morti sul rogo a Rouen
Garibaldi (Giuseppe Garibaldi)|Nati a Nizza;Vissuti in Sudamerica;Allevatori di Caprera;Marinai;Generali italiani;A capo dei Mille
Nerone|Nati ad Anzio;Appassionati di cetra;Allievi di Seneca;Morti nel 68 d.C.;Imperatori romani;Accusati di un incendio
Alessandro Magno (Alessandro il Grande)|Morti a Babilonia;Morti a 32 anni;Allievi di Aristotele;Padroni di Bucefalo;Re di Macedonia;Conquistatori della Persia
Ferdinando Magellano (Magellano)|Nati in Portogallo;Al servizio della Spagna;Morti nelle Filippine;Nomi di uno stretto;Navigatori;Partiti per il primo giro del mondo
Regina Elisabetta II (Elisabetta II;Regina Elisabetta;Elisabetta)|Nati a Londra;Meccanici durante la guerra;Amanti dei cavalli;Padroni di cani corgi;Morti nel 2022;Sul trono per settant'anni
Luigi XIV (Re Sole;Luigi 14)|Nati nel 1638;Ballerini;Amanti delle parrucche;Re a quattro anni;Re di Francia;Padroni di casa a Versailles
Maria Antonietta|Nati a Vienna;Nati nel 1755;Figli di Maria Teresa;Morti ghigliottinati;Regine di Francia;Protagonisti di una frase sulle brioche mai detta
Gandhi (Mahatma Gandhi)|Nati nel 1869;Avvocati;Vegetariani;Vissuti in Sudafrica;Morti assassinati;Guide dell'indipendenza indiana
Nelson Mandela (Mandela)|Nati nel 1918;Avvocati;Vincitori del Nobel per la pace;In prigione per 27 anni;Presidenti;Protagonisti della lotta all'apartheid
Martin Luther King (Luther King)|Nati ad Atlanta;Pastori battisti;Vincitori del Nobel per la pace;Morti a Memphis;Attivisti per i diritti civili;Quelli che avevano un sogno
Abraham Lincoln (Lincoln)|Nati nel Kentucky;Avvocati;Alti un metro e 93;Morti dopo una serata a teatro;Presidenti degli Stati Uniti;Ritratti sulla banconota da 5 dollari
John Fitzgerald Kennedy (Kennedy;JFK)|Nati nel Massachusetts;Reduci della guerra nel Pacifico;Vincitori del Pulitzer;Cattolici;Presidenti degli Stati Uniti;Morti a Dallas
Barack Obama (Obama)|Nati a Honolulu;Vissuti in Indonesia;Avvocati;Vincitori di un Grammy;Vincitori del Nobel per la pace;Presidenti degli Stati Uniti
Winston Churchill (Churchill)|Nati in un palazzo;Pittori per passione;Vincitori del Nobel per la letteratura;Fumatori di sigari;Politici britannici;Primi ministri durante la guerra
Neil Armstrong (Armstrong)|Nati in Ohio;Aviatori;Ingegneri;Reduci della guerra di Corea;Astronauti;Primi sulla Luna
Jurij Gagarin (Gagarin;Yuri Gagarin)|Nati nel 1934;Figli di un falegname;Morti in un incidente aereo;Alti un metro e 57;Cosmonauti sovietici;Primi nello spazio
Attila|Nati nel V secolo o poco prima;Morti dopo un banchetto di nozze;Fermati, si dice, da un papa;Nomadi;Re degli Unni;Dove passano non cresce l'erba
Gengis Khan|Nati nel XII secolo;Sepolti chissà dove;Cavalieri;Un tempo chiamati Temujin;Fondatori di imperi;Condottieri mongoli
Spartaco|Nati in Tracia;Schiavi;Evasi da Capua;Protagonisti di un film di Kubrick;Gladiatori;Capi di una rivolta contro Roma
Annibale|Nati a Cartagine;Generali;Figli di Amilcare;Vincitori a Canne;Nemici di Roma;Sulle Alpi con gli elefanti
Tutankhamon|Morti a circa 19 anni;Sepolti nella Valle dei Re;Scoperti nel 1922;Famosi per una maschera d'oro;Protagonisti di una maledizione;Faraoni
Lady Diana (Diana;Diana Spencer)|Nati nel 1961;Maestri d'asilo;Morti a Parigi;Impegnati contro le mine antiuomo;Principesse;Madri di William e Harry
Giulio Andreotti (Andreotti)|Nati a Roma;Giornalisti;Appassionati di cavalli;Soprannominati Belzebù;Senatori a vita;Sette volte capi del governo italiano
Sandro Pertini (Pertini)|Nati in Liguria;Muratori in Francia;Partigiani;Giocatori di scopone sull'aereo;Tifosi al Mondiale del 1982;Presidenti della Repubblica italiana
Papa Giovanni Paolo II (Giovanni Paolo II;Wojtyla;Karol Wojtyla)|Nati nel 1920;Attori di teatro;Sciatori;Polacchi;Sopravvissuti a un attentato;Papi
Papa Francesco (Bergoglio)|Nati a Buenos Aires;Periti chimici;Tifosi del San Lorenzo;Gesuiti;Morti nel 2025;Papi
Madre Teresa di Calcutta (Madre Teresa)|Nati a Skopje;Insegnanti;Vincitori del Nobel per la pace;Vestiti di bianco e azzurro;Suore;Vissuti tra i poveri di Calcutta
San Francesco d'Assisi (San Francesco;Francesco d'Assisi)|Figli di un mercante di stoffe;Poeti in volgare;Inventori del presepe;Amici degli animali;Santi;Patroni d'Italia
Amerigo Vespucci (Vespucci)|Nati a Firenze;Nati nel XV secolo;Impiegati dei Medici;Navigatori;Nomi di una nave scuola;Quelli che hanno dato il nome a un continente
Che Guevara (Ernesto Guevara)|Nati a Rosario;Medici;Viaggiatori in motocicletta;Morti in Bolivia;Ministri cubani;Volti stampati sulle magliette
Al Capone|Nati a Brooklyn;Soprannominati Scarface;Vissuti a Chicago;Detenuti ad Alcatraz;Gangster;Incastrati per le tasse
Rasputin|Nati in Siberia;Mistici;Morti nel 1916;Famosi per la barba;Protagonisti di una canzone dei Boney M.;Consiglieri della zarina
Enrico VIII (Enrico 8)|Nati nel 1491;Musicisti;Appassionati di tornei;Fondatori di una chiesa;Re d'Inghilterra;Sposati sei volte
Pocahontas|Nati in Virginia;Morti in Inghilterra;Morti a poco più di vent'anni;Figli di un capo;Nativi americani;Protagonisti di un film Disney del 1995
Lorenzo de' Medici (Lorenzo il Magnifico)|Nati a Firenze;Banchieri;Poeti;Morti nel 1492;Mecenati;Quelli chiamati il Magnifico
`, `
Leonardo da Vinci (Leonardo)|Mancini;Morti in Francia;Vegetariani, si dice;Inventori;Pittori del Rinascimento;Autori della Gioconda
Michelangelo Buonarroti (Michelangelo)|Nati in provincia di Arezzo;Poeti;Col naso rotto da un pugno;Architetti di San Pietro;Scultori del David;Pittori sdraiati, si dice, sotto un soffitto
Vincent van Gogh (Van Gogh)|Nati nei Paesi Bassi;Vissuti ad Arles;Fratelli di un mercante d'arte;Pittori;Autori di girasoli;Con un orecchio tagliato
Pablo Picasso (Picasso)|Nati a Malaga;Con un nome lunghissimo;Vissuti in Francia;Scultori e ceramisti;Fondatori del cubismo;Autori di Guernica
Salvador Dalí (Dalì;Dali)|Nati in Catalogna;Autori del logo di un lecca-lecca;Padroni di un ocelotto;Surrealisti;Famosi per i baffi;Pittori di orologi molli
Frida Kahlo (Frida)|Nati a Coyoacán;Sopravvissuti a un incidente d'autobus;Sposati due volte con la stessa persona;Pittori messicani;Autori di autoritratti;Famosi per le sopracciglia
Andy Warhol (Warhol)|Nati a Pittsburgh;Produttori dei Velvet Underground;Padroni di molti gatti;Con la parrucca d'argento;Artisti pop;Autori di lattine di zuppa
Banksy|Legati a Bristol;Registi;Con un'opera triturata all'asta;Artisti di strada;Autori di una bambina col palloncino;Di identità sconosciuta
Caravaggio|Nati a Milano;Morti a Porto Ercole;Ricercati per omicidio;Sulle 100.000 lire;Pittori;Maestri di luci e ombre
Sandro Botticelli (Botticelli)|Nati a Firenze;Figli di un conciatore;Illustratori di Dante;Con un soprannome da botte;Pittori;Autori della Nascita di Venere
Albert Einstein (Einstein)|Nati a Ulma;Impiegati dell'ufficio brevetti;Violinisti;Vincitori del Nobel;Fotografati con la lingua fuori;Padri della relatività
Isaac Newton (Newton)|Nati in Inghilterra;Direttori della zecca;Appassionati di alchimia;Matematici;Fisici;Quelli della mela
Galileo Galilei (Galileo)|Nati a Pisa;Figli di un musicista;Morti ad Arcetri;Osservatori di lune;Scienziati;Processati dall'Inquisizione
Marie Curie|Nati a Varsavia;Professori alla Sorbona;Autisti di ambulanze radiologiche;Con due premi Nobel;Fisici e chimici;Scopritori del radio
Charles Darwin (Darwin)|Nati nel 1809;Studenti di medicina mancati;Sposati con la cugina;Viaggiatori sul Beagle;Naturalisti;Padri dell'evoluzione
Stephen Hawking (Hawking)|Nati a Oxford;Apparsi nei Simpson;Autori di libri per ragazzi;Professori a Cambridge;Studiosi di buchi neri;Con la voce sintetica
Nikola Tesla (Tesla)|Nati nell'Impero austriaco;Morti in un hotel di New York;Amici dei piccioni;Rivali di Edison;Inventori;Nomi di un'auto elettrica
Alessandro Volta (Volta)|Nati a Como;Scopritori del metano;Sulle 10.000 lire;Ricevuti da Napoleone;Fisici;Inventori della pila
Guglielmo Marconi (Marconi)|Nati a Bologna;Con la madre irlandese;Vincitori del Nobel per la fisica;Sulle 2.000 lire;Inventori;Padri della radio
Rita Levi-Montalcini (Rita Levi Montalcini;Montalcini)|Nati a Torino;Gemelli;Vissuti più di cento anni;Senatori a vita;Vincitori del Nobel per la medicina;Scopritori del fattore di crescita nervoso
Margherita Hack|Nati a Firenze;Campioni di salto in alto;Vegetariani;Amanti dei gatti;Vissuti a Trieste;Astrofisici
Steve Jobs|Nati a San Francisco;Figli adottivi;Studiosi di calligrafia;Proprietari della Pixar;Vestiti col dolcevita nero;Fondatori della Apple
Bill Gates|Nati a Seattle;Studenti di Harvard che hanno lasciato;Giocatori di bridge;Filantropi;Informatici;Fondatori della Microsoft
Sigmund Freud (Freud)|Nati in Moravia;Fumatori di sigari;Morti a Londra;Medici viennesi;Interpreti di sogni;Padri della psicoanalisi
Dante Alighieri (Dante)|Nati nel 1265;Priori di Firenze;Morti a Ravenna;Esiliati;Sulla moneta da 2 euro;Autori della Divina Commedia
Alessandro Manzoni (Manzoni)|Nati a Milano;Senatori del Regno;Nipoti di Cesare Beccaria;Autori di un'ode a Napoleone;Scrittori;Quelli del ramo del lago di Como
Giacomo Leopardi (Leopardi)|Nati a Recanati;Golosi di gelato;Morti a Napoli;Con una biblioteca in casa;Poeti;Autori dell'Infinito
William Shakespeare (Shakespeare)|Battezzati nell'aprile del 1564;Sposati a 18 anni;Attori;Nati a Stratford;Drammaturghi;Autori di Amleto
Agatha Christie|Nati a Torquay;Infermieri in guerra;Spariti per undici giorni;Appassionati di archeologia;Scrittori;Creatori di Poirot
J. K. Rowling (Rowling)|Nati in Inghilterra;Insegnanti in Portogallo;Che scrivevano nei caffè di Edimburgo;Autori anche di gialli, con un altro nome;Scrittori;Creatori di Harry Potter
Stephen King|Nati nel Maine;Investiti da un furgone;Tifosi dei Red Sox;Scrittori;Autori di Misery;Creatori di It
Ernest Hemingway (Hemingway)|Nati in Illinois;Feriti in Italia;Padroni di gatti a sei dita;Vissuti a Cuba;Vincitori del Nobel;Autori del Vecchio e il mare
Oscar Wilde (Wilde)|Nati a Dublino;Morti a Parigi;In prigione per due anni;Famosi per gli aforismi;Scrittori;Autori del Ritratto di Dorian Gray
Gianni Rodari (Rodari)|Nati a Omegna;Maestri elementari;Giornalisti;Morti a Roma;Scrittori per bambini;Autori delle Favole al telefono
Italo Calvino (Calvino)|Nati a Cuba;Figli di botanici;Cresciuti a Sanremo;Partigiani;Scrittori;Autori del Barone rampante
Umberto Eco (Eco)|Nati ad Alessandria;Funzionari della RAI;Studiosi di Mike Bongiorno;Professori a Bologna;Scrittori;Autori del Nome della rosa
Luigi Pirandello (Pirandello)|Nati ad Agrigento;Laureati a Bonn;Vincitori del Nobel;Autori di novelle;Drammaturghi;In cerca d'autore
Archimede|Nati a Siracusa;Morti durante un assedio;Studiosi delle leve;Matematici greci;Inventori;Quelli di Eureka
Socrate|Nati ad Atene;Soldati;Mariti di Santippe;Che non hanno scritto nulla;Filosofi;Morti di cicuta
Antoni Gaudí (Gaudì;Gaudi)|Nati in Catalogna;Morti investiti da un tram;Scambiati per mendicanti;Vegetariani;Architetti;Autori della Sagrada Família
`, `
Charlie Chaplin (Chaplin)|Nati a Londra;Morti in Svizzera;Compositori;Con la salma rubata;Registi;Attori con bombetta e bastone
Marilyn Monroe (Marilyn)|Nati a Los Angeles;Con un altro nome alla nascita;Operai in una fabbrica di droni;Mogli di Arthur Miller;Attori;Con la gonna bianca sulla grata
Audrey Hepburn|Nati in Belgio;Ballerini;Morti in Svizzera;Ambasciatori dell'UNICEF;Attori;A colazione da Tiffany
Leonardo DiCaprio (Di Caprio)|Nati a Los Angeles;Con un nome ispirato a un pittore;Ambientalisti;Oscar vinto con un orso di mezzo;Attori;Morti assiderati per una porta troppo piccola
Brad Pitt|Nati in Oklahoma;Fattorini vestiti da pollo;Produttori;Ex mariti di Jennifer Aniston;Attori;Che non parlano del Fight Club
Tom Cruise|Nati a Syracuse, New York;Dislessici;Quasi preti;Senza controfigura;Attori;Agenti di Mission: Impossible
Tom Hanks|Nati in California;Collezionisti di macchine da scrivere;Voci di un cowboy giocattolo;Con due Oscar di fila;Attori;Naufraghi con un pallone
Johnny Depp|Nati nel Kentucky;Chitarristi;Più volte con Tim Burton;Con le mani di forbice;Attori;Capitani pirati
Will Smith|Nati a Filadelfia;Rapper;Con due figli famosi;Principi di Bel-Air;Attori;Vincitori dell'Oscar la sera di uno schiaffo
Julia Roberts|Nati in Georgia;Clarinettisti;Con una risata famosa;In viaggio tra Italia, India e Bali;Attori;Pretty Woman
Meryl Streep|Nati nel New Jersey;Cheerleader;Col record di candidature all'Oscar;In isola greca con gli ABBA;Attori;In Prada come il diavolo
Angelina Jolie|Nati a Los Angeles;Con il padre attore;Collaboratori dell'ONU;Madri di sei figli;Attori;Lara Croft
Robert De Niro (De Niro)|Nati a New York;Figli di pittori;Ingrassati per un ruolo;Con due Oscar;Attori;Allo specchio: «Dici a me?»
Al Pacino|Nati a Manhattan;Con origini siciliane;Uscieri di cinema;Ciechi che ballano il tango;Attori;Michael Corleone
Morgan Freeman|Nati a Memphis;Meccanici dell'aeronautica;Apicoltori;Con la voce da narratore;Attori;Dio in una settimana
Jim Carrey|Nati in Canada;Custodi di notte da ragazzi;Pittori;Con la faccia di gomma;Attori;In maschera verde
Emma Watson|Nati a Parigi;Laureati in letteratura;Cresciuti in Inghilterra;Principesse accanto a una Bestia;Attori;Hermione Granger
Daniel Radcliffe|Nati a Londra;Appassionati di cricket;A teatro con un cavallo;Famosi da bambini;Attori;Maghi con gli occhiali
Keanu Reeves|Nati a Beirut;Cresciuti a Toronto;Bassisti;Appassionati di moto;Attori;Che scelgono la pillola rossa
Arnold Schwarzenegger (Schwarzenegger)|Nati in Austria;Mister Universo;Imprenditori;Governatori della California;Attori;Che promettono di tornare
Sylvester Stallone (Stallone)|Nati a New York;Pittori;Con una paralisi al labbro;Sceneggiatori;Attori;Rocky
Harrison Ford|Nati a Chicago;Falegnami;Piloti d'aereo;Con una cicatrice sul mento;Attori;Archeologi con la frusta
Scarlett Johansson|Nati a New York;Gemelli;Cantanti;Voci di un sistema operativo;Attori;Vedova Nera
Margot Robbie|Nati in Australia;Surfisti;Pattinatori in un film;Produttori;Attori;Barbie
Alfred Hitchcock (Hitchcock)|Nati a Londra;Con la paura della polizia;Mai vincitori dell'Oscar alla regia;Presenti per un attimo nei propri film;Registi;Autori di Psycho
Steven Spielberg (Spielberg)|Nati a Cincinnati;Scout;Rifiutati da una scuola di cinema;Con più di un Oscar;Registi;Che riportano in vita i dinosauri
Quentin Tarantino (Tarantino)|Nati nel Tennessee;Commessi di videoteca;Attori nei propri film;Appassionati di spaghetti western;Registi;Autori di Pulp Fiction
Federico Fellini (Fellini)|Nati a Rimini;Disegnatori;Quattro volte Oscar per il film straniero;Mariti di Giulietta Masina;Registi;Autori della Dolce vita
Roberto Benigni (Benigni)|Nati in provincia di Arezzo;Diplomati in segreteria;Lettori di Dante;In piedi sulle poltrone;Attori e registi;La vita è bella
Sophia Loren|Nati a Roma;Cresciuti a Pozzuoli;Sposati con un produttore;Pizzaiole a Napoli;Attori;Vincitori dell'Oscar con La ciociara
Totò (Antonio de Curtis)|Nati a Napoli;Autori di canzoni;Di famiglia principesca;Poeti della Livella;Attori comici;Che vendono la Fontana di Trevi
Alberto Sordi (Sordi)|Nati a Trastevere;Doppiatori di Ollio;Sindaci di Roma per un giorno;Mai sposati;Attori;Davanti a un piatto di maccheroni
Paolo Villaggio (Villaggio)|Nati a Genova;Amici di De André;Impiegati;Scrittori;Attori comici;Il ragionier Fantozzi
Massimo Troisi (Troisi)|Nati vicino a Napoli;Morti a 41 anni;Malati di cuore;In coppia con Benigni nel 1492;Attori e registi;Postini di Neruda
Bud Spencer|Nati a Napoli;Nuotatori olimpici;Laureati, inventori e piloti;Con un nome preso da una birra e da un attore;Attori;Che risolvono a sberle
Terence Hill|Nati a Venezia;Cresciuti anche in Germania;Con gli occhi azzurri;In coppia con un gigante;Attori;Preti in bicicletta
Carlo Verdone (Verdone)|Nati a Roma;Batteristi;Esperti di farmaci;Figli di un critico cinematografico;Attori e registi;Autori di Bianco, rosso e Verdone
Checco Zalone (Zalone)|Nati a Bari;Laureati in giurisprudenza;Pianisti;Passati da Zelig;Attori comici;Autori di Quo vado?
Mike Bongiorno|Nati a New York;Staffette partigiane;Con la salma rubata;Pubblicità in cima al Cervino;Presentatori;Quelli di «Allegria!»
Maria De Filippi|Nati a Milano;Laureati in giurisprudenza;Amanti dei cani;Con una busta in mezzo;Conduttori;Autori di Amici
Gerry Scotti|Nati in provincia di Pavia;Disc jockey;Deputati;Produttori di vino e riso;Conduttori;Quelli de «L'accendiamo?»
Paolo Bonolis (Bonolis)|Nati a Roma;Laureati in scienze politiche;Conduttori per bambini;Che parlano velocissimo;Conduttori;In coppia con Luca Laurenti
Fiorello (Rosario Fiorello)|Nati a Catania;Animatori nei villaggi;Con un fratello attore;Con il codino, un tempo;Showman;Re del karaoke
Raffaella Carrà (Carrà)|Nati a Bologna;Attori con Frank Sinatra;Famosi in Spagna e Sudamerica;Con l'ombelico scoperto;Showgirl;Con i fagioli in un barattolo
Piero Angela|Nati a Torino;Pianisti jazz;Inviati all'estero;Con un figlio che fa lo stesso lavoro;Divulgatori;Quelli di Quark
Rowan Atkinson|Nati in Inghilterra;Ingegneri;Collezionisti di auto;Con un po' di balbuzie;Attori comici;Mr. Bean
`, `
Freddie Mercury|Nati a Zanzibar;Disegnatori di loghi;Amanti dei gatti;Con quattro denti in più;Cantanti;Voci dei Queen
Michael Jackson|Nati a Gary, Indiana;In un gruppo di fratelli;Padroni di uno scimpanzé;Con un guanto solo;Cantanti;Re del pop
Elvis Presley (Elvis)|Nati nel Mississippi;Camionisti;Soldati in Germania;Padroni di Graceland;Cantanti;Re del rock and roll
Madonna|Nati nel Michigan;Con origini abruzzesi;Ballerini;Attori in Evita;Cantanti;Like a Virgin
John Lennon|Nati a Liverpool;Con gli occhiali tondi;Morti a New York;Sposati con Yoko Ono;Beatles;Autori di Imagine
Paul McCartney|Nati a Liverpool;Mancini;Vegetariani;Morti e sostituiti, secondo una leggenda;Beatles;Autori di Yesterday
David Bowie (Bowie)|Nati a Londra;Con le pupille diverse;Attori in Labyrinth;Con un fulmine sul viso;Cantanti;Ziggy Stardust
Bob Marley|Nati in Giamaica;Calciatori per passione;Rasta;Morti a 36 anni;Cantanti;Re del reggae
Jimi Hendrix|Nati a Seattle;Paracadutisti;Morti a 27 anni;Mancini;Che bruciano strumenti;Chitarristi
Kurt Cobain|Nati ad Aberdeen, Washington;Con un amico immaginario di nome Boddah;Morti a 27 anni;Con il cardigan;Cantanti;Voci dei Nirvana
Amy Winehouse|Nati a Londra;Figli di un tassista;Morti a 27 anni;Con l'acconciatura altissima;Cantanti;Autori di Back to Black
Lady Gaga|Nati a New York;Con origini siciliane;Pianisti;Vestiti di carne;Cantanti;Autori di Poker Face
Beyoncé (Beyonce)|Nati a Houston;Nelle Destiny's Child;Col record di Grammy;Mogli di Jay-Z;Cantanti;Autori di Single Ladies
Taylor Swift|Nati in Pennsylvania;Cresciuti in una fattoria di alberi di Natale;Col 13 come numero fortunato;Partiti dal country;Cantanti;In tour attraverso le proprie ere
Rihanna|Nati alle Barbados;Imprenditori del trucco;Attori in un film di sole ladre;Al Super Bowl con il pancione;Cantanti;Autori di Umbrella
Shakira|Nati a Barranquilla;Col padre di origini libanesi;Ex compagni di un calciatore;Con i fianchi che non mentono;Cantanti;Autori di Waka Waka
Britney Spears|Nati nel Mississippi;Nel Club di Topolino;Con la testa rasata nel 2007;Con un serpente sulle spalle;Cantanti;...Baby One More Time
Adele|Nati a Londra;Tifosi del Tottenham;Con album intitolati come età;Voci di un film di 007;Cantanti;Autori di Someone like You
Ed Sheeran|Nati nello Yorkshire;Con i capelli rossi;Tatuati;Comparse nel Trono di Spade;Cantanti;Autori di Shape of You
Eminem|Nati nel Missouri;Vissuti a Detroit;Vincitori di un Oscar;Con una figlia di nome Hailie;Rapper;Il vero Slim Shady
Billie Eilish|Nati a Los Angeles;Senza scuola tradizionale;Che incidono col fratello;Con due Oscar da giovanissimi;Cantanti;Autori di Bad Guy
Wolfgang Amadeus Mozart (Mozart)|Nati a Salisburgo;In tournée da bambini;Morti a 35 anni;Massoni;Compositori;Autori del Flauto magico
Ludwig van Beethoven (Beethoven)|Nati a Bonn;Morti a Vienna;Grandi bevitori di caffè;Sordi;Compositori;Autori dell'Inno alla gioia
Antonio Vivaldi (Vivaldi)|Nati a Venezia;Preti;Con i capelli rossi;Morti poveri a Vienna;Violinisti;Autori delle Quattro stagioni
Giuseppe Verdi (Verdi)|Nati a Busseto;Senatori;Agricoltori;Bocciati al conservatorio di Milano;Compositori;Autori della Traviata
Giacomo Puccini (Puccini)|Nati a Lucca;Cacciatori;Appassionati di automobili;Morti a Bruxelles;Compositori;Autori di Nessun dorma
Luciano Pavarotti (Pavarotti)|Nati a Modena;Maestri elementari;Appassionati di cavalli;Con un fazzoletto bianco;Cantanti;Uno dei Tre tenori
Andrea Bocelli (Bocelli)|Nati in provincia di Pisa;Laureati in legge;Amanti dei cavalli;Ciechi;Tenori;Autori di Con te partirò
Lucio Battisti (Battisti)|Nati in provincia di Rieti;Lontani dalle interviste;A cavallo da Milano a Roma;In coppia con Mogol;Cantanti;La canzone del sole
Lucio Dalla (Dalla)|Nati a Bologna;Clarinettisti;Nati il 4 marzo;Con la cuffia di lana;Cantanti;Autori di Caruso
Fabrizio De André (De André;De Andrè)|Nati a Genova;Allevatori in Sardegna;Rapiti;Autori anche in genovese;Cantautori;La canzone di Marinella
Mina|Nati a Busto Arsizio;Cresciuti a Cremona;Cittadini svizzeri;Lontani dalle scene dal 1978;Cantanti;Quelle delle mille bolle blu
Adriano Celentano (Celentano)|Nati a Milano;Orologiai;Molleggiati;Con lunghi silenzi in TV;Cantanti;Il ragazzo della via Gluck
Vasco Rossi (Vasco)|Nati a Zocca;Disc jockey di una radio libera;Figli di un camionista;Col record di paganti a un concerto;Cantanti;Che vogliono una vita spericolata
Ligabue (Luciano Ligabue)|Nati a Correggio;Consiglieri comunali;Registi;Tifosi dell'Inter;Cantanti;Autori di Certe notti
Laura Pausini (Pausini)|Nati a Faenza;Con i primi concerti nei piano bar;Famosi in America Latina;Vincitori di un Golden Globe;Cantanti;Autori della Solitudine
Eros Ramazzotti (Ramazzotti)|Nati a Roma;Cresciuti a Cinecittà;Calciatori della Nazionale cantanti;Con la voce nasale;Cantanti;Autori di Più bella cosa
Tiziano Ferro|Nati a Latina;Che parlano spagnolo;Laureati in altri mestieri mancati;Voce profonda;Cantanti;Autori di Perdono
Jovanotti|Nati a Roma;Cresciuti a Cortona;Ciclisti;In concerto sulle spiagge;Cantanti;Autori di A te
Domenico Modugno (Modugno)|Nati a Polignano a Mare;Attori;Deputati;Cantanti in dialetto;Vincitori di Sanremo;Nel blu dipinto di blu
Zucchero|Nati a Reggio Emilia;Studenti di veterinaria;Con il cappello;Amici del blues;Cantanti;Autori di Baila
Gianni Morandi (Morandi)|Nati a Monghidoro;Figli di un calzolaio;Maratoneti;Con le mani grandissime;Cantanti;Che si fanno mandare a prendere il latte
Damiano David|Nati a Roma;Ex cestisti;Partiti suonando per strada;Vincitori dell'Eurovision;Cantanti;Voci dei Måneskin
`.replace('Laureati in altri mestieri mancati', 'Passati dall\'Accademia di Sanremo'), `
Diego Armando Maradona (Maradona)|Nati a Lanús;Mancini;Amici di Fidel Castro;Campioni del mondo nel 1986;Calciatori del Napoli;Autori di un gol di mano
Pelé (Pele)|Nati in Brasile;Con il nome di un inventore;Attori in Fuga per la vittoria;Ministri;Calciatori;Tre volte campioni del mondo
Lionel Messi (Messi)|Nati a Rosario;Curati con l'ormone della crescita;Mancini;Con otto Palloni d'oro;Calciatori;Campioni del mondo nel 2022
Cristiano Ronaldo (Ronaldo;CR7)|Nati a Madeira;Con un nome preso da un presidente;Con un museo su se stessi;Alti un metro e 87;Calciatori;Che esultano con «Siuuu»
Ronaldinho|Nati a Porto Alegre;Musicisti per passione;Con un sorriso famoso;Pallone d'oro nel 2005;Calciatori;Applauditi dai tifosi del Real Madrid con la maglia del Barcellona
David Beckham (Beckham)|Nati a Londra;Con quattro figli;Proprietari di una squadra a Miami;Tatuati;Calciatori;Mariti di una Spice Girl
Zinédine Zidane (Zidane)|Nati a Marsiglia;Con origini algerine;Tre Champions da allenatori;Campioni del mondo nel 1998;Calciatori;Quelli della testata
Roberto Baggio (Baggio)|Nati a Caldogno;Buddisti;Cacciatori;Pallone d'oro nel 1993;Calciatori;Con il codino
Francesco Totti (Totti)|Nati a Roma;Autori di libri di barzellette su se stessi;Con una sola maglia in carriera;Campioni del mondo nel 2006;Calciatori;Capitani della Roma
Gianluigi Buffon (Buffon)|Nati a Carrara;Figli di atleti;Con un parente portiere in Nazionale;Campioni del mondo nel 2006;Calciatori della Juventus;Portieri
Alessandro Del Piero (Del Piero)|Nati a Conegliano;Tifosi degli Oasis;Finiti a giocare in Australia;Campioni del mondo nel 2006;Calciatori;Che esultano con la lingua fuori
Paolo Maldini (Maldini)|Nati a Milano;Disc jockey per passione;Figli e padri d'arte;Con una sola squadra;Difensori;Capitani del Milan
Mario Balotelli (Balotelli)|Nati a Palermo;Cresciuti a Brescia;Con i fuochi d'artificio in bagno;Con la cresta;Calciatori;Quelli di «Why always me?»
Zlatan Ibrahimović (Ibrahimovic;Ibra)|Nati a Malmö;Cintura nera di taekwondo;Che parlano di sé in terza persona;Con tantissime squadre;Calciatori;Che si paragonano a Dio
Gigi Riva (Riva)|Nati in Lombardia;Orfani da bambini;Fedeli alla Sardegna;Record di gol in Nazionale;Calciatori;Rombo di Tuono
Paolo Rossi|Nati a Prato;Con un vigneto in Toscana;Pallone d'oro nel 1982;Con un nome molto comune;Calciatori;Tre gol al Brasile
Valentino Rossi|Nati a Urbino;Cresciuti a Tavullia;Con una laurea ad honorem;Tifosi dell'Inter;Nove volte campioni del mondo;Il numero 46
Michael Schumacher (Schumacher)|Nati in Germania;Partiti dai kart;Con un fratello pilota;Calciatori per passione;Piloti di Formula 1;Cinque titoli con la Ferrari
Ayrton Senna (Senna)|Nati a San Paolo;Con il casco giallo;Maestri della pioggia;Morti dopo un incidente a Imola;Piloti di Formula 1;Rivali di Prost
Lewis Hamilton (Hamilton)|Nati a Stevenage;Con un nome preso da un velocista;Vegani;Con un cane famoso;Sette volte campioni del mondo;Piloti passati alla Ferrari
Enzo Ferrari|Nati a Modena;Che ferravano muli in guerra;Con gli occhiali scuri;Che scrivevano in viola;Imprenditori;Padroni del Cavallino
Usain Bolt (Bolt)|Nati in Giamaica;Golosi di crocchette di pollo;Alti un metro e 95;Aspiranti calciatori;Velocisti;I più veloci di sempre sui 100 metri
Marcell Jacobs (Jacobs)|Nati a El Paso;Cresciuti a Desenzano;Ex saltatori in lungo;Oro a Tokyo;Velocisti;Italiani più veloci sui 100 metri
Gianmarco Tamberi (Tamberi)|Nati nelle Marche;Batteristi;Con mezza barba;Oro condiviso con un amico;Campioni olimpici;Saltatori in alto
Pietro Mennea (Mennea)|Nati a Barletta;Con quattro lauree;Che da ragazzi sfidavano le auto;Oro a Mosca;Velocisti;La freccia del Sud
Michael Phelps (Phelps)|Nati a Baltimora;Con le braccia lunghissime;Colazioni enormi;Con 28 medaglie olimpiche;Nuotatori;Specialisti della farfalla
Federica Pellegrini (Pellegrini)|Nati a Mirano;Giudici in TV;Tatuati;Record del mondo dal 2009 al 2023;Nuotatori;Quella dei 200 stile libero
Alberto Tomba (Tomba)|Nati a Bologna;Attori in un film d'azione;Che fermarono il Festival di Sanremo;Carabinieri;Sciatori;La Bomba
Sofia Goggia|Nati a Bergamo;Con le ginocchia più volte operate;Oro in Corea;Argento 23 giorni dopo un infortunio;Sciatori;Specialisti della discesa
Pantani|Nati a Cesena;Con la bandana;Morti a Rimini;Giro e Tour nello stesso anno;Ciclisti;Il Pirata
Fausto Coppi (Coppi)|Nati in Piemonte;Garzoni di salumeria;Morti di malaria;Amati dalla Dama bianca;Ciclisti;Il Campionissimo
Michael Jordan (Jordan)|Nati a Brooklyn;Giocatori di baseball per un po';In un film con Bugs Bunny;Con le scarpe a proprio nome;Cestisti;Numero 23 dei Chicago Bulls
Kobe Bryant|Nati a Filadelfia;Cresciuti in Italia;Vincitori di un Oscar;Morti in elicottero;Cestisti;Una vita ai Lakers
LeBron James (LeBron)|Nati ad Akron;In copertina già al liceo;In un film coi Looney Tunes;In squadra col proprio figlio;Cestisti;Primi marcatori di sempre in NBA
Muhammad Ali|Nati a Louisville;Derubati della bici a 12 anni;Contrari alla guerra in Vietnam;Un tempo Cassius Clay;Pugili;Che volano come farfalle
Mike Tyson (Tyson)|Nati a Brooklyn;Allevatori di piccioni;Padroni di tigri;Con un tatuaggio sul viso;Pugili;Che mordono un orecchio
Roger Federer (Federer)|Nati a Basilea;Raccattapalle da ragazzi;Con due coppie di gemelli;Venti titoli dello Slam;Tennisti;Re di Wimbledon
Rafael Nadal (Nadal)|Nati a Maiorca;Tifosi del Real Madrid;Con le bottigliette allineate;Che giocano con la sinistra;Tennisti;Quattordici volte a Parigi
Jannik Sinner (Sinner)|Nati in Alto Adige;Campioni di sci da bambini;Figli di un cuoco;Con i capelli rossi;Tennisti;Coi tifosi vestiti da carota
Serena Williams|Nati nel Michigan;Allenati dal padre;Investitori;Vincitori di uno Slam in gravidanza;Tennisti;Con una sorella di nome Venus
Nadia Comăneci (Comaneci;Nadia Comaneci)|Nati in Romania;Fuggiti nel 1989;Campioni olimpici a 14 anni;Nel tabellone con 1,00;Ginnasti;Primi a prendere 10
Bebe Vio (Beatrice Vio)|Nati a Venezia;Ex scout;Colpiti da meningite;Con un selfie alla Casa Bianca;Campioni paralimpici;Schermitori
`, `
Sherlock Holmes|Violinisti;Londinesi;Apicoltori in pensione;Con un fratello di nome Mycroft;Investigatori;Residenti in Baker Street
Hercule Poirot (Poirot)|Belgi;Ordinati fino alla mania;Con i baffi curatissimi;Fieri delle celluline grigie;Investigatori;Sull'Orient Express
James Bond (007)|Orfani;Scozzesi da parte di padre;Giocatori di baccarà;Ufficiali di marina;Agenti segreti;Agitato, non mescolato
Harry Potter|Orfani;Nati il 31 luglio;Cresciuti in un sottoscala;Cercatori;Maghi;Con una cicatrice a forma di saetta
Lord Voldemort (Voldemort)|Orfani;Prefetti;Con un anagramma per nome;Senza naso;Maghi;Quelli da non nominare
Albus Silente (Silente)|Maghi;Golosi di dolci;Scopritori degli usi del sangue di drago;Padroni di una fenice;Presidi;A capo di Hogwarts
Gandalf|Fumatori di pipa;Caduti da un ponte;Prima grigi, poi bianchi;Esperti di fuochi d'artificio;Stregoni;Che non fanno passare
Frodo Baggins (Frodo)|Orfani;Bassi, molto bassi;Con un amico giardiniere;Senza un dito;Hobbit;Portatori dell'Anello
Gollum|Un tempo chiamati Sméagol;Amanti del pesce crudo;Esperti di indovinelli;Con due personalità;Che vivono in una grotta;Quelli del «mio tesoro»
Dart Fener (Darth Vader;Anakin Skywalker)|Nati schiavi;Piloti;Bruciati dalla lava;Col respiro pesante;Signori oscuri;Padri di Luke
Yoda|Alti 66 centimetri;Che vivono in una palude;Vissuti novecento anni;Che al contrario parlano;Maestri;Jedi verdi
Han Solo (Ian Solo)|Contrabbandieri;Giocatori d'azzardo;Congelati nella grafite;Amici di un Wookiee;Mariti di Leia;Piloti del Millennium Falcon
Indiana Jones|Professori universitari;Con il nome del cane;Con la paura dei serpenti;Con il cappello;Archeologi;Con la frusta
Forrest Gump|Nati in Alabama;Campioni di ping pong;Reduci del Vietnam;Proprietari di un peschereccio di gamberi;Corridori;Seduti con una scatola di cioccolatini
Jack Sparrow|Alcolisti;Con le treccine nella barba;Con una bussola che non segna il nord;Che esigono di essere chiamati capitano;Pirati;Della Perla Nera
Dracula|Conti;Insonni di notte;Dell'Europa orientale;Che non si specchiano;Allergici all'aglio;Vampiri
Frankenstein (il mostro di Frankenstein)|Nati in un libro del 1818;Senza un vero nome;Vegetariani, nel romanzo;Portati in vita con l'elettricità, al cinema;Mostri;Confusi col nome del loro creatore
King Kong|Isolani;Innamorati di una bionda;Nati al cinema nel 1933;Contro gli aerei;Scimmie;In cima all'Empire State Building
Robin Hood|Inglesi;Fedeli a re Riccardo;Innamorati di Marian;Arcieri;Fuorilegge;Che rubano ai ricchi per dare ai poveri
Re Artù (Artù;Re Artu)|Cresciuti senza sapere chi sono;Mariti di Ginevra;Con un mago per consigliere;Re;Seduti a una tavola rotonda;Che estraggono una spada
Zorro|Nobili;Californiani;Spadaccini;Padroni di un cavallo nero;Mascherati;Che firmano con una lettera
Tarzan|Lord inglesi;Orfani;Cresciuti nella giungla;Con un grido famoso;Mariti di Jane;Che viaggiano sulle liane
Pinocchio|Toscani;Di legno;Finiti in un pesce enorme;Trasformati in asino;Che marinano la scuola;Bugiardi col naso lungo
Peter Pan|Volanti;Senza ombra, per un po';Capi di una banda di bambini;Nemici di un pirata;Che non vogliono crescere;Dell'Isola che non c'è
Alice nel Paese delle Meraviglie (Alice)|Inglesi;Padroni di una gatta di nome Dina;Che cambiano statura;Imputati per una regina;Invitati a un tè;Inseguitori di un coniglio bianco
Cappuccetto Rosso|Disobbedienti;Con la nonna malata;Con un cestino;Mangiati;Salvati da un cacciatore;Che fanno troppe domande a un lupo
Cenerentola|Orfani;Colf non pagate;Sarte;Amici dei topi;Che rientrano entro mezzanotte;Che perdono una scarpa
Biancaneve|Principesse;Con i capelli neri;Domestici in casa di minatori;Avvelenati;Svegliati con un bacio;Che vivono con sette persone
Mary Poppins|Londinesi;Con una borsa senza fondo;Amici di uno spazzacamino;Che volano col vento dell'est;Tate;Che danno un poco di zucchero
Willy Wonka (Wonka)|Eccentrici;Col cilindro;Imprenditori;Datori di lavoro degli Umpa Lumpa;Che nascondono biglietti d'oro;Proprietari di una fabbrica di cioccolato
Don Chisciotte|Magri;Accaniti lettori;Spagnoli;Padroni di Ronzinante;Cavalieri;Contro i mulini a vento
Capitano Achab (Achab)|Marinai;Di Nantucket;Con un'ossessione;Con una gamba finta;Capitani di baleniera;Nemici di Moby Dick
Romeo|Adolescenti;Di Verona;Di una famiglia di nome Montecchi;Esiliati a Mantova;Morti per amore;Sotto un balcone
Amleto|Studenti a Wittenberg;Indecisi;Che vedono il fantasma del padre;Con un teschio in mano;Principi di Danimarca;Essere o non essere
Ulisse|Re;Padroni del cane Argo;Bugiardi abilissimi;Mariti di Penelope;Dieci anni in viaggio;Che ingannano un ciclope
Achille|Figli di una dea;Cresciuti da un centauro;Travestiti da ragazza;Guerrieri;Sotto le mura di Troia;Con un tallone delicato
Ercole|Figli di Zeus;Fortissimi;Che strangolano serpenti da neonati;Vestiti con una pelle di leone;Semidei;Con dodici fatiche
Medusa|Sorelle di altre due mostruose;Mortali;Decapitati da Perseo;Sul marchio di Versace;Che pietrificano;Con serpenti al posto dei capelli
Babbo Natale|Anziani;Golosi;Col vestito rosso;Residenti al Polo Nord o in Lapponia;Che lavorano una notte all'anno;Con le renne
La Befana (Befana)|Anziani;Col naso lungo;Con le scarpe rotte;Che portano carbone;Che arrivano il 6 gennaio;Volanti su una scopa
Ragionier Fantozzi (Fantozzi;Ugo Fantozzi)|Impiegati;Padri di Mariangela;Con una nuvola personale;Con una Bianchina;Mariti della signora Pina;92 minuti di applausi
Commissario Montalbano (Montalbano)|Siciliani;Nuotatori mattutini;Con la fidanzata a Genova;Golosi di arancini;Di Vigata;Commissari
Walter White|Chimici;Con una Pontiac Aztek;Insegnanti di liceo;Col cappello nero;Di Albuquerque;Heisenberg
Dottor House (House;Gregory House)|Pianisti;Zoppi;Con un solo amico;Scontrosi;Medici;Per cui non è mai lupus
Sheldon Cooper (Sheldon)|Texani;Laureati da ragazzini;Con un posto fisso sul divano;Che bussano tre volte;Fisici;Quelli di «Bazinga!»
Mercoledì Addams (Mercoledì)|Con le trecce;Vestiti di nero;Violoncellisti;Con uno zio pelato;Che non sorridono mai;Con una mano per amica
Rocky Balboa (Rocky)|Di Filadelfia;Mancini;Padroni di due tartarughe;Mariti di Adriana;Pugili;Che corrono su una scalinata
Terminator|Venuti dal futuro;Vestiti di pelle;Con gli occhiali da sole;Quasi indistruttibili;Robot;Che dicono «Hasta la vista, baby»
`, `
Topolino (Mickey Mouse)|Nati nel 1928;Con i guanti bianchi;Detective dilettanti;Con la voce in falsetto;Padroni di Pluto;Fidanzati di Minni
Paperino (Donald Duck)|Nati negli anni Trenta;Marinai nell'abbigliamento;Sfortunati;Zii di tre nipotini;Senza pantaloni;Con un alter ego di nome Paperinik
Zio Paperone (Paperone;Paperon de' Paperoni)|Nati a Glasgow;Cercatori d'oro nel Klondike;Con la palandrana;Tirchi;Zii di Paperino;Che nuotano nel denaro
Pippo (Goofy)|Alti;Che camminano dritti pur essendo cani;Con due dentoni;Con la risata inconfondibile;Amici di Topolino;Superforti dopo una spagnoletta
Bugs Bunny|Di Brooklyn, a sentire l'accento;Travestiti spesso da donna;Cacciati da un tipo balbuziente o quasi;Amanti delle carote;Conigli;Che succede, amico?
Titti|Con la testa grossa;In gabbia;Con una nonna;Gialli;Canarini;Che credono di aver visto un gatto
Willy il Coyote (Wile E. Coyote;Vil Coyote)|Senza parole;Geni incompresi;Clienti della ACME;Vittime della gravità;Del deserto;Che inseguono uno struzzo che non è uno struzzo
Homer Simpson (Homer)|Ex astronauti;Calvi;Golosi di ciambelle;Che lavorano in una centrale nucleare;Gialli;Quelli di «D'oh!»
Bart Simpson (Bart)|Nati a Springfield;Con lo skateboard;Mai cresciuti;In punizione alla lavagna;Gialli;Fratelli di Lisa e Maggie
SpongeBob|Che non hanno la patente;Cuochi;Residenti in un ananas;Amici di una stella marina;Gialli;Con i pantaloni quadrati
Peppa Pig (Peppa)|Inglesi;Amanti delle pozzanghere;Con un fratello di nome George;Di profilo quasi sempre;Rosa;Maiali
Scooby-Doo (Scooby Doo)|Paurosi;Affamati;Alani;In viaggio su un furgone;Amici di Shaggy;Cacciatori di finti fantasmi
Shrek|Che leggono fiabe in bagno;Residenti in una palude;Paragonati a una cipolla;Amici di un asino;Mariti di Fiona;Orchi verdi
Nemo|Orfani di madre;Con una pinna più piccola;Rapiti da un dentista;Cercati dal padre;Pesci;Pagliacci, ma di mare
Buzz Lightyear|Ranger;Con le ali;Che si credono veri;Col sorriso a mento largo;Giocattoli;Verso l'infinito e oltre
Woody|Con il cappello;Con un nome sotto lo stivale;Con una cordicella sulla schiena;Sceriffi;Giocattoli;Gelosi di un ranger spaziale
Simba|Orfani di padre;Con uno zio pessimo;Cresciuti a insetti;Hakuna matata;Re;Leoni
Elsa di Frozen (Elsa)|Orfani;Sorelle maggiori;Regine;Con la treccia bionda;Che costruiscono un castello di ghiaccio;Che ormai lo sanno: all'alba sorgerò
Ariel (la Sirenetta)|Con sei sorelle;Con i capelli rossi;Collezionisti di forchette;Senza voce per tre giorni;Amici di un granchio;Sirene
Aladdin|Orfani;Ladri di pane;Finti principi;Amici di una scimmia;Che viaggiano in tappeto;Con una lampada
Crudelia De Mon (Crudelia)|Ricchi;Fumatori;Con i capelli bicolore;Pessimi guidatori;Amanti delle pellicce;Rapitori di dalmata
Winnie the Pooh (Winnie Pooh)|Con un nome preso da un'orsa vera;Residenti nel Bosco dei Cento Acri;Amici di un maialino;Senza pantaloni;Golosi di miele;Orsi
Batman|Orfani;Miliardari;Senza superpoteri;Con un maggiordomo;Di Gotham City;Uomini pipistrello
Superman|Adottati da contadini;Giornalisti;Nati su un altro pianeta;Deboli davanti alla kryptonite;Supereroi;Col mantello rosso
Spider-Man (Spiderman;Uomo Ragno;L'Uomo Ragno)|Orfani;Fotografi;Del Queens;Con grandi responsabilità;Supereroi;Morsi da un ragno
Iron Man (Tony Stark)|Miliardari;Ingegneri;Rapiti in un deserto;Con una luce nel petto;Supereroi;In armatura rossa e oro
Hulk|Scienziati;Esposti ai raggi gamma;Che rompono i vestiti;Che è meglio non far arrabbiare;Supereroi;Verdi
Wonder Woman|Principesse;Nati su un'isola di sole donne;Con un aereo invisibile;Con un lazo della verità;Supereroi;Amazzoni
Joker|Nati nei fumetti nel 1940;Con i capelli verdi;Che hanno fruttato due Oscar ai loro attori;Che ridono sempre;Criminali;Nemici di Batman
Goku|Alieni;Senza un granello di malizia;Affamatissimi;Con la nuvola volante;Con i capelli che diventano biondi;In cerca di sette sfere
Pikachu|Alti 40 centimetri;Gialli;Che dicono solo il proprio nome;Che non vogliono stare nella sfera;Elettrici;Pokémon
Super Mario (Mario)|Nati in un gioco del 1981;Falegnami, all'inizio;Con un fratello più alto;Idraulici;Che salvano una principessa;Che saltano sui funghi cattivi
Sonic|Allergici all'acqua, o quasi;Con le scarpe rosse;Collezionisti di anelli;Ricci;Velocissimi;Blu
Lupin III (Lupin)|Nipoti di un personaggio francese;Con la giacca rossa, verde o rosa;In fuga in 500;Innamorati di Fujiko;Inseguiti da Zenigata;Ladri
Doraemon|Venuti dal futuro;Con la paura dei topi;Golosi di dorayaki;Senza orecchie;Con una tasca senza fondo;Gatti robot
Lady Oscar|Con cinque sorelle maggiori;Capitani delle guardie;Alla corte di Maria Antonietta;Cresciuti come un maschio;Amati da André;Donne in uniforme
Heidi|Orfani;Svizzeri;Che dormono sul fieno;Amici di Peter;Infelici a Francoforte;Con il nonno e le caprette
Holly Hutton (Holly;Oliver Hutton)|Giapponesi;Salvati da un pallone da piccoli;Compagni di Benji;Su un campo lunghissimo;Con un amico di nome Tom;Calciatori dei cartoni
Sailor Moon|Studenti svogliati;Piagnucoloni;Con due codini lunghissimi;Con una gatta nera;In marinaretta;Che puniscono in nome della Luna
Snoopy|Scrittori mancati;Assi dell'aviazione, nella fantasia;Che dormono sul tetto;Amici di un uccellino giallo;Bracchetti;Di Charlie Brown
Garfield|Nati in un ristorante italiano;Pigri;Che odiano il lunedì;Golosi di lasagne;Arancioni;Gatti
Asterix|Bassi;Coi baffi biondi;Con un amico che porta menhir;Forti grazie a una pozione;Nemici dei romani;Galli
Obelix|Che negano di essere grassi;Con le trecce;Scultori di menhir;Golosi di cinghiali;Caduti nella pozione da piccoli;Amici di Asterix
Braccio di Ferro (Popeye)|Con un occhio chiuso;Con la pipa;Tatuati;Innamorati di Olivia;Marinai;Che mangiano spinaci
Diabolik|Con gli occhi di ghiaccio;Che guidano una Jaguar;Maestri delle maschere;Compagni di Eva Kant;In calzamaglia nera;Ladri nati a Milano dalle sorelle Giussani
Corto Maltese|Nati a Malta;Che si sono incisi da soli la linea della fortuna;Con l'orecchino;Amici di Rasputin;Marinai;Disegnati da Hugo Pratt
Dylan Dog|Vegetariani;Con la paura di volare;Che non finiscono mai un galeone;Che suonano il clarinetto;Con un assistente uguale a Groucho Marx;Indagatori dell'incubo
Tex Willer (Tex)|Ranger;Vedovi;Con la camicia gialla;Capi dei Navajo;Golosi di bistecche e patatine;Cowboy della Bonelli
Il Gatto Silvestro (Silvestro)|Con una esse sputacchiante;Con un figlio che si vergogna;Bianchi e neri;Presi a ombrellate;Affamati di canarini;Gatti
La Pantera Rosa (Pantera Rosa)|Muti;Nati nei titoli di un film;Con una musica famosa;Magri ed eleganti;Felini;Rosa
Jerry (il topo Jerry)|Muti quasi sempre;Golosi di formaggio;Residenti in un buco nel muro;Vincitori di molti Oscar;Piccoli e marroni;Inseguiti da Tom
Gargamella|Col naso grosso;Con la tonaca nera;Pessimi alchimisti;Padroni di Birba;Cattivi;A caccia di omini blu
Puffetta|Creati da un nemico;Con l'argilla;Prima mori, poi biondi;Per anni unica del villaggio;Con le scarpe col tacco;Blu
Jessica Rabbit|Cantanti;Non cattivi, disegnati così;Con i guanti viola;Con i capelli rossi;In abito lungo e scintillante;Sposati con un coniglio
`].flatMap((t, g) => t.trim().split('\n').map(r => { const [n, c] = r.split('|'), m = n.match(/^(.*?)(?: \((.*)\))?$/); return { k: m[1], a: (m[2] || '').split(';').filter(Boolean), c: c.split(';'), g }; }));
