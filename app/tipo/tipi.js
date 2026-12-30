/* I ventiquattro tipi: id, nome, che fa. Persone inventate. */
const TIPI = [
  ['ines', 'Ines', 'ex ballerina di liscio'], ['gaspare', 'Gaspare', 'commenta i cantieri'], ['priscilla', 'Priscilla', 'critica d\'arte severissima'], ['dario', 'Dario', 'bagnino anche d\'inverno'], ['omero', 'Omero', 'faro, barca e silenzio'], ['wanda', 'Wanda', 'canta nei matrimoni'],
  ['teo', 'Teo', 'fa il pane alle tre di notte'], ['moira', 'Moira', 'legge i fondi del caffè'], ['fulvio', 'Fulvio', 'colleziona scontrini'], ['zoe', 'Zoe', 'alleva lumache da corsa'], ['amedeo', 'Amedeo', 'cuoco, e si vede'], ['cosetta', 'Cosetta', 'parla con le rose'],
  ['nando', 'Nando', 'punk e maestro d\'asilo'], ['gilda', 'Gilda', 'ha girato il mondo due volte'], ['ettore', 'Ettore', 'dice di essere in pensione'], ['luce', 'Luce', 'fa la dj alla radio'], ['romeo', 'Romeo', 'poeta su commissione'], ['berta', 'Berta', 'allena chiunque passi'],
  ['ivo', 'Ivo', 'va piano in motocicletta'], ['nives', 'Nives', 'una volta era famosa'], ['samir', 'Samir', 'inventa applicazioni inutili'], ['petra', 'Petra', 'dipinge solo pesci'], ['olmo', 'Olmo', 'libraio che non vende'], ['ofelia', 'Ofelia', 'si sente di sangue blu']];
