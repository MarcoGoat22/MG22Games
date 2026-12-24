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
`;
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
`;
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
Quante volte ha visto {n} il suo film preferito?|volte`,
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
Quanti vocali più lunghi di due minuti ha mandato {n} questo mese?|vocali`
};
