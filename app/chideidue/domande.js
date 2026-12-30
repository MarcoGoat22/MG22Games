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
/* aggiunte del 31/12 */
CHI.push(...`risponde al telefono con una voce diversa
sa a memoria il numero della pizzeria
si perde dentro un centro commerciale
fa la fila sbagliata al supermercato
sceglie sempre la cassa più lenta
torna a casa a controllare il gas
chiude la porta e poi controlla di averla chiusa
parla ad alta voce mentre pensa
canta la parola sbagliata di una canzone, sicurissimo
fa finta di aver capito
annuisce senza ascoltare
interrompe le storie a metà
rovina i finali
dice «te l'avevo detto»
si ricorda le cose dette tre anni fa
tiene lo scontrino di tutto
compra il regalo la sera prima
nasconde i dolci
mangia il cioccolato e lascia la carta vuota
lascia un sorso di latte nella bottiglia
beve dalla bottiglia
finisce la carta igienica e non la cambia
mette il rotolo dalla parte sbagliata
usa più asciugamani
allaga il bagno
canta quando è nervoso
ride quando lo sgridano
diventa rosso più facilmente
balbetta quando dice una bugia
direbbe tutto dopo due bicchieri
si addormenta in treno sulla spalla di uno sconosciuto
dormirebbe durante un temporale
si sveglia al primo rumore
si sveglia con i capelli peggiori
parla di lavoro anche a cena
controllerebbe la posta in viaggio di nozze
lascerebbe il lavoro per aprire un chiosco
aprirebbe un ristorante senza saper cucinare
sarebbe il capo più severo
sarebbe il capo più amato
verrebbe eletto sindaco
farebbe una rivoluzione per il parcheggio
litigherebbe con l'arbitro
tifa più forte
piange per una partita
si taglia i capelli da solo
cambierebbe colore di capelli domani
metterebbe una parrucca per scommessa
porta il pigiama fino a mezzogiorno
esce in ciabatte
si veste sempre di nero
indossa due calzini diversi senza accorgersene
ha più cose nelle tasche
ha la borsa più pesante
porta sempre un ombrello
non porta mai l'ombrello e poi si lamenta
guarda il meteo dieci volte
ha sempre caldo
ha sempre freddo
suda freddo in aereo
applaude all'atterraggio
si siede sul sedile assegnato a un altro
fa il biglietto all'ultimo
corre in stazione con la valigia aperta
si dimentica il caricabatterie
arriva in albergo e si butta sul letto
smonta la camera d'albergo per cercare gli spiccioli
porta via le saponette dell'albergo
ruba i posti migliori in spiaggia
seppellirebbe l'altra persona nella sabbia
gonfia il materassino fino a svenire
ha paura delle meduse
griderebbe «squalo» per scherzo
raccoglie conchiglie e sassi
fa amicizia con i gatti randagi
porterebbe a casa un piccione ferito
parla ai cani come ai bambini
parla ai bambini come agli adulti
sarebbe un genitore severo
sarebbe il nonno più divertente
farebbe i compiti dei nipoti
costruirebbe una casa sull'albero
vincerebbe a una gara di torte in faccia
mangerebbe un insetto per cento euro
mangerebbe un peperoncino per orgoglio
finisce sempre il piatto degli altri
ordina e poi vuole quello dell'altra persona
manda indietro un piatto al ristorante
lascia la mancia più alta
divide il conto al centesimo
paga di nascosto
dimentica il portafoglio più spesso
trova monete per terra
vince ai gratta e vinci
giocherebbe a carte fino all'alba
nasconde le carte
cambia le regole mentre gioca
legge le regole ad alta voce, tutte
rovescia il tavolo quando perde
fa vincere i bambini
non fa vincere neanche i bambini
sarebbe più bravo in una stanza chiusa a chiave da cui uscire
risolverebbe un delitto prima della polizia
verrebbe arrestato per sbaglio
farebbe amicizia in prigione
scapperebbe con un cucchiaio
sopravvivrebbe con uno zainetto e basta
morirebbe di fame davanti a un frigo pieno
brucia l'acqua
sa piegare un lenzuolo con gli angoli
infila il copripiumone e ci resta dentro
monta un mobile e gli avanzano le viti
pianta il chiodo storto e dice che è dritto
appende un quadro dopo un anno
compra piante e le chiama per nome
ha più candele
compra cuscini di nascosto
vorrebbe più cuscini sul letto
fa il letto anche se nessuno lo vedrà
lascia i bicchieri in giro
trova i suoi stessi bicchieri e si stupisce
lascia le chiavi nella porta
sbatte il mignolo contro il comodino
dice più parolacce
si inventa le parole
sbaglia i proverbi
parla un'altra lingua dopo un bicchiere
imita meglio l'altra persona
fa le facce nelle foto serie
chiude gli occhi in tutte le foto
ha la foto della patente peggiore
rifà la foto venti volte
mette un filtro a tutto
guarda le proprie foto vecchie e si commuove
scrive messaggi lunghi come temi
risponde solo «ok»
usa più faccine
manda la foto del piatto prima di mangiare
guarda video fino alle due di notte
sa tutto dei vicini
spierebbe dalla tapparella
conosce per nome il barista
chiede lo sconto
si vergogna quando l'altra persona chiede lo sconto
compra online di notte
restituirebbe tutto il giorno dopo
prova un vestito e lo compra senza guardare il prezzo
esce per comprare una cosa e ne compra sette
dimentica l'unica cosa che doveva comprare
finge di non vedere un conoscente
saluta tutti, anche chi non conosce
non ricorda i nomi e improvvisa
presenta male le persone tra loro
fa il discorso ai matrimoni
prende il bouquet al volo
si butta in pista appena parte la musica
conosce i balli di gruppo
balla da fermo
canterebbe al karaoke senza farsi pregare
piange al saggio di uno sconosciuto
si emoziona con le pubblicità
crede a tutto quello che legge
smonta tutte le teorie
fa domande a cui nessuno sa rispondere
risponde a domande che nessuno ha fatto
direbbe di sì a un viaggio nello spazio
comprerebbe un castello diroccato
sposerebbe l'altra persona a Las Vegas
rifarebbe tutto da capo, uguale
ha pensato per primo «con questa persona ci resto»
scrive la lettera d'amore più bella
nasconderebbe un biglietto nella tasca dell'altra persona
si ricorda com'era vestita l'altra persona al primo incontro
dà il bacio della buonanotte anche quando è arrabbiato
non riesce a restare arrabbiato più di un'ora
fa ridere l'altra persona per fare pace
vuole l'ultima parola e se la prende
tiene l'altra persona per mano quando attraversa
si preoccupa se l'altra persona non risponde
manda «sei arrivato?» prima
aspetta alzato
prepara la borsa dell'acqua calda
ruba il cuscino migliore
occupa tutto il divano
tiene il telecomando in ostaggio
sceglie la musica in macchina
abbassa la radio per vedere meglio la strada
parla con il navigatore
suona il clacson più spesso
fa retromarcia con l'aiuto di tutto il quartiere
lava la macchina
tiene la macchina come una cantina
si ferma a ogni autogrill
deve andare in bagno appena si parte
dice «siamo quasi arrivati» quando non è vero`.split('\n'));
PRE.push(...`Sapere sempre che ore sono|Sapere sempre dov'è il nord
Avere il mare sotto casa|Avere una pasticceria sotto casa
Vivere cent'anni fa|Vivere tra cent'anni
Poter fermare il tempo|Poterlo riavvolgere di dieci secondi
Non dover più dormire|Non dover più mangiare
Una memoria perfetta|Dimenticare quello che vuoi
Trovare sempre parcheggio|Non fare mai la fila
Una valigia che si fa da sola|Una casa che si pulisce da sola
Volo in ritardo di sei ore|Valigia persa per sei giorni
Una notte in un castello infestato|Una notte in un supermercato chiuso
Cenare con un re|Cenare con un pirata
Una torta alta come te|Una pizza larga come il letto
Solo dolce per una settimana|Solo salato per un anno
Rinunciare al pane|Rinunciare alla pasta
Rinunciare al caffè|Rinunciare al telefono prima di mezzogiorno
Rinunciare ai social|Rinunciare alle serie
Leggere un libro al giorno|Vedere un film al giorno
Un anno senza dolci|Un anno senza sale
Bere solo acqua|Mangiare solo freddo
Un gelato sotto la neve|Una zuppa bollente in spiaggia
Vestirsi eleganti ogni giorno|Stare in tuta per sempre
Le scarpe sempre bagnate|I pantaloni sempre stretti
Un cappello che canta|Delle scarpe che parlano
Capelli blu|Sopracciglia bionde
Avere una coda|Avere le antenne
Avere le ali ma piccole|Avere le branchie
Essere alto tre metri|Essere alto trenta centimetri
Starnutire coriandoli|Piangere spumante
Singhiozzo per un mese|Prurito al naso per un mese
Parlare solo in rima|Parlare solo cantando
Sussurrare sempre|Gridare sempre
Dire tutto quello che sogni|Sognare tutto quello che dici
Conoscere il tuo futuro|Conoscere il futuro degli altri
Scoprire un pianeta|Scoprire un'isola
Dare il nome a una stella|Dare il nome a un dolce
Essere famoso per una canzone|Essere famoso per una ricetta
Vincere un Oscar|Vincere una medaglia d'oro
Vincere a tennis|Vincere a scacchi
Correre come un ghepardo|Nuotare come un delfino
Saltare sopra una casa|Passare attraverso i muri
Un drago come animale domestico|Un unicorno come vicino di casa
Tre cani|Trenta pesci
Un pappagallo che ripete tutto|Un gatto che giudica tutto
Vivere su un albero|Vivere su una nave
Vivere in un faro|Vivere in una biblioteca
Una casa piena di piante|Una casa piena di musica
Una cucina enorme|Un bagno enorme
Un maggiordomo|Un autista
Una settimana in montagna senza riscaldamento|Una settimana in città senza ventilatore
Un viaggio con la tua famiglia|Un viaggio con la mia famiglia
Un viaggio senza valigia|Un viaggio senza meta
Partire stasera|Partire fra un mese, ma per il doppio dei giorni
Campeggio di lusso|Ostello pieno di gente simpatica
Nord Europa|Sud del mondo
Terme|Parco acquatico
Safari|Crociera
Aurora boreale|Mare tropicale
Un musical ogni sera|Una partita ogni sera
Un concerto in prima fila|Una cena con il cantante
Cucinare per venti persone|Lavare i piatti di venti persone
Montare un armadio|Imbiancare una stanza
Stirare per tre ore|Pulire il forno
Fare la spesa di sabato|Andare alle poste di lunedì
Un capo gentile e distratto|Un capo severo e giusto
Lavorare di notte|Lavorare la domenica
Lavorare quattro giorni lunghi|Lavorare sei giorni corti
Vincere una discussione|Finire la discussione prima
Dire ti amo ogni mattina|Dirlo solo una volta all'anno, ma in piazza
Un bacio ogni ora|Un abbraccio che dura un'ora
Un massaggio ogni sera|La colazione pronta ogni mattina
Una lettera d'amore di dieci pagine|Dieci bigliettini nascosti in casa
Un anello semplice|Un viaggio indimenticabile
Sposarsi domani|Sposarsi fra dieci anni con una festa enorme
Rivedere il nostro primo incontro da fuori|Vedere la nostra casa fra vent'anni
Che io sappia leggerti nel pensiero|Saper leggere il mio
Scambiarci i corpi per un giorno|Scambiarci i lavori per una settimana
Stesso guardaroba|Stesso telefono
Addormentarsi per primi|Svegliarsi per primi
Coperta in due|Una coperta a testa
Finestra aperta|Finestra chiusa
Il lato vicino al muro|Il lato vicino alla porta
Sapere quando qualcuno mente|Saper mentire benissimo
Fare una figuraccia davanti a mille persone|Farla davanti ai tuoi suoceri
Cadere in una fontana|Restare chiuso in ascensore
Dimenticare il compleanno di tua madre|Dimenticare il nostro anniversario
Perdere le chiavi di casa|Perdere il portafoglio
Mandare un messaggio al capo per sbaglio|Mandarlo al gruppo della famiglia
Avere sempre un sassolino nella scarpa|Avere sempre un capello in bocca
Una zanzara nella stanza|Un rubinetto che gocciola
Un vicino che suona la batteria|Un vicino che frigge a mezzanotte
Un film dell'orrore da soli|Un film noioso di cinque ore
Solo film in bianco e nero|Solo film muti
Conoscere il protagonista della tua serie preferita|Scriverne il finale
Vivere in un cartone animato|Vivere in un film romantico
Vivere in un videogioco|Vivere in un libro giallo
Essere il cattivo del film|Essere quello che muore per primo
Una macchina del tempo che va solo indietro|Una che va solo avanti
Incontrare te stesso da bambino|Incontrare te stesso a ottant'anni
Tornare a vent'anni sapendo tutto|Avere vent'anni in più di soldi
Una bacchetta magica che funziona a volte|Un cavallo che funziona sempre
Un tappeto volante lento|Una scopa volante scomoda
Un genio con un solo desiderio|Una fata con tre desideri piccoli
Una mappa del tesoro in cinese|Un tesoro senza mappa, da qualche parte in giardino
Un'isola tutta tua senza internet|Un attico in centro senza finestre
Pioggia di cioccolatini|Neve di zucchero filato
Un fiume di limonata|Una montagna di gelato
Combattere un granchio gigante|Combattere un'oca molto arrabbiata
Salvare il mondo senza che nessuno lo sappia|Prenderti il merito senza averlo fatto
Uscire tutte le sere|Non uscire mai la sera
Amici numerosi e chiassosi|Due amici per la vita
Una festa a tema|Una cena tranquilla
Ballare il tango|Ballare il rock and roll
Suonare il pianoforte|Suonare la batteria
Disegnare benissimo|Scrivere benissimo
Aggiustare tutto|Cucinare tutto
Essere molto simpatico|Essere molto affascinante
Arrivare primi e soli|Arrivare secondi e insieme
Una bugia dolce|Una verità scomoda
Una sorpresa brutta con una bella festa|Una bella notizia al momento sbagliato
Il lunedì senza lavoro|Il venerdì senza lavoro
Primavera eterna|Autunno eterno
Il Natale due volte all'anno|Il compleanno due volte all'anno
Tornare al mare dell'infanzia|Vedere un mare mai visto
Dormire sotto le stelle|Dormire sotto un acquario
Un treno di notte|Una nave di notte
Un picnic in cima a una montagna|Un picnic su una barca
Un temporale visto dal letto|Un tramonto visto dal tetto
Fare la foto perfetta|Vivere il momento senza foto
Conservare tutto|Buttare tutto
Cambiare casa ogni anno|Non cambiare casa mai più
Un robot che ti fa i complimenti|Un robot che ti dice la verità
Un anno con la stessa canzone in testa|Un anno con la stessa maglietta
Parlare con i morti famosi|Parlare con i neonati
Mangiare con le bacchette la minestra|Tagliare la bistecca col cucchiaio
Camminare sempre all'indietro|Saltellare sempre
Un letto a castello|Un'amaca
Sapere tutti i segreti del vicinato|Che nessuno sappia i tuoi
Un caffè perfetto al giorno|Caffè cattivo senza limiti
Mai più traffico|Mai più zanzare
Mai più sveglia|Mai più bollette
Ridere per un'ora di fila|Dormire dodici ore di fila
Un ballo in cucina|Una passeggiata di notte
Rifare la nostra prima vacanza|Fare quella dei nostri sogni
Tu cucini e io lavo|Io cucino e tu lavi
Una settimana di complimenti|Una settimana di coccole
Dire sempre la prima parola|Dire sempre l'ultima`.split('\n'));
CON.push(...`Al supermercato io|Seguo la lista|Mi perdo tra i dolci|Cerco le offerte|Aspetto in macchina
La mia temperatura ideale|Caldo d'estate|Fresco di montagna|Tiepido sempre|Neve e camino
Il mio spuntino al bar|Cornetto|Tramezzino|Patatine|Solo un caffè
Quando sono nervoso o nervosa|Mangio|Pulisco|Sto in silenzio|Parlo troppo
La mia parte preferita del viaggio|Prepararlo|La partenza|Stare lì|Tornare e raccontarlo
Se trovo un portafoglio|Lo riporto subito|Cerco il nome sui social|Lo do ai vigili|Prima conto i soldi
Il mio rapporto con la palestra|Costante|Mi iscrivo e sparisco|Solo a gennaio|Che cos'è?
Il mio dolce preferito|Tiramisù|Torta al cioccolato|Crostata|Qualcosa con la frutta
La serie che scelgo|Gialla|Che fa ridere|Drammatica|Di fantasia
Quando qualcuno mi fa una foto|Mi metto in posa|Faccio una smorfia|Scappo|Non me ne accorgo
La mia reazione a un complimento|Ringrazio|Arrossisco|Dico che non è vero|Ne chiedo un altro
Il lavoretto di casa che faccio volentieri|Cucinare|Aspirapolvere|Annaffiare|Nessuno
La mia idea di lusso|Una spa|Un ristorante stellato|Dormire fino a tardi|Un posto isolato
Al ristorante ordino|Il solito|Il piatto del giorno|Quello che prendi tu|Il più strano
Quando vedo un ragno|Lo porto fuori|Chiamo te|Urlo|Lo lascio vivere lì
Il mio film da pioggia|Romantico|Di avventura|Un cartone|Un classico
L'ora in cui divento insopportabile|Appena sveglio|Prima di pranzo|Alle sei di sera|Dopo mezzanotte
La mia grafia|Bella|Illeggibile|Tutta in stampatello|Scrivo solo al telefono
Il mio ricordo preferito d'infanzia|Le vacanze|I nonni|I giochi in strada|La scuola
Il gioco da tavolo che scelgo|Di strategia|Di parole|Di carte|Di bluff
Alla guida sono|Prudente|Veloce|Distratto|Meglio come passeggero
Il mio cibo da malato|Minestrina|Tè e biscotti|Riso in bianco|Quello che capita
Quando devo prendere una decisione|Ci penso giorni|Vado d'istinto|Chiedo a tutti|Lancio una moneta
La prima cosa che faccio in albergo|Provo il letto|Guardo il panorama|Controllo il bagno|Disfo la valigia
Il mio modo di festeggiare|Cena|Ballo|In pochi, a casa|Non festeggio
La cosa che rompo più spesso|Bicchieri|Telefoni|Ombrelli|Le regole
Il mio tipo di vacanza|Tutto organizzato|Zaino e via|Stesso posto ogni anno|Dove costa meno
La mia posizione per dormire|Di lato|A pancia in giù|A stella marina|Sul tuo cuscino
Se fossi una bevanda sarei|Caffè|Vino|Aranciata|Camomilla
Se fossi un mezzo sarei|Una bici|Un treno|Un aereo|Un trattore
Se fossi una stanza sarei|Cucina|Salotto|Camera|Terrazza
Se fossi un colore sarei|Rosso|Blu|Verde|Giallo
Se fossi un giorno sarei|Lunedì|Venerdì|Sabato|Domenica
Se fossi un formaggio sarei|Mozzarella|Gorgonzola|Parmigiano|Ricotta
Se fossi un tempo sarei|Sole pieno|Temporale|Nebbia|Vento leggero
Se fossi un film sarei|Una commedia|Un giallo|Un dramma|Un cartone
Il mio primo pensiero quando suona il citofono|Un pacco!|Chi sarà?|Non rispondo|È per te
La mia scusa preferita|Il traffico|Il telefono scarico|Mal di testa|Non ho visto l'ora
Il mio talento nascosto|Imito le voci|Trovo le cose|Ricordo le date|Dormo ovunque
La cosa più bella di una festa|Il cibo|La musica|La gente|Andare via
L'animale che vorrei|Un gatto|Un cane|Un pappagallo|Un maialino
Che cosa mi fa ridere di più|Le cadute|Le battute pessime|Le imitazioni|Tu
Il mio rapporto coi soldi|Risparmio|Spendo|Presto|Che fine hanno fatto?
Quando ricevo un messaggio vocale lungo|Lo ascolto tutto|Lo ascolto veloce|Rispondo a caso|Lo rimando
Il profumo che mi sta meglio|Fresco|Dolce|Di legno|Di sapone
La cosa che dimentico più spesso|Le chiavi|I nomi|Gli appuntamenti|Perché sono entrato qui
La mia merenda da piccolo o da piccola|Pane e cioccolata|Pizza|Frutta|Merendine
Il gioco che facevo di più da piccolo o da piccola|Nascondino|Costruzioni|Pallone|Videogiochi
La cosa che mi rilassa subito|Una doccia|Una passeggiata|La musica|Un abbraccio
Se potessi imparare una cosa in un minuto|Una lingua|Uno strumento|Un ballo|A cucinare bene
Quando arrivo a una festa dove non conosco nessuno|Mi presento a tutti|Cerco il cibo|Ti resto vicino|Me ne vado presto
La cosa che guardo prima di comprare|Il prezzo|Il colore|Le recensioni|Se mi piace, basta
In un gruppo di amici sono|Chi organizza|Chi fa ridere|Chi ascolta|Chi arriva tardi
Il mio rapporto col piccante|Lo amo|Un pizzico|Mai|Fingo che non bruci
La cosa più difficile da perdonare|Una bugia|Un ritardo|Una dimenticanza|L'ultima fetta mangiata
La mia fine serata ideale|Una serie|Due chiacchiere|Un dolce|A letto presto
Il mio posto a tavola|Vicino alla finestra|Vicino al frigo|A capotavola|Dove capita
La mia reazione alla prima neve|Esco subito|Guardo dalla finestra|Penso al freddo|Faccio una foto
Quando sento la mia canzone preferita|Canto|Ballo|Alzo il volume|Mi emoziono
Il mio modo di svegliarmi|Di scatto|Un pezzo alla volta|Di malumore|Cantando
La torta di compleanno perfetta|Panna e fragole|Cioccolato|Crema|Una pizza con le candeline
La prima cosa che faccio tornando a casa|Tolgo le scarpe|Apro il frigo|Mi butto sul divano|Ti saluto
Una cosa che porterei su un'isola deserta|Un coltello|Un libro|Una coperta|Te
Se vincessi un viaggio andrei|A nord|A sud|A est|A ovest
Il mestiere che non farei mai|Il dentista|Il politico|L'insegnante|Il becchino
Il film che ho visto più volte|Un cartone|Una commedia|Un film romantico|Un'avventura
Il mio rapporto col disordine|Non lo sopporto|È il mio ordine|Lo nascondo|Non lo vedo
Il messaggio che vorrei ricevere adesso|Hai vinto|Ti penso|È pronto|Domani è festa
Che cosa penso degli oroscopi|Ci credo|Solo se sono belli|Mai|Li leggo e nego
In una gara di cucina preparerei|Un primo|Un dolce|Una pizza|Una scusa
Il mio momento più romantico|La sera|All'alba|In viaggio|Quando meno te lo aspetti
La cosa più bella da fare in due|Cucinare|Viaggiare|Ridere|Stare in silenzio
Il mio regalo peggiore|Calzini|Una candela|Un libro già letto|Non lo confesso
Come ti saluto al telefono|Con un soprannome|Con «dimmi»|Con «amore»|Ogni volta diverso
Quanto resisto senza mangiare dolci|Un'ora|Un giorno|Una settimana|Per sempre
Quando mi annoio|Mangio|Disturbo te|Metto in ordine|Guardo il telefono
La mia temperatura della doccia|Bollente|Tiepida|Fredda|Cambia di continuo
La mia paura in aereo|Il decollo|Le turbolenze|Il vicino chiacchierone|Nessuna
Il mio numero di sveglie|Una|Tre|Dieci|Mi svegli tu
La cosa che mi emoziona sempre|I matrimoni|Gli animali|La musica|I tramonti
La parola che dico troppo|Allora|Praticamente|Boh|Scusa
La mia materia odiata|Matematica|Storia|Scienze|Educazione fisica
Il mio sport da divano|Calcio|Tennis|Motori|Nessuno
Il mio difetto a tavola|Mangio troppo in fretta|Parlo a bocca piena|Mi macchio|Rubo dal tuo piatto
Quando sbaglio strada|Lo ammetto|Dico che è una scorciatoia|Do la colpa al navigatore|Mi fermo a mangiare
La sorpresa che vorrei|Un viaggio|Una cena|Una festa|Una serata senza telefoni
Il mio rapporto con le foto|Ne faccio troppe|Le stampo|Mai abbastanza|Le perdo tutte
La mia idea di sabato pomeriggio|Giro in centro|Sport|Pisolino|Una cosa nuova
La lezione che seguirei|Ceramica|Ballo|Fotografia|Cucina giapponese
Come tengo i libri|In ordine|A pile|Con le orecchie alle pagine|Li presto e li perdo
Se fossi invisibile per un giorno|Ascolterei i discorsi|Entrerei al cinema gratis|Ti farei degli scherzi|Dormirei in pace
Che cosa mi calma in una lite|Un abbraccio|Il silenzio|Una battuta|Avere ragione
Il mio gelato si mangia|Nel cono|Nella coppetta|Dalla vaschetta|Prima il tuo
La mia parte preferita della pizza|La punta|Il bordo|Il condimento|La tua fetta
Il mio umore il lunedì|Buono|Pessimo|Dipende dal caffè|Non parlatemi
Quello che faccio in coda|Guardo il telefono|Parlo con tutti|Sbuffo|Cambio fila
Il mio cappotto perfetto|Elegante|Caldissimo|Con tante tasche|Quello di sempre
Quanto mi piace guidare di notte|Moltissimo|Poco|Solo con la musica|Preferisco dormire
Che cosa farei con un giorno in più alla settimana|Dormirei|Viaggerei|Starei con te|Finirei le cose lasciate a metà
Il mio superpotere quotidiano|Trovare parcheggio|Far ridere|Ricordare tutto|Addormentarmi subito
Con che cosa mi compri|Cibo|Complimenti|Un massaggio|Un viaggio
La mia parola d'ordine sarebbe|Pizza|Vacanza|Pisolino|Il tuo nome`.split('\n').map(r => r.split('|')));