/* domande da sì o no: il carattere, mai l'aspetto */
const DOMANDE = ['Piange ai matrimoni?', 'Mangia l\'ultima fetta senza chiedere?', 'Canta sotto la doccia?', 'Arriva sempre in ritardo?', 'Saprebbe tenere un segreto?', 'Parla da solo o da sola in casa?', 'Ti presterebbe l\'ombrello?', 'Fa la valigia una settimana prima?', 'Balla se nessuno guarda?', 'Bara a carte?', 'Risponde subito ai messaggi?', 'Ha paura dei piccioni?', 'Mette il ketchup sulla pasta?', 'Dà un nome alle piante?', 'Litiga con il navigatore?', 'Si commuove con la pubblicità?', 'Dorme con i calzini?', 'Farebbe il bagno in mare a dicembre?', 'Racconta sempre la stessa barzelletta?', 'Ti direbbe che hai l\'insalata fra i denti?', 'Ha un diario segreto?', 'Lascia i piatti nel lavandino?', 'Farebbe amicizia in ascensore?', 'Legge l\'ultima pagina per prima?', 'Ha ancora un peluche?', 'Offre sempre il caffè?', 'Vincerebbe a braccio di ferro?', 'Rimanda la sveglia cinque volte?', 'Saluta i gatti per strada?', 'Tiene il muso per giorni?', 'Si perde anche con la mappa?', 'Ha mai scritto una poesia d\'amore?', 'Mangia la pizza con le posate?', 'Applaude quando l\'aereo atterra?', 'Farebbe un complimento a uno sconosciuto?', 'Conserva i regali che non gli piacciono?', 'Sa cucinare più di tre piatti?', 'Rilegge i messaggi prima di mandarli?', 'Fischietta quando è di buon umore?', 'Si fermerebbe a salvare una coccinella?', 'Inventa scuse assurde?', 'Ruberebbe una patatina dal tuo piatto?', 'Ha sempre freddo?', 'Direbbe ti amo al primo appuntamento?', 'Sa stare zitto o zitta al cinema?', 'Festeggia il compleanno per una settimana?', 'Tiene le chiavi sempre allo stesso posto?', 'Riderebbe nel momento sbagliato?', 'Partirebbe domani senza programma?', 'Fa la fila senza lamentarsi?', 'Mangia il gelato anche a gennaio?', 'Ricorda i compleanni di tutti?', 'Parla con la bocca piena?', 'Accetterebbe una scommessa stupida?', 'Mette in ordine alfabetico i libri?', 'Ti farebbe ridere a un esame?', 'Preferisce la montagna al mare?', 'Guarda le serie saltando gli episodi?', 'Si addormenta sul divano alle nove?', 'Darebbe un consiglio non richiesto?'];
/* "Chi di questi…": si sceglie fra quattro */
const CHI_DI = ['ha dimenticato di nuovo le chiavi in casa', 'ti farebbe da testimone di nozze', 'porteresti in un viaggio in macchina', 'racconta a tutti i fatti degli altri', 'mangia di nascosto a mezzanotte', 'vincerebbe un karaoke', 'piange per primo al cinema', 'sopravviverebbe su un\'isola deserta', 'ha una cotta per il barista', 'cucinerebbe la cena di Natale', 'direbbe la verità anche se fa male', 'si perderebbe in un supermercato', 'ha un talento segreto per la magia', 'inviteresti a cena stasera', 'ti scriverebbe una lettera d\'amore', 'arriva in anticipo a tutto', 'ha più di cento foto del suo cane', 'terrebbe il tuo segreto più grande', 'si sposa per la quarta volta', 'farebbe ballare tutta la festa', 'regala sempre calzini', 'ti coprirebbe se combini un guaio', 'parla nel sonno', 'compra cose inutili alle offerte', 'diventerebbe sindaco del paese', 'ha paura del buio', 'organizza la vacanza con le tabelle', 'ti batterebbe a scacchi', 'metteresti a guardia di una torta', 'ha già scelto il nome dei nipoti', 'risponde "arrivo" ed è ancora a letto', 'ha scritto un romanzo e non lo dice', 'balla meglio di tutti il lento', 'ti convincerebbe a fare paracadutismo', 'tratta il vaso di basilico come un figlio', 'vorresti come vicino di casa', 'si offende se non lo saluti', 'fa le scenate alla cassa', 'ha un amico immaginario', 'ti farebbe il regalo più bello', 'guida cantando a squarciagola', 'si innamora in vacanza ogni anno', 'saprebbe consolarti in un giorno no', 'fa finta di aver letto il libro', 'ha vinto un premio stranissimo', 'chiameresti alle tre di notte'];
/* aggiunte del 31/12 */
DOMANDE.push(...`Mangia la pizza con forchetta e coltello?
Ringrazia il distributore automatico?
Ha mai scritto una poesia?
Si addormenta al cinema?
Regalerebbe una pianta grassa?
Ride alle proprie battute?
Ha paura del buio?
Restituirebbe un portafoglio trovato?
Sa fischiare con due dita?
Porta il vino quando va a cena?
Telefona invece di scrivere?
Ha un portafortuna?
Farebbe un tuffo da uno scoglio?
Sa cucinare qualcosa di buono?
Tiene gli scontrini?
Chiede sempre lo sconto?
Si perde nel proprio quartiere?
Aprirebbe una lettera non sua?
Ha pianto per un cartone animato?
Va a letto prima delle dieci?
Presta volentieri i libri?
Fa ginnastica al mattino?
Darebbe da mangiare a un gatto randagio?
Crede ai fantasmi?
Legge l'oroscopo?
Si ricorda i compleanni?
Rompe spesso i bicchieri?
Ha una foto della mamma nel portafoglio?
Canta in macchina?
Mangerebbe un insetto fritto?
Fa la spesa con la lista?
Dice le parolacce?
Suona uno strumento?
Nuota bene?
Ruberebbe gli asciugamani dell'albergo?
Fa finta di niente se inciampa?
Scatta foto al cibo?
Ti aiuterebbe in un trasloco?
Direbbe sì a un viaggio domani mattina?
Tiene il broncio?
Ha un soprannome imbarazzante?
Indossa le pantofole anche fuori casa?
Vincerebbe a nascondino?
Farebbe un pessimo investigatore?
Sa stare in silenzio per un'ora?
Bagna i biscotti nel latte?
Ha mai marinato la scuola?
Balla ai matrimoni?
Parla con le mani?
Dorme fino a mezzogiorno?
Farebbe la spia per un gelato?
Colleziona qualcosa di strano?
Butta via il pane vecchio?
Metterebbe l'ananas sulla pizza?
Guida sotto il limite?
Aspetterebbe un'ora sotto la pioggia per amore?
Ha paura dell'aereo?
Farebbe un regalo riciclato?
Sa mentire bene?
Ammette quando ha torto?
Parla con il gatto?
Tiene la porta a chi arriva?
Leggerebbe il tuo diario?
Va in bicicletta in salita?
Ordinerebbe sempre lo stesso piatto?
Si vestirebbe in maschera a una festa?
Ha una canzone per ogni occasione?
Guarda le previsioni del tempo ogni giorno?
Piega bene le magliette?
Si taglierebbe i capelli da sé?
Ha un piano per la fine del mondo?
Farebbe un discorso senza prepararlo?
Sale sulle montagne russe?
Si offende facilmente?
Accarezza tutti i cani che incontra?
Finisce i libri che comincia?
Ti direbbe il suo voto alle elezioni?
Porta gli occhiali da sole di sera?
Fa la voce diversa al telefono?
Sbaglia sempre i nomi?
Dividerebbe il conto al centesimo?
Ha mai vinto una coppa?
Prende il caffè senza zucchero?
Lascia un messaggio dopo il segnale?
Farebbe il bis di minestra?
Andrebbe in campeggio?
Si commuove davanti a un tramonto?
Va a ballare il sabato?
Racconterebbe questo gioco agli amici?
Compra i biglietti della lotteria?
Fa pace per primo o per prima?
Dorme con la finestra aperta?
Sa riparare un rubinetto?
Si nasconderebbe per non pagare?
Pianta l'ombrellone sempre nello stesso posto?
Farebbe il solletico a un leone?
Ha la casa piena di soprammobili?
Tifa urlando?
Fa colazione in piedi?
Conserva le lettere d'amore?
Chiederebbe un autografo?
Sbircia i regali prima di Natale?
Va d'accordo con la suocera?
Mangia le caramelle degli altri?
Racconta il finale dei film?
Si sveglia di buon umore?
Cambia idea ogni cinque minuti?
Dà la mancia?
Ha un vestito che non butterà mai?
Sa ballare il tango?
Si metterebbe a cantare qui, adesso?
Arrossisce per un complimento?
Ha paura dei temporali?
Farebbe il volontario con i cani del canile?
Vivrebbe in una barca?
Ha mille schede aperte nel telefono?
Aggiunge sempre sale?
Scriverebbe un reclamo di quattro pagine?
Crede a tutto quello che legge?
Ti farebbe copiare il compito?
Riderebbe a un funerale, per il nervoso?
Porta sempre un ombrello?
Fa la pasta in casa?
Ha una risata contagiosa?
Parte senza sapere dove andrà?
Chiederebbe indicazioni?
Terrebbe un pappagallo?
Dorme sul divano davanti alla TV?
Sa a memoria il numero di casa dei nonni?
Farebbe la controfigura in un film?
Vive bene nel disordine?`.split('\n'));
CHI_DI.push(...`fa finta di capire il vino
ha un cassetto pieno di bustine di zucchero
si è chiuso o chiusa fuori di casa in pigiama
ti farebbe ridere a un funerale
venderebbe ghiaccio al polo nord
ha una playlist per lavare i piatti
arriverebbe a piedi fino a Roma
farebbe il giro del mondo in barca a vela
si è innamorato o innamorata in treno
saprebbe disinnescare una bomba
ha già pronto il discorso per il Nobel
litiga con le zanzare
ha vinto una gara di torte
nasconde la cioccolata in casa
si traveste anche quando non è Carnevale
non chiameresti mai alle tre di notte
farebbe il baby-sitter perfetto
porteresti a conoscere i tuoi genitori
ha un passato da spia
vivrebbe in una casa sull'albero
mangerebbe la pasta a colazione
ha più scarpe di tutti
sa fare la verticale
dà i soprannomi a tutti
scriverebbe una recensione di quattro pagine
ha il frigorifero vuoto
ha il frigorifero più pieno del quartiere
ruba i fiori dalle aiuole
perderebbe il telefono in mare
si siede sempre in prima fila
avrebbe successo come influencer
ti insegnerebbe a ballare
finirebbe in un documentario
fa le scale di corsa
lascia biglietti ai vicini
vorresti come compagno o compagna di banco
vorresti come capo
ti farebbe perdere l'aereo
farebbe una pessima figura dal re
salverebbe un piccione ferito
ha un tatuaggio di cui si pente
russa come un trattore
sa tutto di tutti
vincerebbe a braccio di ferro
barerebbe a Monopoli
si perderebbe in un bicchier d'acqua
canta stonato e felice
sposerebbe qualcuno conosciuto ieri
ha un amore segreto da vent'anni
farebbe il sindaco
parlerebbe tre ore del proprio gatto
ti presterebbe la macchina
non ti presterebbe neanche una penna
mangerebbe un'intera anguria
sa imitare le galline
fa il bagno alle undici di sera
direbbe «ai miei tempi»
ti porterebbe la colazione a letto
farebbe causa a un albero
crede di essere famoso o famosa
sarebbe un ottimo Babbo Natale
sa dove trovare i funghi
ha paura di diventare vecchio o vecchia
non invecchierà mai
vorresti accanto in un film di paura
vedrebbe un disco volante e gli farebbe ciao
si tufferebbe vestito o vestita
organizza le cene di classe
va dal parrucchiere ogni settimana
taglierebbe la coda al supermercato
farebbe amicizia con un orso
pagherebbe da bere a tutti
esce sempre senza portafoglio
sa consolare
sa solo peggiorare le cose
ti farebbe da avvocato o avvocata
ti venderebbe una macchina usata
ha un gemello o una gemella di cui non parla
tiene un coltellino svizzero in tasca
piega le mutande
non ha mai lavato i vetri
si commuove davanti alle vetrine
fa le parole crociate a penna
ha mille nipoti
rifiuterebbe un milione di euro
metterebbe la musica troppo alta
ha inventato una ricetta immangiabile
saprebbe aggiustare tutto con il nastro adesivo
manda ancora le cartoline
direbbe la cosa sbagliata al momento giusto
si presenterebbe con due ore di anticipo
ha paura della propria ombra
affronterebbe un toro
sa a memoria tutti i capoluoghi
vorresti come vicino o vicina di casa
non vorresti mai come vicino o vicina
starebbe bene in un quadro
sta meditando una vendetta
ha appena vinto alla lotteria e non lo dice
farebbe piangere un notaio
ha imparato a cucinare dai video
dorme con un occhio aperto
chiederebbe il bis al matrimonio di uno sconosciuto
scambierebbe il sale con lo zucchero
farebbe il giudice in un concorso di bellezza per cani
crede che la Terra sia un po' storta
ha la casa più bella
ha il cuore più grande`.split('\n'));
