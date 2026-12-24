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
Tondo;Spigoloso`,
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
Si butta;Si litiga per l'ultimo pezzo`,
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
Poco affascinante;Irresistibile`,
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
Mio nonno lo sa usare;Mio nonno lo lancerebbe`
};
