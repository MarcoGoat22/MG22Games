// Mister Pescara: tutti i dati fissi (squadre, nomi, regole, prezzi). Nessuna logica qui.
// Squadra: [id, nome, sigla, colore 1, colore 2, disegno maglia, forza, stadio]
// disegni: u unita, s righe verticali, h fasce orizzontali, m meta', b banda diagonale, p palo centrale
const CLUB_A = [
  ['inter','Inter','INT','#1553a8','#15171c','s',86,'San Siro'],
  ['napoli','Napoli','NAP','#2a9fd8','#ffffff','u',85,'Stadio Maradona'],
  ['juventus','Juventus','JUV','#ffffff','#15171c','s',84,'Allianz Stadium'],
  ['milan','Milan','MIL','#c8202c','#15171c','s',83,'San Siro'],
  ['roma','Roma','ROM','#8e1f2f','#f0b323','u',82,'Olimpico'],
  ['atalanta','Atalanta','ATA','#1d5aa6','#15171c','s',81,'Bergamo'],
  ['como','Como','COM','#24509a','#ffffff','u',80,'Sinigaglia'],
  ['bologna','Bologna','BOL','#a3202e','#1b2f55','s',79,'Dall\'Ara'],
  ['lazio','Lazio','LAZ','#8cc6ea','#ffffff','u',79,'Olimpico'],
  ['fiorentina','Fiorentina','FIO','#5b2e8c','#ffffff','u',78,'Franchi'],
  ['torino','Torino','TOR','#7c1f2d','#ffffff','u',75,'Grande Torino'],
  ['udinese','Udinese','UDI','#ffffff','#15171c','s',75,'Friuli'],
  ['genoa','Genoa','GEN','#a51e2c','#1a2b4c','m',74,'Marassi'],
  ['sassuolo','Sassuolo','SAS','#1d8a4e','#15171c','s',74,'Mapei Stadium'],
  ['parma','Parma','PAR','#f4f4f0','#1b3f80','p',73,'Tardini'],
  ['cagliari','Cagliari','CAG','#a11f30','#1d3260','m',73,'Unipol Domus'],
  ['lecce','Lecce','LEC','#f0c419','#c4252f','s',72,'Via del Mare'],
  ['venezia','Venezia','VEN','#17181c','#e07b2c','u',71,'Penzo'],
  ['monza','Monza','MON','#cf2230','#ffffff','p',71,'Brianteo'],
  ['frosinone','Frosinone','FRO','#f2d027','#1f4f9c','u',70,'Stirpe']
];
const CLUB_B = [
  ['palermo','Palermo','PAL','#f0a5bf','#17181c','u',70,'Barbera'],
  ['verona','Verona','VER','#1f3f8a','#f1cf2b','u',70,'Bentegodi'],
  ['cremonese','Cremonese','CRE','#c02434','#9a9da3','s',69,'Zini'],
  ['pisa','Pisa','PIS','#1b2c52','#15171c','s',69,'Arena Garibaldi'],
  ['sampdoria','Sampdoria','SAM','#2360ae','#ffffff','h',68,'Marassi'],
  ['empoli','Empoli','EMP','#2067b8','#ffffff','u',67,'Castellani'],
  ['cesena','Cesena','CES','#ffffff','#17181c','u',66,'Manuzzi'],
  ['modena','Modena','MOD','#f1cd22','#1f3a73','u',66,'Braglia'],
  ['catanzaro','Catanzaro','CTZ','#d5a21f','#b7212d','s',66,'Ceravolo'],
  ['avellino','Avellino','AVE','#1f7a45','#ffffff','u',65,'Partenio'],
  ['juvestabia','Juve Stabia','JST','#f2cf25','#1e3c7b','s',65,'Menti'],
  ['vicenza','Vicenza','VIC','#c2212e','#ffffff','s',65,'Menti'],
  ['sudtirol','Südtirol','STI','#ffffff','#c2212e','u',64,'Druso'],
  ['padova','Padova','PAD','#ffffff','#c2212e','u',64,'Euganeo'],
  ['mantova','Mantova','MAN','#ffffff','#c2212e','b',64,'Martelli'],
  ['benevento','Benevento','BEN','#f0c01f','#c2212e','s',64,'Vigorito'],
  ['carrarese','Carrarese','CAR','#2d78c4','#f1cf2b','u',63,'Dei Marmi'],
  ['ascoli','Ascoli','ASC','#ffffff','#17181c','s',63,'Del Duca'],
  ['arezzo','Arezzo','ARE','#8c1f34','#ffffff','u',62,'Città di Arezzo'],
  ['entella','Entella','ENT','#8fc4e6','#ffffff','s',62,'Comunale']
];
const CLUB_CA = [
  ['cittadella','Cittadella','CIT','#8a1f35','#ffffff','u',61,'Tombolato'],
  ['brescia','Union Brescia','BRE','#2559a8','#ffffff','p',61,'Rigamonti'],
  ['novara','Novara','NOV','#2a63b2','#ffffff','u',57,'Piola'],
  ['lecco','Lecco','LCC','#3b7fc4','#1c2b4a','s',58,'Rigamonti-Ceppi'],
  ['trento','Trento','TRE','#f0c81f','#24509a','u',57,'Briamasco'],
  ['treviso','Treviso','TRV','#ffffff','#3b6fb4','u',55,'Tenni'],
  ['carpi','Carpi','CRP','#ffffff','#c2212e','u',56,'Cabassi'],
  ['renate','Renate','REN','#1b2f55','#4b87c4','s',56,'Città di Meda'],
  ['alcione','Alcione Milano','ALC','#e8762c','#1e4d92','u',56,'Ernesto Breda'],
  ['juveng','Juventus Next Gen','JNG','#ffffff','#15171c','s',58,'Moccagatta'],
  ['albinoleffe','AlbinoLeffe','ALB','#2f6fb8','#ffffff','u',55,'Zanica'],
  ['arzignano','Arzignano','ARZ','#f0cb20','#3077bd','u',54,'Dal Molin'],
  ['bellunesi','Dolomiti Bellunesi','DOL','#2f69ae','#f0cb20','h',53,'Zugni Tauro'],
  ['desenzano','Desenzano','DES','#3a86c8','#ffffff','u',52,'Tre Stelle'],
  ['folgore','Folgore Caratese','FOL','#2a5fa8','#ffffff','s',52,'XXV Aprile'],
  ['giana','Giana Erminio','GIA','#ffffff','#3b86c6','b',54,'Città di Gorgonzola'],
  ['lumezzane','Lumezzane','LUM','#c3232e','#1d3f80','s',54,'Saleri'],
  ['ospitaletto','Ospitaletto','OSP','#e27a26','#2b2e35','u',53,'Corioni'],
  ['pergolettese','Pergolettese','PER','#f2cd23','#3072b8','u',53,'Voltini'],
  ['provercelli','Pro Vercelli','PVE','#ffffff','#17181c','u',54,'Piola']
];
const CLUB_CB = [
  ['pescara','Pescara','PES','#0f8fd6','#ffffff','s',58,'Stadio Adriatico'],
  ['spezia','Spezia','SPE','#ffffff','#17181c','u',62,'Picco'],
  ['ravenna','Ravenna','RAV','#f1c81f','#c2212e','u',61,'Benelli'],
  ['reggiana','Reggiana','REG','#8f2436','#ffffff','u',60,'Mapei Stadium'],
  ['perugia','Perugia','PRG','#c2212e','#ffffff','u',59,'Curi'],
  ['samb','Sambenedettese','SBT','#c2212e','#254f98','s',58,'Riviera delle Palme'],
  ['livorno','Livorno','LIV','#8d1c30','#ffffff','u',58,'Picchi'],
  ['atalantau','Atalanta U23','ATU','#1d5aa6','#15171c','s',57,'Caravaggio'],
  ['campobasso','Campobasso','CAM','#b2202f','#1c3566','m',57,'Avicor'],
  ['torres','Torres','TRS','#b8202e','#1c2d55','s',56,'Vanni Sanna'],
  ['gubbio','Gubbio','GUB','#c2212e','#3077c2','s',56,'Barbetti'],
  ['pineto','Pineto','PIN','#2a8fc9','#ffffff','b',56,'Pavone-Mariani'],
  ['vispesaro','Vis Pesaro','VPE','#ffffff','#b8202e','p',55,'Benelli'],
  ['forli','Forlì','FOR','#ffffff','#b8202e','b',55,'Morgagni'],
  ['latina','Latina','LAT','#1c2f5c','#ffffff','s',55,'Francioni'],
  ['guidonia','Guidonia','GUI','#b5202d','#1d3c78','h',54,'Comunale'],
  ['grosseto','Grosseto','GRO','#b8202e','#ffffff','u',54,'Zecchini'],
  ['pianese','Pianese','PIA','#17181c','#f2f2ee','s',54,'Comunale'],
  ['ostiamare','Ostiamare','OST','#6a2c74','#ffffff','u',53,'Anco Marzio'],
  ['vado','Vado','VAD','#b8202e','#2b5da8','m',52,'Chittolina']
];
const CLUB_CC = [
  ['bari','Bari','BAR','#ffffff','#c2212e','u',62,'San Nicola'],
  ['catania','Catania','CTN','#c2212e','#3a8fd0','s',62,'Massimino'],
  ['salernitana','Salernitana','SAL','#7d1f38','#ffffff','u',61,'Arechi'],
  ['cosenza','Cosenza','COS','#a81f2f','#1d3260','s',60,'San Vito'],
  ['crotone','Crotone','CRO','#b8202e','#1b3567','s',59,'Ezio Scida'],
  ['foggia','Foggia','FOG','#c2212e','#17181c','s',57,'Zaccheria'],
  ['casertana','Casertana','CAS','#b8202e','#2759a4','m',57,'Pinto'],
  ['cerignola','Audace Cerignola','CER','#2f7fc6','#f1c81f','u',57,'Monterisi'],
  ['interu','Inter U23','INU','#1553a8','#15171c','s',57,'Brianteo'],
  ['monopoli','Monopoli','MNP','#1f7d49','#ffffff','s',56,'Veneziani'],
  ['potenza','Potenza','POT','#b8202e','#254b96','h',56,'Viviani'],
  ['picerno','Picerno','PIC','#c2212e','#2c65b0','s',55,'Curcio'],
  ['casarano','Casarano','CSR','#b8202e','#2c65b0','u',55,'Capozza'],
  ['cavese','Cavese','CAV','#2b6fb9','#ffffff','u',55,'Lamberti'],
  ['giugliano','Giugliano','GIU','#f0c81f','#2c65b0','s',54,'De Cristofaro'],
  ['sorrento','Sorrento','SOR','#b8202e','#17181c','u',54,'Italia'],
  ['altamura','Altamura','ALT','#ffffff','#c2212e','b',54,'D\'Angelo'],
  ['barletta','Barletta','BRL','#ffffff','#b8202e','u',54,'Puttilli'],
  ['scafatese','Scafatese','SCA','#e6b91e','#2b6fb9','u',54,'Vitiello'],
  ['savoia','Savoia','SAV','#ffffff','#17181c','p',53,'Giraud']
];
// Serie D: da qui salgono le nuove squadre di Serie C
const CLUB_D = [
  ['laquila','L\'Aquila','AQU','#b8202e','#2b5fae','s',52,'Gran Sasso'],
  ['teramo','Teramo','TER','#ffffff','#c2212e','b',52,'Bonolis'],
  ['chieti','Chieti','CHI','#17181c','#1f7a45','s',50,'Angelini'],
  ['giulianova','Giulianova','GLN','#f0c81f','#b8202e','s',50,'Fadini'],
  ['ancona','Ancona','ANC','#b8202e','#ffffff','u',52,'Del Conero'],
  ['fermana','Fermana','FER','#f0c81f','#2b5fae','u',50,'Recchioni'],
  ['siena','Siena','SIE','#ffffff','#17181c','s',53,'Franchi'],
  ['pistoiese','Pistoiese','PST','#e27a26','#ffffff','u',51,'Melani'],
  ['piacenza','Piacenza','PCZ','#c2212e','#ffffff','u',53,'Garilli'],
  ['varese','Varese','VAR','#b8202e','#ffffff','u',51,'Ossola'],
  ['pavia','Pavia','PAV','#2b6fb9','#ffffff','u',50,'Fortunati'],
  ['triestina','Triestina','TRI','#c2212e','#ffffff','u',54,'Rocco'],
  ['reggina','Reggina','RGG','#7d2438','#ffffff','u',54,'Granillo'],
  ['messina','Messina','MES','#f0c81f','#b8202e','s',52,'San Filippo'],
  ['trapani','Trapani','TRA','#7d1f38','#ffffff','u',54,'Provinciale'],
  ['taranto','Taranto','TAR','#b8202e','#2b5fae','s',52,'Iacovone'],
  ['brindisi','Brindisi','BRI','#2b6fb9','#ffffff','s',51,'Fanuzzi'],
  ['nocerina','Nocerina','NOC','#b8202e','#17181c','s',52,'San Francesco'],
  ['lucchese','Lucchese','LUC','#b8202e','#17181c','s',52,'Porta Elisa'],
  ['alessandria','Alessandria','ALE','#8d929a','#17181c','u',51,'Moccagatta']
];
const CLUB_EU = [
  ['psg','Paris Saint-Germain','PSG','#1b2f5e','#c8202c','p',90,'Parco dei Principi'],['real','Real Madrid','RMA','#ffffff','#d8b45a','u',90,'Bernabéu'],
  ['barca','Barcellona','BAR','#1f4a94','#a3213d','s',90,'Camp Nou'],['city','Manchester City','MCI','#83bfe6','#ffffff','u',89,'Etihad'],
  ['arsenal','Arsenal','ARS','#d3202c','#ffffff','u',90,'Emirates'],['bayern','Bayern Monaco','BAY','#cf1f30','#ffffff','u',90,'Allianz Arena'],
  ['liverpool','Liverpool','LIV','#c01c2c','#ffffff','u',89,'Anfield'],['chelsea','Chelsea','CHE','#1c47a3','#ffffff','u',87,'Stamford Bridge'],
  ['atletico','Atlético Madrid','ATM','#cc2433','#ffffff','s',85,'Metropolitano'],['unitedd','Manchester United','MUN','#c71f2b','#17181c','u',84,'Old Trafford'],
  ['dortmund','Borussia Dortmund','BVB','#f5d90a','#17181c','u',84,'Westfalenstadion'],['newcastle','Newcastle','NEW','#ffffff','#17181c','s',84,'St James\' Park'],
  ['villa','Aston Villa','AVL','#7a2040','#93c5e6','u',84,'Villa Park'],['leverkusen','Leverkusen','LEV','#d3202c','#17181c','u',83,'BayArena'],
  ['tottenham','Tottenham','TOT','#ffffff','#1b2b52','u',82,'Tottenham Stadium'],['benfica','Benfica','BEN','#d3202c','#ffffff','u',82,'Da Luz'],
  ['sporting','Sporting','SCP','#1c8a4b','#ffffff','h',82,'Alvalade'],['marsiglia','Marsiglia','OM','#ffffff','#2c9fd9','u',82,'Vélodrome'],
  ['porto','Porto','POR','#2360b0','#ffffff','s',81,'Do Dragão'],['lipsia','Lipsia','RBL','#ffffff','#d3202c','u',81,'Lipsia'],
  ['villarreal','Villarreal','VIL','#f3dc2b','#1d3a70','u',81,'La Cerámica'],['athletic','Athletic Bilbao','ATH','#cc2433','#ffffff','s',81,'San Mamés'],
  ['psv','PSV','PSV','#cf2230','#ffffff','s',80,'Philips Stadion'],['monaco','Monaco','MCO','#cf2230','#ffffff','b',80,'Louis II'],
  ['betis','Betis','BET','#1f9150','#ffffff','s',80,'Villamarín'],['francoforte','Francoforte','SGE','#17181c','#d3202c','s',80,'Waldstadion'],
  ['stoccarda','Stoccarda','VFB','#ffffff','#d3202c','h',80,'Neckarstadion'],['palace','Crystal Palace','CRY','#1f4a9a','#c2212e','s',80,'Selhurst Park'],
  ['lilla','Lilla','LIL','#d3202c','#1b2b52','u',79,'Pierre-Mauroy'],['lione','Lione','OL','#ffffff','#1f4a9a','p',79,'Lione'],
  ['sociedad','Real Sociedad','RSO','#2766b4','#ffffff','s',79,'Anoeta'],['gala','Galatasaray','GAL','#d9722a','#a3212e','m',80,'Istanbul'],
  ['fener','Fenerbahçe','FEN','#f1d22a','#1b2b5a','s',79,'Kadıköy'],['brugge','Club Brugge','BRU','#2a6fc0','#17181c','s',78,'Jan Breydel'],
  ['ajax','Ajax','AJA','#ffffff','#cf2230','p',78,'Amsterdam'],['feye','Feyenoord','FEY','#cf2230','#ffffff','m',78,'De Kuip'],
  ['friburgo','Friburgo','SCF','#cf2230','#17181c','u',78,'Friburgo'],['braga','Braga','BRA','#cf2230','#ffffff','u',77,'Braga'],
  ['olympiakos','Olympiakos','OLY','#cf2230','#ffffff','s',77,'Pireo'],['usg','Union Saint-Gilloise','USG','#f2d633','#2358a8','u',76,'Bruxelles'],
  ['slavia','Slavia Praga','SLA','#cf2230','#ffffff','m',76,'Eden'],['nizza','Nizza','NIZ','#cf2230','#17181c','s',76,'Nizza'],
  ['celtic','Celtic','CEL','#1f9150','#ffffff','h',75,'Celtic Park'],['bodo','Bodø/Glimt','BOD','#f2d633','#17181c','u',75,'Aspmyra'],
  ['az','AZ Alkmaar','AZ','#cf2230','#ffffff','u',75,'Alkmaar'],['salisburgo','Salisburgo','SAL','#ffffff','#cf2230','u',74,'Salisburgo'],
  ['stella','Stella Rossa','CZV','#cf2230','#ffffff','s',74,'Marakana'],['dinamo','Dinamo Zagabria','DZG','#2358b0','#ffffff','u',74,'Maksimir'],
  ['copenaghen','Copenaghen','FCK','#ffffff','#2358b0','u',74,'Parken'],['rangers','Rangers','RAN','#2358b0','#ffffff','u',74,'Ibrox'],
  ['basilea','Basilea','BAS','#cf2230','#1f3f80','m',72,'St. Jakob'],['rapid','Rapid Vienna','RAP','#1f8a4b','#ffffff','u',71,'Vienna'],
  ['legia','Legia Varsavia','LEG','#ffffff','#1f8a4b','u',71,'Varsavia'],['young','Young Boys','YB','#f2d633','#17181c','u',71,'Wankdorf']
];
const CLUB = {};
[['A',CLUB_A],['B',CLUB_B],['CA',CLUB_CA],['CB',CLUB_CB],['CC',CLUB_CC],['D',CLUB_D],['EU',CLUB_EU]].forEach(([l,v]) => v.forEach(c => {
  CLUB[c[0]] = { id: c[0], nome: c[1], sig: c[2], c1: c[3], c2: c[4], dis: c[5], f: c[6], stadio: c[7], lega0: l };
}));
const DERBY = { pineto: 'derby d\'Abruzzo', laquila: 'derby d\'Abruzzo', teramo: 'derby d\'Abruzzo', chieti: 'derby con il Chieti', giulianova: 'derby d\'Abruzzo', samb: 'derby dell\'Adriatico', ascoli: 'derby dell\'Adriatico', ancona: 'derby dell\'Adriatico', campobasso: 'sfida con il Molise' };

