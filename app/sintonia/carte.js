// Ogni riga: estremo di sinistra ; estremo di destra
const CARTE = {
'Per tutti': `
Si impara in un giorno;Non si impara mai
Dritto;Storto
Passato;Futuro
Vicino;Lontanissimo
Piace ai gatti;Piace ai cani
Oggetto da buttare;Oggetto da museo
Rumore da casa;Rumore da città
Hobby tranquillo;Hobby da matti
Poco pratico;Comodissimo
Da campagna;Da città
Si rompe subito;Dura cent'anni
Serve una mano;Servono in dieci
Freddo;Caldo
Inutile;Indispensabile
Silenzioso;Rumoroso
Brutto;Bello
Lento;Veloce
Economico;Carissimo
Vecchio;Nuovo
Facile;Difficile
Triste;Allegro
Sicuro;Pericoloso
Leggero;Pesante
Morbido;Duro
Sopravvalutato;Sottovalutato
Fuori moda;Di tendenza
Noioso;Emozionante
Per pochi;Per tutti
Dura un attimo;Dura per sempre
Profuma;Puzza
Da bambini;Da anziani
Da mattina;Da notte
Da inverno;Da estate
Rilassante;Stressante
Si trova ovunque;Rarissimo
Naturale;Artificiale
Piccolo;Enorme
Comune;Strano
Fragile;Indistruttibile
Elegante;Pacchiano
Buona idea;Pessima idea
Da soli;In compagnia
Lavoro facile;Lavoro durissimo
Film brutto;Capolavoro
Canzone da doccia;Canzone da stadio
Città da visitare;Città da vivere
Animale dolce;Animale cattivo
Sport da divano;Sport estremo
Regalo pessimo;Regalo perfetto
Bugia innocente;Bugia gravissima
Talento inutile;Talento utilissimo
Da dimenticare;Indimenticabile
Personaggio buono;Personaggio cattivo
Poco famoso;Famosissimo
Paura da niente;Terrore puro
Senza regole;Pieno di regole
Fa bene;Fa male
Tondo;Spigoloso
Si dimentica in un'ora;Si ricorda per sempre
Da principianti;Da professionisti
Fa ridere;Fa piangere
Si fa da seduti;Si fa di corsa
Poco sporco;Sporchissimo
Asciutto;Bagnato
Corto;Lunghissimo
Semplice da spiegare;Impossibile da spiegare
Costa un euro;Costa una casa
Si compra;Si fa in casa
Da portare a mano;Serve il camion
Da scuola;Da ricreazione
Materia facile;Materia difficile
Lavoro da scrivania;Lavoro all'aperto
Lavoro noioso;Lavoro da sogno
Invenzione inutile;Invenzione geniale
Vecchio come il mondo;Nato ieri
Da museo;Da futuro
Piace ai bambini;Piace ai nonni
Musica da ascensore;Musica da concerto
Canzone triste;Canzone allegra
Film da piangere;Film da ridere
Film per bambini;Film per adulti
Libro da spiaggia;Libro da biblioteca
Serie da una sera;Serie infinita
Gioco tranquillo;Gioco che fa litigare
Sport elegante;Sport da fango
Sport individuale;Sport di squadra
Animale pigro;Animale instancabile
Animale stupido;Animale geniale
Animale minuscolo;Animale gigantesco
Animale da salotto;Animale da giungla
Animale silenzioso;Animale chiassoso
Viaggio breve;Viaggio infinito
Posto per riposare;Posto per scatenarsi
Posto freddo;Posto torrido
Posto deserto;Posto affollato
Posto da turisti;Posto segreto
Città caotica;Città tranquilla
Mezzo ecologico;Mezzo che inquina
Mezzo scomodo;Mezzo comodissimo
Colore triste;Colore allegro
Colore da parete;Colore da evidenziatore
Vestito da casa;Vestito da gala
Vestito scomodo;Vestito comodissimo
Moda passata;Moda eterna
Nome comune;Nome rarissimo
Nome da nonno;Nome da neonato
Parola brutta;Parola bellissima
Rumore dolce;Rumore da trapano
Odore da pulito;Odore da sport
Regola inutile;Regola fondamentale
Problema piccolo;Problema enorme
Rischio zero;Rischio altissimo
Dolore piccolo;Dolore terribile
Fortuna;Bravura
Istinto;Ragionamento
Tradizione;Novità
Privato;Pubblico
Legale;Illegale
Lento da imparare;Si impara subito
Da ricchi;Da squattrinati
Dura un minuto;Dura una settimana
Si usa d'estate;Si usa d'inverno
Si fa di giorno;Si fa di notte
Fa perdere tempo;Fa risparmiare tempo
Festa noiosa;Festa scatenata
Regalo per la mamma;Regalo per il capo
Eroe dimenticato;Eroe famosissimo
Cattivo simpatico;Cattivo odioso
Superpotere piccolo;Superpotere enorme
Si vede da vicino;Si vede dalla Luna
Morbido al tatto;Ruvido al tatto
Da rifare subito;Mai più
Da mettere in cornice;Da mettere in cantina
Pianta robusta;Pianta delicata
Giornata normale;Giornata storica`,
'A tavola': `
Da asporto;Da ristorante stellato
Si mangia in piedi;Si mangia seduti
Profumo delicato;Si sente dal pianerottolo
Meglio crudo;Meglio cotto
Da merenda;Da pranzo di Natale
Contorno;Piatto unico
Si avanza sempre;Non basta mai
Formaggio delicato;Formaggio che cammina
Da dieta;Da giorno libero
Cibo da film;Cibo da viaggio
Dolce;Salato
Leggero;Pesantissimo
Da tutti i giorni;Da festa
Si mangia con le mani;Servono le posate
Piatto povero;Piatto da ricchi
Insipido;Saporitissimo
Per niente piccante;Va a fuoco
Colazione;Cena
Lo sa fare chiunque;Solo uno chef
Meglio freddo;Meglio bollente
Spuntino;Pranzo completo
Croccante;Molle
Ingrediente inutile;Ingrediente fondamentale
Sta male sulla pizza;Sta benissimo sulla pizza
Cucina della nonna;Cucina moderna
Fa ingrassare;Fa dimagrire
Bevanda da bar;Bevanda da casa
Non sporca;Macchia tutto
Lo odiano tutti;Piace a tutti
Pronto in un minuto;Cuoce tutto il giorno
Al primo appuntamento no;Al primo appuntamento sì
Gelato strano;Gelato classico
Si butta;Si litiga per l'ultimo pezzo
Cibo da ospedale;Cibo da matrimonio
Cibo da spiaggia;Cibo da montagna
Cibo da bambini;Cibo da intenditori
Cibo elegante;Cibo che cola sul mento
Cibo silenzioso;Cibo rumoroso
Cibo che consola;Cibo che punisce
Si mangia a gennaio;Si mangia ad agosto
Dieci calorie;Diecimila calorie
Si mangia in un boccone;Serve un'ora
Meglio in casa;Meglio al ristorante
Meglio appena fatto;Meglio il giorno dopo
Verdura amata;Verdura odiata
Frutto comodo;Frutto scomodo da sbucciare
Frutto secco;Frutto succoso
Pizza classica;Pizza da arrestare chi la ordina
Condimento leggero;Condimento coraggioso
Salsa inutile;Salsa che salva tutto
Formaggio da toast;Formaggio da intenditori
Dolce leggero;Dolce che stende
Dolce della nonna;Dolce da pasticceria
Biscotto da inzuppare;Biscotto da mangiare asciutto
Bevanda dissetante;Bevanda che fa venire sete
Bevanda da mattina;Bevanda da mezzanotte
Analcolico;Alcolicissimo
Da cena tra amici;Da cena col capo
Da pranzo al sacco;Da tovaglia bianca
Piatto italiano;Piatto straniero
Piatto del Nord;Piatto del Sud
Piatto dimenticato;Piatto di moda
Piatto triste;Piatto da festa
Lascia fame;Riempie per due giorni
Ricetta di tre ingredienti;Ricetta di trenta ingredienti
Si può sbagliare facilmente;Riesce sempre
Profuma la casa;Puzza la casa
Si fotografa;Meglio non fotografare
Si mangia piano;Si divora
Da dividere;Da non dividere mai
Lo mangerei ogni giorno;Una volta basta
Si trova in ogni bar;Introvabile
Colore chiaro;Colore scuro
Si conserva per mesi;Va mangiato subito
Costa poco al mercato;Costa come un gioiello
Attrezzo da cucina inutile;Attrezzo da cucina indispensabile
Merenda di una volta;Merenda di oggi
Gusto da adulti;Gusto da bambini
Si mangia guardando la tv;Si mangia in silenzio
Buono anche bruciacchiato;Rovinato per un minuto
Da portare in ufficio;Vietato in ufficio`,
'Tra di noi': `
Lo dimentico subito;Me lo ricordo per anni
Da dire subito;Da dire tra dieci anni
Litigio da niente;Litigio da valigia
Regalo riciclato;Regalo pensato
Da lunedì;Da sabato sera
Lo so fare benissimo;Faccio solo danni
Poco geloso;Gelosissimo
Mi stanca;Mi ricarica
Lo farei con la suocera;Mai con la suocera
Bugia che si vede;Bugia perfetta
Mai nella vita;Lo faccio domani
Lo dico a tutti;Me lo tengo per me
Ci passo sopra;Non lo perdono
Primo appuntamento orribile;Primo appuntamento perfetto
Mi fa ridere;Mi fa piangere
Per niente romantico;Romanticissimo
Mi imbarazza;Ne vado fiero
Da amici;Da fidanzati
Lo farei gratis;Solo se pagato bene
Non mi serve;Non posso vivere senza
Messaggio normale;Messaggio da panico
Difetto carino;Difetto insopportabile
Da fare di nascosto;Da fare in piazza
Complimento brutto;Complimento bellissimo
Vacanza da incubo;Vacanza da sogno
Scusa poco credibile;Scusa perfetta
Mi fa dormire;Mi tiene sveglio
Da coinquilino buono;Da coinquilino terribile
Mi lascia calmo;Mi fa infuriare
Tradizione da eliminare;Tradizione da salvare
Spesa inutile;Soldi ben spesi
Piccola gioia;Felicità enorme
Da raccontare ai genitori;Da non raccontare mai
Abitudine sana;Pessima abitudine
Poco affascinante;Irresistibile
Lo racconto alla prima cena;Lo racconto dopo dieci anni
Mi annoia;Mi appassiona
Mi fa paura;Mi fa coraggio
Lo faccio volentieri;Lo faccio sbuffando
Lo farei in pubblico;Solo a porte chiuse
Lo farei a vent'anni;Lo farei a ottanta
Dovrei farlo di più;Dovrei farlo di meno
Lo rimando sempre;Lo faccio subito
Costa fatica;Viene naturale
Abitudine da mattinieri;Abitudine da nottambuli
Da persona ordinata;Da persona disordinata
Da ottimisti;Da pessimisti
Da timidi;Da sfacciati
Da figlio unico;Da famiglia numerosa
Da vacanza con gli amici;Da vacanza con i genitori
Pregio nascosto;Pregio evidente
Difetto che si cura;Difetto a vita
Gesto freddo;Gesto affettuoso
Parola gentile;Parola che ferisce
Scherzo riuscito;Scherzo di cattivo gusto
Regalo economico;Regalo esagerato
Sorpresa gradita;Sorpresa da evitare
Domanda innocente;Domanda da panico
Consiglio inutile;Consiglio che cambia la vita
Segreto piccolo;Segreto pesante
Promessa facile;Promessa impossibile
Sogno realizzabile;Sogno da matti
Paura da bambini;Paura da adulti
Ricordo sbiadito;Ricordo nitidissimo
Figuraccia da ridere;Figuraccia da emigrare
Lo perdono in un minuto;Ci metto un anno
Lo noto subito;Non lo noto mai
Mi piace da solo;Mi piace in compagnia
Me ne pento;Lo rifarei domani
Serata tranquilla;Serata da raccontare
Weekend sprecato;Weekend perfetto
Lamentela giusta;Lamentela da rompiscatole
Da amico di vecchia data;Da conoscente
Mi costa caro;Non mi costa niente
Lo faccio per gli altri;Lo faccio per me
Mi vesto così a casa;Mi vesto così a un matrimonio
Da dire al telefono;Da dire di persona
Lo presto a chiunque;Non lo presto a nessuno
Lo faccio in silenzio;Lo faccio sapere a tutti
Da persona matura;Da eterno bambino
Mi mette fretta;Mi rilassa
Roba da primo giorno;Roba da ultimo giorno
Cosa da insegnare ai figli;Cosa da nascondere ai figli`,
'Assurde': `
Pessimo travestimento;Travestimento perfetto
Brutto posto per dormire;Ottimo posto per dormire
Un pirata lo butterebbe;Un pirata lo seppellirebbe
Inutile su un'isola deserta;Prezioso su un'isola deserta
Pessimo mezzo di trasporto;Ottimo mezzo di trasporto
Pessima squadra di calcio;Squadra da scudetto
Non entra in ascensore;Entra comodo in ascensore
Brutto primo ministro;Ottimo primo ministro
Un fantasma riderebbe;Un fantasma scapperebbe
Pessimo nome per una barca;Nome perfetto per una barca
Inutile contro uno squalo;Utile contro uno squalo
Brutto nome per un cane;Nome perfetto per un cane
Pessimo superpotere;Superpotere fantastico
Non sta in tasca;Sta comodo in tasca
Ci dormirei sopra;Mai, neanche un minuto
Un gatto lo ignora;Un gatto lo butta giù
Arma scarsa;Arma micidiale
Peggior posto per starnutire;Miglior posto per starnutire
Cappello scomodo;Ottimo cappello
Vita da sasso;Vita da re
Non galleggia;Galleggia benissimo
Da portare sulla Luna;Da lasciare sulla Terra
Brutto da calpestare;Piacevole da calpestare
Rumore piacevole;Rumore insopportabile
Batterebbe un orso;Perderebbe con una papera
Pessimo tatuaggio;Tatuaggio stupendo
Un alieno capirebbe;Un alieno scapperebbe
Brutta cosa da trovare nel letto;Bella cosa da trovare nel letto
Non lo leccherei;Lo leccherei
Reato minimo;Ergastolo
Pessimo compagno di viaggio;Compagno di viaggio ideale
Scarso in cucina;Fenomeno in cucina
Va bene a un funerale;Va bene a un matrimonio
Mio nonno lo sa usare;Mio nonno lo lancerebbe
Un cane lo mangerebbe;Un cane lo seppellirebbe
Pessimo cuscino;Cuscino perfetto
Pessimo cappello da matrimonio;Cappello da regina
Brutto regalo per un re;Regalo degno di un re
Pessima merenda per un drago;Banchetto per un drago
Inutile nello spazio;Indispensabile nello spazio
Inutile durante un terremoto;Utilissimo durante un terremoto
Inutile contro un vampiro;Letale per un vampiro
Inutile contro gli zombie;Perfetto contro gli zombie
Passa sotto la porta;Non passa dal portone
Rimbalza;Si spiaccica
Se cade fa ridere;Se cade fa disastri
Pessimo amico immaginario;Amico immaginario ideale
Pessimo nome per un ristorante;Nome perfetto per un ristorante
Pessimo nome per un figlio;Nome splendido per un figlio
Pessimo nome per un gatto;Nome perfetto per un gatto
Pessimo nome per un gruppo rock;Nome perfetto per un gruppo rock
Un cavaliere lo eviterebbe;Un cavaliere lo sfiderebbe
Un neonato lo capisce;Nemmeno Einstein lo capisce
Babbo Natale lo porterebbe;Babbo Natale si offenderebbe
Un uomo delle caverne lo userebbe;Un uomo delle caverne scapperebbe
Un piccione lo rispetta;Un piccione ci si siede sopra
Pessima arma per un duello;Arma perfetta per un duello
Pessima barca;Ottima barca
Pessimo paracadute;Paracadute accettabile
Brutto da indossare;Bello da indossare
Difficile da rubare;Facilissimo da rubare
Facile da nascondere;Impossibile da nascondere
Sospetto in valigia;Normalissimo in valigia
Scusa pessima col vigile;Scusa ottima col vigile
Pessimo sindaco;Sindaco perfetto
Pessimo portiere di calcio;Portiere imbattibile
Pessimo maggiordomo;Maggiordomo ideale
Pessimo insegnante;Insegnante meraviglioso
Pessimo coinquilino;Coinquilino perfetto
Pessimo eroe;Eroe nato
Pessimo spaventapasseri;Spaventapasseri terrificante
Brutto da trovare nella minestra;Buono nella minestra
Brutto da ricevere in testa;Gradevole in testa
Pessimo souvenir;Souvenir perfetto
Pessimo strumento musicale;Strumento da orchestra
Se fosse vivo sarebbe timido;Se fosse vivo sarebbe prepotente
Se parlasse direbbe sciocchezze;Se parlasse direbbe cose sagge
Vincerebbe una gara di lentezza;Vincerebbe una gara di velocità
Rovinerebbe una festa;Salverebbe una festa
Un robot lo farebbe meglio;Un robot si romperebbe
Mia zia ne ha uno;Mia zia chiamerebbe i pompieri`
};
