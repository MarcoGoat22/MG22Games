// Per quanti soldi? "# gruppo" e una rinuncia o una prova per riga
const OFF = `
# Rinunce
Non mangi più pizza per un anno
Non mangi più dolci per un anno
Niente caffè per sei mesi
Niente pasta per sei mesi
Niente telefono per un mese
Niente social per un anno
Niente musica per tre mesi
Niente serie e film per un anno
Niente doccia calda per un inverno
Niente cuscino per un anno
Niente vacanze per due anni
Niente calcio in televisione per un campionato
Niente specchi per sei mesi
Niente ascensore, mai più
Niente auto per un anno
Niente sale nel cibo per sei mesi
Niente formaggio per il resto della vita
Niente cioccolato per il resto della vita
Niente aperitivi per un anno
Niente gelato per tre estati
Niente mare per cinque anni
Niente riscaldamento per un inverno
Niente aria condizionata per tre estati
Niente profumi e deodorante per un mese
Niente mutande per un anno
Niente calzini per un anno
Niente messaggi vocali, né mandati né ascoltati, per sempre
Niente festa di compleanno per dieci anni
Niente regali di Natale per dieci anni
Niente divano per un anno
Niente letto: dormi per terra per un mese
Niente frigo per un anno
Niente lavatrice per un anno
Niente forchette per un anno
Niente fotografie per cinque anni
Niente internet in casa per un anno
Niente barzellette e battute per un mese
Niente bugie, nemmeno piccole, per un anno
Niente parolacce per un anno, o ricominci da capo
Niente spuntini fra i pasti per un anno
Niente vino e birra per due anni
Niente patatine per il resto della vita
Niente amici per un mese
Niente abbracci per tre mesi
Niente baci per un mese
Niente vestiti nuovi per cinque anni
Niente ristoranti per due anni
Niente acqua frizzante per il resto della vita
Niente navigatore per il resto della vita
Niente orologi né sveglie per un anno
Niente porte chiuse in casa per un anno, bagno compreso
Niente estate: la passi al Polo
Niente inverno: lo passi nel deserto
Niente weekend liberi per un anno
Niente capelli: te li rasi a zero domani
Niente sopracciglia per sei mesi
Niente luce elettrica dopo le nove di sera per un anno
Niente pane per un anno
Niente sushi per il resto della vita
Niente cibo della mamma per un anno
Niente Natale in famiglia per cinque anni
# Figuracce
Canti l'inno in mezzo a una piazza piena, da solo
Vai al lavoro in pigiama per una settimana
Vai al lavoro vestito da banana per un giorno
Mandi un messaggio d'amore al tuo capo
Mandi un «mi manchi» a un ex
Fai leggere tutta la tua chat a tua madre
Fai leggere tutta la tua chat a chi ti siede accanto
Pubblichi la tua foto peggiore come immagine del profilo per un anno
Balli da solo per cinque minuti al centro di un matrimonio di sconosciuti
Fai un discorso al matrimonio di uno sconosciuto
Ti presenti a un funerale con un vestito giallo fluo
Chiedi in ginocchio la mano a uno sconosciuto in centro
Applaudi per un'ora di fila in biblioteca
Entri al ristorante e ordini solo cantando
Ti tatui il nome di uno sconosciuto
Ti tatui una faccina che ride sul braccio
Ti tatui la frase scelta dal tuo peggior nemico
Porti un cartello con scritto «ho sempre ragione» per un giorno
Porti un cartello con scritto «ho torto io» per un mese
Vai in palestra coi pattini
Fai la spesa in accappatoio
Fai la spesa in costume e pinne
Parli in rima per un mese intero
Parli solo in falsetto per una settimana
Parli in terza persona per un anno
Abbai ogni volta che suona un telefono, per un mese
Saluti ogni persona che incontri per un mese, a voce alta
Dici «amen» alla fine di ogni frase per una settimana
Ti fai chiamare «Vostra Altezza» da tutti per un anno
Cambi nome e ti chiami Gianfuffo, per sempre
Cambi cognome in Pannolone, per cinque anni
Racconti la tua figuraccia peggiore in televisione
Canti in un provino televisivo senza saper cantare
Fai la statua vivente in centro per una settimana
Cammini all'indietro per un giorno intero
Vai a una prima della Scala in ciabatte
Fai un reclamo al ristorante per l'acqua troppo bagnata
Chiedi l'autografo a cento sconosciuti
Fai il giro del quartiere su un triciclo
Metti un vestito da sposa per una settimana
Metti un vestito da pinguino a tutte le feste per un anno
Porti i calzini sulle orecchie per una settimana
Leggi il tuo diario di scuola davanti ai colleghi
Fai vedere la tua cronologia di ricerca a tutta la famiglia
Fai una serenata sotto casa del vicino, alle tre di notte
Fai il trenino da solo a Capodanno in piazza
Ti fai truccare da un bambino e vai in ufficio
Pubblichi un video in cui balli, ogni giorno per un anno
Fischi durante tutto un esame importante
Chiami «mamma» il tuo capo davanti a tutti
# Coraggio
Dormi una notte in un cimitero
Dormi una notte in una casa abbandonata
Dormi in una tenda con dieci ragni grandi
Passi un'ora in una stanza piena di serpenti innocui
Passi una notte in una grotta buia, senza luce
Passi un mese da solo in un faro
Passi un anno da solo in un faro
Passi una settimana senza parlare con nessuno
Passi tre giorni in una stanza completamente bianca
Passi una settimana in una stanza completamente buia
Ti butti col paracadute
Ti butti dal ponte con l'elastico
Nuoti con gli squali, in gabbia
Nuoti con gli squali, senza gabbia
Attraversi un ponte di corda sopra un burrone
Cammini su un cornicione al decimo piano, legato
Vai sulla Luna, ma il ritorno non è garantito
Vai su Marte per dieci anni
Vai su un'isola deserta per un mese, da solo
Vai su un'isola deserta per un anno, in due
Fai il giro del mondo a piedi
Scali una montagna di ottomila metri
Attraversi l'oceano in barca a vela
Attraversi il deserto a dorso di cammello
Fai il bagno in mare il primo gennaio
Fai il bagno in un lago ghiacciato
Guidi un autobus pieno di persone in centro
Tieni in mano una tarantola per dieci minuti
Baci un rospo
Baci un cammello
Lavi i denti a un coccodrillo addormentato
Mungi una mucca davanti a cinquecento persone
Fai il domatore di leoni per una sera
Fai l'assistente di un lanciatore di coltelli, una volta
Ti fai seppellire nella sabbia fino al collo per un giorno
Resti sveglio fino all'alba ogni sabato per un anno
Resti in piedi per ventiquattr'ore
Resti legato alla persona accanto a te per una settimana
Resti chiuso in ascensore con un ex per cinque ore
Passi una notte nella vetrina di un negozio di mobili
Vivi un mese con mille euro in tutto, senza aiuti
Vivi un anno nel Medioevo
Vivi un mese in un sottomarino
Vivi un anno in un camper con quattro cugini
Vivi per sempre in un paesino di dieci abitanti
Vivi per sempre nella città che ti piace di meno
Ti fai ipnotizzare in televisione
Fai la controfigura in una scena con il fuoco
Corri una maratona domani mattina
Corri nudo in uno stadio pieno
# A tavola
Mangi un peperoncino intero tra i più piccanti
Mangi un grillo fritto
Mangi un verme vivo
Mangi un piatto di lumache crude
Mangi solo riso in bianco per un mese
Mangi solo broccoli per una settimana
Mangi solo omogeneizzati per due settimane
Mangi una cipolla cruda come una mela
Mangi un limone intero, con la buccia
Mangi un cucchiaino di wasabi puro
Mangi trenta uova sode in un giorno
Mangi la pasta col ketchup davanti a uno chef
Mangi la pizza con l'ananas ogni venerdì per un anno
Mangi il gelato al gusto aglio, una vaschetta intera
Mangi cibo per gatti a cena, una volta
Mangi la stessa cosa ogni giorno per un anno
Mangi solo con le mani per un anno, anche la minestra
Mangi quello che sceglie un bambino di cinque anni per un mese
Mangi quello che avanza agli altri per una settimana
Mangi bendato per un mese
Bevi un bicchiere d'aceto
Bevi un frullato di pesce
Bevi solo acqua per un anno
Bevi solo latte per una settimana
Bevi il caffè salato ogni mattina per un mese
Lecchi il pavimento di casa tua
Lecchi il corrimano della metropolitana
Lecchi un palo ghiacciato
Mastichi la gomma trovata sotto un banco
Mordi un sapone
Cucini per cinquanta persone da solo
Cucini per un critico famoso senza ricetta
Lavi i piatti di un ristorante per un mese
Spezzi gli spaghetti davanti a una nonna italiana
Metti la panna in tutto per tre mesi
Rinunci per sempre alla cucina della tua regione
# In coppia
Vi tatuate la stessa frase, scelta dalla suocera
Vi sposate in diretta televisiva
Vi sposate in un fast food
Vi sposate vestiti da cartoni animati
Dormite in letti separati per un anno
Dormite in un letto singolo per un anno
Dividete uno spazzolino per un mese
Vi scambiate i telefoni per una settimana, sbloccati
Vi scambiate i lavori per una settimana
Vi scambiate i vestiti per una settimana
Vi scambiate le famiglie per Natale
Vivete con la suocera per un anno
Vivete con un ex per un mese
Fate una vacanza con entrambi gli ex
Non vi vedete per sei mesi, solo telefonate
Non vi vedete per un anno, solo lettere
Non litigate per un anno, o perdete tutto
Vi dite sempre tutta la verità per un mese
Vi chiamate solo «collega» per tre mesi
Vi chiamate solo «cucciolotto» in pubblico, per un anno
Uscite vestiti uguali per sei mesi
Lasciate scegliere ogni cena alla suocera per un anno
Lasciate scegliere ogni vacanza al lancio di una moneta
Lasciate scegliere il nome di un figlio a uno sconosciuto
Fate vedere un mese di vita in casa in diretta su internet
Trasformate la vostra storia in un film imbarazzante
Dedicate all'altra persona una canzone in uno stadio
Le lavi tutti i piatti per dieci anni
Le fai un massaggio ogni sera per un anno
Le lasci sempre l'ultima parola per un anno
Le cedi la parte buona del divano per sempre
Le lasci il telecomando per sempre
Le dai sempre ragione per una settimana
Dimentichi il vostro primo appuntamento, per sempre
Regali il vostro animale preferito a un cugino
Rinunci alla luna di miele
Fai la stessa vacanza ogni anno, per vent'anni
Ti occupi di tutta la spesa per cinque anni
Non puoi più dire «te l'avevo detto»
Non puoi più dire «ti amo» per un anno
# Vita strana
Hai il singhiozzo per un anno
Ti prude il naso per un mese
Ti svegli ogni notte alle quattro per un anno
Senti sempre la stessa canzone in testa per un anno
Hai una canzoncina che parte ogni volta che entri in una stanza
Ridi ogni volta che qualcuno piange
Piangi ogni volta che qualcuno dice «buongiorno»
Hai i piedi sempre bagnati per un anno
Hai le mani sempre appiccicose per sei mesi
Hai l'alito d'aglio per un anno
Hai i capelli verdi per due anni
Hai la coda di un gatto, per sempre
Hai un piccione che ti segue ovunque per un anno
Hai una papera come animale di compagnia obbligatorio
Hai un pappagallo che ripete i tuoi segreti
Hai un clown che ti segue per una settimana senza parlare
Hai una telecamera addosso per un anno
Hai solo monete da un centesimo per pagare, per sempre
Hai l'accento di un'altra regione per il resto della vita
Hai sempre dieci minuti di ritardo, per sempre
Diventi alto due metri e trenta
Diventi alto un metro e trenta
Diventi invisibile, ma solo al supermercato
Diventi famoso per un video ridicolo
Diventi calvo domani
Diventi allergico al tuo cibo preferito
Diventi il migliore amico del tuo peggior nemico
Invecchi di dieci anni in un colpo
Ringiovanisci di dieci anni, ma perdi tutti i ricordi di quel tempo
Perdi il gusto per un anno
Perdi l'olfatto per sempre
Perdi il mignolo del piede
Perdi un dente davanti, senza poterlo rimettere per un anno
Perdi tutti i contatti del telefono
Perdi tutte le foto fatte finora
Perdi tutti i messaggi salvati
Perdi sempre a carte, per il resto della vita
Dimentichi come si va in bicicletta e come si nuota
Dimentichi il finale di ogni film che vedi
Smetti di sognare, per sempre
Sogni ogni notte lo stesso incubo per un anno
Rivivi il giorno più imbarazzante della tua vita
Rivivi lo stesso giorno per un mese
Rifai l'esame di maturità domani
Rifai tutto il liceo, dal primo giorno
Torni a vivere con i tuoi per tre anni
Senti ad alta voce i pensieri di chi ti sta accanto
Chi ti sta accanto sente i tuoi pensieri per un giorno
Non puoi più andare in bagno fuori casa
Non puoi più sederti per una settimana
Non puoi più usare la lettera A, né a voce né scritta, per un mese
# Lavori e fatiche
Pulisci i bagni di un autogrill per un mese
Pulisci lo stadio dopo la finale, da solo
Pulisci la gabbia degli elefanti per una settimana
Conti i chicchi di un sacco di riso, a mano
Stiri le camicie di cento sconosciuti
Fai il centralinista di un call center per un anno
Fai l'arbitro in una partita di genitori infuriati
Fai la fila alla posta per gli altri, ogni giorno per un mese
Fai il baby-sitter a dieci bambini per un weekend
Fai la guardia a un museo vuoto, di notte, per un anno
Fai il contadino per un anno, sveglia alle quattro
Fai il pescatore per un inverno
Fai il guardiano di un'isola con trecento capre
Fai il politico per cinque anni
Fai il maggiordomo del tuo peggior nemico per un mese
Fai il venditore porta a porta di aspirapolvere per un'estate
Fai il pagliaccio alle feste dei bambini per un anno
Fai il tassista a Roma nell'ora di punta per sei mesi
Lavori gratis per un anno, ma nel lavoro dei tuoi sogni
Lavori nel lavoro che odi, per tre anni
Lavori ogni notte per un anno
Lavori con i tuoi genitori per cinque anni
Impari a memoria l'elenco del telefono di una città
Impari il cinese in un anno, con esame finale
Impari a suonare la cornamusa e ti eserciti ogni giorno, in casa
Leggi ad alta voce tutti i termini e le condizioni che accetti
Scrivi a mano un libro di trecento pagine
Scrivi una lettera di scuse a tutti i tuoi ex
Copi a mano tutta la Divina Commedia
Rispondi a tutti i messaggi entro un minuto, per un anno
Ti alzi alle cinque ogni mattina per due anni
Fai cento flessioni al giorno per un anno
Fai dieci chilometri a piedi ogni giorno per un anno
Sali cinquanta piani a piedi ogni giorno per un mese
Porti uno zaino di venti chili per un mese
Traslochi un pianoforte al sesto piano senza ascensore
Dipingi di rosa tutta la tua casa e la lasci così dieci anni
Regali metà dei tuoi vestiti a caso
Presti la macchina a un neopatentato per sei mesi
Ospiti in salotto un'orchestra per un mese
`.trim().split('\n').reduce((a, r) => { r[0] === '#' ? (a.gr.push(r.slice(2)), a.push([])) : a.at(-1).push(r); return a; }, Object.assign([], { gr: [] }));
