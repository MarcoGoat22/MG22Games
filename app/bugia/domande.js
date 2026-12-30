// Le domande, una per riga: devono andare bene sia per una storia vera sia per una inventata. Si possono cambiare liberamente.
const DOMANDE = {
'Ricordi': `
Qual è la cosa più strana che hai mangiato?
Qual è stata la tua peggiore figuraccia a scuola?
Quando ti sei perso o persa per davvero?
Qual è il regalo più brutto che hai ricevuto?
Che cosa hai rotto da piccolo o da piccola senza dirlo a nessuno?
Qual è stato il tuo primo lavoretto?
Quando hai avuto più paura in vita tua?
Qual è la bugia più grossa che hai detto ai tuoi genitori?
Che cosa volevi diventare da grande, a sei anni?
Qual è la cosa più preziosa che hai perso?
Hai mai incontrato una persona famosa? Com'è andata?
Qual è il posto più scomodo in cui hai dormito?
Quando sei finito o finita al pronto soccorso?
Qual è stato il viaggio più disastroso?
Che cosa hai trovato per terra che valeva la pena raccogliere?
Qual è il soprannome più assurdo che ti hanno dato?
Quando hai pianto dal ridere nel momento sbagliato?
Che cosa facevi di nascosto da bambino o da bambina?
Qual è stata la tua prima cotta?
Hai mai vinto qualcosa? Racconta.
Qual è la multa o la punizione più ingiusta che hai preso?
Che cosa hai rubato, anche piccolissimo?
Qual è il taglio di capelli di cui ti penti?
Quando hai fatto finta di stare male?
Qual è l'animale che ti ha dato più problemi?
Che cosa hai rovinato cucinando?
Qual è la festa più strana a cui sei stato o stata?
Quando ti sei addormentato o addormentata nel posto sbagliato?
Qual è il messaggio che hai mandato alla persona sbagliata?
Che sport hai provato e mollato subito?
Qual è la cosa più costosa che hai rotto?
Hai mai recitato in uno spettacolo? Che parte avevi?
Qual è il primo concerto a cui sei andato o andata?
Quando un estraneo ti ha aiutato in modo inaspettato?
Qual è lo scherzo migliore che hai fatto?
Che cosa hai creduto vero fino a troppo tardi?
`,
'Gusti e manie': `
Che cosa fai solo quando non ti vede nessuno?
Qual è un cibo che dici di amare e invece no?
Qual è l'oggetto più inutile che possiedi?
Che film ti ha fatto piangere?
Qual è la tua abitudine più strana prima di dormire?
Che cosa cerchi più spesso su internet?
Qual è la tua paura più ridicola?
Quale canzone ti vergogni di sapere a memoria?
Che cosa non butteresti mai, anche se è rotto?
Qual è il tuo talento inutile?
Quale odore ti piace, anche se agli altri dà fastidio?
Che cosa mangeresti tutti i giorni?
Qual è la cosa che controlli sempre due volte?
Quale parola non sopporti?
Che cosa fai quando sei in ritardo?
Qual è il tuo acquisto più stupido?
Con quale personaggio famoso andresti a cena?
Quale serie hai finto di aver visto?
Che cosa ti dà più soddisfazione nella vita di tutti i giorni?
Qual è la tua scusa preferita per non uscire?
In che cosa sei più bravo o brava di quasi tutti?
Quale regola di casa infrangi sempre?
Che cosa collezionavi, o collezioni ancora?
Qual è l'ultima cosa che hai cantato sotto la doccia?
Che cosa hai sempre in borsa o in tasca?
Quale lavoro non faresti mai, neanche per tanti soldi?
Quale gesto degli altri ti fa innervosire?
Che cosa sogni più spesso?
`,
'Noi due': `
Che cosa hai pensato la prima volta che mi hai visto?
Qual è il regalo mio che ti è piaciuto meno?
Che cosa hai raccontato di me ai tuoi amici?
Quando hai fatto finta di essere d'accordo con me?
Qual è una cosa che faccio e che ti fa ridere di nascosto?
Che cosa mi hai nascosto per farmi una sorpresa?
Qual è la foto di noi che guardi di più?
Quando sei stato o stata geloso o gelosa senza dirlo?
Che cosa hai cancellato prima di mandarmelo?
Qual è la cosa più buffa che ho detto nel sonno?
Che cosa hai mangiato dando la colpa a me?
Quando hai detto «arrivo» e non eri ancora uscito o uscita?
Che cosa ti ha detto la tua famiglia di me la prima volta?
Qual è il momento in cui ti sei accorto o accorta che ti piacevo?
Quale mio vestito vorresti far sparire?
Che cosa ti eri preparato o preparata a dirmi e poi non hai detto?
Quale film hai guardato solo per farmi contento o contenta?
Che cosa hai sognato di noi?
Qual è la cosa di me che hai raccontato a tua madre o a un'amica?
Quando mi hai guardato senza che me ne accorgessi?
Quale mio piatto hai finto di apprezzare?
Che cosa hai letto o cercato su di me prima di conoscermi bene?
`,
'Assurde': `
Quando hai parlato con un animale per più di dieci minuti?
Qual è la cosa più strana che hai fatto per scommessa?
Quando ti hanno scambiato per qualcun altro?
Che cosa hai visto una volta e nessuno ti crede?
Qual è il posto più assurdo in cui ti sei nascosto o nascosta?
Quando hai seguito uno sconosciuto per sbaglio?
Qual è la coincidenza più incredibile che ti è capitata?
Che cosa hai fatto con addosso i vestiti di un altro?
Quando sei rimasto o rimasta chiuso o chiusa da qualche parte?
Qual è la conversazione più strana avuta su un treno?
Che cosa hai mangiato senza sapere che cosa fosse?
Quando ti ha inseguito un animale?
Qual è la cosa più strana che hai trovato in un letto?
Quando hai salutato con entusiasmo la persona sbagliata?
Che cosa hai portato via da un albergo?
Qual è il lavoro più strano che ti hanno proposto?
Quando hai corso più veloce in vita tua, e perché?
Che cosa hai usato al posto di un ombrello?
Qual è la cosa più strana che hai fatto a mezzanotte?
Quando hai finto di parlare una lingua che non sai?
Qual è il segreto di un vicino di casa che conosci?
Che cosa ti è caduto dal balcone o dalla finestra?
`
};
// per il turno «due vere e una falsa»: di che cosa parlare
const TEMI = `
Tre cose che hai mangiato
Tre posti dove sei stato o stata
Tre cose che sai fare
Tre cose che ti sono successe a scuola
Tre paure che hai o che avevi
Tre animali che hai incontrato da vicino
Tre cose che hai rotto
Tre persone che hai conosciuto
Tre cose che hai fatto prima dei dieci anni
Tre film che hai visto più di due volte
Tre cose che hai comprato e mai usato
Tre cose che ti hanno regalato
Tre sport o corsi che hai provato
Tre cose che hai fatto quest'anno per la prima volta
Tre cose che pensi di me
Tre sogni che hai fatto
Tre cose che hai detto a tua madre
Tre figuracce
`.trim().split('\n');
/* aggiunte del 31/12 */
DOMANDE['Ricordi'] += '\n' + `Qual è il primo ricordo che hai?
Chi era il tuo migliore amico o la tua migliore amica alle elementari, e che fine ha fatto?
Qual è la nota più assurda che hai preso a scuola?
Quale insegnante non dimenticherai mai, e perché?
Che cosa facevi durante le estati da piccolo o da piccola?
Qual è il gioco che hai desiderato e non ti hanno mai comprato?
Quando ti hanno beccato in flagrante?
Qual è la volta che sei scappato o scappata da un posto?
Che cosa hai nascosto così bene da non trovarlo più?
Qual è il vestito più brutto che hai messo in pubblico?
Quando sei arrivato o arrivata in ritardo a qualcosa di importantissimo?
Qual è il peggior appuntamento della tua vita?
Chi ti ha dato il primo bacio, e dove?
Quale promessa non hai mantenuto?
Qual è la peggiore vacanza con la famiglia?
Quando hai copiato a un compito, e com'è finita?
Qual è stata la tua prima sbronza, o la prima volta che hai assaggiato qualcosa di forte?
Che cosa hai combinato alla gita scolastica?
Quando ti sei fatto o fatta male in modo ridicolo?
Qual è il primo oggetto che hai comprato con i tuoi soldi?
Quale notte non hai chiuso occhio, e perché?
Qual è la discussione più stupida che hai avuto con un parente?
Quando hai aiutato uno sconosciuto?
Che cosa hai scritto su un banco, un muro o un diario?
Qual è la volta che hai avuto più fortuna?
Quando hai perso un treno, un aereo o un autobus?
Qual è il compleanno che ricordi meglio?
Che cosa hai confessato troppo tardi?
Qual è il cibo che ti obbligavano a mangiare?
Quando hai pianto per una sciocchezza?
Qual è la cosa più pericolosa che hai fatto senza accorgertene?
Che cosa credevi che facessero gli adulti quando eri a letto?
Qual è il trasloco o il cambiamento che ti è pesato di più?
Chi hai deluso, e come hai rimediato?
Quando hai detto di sì e volevi dire di no?
Qual è il giorno in cui ti sei sentito o sentita grande per la prima volta?
Che cosa hai trovato in una tasca dopo anni?
Quando hai incontrato per caso qualcuno dall'altra parte del mondo, o quasi?
Qual è il complimento che non hai più dimenticato?
Quale lavoretto hai fatto malissimo?
Quando hai rischiato di dare fuoco a qualcosa?
Qual è la telefonata più strana che hai ricevuto?
Che cosa hai fatto l'ultimo giorno di scuola?
Quando ti sei vestito o vestita nel modo sbagliato per l'occasione?
Qual è la notte più bella che hai passato all'aperto?
Quale cartone animato ti faceva paura?
Quando hai creduto di aver visto un fantasma?
Qual è la cosa più bella che hai costruito con le tue mani?
Che cosa hai perso in mare, in un lago o in piscina?
Quando hai ricevuto una lettera che ti ha cambiato la giornata?
Qual è stata la tua prima macchina, o il primo mezzo, e che fine ha fatto?
Quando ti hanno sgridato per colpa di un altro?
Qual è il gavettone, la palla di neve o la torta in faccia che ricordi di più?
Che cosa facevi quando marinavi la scuola, o quando avresti voluto farlo?
Qual è la persona più gentile che hai incontrato in viaggio?
Quando hai avuto un colpo di fulmine per qualcosa, non per qualcuno?
Qual è la parola che hai sempre detto sbagliata da piccolo o da piccola?
Chi ti ha insegnato ad andare in bici, e com'è andata?
Quando hai dormito fuori casa la prima volta?
Qual è la cosa più assurda che hai fatto per amore?
Che cosa hai tagliato, colorato o scritto che non dovevi toccare?
Qual è stato il tuo esame peggiore?
Quando hai vinto una discussione anche se avevi torto?
Qual è il regalo che hai riciclato?
Quale persona ti ha fatto cambiare idea su qualcosa di importante?`;
DOMANDE['Gusti e manie'] += '\n' + `Qual è la prima cosa che fai quando resti da solo o da sola in casa?
Quale rumore ti manda fuori di testa?
Che cosa non riesci a buttare via dal telefono?
Quale cibo mangi in un modo tutto tuo?
Qual è l'app che usi e che non confesseresti?
Quale superstizione segui, anche se dici di no?
Che cosa ordini sempre, qualunque ristorante sia?
Qual è il tuo posto preferito della casa, e perché?
Quale gesto fai senza accorgertene?
Che cosa compri sempre anche se ne hai già tre?
Qual è il programma televisivo che guardi di nascosto?
Quale lato del letto vuoi, e che cosa succede se non ce l'hai?
Che cosa ti fa passare la fame?
Qual è l'insulto che usi di più quando guidi o quando guidano gli altri?
Quale persona famosa ti sta antipatica senza motivo?
Che cosa metti nel caffè, nel tè o nel latte, e guai a chi lo tocca?
Quale odore ti riporta subito a casa?
Qual è la tua fissazione per la pulizia o per l'ordine?
Quale colore non metteresti mai?
Che cosa ti dà fastidio al cinema?
Qual è il tuo cibo delle tre di notte?
Quale libro hai finto di aver letto?
Che cosa faresti tutto il giorno, se nessuno ti giudicasse?
Quale vestito metti sempre quando vuoi fare bella figura?
Che cosa ti rende nervoso o nervosa prima di partire?
Qual è la tua frase più usata?
Quale personaggio di un film vorresti essere?
Che cosa controlli per prima quando entri in una casa nuova?
Quale lavoro di casa fai volentieri, e quale fingi di non saper fare?
Che cosa fai quando nessuno ride a una tua battuta?
Qual è la verdura che non hai mai capito?
Quale notizia ti ha colpito di più ultimamente?
Che cosa fai in macchina quando sei solo o sola?
Quale parte del tuo corpo ti piace di più?
Qual è la tua regola segreta per scegliere un posto a sedere?
Che cosa non presteresti mai?
Quale lingua vorresti parlare, e per dire che cosa?
Quale gioco ti fa diventare cattivo o cattiva?
Che cosa ti imbarazza quando lo fanno gli altri?
Qual è il messaggio che scrivi più spesso?
Quale animale non toccheresti mai?
Che cosa faresti con cento euro da spendere entro stasera?
Quale oggetto salveresti per primo da un incendio?
Che cosa pensi quando non riesci a dormire?
Qual è la tua tecnica per non fare la spesa?
Quale profumo o deodorante non hai mai abbandonato?
Che cosa ti ha deluso dopo averlo aspettato tanto?
Qual è il dolce per cui faresti una pazzia?
Quale mestiere ti sarebbe piaciuto fare in un'altra vita?
Che cosa dici di te che non è del tutto vero?
Quale piccola spesa ti fa sentire ricco o ricca?
Qual è il momento della giornata che difendi con i denti?
Che cosa mangi di nascosto in frigorifero, in piedi?
Quale social ti fa perdere più tempo, e a guardare che cosa?
Che cosa ti fa cambiare strada quando cammini?
Qual è il tuo ordine segreto quando ti lavi?
Quale stagione non sopporti?
Che cosa fai per calmarti?
Quale parola in dialetto usi solo tu?
Qual è il consiglio che dai sempre e che non segui mai?`;
DOMANDE['Noi due'] += '\n' + `Che cosa ti ha dato fastidio di me nei primi tempi?
Qual è la cosa più dolce che ho fatto senza accorgermene?
Che cosa hai temuto di dirmi, e poi me l'hai detta?
Quale nostra foto non ti piace, e non me l'hai mai detto?
Qual è il posto dove siamo stati e dove non torneresti?
Che cosa racconti sempre quando ti chiedono come ci siamo conosciuti?
Quale mia abitudine hai preso anche tu?
Quando hai pensato: «questa è la persona giusta»?
Che cosa ti preoccupava prima del nostro primo appuntamento?
Quale regalo mi volevi fare, e poi hai cambiato idea?
Qual è la volta che ti ho fatto arrabbiare e non me ne sono accorto o accorta?
Che cosa ti piace che gli altri non notano di me?
Quale nostra litigata ti fa ridere, a ripensarci?
Che cosa hai detto di me a un collega o a una collega?
Quale mio oggetto hai rotto, perso o macchiato?
Qual è il messaggio mio che hai conservato?
Che cosa facevi mentre mi aspettavi, la prima volta?
Quale cosa fai solo perché piace a me?
Qual è la cosa che ti ho insegnato?
Che cosa hai finto di non sapere per farmela spiegare?
Quale mia canzone o playlist non sopporti?
Quando ti sono mancato o mancata di più?
Che cosa hai comprato e mi hai detto che costava meno?
Quale mio amico o amica ti ha stupito di più?
Qual è la cosa più coraggiosa che hai fatto per noi?
Che cosa mi volevi chiedere da tanto?
Quale serata insieme è andata al contrario di come pensavi?
Che cosa hai notato oggi di me?
Quale nome avevi dato al mio numero in rubrica?
Qual è la volta in cui hai riso di me, e non con me?
Che cosa ti manca dei nostri primi mesi?
Quale viaggio hai già immaginato per noi?
Qual è la cosa che ti ha fatto dire: «con questa persona non mi annoio»?
Che cosa hai buttato via di mio?
Quale mia espressione riconosceresti in mezzo a mille?
Che cosa pensi quando ti dico «dobbiamo parlare»?
Quale film hai visto senza di me, dopo aver promesso di aspettarmi?
Qual è il soprannome che mi daresti e che non osi usare?
Che cosa hai fatto la sera in cui abbiamo discusso?
Quale piatto cucineresti per farti perdonare?
Quando ti ho sorpreso davvero?
Che cosa ha detto di noi un tuo amico, che ti è rimasto in mente?
Quale cosa mia usi quando non ci sono?
Qual è il gesto mio che ti calma?
Che cosa hai detto di avere già fatto, e invece no?
Quale regola di casa vorresti cambiare, e perché non l'hai detto?
Qual è il momento più imbarazzante che abbiamo vissuto insieme?
Che cosa ti sei immaginato o immaginata di me prima di conoscermi?
Quale nostra tradizione inventeresti da domani?
Che cosa hai pensato quando hai visto casa mia la prima volta?`;
DOMANDE['Assurde'] += '\n' + `Che cosa hai fatto per non farti sentire dai vicini?
Quando hai finto di essere un'altra persona?
Qual è la cosa più strana che hai comprato di notte?
Che cosa hai trovato dentro qualcosa che stavi mangiando?
Quando hai litigato con una macchina, un distributore o un computer?
Qual è l'oggetto più strano che hai usato come cuscino?
Quando ti sei accorto o accorta di avere qualcosa al contrario, e quante ore dopo?
Che cosa hai detto a un cameriere che ti ha fatto vergognare?
Qual è la cosa più strana che un bambino ti ha detto?
Quando hai applaudito, pianto o riso da solo o da sola in mezzo alla gente?
Che cosa hai portato a casa pensando che fosse tuo?
Qual è il posto più strano in cui hai cambiato vestito?
Quando sei entrato o entrata nella macchina o nella stanza sbagliata?
Che cosa hai assaggiato pensando che fosse un'altra cosa?
Qual è la scusa più assurda che hai usato e che ha funzionato?
Quando ti sei nascosto o nascosta per non salutare qualcuno?
Qual è la voce più strana che hai sentito su di te?
Che cosa hai fatto cadere nel momento di massimo silenzio?
Quando hai seguito le indicazioni e sei finito o finita nel posto sbagliato?
Qual è il sogno così vero che al risveglio ti ha fatto arrabbiare con qualcuno?
Che cosa hai detto al telefono credendo di aver chiuso la chiamata?
Quando un animale ti ha rubato qualcosa?
Qual è la cosa più strana che hai visto dal finestrino?
Quale oggetto hai chiamato con un nome di persona?
Quando hai fatto la fila per la cosa sbagliata?
Qual è la lite più assurda a cui hai assistito?
Che cosa hai provato a riparare, peggiorando tutto?
Quando hai avuto una conversazione intera senza capire una parola?
Qual è la bugia che hai detto a uno sconosciuto solo per divertirti?
Che cosa hai fatto in un ascensore da solo o da sola?
Quando ti sei incastrato o incastrata in qualcosa?
Qual è il cartello più assurdo che hai visto?
Che cosa hai dovuto spiegare a un poliziotto, a un controllore o a un vigile?
Quando hai mangiato in un posto dove non si dovrebbe mangiare?
Qual è il regalo che ti ha fatto pensare: «ma mi conosce»?
Che cosa hai vinto e non sapevi che fartene?
Quando sei uscito o uscita in pigiama o in ciabatte?
Qual è il complimento più strano che hai ricevuto?
Che cosa hai fatto credere a tutti, un primo di aprile?
Quando hai avuto ragione e nessuno ti ha creduto?
Quale record imbattibile pensi di avere?
Che cosa hai scoperto da una finestra aperta?
Quando hai ballato in un posto dove nessuno ballava?
Qual è la cosa più pesante che hai trasportato, e dove?
Che cosa hai chiesto a voce troppo alta?
Quando hai preso un taxi, un autobus o un treno per la direzione opposta?
Qual è la notte più strana che hai passato in un albergo o in una tenda?
Che cosa ti ha regalato uno sconosciuto?
Quando il tuo telefono ha fatto una cosa imperdonabile?
Qual è la cosa più ridicola per cui hai chiesto aiuto?
Che cosa hai indossato per scommessa?
Quando hai partecipato a qualcosa senza sapere che cosa fosse?
Qual è il segreto che ti ha confidato una persona appena conosciuta?
Che cosa hai fatto quando è andata via la luce?
Quale odore misterioso c'era in casa tua, e che cos'era?`;
TEMI.push(...`Tre mestieri che hai fatto, anche per un giorno solo
Tre cibi che non sopporti
Tre cose che hai perso
Tre cose che hai trovato
Tre volte che hai avuto fortuna
Tre bugie che hai detto
Tre cose che hai imparato da solo o da sola
Tre regali che hai fatto
Tre cose che ti fanno ridere sempre
Tre cose che hai fatto in vacanza
Tre città dove hai dormito
Tre concerti o spettacoli che hai visto
Tre cose che hai cucinato
Tre cose che hai fatto per sbaglio
Tre incontri strani
Tre soprannomi che hai avuto
Tre cose che tieni in camera
Tre cose che collezioni o collezionavi
Tre cose che ti hanno sequestrato
Tre volte che ti sei fatto o fatta male
Tre cose che sai dire in un'altra lingua
Tre libri che hai letto
Tre canzoni che sai a memoria
Tre compagni di scuola che ricordi
Tre cose che facevi in cortile o per strada
Tre insegnanti che hai avuto
Tre cose che hai fatto di notte
Tre mezzi strani su cui sei salito o salita
Tre cose che hai firmato
Tre parenti che non conosco bene
Tre vicini di casa che hai avuto
Tre cose che ti fanno arrabbiare
Tre cose che non hai mai fatto
Tre cose che vorresti fare entro un anno
Tre cose che hai fatto con i capelli
Tre cose che hai bevuto in viaggio
Tre cose che hai visto dal vivo
Tre cose che hai detto a uno sconosciuto
Tre cose che hai in tasca, in borsa o nel telefono
Tre cose che hai fatto al mare
Tre cose che hai fatto in montagna
Tre cose che hai fatto oggi
Tre cose successe la settimana scorsa
Tre cose che hai pensato la prima volta che mi hai visto
Tre cose che hai raccontato di me
Tre cose che ti piacciono della nostra casa o delle nostre case
Tre cose che ti ricordano me
Tre desideri che hai espresso
Tre messaggi che hai cancellato
Tre feste a cui sei stato o stata
Tre costumi di carnevale
Tre vestiti che non metti più
Tre cose che hai restituito a un negozio
Tre cose che hai riparato
Tre cose che ti spaventavano da piccolo o da piccola
Tre cose che hai fatto per scommessa
Tre volte che hai aspettato tantissimo
Tre cose che hai fatto senza dirlo a nessuno`.split('\n'));