const LEGHE = {
  A: { nome: 'Serie A', tv: 34e6, posto: 1.5e6, biglietto: 32, media: 77 },
  B: { nome: 'Serie B', tv: 9e6, posto: .22e6, biglietto: 20, media: 66 },
  CA: { nome: 'Serie C, girone A', tv: 1.1e6, posto: .035e6, biglietto: 10, media: 56 },
  CB: { nome: 'Serie C, girone B', tv: 1.1e6, posto: .035e6, biglietto: 10, media: 56 },
  CC: { nome: 'Serie C, girone C', tv: 1.1e6, posto: .035e6, biglietto: 10, media: 56 }
};
const EURO = {
  CL: { nome: 'Champions League', sig: 'Champions', premio: 18e6, vitt: 2.2e6, turno: 9e6, f: [76, 91] },
  EL: { nome: 'Europa League', sig: 'Europa League', premio: 7e6, vitt: .9e6, turno: 3.5e6, f: [73, 82] },
  CO: { nome: 'Conference League', sig: 'Conference', premio: 4e6, vitt: .6e6, turno: 2e6, f: [70, 79] }
};

const NOMI = ('Alessandro Andrea Antonio Christian Claudio Daniele Davide Diego Domenico Edoardo Elia Emanuele Enrico Fabio Fabrizio Federico Filippo Francesco Gabriele Giacomo Gianluca Gianmarco Giorgio Giovanni Giulio Giuseppe Jacopo Leonardo Lorenzo Luca Manuel Marco Mario Matteo Mattia Michele Mirko Nicola Nicolò Niccolò Paolo Pietro Raffaele Riccardo Roberto Rocco Salvatore Samuele Sebastiano Simone Stefano Tommaso Umberto Valerio Vincenzo').split(' ');
const COGNOMI = ('Abbate Acerra Aiello Albanese Amodio Angelini Arcuri Baldini Barone Bassi Battaglia Bellini Benedetti Bernardi Bertoni Bianco Bonetti Bruni Caldara Calvi Campana Capone Caputo Carbone Carli Caruso Casale Castelli Catalano Cattaneo Ceccarelli Colombo Conti Corsi Costa Cristofari D\'Agostino D\'Amico D\'Angelo De Santis De Simone Di Benedetto Di Carlo Di Marzio Donati Esposito Fabbri Falcone Fanti Farina Ferrante Ferraro Ferri Fontana Forte Franchi Fusco Galli Gallo Garofalo Gatti Gentile Giordano Grasso Greco Grimaldi Guerra Landi Leone Lombardi Longo Lupi Magnani Mancini Mantovani Marchetti Mariani Marini Martelli Martino Mazza Mele Messina Milani Monti Morelli Moretti Napoli Negri Neri Orlandi Pace Pagano Palma Palumbo Parisi Pellegrini Perrone Piras Pozzi Quaranta Ricci Rinaldi Riva Rizzo Romano Rossetti Ruggeri Russo Sala Salerno Santini Sartori Serra Silvestri Sorrentino Testa Tosi Valente Valentini Ventura Villa Vitale Zanetti Zanella Zotti').match(/(?:De |Di )?[^ ]+/g);
const COGNOMI_ABR = 'Di Febo, Cetrullo, Marinucci, D\'Alessandro, Colantonio, Di Giovanni, Sborgia, Ciavattella, Di Battista, Del Rosso, Ciampoli, Di Pietro, Mammarella, D\'Incecco, Cirillo, Verrocchio, Di Donato, Santavenere, Pomponio, Di Nardo, Iannucci, Cocco, Di Sabatino, Marcantonio, D\'Ercole, Palumbi, Iezzi, Ranalli, Di Biase, Febbo'.split(', ');
const STRANIERI = [
  ['Brasile', 'Lucas,Gabriel,Matheus,Rafael,Thiago,Bruno,Caio', 'Moreira,Teixeira,Barbosa,Nogueira,Pinheiro,Cardoso,Azevedo', 2],
  ['Argentina', 'Nicolás,Franco,Joaquín,Facundo,Tomás,Agustín', 'Ledesma,Quiroga,Benítez,Sosa,Villalba,Peralta', 1],
  ['Francia', 'Moussa,Yanis,Théo,Ibrahim,Enzo,Kévin', 'Diarra,Lefèvre,Traoré,Mercier,Camara,Benali', 3],
  ['Senegal', 'Cheikh,Mamadou,Ousmane,Pape', 'Ndiaye,Sarr,Diop,Faye,Gueye', 4],
  ['Croazia', 'Luka,Ivan,Josip,Ante,Marin', 'Babić,Horvat,Jurić,Perković,Matić', 0],
  ['Polonia', 'Jakub,Kacper,Mateusz,Szymon', 'Nowak,Zieliński,Kamiński,Wójcik', 0],
  ['Spagna', 'Álvaro,Iker,Pablo,Sergio,Unai', 'Navarro,Iglesias,Ortega,Campos,Vidal', 1],
  ['Nigeria', 'Emeka,Samuel,Victor,Tobi', 'Okafor,Adeyemi,Eze,Balogun', 4],
  ['Danimarca', 'Mikkel,Rasmus,Emil,Jonas', 'Sørensen,Lund,Kjær,Nygaard', 0],
  ['Marocco', 'Youssef,Amine,Hamza,Ilias', 'Bennani,El Idrissi,Chafik,Tazi', 2],
  ['Olanda', 'Daan,Sven,Jeroen,Quincy', 'van Dam,de Boer,Willems,Koster', 1],
  ['Albania', 'Arber,Elseid,Klajdi,Endri', 'Hoxha,Leka,Prifti,Marku', 1]
];

