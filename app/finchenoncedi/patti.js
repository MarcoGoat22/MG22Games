// Patti: "# Gruppo" e poi una richiesta per riga. OFFERTE: nove gradini, dal più piccolo al più grande, separati da barra. Aggiungere solo in fondo.
const PAT = `
# Coraggio
Dormire una notte da solo in un castello abbandonato
Lanciarti col paracadute domani mattina
Tenere in mano una tarantola per un minuto
Fare il bagno nel mare di gennaio
Attraversare un ponte di corda altissimo
Passare una notte in tenda nel bosco senza torcia
Fare immersione con gli squali
Salire sulle montagne russe dieci volte di fila
Camminare su un cornicione con l'imbragatura
Passare un'ora in una stanza piena di serpenti innocui
Fare il giro della morte su un aereo acrobatico
Dormire in un museo delle cere
Entrare in una grotta strettissima
Guardare cinque film horror da solo al buio
Fare il bungee jumping bendato
Mangiare un grillo fritto
Mangiare il formaggio coi vermi
Assaggiare il peperoncino più piccante del mondo
Guidare un trattore in centro città
Stare un giorno intero su un'isola deserta
Dormire una settimana in una casa che scricchiola
Volare in mongolfiera col vento
Lasciarti guidare bendato in una città sconosciuta
Farti ipnotizzare in televisione
Passare una notte da solo in una biblioteca enorme
Camminare sui carboni ardenti con un istruttore
Fare un giro in moto con uno stuntman
Dormire in un igloo con lo zero fuori
Attraversare un labirinto di siepi di notte
Farti chiudere in un baule per dieci minuti da un mago
Fare un volo in aliante con un pilota appena promosso
Accarezzare un coccodrillo addormentato
Passare una notte in un aeroporto chiuso, senza nessuno
Passare tre giorni in una baita isolata dalla neve
Nuotare in un lago di notte
Fare la scalata di una parete di roccia
Entrare in un alveare gigante con la tuta
Dormire in una stanza con un pappagallo che parla nel sonno
Fare rafting in un fiume in piena, con la guida
Salire su un palo di dieci metri e saltare con la corda
Restare venti minuti in una vasca di ghiaccio
Fare la comparsa in un film di zombie, di notte, in un ospedale vuoto
Aprire una porta con scritto «non aprire»
Farti lanciare torte in faccia da cento persone
Passare Ferragosto in un bunker
Cavalcare un cammello per tre giorni
# Vergogna
Cantare in piazza per dieci minuti
Andare al lavoro in pigiama
Parlare in rima per un giorno intero
Ballare da solo al centro di un matrimonio
Fare un discorso a cento sconosciuti senza prepararti
Leggere ad alta voce i tuoi vecchi messaggi d'amore
Vestirti da banana per una settimana
Chiedere l'autografo a uno sconosciuto fingendo che sia famoso
Fare la spesa camminando all'indietro
Pubblicare la tua foto peggiore e lasciarla un mese
Cantare l'inno alla cassa del supermercato
Andare a cena elegante con le ciabatte
Portare un cappello a forma di pollo per un mese
Rispondere «miao» a ogni telefonata per un giorno
Fare ginnastica in mezzo a una rotonda autorizzata
Salutare con un inchino chiunque incontri per una settimana
Tingerti i capelli di verde fino all'estate
Farti scegliere i vestiti da un bambino per un mese
Recitare una poesia d'amore al tuo capo
Applaudire ogni volta che qualcuno starnutisce, per una settimana
Presentarti con un nome inventato per un mese
Fare da mascotte allo stadio
Parlare con l'accento sbagliato per tre giorni
Mostrare a tutti le ricerche fatte sul telefono
Far leggere il tuo diario delle medie in radio
Fare la telecronaca ad alta voce di tutto quello che fai, per un giorno
Andare in palestra vestito da supereroe
Cantare le risposte invece di dirle, per due giorni
Mettere una canzone per bambini come suoneria per un anno
Fare un brindisi in ogni ristorante in cui entri, per un mese
Portare un palloncino legato al polso per una settimana
Dichiarare amore eterno a una statua, in piazza
Fare lo spogliarello del cappotto e della sciarpa sul tram
Andare a una riunione con un baffo disegnato
Far votare al pubblico la tua acconciatura
Chiamare «amore» ogni barista per una settimana
Ballare a ogni semaforo rosso per un mese
Usare un ombrellino da cocktail come unico ombrello per un autunno
Raccontare una barzelletta pessima a teatro, sul palco
Pubblicare ogni giorno un video in cui canti sotto la doccia, solo audio
Fare un corso di clown e il saggio davanti ai colleghi
Portare lo zaino a forma di coniglio per sei mesi
Mandare un vocale cantato a tutti i tuoi contatti
Ringraziare la giuria ogni volta che ricevi un complimento
Farti fare il ritratto brutto da un artista e appenderlo in salotto
Entrare in ogni negozio dicendo «eccomi, sono arrivato»
Fare la verticale contro il muro nell'atrio dell'ufficio
# Rinunce
Un mese senza telefono
Un anno senza dolci
Un anno senza pizza
Un mese senza caffè
Un anno senza social
Sei mesi senza serie tv
Un anno senza carne
Un anno senza pasta
Un mese senza parlare dopo le nove di sera
Un anno senza aria condizionata né ventilatore
Un inverno senza riscaldamento in camera
Tre mesi senza musica
Un anno senza comprare vestiti
Un anno senza mare
Un mese senza specchi
Un anno senza alcol
Un mese a letto alle nove
Un anno di sveglia alle cinque
Sei mesi senza macchina
Un anno senza vedere partite
Un mese senza divano
Un anno senza patatine
Un anno senza bere altro che acqua
Un mese senza lamentarti mai
Tre mesi senza ordinare cibo a casa
Un mese senza cuscino
Un anno senza cioccolato
Un anno senza formaggio
Sei mesi senza pane
Un anno senza gelato
Un mese senza sale
Un mese senza doccia calda
Un anno senza cinema
Tre mesi senza messaggi vocali
Un anno senza foto
Un mese senza orologio
Un anno senza aperitivi
Un'estate senza spiaggia
Un anno senza sushi
Sei mesi senza jeans
Un mese senza sedersi a tavola
Un anno senza regali
Un mese senza dire «io»
Un anno senza videogiochi
Un mese senza posate
Un anno senza Natale, compleanno compreso
Un mese senza ascensori né scale mobili
Un anno senza navigatore
Tre mesi senza nessun tipo di snack
# Fatica
Correre una maratona fra sei mesi
Salire a piedi i mille gradini di una torre ogni giorno per un mese
Pulire la casa dei vicini per un mese
Lavare i piatti di un ristorante per una settimana
Raccogliere le olive per tutto ottobre
Tradurre a mano un libro di cinquecento pagine
Imparare il cinese in un anno
Fare il turno di notte in un panificio per un mese
Badare a dieci cani per una settimana
Fare il babysitter a tre gemelli per un weekend
Montare venti armadi in due giorni
Spalare la neve di un paese intero
Imparare a memoria cento poesie
Attraversare l'Italia in bicicletta
Camminare da casa tua fino a Roma
Fare il cameriere a un matrimonio di cinquecento persone
Contare i chicchi di un chilo di riso
Dipingere una nave
Fare tremila flessioni in un mese
Portare la spesa a tutto il condominio per un anno
Studiare di nuovo per la maturità e rifarla
Trascrivere un anno di riunioni
Annaffiare a mano un campo da calcio per tutta l'estate
Stare in piedi una giornata intera
Costruire un muretto a secco da solo
Fare il giro d'Italia a piedi
Vendemmiare per un mese intero
Mungere cento mucche ogni mattina per una settimana
Cucire a mano un vestito da sposa
Imparare a suonare il violino in tre mesi
Fare un puzzle da diecimila pezzi tutto bianco
Verniciare una staccionata lunga un chilometro
Impastare cento pizze in una sera
Portare a spasso il cane del vicino ogni mattina alle sei per un anno
Traslocare tre amici nello stesso weekend
Scalare lo stesso monte ogni domenica per un anno
Raccogliere i coriandoli dopo il Carnevale di Viareggio
Svuotare una piscina con un secchio
Scrivere a mano mille cartoline
Fare il lavapiatti in crociera per un mese
Imparare a camminare sui trampoli
Montare e smontare un tendone da circo
Ordinare per colore tutti i bottoni di una merceria
Fare la guardia notturna a un campo di zucche
Tenere un diario ogni giorno per dieci anni
Fare la traversata di un lago a nuoto
# Persone
Cenare ogni domenica per un anno col tuo ex
Vivere un mese coi tuoi suoceri
Prestare la macchina a un neopatentato per una settimana
Condividere il letto con uno sconosciuto che russa, in treno
Far decidere tutto all'altra persona per un mese
Fare una settimana di vacanza col tuo capo
Lasciare che l'altro risponda ai tuoi messaggi per un giorno
Fare da testimone a una persona che non sopporti
Passare il Natale con una famiglia sconosciuta
Chiedere scusa a chi ti ha fatto arrabbiare di più
Dare ragione a tutti per una settimana
Ospitare un lontano cugino per sei mesi
Raccontare a tutti il tuo segreto più innocuo
Chiamare un vecchio amico che non senti da dieci anni
Fare amicizia col vicino più antipatico
Sederti accanto a chi parla sempre, per un volo di dodici ore
Organizzare una riunione dei compagni delle medie
Fare un mese senza vedere l'altra persona
Dire la verità a ogni domanda per un giorno
Farti scegliere le vacanze da tua suocera
Lasciare il telefono sbloccato a tua madre per un'ora
Fare coppia a carte con la persona peggiore del mondo
Insegnare a guidare a un parente ansioso
Passare un weekend con tutti i tuoi ex insieme
Fare un corso di ballo con la suocera
Dividere la stanza con un batterista che si esercita
Dire sì a ogni invito per un mese
Fare da autista ai cugini per tutta l'estate
Ascoltare tutte le storie militari di uno zio, senza interrompere
Andare in vacanza con tre bambini non tuoi
Fare il giudice in un litigio di condominio
Ospitare una comitiva di trenta turisti a pranzo
Pranzare ogni giorno per un mese col collega che non sopporti
Fare da segretario a un attore capriccioso per una settimana
Lasciare che tua nonna scelga la tua foto del profilo
Farti fare un oroscopo sincero da un ex
Chiedere consiglio d'amore a tuo padre, davanti a tutti
Fare un viaggio di dieci ore con un neonato che piange
Passare Capodanno a casa del capo
Leggere le tue chat di coppia a un gruppo di amici
Prestare casa per una festa di diciottenni
Scrivere una recensione sincera a ogni parente
Accettare ogni consiglio non richiesto per un mese
Cambiare vita con il vicino per una settimana
Farti accompagnare ovunque da una guida turistica per un mese
# Per sempre
Cambiare nome e chiamarti Ermenegildo
Non tornare mai più al mare
Non vedere mai più la neve
Rinunciare per sempre al cioccolato
Avere sempre i piedi freddi
Avere per sempre un sassolino nella scarpa
Sentire sempre una canzoncina in testa
Avere le unghie sempre blu
Portare per sempre lo stesso colore
Dormire per sempre senza cuscino
Non sentire più nessun profumo
Vivere per sempre in una città dove non conosci nessuno
Vivere per sempre in un paese di cento abitanti
Lavorare per sempre di notte
Avere per sempre venti minuti di ritardo
Mangiare per sempre lo stesso pranzo
Rinunciare per sempre a guidare
Non poter più usare le emoji
Starnutire ogni volta che ridi
Avere una risata imbarazzante
Sognare ogni notte di essere a scuola
Dover cantare prima di ogni pasto
Non poter più mangiare fuori casa
Avere sempre un piccione che ti segue
Avere sempre un calzino bagnato
Non sapere mai che ora è
Sentire sempre odore di fritto
Vedere tutto in bianco e nero
Avere sempre un ciuffo che non sta giù
Non poter mai scegliere il film
Arrivare sempre con un'ora di anticipo
Ballare ogni volta che senti il tuo nome
Avere la voce di un cartone animato
Perdere sempre a sasso, carta e forbici
Non poter più leggere un finale
Trovare sempre un solo guanto
Vivere per sempre senza finestre in camera
Avere sempre la batteria al dieci per cento
Dover ridere a ogni battuta, anche brutta
Dormire per sempre solo quattro ore, ma bene
Avere sempre i capelli bagnati
Portare per sempre un cappello
Avere sempre sete dopo mangiato
Non poter più dire bugie, nemmeno per gentilezza
Dimenticare ogni giorno dove hai parcheggiato
Avere per sempre la stessa età, ma anche gli stessi vestiti
Dover sempre salire le scale a due a due
Vivere per sempre in un camper
`.trim().split('\n').reduce((a, r) => { if (r[0] === '#') a.gr.push(r.slice(2)); else a.push({ k: r, g: a.gr.length - 1 }); return a; }, Object.assign([], { gr: [] }));
const OFF9 = `
Un caffè pagato|Un cornetto caldo|Una pacca sulla spalla|Un cioccolatino|Un gelato a due gusti|Un biglietto del bus|Una penna nuova|Un pacchetto di patatine|Una canzone dedicata|Un succo di frutta|Una rosa|Un cruciverba già iniziato
Una pizza offerta|Un libro a scelta|Un paio di calzini bellissimi|Venti euro|Una cena da asporto|Una pianta grassa|Due biglietti del cinema|Una maglietta|Una colazione in hotel|Un massaggio di dieci minuti|Una torta intera|Una bottiglia di vino buono
Cento euro|Un giorno di ferie|Una giornata alle terme|Un paio di scarpe a scelta|Una cena di pesce per due|Un concerto in prima fila|Un mese di colazioni al bar|Un orologio carino|Un corso a scelta|Un'aspirapolvere nuova|Una giacca firmata|Un'ora di elicottero
Cinquecento euro|Un weekend a Parigi|Una bicicletta nuova|Una settimana di ferie|Un anno di pizza gratis|Un telefono nuovo|Un anno di cinema gratis|Una televisione enorme|Un volo per dove vuoi|Un materasso da re|La spesa pagata per tre mesi|Una console con venti giochi
Duemila euro|Una settimana alle Maldive|Un anno senza bollette|Un viaggio in Giappone|Una cucina nuova|Uno scooter|Un cuoco a casa per un mese|Un guardaroba nuovo|Un anno di pulizie pagate|Una crociera|Un viaggio a New York|Sei mesi di benzina
Diecimila euro|Una macchina nuova|Un mese di vacanza pagato|Un anno di affitto|Un giro del mondo breve|Un anno di ristoranti gratis|Una barca piccola|Un'estate intera al mare|Tre mesi senza lavorare|Un gioiello importante|Un anno di voli gratis|Una casa ristrutturata
Cinquantamila euro|Un anno intero senza lavorare|Una casa in montagna|Un camper attrezzato|Un autista per cinque anni|Un'auto sportiva|Un viaggio al mese per due anni|Una vigna|Un cuoco per cinque anni|Un appartamento al mare|Una piccola pizzeria tutta tua|Un trullo ristrutturato
Mezzo milione di euro|Una villa con piscina|La pensione da domani|Uno stipendio doppio per sempre|Un attico in centro|Uno yacht con equipaggio|Una casa in tre città|Un ristorante col tuo nome|Un albergo sul lago|Viaggi gratis per sempre|Un castello piccolo|Un maggiordomo a vita
Dieci milioni di euro|Un'isola tutta tua|Un castello con il drago finto|Un aereo privato|Una squadra di calcio|Non lavorare mai più|Un film sulla tua vita|Una città col tuo nome|Un viaggio nello spazio|Una villa in ogni continente|Un quadro di Leonardo|Un desiderio esaudito al mese
`.trim().split('\n').map(r => r.split('|'));
