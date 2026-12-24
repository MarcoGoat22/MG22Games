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
a|sarebbe il miglior vicino di casa`), pungente: K.righe(`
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
a|si farebbe lasciare pur di non lasciare`) };
const TIT = { r: ['Santo patrono dei ritardi', 'Preghiere ascoltate, ma dopo pranzo.'], c: ['Calamità naturale', 'Quando si muove, la protezione civile lo sa.'], f: ['Stella del mosaico', 'Tessera d\'oro, al centro, ovviamente.'], s: ['Tesoriere sospetto', 'I conti tornano. Forse domani.'], g: ['Bocca di porfido', 'Mastica anche la pietra.'], t: ['Eremita digitale', 'Lasciate un messaggio. Non risponderà.'], b: ['Faccia di bronzo', 'Il resto è marmo.'], a: ['Cuore di pasta vitrea', 'Fragile, lucido, pieno di colori.'] };
