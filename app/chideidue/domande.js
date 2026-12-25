const CHI=`si addormenta per primo davanti a un film
perde più spesso le chiavi
manda più messaggi vocali lunghissimi
ruba le patatine dal piatto dell'altra persona
arriva più spesso in ritardo
canta meglio sotto la doccia
piange più facilmente davanti a un film
sceglie sempre il posto dove si mangia
legge le istruzioni prima di montare un mobile
si perde anche con la mappa in mano
compra cose che poi non usa mai
parla con gli animali come se rispondessero
è più bravo a tenere un segreto
fa le valigie all'ultimo minuto
porta in vacanza troppi vestiti
si ricorda tutti i compleanni
chiede scusa per primo dopo una litigata
vince più spesso le discussioni
si arrabbia di più quando perde a un gioco
ha imbrogliato almeno una volta giocando
spende di più per il cibo
mangia il dolce prima del salato, se può
finisce l'ultima fetta senza chiedere
fa la spesa con la fame e torna con di tutto
sa cucinare con quello che resta in frigo
ha bruciato più pentole
beve più caffè
è più mattiniero
rimanda la sveglia più volte
occupa più spazio nel letto
ruba le coperte di notte
russa, anche se dice di no
parla nel sonno
ha sempre i piedi freddi
accende il riscaldamento per primo
apre la finestra anche d'inverno
lascia le luci accese
lascia i cassetti aperti
trova sempre tutto quello che si è perso
dice di essere quasi pronto e non lo è
sta più tempo in bagno
si guarda allo specchio più spesso
cambia più spesso idea su cosa mettersi
fa più foto
odia di più farsi fotografare
passa più tempo al telefono
risponde ai messaggi dopo giorni
legge un messaggio e si dimentica di rispondere
ha più schede aperte nel telefono
si ricorda le parole di tutte le canzoni
balla per primo a una festa
fa amicizia con chiunque in coda
parla di più quando c'è gente
preferirebbe restare a casa il sabato sera
organizza le uscite con gli amici
inventa scuse per non uscire
va via per ultimo dalle feste
farebbe amicizia col cane invece che con gli invitati
racconta meglio le storie
allunga un po' le storie quando le racconta
ride delle proprie battute
fa le battute peggiori
ride nei momenti sbagliati
sa fare meglio le imitazioni
si commuove ai matrimoni
è più romantico
ha fatto il primo passo
si è innamorato per primo
fa i regali più belli
non riesce a tenere nascosto un regalo
scarta i regali strappando la carta
conserva tutti i biglietti e i ricordi
si dimentica gli anniversari
è più geloso, ma non lo ammette
dà più abbracci
chiede più spesso un massaggio
tiene il broncio più a lungo
ha più pazienza
perde la pazienza col computer
urla alla televisione
guida meglio
trova parcheggio più in fretta
frena anche dal sedile del passeggero
si ferma a chiedere indicazioni
sbaglia strada e non lo dice
avrebbe più paura in un film dell'orrore
affronta il ragno in bagno
scappa davanti a una vespa
sopravvivrebbe più a lungo su un'isola deserta
accenderebbe il fuoco in campeggio
si lamenterebbe per primo in campeggio
sopporta meglio il dolore
si crede in fin di vita con il raffreddore
va dal medico senza farsi pregare
cerca i sintomi su internet
fa più sport
si iscrive in palestra e non ci va
farebbe le scale quando c'è l'ascensore
corre per prendere l'autobus
nuota meglio
si butta per primo nell'acqua fredda
si scotta sempre al sole
costruirebbe un castello di sabbia da adulto
sa aggiustare le cose in casa
chiama qualcuno per aggiustare le cose in casa
rompe più bicchieri
stira meglio
non ha mai capito come si divide il bucato
fa sparire i calzini
piega le magliette in modo perfetto
accumula vestiti sulla sedia
butta via le cose con più facilità
non butta via niente
tiene in ordine i documenti
legge il contratto prima di firmare
tiene d'occhio i soldi
presterebbe soldi a chiunque
giocherebbe tutto su un numero
vincerebbe a un quiz in televisione
andrebbe in televisione anche solo per fare ciao
diventerebbe famoso per sbaglio
scriverebbe un libro
sarebbe un ottimo detective
si tradirebbe subito durante un interrogatorio
pianificherebbe il colpo perfetto
si farebbe scoprire perché ride
sarebbe un pessimo agente segreto
guiderebbe un'astronave senza leggere il manuale
farebbe amicizia con gli extraterrestri
sopravvivrebbe a un'invasione di zombie
si nasconderebbe meglio a nascondino
scenderebbe ancora oggi da uno scivolo
adotterebbe tutti i cani del canile
darebbe un nome a una pianta
fa morire le piante
mollerebbe tutto per vivere in campagna
partirebbe domani senza sapere per dove
pianifica il viaggio ora per ora
imparerebbe prima una lingua nuova
parla a gesti all'estero e si fa capire
ordina il piatto più strano del menù
ordina sempre la stessa cosa
vuole assaggiare dal piatto dell'altra persona
mette troppo sale
mangia più piccante
mangia più in fretta
si macchia sempre mangiando
farebbe colazione a qualsiasi ora
sa preparare il caffè migliore
sceglie il film e poi dorme
guarda una puntata di nascosto senza aspettare
indovina il finale dei film
fa domande durante il film
rilegge lo stesso libro più volte
sa più cose inutili
si ricorda che cosa è successo il primo appuntamento
ha sempre ragione, secondo sé
è più testardo
sa farsi perdonare meglio
prende le decisioni importanti
non sa scegliere cosa mangiare
fa più complimenti
non sa ricevere un complimento
crede di più all'oroscopo
è più superstizioso
parlerebbe con un fantasma
farebbe amicizia col vicino antipatico
lascerebbe una recensione arrabbiata
restituirebbe un portafoglio pieno
si mette a cantare al supermercato
inventa soprannomi
fa le voci agli animali
è rimasto più bambino`.split('\n');
/* preferiresti: A|B */
const PRE=`Vedere il futuro per un minuto|Rivivere un giorno del passato
Volare, ma piano|Essere invisibile, ma solo al buio
Mare tutto l'anno|Montagna tutto l'anno
Colazione a letto ogni giorno|Cena fuori ogni sera
Rinunciare al formaggio|Rinunciare al cioccolato
Vivere senza musica|Vivere senza film
Una casa enorme e lontana|Una casa minuscola in centro
Sapere tutte le lingue|Suonare tutti gli strumenti
Parlare con gli animali|Parlare con le piante
Fare una settimana senza telefono|Fare una settimana senza letto
Essere sempre in anticipo di un'ora|Essere sempre in ritardo di dieci minuti
Un viaggio nello spazio|Un viaggio in fondo al mare
Mangiare solo pizza per un mese|Mangiare solo gelato per una settimana
Una giornata con chi ti ha preceduto di cent'anni|Una giornata con chi verrà tra cent'anni
Avere un cuoco in casa|Avere chi pulisce la casa
Dire sempre quello che pensi|Non poter mai dire di no
Un milione tutto per te|Tre milioni da dividere con dieci persone care
Un elefante grande come un gatto|Un gatto grande come un elefante
Ridere quando sei triste|Piangere quando sei felice
Caldo da non dormire|Freddo da non uscire
Ballare davanti a tutti|Cantare davanti a tutti
Un matrimonio con trecento persone|Un matrimonio in due sulla spiaggia
Leggere nel pensiero|Non farti mai leggere nel pensiero
Cancellare una figuraccia|Rivivere una vittoria
Dormire in tenda|Dormire in aeroporto
Un tatuaggio scelto dall'altra persona|Un taglio di capelli scelto dall'altra persona
Una cena in silenzio|Una cena cantando ogni frase
Fare un film da protagonista|Scrivere il film
Un robot che cucina|Un robot che guida
Un anno di vacanza senza soldi|Un anno di lavoro strapagato
Combattere una papera gigante|Combattere cento papere piccole
Tornare a scuola per un giorno|Andare in pensione per un mese
Sempre pioggia leggera|Sempre vento forte
Avere tre braccia|Avere tre occhi
Una sorpresa organizzata per te|Organizzare una sorpresa
Un cane pigro|Un gatto affettuoso
Vivere in un castello freddo|Vivere in una barca calda
Fare il bagno nel latte|Fare il bagno nello spumante
Correre una maratona|Non dormire per due giorni
Trovare un tesoro|Trovare la risposta a una domanda
Un superpotere inutile|Un difetto spettacolare
Perdere tutte le foto|Perdere tutti i messaggi
Rifare il primo appuntamento|Saltare a quando saremo vecchi
Mangiare un insetto fritto|Bere un frullato di verdure misteriose
Una stanza piena di libri|Una stanza piena di giochi
Stare sulle montagne russe per un'ora|Fare tre ore di coda
La fama, con tutti che ti guardano|I soldi, senza che nessuno ti conosca
Un pic-nic sotto la pioggia|Una cena romantica con la febbre
Sapere come finisce ogni film|Non ricordare nessun film
Un anno a Tokyo|Un anno in un faro
Fare lo stesso sogno ogni notte|Non sognare mai
Avere la voce di un cartone animato|Avere la risata di un cavallo
Litigare e fare pace subito|Non litigare, ma tenersi il broncio
Regalo utile|Regalo inutile e bellissimo
Sabato sera sul divano|Sabato sera a ballare
Tornare all'infanzia per un giorno|Essere un animale per un giorno
Dolce appena sveglio|Salato appena sveglio
Imparare a fare il pane|Imparare a fare i cocktail
Guidare sempre tu|Non guidare mai più
Un bacio al cinema|Un bacio sotto la neve
Una lettera scritta a mano|Una canzone dedicata
Viaggio in treno di tre giorni|Volo di sedici ore
Un orto|Una piscina
Una settimana senza parlare|Una settimana senza sederti
Incontrare un dinosauro|Incontrare un extraterrestre
Festa a sorpresa|Nessuna festa, solo noi due
Un letto enorme|Una vasca enorme
Mangiare con le mani per sempre|Mangiare solo zuppe per sempre
Vedere l'aurora boreale|Vedere un'eruzione da vicino
Un piccolo ristorante tutto tuo|Una piccola libreria tutta tua`.split('\n');
/* quanto mi conosci: domanda|quattro risposte */
const CON=`La mia colazione ideale|Dolce|Salata|Solo caffè|Non la faccio
Se sono triste vorrei|Un abbraccio|Stare per conto mio|Parlarne|Mangiare qualcosa
La stagione che preferisco|Primavera|Estate|Autunno|Inverno
Il momento della giornata in cui funziono meglio|Mattina presto|Tarda mattina|Pomeriggio|Notte
In vacanza cerco soprattutto|Riposo|Cose da vedere|Buon cibo|Avventura
Il superpotere che sceglierei|Volare|Invisibilità|Leggere nel pensiero|Fermare il tempo
Quando litigo di solito|Alzo la voce|Mi chiudo nel silenzio|Faccio battute|Esco dalla stanza
Il regalo che mi farebbe più felice|Un viaggio|Un oggetto|Una cena|Una lettera
La paura che mi somiglia di più|Altezza|Buio|Insetti|Parlare in pubblico
Il film che scelgo stasera|Commedia|Giallo|Fantascienza|Romantico
Se vinco alla lotteria, per prima cosa|Una casa|Un viaggio|Smetto di lavorare|Lo tengo segreto
Lo spuntino di mezzanotte|Formaggio|Biscotti|Avanzi freddi|Frutta
Il posto dove mi rilasso di più|Divano|Doccia|All'aperto|Macchina
Il gusto di gelato che prendo quasi sempre|Cioccolato|Pistacchio|Frutta|Crema
La faccenda che odio di più|Piatti|Stirare|Bagno|Spolverare
Che cosa guardo per prima in una persona|Occhi|Sorriso|Mani|Come parla
Quanto mi serve per prepararmi|Cinque minuti|Un quarto d'ora|Mezz'ora|Meglio non dirlo
Il mio difetto più grande|Testardaggine|Disordine|Impazienza|Gelosia
Alla festa mi trovate|A ballare|Vicino al cibo|A chiacchierare|Già a casa
L'animale che mi somiglia|Gatto|Cane|Orso|Volpe
La pizza che ordino|Margherita|Diavola|Con le verdure|Ogni volta diversa
Se potessi vivere altrove|Grande città|Al mare|In montagna|In campagna
Il messaggio che mando più spesso|Vocali|Testi lunghi|Una parola|Faccine
Che cosa salvo dall'incendio, dopo le persone|Telefono|Foto|Documenti|Una cosa sciocca
La materia in cui andavo meglio|Matematica|Italiano|Ginnastica|Ricreazione
Il mio rapporto con le sorprese|Le adoro|Le sospetto sempre|Mi agitano|Meglio di no
La bevanda della serata|Vino|Birra|Cocktail|Qualcosa senza alcol
Il complimento che preferisco ricevere|Sei divertente|Hai buon gusto|Sei gentile|Che begli occhi
In macchina sono|Chi guida|Chi mette la musica|Chi dorme|Chi commenta la guida
Quanto spesso controllo il telefono|Sempre|Ogni tanto|Quando squilla|Lo perdo
Il primo pensiero al mattino|Ancora cinque minuti|Che ore sono|Caffè|Che cosa devo fare oggi
Il programma perfetto per la domenica|Dormire|Pranzo lungo|Gita|Serie tutto il giorno
Quando perdo a un gioco|Chiedo la rivincita|Do la colpa alla fortuna|Fingo indifferenza|Rido
La cosa che compro senza pensarci|Cibo|Vestiti|Cose per la casa|Aggeggi elettronici
Il mio piatto della felicità|Pasta|Carne|Pesce|Dolce
A chi telefono per una buona notizia, dopo di te|Mamma o papà|Un amico|Un fratello o una sorella|Nessuno, aspetto
Il mestiere che farei per un giorno|Cucinare|Pilotare aerei|Recitare|Curare animali
La parola che mi descrive|Curiosità|Calma|Energia|Dolcezza
Che cosa mi dà più fastidio|I ritardi|Il rumore|Il disordine|La gente che spinge
Quando ho freddo|Coperta|Tè caldo|Mi avvicino a te|Mi lamento
L'epoca in cui farei un giro|Antica Roma|Medioevo|Anni Sessanta|Il futuro
Il mio modo di dire ti voglio bene|A parole|Coi gesti|Cucinando|Prendendo in giro
Il ballo che oserei|Lento|Latino|Salti senza regole|Nessuno
Se ho un'ora libera all'improvviso|Dormo|Esco|Telefono in mano|Sistemo qualcosa
La cosa di me che cambierei|Il sonno|La memoria|La pazienza|Niente, vado bene così
Il souvenir che riporto da un viaggio|Calamita|Cibo|Foto|Niente
L'odore che preferisco|Pane appena fatto|Mare|Pioggia|Pulito
Quando un film fa piangere|Piango|Mi trattengo|Guardo se piangi tu|Cambio canale
Il numero giusto di cuscini|Uno|Due|Tre|Una montagna
Il mio posto al cinema|In fondo|In mezzo|Davanti|Vicino all'uscita
Come affronto un problema|Subito|Domani|Chiedo consiglio|Faccio una lista
La musica in casa|Sempre accesa|Solo quando cucino|Con le cuffie|Meglio il silenzio
Il cibo che non condivido volentieri|Patatine|Dolce|Pizza|Condivido tutto
La gita che propongo|Museo|Terme|Trekking|Mercatino
Il mio rapporto con l'orologio|Puntuale|Sempre in anticipo|Sempre in ritardo|Quale orologio?
Il ricordo che rivivrei|Un viaggio|Una festa|Un giorno qualunque con te|L'infanzia
In un film dell'orrore io|Esco di scena subito|Mi salvo|Faccio il mostro|Non entro in quella casa
La mossa per farmi perdonare|Un dolce|Un biglietto|Una battuta|Aspetto che passi
Che cosa metto in valigia per prima|Caricabatterie|Vestiti|Medicine|Un libro
Il posto in cui mi perdo più volentieri|Libreria|Supermercato|Negozio di vestiti|Bosco`.split('\n').map(r=>r.split('|'));