// Ruoli: POR DC TER MED CEN ALA ATT; pesi dei quattro valori (attacco, tecnica, difesa, fisico)
const RUOLI = {
  POR: { nome: 'Portiere', rep: 'P', pesi: [0, .1, .7, .2] },
  DC: { nome: 'Difensore centrale', corto: 'Centrale', rep: 'D', pesi: [.03, .12, .55, .3] },
  TER: { nome: 'Terzino', corto: 'Terzino', rep: 'D', pesi: [.15, .25, .35, .25] },
  MED: { nome: 'Mediano', corto: 'Mediano', rep: 'C', pesi: [.08, .32, .32, .28] },
  CEN: { nome: 'Centrocampista', corto: 'Centrocampista', rep: 'C', pesi: [.25, .45, .15, .15] },
  ALA: { nome: 'Ala', corto: 'Ala', rep: 'A', pesi: [.38, .38, .06, .18] },
  ATT: { nome: 'Attaccante', corto: 'Attaccante', rep: 'A', pesi: [.58, .2, .02, .2] }
};
// quanto rende un giocatore fuori ruolo
const ADATTO = {
  POR: { POR: 1 }, DC: { DC: 1, TER: .92, MED: .93 }, TER: { TER: 1, DC: .92, ALA: .92, CEN: .88, MED: .88 },
  MED: { MED: 1, CEN: .96, DC: .92, TER: .88 }, CEN: { CEN: 1, MED: .96, ALA: .94, TER: .86, ATT: .86 },
  ALA: { ALA: 1, ATT: .94, CEN: .92, TER: .86 }, ATT: { ATT: 1, ALA: .94, CEN: .86 }
};
// moduli: [ruolo, profondita' 0-1, larghezza -1..1]
const MODULI = {
  '4-3-3': { dice: 'Tre punte e tanto campo da attaccare. Qui lo giocava Zeman.', att: 1.04, cen: 1, dif: .97, p: [['POR',0,0],['TER',.24,-.82],['DC',.17,-.28],['DC',.17,.28],['TER',.24,.82],['CEN',.5,-.45],['MED',.4,0],['CEN',.5,.45],['ALA',.78,-.72],['ATT',.86,0],['ALA',.78,.72]] },
  '4-4-2': { dice: 'Ordinato, coperto sulle fasce, due punte vere.', att: 1.01, cen: .98, dif: 1.01, p: [['POR',0,0],['TER',.22,-.82],['DC',.17,-.28],['DC',.17,.28],['TER',.22,.82],['ALA',.55,-.82],['MED',.43,-.24],['CEN',.47,.24],['ALA',.55,.82],['ATT',.84,-.24],['ATT',.84,.24]] },
  '4-2-3-1': { dice: 'Due mediani proteggono, quattro uomini inventano.', att: 1.02, cen: 1.01, dif: .99, p: [['POR',0,0],['TER',.24,-.82],['DC',.17,-.28],['DC',.17,.28],['TER',.24,.82],['MED',.4,-.28],['MED',.4,.28],['ALA',.68,-.74],['CEN',.66,0],['ALA',.68,.74],['ATT',.87,0]] },
  '3-5-2': { dice: 'In mezzo sei sempre uno in più. Gli esterni corrono molto.', att: 1, cen: 1.04, dif: .99, p: [['POR',0,0],['DC',.17,-.5],['DC',.15,0],['DC',.17,.5],['TER',.48,-.9],['CEN',.52,-.38],['MED',.4,0],['CEN',.52,.38],['TER',.48,.9],['ATT',.84,-.24],['ATT',.84,.24]] },
  '3-4-3': { dice: 'Coraggioso: tre davanti e tre dietro.', att: 1.05, cen: .99, dif: .96, p: [['POR',0,0],['DC',.17,-.5],['DC',.15,0],['DC',.17,.5],['TER',.46,-.88],['MED',.44,-.25],['CEN',.48,.25],['TER',.46,.88],['ALA',.78,-.66],['ATT',.86,0],['ALA',.78,.66]] },
  '5-3-2': { dice: 'Muro dietro, si riparte in due.', att: .95, cen: .99, dif: 1.06, p: [['POR',0,0],['TER',.26,-.88],['DC',.16,-.46],['DC',.14,0],['DC',.16,.46],['TER',.26,.88],['CEN',.5,-.45],['MED',.4,0],['CEN',.5,.45],['ATT',.82,-.24],['ATT',.82,.24]] }
};
const STILI = {
  possesso: { nome: 'Possesso', dice: 'Palla a terra e pazienza', batte: 'fasce' },
  fasce: { nome: 'Fasce', dice: 'Esterni larghi e cross', batte: 'ripartenze' },
  ripartenze: { nome: 'Ripartenze', dice: 'Aspetti, rubi, scatti', batte: 'possesso' }
};
const INDOLE = { difendi: { nome: 'Difendi', att: .84, dif: 1.12 }, equilibrio: { nome: 'Equilibrio', att: 1, dif: 1 }, attacca: { nome: 'Attacca', att: 1.13, dif: .87 } };

