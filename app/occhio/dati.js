// domanda|risposta|unità|una riga in più. Numeri fissi, che non cambiano con gli anni.
const FATTI = `
Quante ossa ha uno scheletro adulto?|206|ossa|Da neonati sono quasi trecento: poi alcune si saldano.
Quanti cuori ha un polpo?|3|cuori|Due per le branchie, uno per tutto il resto.
Quante vertebre ha il collo di una giraffa?|7|vertebre|Come il nostro. Solo un po' più lunghe.
Quanti denti ha un gatto adulto?|30|denti|Un cane ne ha dodici in più.
Quanti denti ha un cane adulto?|42|denti|Dieci più di noi.
Quanti occhi ha un'ape?|5|occhi|Due grandi e tre piccoli in cima alla testa.
Quante zampe ha un granchio, chele comprese?|10|zampe|
Quanti giorni dura in media la gravidanza di una cagna?|63|giorni|Nove settimane.
Quanti mesi dura la gravidanza di un'elefantessa?|22|mesi|Quasi due anni.
Quante zampe aveva il millepiedi che ne aveva di più?|1306|zampe|Scoperto in Australia nel 2021. Il nome, finalmente, è onesto.
Quante costole ha una persona, di solito?|24|costole|Dodici paia.
Quanti metri è lungo, più o meno, l'intestino tenue?|6|metri|
Quante costellazioni ufficiali ci sono in cielo?|88|costellazioni|Decise dagli astronomi nel 1922.
Quante persone hanno camminato sulla Luna?|12|persone|Tra il 1969 e il 1972.
Quanti giorni terrestri dura un anno su Venere?|225|giorni|
Quante lune ha Marte?|2|lune|Fobos e Deimos, cioè Paura e Terrore.
Ogni quanti anni torna la cometa di Halley?|76|anni|La prossima è attesa nel 2061.
Quanti secondi impiega la luce del Sole ad arrivare qui?|499|secondi|Poco più di otto minuti.
Quanti chilometri misura il diametro della Terra?|12742|chilometri|
Quanto dista in media la Luna?|384400|chilometri|Ci starebbero in fila trenta Terre.
Quanti gradi ci sono sulla superficie del Sole?|5500|gradi|Al centro sono quindici milioni.
A quanti chilometri all'ora viaggia il suono nell'aria?|1235|km/h|A venti gradi.
Quanti metri è alto l'Everest?|8849|metri|
Quanti metri è alto il Corno Grande, la cima del Gran Sasso?|2912|metri|La più alta degli Appennini.
A quanti metri di quota sta Rocca Calascio?|1460|metri|Una delle fortezze più alte d'Italia.
Quanti comuni ha l'Abruzzo?|305|comuni|
Quanti chilometri è lungo il Po?|652|chilometri|
Quanti chilometri è lungo il canale di Suez?|193|chilometri|
Quanti Stati fanno parte dell'ONU?|193|Stati|L'ultimo entrato è il Sud Sudan, nel 2011.
Quanti metri è alta la Torre Eiffel, antenna compresa?|330|metri|
Quanti gradini ha la Torre Eiffel fino in cima?|1665|gradini|Quasi tutti prendono l'ascensore.
Quanti metri è alto il Burj Khalifa di Dubai?|828|metri|
Quanti piani ha l'Empire State Building?|102|piani|
Quante punte ha la corona della Statua della Libertà?|7|punte|
Quante guglie ha il Duomo di Milano?|135|guglie|
Quanti metri è largo dentro il Pantheon?|43|metri|Ed è alto uguale: ci entrerebbe una palla.
Quanti metri era alta, da nuova, la piramide di Cheope?|146|metri|
In che anno fu inaugurato il Colosseo?|80|dopo Cristo|Con cento giorni di feste.
In che anno, prima di Cristo, fu fondata Roma secondo la leggenda?|753|avanti Cristo|
Quanti anni è durata davvero la guerra dei cent'anni?|116|anni|
In che anno nacque Dante?|1265||
Quanti canti ha la Divina Commedia?|100|canti|
Quanti versi ha la Divina Commedia?|14233|versi|
Quanti anni aveva Mozart quando morì?|35|anni|
Per quanti anni ha regnato Elisabetta II?|70|anni|
Per quanti anni è stato re Luigi XIV?|72|anni|Salì al trono a quattro anni.
Quante scialuppe aveva il Titanic?|20|scialuppe|Bastavano per metà delle persone a bordo.
In che anno affondò il Titanic?|1912||
In che anno cadde il muro di Berlino?|1989||
In che anno si tenne il primo Festival di Sanremo?|1951||Vinse Nilla Pizzi con «Grazie dei fiori».
In che anno iniziò la televisione italiana?|1954||
In che anno sono entrate in tasca le monete dell'euro?|2002||
In che anno è arrivata in Italia la patente a punti?|2003||
In che anno è nata la Fiat?|1899||
In che anno è nata la Vespa?|1946||
In che anno è nata la Ferrari?|1947||
In che anno Bialetti ha inventato la moka?|1933||
In che anno è uscito il primo barattolo di Nutella?|1964||
In che anno è nato il Ferrero Rocher?|1982||
In che anno è nata la pizza Margherita, secondo la tradizione?|1889||In onore della regina.
In che anno fu inventata la Coca-Cola?|1886||La inventò un farmacista.
In che anno è nata Barbie?|1959||
In che anno fu inventato il cubo di Rubik?|1974||L'inventore ci mise un mese a risolverlo.
In che anno è nato Tetris?|1984||
In che anno uscì Super Mario Bros?|1985||
In che anno fu presentato il primo iPhone?|2007||
In che anno è nato Google?|1998||
In che anno è nato Facebook?|2004||
In che anno fu caricato il primo video su YouTube?|2005||Diciannove secondi davanti agli elefanti dello zoo.
In che anno è nato WhatsApp?|2009||
In che anno uscì Biancaneve della Disney?|1937||
In che anno uscì il primo Toy Story?|1995||
In che anno uscì il primo libro di Harry Potter?|1997||
In che anno uscì il primo film di Fantozzi?|1975||
In che anno Pinocchio divenne un libro?|1883||
In che anno Roberto Benigni camminò sulle poltrone agli Oscar?|1999||
Quanti Oscar vinse «Titanic»?|11|Oscar|
Quante puntate ha «Breaking Bad»?|62|puntate|
Quante puntate ha «Il Trono di Spade»?|73|puntate|
Quanti sonetti scrisse Shakespeare?|154|sonetti|
In che anno si corse il primo Giro d'Italia?|1909||
In che anno si giocò il primo Mondiale di calcio?|1930||
In che anno si tennero le prime Olimpiadi moderne?|1896||
In che anno è nata la Juventus?|1897||La fondarono degli studenti, su una panchina.
Quanti gol segnò Just Fontaine al Mondiale del 1958?|13|gol|Nessuno ha mai fatto meglio in un solo Mondiale.
Quanti gol ha segnato Totti in Serie A?|250|gol|
Quante partite ha giocato Buffon in Nazionale?|176|partite|
Quante gare di Formula 1 ha vinto Michael Schumacher?|91|gare|
Quanti centimetri è largo lo specchio di una porta da calcio?|732|centimetri|
A quanti centimetri da terra sta il canestro?|305|centimetri|
Quanti centimetri è lungo un tavolo da ping pong?|274|centimetri|
A quanti centimetri sta la rete della pallavolo maschile?|243|centimetri|
Quanti centimetri ha saltato in alto Sotomayor, record del mondo?|245|centimetri|Più di una porta di casa.
Quanti centimetri ha saltato in lungo Mike Powell, record del mondo?|895|centimetri|
Oltre ai 42 chilometri, quanti metri si corrono in una maratona?|195|metri|
Quanti tasti ha un pianoforte?|88|tasti|52 bianchi e 36 neri.
Quante corde ha un'arpa da concerto?|47|corde|
Quante caselle ha una scacchiera?|64|caselle|
Quante caselle ha il giro del Monopoli?|40|caselle|
Quante tessere ha il domino?|28|tessere|
Quanti numeri ci sono sulla roulette francese?|37|numeri|Zero compreso.
Quanti punti ci sono in tutto in una partita a briscola?|120|punti|
Quante lettere ha l'alfabeto greco?|24|lettere|
Quante lettere ha l'alfabeto russo?|33|lettere|
Quante lettere ha «precipitevolissimevolmente»?|26|lettere|
Quanti minuti ci sono in una settimana?|10080|minuti|
Quanti secondi ci sono in un giorno?|86400|secondi|
Quante ore ci sono in un anno?|8760|ore|
Quanto fa la somma di tutti i numeri da 1 a 100?|5050||Gauss la trovò da bambino, in pochi minuti.
Che giorno dell'anno è Natale, contando da Capodanno?|359|° giorno|Negli anni non bisestili.
Che numero è MCMXCIV?|1994||
Quanti chicchi di caffè servono, più o meno, per un espresso?|50|chicchi|
Quante calorie ha un cucchiaino di zucchero?|20|calorie|Cinque grammi.
Quale percentuale di un cetriolo è acqua?|95|%|Più della Terra.
A quanti gradi bolle l'acqua in cima all'Everest?|70|gradi|Per la pasta è un problema.
Quante uova fa in un anno una buona gallina?|300|uova|
Nella smorfia, che numero è la paura?|90||
Nella smorfia, che numero è il morto che parla?|48||
Nella smorfia, che numero è la mamma?|52||
Nella smorfia, che numero sono le gambe delle donne?|77||
Nella smorfia, che numero è Pulcinella?|75||
Nella smorfia, che numero è il matto?|22||
Nella smorfia, che numero è il pane?|50||
Nella smorfia, che numero è la meraviglia?|72||
Quante zampe ha un ragno?|8|zampe|Gli insetti ne hanno due in meno.
Quante braccia ha un calamaro, contando i tentacoli?|10|braccia|Otto braccia e due tentacoli lunghi.
Quanti stomaci, o meglio scomparti dello stomaco, ha una mucca?|4|scomparti|
Quanti denti ha un adulto, giudizio compreso?|32|denti|
Quanti denti da latte ha un bambino?|20|denti|
Quante vertebre cervicali ha una persona?|7|vertebre|Quante ne ha la giraffa.
Quante ossa ci sono in una mano, polso compreso?|27|ossa|
Quante ossa ci sono in un piede?|26|ossa|
Quanti cromosomi ha una cellula umana?|46|cromosomi|Ventitré coppie.
Quante settimane dura di solito una gravidanza?|40|settimane|
Quanti giorni cova una gallina prima che nasca il pulcino?|21|giorni|
Quanti giorni dura la gravidanza di una coniglia?|31|giorni|Più o meno un mese.
Quanti mesi dura la gravidanza di una cavalla?|11|mesi|
Quanti mesi dura la gravidanza di una giraffa?|15|mesi|
Quante strisce ha la bandiera degli Stati Uniti?|13|strisce|Le tredici colonie di partenza.
Quante stelle ha la bandiera degli Stati Uniti?|50|stelle|
Quante stelle ha la bandiera dell'Unione Europea?|12|stelle|Non è il numero dei Paesi.
Quante stelle ha la bandiera della Cina?|5|stelle|
Quante regioni ha l'Italia?|20|regioni|
Quanti cantoni ha la Svizzera?|26|cantoni|
Quanti Stati federati ha la Germania?|16|Stati|
Quanti Paesi fanno parte dell'Unione Europea?|27|Paesi|
Quanti articoli ha la Costituzione italiana?|139|articoli|Più diciotto disposizioni finali.
Quanti senatori si eleggono in Italia?|200|senatori|Dopo il taglio del 2020.
Quanti deputati ha la Camera italiana?|400|deputati|Prima erano 630.
Quanti anni dura il mandato del Presidente della Repubblica?|7|anni|
Quanti anni bisogna avere per diventare Presidente della Repubblica?|50|anni|
Quanti pianeti ha il sistema solare?|8|pianeti|Plutone è stato declassato nel 2006.
In che anno Plutone ha smesso di essere un pianeta?|2006||
Quanti giorni terrestri dura un anno su Mercurio?|88|giorni|
Quanti giorni terrestri dura un anno su Marte?|687|giorni|
Quanti anni terrestri impiega Saturno a girare attorno al Sole?|29|anni|
Quanti anni terrestri impiega Nettuno a girare attorno al Sole?|165|anni|
Quanti chilometri al secondo fa la luce?|299792|km/s|Sette giri e mezzo della Terra.
Quanti metri sotto il mare arriva la Fossa delle Marianne?|10935|metri|L'Everest ci sparirebbe dentro.
Quanti metri è profondo il lago Bajkal?|1642|metri|Il più profondo del mondo.
Quanti metri è profondo il lago di Como?|425|metri|È uno dei più profondi d'Europa.
Quanti metri è alto il Monte Bianco?|4806|metri|Centimetro più, centimetro meno: il ghiaccio in cima cambia.
Quanti metri è alto il Vesuvio?|1281|metri|
Quanti metri è alto il Kilimangiaro?|5895|metri|
Quanti metri è alto il K2?|8611|metri|
Quanti metri è alto il monte Fuji?|3776|metri|
Quanti metri è alto il Salto Angel, la cascata più alta del mondo?|979|metri|In Venezuela.
Quante montagne superano gli ottomila metri?|14|montagne|Il primo a scalarle tutte fu Reinhold Messner.
Quanti chilometri è lungo il canale di Panama?|82|chilometri|
Quanti chilometri è lungo il tunnel sotto la Manica?|50|chilometri|
Quanti chilometri è lungo il Tevere?|405|chilometri|
Quanti chilometri è lungo l'Arno?|241|chilometri|
Quanti chilometri è lungo, più o meno, il Danubio?|2850|chilometri|
Quanti ettari misura la Città del Vaticano?|44|ettari|Lo Stato più piccolo del mondo.
Quanti metri è alta la Statua della Libertà, base compresa?|93|metri|
Quanti metri è alta la Torre di Pisa, più o meno?|56|metri|
Quanti metri è alto il Big Ben, cioè la torre?|96|metri|
Quanti metri è alta la statua del Cristo di Rio, base esclusa?|30|metri|
Quanti metri è alto il Colosseo?|48|metri|
Quanti metri è alta la cupola di San Pietro fino alla croce?|136|metri|
In che anno furono finiti i lavori della Torre Eiffel?|1889||
In che anno fu inaugurata la Statua della Libertà?|1886||
In che anno fu inaugurato l'Empire State Building?|1931||
In che anno fu inaugurata l'Opera di Sydney?|1973||
In che anno fu inaugurato il ponte di Brooklyn?|1883||
In che anno fu inaugurato il Golden Gate di San Francisco?|1937||
In che anno aprì Disneyland in California?|1955||
In che anno Colombo arrivò in America?|1492||
In che anno fu scoperta la tomba di Tutankhamon?|1922||
In che anno il Vesuvio distrusse Pompei?|79|dopo Cristo|
In che anno, prima di Cristo, fu ucciso Giulio Cesare?|44|avanti Cristo|
In che anno cadde l'Impero romano d'Occidente?|476||
In che anno Carlo Magno fu incoronato imperatore?|800||La notte di Natale.
In che anno scoppiò la Rivoluzione francese?|1789||
In che anno morì Napoleone?|1821||Il 5 maggio.
In che anno nacque il Regno d'Italia?|1861||
In che anno Roma diventò capitale d'Italia?|1871||
In che anno l'Italia diventò una repubblica?|1946||
In che anno il primo uomo andò nello spazio?|1961||Jurij Gagarin.
In che anno la prima donna andò nello spazio?|1963||Valentina Tereškova.
In che anno volò per la prima volta l'aereo dei fratelli Wright?|1903||Il volo durò dodici secondi.
Quanti secondi durò il primo volo dei fratelli Wright?|12|secondi|
In che anno Lindbergh attraversò l'Atlantico da solo in aereo?|1927||
In che anno Marconi ricevette il Nobel?|1909||
In che anno furono assegnati i primi premi Nobel?|1901||
In che anno Fleming scoprì la penicillina?|1928||
In che anno nacque la pecora Dolly?|1996||
In che anno nacque Leonardo da Vinci?|1452||
In che anno nacque Michelangelo?|1475||
In che anno morì Raffaello?|1520||
In che anno nacque Galileo?|1564||
In che anno nacque Mozart?|1756||
In che anno nacque Giuseppe Verdi?|1813||Nello stesso anno di Wagner.
In che anno nacque Albert Einstein?|1879||
Quanti anni aveva Alessandro Magno quando morì?|32|anni|
Quanti anni aveva Tutankhamon quando morì, più o meno?|19|anni|
Quanti anni aveva Marilyn Monroe quando morì?|36|anni|
Quanti anni aveva Freddie Mercury quando morì?|45|anni|
Quanti anni visse Jeanne Calment, la persona più longeva mai verificata?|122|anni|
In che anno uscì «I promessi sposi» nella versione definitiva?|1840||In dispense, finite nel 1842.
In che anno uscì il romanzo «Dracula»?|1897||
In che anno uscì il romanzo «Frankenstein»?|1818||
In che anno uscì il primo film di «Star Wars»?|1977||
In che anno uscì «Titanic» al cinema negli Stati Uniti?|1997||
In che anno uscì il film «Lo squalo»?|1975||
In che anno uscì «E.T. l'extra-terrestre»?|1982||
In che anno uscì il primo «Jurassic Park»?|1993||
In che anno uscì il primo «Matrix»?|1999||
In che anno uscì «La dolce vita»?|1960||
In che anno uscì il cartone «Il re leone»?|1994||
In che anno uscì «Via col vento»?|1939||
Quanti Oscar vinse «Ben-Hur» del 1959?|11|Oscar|
Quanti Oscar vinse «La vita è bella»?|3|Oscar|
In che anno si tenne la prima cerimonia degli Oscar?|1929||Durò un quarto d'ora.
Quanti nani accompagnano Biancaneve?|7|nani|
Quanti ladroni c'erano con Alì Babà?|40|ladroni|
Quanti cani c'erano nella «Carica» della Disney?|101|cani|
Quanti giorni durava il giro del mondo di Phileas Fogg?|80|giorni|
Quante leghe sotto i mari racconta Jules Verne?|20000|leghe|
Quante novelle ci sono nel Decameron?|100|novelle|
Quanti canti ha l'Iliade?|24|canti|
Quanti canti ha l'Inferno di Dante?|34|canti|Uno in più di Purgatorio e Paradiso.
Quante fatiche fece Ercole?|12|fatiche|
Quante teste aveva Cerbero?|3|teste|
Quanti anni durò la guerra di Troia?|10|anni|
Quanti anni impiegò Ulisse a tornare a casa?|10|anni|Dopo altri dieci di guerra.
Quanti giocatori ha in campo una squadra di rugby a quindici?|15|giocatori|
Quanti giocatori ha in campo una squadra di pallavolo?|6|giocatori|
Quanti giocatori ha in campo una squadra di pallanuoto?|7|giocatori|Portiere compreso.
Quanti giocatori ha in campo una squadra di baseball?|9|giocatori|
Quante buche ha un campo da golf completo?|18|buche|
Quanti metri è lunga una piscina olimpionica?|50|metri|
Quanti metri è lungo un campo da tennis, arrotondando?|24|metri|
Quanti metri dista il dischetto del rigore dalla porta?|11|metri|
Quanti birilli ha il bowling?|10|birilli|
Qual è il punteggio massimo in una partita di bowling?|300|punti|Dodici strike di fila.
Qual è il punteggio massimo con tre freccette?|180|punti|
Quante palle colorate ha il biliardo all'americana, numerate?|15|palle|
Quanti pezzi ci sono su una scacchiera all'inizio?|32|pezzi|
Quante carte ha un mazzo napoletano?|40|carte|
Quante carte ha un mazzo da poker senza jolly?|52|carte|
Quante carte ha un mazzo di tarocchi?|78|carte|
Quanti numeri ci sono nella tombola?|90|numeri|
Quanti punti ci sono in tutto su un dado?|21|punti|
Quante caselle ha il gioco dell'oca classico?|63|caselle|
Quanti quadratini colorati ha un cubo di Rubik?|54|quadratini|
In che anno vinse l'Italia il suo primo Mondiale di calcio?|1934||
In che anno vinse l'Italia il Mondiale in Spagna?|1982||
In che anno vinse l'Italia il Mondiale in Germania?|2006||
Quanti gol segnò Paolo Rossi al Mondiale del 1982?|6|gol|
Quante medaglie olimpiche d'oro ha vinto Michael Phelps?|23|ori|
Quanti centesimi di secondo dura il record dei 100 metri di Usain Bolt?|958|centesimi|9 secondi e 58.
In che anno nacque l'Inter?|1908||
In che anno nacque il Milan?|1899||
In che anno nacque il Pescara calcio?|1936||
In che anno si corse il primo Tour de France?|1903||
In che anno si giocò la prima finale di Coppa dei Campioni?|1956||
In che anno le donne corsero la prima maratona olimpica?|1984||A Los Angeles.
In che anno si tennero le Olimpiadi di Roma?|1960||
In che anno si tennero le Olimpiadi invernali di Torino?|2006||
In che anno si tennero le Olimpiadi di Cortina, le prime?|1956||
In che anno è nato il primo Lego a mattoncini come quelli di oggi?|1958||
In che anno uscì Pac-Man?|1980||
In che anno uscì la prima PlayStation in Giappone?|1994||
In che anno uscì il primo Game Boy?|1989||
In che anno uscirono i primi giochi dei Pokémon in Giappone?|1996||
In che anno fu mandato il primo SMS?|1992||Diceva «Buon Natale».
In che anno nacque Wikipedia?|2001||
In che anno nacque Amazon?|1994||
In che anno nacque la Apple?|1976||
In che anno nacque Instagram?|2010||
In che anno nacque Twitter?|2006||
In che anno nacque Netflix?|1997||Spediva DVD per posta.
In che anno nacque la Microsoft?|1975||
In che anno nacque la Lamborghini?|1963||
In che anno arrivò la Fiat 500, quella storica?|1957||
In che anno fu completata l'Autostrada del Sole?|1964||
In che anno aprì la prima metropolitana del mondo, a Londra?|1863||
In che anno aprì la prima metropolitana italiana, a Roma?|1955||
In che anno arrivarono le trasmissioni a colori regolari della Rai?|1977||
In che anno andò in onda il primo Carosello?|1957||
In che anno uscì «Nel blu dipinto di blu»?|1958||
In che anno uscì «Azzurro» cantata da Celentano?|1968||
In che anno uscì «Thriller» di Michael Jackson?|1982||
In che anno uscì «Bohemian Rhapsody» dei Queen?|1975||
In che anno si sciolsero i Beatles?|1970||
In che anno si tenne il festival di Woodstock?|1969||
In che anno nacque il primo Festivalbar?|1964||
In che anno si tenne il primo Eurovision?|1956||
In che anno i Måneskin vinsero l'Eurovision?|2021||
Quante corde ha un violino?|4|corde|
Quante corde ha una chitarra classica?|6|corde|
Quante linee ha il pentagramma?|5|linee|
Quante sinfonie scrisse Beethoven?|9|sinfonie|
Quante sillabe ha un haiku?|17|sillabe|
Quanti versi ha un sonetto?|14|versi|
Quante lettere ha l'alfabeto italiano tradizionale?|21|lettere|
Quante lettere ha l'alfabeto inglese?|26|lettere|
Quanti elementi ha la tavola periodica?|118|elementi|
Che numero ha l'oro nella tavola periodica?|79||
Che numero ha il ferro nella tavola periodica?|26||
A quanti gradi fonde l'oro?|1064|gradi|
A quanti gradi fonde il ferro?|1538|gradi|
Quanti gradi sotto zero è lo zero assoluto?|273|gradi|Più freddo di così non si può.
A quanti gradi Fahrenheit bolle l'acqua?|212|gradi Fahrenheit|
Quanti millilitri ha una bottiglia di vino?|750|millilitri|
Quante bottiglie normali stanno in una Magnum?|2|bottiglie|
Quanti litri sono un barile di petrolio?|159|litri|
Quanti grammi pesa un'oncia, arrotondando?|28|grammi|
Quanti metri è un miglio terrestre?|1609|metri|
Quanti metri è un miglio marino?|1852|metri|
Quanti centimetri è un piede, arrotondando?|30|centimetri|
Quanti carati ha l'oro puro?|24|carati|
Quante facce ha un icosaedro?|20|facce|
Quanti lati ha un dodecagono?|12|lati|
Quanti gradi ha in tutto un triangolo?|180|gradi|
Quanto fa 12 per 12?|144||
Quanto fa 2 moltiplicato per sé stesso dieci volte?|1024||
Quanto fa 17 per 13?|221||
Quanto fa 99 per 99?|9801||
Quanti secondi ci sono in un'ora?|3600|secondi|
Quante ore ci sono in una settimana?|168|ore|
Quanti giorni ci sono da Ferragosto a Natale?|132|giorni|
Quanti giorni ha un secolo, anni bisestili compresi?|36525|giorni|
Che numero è MMXXIV?|2024||
Che numero è CDXLIV?|444||
Che numero è XCIX?|99||
Quanti giorni dura la Quaresima, domeniche escluse?|40|giorni|
Quante candeline si accendono a Hanukkah, senza quella di servizio?|8|candeline|
Quanti cardinali elettori ci possono essere, secondo la regola?|120|cardinali|Poi capita di superarli.
Quanti gradini ha la scalinata di Trinità dei Monti?|136|gradini|
Quante contrade ha Siena?|17|contrade|
Quante contrade corrono ogni Palio di Siena?|10|contrade|
Quante isole ha l'arcipelago delle Eolie?|7|isole|
Quante sono le Cinque Terre?|5|terre|Qualcuno ci casca sempre.
Quante province ha l'Abruzzo?|4|province|
Quante calorie ha, più o meno, un grammo di grasso?|9|calorie|
A quanti gradi cuoce la pizza nel forno a legna, più o meno?|450|gradi|
Nella smorfia, che numero è l'Italia?|1||
Nella smorfia, che numero è la gatta?|3||
Nella smorfia, che numero è il maiale?|4||
Nella smorfia, che numero è la mano?|5||
Nella smorfia, che numero è il vaso?|7||
Nella smorfia, che numero è la Madonna?|8||
Nella smorfia, che numero è la figliolanza?|9||
Nella smorfia, che numero sono i fagioli?|10||
Nella smorfia, che numero sono i topolini?|11||
Nella smorfia, che numero è il soldato?|12||
Nella smorfia, che numero è Sant'Antonio?|13||
Nella smorfia, che numero è l'ubriaco?|14||
Nella smorfia, che numero è il ragazzo?|15||
Nella smorfia, che numero è la disgrazia?|17||
Nella smorfia, che numero è il sangue?|18||
Nella smorfia, che numero è la risata?|19||
Nella smorfia, che numero è la festa?|20||
Nella smorfia, che numero sono le guardie?|24||
Nella smorfia, che numero è Natale?|25||
Nella smorfia, che numero è Nanninella?|26||
Nella smorfia, che numero è il vaso da notte?|27||
Nella smorfia, che numero sono gli anni di Cristo?|33||
Nella smorfia, che numero è la testa?|34||
Nella smorfia, che numero è l'uccellino?|35||
Nella smorfia, che numero sono le nacchere?|36||
Nella smorfia, che numero è il monaco?|37||
Nella smorfia, che numero sono le botte?|38||
Nella smorfia, che numero è il coltello?|41||
Nella smorfia, che numero è il caffè?|42||
Nella smorfia, che numero è la prigione?|44||
Nella smorfia, che numero è il vino buono?|45||
Nella smorfia, che numero sono i soldi?|46||
Nella smorfia, che numero è il morto?|47||
Nella smorfia, che numero è la musica?|55||
Nella smorfia, che numero è la caduta?|56||
Nella smorfia, che numero è il gobbo?|57||
Nella smorfia, che numero è il cacciatore?|61||
Nella smorfia, che numero è la sposa?|63||
Nella smorfia, che numero è il pianto?|65||
Nella smorfia, che numero è la zuppa cotta?|68||
Nella smorfia, che numero è il palazzo?|70||
Nella smorfia, che numero è l'ospedale?|73||
Nella smorfia, che numero è la fontana?|76||
Nella smorfia, che numero è il ladro?|79||
Nella smorfia, che numero è la bocca?|80||
Nella smorfia, che numero sono i fiori?|81||
Nella smorfia, che numero è la tavola imbandita?|82||
Nella smorfia, che numero è il maltempo?|83||
Nella smorfia, che numero è la chiesa?|84||`;
const FATTI2 = `
In che anno è arrivato il divorzio in Italia?|1970||
In che anno è arrivato in farmacia il Viagra?|1998||
In che anno è stato inventato il bikini?|1946||Il primo stava in una scatola di fiammiferi.
In che anno è nato Tinder?|2012||
Quante donne ha avuto Don Giovanni solo in Spagna, secondo Mozart?|1003|donne|In Italia, seicentoquaranta.
Quante donne ha avuto Don Giovanni in Italia, secondo Mozart?|640|donne|Ma in Spagna son già mille e tre.
Quante volte si è sposata Elizabeth Taylor?|8|volte|Due con lo stesso uomo.
Quante mogli ebbe Enrico VIII?|6|mogli|
Quante ore durò il primo matrimonio di Britney Spears?|55|ore|Las Vegas, 2004.
Quanti anni aveva Casanova quando morì?|73|anni|Faceva il bibliotecario.
Nella smorfia, che numero è il sedere?|16||
Nella smorfia, che numero è il seno?|28||
Nella smorfia, che numero è lo scemo?|23||
Nella smorfia, che numero è «chi guarda per terra»?|6||Il significato vero è molto meno innocente.
Nella smorfia, che numero è l'uomo che non vale niente?|71||A Napoli lo dicono con altre parole.
In che anno è uscito il primo numero di Playboy?|1953||In copertina c'era Marilyn Monroe.
Quanti anni di matrimonio sono le nozze d'argento?|25|anni|
Quanti anni di matrimonio sono le nozze d'oro?|50|anni|
Quanti anni di matrimonio sono le nozze di diamante?|60|anni|
Quanti anni di matrimonio sono le nozze di stagno?|10|anni|
In che anno il referendum confermò il divorzio in Italia?|1974||
In che anno arrivò in Italia il divorzio breve?|2015||
In che anno arrivarono in Italia le unioni civili?|2016||
In che anno la pillola fu approvata negli Stati Uniti?|1960||
In che anno uscì «Ultimo tango a Parigi»?|1972||
In che anno uscì il film «Nove settimane e mezzo»?|1986||
In che anno uscì il primo libro di «Cinquanta sfumature»?|2011||
In che anno morì Giacomo Casanova?|1798||
Nella smorfia, che numero è la donna nuda?|21||
Nella smorfia, che numero è la donna sul balcone?|43||
Nella smorfia, che numero è il vecchio?|53||
Nella smorfia, che numero è l'ammazzato?|62||
Nella smorfia, che numero sono le due zitelle?|66||
Nella smorfia, che numero è la bella ragazza?|78||In napoletano ha un altro nome.
Nella smorfia, che numero è «sottosopra»?|69||`;
// Domande su chi è al tavolo: {n} = il nome. domanda|unità
const NOI = {
  tranquillo: `
Quante volte al giorno {n} guarda il telefono?|volte
Quante paia di scarpe possiede {n}?|paia
Quanti minuti passano da quando {n} si sveglia a quando si alza?|minuti
Quanti caffè beve {n} in una settimana?|caffè
Quante foto ha {n} nel telefono?|foto
Quante app ha {n} nel telefono?|app
Quanti messaggi non letti ha {n} in questo momento?|messaggi
Quante ore dorme {n} in una settimana?|ore
Quanti Paesi stranieri ha visitato {n}?|Paesi
Quante volte ha traslocato {n}?|traslochi
Quanti anni aveva {n} quando ha imparato a nuotare?|anni
Quanti anni aveva {n} al primo concerto?|anni
Quanti chilometri ha fatto {n} nel viaggio più lungo in auto?|chilometri
Quanti gol, canestri o punti ha fatto {n} nella partita migliore?|punti
Quante volte a settimana {n} mangia la pizza?|volte
Quanti arrosticini riesce a mangiare {n} in una sera?|arrosticini
Quanti minuti resta {n} sotto la doccia?|minuti
Quante sveglie mette {n} la mattina?|sveglie
Quanti libri ha letto {n} nell'ultimo anno?|libri
Quante serie ha iniziato {n} e mai finito?|serie
Quanti contatti ha {n} in rubrica?|contatti
Quante piante ha fatto morire {n}?|piante
Quanti euro ha {n} nel portafoglio adesso?|euro
Quante magliette ha {n} nell'armadio?|magliette
Quanti piatti sa cucinare {n} senza ricetta?|piatti
Quante volte è caduto o caduta {n} dalla bici, in tutta la vita?|cadute
Quanti minuti di ritardo fa di solito {n}?|minuti
Quanti cugini ha {n}?|cugini
Quanti gradi di febbre ha avuto {n} al massimo?|gradi
Quante volte ha visto {n} il suo film preferito?|volte
Quante volte al giorno {n} apre il frigorifero?|volte
Quanti cuscini usa {n} per dormire?|cuscini
Quanti chilometri ha camminato {n} questa settimana?|chilometri
Quanti gruppi ha {n} nel telefono?|gruppi
Quanti minuti impiega {n} a prepararsi per uscire?|minuti
Quante paia di calzini possiede {n}?|paia
Quanti bicchieri d'acqua beve {n} in un giorno?|bicchieri
Quanti sport ha provato {n} nella vita?|sport
Quante lingue sa salutare {n}?|lingue
Quante regioni italiane ha visitato {n}?|regioni
Quanti aerei ha preso {n} in tutta la vita?|aerei
Quante volte è stato o stata al mare {n} l'estate scorsa?|volte
Quanti film ha visto {n} nell'ultimo mese?|film
Quanti concerti ha visto {n} in tutta la vita?|concerti
Quanti matrimoni ha visto {n} da invitato o invitata?|matrimoni
Quante chiavi ha {n} nel mazzo?|chiavi
Quante tazze ci sono in casa di {n}?|tazze
Quante calamite ci sono sul frigo di {n}?|calamite
Quante giacche ha {n}?|giacche
Quanti profumi ha {n} in bagno?|profumi
Quanti cucchiaini di zucchero mette {n} nel caffè?|cucchiaini
Quanti pezzi di pizza riesce a mangiare {n}?|pezzi
Quanti gusti mette {n} nel gelato?|gusti
Quante volte al mese {n} mangia fuori?|volte
Quante uova mangia {n} in un mese?|uova
Quanti compagni di scuola sente ancora {n}?|compagni
Quanti lavori ha fatto {n}, anche per un giorno?|lavori
Quanti animali ha avuto {n} in tutta la vita?|animali
Quanti giochi da tavolo ci sono in casa di {n}?|giochi
Quanti secondi resiste {n} in apnea?|secondi
Quante flessioni fa {n} di fila?|flessioni
Quante canzoni sa {n} tutte a memoria?|canzoni
Quanti numeri di telefono sa {n} a memoria?|numeri
Quanti anni aveva {n} quando ha avuto il primo telefono?|anni
Quanti anni aveva {n} quando ha smesso di credere a Babbo Natale?|anni
Quanti anni aveva {n} al primo viaggio senza genitori?|anni
Quante ore ha dormito {n} stanotte?|ore
Quanto dura il pisolino perfetto di {n}?|minuti
Quante volte {n} ha perso le chiavi di casa?|volte
Quanti ombrelli ha perso {n} nella vita?|ombrelli
Quante ossa si è rotto o rotta {n}?|ossa
Quanti punti di sutura ha avuto {n}?|punti
Quante volte ha riso {n} fino alle lacrime questo mese?|volte
Quanti selfie ha fatto {n} questa settimana?|selfie
Quanti pacchi ha ricevuto {n} quest'anno?|pacchi
Quante password diverse usa {n}?|password
Quante schede ha aperte {n} nel telefono?|schede
Quanti euro spende {n} dal parrucchiere?|euro
Quante volte ha cambiato pettinatura {n}?|volte
Quanti biscotti mangia {n} a colazione?|biscotti`,
  pungente: `
Quanti anni aveva {n} al primo bacio?|anni
Quanti ex ha {n}?|ex
Quante persone ha bloccato {n} sul telefono?|persone
Quante volte {n} ha finto di essere malato o malata?|volte
Quante multe ha preso {n} in tutta la vita?|multe
Quanti euro ha speso {n} nel suo acquisto più stupido?|euro
Quante bugie ha detto {n} oggi?|bugie
Quanti giorni è durata la storia più breve di {n}?|giorni
Quante volte {n} ha guardato il profilo di un ex quest'anno?|volte
Quante ore è rimasto o rimasta {n} senza lavarsi, al massimo?|ore
Quanti regali ha riciclato {n}?|regali
Quante volte {n} si è addormentato o addormentata al cinema?|volte
Quanti appuntamenti disastrosi ha avuto {n}?|appuntamenti
Quante volte ha pianto {n} nell'ultimo anno?|volte
Quante persone in questa stanza hanno visto {n} in mutande?|persone
Quanti giorni di fila {n} ha messo gli stessi calzini?|giorni
Quante volte {n} ha detto «arrivo» ed era ancora a casa, questo mese?|volte
Quante volte ha litigato {n} questa settimana?|volte
Quanti soldi deve ancora {n} a qualcuno, in euro?|euro
Quanti vocali più lunghi di due minuti ha mandato {n} questo mese?|vocali
Quante volte {n} si è innamorato o innamorata davvero?|volte
Quante persone ha baciato {n}?|persone
Quanti primi appuntamenti ha avuto {n}?|appuntamenti
Quanti messaggi imbarazzanti ha mandato {n} alla persona sbagliata?|messaggi
Quanti amici ha tolto {n} dai social?|amici
Quante volte {n} ha dimenticato un compleanno importante?|volte
Quante cose prestate non ha mai restituito {n}?|cose
Quante volte {n} ha letto i messaggi di qualcun altro?|volte
Quanti giorni di fila ha tenuto {n} la stessa maglietta?|giorni
Quanti chili dichiara di meno {n}?|chili
Quante volte {n} ha detto «sono quasi arrivato» restando a casa?|volte
Quante volte {n} ha finto di aver letto un libro?|volte
Quanti colleghi o compagni non sopporta {n}?|persone
Quante ore è durata la litigata più lunga di {n}?|ore
Quanti giorni ha tenuto il muso {n}, al massimo?|giorni
Quante volte {n} ha pianto per amore?|volte
Quante volte ha cambiato strada {n} per non salutare qualcuno?|volte
Quanti euro deve {n} a qualcuno in questo momento?|euro
Quanti bicchieri servono a {n} per ballare?|bicchieri
Quante volte {n} ha vomitato in un posto sbagliato?|volte
Quanti anni si toglie {n} quando glieli chiedono?|anni
Quante diete ha iniziato {n}?|diete
Quante volte {n} si è fatto o fatta passare per qualcun altro?|volte
Quante scuse ha inventato {n} questa settimana?|scuse
Quante volte {n} ha controllato il telefono da quando giochiamo?|volte`
};
