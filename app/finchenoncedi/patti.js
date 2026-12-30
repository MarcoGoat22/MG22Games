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
