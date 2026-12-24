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
