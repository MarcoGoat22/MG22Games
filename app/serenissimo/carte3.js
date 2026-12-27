// Il Patto col mare (la storia che regge tutte le altre), le calli di notte, il Ridotto, il Carnevale
const CARTE_3 = `
#patto
sposa|pat|pri !_sposa t<7|È il giorno dello Sposalizio col Mare. Si esce in barca, si butta l'anello, si torna a pranzo. Ecco l'anello.|Lo butto|a-4 p+8 z-5 +_sposa +lancio|È un bell'anello, lo tengo|z+7 a+11 p-6 +_sposa +tenuto
sp2|gab|1 lancio|Il gabbiano posa qualcosa sulla scrivania. È bagnato. È l'anello dello Sposalizio.|Che strano|c+3 +respinto|Ributtatelo|a+5 +respinto
sp2b|spo|1 tenuto|(Gocciola sul tappeto.) Aspettavo un anello. Ho apparecchiato.|Chi è lei?|a+5 +respinto +incontro|Eccolo, eccolo|a-6 z-4 +respinto +incontro
sp3|spo|1 respinto !incontro d>1|(Una donna bagnata, in fondo alla sala. Nessuno l'ha vista entrare.) Ogni primavera un anello. Ogni primavera d'ottone.|Sono d'oro!|a+7 +incontro|Chi è lei?|a+3 +incontro
sp4|spo|1 incontro+1|Settecento anni fa uno di voi mi ha chiesto in moglie. Gli ho dato un'isola di fango e ci avete costruito una città. L'anello vero, però, non l'ho mai visto.|Chi era?|a+4 +patto|Rimedierò io|a-7 p+3 +patto
sp5|spo|incontro|(L'acqua del bicchiere trema.) Dorme bene, col mare sotto il letto?|Benissimo|a+9 c+3|Penso a lei|a-7 p+3
sp6|nba|1 patto|Mia nonna, e la nonna di mia nonna, sapevano una cosa sola del primo doge: giurò con un anello finto, e il mare non dimentica. Il mare affoga.|E l'anello vero?|a+3 +pista +barena|Che cosa ne fu di lui?|c-3 +pista +barena
sp7|can|1 pista !archi|Ha chiesto dell'archivio, Serenità? È umido, buio e ci si perde. Le sconsiglio di andarci di notte passando per le calli.|Ha ragione, no|c+5 +archi|Di notte, per le calli|c-3 +archi
sp8|tes|1 pagina|Sotto il mosaico più antico della basilica ce n'è un altro. È la faccia del primo doge. Venga a vedere, e si tenga a qualcosa.|Pulitelo tutto|z-5 +volto >sp9|Copritelo|c+6 +volto >sp9
sp9|tes|mai|Settecento anni, Serenità. E porta gli stessi occhiali del suo cancelliere.|Non è possibile|c-5|Chiamatemi Ormesino|c-3 >sp10
sp10|can|volto !confess|Sì. Sono io. Il primo doge. Ho dato al mare un anello d'ottone perché quello d'oro mi serviva per pagare i pali. E lei mi ha tolto la morte.|Settecento anni?|c-4 +confess >sp11|Lei mi ha mentito|c-9 p+3 +confess >sp11
sp11|can|mai|Ho servito ogni doge sperando che uno trovasse il coraggio che io non ho avuto. L'anello è dietro i denti del leone. Servono tre chiavi: una ce l'ha lui, una il mare, una la porto al collo.|Me la dia|c+3 +chiave3|Perché non l'ha fatto lei?|p+3 +chiave3
sp12|can|confess !chiave2 !_sug|Le manca la chiave del mare. Se fossi in lei cercherei tra chi il mare lo deruba di mestiere.|I pirati?|c-2 +_sug|Il Consiglio?|c-5 p+4 +_sug
sp13|leo|confess !chiave1 !_sug2|Vuoi quello che ho dietro i denti. Prima finiamo gli indovinelli. Sono di pietra, non di gomma.|Sono qui|p+2 +_sug2|Ho fretta|a+4 +_sug2
sp14|leo|chiave1 chiave2 chiave3 !anello|Tre chiavi. Finalmente. Fai piano con l'ultimo dente.|(Gira le chiavi)|+anello >sp15|Domani|a+6
sp15|can|mai|Eccolo. Era più piccolo, nel mio ricordo. È suo, adesso. Quello che ne farà deciderà che cosa sarà di Salmastra.|Ci devo pensare|+_pensa|Andiamo in riva al mare|>fin1
sp16|spo|anello|So che ce l'hai. Lo sento da qui, come si sente un dente.|Vengo in riva al mare|>fin1|Non ancora|a+10 p-3
fin1|spo|mai|(Alba. Nessuno in giro. L'acqua arriva alle scarpe e si ferma.) Allora?|Lo restituisco|>fin2|Me lo infilo al dito|>fin3
fin2|spo|mai|(Prende l'anello e lo guarda a lungo.) È bello. Settecento anni in ritardo, ma bello. E adesso, che cosa mi chiedi?|Niente. Siamo pari|^pace|Di venire con lei|^sposo
fin3|spo|mai|(L'acqua si tira indietro di colpo, fino all'orizzonte.) Col mio anello al dito, comandi tu. Il mare o la città?|Comando il mare|^padrone|Comando che torni a casa|^sommersa
#calli
n0|nan|archi !pagina !_calli t>2|È notte, Serenità, e io non ho visto niente. Se vuole andare a cercare quello che sa lei, la lascio alla riva. Prima dell'alba torno.|Un'altra notte|c+2|Andiamo|+_calli >n1
n0b|pul|1 !pagina archi pulce !puad|Io le calli le so tutte. Per l'archivio: segui la lanterna, passa il ponte, non fidarti dei gatti e vai dove l'acqua fa rumore.|Me lo segno|p+3|Vieni con me?|p+5
n1|l_ca|mai|(Una calle stretta. A sinistra una lanterna accesa. A destra odore di pane.)|Verso la lanterna|>n2|Verso il pane|>n3
n2|l_po|mai|(Un ponte senza parapetto. Oltre, il buio. Di fianco, una scala che scende.)|Passo il ponte|>n4|Scendo la scala|>n5
n3|l_pr|mai|(Un forno. Dentro impastano già. Il fornaio la riconosce e fa finta di no.)|Compro una pagnotta|z-2 p+5 >n1|Esco dal retro|>n5
n4|l_pz|mai|(Una piazzetta con un pozzo. Un gatto indica una calle con la coda. Dall'altra parte si sente gocciolare.)|Seguo il gatto|>n6|Seguo il gocciolio|>n7
n5|l_ri|mai|(Una riva. L'acqua dorme. Una voce, da sotto:) Hai perso la strada o l'anello?|Tutti e due|a-5 >n1|Rispondo un'altra volta|a+4 >n8
n6|gat|mai|(Quaranta gatti in cerchio. Stanno votando qualcosa. Si voltano tutti insieme.)|Mi scuso ed esco|p+3 >n4|Alzo la mano anch'io|p+7 +gatti >n8
n7|l_pr|mai|(Una porta bassa, con sopra un libro di pietra. La chiave è nella toppa. È strano che ci sia.)|Entro|>n9|Busso prima|>n9
n8|nan|mai|È l'alba, Serenità. Salga. Ha le scarpe di uno che non ha trovato quello che cercava.|Ci riproverò|c-3 -_calli|Parla piano|c+3
n9|l_cr|mai|(L'archivio. Settecento anni di carte. Il primo volume si apre da solo sulla prima pagina: tagliata. Ma sul foglio dopo è rimasta la firma, al contrario.)|La leggo allo specchio|c-4 +pagina =calli:La firma allo specchio >n10|Strappo il foglio|c-7 +pagina =calli:La firma allo specchio >n10
n10|l_cr|mai|(Allo specchio si legge un nome che comincia con la O. Il resto l'ha mangiato l'umido.)|O come?|c-2|Torno a casa|p+2
#ridotto
rd1|ved|t>6 !_rid|Al Ridotto stasera si gioca a carte alte. Si entra con la maschera e si esce col vestito, se va bene.|Passo|c-3 z+2 +_rid|Mi siedo|z-6 c+4 +_rid >rd2/rd2/rd2p
rd2|msk|mai|Carta alta, vince lei. La posta raddoppia, se vuole. O si alza da persona saggia.|Mi alzo|z+12|Raddoppio|>rd3/rd3/rd2p
rd2p|msk|mai|Che peccato. Il banco ha un re e lei un tre di coppe. Un bel tre, comunque.|Pago ed esco|z-7|Rivincita!|z-8 >rd2/rd2p
rd3|msk|mai|Ancora sua! La sala si è zittita. La vedova ha smesso di sventolarsi.|Mi alzo adesso|z+20 p+4|Ancora una|>rd4/rd2q/rd2q
rd4|ved|mai|Il banco è saltato, Serenità. È la prima volta da trent'anni. Tenga: non sono soldi, è un portafortuna. Ha un doppio fondo.|Che cos'è?|z+20 *forziere =ridotto:Il banco è saltato|La ringrazio|z+18 c+5 *forziere =ridotto:Il banco è saltato
rd2q|msk|mai|Tre di coppe. Di nuovo. A questo punto direi che la carta le vuole bene.|Resto in camicia|z-16 p+6|Metto sul tavolo il corno|§corno
#carnevale
cv1|buf|inv !_carn|È Carnevale! Per tutto l'inverno nessuno sa chi è nessuno. Il che, in Consiglio, cambia poco.|Maschere vietate|c+7 p-12 +_carn|Si balla|p+10 c-6 z-5 +_carn ~carnevale
cv2|msk|_carn inv|Bella maschera, la sua. Da doge. Ne ho viste sei stasera, ma la sua cammina peggio.|Grazie|p+5|La mia è vera|c-4 p+3
cv3|msk|_carn inv|Mi hanno chiesto di pugnalare il doge, ma siete in sei vestiti uguali. Lei quale sarebbe?|Quello laggiù|c-6 p+3|Il buffone|p+6 c+3
cv4|msk|_carn inv|Facciamo un gioco: le dico una verità, ma non le dico su chi. Qualcuno qui stasera ha venduto i pali del suo palazzo.|Chi?|z+9 c-6|Anche i miei?|a+7 p+4
cv5|msk|_carn inv|Balliamo? Non le chiedo il nome, non le pesto i piedi, a mezzanotte sparisco.|Un ballo|p+7 c-3 +ballo|Non so ballare|p+3 c+3
cv6|msk|1 ballo|(A mezzanotte la maschera cade. Sotto non c'è nessuno: solo una pozzanghera.)|Mi mancherà|a-7 =carnevale:Un ballo con l'acqua *perla|Chi pulisce?|a+5 =carnevale:Un ballo con l'acqua *perla
cv7|buf|1 _carn t>5|Tradizione vuole che l'ultimo giorno di Carnevale il re dei matti governi la città fino a sera. Il re dei matti sarei io.|Fino a sera|p+12 c-10 >cv8|Basto io|c+5 p-6
cv8|buf|mai|Ho abolito il lunedì, nominato conte un piccione e abbassato il pane. Mi sono anche dimesso, mi annoiavo.|Il pane resta basso|p+12 z-8 *pane =carnevale:Il re dei matti|Il lunedì torna|c+8 p-3 *pane =carnevale:Il re dei matti
#vari
|cuo|_carn inv|Ho fritto diecimila frittelle. Ne sono rimaste nove. Le ho qui, sono per lei. Otto.|Al popolo|p+9 z-4|Tutte e otto|c+4 z-3 p-3
|pes|peste|Dicono che l'aceto tiene lontano il morbo. Tiene lontano anche i clienti.|Aceto gratis|z-6 p+8|Aglio, allora|p+3 c-3
|can|guerra|Il Consiglio vuole un discorso alla nazione. Breve, che la nazione è occupata.|Vinceremo|c+8 p+3 z-4|Torneranno tutti|p+10 c-6
|amb|corsa|Una certa Barbacorta ha preso nove delle nostre navi. Aveva una lettera firmata da lei.|È una firma falsa|c+7 z-6|Bella calligrafia, eh?|p+7 +tens c-4
|cel|lazz|All'isola dei malati ora è rimasto solo un giardino. Ci vengono buonissimi i pomodori.|Un cesto a palazzo|p+6 z+3|Un ospedale vero|z-10 p+12
|ste|calen|Domani acqua alta alle sei e undici. Dica alla sua cantina di alzarsi.|Grazie|a-9 p+4|Alle sei dormo|a+6 c+3
|gat|gatti|Miao. (Dietro di lui, in silenzio, altri trentanove.)|Quaranta sardine|z-7 p+10|Ne parliamo in Consiglio|c-7 p+4
|mae|t>8 op3f|Le ripropongo «Il doge tritato». In città ormai la fischiettano anche i condannati.|Una replica|p+9 z+4 c-5|Mai più|c+6 p-5
|ban|caflib|La tassa sul caffè renderebbe più della tassa sul sale. La gente può vivere senza sale.|Tassa la tazzina|z+14 p-10|Il caffè non si tocca|z-3 p+9
|bon|rino|Mi chiedono tutti un rinoceronte. Ho cominciato a vendere cavalli con un cono sul naso.|È una truffa|c+6 p+3 z-4|Voglio la metà|z+12 p-6
|arc|porte3|Hanno cominciato a sposarsi, sulle Porte del Mare. Dicono che porta bene perché non si muovono.|Tassa sulle nozze|z+9 p-4|Fiori sulle Porte|z-5 p+9
|nes|gzlib|Ho letto la Gazzetta. Dice che io non esisto. Per una volta sono informati bene.|Un'intervista|p+7 c-6|Resti inesistente|c+7 p-3
|bar|corsa|Una galea di Petrosa si è arresa da sola. Dice che da noi si mangia meglio.|Un piatto in più|p+8 z-5 c-3|Tenete la galea|z+13 c+4
|pul|pulce !puad|Lo sa che dal tetto del palazzo si vede tutto? Anche lei che fa le facce allo specchio.|Fammi vedere|p+7 c-4|Scendi di lì|c+4 p-3
|pul|pulce !puad|Ho contato i ricchi e i poveri. Mi sono finiti prima i ricchi.|E allora?|p+6 z-5|Conta meglio|c+5 p-6
|pu2|puad|Mi ricordo quando in questa stanza rubavo i dolci. Li tiene ancora nel secondo cassetto?|Terzo, adesso|p+6 z-2|Quali dolci?|c+3 p+3
|pu2|puad|I ragazzi del porto non sanno leggere, ma sanno benissimo quando li si prende in giro.|Maestri al porto|z-9 p+13|Meno prese in giro|p+5 c-4
|pio|v27|Gli altri prigionieri hanno chiesto la cella ventisette. Dicono che porta fuori fortuna.|A sorteggio|p+7 c-4|Muratela|c+6 z-4
|nan|nanok|Breccia mi ha insegnato a dire «ti voglio bene» in petrosano. È un silenzio di dieci minuti.|Che poesia|p+7|Come si dice «tasse»?|z+7 p-3
|can|a>58 t>4|L'acqua alta di stanotte ha portato via il tappeto della sala grande. L'hanno visto passare davanti a Petrosa.|Recuperatelo|z-6 c+4|Dighe, non tappeti|z-9 a-11
|nba|a>62|Mettete fuori dalla porta un piattino di sale. Il mare lo assaggia, sente casa sua e si ferma.|Un piattino per porta|a-10 z-5 p+4|Superstizioni|a+5 c+5
|nba|a<38|L'acqua è andata via offesa. Bisogna cantarle qualcosa, ma intonati.|Canta tutta la città|a+12 p+7 c-4|Canto io solo|a+8 c-3
|nan|a<40|Ieri ho remato nel fango per un'ora. Il cliente era commosso. Poi ho capito che eravamo ancora al molo.|Riapriamo i canali|a+13 z-9|Portantine|z+4 p-6
|pes|c>62|Al mercato dicono che i nobili decidono pure il prezzo delle seppie. Che cosa ne sanno, loro, delle seppie?|Decida lei, Catina|c-13 p+9|Ne sanno d'inchiostro|c-6 p+5
|buf|c>62|Ho imitato i Dieci davanti ai Dieci. Hanno riso in nove. Adesso cercano il decimo.|Proteggete il buffone|c-10 p+7|Che imiti me|c+3 p+6
|con|p>68|Hanno battezzato nove bambini col suo nome in una settimana. Il Consiglio trova la cosa preoccupante.|Un regalo a ognuno|z-8 p+5|Cambiate nome ai bambini|p-13 c+7
|ban|z<30|Abbiamo impegnato il candelabro, la carrozza e il cancelliere. Il cancelliere ce l'hanno ridato.|Un prestito dai nobili|z+16 c+10|Dazio al porto|z+15 p-10
|bon|z<30|Voglio pagare io le strade, Serenità. In cambio, ci metto il mio nome. Su tutte.|Via Bonaventura uno|z+17 c-8|Le strade non si vendono|z-3 p+6
|cap|z>66|Con la cassa così piena, i pirati ci mandano i saluti. E un disegno del palazzo, molto preciso.|Navi nuove|z-16 c+7|Un po' alla gente|z-13 p+12
`;
const CARTE = (CARTE_1 + CARTE_2 + CARTE_3);
