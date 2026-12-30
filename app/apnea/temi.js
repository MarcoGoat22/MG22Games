// [tema, che cosa c'è in superficie (0 metri), che cosa c'è sul fondo (100 metri)]
const TEMI = [
['Cose da mangiare', 'mai nella vita', 'anche tutti i giorni'], ['Modi di passare la domenica', 'che noia', 'domenica perfetta'], ['Animali', 'innocui', 'pericolosissimi'], ['Oggetti di casa', 'inutili', 'senza non si vive'], ['Rumori', 'rilassanti', 'insopportabili'],
['Regali', 'delusione', 'mi commuovo'], ['Lavori', 'facili facili', 'difficilissimi'], ['Cose che fanno paura', 'per niente', 'da urlo'], ['Vacanze', 'neanche gratis', 'parto subito'], ['Cose che si comprano', 'costano poco', 'costano tantissimo'],
['Odori', 'da scappare', 'da annusare per ore'], ['Film e serie', 'mi addormento', 'li rivedo sempre'], ['Bugie', 'innocenti', 'imperdonabili'], ['Cose che si trovano in borsa', 'le hanno tutti', 'non le ha nessuno'], ['Superpoteri', 'inutili', 'li voglio subito'],
['Mestieri di casa', 'li faccio volentieri', 'li evito sempre'], ['Cose fredde e cose calde', 'gelide', 'bollenti'], ['Personaggi famosi', 'sconosciuti', 'li conosce il mondo'], ['Cose che fanno ridere', 'per niente', 'fino alle lacrime'], ['Cose da portare su un\'isola deserta', 'peso inutile', 'la prima cosa in valigia'],
['Cose che durano', 'un attimo', 'per sempre'], ['Canzoni', 'cambio subito', 'a tutto volume'], ['Posti dove addormentarsi', 'impossibile', 'dopo un minuto'], ['Sport', 'riposanti', 'da morire di fatica'], ['Cose romantiche', 'per niente', 'da film'],
['Gusti di gelato e di pizza', 'proibiti per legge', 'capolavori'], ['Cose che si fanno di nascosto', 'da angeli', 'da galera'], ['Bibite e bevande', 'le lascio lì', 'ne berrei un litro'], ['Mezzi di trasporto', 'lentissimi', 'velocissimi'], ['Cose dell\'infanzia', 'le ho dimenticate', 'mi mancano tanto'],
['Scuse per arrivare in ritardo', 'non ci crede nessuno', 'perfette'], ['Vestiti', 'mai addosso', 'non li toglierei più'], ['Cose grandi e piccole', 'minuscole', 'gigantesche'], ['Invenzioni', 'se ne poteva fare a meno', 'hanno cambiato il mondo'], ['Primi appuntamenti', 'disastro', 'ci sposiamo'],
['Cose fastidiose', 'neanche le noto', 'mi fanno impazzire'], ['Cose che fanno i gatti', 'normali', 'da matti'], ['Cose d\'estate', 'fanno sudare', 'pura felicità'], ['Cose da dire al telefono', 'banali', 'notizia bomba'], ['Complimenti', 'freddini', 'ginocchia molli'],
['Cose che si rompono', 'indistruttibili', 'basta guardarle'], ['Colazioni', 'tristi', 'da re'], ['Cose da imparare', 'in cinque minuti', 'ci vuole una vita'], ['Cose da fare insieme', 'meglio di no', 'anche adesso']
];
/* aggiunte del 31/12 */
TEMI.push(...`Cose che si dicono a letto;fanno dormire;tengono svegli
Panini;tristissimi;leggendari
Cose che fanno i vicini;non si sentono;da chiamare l'amministratore
Modi di svegliare qualcuno;dolcissimi;crudeli
Cose da toccare;schifose;morbidissime
Pizze;da rimandare indietro;da sposare
Scuse per non uscire;patetiche;inattaccabili
Cose che si fanno in macchina;permesse;pericolose
Acquisti;necessari;completamente folli
Regali per la suocera;la offendono;la conquistano
Serate;da pigiama;da raccontare per anni
Città;ci passo e basta;ci vivrei
Rumori di notte;non mi sveglio;chiamo aiuto
Cose da mettere in valigia;le lascio;le porto due volte
Feste;vado via subito;chiudo io la porta
Cose da dire al capo;ti dà un premio;cambi lavoro
Difetti in una persona;adorabili;insopportabili
Qualità in una persona;superflue;indispensabili
Cose che fanno arrossire;resto di ghiaccio;divento un pomodoro
Dolci;ne assaggio un pezzetto;finisco la teglia
Verdure;le nascondo sotto il pane;il bis, grazie
Cose da fare quando piove;tristi;meglio del sole
Balli;so farli;finisco al pronto soccorso
Capelli e pettinature;normali;da fermare il traffico
Cose che si dicono litigando;si dimenticano;si ricordano per sempre
Modi di chiedere scusa;non bastano;perdonerei tutto
Cose vecchie;da buttare;valgono una fortuna
Oggetti da collezionare;nessuno li vuole;pagherei oro
Cose che costano un euro;non le raccolgo;affare del secolo
Case;una notte e via;per tutta la vita
Animali da tenere in casa;tranquilli;distruggono tutto
Cose da insegnare a un bambino;inutili;fondamentali
Giochi;soporiferi;creano litigi
Sfide;da ridere;da eroi
Cose da fare a occhi chiusi;facili;impossibili
Cibi da portare in spiaggia;pessima idea;perfetti
Bagni pubblici;splendenti;non entro
Code;due minuti;ci si invecchia
Paure dei bambini;passano subito;fanno paura anche a me
Cose che si trovano per terra;si lasciano lì;giornata fortunata
Notizie;nessuno se ne accorge;prima pagina
Cose che si fanno per amore;piccole;pazzie
Sorprese;non sorprendono nessuno;svenimento
Baci;di cortesia;da ricordare
Nomi da dare a un figlio;impossibili;perfetti
Nomi da dare a un cane;ridicoli;azzeccati
Costumi di Carnevale;banali;primo premio
Cose da scrivere su una maglietta;non la metto;la metto ogni giorno
Soprannomi;teneri;da denuncia
Suoni della natura;appena percettibili;assordanti
Cose che si imparano da vecchi;ovvie;preziose
Trucchi della nonna;non funzionano;miracolosi
Cose da comprare con un milione;sprecato;speso benissimo
Hobby;rilassanti;pericolosi
Gite;in giardino;in capo al mondo
Souvenir;finiscono nel cassetto;in bella vista
Cose che pesano;una piuma;ci vuole una gru
Cose veloci;una lumaca;un lampo
Cose lunghe;un'unghia;non finiscono mai
Cose alte;come uno sgabello;toccano il cielo
Cose vecchie nel mondo;di ieri;dell'età dei dinosauri
Cose che si vedono dalla finestra;grigie;resto a guardarle
Cose che si trovano nel mare;normalissime;da scappare a riva
Cose che ha fatto l'uomo;dimenticabili;meravigliose
Musica per una cena;rovina tutto;fa innamorare
Frasi da dire a un primo appuntamento;scappa;resta
Frasi da film;le direbbe chiunque;da Oscar
Vestiti per un matrimonio;ti fanno restare fuori;rubi la scena
Cose da mangiare a colazione;neanche per sogno;mi alzo apposta
Cose da mangiare a mezzanotte;me ne pento;non mi pento
Cose piccanti;le mangia un neonato;fumo dalle orecchie
Cose dolci;appena appena;mal di denti
Sapori strani;ci sto;chiamate un medico
Zuppe e minestre;acqua calda;scaldano l'anima
Formaggi;delicati;si muovono da soli
Colori per una parete;mal di testa;bellissimi
Cose da fare in pensione;noiose;non vedo l'ora
Cose da fare in ascensore;normali;imbarazzanti
Cose da dire a un poliziotto;tutto a posto;prigione
Cose da nascondere;non importa a nessuno;segreto di Stato
Segreti;li sa anche il gatto;nella tomba
Cose che fanno i cani;tenere;disastrose
Cose che spaventano i gatti;non si girano;salgono sulle tende
Cose che si rompono in casa;pazienza;lutto in famiglia
Elettrodomestici;li uso mai;li salvo dall'incendio
App del telefono;le cancello;ci vivo dentro
Messaggi;li leggo domani;rispondo in un secondo
Foto;da cancellare;da incorniciare
Libri;fermano il tavolo;non dormo per finirli
Materie di scuola;che sonno;le rifarei
Professori;tenerissimi;temutissimi
Punizioni;una carezza;crudeltà
Penitenze;facili;mai nella vita
Premi;una stretta di mano;da urlo
Record;li batto anch'io;irripetibili
Scoperte;non servono;hanno salvato vite
Mostri;simpatici;non dormo più
Fantasmi;fanno compagnia;cambio casa
Streghe, maghi e magie;trucchetti;potentissimi
Cattivi dei film;in fondo buoni;il male assoluto
Eroi;per sbaglio;per davvero
Viaggi nel tempo;epoca noiosissima;parto adesso
Mezzi per andare al lavoro;scomodi;da re
Posti dove baciarsi;pessimi;da cartolina
Posti dove lavorare;scappo a pranzo;ci andrei gratis
Posti dove nascondersi;ti trovano subito;non ti trova nessuno
Posti silenziosi;c'è un concerto;si sente il cuore
Posti caldi;da cappotto;si scioglie tutto
Posti dove dormire;meglio stare svegli;non mi alzo più
Tempo atmosferico;resto a letto;corro fuori
Stagioni e momenti dell'anno;da saltare;da fermare
Giorni e feste;un giorno qualunque;li aspetto tutto l'anno
Ore del giorno;le odio;le amo
Cose del lunedì;sopportabili;terribili
Cose d'inverno;tristi;magiche
Cose di Natale;ne farei a meno;guai a chi le tocca
Cose da nonni;fuori moda;le voglio anch'io
Cose da ricchi;non mi servono;ne prendo tre
Cose da ragazzini;sono già grande;le faccio ancora
Cose da turisti;da evitare;ci casco sempre
Cose da fare allo specchio;normali;spero non mi veda nessuno
Cose da fare davanti a tutti;nessun problema;morirei
Cose da dire in un discorso;applauso di cortesia;tutti in piedi
Barzellette e battute;silenzio in sala;non respiro
Momenti imbarazzanti;ci rido su;cambio Paese
Figuracce;le ho già scordate;me le ricordo di notte
Incontri;non cambiano niente;cambiano la vita
Fortune;un soldino;la lotteria
Sfortune;una macchia;un'invasione di cavallette
Problemi;si risolvono da soli;ci vuole un esercito
Dolori;un pizzico;vedo le stelle
Attrezzi;mai usati;servono sempre
Scarpe;tortura;ci dormirei
Cappelli;non mi stanno;nato per portarli
Profumi;mi giro dall'altra parte;ti seguo per strada
Tisane e bevande calde;acqua sporca;un abbraccio in tazza
Cocktail;succhi di frutta;domani non ricordo
Cose da sapere su una persona;non mi interessano;le voglio sapere subito
Cose da chiedere al genio della lampada;desiderio sprecato;il primo desiderio
Cose da fare in due;meglio da soli;solo in due
Cose da non fare in due;in fondo si può;mai e poi mai
Coccole;un po' appiccicose;non smettere
Proposte per stasera;ho mal di testa;sono già alla porta`.split('\n').map(r => r.split(';')));
