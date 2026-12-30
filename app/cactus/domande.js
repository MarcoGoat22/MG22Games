// Domande spinose: chi possiede i vasi risponde a voce, dicendo la verità o una bugia
const DOMANDE = `Guardami negli occhi: sotto questo c'è un fiore?|Se fosse il tuo compleanno, quale vaso mi faresti aprire?|Ti fidi di me abbastanza da dirmi la verità?|Quale vaso ti farebbe più piacere vedermi aprire?|Che faccia fai se tocco questo? E se tocco l'altro?|Il cactus l'hai messo tra i primi o tra gli ultimi?|Dimmi due cose su questo vaso: una vera e una falsa.|Da uno a dieci, quanto rischio?|Su questo vaso ci scommetteresti una cena?|Se ti sbagli a dirmelo, stasera lavi tu i piatti: allora, fiore o cactus?|Perché stai sorridendo?|Canta una canzone sul fiore che c'è qui sotto. C'è davvero un fiore?|Hai cambiato posto al cactus rispetto a prima?|Di che colore è quello che c'è qui sotto?|Che profumo sentirei aprendo questo vaso?|Se fossi al posto mio, lo apriresti?|Conta fino a tre e di' la prima parola che ti viene. Era una spina?|Quanti fiori hai davvero in fila?|Giura sul tuo piatto preferito: qui sotto si punge?|Dimmi «è un fiore» tre volte senza ridere.|Quale vaso speri che io non tocchi?|Che cosa racconteresti a un amico di questo vaso?|Ti dispiacerebbe se mi pungessi?|Fammi un indizio con una sola parola.|Questo vaso assomiglia più a te o a me?|Hai bluffato già in questa partita?|Se indovino, che cosa mi dai?|È più sicuro questo o quello accanto?|Chiudi gli occhi e indica un vaso: lo devo evitare?|Di' la verità solo questa volta: apro?|Il cactus è vicino al bordo o in mezzo?|Che voto daresti al tuo nascondiglio?`.split('|');
/* aggiunte del 31/12 */
DOMANDE.push(...`Se avessi il mio posto, quale vaso toccheresti per primo?
Giuralo sul tuo dolce preferito: qui c'è un fiore?
Quale vaso hai sperato che non guardassi?
Se apro questo, tra un minuto ridiamo o litighiamo?
Mi stai portando dove vuoi tu?
Dimmi un colore. Ora dimmi se c'è un fiore.
Che cosa diresti a una persona che sta per sbagliare?
Se fosse un quiz, quale risposta accenderesti?
Raccontami come hai scelto l'ordine dei vasi.
Quanto ti dispiacerebbe vedermi perdere?
Hai mai mentito a questo gioco? E adesso?
Se ti do un bacio, mi dici dov'è il cactus?
Quale vaso metteresti sul davanzale di tua madre?
Descrivimi questo vaso con tre aggettivi.
Mi stai aiutando o mi stai cucinando a fuoco lento?
Perché hai guardato proprio quel vaso?
Ripeti dopo di me: «qui sotto c'è un fiore». Ci credi?
Tra questi due, quale annaffieresti?
Quanti fiori hai messo in fila prima del cactus?
Se ti faccio il solletico, cambi risposta?
Che cosa stai pensando in questo preciso momento?
Mi consiglieresti di fermarmi?
Se il vaso potesse parlare, che cosa mi direbbe?
Dimmi la verità in rima.
Dimmi una bugia qualunque, così sento com'è la tua voce.
Quale vaso apriresti a occhi chiusi?
Sei una persona sincera? E da quanto?
Che profumo sento se mi avvicino a questo?
Quante volte hai già sorriso in questo giro?
Se perdo, mi consoli o festeggi?
Hai messo il cactus dove lo metterei io?
Rispondi in due parole: rischio o no?
Che numero pensi che stia pensando? E il vaso?
Fai la faccia che avresti se fosse un cactus. Ora l'altra.
Su che vaso faresti sedere il tuo peggior nemico?
Se torni indietro, cambi l'ordine dei vasi?
Quale di questi vasi ti sta più simpatico, e perché?
Il cactus è vicino o lontano dalla mia mano?
Mi fido. Faccio bene?
Quante bugie mi hai detto oggi, a parte questa?
Che consiglio mi darebbe la tua migliore amica o il tuo migliore amico?
Chiudi gli occhi e indica un vaso. Perché quello?
Se questo vaso fosse un film, sarebbe comico o drammatico?
Vuoi che apra il più vicino o il più lontano?
Scommetti un massaggio che qui c'è un fiore?
Dimmi il nome del fiore qui sotto. Subito, senza pensarci.
Hai più paura che ne apra uno o che mi fermi?
Che tempo fa sotto questo vaso?
Rispondi solo con un verso: fiore o cactus?
Se ti prendo la mano, senti che trema?
Che voto dai alla tua faccia seria?
Mi guardi da troppo tempo. Che cosa nascondi?
Se fossi in vacanza, a quale vaso manderesti una cartolina?
Quale vaso mi regaleresti per l'anniversario?
Il cactus ha un nome? Dimmelo, e dimmi dove abita.
Che cosa succede se tocco questo proprio adesso?
Fammi un complimento, poi dimmi dove non devo andare.
Sei tranquillo o tranquilla per davvero, o è teatro?
Se dico «apro», tu che cosa dici?
Hai cambiato piano mentre parlavamo?
Quale vaso eviterebbe un gatto?
Posso avere un indizio in cambio dei piatti lavati?
Quanto pesa la bugia che stai per dirmi?
Il fiore migliore è qui o altrove?
Se vinco io, che cosa vinco?
Mi hai già fregato una volta così, o è la prima?
Dimmi «ti voglio bene» indicando un vaso sicuro.
Il primo vaso che hai messo lo rimetteresti lì?
Che cosa hai provato quando ho allungato la mano?
Tra cent'anni, chi si ricorderà di questo cactus?
Se sbaglio, me lo rinfacci per una settimana?
Hai la faccia di chi ha un cactus. Lo sapevi?
Quale vaso apriresti al posto mio, se ci tenessi davvero?
Conta fino a tre e poi dimmi: fiore o cactus?
Che musica metteresti mentre apro questo?
Ti sto annoiando, o ti sto mettendo paura?
Quale vaso hai toccato per ultimo quando li sistemavi?
Secondo te, secondo me, dov'è il cactus?
Bisbigliami la verità. Nessuno ci sente.
Se dico che so già tutto, che cosa rispondi?
Vale di più la mia fiducia o questo punto?
Che cosa mi consiglia il tuo sopracciglio?
Mi lasceresti aprire questo se fosse l'ultima mano?
Hai preparato una trappola o una sorpresa?
Mettiti una mano sul cuore: lo apro?
Qual è il vaso più innocente del gruppo?
Che cosa diresti in tribunale su questo vaso?
Se scelgo male, chi paga la cena?
E se non ti credessi neanche un po'?`.split('\n'));