const TRATTI = {
  leader: { nome: 'Leader', dice: 'Se è in campo, il morale di tutti scende meno' },
  rigorista: { nome: 'Rigorista', dice: 'Dal dischetto sbaglia di rado' },
  piazzati: { nome: 'Piede fatato', dice: 'Pericoloso su ogni punizione' },
  derby: { nome: 'Uomo derby', dice: 'Nei derby e contro le grandi rende di più' },
  freddo: { nome: 'Sangue freddo', dice: 'Nei momenti chiave ha qualcosa in più' },
  motorino: { nome: 'Motorino', dice: 'Si stanca meno degli altri' },
  cristallo: { nome: 'Fragile', dice: 'Si fa male più facilmente' },
  testacalda: { nome: 'Testa calda', dice: 'Prende tanti cartellini' },
  studioso: { nome: 'Professionista', dice: 'In allenamento cresce più in fretta' },
  bandiera: { nome: 'Bandiera', dice: 'Ama la maglia: non chiede mai di andare via' },
  subentra: { nome: 'Dodicesimo', dice: 'Entra dalla panchina e la cambia' },
  notte: { nome: 'Vita notturna', dice: 'Recupera più lentamente' }
};

const ALLENA = {
  riposo: { nome: 'Riposo', dice: 'Recuperano energie e sorrisi', ico: 'luna' },
  tecnica: { nome: 'Tecnica', dice: 'Crescono attacco e tecnica', ico: 'palla' },
  atletica: { nome: 'Atletica', dice: 'Crescono fisico e difesa, un po\' di stanchezza', ico: 'scatto' },
  tattica: { nome: 'Tattica', dice: 'Migliora l\'intesa con il modulo e lo stile', ico: 'lavagna' },
  giovani: { nome: 'Giovani', dice: 'Gli under 22 crescono il doppio', ico: 'seme' }
};

