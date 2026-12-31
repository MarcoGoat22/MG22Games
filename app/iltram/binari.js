// Il tram. COSE: "faccina|testo", messe a coppie a caso sui due binari. CASI: "domanda|faccina|se non fai niente|faccina|se tiri la leva"
const COSE = `
🧓|Cinque nonni che ti danno la mancia
🐈|Un gatto che ti ignora da anni
🍕|L'ultima pizza del mondo
📱|Il tuo telefono, senza copia delle foto
👨‍🍳|Il cuoco del tuo ristorante preferito
🧑‍⚖️|Tre arbitri
🎻|Un violinista che prova alle sette di mattina
🐶|Un cane che ha appena imparato a dare la zampa
🧳|Le tue vacanze già pagate
🤡|Undici clown in una macchina sola
🧑‍🏫|La prof di matematica delle medie
🍝|Una nonna con le lasagne in mano
🦆|Quaranta papere in fila
🧑‍💼|Il tuo capo
📦|Il pacco che aspetti da tre settimane
🐐|Una capra che sembra capire tutto
🎤|Il vicino che fa karaoke
🧙|Un mago che ha sbagliato fermata
👶|Un neonato che non dorme mai
🧑‍🎤|Il cantante della tua canzone preferita
🥐|Il bar sotto casa
🐌|Una lumaca che ci mette tutta la vita
👻|Un fantasma, che tanto è già morto
🧟|Uno zombie vegetariano
🎂|La tua torta di compleanno
🚗|La tua macchina appena lavata
🧦|Tutti i tuoi calzini appaiati
🛋️|Il tuo divano
🧑‍🔧|L'unico idraulico che risponde
👽|Un alieno in visita di cortesia
🦖|L'ultimo dinosauro, molto timido
🎮|Tutti i tuoi salvataggi dei videogiochi
📚|Una biblioteca intera
🧑‍🎓|Dieci studenti la sera prima dell'esame
🐝|Mille api
🦟|Una zanzara, ma quella di stanotte
🧑‍🚀|Un astronauta appena tornato
🎅|Babbo Natale, il 23 dicembre
🧚|La fatina dei denti con i conti in ritardo
🐑|Tutte le pecore che conti per dormire
☕|Tutte le moke d'Italia
🍦|Il gelataio, ad agosto
👰|Una coppia di sposi in ritardo
🧑‍🦳|Uno che racconta il finale dei film
📢|Chi parla in vivavoce sul treno
🥾|Una comitiva che cammina in fila per tre
🐼|Un panda che dorme
🦥|Un bradipo in fuga
🐧|Un pinguino vestito meglio di te
🧑‍🌾|Un contadino e i suoi pomodori buoni
🍷|Una cantina di vino di cinquant'anni
🪴|La pianta che sei riuscito a non far morire
🧸|Il tuo peluche d'infanzia
📺|Il televisore, la sera della finale
🎸|La tua band del liceo
🧑‍⚕️|Il dentista, il giorno del tuo appuntamento
🧾|Il tuo commercialista, a giugno
🐓|Il gallo del vicino
🕊️|Il piccione che ti ha preso di mira
🐿️|Uno scoiattolo con le provviste per l'inverno
🏖️|Tutti gli ombrelloni d'Italia
🎡|Un luna park con dentro i tuoi cugini
🧑‍🎨|Un pittore a un passo dal capolavoro
🖼️|La Gioconda
🗿|Il David, con le mani in tasca
🎭|Un mimo che non può chiedere aiuto
🥷|Un ninja che si crede invisibile
🧛|Un vampiro vegano
🦸|Un supereroe in pausa pranzo
👑|Un re senza regno
🧑‍✈️|Il pilota del tuo prossimo volo
🚌|L'autobus che stavi aspettando
🍔|Il fattorino con la tua cena
🥟|Trecento ravioli fatti a mano
🧀|Una forma di parmigiano di trentasei mesi
🍫|Tutta la cioccolata del mondo
🥑|Chi mette l'avocado ovunque
🍍|L'inventore della pizza con l'ananas
🎺|Una banda di paese al completo
🪩|La discoteca dei tuoi vent'anni
🧘|Un maestro di yoga molto calmo
🏋️|Uno che si allena urlando
🚴|Dodici ciclisti in mezzo alla strada
🎣|Un pescatore che esagera le misure
🐟|Il pesce rosso di quando eri bambino
🦜|Un pappagallo che sa i tuoi segreti
🐢|Una tartaruga di duecento anni
🦄|L'ultimo unicorno
🐉|Un drago in cassa integrazione
🧞|Un genio a cui resta un desiderio
🤖|Un robot che ti vuole bene
💾|Un computer con la tua tesi
📷|Tutte le foto della tua infanzia
💌|Le lettere d'amore dei tuoi genitori
🎁|Tutti i regali che hai fatto
🧥|Il cappotto che ti sta meglio
👟|Le scarpe nuove, al primo giorno
💍|Un anello appena ritrovato
🔑|Le tue chiavi di casa
🏠|La casa dei tuoi sogni, vuota
⛺|Un campeggio di boy scout
🧑‍🍼|Una mamma con tre gemelli
👴|Un signore che guarda i cantieri
🚧|Il cantiere che guarda
👮|Il vigile che ti ha fatto la multa
🅿️|L'unico parcheggio libero del centro
🎟️|Due biglietti per il concerto dell'anno
🎰|Il biglietto vincente della lotteria, di un altro
💸|Un milione di euro in monete da un centesimo
🏦|La tua banca
🧑‍💻|Chi scrive i termini e le condizioni
📞|Un call center intero
🍿|Chi mastica forte al cinema
🧂|Chi ha messo lo zucchero nella saliera
🪑|Chi reclina il sedile in aereo
🛒|Chi lascia il carrello in mezzo
📸|Chi fotografa ogni piatto
🙋|Chi fa domande alla fine della riunione
🧑‍🤝‍🧑|I tuoi migliori amici, ma stanno litigando
💃|La tua maestra di ballo
🎹|Un pianista che suona solo una canzone
🪗|Un fisarmonicista sulla metro
🎙️|Il tuo podcast preferito, in diretta
⚽|La tua squadra, la vigilia del derby
🥅|La squadra avversaria, la vigilia del derby
🏆|La coppa che avete appena vinto
🏀|Un ragazzino col pallone nuovo
🎾|Un raccattapalle velocissimo
🧊|L'ultimo iceberg
🌳|Un ulivo di mille anni
🌋|Un vulcano piccolissimo
🌻|Un campo di girasoli
🐘|Un elefante con la memoria corta
🦒|Una giraffa sdraiata
🦘|Un canguro con le tasche piene
🐻|Un orso appena svegliato
🦔|Un riccio che vuole un abbraccio
🐇|Un coniglio in ritardo
🦉|Un gufo che non ha dormito
🐊|Un coccodrillo pentito
🦈|Uno squalo fuor d'acqua
🐙|Un polpo che gioca a carte
🦞|Un'aragosta liberata ieri
🦀|Un granchio che cammina dritto
🐮|Una mucca che ti guarda
🐴|Un cavallo con la patente
🐷|Un maialino da salotto
🐸|Un rospo, forse un principe
🤴|Un principe, forse un rospo
👸|Una principessa che non vuole aiuto
🧌|Un troll che paga l'affitto
🧜|Una sirena sui rollerblade
🧝|Un elfo licenziato a gennaio
⛄|Un pupazzo di neve a marzo
🎃|Una zucca in crisi a novembre
🐣|Un pulcino nato cinque minuti fa
🥚|Una dozzina di uova, forse dinosauri
🥪|Il tuo pranzo al sacco
🍣|Un all you can eat intero
🌶️|Uno che dice «non è piccante»
🧄|Chi ha mangiato aglio in ascensore
🧴|Chi si spruzza troppo profumo
💤|Chi si addormenta sulla tua spalla in treno
🥱|Tutti quelli che hanno sonno il lunedì
⏰|L'inventore della sveglia
📅|Chi ha messo una riunione il venerdì sera
🎒|La tua classe delle elementari
🧑‍🏭|Chi monta i mobili senza istruzioni
🪛|Chi ha fatto avanzare una vite
🛗|Quattro persone in silenzio in ascensore
🚿|Chi finisce l'acqua calda
🧻|Chi non cambia il rotolo
🍽️|Chi dice «lavo io dopo»
🗣️|Chi parla di sé in terza persona
🧠|Il tuo cervello alle tre di notte
🪞|Il te stesso di dieci anni fa
🔮|Il te stesso di domani
👯|Un tuo sosia più simpatico
🕵️|Un detective che ha quasi risolto il caso
🦹|Un cattivo dei film, ma gentile coi camerieri
🏴‍☠️|Un pirata che ha paura dell'acqua
🤠|Un cowboy allergico ai cavalli
🧑‍🚒|Un pompiere che salva un gatto
🐱|Il gatto salvato dal pompiere
🎩|Un signore elegante che non saluta
🩰|Una ballerina al debutto
🎪|Un circo senza animali
🎢|Chi urla sulle montagne russe
🎳|Dieci persone in fila come birilli
♟️|Due vecchietti a metà di una partita a scacchi
🃏|Il tuo avversario a briscola
🧩|Un puzzle da cinquemila pezzi, quasi finito
🏰|Il castello di sabbia di un bambino
🪁|Un bambino e il suo aquilone
🎈|Uno che vende palloncini
🚲|La tua prima bicicletta
🛵|Una Vespa del '65
🚜|Un trattore in tangenziale
🚢|Una nave in bottiglia
✈️|Un aereo di carta perfetto
🛸|Un'astronave parcheggiata male
🌙|La luna, che era scesa un attimo
⭐|La stella del tuo desiderio
🌈|Un arcobaleno
☂️|Tutti gli ombrelli che hai perso
🕶️|I tuoi occhiali da sole buoni
🧤|Il guanto rimasto solo
🥁|Un bambino con un tamburo
🎷|Un sassofonista innamorato
🍀|L'unico quadrifoglio del prato
🏺|Un vaso antichissimo e brutto
🪆|Una matrioska con dentro altre dieci
🧯|Chi controlla la sicurezza dei tram
🎬|Il regista di questo gioco
🚋|Un altro tram, vuoto
🚃|Un altro tram, pieno di persone gentili
🧑‍🎄|Chi ha montato l'albero in novembre
🪥|Il tuo spazzolino, usato da un altro
🧊|Chi mette il ghiaccio nel vino
🚪|Chi non chiude mai la porta
🎧|Le tue cuffie, finalmente sciolte
🧇|La prima cialda, quella venuta male
🍌|Una banana sola, molto fotogenica
🥔|Una patata a forma di cuore
🧅|Chi piange per la cipolla e per tutto il resto
🐕|Un bassotto lunghissimo
🐩|Un barboncino appena pettinato
🦢|Un cigno di cattivo umore
🦚|Un pavone che si specchia
🐂|Un toro in un negozio di cristalli
🦩|Un fenicottero su una gamba sola
🦭|Una foca che applaude
🐋|Una balena, e nessuno sa come sia arrivata qui
🦇|Un pipistrello che vuole solo dormire
🕷️|Un ragno che ha appena finito la tela
🐞|Una coccinella portafortuna
🦫|Un castoro che stava sistemando il binario
🦨|Una puzzola che si sente sola
🐺|Un lupo che ha smesso di essere cattivo
🐭|Il topo che sa dov'è il formaggio
🧑‍🚒|La squadra che spegne le candeline
🧑‍🔬|Uno scienziato a un minuto dalla scoperta
🧑‍⚖️|Il giudice della tua ultima multa
🤵|Lo sposo che ha perso gli anelli
👩‍🍳|Una pasticciera con il vassoio pieno
🧑‍🎤|La cover band del paese
🥸|Un signore con i baffi finti
🤹|Un giocoliere con sei piatti in aria
🏇|Un fantino senza cavallo
🤺|Due spadaccini a metà duello
🏄|Un surfista lontanissimo dal mare
⛷️|Uno sciatore ad agosto
🧗|Uno scalatore che chiede indicazioni
🎤|Il cantante della tua doccia: tu
📻|La radio del nonno
☎️|L'ultima cabina telefonica
📼|La videocassetta del tuo primo saggio
🕹️|La sala giochi della tua infanzia
🗺️|Una mappa del tesoro vera
🧭|Una guida turistica che si è persa
🎫|Il controllore, senza biglietto
🚕|Un tassista che conosce una scorciatoia
🚁|Un elicottero appena parcheggiato
🛶|Una canoa sul binario sbagliato
🎻|Un'orchestra intera, meno il triangolo
🔔|Il suonatore di triangolo
🥘|La paella per venti persone
🍯|Un vasetto di miele e il suo orso
🍉|L'ultima anguria dell'estate
🌰|Il castagnaro all'angolo
🧉|Un barista che ricorda il tuo solito
🍾|Lo spumante aperto a mezzanotte e un minuto
🎆|Tutti i fuochi d'artificio di Capodanno
🪅|Una pignatta piena di caramelle
💐|Un fioraio il quattordici febbraio
💋|Il tuo primo bacio, in carne e ossa
💔|L'ex di tutti e due
👵|Tua suocera, che saluta
🧑‍🦰|Il parrucchiere che ha capito che cosa volevi
🧼|La saponetta scivolosa dell'albergo
🪟|Chi ha appena pulito tutti i vetri
🧹|Una strega senza benzina
🗝️|Un fabbro chiuso fuori casa
🧮|Il tuo saldo in banca
🧬|Un tuo clone, venuto un po' peggio
🫖|Un'inglese durante il tè delle cinque
`.trim().split('\n').map(r => r.split('|'));
const CASI = `
Il tram sta per investire cinque persone. Se tiri la leva ne investe una.|👥|Cinque persone|🧍|Una persona
Il tram va verso cinque persone. Sull'altro binario ci sei tu.|👥|Cinque sconosciuti|🫵|Tu
Il tram va verso di te. Sull'altro binario ci sono cinque sconosciuti.|🫵|Tu|👥|Cinque sconosciuti
Il tram va verso i tuoi risparmi. Sull'altro binario c'è uno sconosciuto.|💰|Tutti i tuoi risparmi|🧍|Uno sconosciuto
Il tram non investe nessuno, ma se tiri la leva fa un rumore bellissimo.|🤫|Niente, silenzio|🔔|Un rumore bellissimo, e ritardo per tutti
Il tram è in orario. Se tiri la leva arriva dieci minuti prima, ma salta la fermata di una signora.|🕰️|Tutti in orario|👵|Dieci minuti prima, senza la signora
Cinque aragoste sul binario. Sull'altro, un gatto.|🦞|Cinque aragoste|🐈|Un gatto
Il tram distruggerà una copia della Gioconda. O forse l'originale: non lo sai.|🖼️|Il quadro di sinistra|🎨|Il quadro di destra
Una persona ricca ti offre mezzo milione per tirare la leva e salvarla.|🎩|La persona ricca|🧍|Una persona qualunque
Il tram passa sopra una persona che dorme. Sull'altro binario, una persona sveglia che può scappare. Forse.|😴|Chi dorme|🏃|Chi è sveglio
Cinque te stesso del futuro. Oppure uno del presente.|👴|Cinque te anziani|🪞|Tu, adesso
Il tram investe il tuo peggior nemico. Se tiri la leva va su un binario vuoto.|😈|Il tuo peggior nemico|🛤️|Nessuno
Il tram investe il tuo migliore amico. Se tiri la leva investe cinque sconosciuti.|🧑‍🤝‍🧑|Il tuo migliore amico|👥|Cinque sconosciuti
Il tram gira in tondo per sempre. Se tiri la leva esplode, vuoto.|🔁|Un tram che gira in eterno|💥|Un tram che esplode
Cinque persone si sono legate da sole ai binari. Una ci è inciampata.|🪢|Cinque che l'hanno voluto|🤕|Una che è inciampata
Il tram inquina, e fra trent'anni qualcuno starà male. Se tiri la leva finisce contro un muro di mattoni.|🏭|Trent'anni di fumo|🧱|Un muro, e il tuo stipendio
Il tram investe cinque bottiglie di olio buono. O una bottiglia di vino che ti hanno regalato.|🫒|Cinque bottiglie d'olio|🍾|La bottiglia speciale
Il tram ti taglia la strada e perdi l'aereo. Se tiri la leva lo perdono cento altri.|✈️|Tu perdi l'aereo|🧳|Lo perdono in cento
Il tram travolge la tua reputazione. Sull'altro binario, quella di chi ti siede accanto.|🙈|La tua reputazione|🫢|La sua reputazione
Il tram cancella tutte le tue foto. O tutte le tue canzoni.|📸|Tutte le foto|🎵|Tutte le canzoni
Il tram cancella un ricordo a caso, tuo. O un ricordo bello di un altro.|🧠|Un tuo ricordo a caso|💭|Un bel ricordo di un altro
Il tram toglie il caffè dal mondo. O il cioccolato.|☕|Addio caffè|🍫|Addio cioccolato
Il tram toglie l'estate. O l'inverno.|🏖️|Addio estate|⛷️|Addio inverno
Il tram toglie la pasta. O la pizza.|🍝|Addio pasta|🍕|Addio pizza
Il tram toglie internet per un anno. O la doccia calda per un anno.|📶|Un anno senza internet|🚿|Un anno di docce fredde
Il tram toglie tutti i cani. O tutti i gatti.|🐶|Addio cani|🐱|Addio gatti
Il tram porta via la domenica. O tutti i ponti.|🛌|Addio domeniche|📅|Addio ponti e feste
Il tram rende pubblici i tuoi messaggi. O le tue ricerche su internet.|💬|I tuoi messaggi|🔎|Le tue ricerche
Il tram ti fa dire sempre la verità. O ti fa credere a ogni bugia.|🗣️|Dici sempre la verità|🫠|Credi a tutto
Il tram ti fa ridere ai funerali. O piangere ai matrimoni, urlando.|😂|Ridere ai funerali|😭|Urlare ai matrimoni
Il tram ti lascia solo il dolce. O solo il salato, per sempre.|🧁|Solo dolce|🥨|Solo salato
Il tram ti lascia al freddo per sempre. O al caldo per sempre.|🥶|Sempre freddo|🥵|Sempre caldo
Il tram ti fa rivivere le medie. O un lunedì qualunque, per sei mesi.|🎒|Tutte le medie|🔁|Sei mesi di lunedì
Il tram ti fa incontrare il tuo ex ogni mattina. O la tua suocera ogni sera.|💔|L'ex, ogni mattina|👵|La suocera, ogni sera
Il tram ti fa parlare solo in rima. O solo cantando.|📜|Solo in rima|🎶|Solo cantando
Il tram ti fa crescere una coda. O un paio di orecchie da coniglio.|🦊|Una coda|🐰|Due orecchie
Il tram ti rende famoso per una figuraccia. O sconosciuto per una cosa geniale.|🌟|Famoso per una figuraccia|🫥|Geniale e sconosciuto
Il tram investe il tuo telefono. O quello di chi è con te.|📱|Il tuo telefono|📲|Il telefono dell'altra persona
Il tram mangia tutti i calzini sinistri. O tutti i tappi delle bottiglie.|🧦|I calzini sinistri|🍾|Tutti i tappi
Il tram porta tutti al lavoro in anticipo. O nessuno, mai più.|💼|Tutti in anticipo|🏝️|Nessuno lavora più
Sul binario c'è una persona, ma ha già litigato con te oggi. Sull'altro, due gentili.|😤|Uno che ha litigato con te|😊|Due persone gentili
Sul binario c'è chi inventerà una cura. Sull'altro, chi ha inventato la carbonara.|🔬|Chi troverà una cura|🍳|Chi ha inventato la carbonara
Sul binario c'è il tuo cantante preferito. Sull'altro, tutte le sue canzoni.|🎤|Lui o lei|💿|Tutte le canzoni
Sul binario c'è un bambino antipatico. Sull'altro, un adulto simpaticissimo.|👦|Il bambino antipatico|🕺|L'adulto simpatico
Il tram investe un robot che dice di avere paura. O un tostapane che non dice niente.|🤖|Il robot impaurito|🍞|Il tostapane muto
Il tram schiaccia mille formiche. O una farfalla rarissima.|🐜|Mille formiche|🦋|Una farfalla rarissima
Il tram investe il forno che regala il pane a fine giornata. O la tua carta di credito.|🥖|Il forno generoso|💳|La tua carta di credito
Il tram ti regala dieci anni di vita. Se tiri la leva li regala a uno sconosciuto.|🎁|Dieci anni a te|🧍|Dieci anni a un altro
Il tram trasporta la tua cena. Se tiri la leva arriva a chi non mangia da ieri.|🍲|Cena per te|🙏|Cena per un altro
Il tram è senza freni e punta al mare. Se tiri la leva punta alla montagna.|🌊|Finisce al mare|⛰️|Finisce in montagna
Il tram investe chi lo ha costruito male. O chi ci è salito senza biglietto.|👷|Chi l'ha costruito male|🎫|Chi non ha il biglietto
Il tram fa sparire tutte le zanzare. Se tiri la leva fa sparire tutti i lunedì.|🦟|Addio zanzare|📆|Addio lunedì
Il tram ti toglie il gusto. O l'olfatto.|👅|Addio gusto|👃|Addio olfatto
Il tram ti lascia un solo film per sempre. O un solo piatto per sempre.|🎬|Un solo film|🍛|Un solo piatto
Il tram svela come finisce la tua serie. O come finisce la tua settimana.|📺|Finale della serie|🗓️|Finale della settimana
Il tram spegne tutte le luci di Natale. O tutte le musiche di Natale.|🎄|Addio luci|🎶|Addio canzoni
Il tram porta via il tuo cuscino. O la tua coperta.|🛏️|Via il cuscino|🧣|Via la coperta
Il tram ti fa arrivare sempre in ritardo di dieci minuti. O sempre in anticipo di un'ora.|🐢|Sempre in ritardo|🐇|Sempre un'ora prima
Il tram investe una statua di te. O una statua di chi è con te.|🗽|La tua statua|🗿|La statua dell'altra persona
Il tram ti toglie tutte le vocali quando scrivi. O tutte le emozioni quando leggi.|⌨️|Scrvr cs|📖|Leggere senza sentire niente
Il tram fa cadere la neve ad agosto. O quaranta gradi a Natale.|❄️|Neve ad agosto|🌡️|Quaranta gradi a Natale
Il tram ti fa sentire i pensieri di tutti. O fa sentire i tuoi a tutti.|👂|Senti i pensieri di tutti|📣|Tutti sentono i tuoi
Il tram investe la persona che ha creato questo dilemma. O chi lo sta leggendo.|✍️|Chi l'ha scritto|👀|Chi lo legge
Il tram ti lascia solo le scale. O solo gli ascensori con la musichetta.|🪜|Solo scale|🛗|Solo ascensori
Il tram ti toglie il pane a tavola. O l'acqua frizzante, per sempre.|🥖|Addio pane|🫧|Addio bollicine
Il tram ti condanna a un vocale di dieci minuti al giorno. O a una riunione al giorno.|🎧|Un vocale di dieci minuti|📊|Una riunione
Il tram fa abbaiare il tuo gatto. O miagolare il tuo capo.|🐱|Il gatto abbaia|💼|Il capo miagola
Il tram ti fa inciampare ogni volta che qualcuno guarda. O starnutire ogni volta che stai zitto.|🤸|Inciampare in pubblico|🤧|Starnutire nel silenzio
Il tram distrugge la ricetta segreta di una nonna. O il ristorante di uno chef stellato.|👵|La ricetta della nonna|⭐|Il ristorante stellato
Il tram fa scomparire i colori. O la musica.|🎨|Mondo in bianco e nero|🔇|Mondo senza musica
Il tram fa scomparire tutte le sedie. O tutti i tavoli.|🪑|Addio sedie|🍽️|Addio tavoli
Il tram fa scomparire le cerniere. O i bottoni.|🧥|Addio cerniere|🪡|Addio bottoni
Il tram ti fa vivere sempre di notte. O sempre di giorno.|🌙|Sempre notte|☀️|Sempre giorno
Il tram ti fa crescere i capelli di un metro al giorno. O le unghie.|💇|I capelli|💅|Le unghie
Il tram ti fa parlare con gli animali, ma sono tutti maleducati. O con le piante, ma si lamentano.|🦜|Animali maleducati|🪴|Piante lamentose
Il tram ti toglie per sempre la ragione. O il parcheggio.|🗣️|Mai più ragione|🅿️|Mai più parcheggio
Il tram investe il tuo compleanno. O quello di chi è con te.|🎂|Il tuo compleanno|🎉|Il suo compleanno
Il tram ti fa dimenticare tutti i nomi. O tutte le facce.|📛|Addio nomi|🙂|Addio facce
Il tram ti obbliga a ballare quando senti musica. O a cantare quando sei triste.|💃|Ballare sempre|🎤|Cantare la tristezza
Il tram porta via il tuo lato del letto. O la tua metà dell'armadio.|🛏️|Il lato del letto|👚|La metà dell'armadio
Il tram travolge il pranzo di Natale. O il cenone di Capodanno.|🎄|Il pranzo di Natale|🎆|Il cenone di Capodanno
Il tram fa piovere durante le tue vacanze. O durante quelle di tutti gli altri.|🌧️|Pioggia su di te|⛈️|Pioggia su tutti gli altri
Il tram cancella la tua giornata migliore. O fa vedere a tutti la tua figuraccia peggiore.|🌞|Via la giornata migliore|🫣|Tutti vedono la figuraccia
Il tram ti lascia due ore di sonno in meno. O due ore di giornata in meno.|😴|Due ore di sonno|⌛|Due ore di giornata
Il tram ti fa perdere sempre ai giochi. O vincere, ma nessuno ci crede.|🎲|Perdere sempre|🏅|Vincere senza prove
Il tram mette a rischio la tua collezione più cara. O la tua pazienza.|🧸|La collezione|🧘|La pazienza
Il tram consegna i tuoi pacchi al vicino. O i pacchi del vicino a te, per sempre.|📦|I tuoi al vicino|🏡|I suoi a te
Il tram ti fa mangiare solo con le mani. O solo con le bacchette.|🖐️|Solo con le mani|🥢|Solo con le bacchette
Il tram ti fa rivedere sempre lo stesso film. O riascoltare sempre la stessa barzelletta.|🎞️|Lo stesso film|🤣|La stessa barzelletta
Il tram ti veste da pinguino a ogni cerimonia. O da sposa a ogni riunione.|🐧|Pinguino alle cerimonie|👰|In abito da sposa in riunione
Il tram investe chi parla durante i film. O chi zittisce chi parla durante i film.|🍿|Chi parla|🤫|Chi zittisce
Il tram ti dà sempre il posto in mezzo in aereo. O sempre il tavolo vicino al bagno.|✈️|Il posto in mezzo|🚻|Il tavolo vicino al bagno
Il tram manda in fumo la grigliata. O la partita dopo la grigliata.|🍖|La grigliata|⚽|La partita
Il tram ti fa ricominciare la scuola da capo. O il primo appuntamento da capo.|🏫|La scuola|🌹|Il primo appuntamento
Il tram ti toglie le vacanze al mare. O quelle in montagna.|🏝️|Addio mare|🏔️|Addio montagna
Il tram fa sparire tutte le app. O tutte le chiavi.|📱|Addio app|🔑|Addio chiavi
Il tram investe il primo che passa. O il secondo. Tu sei in fila.|1️⃣|Il primo|2️⃣|Il secondo
Il tram si ferma da solo fra un chilometro. Se tiri la leva si ferma subito, ma per sempre.|🛑|Un altro chilometro|🪦|Fermo per sempre
Il tram ti fa sapere quando morirai. O come.|📅|Quando|❓|Come
Il tram ti regala un cavallo in salotto. O un salotto in una stalla.|🐴|Cavallo in salotto|🛋️|Salotto nella stalla
Il tram ti lascia un amico sincero e antipatico. O uno simpatico e bugiardo.|🪨|Sincero e antipatico|🎭|Simpatico e bugiardo
Il tram ti fa sudare senape. O piangere aceto.|🌭|Sudare senape|🥗|Piangere aceto
Il tram ti fa brillare al buio. O fischiare quando respiri.|💡|Brillare al buio|🎵|Fischiare respirando
Il tram toglie il divano di casa. O il tavolo della cucina.|🛋️|Addio divano|🍽️|Addio tavolo
Il tram ti fa mangiare solo cibo bollente. O solo cibo gelato.|🔥|Sempre bollente|🧊|Sempre gelato
Il tram fa sapere a tutti il tuo voto alla maturità. O il tuo stipendio.|🎓|Il voto|💶|Lo stipendio
Il tram ti toglie il mignolo del piede. O un dente, ma uno in fondo.|🦶|Il mignolo|🦷|Il dente
Il tram ti regala un maggiordomo antipatico. O un cuoco bravissimo che spia.|🤵|Il maggiordomo antipatico|👨‍🍳|Il cuoco spione
Il tram ti fa vivere accanto a un aeroporto. O sopra una discoteca.|🛫|Accanto all'aeroporto|🪩|Sopra la discoteca
Il tram ti fa indossare sempre scarpe strette. O sempre calzini bagnati.|👞|Scarpe strette|🧦|Calzini bagnati
Il tram porta via la tua serie preferita. O la tua canzone preferita.|📺|La serie|🎵|La canzone
Il tram ti lascia senza specchi. O senza orologi.|🪞|Addio specchi|⏰|Addio orologi
Il tram ti dà una memoria perfetta. O il dono di dimenticare quando vuoi.|🐘|Ricordi tutto|🫧|Dimentichi quando vuoi
Il tram ti fa parlare ogni lingua, ma male. O una sola, ma da poeta.|🌍|Tutte, male|✒️|Una, benissimo
Il tram ti fa rinascere gatto. O cane.|🐈|Gatto|🐕|Cane
Il tram investe il wi-fi di casa. O la macchina del caffè.|📶|Il wi-fi|☕|La macchina del caffè
Il tram ti fa dormire ogni notte in un letto diverso. O per sempre in un'amaca.|🛏️|Un letto diverso ogni notte|🏝️|Sempre in amaca
Il tram fa ridere tutti quando sei serio. O fa stare tutti seri quando scherzi.|😆|Ridono quando sei serio|😐|Nessuno ride alle battute
Il tram ti fa piovere addosso solo a te. O ti segue un raggio di sole che acceca gli altri.|🌧️|La nuvola personale|☀️|Il sole che acceca
Il tram ti fa rivedere un caro ricordo. Se tiri la leva ti mostra un minuto del futuro.|📽️|Un ricordo bello|🔮|Un minuto di futuro
Il tram ti toglie i saluti. O gli abbracci.|👋|Addio saluti|🤗|Addio abbracci
Il tram fa litigare due tuoi amici. O fa litigare te con uno sconosciuto molto grosso.|🗯️|Due amici|🏋️|Tu e lo sconosciuto
Il tram travolge il buffet del matrimonio. O il fotografo del matrimonio.|🥂|Il buffet|📷|Il fotografo
Il tram ti fa pagare tutto il doppio. O aspettare tutto il doppio.|💸|Il doppio dei soldi|⏳|Il doppio del tempo
Il tram ti toglie il sale. O lo zucchero.|🧂|Addio sale|🍬|Addio zucchero
Il tram cancella un esame che hai superato. O te ne regala uno, ma in una materia inutile.|📝|Un esame in meno|🏺|Un esame inutile in più
Il tram ti fa inseguire da una papera per sempre. O da un avvocato per un anno.|🦆|La papera, per sempre|💼|L'avvocato, un anno
Il tram fa sparire tutte le password. O tutte le ricevute.|🔐|Addio password|🧾|Addio ricevute
Il tram ti fa trovare sempre parcheggio. Se tiri la leva trovi sempre bel tempo.|🅿️|Sempre parcheggio|🌤️|Sempre bel tempo
Il tram ti fa vincere un milione, ma lo sanno tutti i parenti. O centomila euro, in segreto.|👨‍👩‍👧‍👦|Un milione, con parenti|🤐|Centomila, in segreto
Il tram investe il pupazzo di un bambino. O il gelato di un altro bambino.|🧸|Il pupazzo|🍦|Il gelato
Il tram ti rende bravissimo in uno sport che odi. O scarso in quello che ami.|🏐|Bravo in quello che odi|⚽|Scarso in quello che ami
Il tram ti fa sempre finire la carta igienica. O sempre finire la batteria.|🧻|Senza carta|🔋|Senza batteria
Il tram ti fa vivere in un film romantico. O in un film comico.|💕|Film romantico|🤡|Film comico
Il tram ti fa vivere in un musical. O in un film muto.|🎶|Un musical|🎞️|Un film muto
Il tram ti toglie il venerdì sera. O la domenica mattina.|🍻|Addio venerdì sera|🥐|Addio domenica mattina
Il tram porta via la nonna degli altri. O le lasagne della tua.|👵|La nonna degli altri|🍝|Le lasagne della tua
Il tram ti fa cadere tutti i capelli. O te li fa diventare verdi.|👨‍🦲|Niente capelli|🥦|Capelli verdi
Il tram manda il tuo ultimo messaggio a tutta la rubrica. O al tuo capo.|📤|A tutta la rubrica|🧑‍💼|Solo al capo
Il tram fa scoppiare tutti i palloncini di una festa. O le bolle di sapone di un bambino.|🎈|I palloncini|🫧|Le bolle di sapone
Il tram ti assegna una colonna sonora. La tua è una tuba. O un violino triste.|🎺|La tuba|🎻|Il violino triste
Il tram ti fa crescere di venti centimetri. O ti toglie venti anni di ricordi.|📏|Venti centimetri in più|🧠|Venti anni di ricordi in meno
Il tram investe la tua squadra del cuore. O la porta in finale e la fa perdere ai rigori.|🚋|La squadra, adesso|🥅|La finale persa ai rigori
Il tram fa sparire i semafori. O le rotonde.|🚦|Addio semafori|🔄|Addio rotonde
Il tram ti fa scegliere un solo profumo per la vita. Pane caldo o pioggia d'estate.|🍞|Pane caldo|🌦️|Pioggia d'estate
Il tram ti condanna a spiegare sempre le barzellette. O a non capirne mai una.|🗨️|Spiegarle sempre|🤔|Non capirle mai
Il tram ti fa abitare con dieci gatti. O con un musicista alle prime armi.|🐈|Dieci gatti|🎷|Un musicista alle prime armi
Il tram travolge la prima volta che vi siete visti. O la prossima volta che vi vedrete.|🌅|La prima volta|🌄|La prossima volta
Il tram ti lascia sempre l'ultimo pezzo di pizza, ma freddo. O il primo, ma piccolo.|🍕|L'ultimo, freddo|🔪|Il primo, piccolo
Il tram fa diventare vere tutte le favole. O tutte le tue bugie.|📖|Tutte le favole|🤥|Tutte le tue bugie
Il tram ti fa starnutire coriandoli. O tossire bolle di sapone.|🎊|Coriandoli|🫧|Bolle di sapone
Il tram ti fa sedere per sempre accanto a chi mastica. O a chi tira su col naso.|🍿|Chi mastica|🤧|Chi tira su col naso
Il tram si porta via tutte le scuse che usi. O tutte quelle che usa l'altra persona.|🙊|Le tue scuse|🙉|Le sue scuse
Il tram ti chiude in un museo per una notte. O in un supermercato.|🏛️|Il museo|🛒|Il supermercato
Il tram fa apparire un nuovo colore. Se tiri la leva appare un nuovo gusto di gelato.|🌈|Un nuovo colore|🍨|Un nuovo gusto
Il tram ti fa rispondere a ogni domanda con «dipende». O con «assolutamente sì».|🤷|Dipende|👍|Assolutamente sì
Il tram ti toglie il Carnevale. O Halloween.|🎭|Addio Carnevale|🎃|Addio Halloween
Il tram ti fa scambiare vita con il tuo animale. O con tuo nonno a vent'anni.|🐾|Con l'animale|🕰️|Con il nonno giovane
Il tram ti porta alla fermata sbagliata, ma bellissima. O a quella giusta, sotto la grandine.|🌅|Sbagliata e bellissima|🌨️|Giusta, con la grandine
Il tram investe un robot che scrive poesie. O un poeta che ripara robot.|🤖|Il robot poeta|🧑‍🔧|Il poeta meccanico
Il tram ti lascia un solo vestito, bellissimo. O cento, tutti larghi.|👗|Uno bellissimo|👕|Cento, larghi
Il tram fa sparire l'aglio. O la cipolla.|🧄|Addio aglio|🧅|Addio cipolla
Il tram ti fa sempre arrivare primo, ma da solo. O ultimo, ma in compagnia.|🥇|Primo e solo|🎉|Ultimo in compagnia
`.trim().split('\n').map(r => r.split('|'));
