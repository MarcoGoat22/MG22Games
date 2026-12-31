// Una domanda per riga: argomento|come continua «Chi di voi…». Gli argomenti servono ai titoli finali.
const DOMANDE = { tranquillo: K.righe(`
r|arriverebbe tardi al proprio matrimonio
r|dice «sto arrivando» ed è ancora in pigiama
r|dormirebbe durante un terremoto
r|ha la sveglia con dieci rinvii
r|userebbe un giorno di ferie per dormire e basta
r|farebbe la spesa online per non mettersi le scarpe
r|ordinerebbe da mangiare al ristorante sotto casa
r|si addormenta al cinema prima dei titoli di testa
r|manderebbe un altro al proprio posto a una riunione
r|lascerebbe l'albero di Natale montato fino a Pasqua
c|finirebbe su un'isola deserta per aver sbagliato traghetto
c|partirebbe domani per un anno senza dirlo a nessuno
c|sopravvivrebbe più a lungo in un bosco
c|durerebbe meno in un bosco
c|farebbe amicizia con un orso
c|scapperebbe con il circo
c|aprirebbe una porta con scritto «Non aprire»
c|si perderebbe con il navigatore acceso
c|adotterebbe sei gatti in una settimana
c|comincerebbe una rissa di cuscini
c|scavalcherebbe un cancello per un pallone
c|si offrirebbe volontario per andare su Marte
f|diventerà famoso per sbaglio
f|vincerebbe un quiz in televisione
f|piangerebbe a ritirare un premio
f|parlerebbe da solo davanti allo specchio
f|si farebbe un selfie durante un'evacuazione
f|scriverebbe un'autobiografia in tre volumi
f|chiederebbe l'autografo al proprio dentista
f|sarebbe un ottimo cattivo in un film
f|canterebbe più forte al karaoke, e peggio
f|avrebbe una statua in piazza
s|spende di più in cose inutili
s|sa a memoria i prezzi del supermercato
s|comprerebbe una barca senza saper nuotare
s|dimenticherebbe il portafoglio proprio al momento di pagare
s|diventerebbe ricco vendendo aria
s|conserverebbe uno scontrino per dieci anni
s|vincerebbe alla lotteria e perderebbe il biglietto
s|tratterebbe sul prezzo in un negozio a prezzi fissi
s|comprerebbe la stessa maglietta in cinque colori
s|porterebbe via le bustine di zucchero dal bar
g|mangerebbe l'ultima fetta senza chiedere
g|sa cosa mangerà fra tre giorni
g|assaggia dal piatto degli altri
g|brucerebbe anche l'acqua
g|litigherebbe per la ricetta della carbonara
g|farebbe la dieta, ma da lunedì
g|nasconde il cioccolato buono in casa
g|mangerebbe la pizza fredda a colazione
g|ordina e poi vuole quello che hanno preso gli altri
g|sopravvivrebbe solo di aperitivi
t|ha più di mille messaggi non letti
t|risponderebbe a un messaggio dopo tre settimane
t|manderebbe un messaggio alla persona sbagliata
t|cerca gli occhiali che ha in testa
t|ha tutte le password uguali
t|manda vocali di sei minuti
t|perderebbe il telefono mentre ci sta parlando
t|litigherebbe con l'assistente vocale
t|ha ventimila foto e non ne guarda una
t|mette in carica il telefono senza infilare la spina
b|darebbe consigli su cose che non sa
b|ha ragione anche quando ha torto
b|bara a carte
b|ride alle proprie battute prima di finirle
b|racconta sempre la stessa storia
b|finge di conoscere un film che non ha visto
b|saluta uno sconosciuto facendo finta di niente
b|resisterebbe meno a un interrogatorio
b|terrebbe un segreto per tutta la vita
b|direbbe «te l'avevo detto»
a|piange con le pubblicità
a|parla agli animali con la vocina
a|si commuove ai matrimoni di sconosciuti
a|abbraccerebbe un albero
a|dà un nome alle piante
a|scriverebbe ancora lettere a mano
a|ricorda i compleanni di tutti
a|adotterebbe un piccione ferito
a|si innamorerebbe in fila alle poste
a|sarebbe il miglior vicino di casa
r|arriverebbe in ritardo anche a casa propria
r|sposterebbe la sveglia al giorno dopo
r|farebbe un pisolino in un negozio di materassi
r|comincerebbe a fare la valigia in taxi
r|lascerebbe la tazza sporca «per dopo» fino a primavera
r|guarderebbe la polvere e le darebbe un nome
r|userebbe l'ascensore per un piano solo
r|troverebbe comodo anche un sasso
r|farebbe gli auguri di Natale a febbraio
r|sceglierebbe il divano invece delle Maldive
r|dormirebbe con i vestiti del giorno dopo già addosso
r|si addormenterebbe a metà di una frase
r|aspetterebbe che i piatti si lavino da soli
r|metterebbe il pigiama alle sei di sera
r|pagherebbe qualcuno per farsi alzare dal letto
r|rimanderebbe anche la fine del mondo
r|perderebbe un treno guardando il tabellone
r|andrebbe al matrimonio di un amico il giorno sbagliato
c|entrerebbe in una casa stregata per primo
c|resterebbe chiuso in un museo di notte
c|salirebbe sull'autobus sbagliato e ci farebbe amicizia
c|assaggerebbe una bacca sconosciuta
c|proverebbe a cavalcare uno struzzo
c|si lancerebbe col paracadute senza leggere le istruzioni
c|farebbe a gara con un bambino, e barerebbe
c|troverebbe un passaggio segreto e ci resterebbe incastrato
c|sfiderebbe un'oca
c|attraverserebbe l'Italia in monopattino
c|accetterebbe un invito da uno sconosciuto in mongolfiera
c|costruirebbe una zattera con le bottiglie
c|toccherebbe un cartello con scritto «Vernice fresca»
c|premerebbe il pulsante rosso
c|si iscriverebbe a una gara di cui non conosce le regole
c|tornerebbe da una passeggiata con un graffio e una storia
c|farebbe il bagno in mare a gennaio
c|organizzerebbe una fuga perfetta, e scorderebbe le chiavi
f|farebbe un inchino dopo aver parcheggiato bene
f|saluterebbe la folla anche se nessuno lo saluta
f|vorrebbe la musica al proprio ingresso in una stanza
f|diventerebbe un meme
f|rilascerebbe interviste dal balcone
f|si commenterebbe da solo come un telecronista
f|avrebbe un nome d'arte già pronto
f|entrerebbe in scena nel momento sbagliato
f|racconterebbe un raffreddore come un'impresa
f|ballerebbe per primo a un matrimonio
f|farebbe un discorso senza che nessuno l'abbia chiesto
f|vincerebbe un premio per la faccia più espressiva
f|sarebbe perfetto come voce di un cartone animato
f|si metterebbe in posa per l'autovelox
f|finirebbe al telegiornale come testimone
f|firmerebbe autografi per errore
f|farebbe la controfigura di se stesso
f|chiederebbe un applauso dopo aver cucinato un uovo
s|comprerebbe un attrezzo per tagliare le banane
s|uscirebbe per il latte e tornerebbe con una lampada
s|calcolerebbe la mancia al centesimo
s|presterebbe dieci euro e se ne ricorderebbe per sempre
s|troverebbe sempre monete per terra
s|comprerebbe qualcosa solo perché è in sconto
s|terrebbe i soldi nel barattolo dei biscotti
s|aprirebbe un ristorante e mangerebbe tutto l'incasso
s|venderebbe ghiaccio ai pinguini
s|vincerebbe un'asta per sbaglio
s|comprerebbe un regalo e poi se lo terrebbe
s|farebbe la collezione di tessere fedeltà
s|avrebbe una scatola piena di cavi che non servono
s|discuterebbe per venti centesimi
s|si farebbe convincere da qualunque venditore
s|offrirebbe da bere a tutti, una volta sola
s|investirebbe nei calzini spaiati
g|finirebbe il pane prima dell'antipasto
g|sceglierebbe la vacanza in base al menù
g|si alzerebbe di notte per gli avanzi
g|avrebbe un secondo stomaco per il dolce
g|mangerebbe il cioccolato dell'Avvento in un giorno
g|metterebbe il formaggio dappertutto
g|chiederebbe «è avanzato qualcosa?» appena finito
g|andrebbe a un matrimonio solo per il buffet
g|farebbe la scarpetta al ristorante stellato
g|annuserebbe il piatto prima di assaggiare
g|darebbe un voto alla cucina della suocera
g|cucinerebbe per venti quando sono in tre
g|seguirebbe una ricetta cambiando tutti gli ingredienti
g|mangerebbe un limone per scommessa
g|terrebbe uno spuntino in ogni tasca
g|riconoscerebbe una pizza al buio
g|piangerebbe davanti a una lasagna
g|chiamerebbe la nonna per una ricetta alle due di notte
t|scriverebbe un messaggio lunghissimo e poi lo cancellerebbe
t|metterebbe il pollice in su a una tragedia
t|chiederebbe la password del wifi prima di salutare
t|cercherebbe il telefono usando la torcia del telefono
t|resterebbe col microfono acceso in una riunione
t|risponderebbe «anche a te» alla cassiera che dice «buon appetito»
t|fotograferebbe il piatto finché si raffredda
t|avrebbe lo schermo rotto da due anni
t|avrebbe quaranta schede aperte e non ne chiuderebbe una
t|stamperebbe le mail
t|aggiornerebbe tutto nel momento peggiore
t|farebbe una videochiamata inquadrando solo la fronte
t|scorderebbe la password appena creata
t|manderebbe il buongiorno con i fiorellini
t|leggerebbe le condizioni d'uso fino in fondo
t|parlerebbe al telefono camminando per tutta la casa
t|userebbe sempre la stessa faccina
t|direbbe «mi è caduta la linea» senza vergogna
b|convincerebbe tutti che è stata colpa del gatto
b|cambierebbe le regole a metà partita
b|direbbe di aver letto un libro e avrebbe visto il film
b|si inventerebbe un proverbio per avere ragione
b|venderebbe la torre di Pisa a un turista
b|guarderebbe le carte del vicino
b|racconterebbe il finale di un film
b|farebbe una scommessa sapendo già il risultato
b|darebbe indicazioni sbagliate con grande sicurezza
b|direbbe «facile!» e poi chiederebbe aiuto
b|si nasconderebbe durante le pulizie
b|darebbe la colpa all'arbitro
b|imiterebbe la voce di tutti voi
b|avrebbe una scusa pronta per ogni giorno della settimana
b|spaccerebbe un surgelato per una ricetta di famiglia
b|farebbe uno scherzo e ci cascherebbe da solo
b|resterebbe serio raccontando una frottola enorme
b|farebbe finta di non sentire il campanello
a|saluterebbe per nome tutti i cani del quartiere
a|terrebbe ogni biglietto d'auguri ricevuto
a|si commuoverebbe per un film di cartoni animati
a|salverebbe un ragno invece di scacciarlo
a|manderebbe una cartolina da ogni viaggio
a|farebbe la pace per primo
a|preparerebbe una torta a chi è triste
a|chiederebbe scusa a una sedia dopo averla urtata
a|abbraccerebbe tutti, anche il postino
a|resterebbe ad aiutare a sparecchiare
a|piangerebbe alla recita dei figli degli altri
a|si affezionerebbe a una pianta grassa
a|farebbe un regalo senza motivo
a|si preoccuperebbe se qualcuno non ha la sciarpa
a|canterebbe una ninna nanna al gatto
a|ricorderebbe che cosa hai mangiato tre anni fa insieme
a|scriverebbe una poesia per un compleanno
a|telefonerebbe solo per sapere come stai`), pungente: K.righe(`
r|si è lavato meno questa settimana
r|ha inventato una scusa per non uscire con qualcuno di voi
r|fa finta di lavorare meglio di tutti
r|ha i calzini di ieri
c|passerebbe una notte in cella per una sciocchezza
c|sparirebbe con i soldi della cassa comune
c|fuggirebbe per primo, lasciando qui gli altri
c|farebbe un tatuaggio di cui pentirsi entro sera
f|cerca il proprio nome su internet
f|si crede più bello di quello che è
f|cancellerebbe una foto perché ha avuto pochi cuori
f|venderebbe un amico per un minuto di fama
s|deve dei soldi a qualcuno qui dentro
s|sposerebbe una persona solo per la piscina
s|riciclerebbe un regalo ricevuto da uno di voi
s|sparisce quando arriva il conto
g|sputerebbe nel fazzoletto la tua cena e direbbe «ottima»
g|ruberebbe il pranzo di un collega dal frigo
t|spierebbe il telefono di chi ama
t|ha ancora il numero dell'ex, «per sicurezza»
t|leggerebbe un messaggio e farebbe finta di niente
t|parla male di qualcuno nella chat sbagliata
t|ha un gruppo in cui manca uno solo di voi
b|ha già mentito stasera
b|farebbe il doppio gioco senza battere ciglio
b|direbbe «sto bene» rompendo un piatto
b|spettegola di più, e giura di no
b|si offenderebbe per questa domanda
b|cambierebbe idea pur di piacere a qualcuno
b|sarebbe il peggior coinquilino
a|tornerebbe con l'ex entro Capodanno
a|si innamora di chi non risponde
a|bacerebbe per scommessa
a|ha avuto una cotta per qualcuno in questa stanza
a|farebbe una scenata al ristorante
a|si sposerebbe a Las Vegas per ridere
a|direbbe «ti amo» al secondo appuntamento
a|si farebbe lasciare pur di non lasciare
r|si inventerebbe una febbre pur di non aiutare in un trasloco
r|lascerebbe il bagno in condizioni discutibili
r|risponde «cinque minuti» e intende un'ora e mezza
r|si farebbe portare la colazione a letto senza dire grazie
r|userebbe la stessa maglietta per tre giorni e lo negherebbe
r|sparisce quando c'è da lavare i piatti
c|litigherebbe con un vigile e perderebbe
c|finirebbe in un video imbarazzante
c|entrerebbe a una festa senza invito e ne uscirebbe con la torta
c|tornerebbe a casa con una scarpa sola
c|si vanterebbe di una cicatrice fatta con l'apriscatole
f|si taglierebbe i capelli per attirare l'attenzione
f|parlerebbe di sé anche a un funerale
f|si offenderebbe se non viene taggato in una foto
f|racconterebbe la stessa conquista ogni volta più bella
f|si guarda in ogni vetrina
f|metterebbe un filtro anche alla carta d'identità
s|chiederebbe un prestito e poi andrebbe in vacanza
s|ordinerebbe l'aragosta quando si divide il conto
s|farebbe finta di cercare il portafoglio
s|toglierebbe l'etichetta col prezzo solo se è basso
s|si ricorda dei debiti degli altri, mai dei propri
g|criticherebbe la cena e chiederebbe il bis
g|darebbe la colpa al cane per la fetta sparita
g|mangerebbe dal tuo piatto dicendo «assaggio e basta»
g|mentirebbe sul numero di biscotti
t|visualizza e non risponde, con grande serenità
t|rilegge le vecchie conversazioni di notte
t|manderebbe uno screenshot alla persona dello screenshot
t|mette «mi piace» per sbaglio a una foto di tre anni fa
t|scriverebbe a un ex dopo il secondo bicchiere
b|sorriderebbe a una persona che non sopporta
b|direbbe «non per offendere» e poi offenderebbe
b|farebbe finta di non ricordare una promessa
b|racconterebbe un segreto cominciando con «non l'ho detto a nessuno»
b|darebbe ragione a tutti e due i litiganti
b|avrebbe una seconda vita e ce la terrebbe nascosta
b|ascolterebbe dietro la porta
a|si innamorerebbe di qualcuno solo per l'accento
a|conta ancora i giorni da un vecchio amore
a|farebbe il geloso dicendo di non esserlo
a|direbbe «siamo solo amici» arrossendo
a|si fidanzerebbe prima di sapere il cognome
a|perdonerebbe troppo in fretta
a|sceglierebbe sempre la persona sbagliata`) };
const TIT = { r: ['Santo patrono dei ritardi', 'Preghiere ascoltate, ma dopo pranzo.'], c: ['Calamità naturale', 'Quando si muove, la protezione civile lo sa.'], f: ['Stella del mosaico', 'Tessera d\'oro, al centro, ovviamente.'], s: ['Tesoriere sospetto', 'I conti tornano. Forse domani.'], g: ['Bocca di porfido', 'Mastica anche la pietra.'], t: ['Eremita digitale', 'Lasciate un messaggio. Non risponderà.'], b: ['Faccia di bronzo', 'Il resto è marmo.'], a: ['Cuore di pasta vitrea', 'Fragile, lucido, pieno di colori.'] };