const STRUTTURE = {
  stadio: { nome: 'Stadio Adriatico', costi: [0, 1.6e6, 7e6, 26e6, 70e6], tempi: [0, 8, 12, 16, 22], liv: [
    ['Il vecchio Adriatico', 'Anello scoperto, pista intorno al campo.', 13500], ['Tribuna coperta', 'Tetto nuovo sulla tribuna Majella e seggiolini puliti.', 17000],
    ['Secondo anello', 'Le due curve salgono di un piano.', 24000], ['Addio pista', 'Via l\'atletica: il pubblico arriva a bordo campo.', 32000], ['Il nuovo Adriatico', 'Copertura completa e luci nuove. Uno stadio da Champions.', 41000]] },
  centro: { nome: 'Centro sportivo', costi: [0, .7e6, 3.2e6, 11e6, 30e6], tempi: [0, 6, 9, 12, 16], liv: [
    ['Un campo e gli spogliatoi', 'Ci si allena, quando non piove troppo.'], ['Palestra nuova', 'Allenamenti più efficaci del 15%.'], ['Secondo campo', 'Allenamenti più efficaci del 30%, meno infortuni.'],
    ['Sala video e piscina', 'Allenamenti più efficaci del 45%, recupero rapido.'], ['Cittadella biancazzurra', 'Allenamenti più efficaci del 60%. Un gioiello.']] },
  vivaio: { nome: 'Settore giovanile', costi: [0, .5e6, 2.4e6, 8e6, 22e6], tempi: [0, 6, 9, 12, 16], liv: [
    ['Campetto in terra', 'Ogni primavera arrivano 2 ragazzi.'], ['Sintetico nuovo', 'Ogni primavera arrivano 3 ragazzi più bravi.'], ['Convitto', 'Ragazzi da tutto il centro Italia.'],
    ['Accademia', 'Un talento vero quasi ogni anno.'], ['Scuola del Delfino', 'I migliori giovani d\'Italia vogliono venire qui.']] },
  scout: { nome: 'Osservatori', costi: [0, .35e6, 1.6e6, 6e6, 16e6], tempi: [0, 4, 6, 8, 10], liv: [
    ['Il cugino del presidente', 'Pochi nomi, giudizi a occhio.'], ['Due osservatori veri', 'Più nomi sul mercato, giudizi più precisi.'], ['Rete nazionale', 'Trovi giovani che gli altri non vedono.'],
    ['Occhi in Europa', 'Più stranieri e affari migliori.'], ['Sala dati', 'Conosci il potenziale di tutti, senza errori.']] }
};

const SPONSOR = ['Pastificio Majella', 'Arrosticini Di Febo', 'Lido Gabbiano', 'Caffè Aternum', 'Olio Colline Teatine', 'Cantine Montepulciano d\'Oro', 'Gelati Riviera', 'Autotrasporti Marinucci', 'Acqua Gran Sasso Viva', 'Confetti Peligni', 'Cantieri Navali Marina', 'Parrozzo Reale'];
if (typeof module !== 'undefined') module.exports = { CLUB, LEGHE, EURO, NOMI, COGNOMI, COGNOMI_ABR, STRANIERI, RUOLI, ADATTO, MODULI, STILI, INDOLE, TRATTI, ALLENA, STRUTTURE, SPONSOR, DERBY };
