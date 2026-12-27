// Le storie: ognuna va avanti anche da un doge all'altro e può finire in più modi
const CARTE_2 = `
#pulce
pu1|nan|1 t>3|Ho preso questa col corno ducale in mano. Si chiama Pulce, ha otto anni e corre più di me in barca.|Lasciatela andare|p+7 c-4 +pulce +pustr >pu1b|Un posto a palazzo|z-4 p+5 +pulce +pupal >pu1c
pu1b|pul|mai|Il corno non lo volevo rubare. Volevo vedere se ci stavo dentro tutta.|E ci stavi?|p+4|Torna quando vuoi|p+3 c-2
pu1c|pul|mai|Una stanza tutta per me? E gli altri diciannove dove li metto?|Quali altri?|z-5 p+6|Diciannove coperte|z-9 p+11
pu2|pul|1 pulce+1 pupal !puad|Ho imparato a leggere. Ho cominciato dalle sue lettere private. Scrive bene, ma si ripete.|Dalle un maestro|z-5 c+4 +pulib|Portala al porto|a+3 p+5 +pumar
pu3|pul|1 pulce+1 pustr !puad|Ho un esercito. Siamo in ventisei. Il più grande ha undici anni e la spada è un mestolo.|Una scuola per tutti|z-10 p+10 +pulib|Un tamburo, piuttosto|p+8 c-6 +pufol
pu4|cap|1 pumar pulce+4|Questa ragazza si arrampica sull'albero e grida ordini. I marinai hanno cominciato a eseguirli.|Fatela scendere|c+4 p-5 -pumar +pulib|Datele una divisa|p+7 z-4
pu5|can|1 pulib pulce+4|La ragazza ha corretto tre errori nella Costituzione. Uno era il titolo.|Correggeteli|c-9 p+5|Ridatele le bambole|c+5 p-6 -pulib +pufol
pu6|pes|1 pufol pulce+4|Quella Pulce parla in piazza e la gente posa le ceste per ascoltarla. Io ho posato pure il pesce.|Ascoltiamola anche noi|p+11 c-8|Che cosa vuole?|c+4 p-3
pu7|pu2|1 pumar pulce+9|Ammiraglia Pulce, Serenità. Non ridono più, del nome. Avrei una flotta da ammodernare.|Tutto quello che serve|z-14 c-4 p+9 +puad|Prima impara la pazienza|c+6 p-4 +puad
pu8|pu2|1 pulib pulce+9|Ho letto l'intero archivio. Manca una pagina, la prima. Qualcuno l'ha tagliata con molta cura.|Trova chi è stato|c-7 +puad +pista|Lascia stare i morti|c+6 +puad
pu9|pu2|1 pufol pulce+9|Le porto diecimila firme. Metà sono croci, ma sono croci convinte. Vogliamo votare anche noi.|Un posto in Consiglio|p+15 c-15 +puad|Il popolo ha già me|p-13 c+8 +puad
pu10|pu2|1 puad pulce+13|Mi ricordo di quando ci stavo dentro tutta, nel corno. Credo che adesso mi vada bene di misura.|Alla mia morte, tocca a te|c-8 p+10 +pudoge|Il corno pesa, credimi|p-3 +punno >pu11
pu11|pu2|mai|Allora faccio altro. Ci sono ventisei bambini, là fuori, con un mestolo in mano.|Una casa per tutti loro|z-12 p+15 =pulce:La casa dei ventisei|Vai, e fatti sentire|p+9 =pulce:La voce della piazza
pu12|can|1 _pul|Serenità. Le faccio notare che ha rubato questo corno tanti anni fa e che adesso è suo. Il furto è prescritto.|Tengo il corno|c+6 p+6 =pulce:Da ladra a doge|E se lo togliessi a tutti?|p+9 c-10 =pulce:Da ladra a doge >>6:rep1
rep1|pu2|mai|Serenità, sono io che parlo allo specchio. Un giorno solo, tutti i cittadini, una scheda in mano. Niente più corno.|Non ancora|c+5 p-4 >>14:rep1|È ora|p+12 c-12 >rep2
rep2|con|mai|Una testa, un voto? E a chi ha una parrucca, ne spettano due?|Uno. Come al suo stalliere|c-12 p+12 >rep3|Ripensiamoci|c+9 p-14
rep3|can|mai|Ho servito tutti i dogi di questa città. Se firma, lei è l'ultimo. Non le nascondo che mi tremano le mani.|Firmo|^repubblica|Ancora un po' di corno|p-12 c+10
#gatto
ga1|can|1 t>5|C'è un gatto seduto al posto del consigliere Dandolone, che è malato. Nessuno se n'è accorto per due sedute.|Fuori il gatto|c+5 p-4 >>5:ga1b|Lasciatelo finire|p+6 c-4 +gatto
ga1b|gat|mai|Miao.|Bentornato|p+4 +gatto|Chi l'ha fatto rientrare?|c+3 +gatto
ga2|gat|gatto !gacon|Miao.|Una sardina|z-2 p+5|Pussa via|p-5 c+3
ga3|can|1 gatto+1|Il gatto ha votato. La sua zampata sul bilancio è stata decisiva. Era contrario.|Il voto vale|c-8 p+9 z+4 +gacon|Voto nullo|c+7 p-5 +gacon
ga4|ban|1 gacon gatto+2|Da quando c'è il gatto la zecca non ha più topi. Neanche il tesoriere si fa più vedere.|Uno stipendio al gatto|z-3 p+7 +gaste|Sospetto del tesoriere|z+11 c-6
ga5|nes|1 gacon gatto+3|Ho pedinato il gatto per una settimana. Entra in tutte le case, sa tutto di tutti e non dice niente. Vorrei assumerlo.|È già consigliere|c-5 p+5|Assumetelo|c+9 +gaspia
ga6|gat|1 gaspia|Miao. Ha posato un topo sulla scrivania. Il topo ha un sigillo di Petrosa.|Leggete il topo|c+7 z+5 +pista2|Bravo gatto|p+5
ga7|con|1 gacon gatto+4|Mi hanno appena detto che ho perso un'elezione contro un gatto. Di stretta misura.|Riconteggio|c+9 p-9|È la democrazia|p+11 c-10 +gavot
ga8|can|1 gavot gatto+5|Gira una proposta: se lei dovesse mancare, il prossimo doge ha già quattro zampe e l'appoggio del mercato.|È un'ottima idea|p+10 c-9 +gatdoge|Preferisco i bipedi|c+7 p-6 =gatto:Consigliere a vita
gac1|can|1 _gat|Miao, Serenità. Pardon: buongiorno. Il Consiglio aspetta il discorso d'insediamento.|Miao|p+10 c-3|Mrrr|p+6 c+4
gac2|amb|1 _gat|Il mio governo esige una risposta entro sera sulla questione dei confini.|Miao|p+7 c+5 -guerra|(Butta giù il calamaio)|p+9 c-6
gac3|con|1 _gat|Con tutto il rispetto, sta dormendo sul trattato.|(Continua a dormire)|c-8 p+8|Miao|c+6
gac4|pat|1 _gat t>8|Dopo attenta preghiera devo riconoscere che è il doge più saggio che abbiamo avuto.|Miao|p+9 =gatto:Sua Serenità il gatto|(Si lecca una zampa)|c+6 =gatto:Sua Serenità il gatto
#petrosa
gu1|amb|1 t>7|Un vostro pescatore ha pescato un pesce nelle nostre acque. Il pesce era nostro. Vogliamo il pesce, o la guerra.|Ridategli il pesce|c-6 p-7 +pesce|È già stato mangiato|p+9 c+4 +pesce +tens
gu2|cap|1 tens t>3|Le navi di Petrosa sono all'orizzonte. Sono ferme. Con le navi di pietra è difficile capire.|Uscite incontro|c+6 z-8 +guerra ~guerra >gu3|Aspettate|a-3 p-4 >gu2b
gu2b|amb|mai|Vedo che non reagite. Il mio governo lo trova offensivo.|Allora reagiamo|c+7 z-6 +guerra ~guerra|Un invito a cena|z-8 p+5 -tens +tregua
gu3|cap|mai|Serenità, abbiamo vinto la prima battaglia. O loro hanno perso la rotta, è un punto dibattuto.|Festeggiamo|p+11 z-6|Inseguiamoli|z-7 c+7
gu4|cap|guerra|Servono remi, corda e uomini. In quest'ordine, dicono gli uomini.|Tutto e subito|z-13 c+6 p-5|Fate con quello che c'è|p-6 c-6 z+3
gu5|pes|guerra|Mio nipote è partito con la flotta. Ha quindici anni e gli va grande anche il cappello.|Fatelo tornare|p+11 c-8|Tornerà ammiraglio|p-12 c+6
gu6|ban|guerra|La guerra costa duecento zecchini al giorno. La pace ne costava dodici, ma era meno pittoresca.|Tassa di guerra|z+15 p-13|Prestito dai nobili|z+12 c+13
gu7|amb|guerra|Da ambasciatore e da nemico, le porto questo sasso. Da noi vuol dire: parliamone.|Gli ridò il sasso|c+8 p-5|Parliamone|c-8 p+6 >gu8
gu8|amb|mai|La pace è semplice: voi ci date un'isola, noi vi diamo un sasso più grande.|L'isola delle capre|p-4 c-9 -guerra ~-guerra -tens +tregua|Un matrimonio, piuttosto|c+7 z-7 -guerra ~-guerra -tens +nozze
gu9|cap|1 guerra puad|L'ammiraglia Pulce ha un piano. Prevede la nebbia, trecento zucche e una lanterna in ognuna.|Avanti con le zucche|z-6 p+12 -guerra ~-guerra -tens +tregua =petrosa:La battaglia delle zucche|Un piano serio, per favore|z-10 c+8
gu10|amb|1 tregua+1|Il mio governo le regala un sasso con dentro un altro sasso. È il nostro massimo.|Lo metto in sala del trono|c+5 p-3 +sasso|Un vetro in cambio|z-7 p+7 +amici
gu11|amb|1 tregua+3 !nozze|A Petrosa hanno assaggiato il vostro risotto. Il Senato ha pianto. Piangevano sassolini, ma piangevano.|Trattato del risotto|z+10 p+9 c-4 +amici =petrosa:La pace del risotto|Segreto di Stato|c+8 p-5
gu12|nan|1 nozze|Serenità, quella che deve sposare il figlio del Senatore di Petrosa è mia cugina. Lei dice che lui parla poco.|È di pietra, è timido|c+6 p-3 >gu13|Che si conoscano prima|z-5 p+8 >gu13
gu13|amb|mai|Gli sposi si sono visti. Si sono guardati per sei ore. Mi dicono che è andata benissimo.|Evviva gli sposi|z-10 p+13 c+6 +amici =petrosa:Il matrimonio di pietra|Sei ore?|p+6 +amici =petrosa:Il matrimonio di pietra
gu14|amb|amici|Un omaggio da Petrosa per i suoi anni di governo: un cuscino. È di pietra, ma l'intenzione è morbida.|Lo provo stanotte|c+6 p+4|Ne mando uno di piume|z-4 p+7
#peste
pe1|cor|1 t>9 T>45|Tre marinai con la febbre e il collo gonfio. Non vorrei dire quella parola.|La dica|c-4 p-5 +peste ~peste >pe2|Non la dica|p+3 +peste +pezit ~peste
pe2|cor|mai|Peste. Ecco, l'ho detta. Adesso bisogna chiudere il porto o chiudere gli occhi.|Chiudete il porto|z-15 p+6 +qua|Chiudete gli occhi|z+4 p-12
pe3|cor|peste|La maschera col becco serve a tenere lontana l'aria cattiva. E gli amici, purtroppo.|Maschere per tutti|z-10 p+10|Ne porto una anch'io|p+4 c-5
pe4|pat|peste|Il popolo vuole una processione contro il morbo. Tutti insieme, stretti stretti.|Processione|p+8 c+5 +pepeg|Si prega dalle finestre|p-6 c-5 +qua
pe5|ban|peste qua|Col porto chiuso non entra una moneta. Non entra neanche la peste, ma quella non paga dazio.|Tenete chiuso|z-12 p+6 +qua2|Riaprite di notte|z+12 p-10 +pepeg
pe6|cor|peste pepeg|I malati sono raddoppiati. Li ho contati due volte e poi mi sono seduto.|Un'isola per curarli|z-13 p+12 +lazz -pepeg|Pregate|c+5 p-13
pe7|cel|peste !lazz|Noi suore curiamo chi arriva. Siamo in dodici, loro in trecento. Ci manca un'isola.|Prendete la mia|z-9 p+13 +lazz|Non ho isole libere|p-12 c+5
pe8|cor|peste+1 lazz|Da nove giorni nessun nuovo malato, Serenità. Al decimo mi tolgo la maschera.|Aspettiamo il decimo|p+13 -peste -qua -pepeg ~-peste =peste:L'isola delle suore >pe10|Festa subito!|p+15 z-6 -qua -pepeg ~-peste -peste =peste:L'isola delle suore
pe9|cor|peste+2|È passata, Serenità. Non l'abbiamo mandata via noi, si è stancata lei.|Una chiesa per ringraziare|z-15 c+9 p+6 -peste -qua -pepeg ~-peste =peste:La chiesa del grazie|Un minuto di silenzio|p+5 c-4 -peste -qua -pepeg ~-peste =peste:La chiesa del grazie
pe10|cor|mai|Le ho preparato un regalo: è la ricetta contro il veleno dei topi. Funziona anche col veleno dei nobili.|La tengo in tasca|*antidoto p+3|La provi lei per primo|*antidoto c-3
#porte
po1|arc|1 a>50 t>4|Ho inventato le Porte del Mare. Enormi cancelli: quando l'acqua sale, si alzano e il mare resta fuori. Tre anni di lavoro.|Troppo bello|z+3 c-5 >>12:po1b|Cominciate|z-13 p+8 +porte
po1b|arc|mai|Riguardo alle Porte del Mare: ho cominciato lo stesso, per portarmi avanti.|E va bene|z-9 c+4 +porte|Con che soldi?|z-6 c-4 +porte
po2|arc|1 porte+1|Le Porte vanno benissimo. Servono altri tre anni e il doppio dei soldi. Tutto secondo i piani, che ho cambiato.|Continuate|z-14 p+4 +porte2|Prima i conti|c-6 z-3 +porte2 +contip
po3|ban|1 contip|Ho guardato i conti delle Porte. C'è una voce «varie» che è più grande delle Porte.|Che cos'è «varie»?|c-10 z+12 +varie|Meglio non saperlo|c+9 z-8
po4|nes|1 varie|«Varie» ha una villa in campagna, una parrucca nuova e siede in Consiglio alla sua destra.|Arrestatelo|c-13 p+14 z+8 +arrcon|Alla mia destra?|c+7 p-5
po5|gab|1 porte2+1|I gabbiani hanno fatto il nido sulle Porte. Sono l'unica cosa finita di tutto il cantiere.|Non toccate i nidi|p+7 z-5|Via i nidi|p-6 c+4
po6|arc|1 porte2+2|Sono pronte! Mancano solo i cardini. E una porta. Ma dal lato giusto fanno impressione.|Ultimo sforzo|z-15 c+5 +porte3|Basta: si demolisce|p-8 z+9 =porte:Il monumento allo spreco -porte2
po7|arc|1 porte3 a>55|Serenità, l'acqua sale. Per la prima volta possiamo provarle. Tiro la leva?|Tira|a-24 p+14 +portefun >po8|Non mi fido|a+6 p-6
po8|spo|mai|Avete messo una porta. A me.|Era per bussare|a+8 c-3 =porte:Funzionano (e a lei non piace)|Restiamo buoni vicini?|a+4 p+4 =porte:Funzionano (e a lei non piace)
po9|arc|portefun a>62|L'acqua è alta. Alzo le Porte?|Alzale|a-18 z-7|Costa troppo|a+5 z+3
#rinoceronte
ri1|bon|1 t>4 T>20|Le ho portato un regalo dal viaggio. Pesa duemila libbre, ha un corno anche lei e si chiama Clementina.|Dove la metto?|z-6 p+9 +rino|Riportala indietro|c+5 p-6 >ri1b
ri1b|bon|mai|Ha già mangiato la passerella, Serenità. Indietro non si torna.|Ah|p+5 z-5 +rino|Benvenuta, Clementina|p+9 z-6 +rino
ri2|rin|rino !rivia|(Clementina la guarda. Sta masticando un arazzo del Trecento.)|Che lo finisca|p+7 z-7|Un cavolo in cambio|z-3 c+4 p+2
ri3|pes|1 rino+1|La gente fa la fila per vedere la bestia. Si chiede chi porta meglio il corno, tra lei e lei.|Biglietto d'ingresso|z+13 p-4|Ingresso libero|p+12 z-4
ri4|pat|1 rino+1|Clementina è entrata in basilica. Si è inginocchiata. O è inciampata, ma i fedeli hanno già deciso.|È un miracolo|p+12 c-6 +risan|È inciampata|c+6 p-6
ri5|amb|1 rino+2|Il mio governo offre mille zecchini per Clementina. Il Senato vorrebbe cavalcarla. A turno.|Venduta|z+20 p-15 -rino +rivia =rino:Senatrice a Petrosa|Non è in vendita|p+9 c+4
ri6|cor|1 rino+3|Clementina è triste, Serenità. Ho provato con le sanguisughe, ma Teresa si è rotta un dente.|Cercatele un compagno|z-12 p+8 >>6:ri7|Un'isola tutta per lei|z-8 p+12 =rino:L'isola di Clementina +rivia -rino
ri7|bon|mai|Trovato! Si chiama Agostino. La nave ha viaggiato molto bassa.|Fateli conoscere|p+14 z-5 =rino:Clementina e Agostino|Due?!|z-9 p+8 =rino:Clementina e Agostino
#stelle
st1|ste|1 t>4|Ho costruito un tubo con due vetri. Ho guardato la luna. Ha le montagne. E la luna, Serenità, tira l'acqua.|La tira?|a-3 c-3 +stella|Non lo dica al Patriarca|c+4 p-2 +stella
st2|pat|1 stella+1|Quella Stellaria dice che è la luna a muovere il mare. Allora che cosa ci sto a fare io, coi miei salmi?|Processatela|c+9 p-6 +proces >st3|Ognuno col suo mestiere|c-8 p+5 +stlib
st3|ste|mai|Se dico che mi sono sbagliata la luna smette? Me lo chiedo da scienziata.|Dica che ha sbagliato|c+8 p-5 +abiura >st4|Dica quello che ha visto|c-12 p+11 +stlib
st4|ste|mai|Mi sono sbagliata. (Piano:) Però tira.|Ho sentito|p+4 =stelle:Però tira|Non ho sentito|c+5 =stelle:Però tira
st5|ste|1 stlib+1|Ho fatto il calendario delle maree. Giorno per giorno, per cento anni. Ho sbagliato solo un giovedì.|Stampatelo|z-7 p+13 a-4 +calen|Teniamolo segreto|c+10 z+5 +calseg
st6|can|1 calen|Col calendario di Stellaria la gente sposta i mobili un'ora prima. Non mi abituo a vederli ordinati.|Una cattedra per lei|z-9 p+9 =stelle:La professoressa della luna *cannocchiale|Una medaglia|z-4 c+4 =stelle:La professoressa della luna *cannocchiale
st7|nes|1 calseg|Con le maree in tasca ieri abbiamo visto arenarsi quattro navi di Petrosa. Che peccato.|Che peccato|c+9 z+9 =stelle:Un segreto di Stato|Andate ad aiutarle|p+9 c-7 =stelle:Un segreto di Stato
#prigioniero
v1|pio|1 t>6|Il prigioniero della ventisette è evaso. Poi è tornato: aveva dimenticato il cappello.|Raddoppiate le guardie|z-6 c+5 +v27|Voglio conoscerlo|p+4 c-4 +v27 >v2
v2|v27|mai|Serenità! Finalmente qualcuno del mestiere. Anche lei vive in un palazzo da cui non può uscire.|Perché è dentro?|p+3 >v3|Io ho la chiave|c+4 >v3
v3|v27|mai|Ufficialmente per debiti. In realtà ho visto chi ha tagliato la prima pagina dell'archivio. Ma ho una memoria che va a cioccolata.|Cioccolata|z-4 +pista +v27am|Pane e acqua|c+5 p-3
v4|pio|1 v27+1|La ventisette ha scavato un tunnel. È uscito nella ventotto. Adesso sono in due e giocano a carte.|Separateli|c+5 p-4|Che continuino|p+6 c-4 +v27am
v5|v27|1 v27+2|Le propongo un affare. Lei mi lascia una finestra aperta, io le lascio la mappa di tutte le uscite segrete del palazzo.|Finestra aperta|c-8 p+6 *chiave >v6|Finestra sbarrata|c+8 p-4 >>5:v7
v6|pio|mai|La ventisette è vuota. Ha rifatto il letto, ha lasciato la mancia e un biglietto: «Servizio eccellente».|Incorniciatelo|p+7 =v27:Fuga con mancia|Inseguitelo piano|c+4 =v27:Fuga con mancia
v7|pio|mai|Evaso lo stesso, Serenità. Dal tetto. Di sotto c'era una folla che applaudiva, credevano fosse teatro.|Era teatro|p+9 c-7 =v27:Salto con applauso *chiave|Arrestate la folla|p-12 c+8 =v27:Salto con applauso
#opera
op1|mae|1 t>5|Ho scritto un'opera. Alla fine del terzo atto crolla il teatro. È una metafora, ma servono i soldi per ricostruirlo.|Si metta in scena|z-10 p+7 +opera|Una metafora più piccola|c+4 z-4 +opera
op2|mae|1 opera !op3f|Il tenore vuole un'aria in più, il soprano ne vuole due in meno al tenore. Il coro vuole mangiare.|Accontentate il tenore|c+6 z-4 +opten|Accontentate il coro|p+8 z-5 +opcoro
op3|ref|1 opera|Ho stampato i manifesti. L'opera si chiama «Il doge tradito». È uscito «Il doge tritato». Biglietti esauriti.|Correggete|z-5 p-4 +op3f|Aggiungete il sangue finto|p+10 z+7 +op3f
op4|mae|1 op3f|È la sera della prima. C'è tutta la città. Il protagonista ha perso la voce e lei, mi dicono, conosce la parte.|Canto io|c-9 p+8 >op5/op6|Canti il suggeritore|p+5 z+6 =opera:Trionfo del suggeritore ~opera
op5|mae|mai|Undici minuti di applausi. Un consigliere è svenuto. Un altro ha chiesto se era previsto.|Bis!|p+15 c-6 =opera:La voce del doge ~opera|Un inchino e basta|p+10 c+4 =opera:La voce del doge ~opera
op6|mae|mai|Una stecca così lunga non si era mai sentita. Il gabbiano ha risposto. Il pubblico ha scelto il gabbiano.|Scritturate il gabbiano|p+12 z+4 =opera:Il debutto del gabbiano ~opera|Non se ne parli più|c+7 p-6 =opera:Il debutto del gabbiano
#veleno
ve1|cuo|1 t>10|Serenità, la zuppa di stasera ha un colore che io non ho cucinato.|Buttatela|z-3 c-3 +velen|La fate assaggiare?|c+4 +velen >ve2
ve2|cuo|mai|L'ha assaggiata il ficus. Era un bel ficus.|Chi è entrato in cucina?|c-6 +velsos|Un minuto per il ficus|p+5 +velsos
ve3|cuo|1 velen|In cucina girano tre sospetti: un sottocuoco nuovo, un paggio con la parrucca e il Patriarca, ma lui per i biscotti.|Il sottocuoco|p-7 c+5 +velsb|Il paggio con la parrucca|c-8 +velgi
ve4|ved|1 velen velen+1|Tre dei miei mariti sono morti di zuppa. Riconosco la mano, Serenità. È la stessa calligrafia.|Di chi è?|z-8 +velgi|Condoglianze|p+4 c+3
ve5|con|velen !velfin t>14|Un brindisi, Serenità! Il mio bicchiere è questo. Il suo è quello che fuma un po'.|Alla salute|§veleno|Scambiamoceli|c-10 p+8 +velgi
ve6|nes|1 velgi|Il paggio con la parrucca ha parlato. Più che parlare, ha fatto un elenco. In cima c'è Contraffatto.|Un processo pubblico|c-15 p+15 +arrcon +velfin =veleno:Giustizia in piazza|Lo invito a cena|c+10 +velfin >ve7
ve7|con|mai|Che bella tavola, Serenità. Perché il mio piatto ha un ficus accanto?|Mangi, mangi|c+8 p-5 =veleno:Cena col ficus|È un amico|c-6 p+6 =veleno:Cena col ficus
ve8|cuo|1 velsb|Il sottocuoco era innocente. Metteva solo troppo prezzemolo. La zuppa di ieri ha di nuovo quel colore.|Riassumetelo|p+6 z-4|Allora è il paggio|c-8 +velgi
#pirata
pi1|cap|1 t>8|Una nave pirata ci ha presi, derubati e poi invitati a pranzo. Il pranzo era il nostro, ma cucinato meglio.|Datele la caccia|z-10 c+7 +pirat +picac|Come si chiama?|p+4 c-3 +pirat
pi2|bar|1 pirat|Barbacorta, piacere. La barba è finta, la spada no. Ho sentito che a Salmastra si ruba con le carte bollate. Vengo a studiare.|Arrestatela|c+8 p-6 +piarr|Si accomodi|p+5 c-7 +piam
pi3|pio|1 piarr|La pirata è in cella da tre giorni. Ci ha già venduto due volte le chiavi.|Liberatela, mi serve|c-8 p+5 +piam|Una terza volta?|z+5 c+4 >>5:pi3b
pi3b|bar|mai|Sono uscita, Serenità. La sua prigione era comoda, ma si mangia tardi. Le offro i miei servizi, visto che ormai siamo in confidenza.|Accettato|p+5 c-5 +piam|Accettato, ma rido poco|c+3 +piam
pi4|bar|1 piam|Mi dia una lettera con un timbro: io assalto solo le navi di Petrosa e divido con lei. Si chiama «corsara». È la stessa cosa, ma in regola.|Ecco il timbro|z+15 c-5 +corsa +tens|Niente timbri|c+5 z-3 +piasc
pi5|bar|corsa|Buona pesca, Serenità: spezie, stoffe e un console. Il console glielo rendo o lo vuole tenere?|Rendetelo|z+8 c+4|Sa cucinare?|z+10 p+5 c-6 +tens
pi6|bar|1 piam pirat+3|C'è un'isola dove nascondo quello che non so di chi sia. In fondo a una cassa ho trovato questa: una chiave vecchissima, tutta sale.|Che cosa apre?|z-3 +chiave2 >pi7|Quanto vuole?|z-9 +chiave2 >pi7
pi7|bar|mai|Mia nonna diceva che sta in bocca a un leone. Ma mia nonna beveva l'acqua di mare.|La tengo io|c+3|Resti a cena|p+5
pi8|bar|1 chiave2 pirat+5|Mi fanno male le ginocchia a salire sugli alberi. Lei ha un posto per una che sa dove stanno tutti i buchi delle navi?|Direttrice dell'Arsenale|c-7 z+9 p+6 =pirata:Direttrice dell'Arsenale|Una pensione e un'isola|z-9 p+8 =pirata:Una pensione al sole
#vetro
mu1|mur|1 t>6|Nessun vetraio può lasciare l'isola, è la legge. Io vorrei solo vedere una montagna. Una volta.|La legge è la legge|c+7 p-6 +murch|Una settimana di licenza|c-7 p+6 +murlib
mu2|nes|1 murch|La vetraia è partita di notte su una barca di vetro. Non si vedeva. Se n'è accorto solo un pesce, di fronte.|Inseguitela|c+7 z-6 +murfug|Buon viaggio|c-9 p+8 +murfug
mu3|mur|1 murlib|Sono tornata! La montagna è alta e ferma. Le ho fatto questo: un occhio di vetro. Dicono che veda da che parte pendono le cose.|Lo metto subito|*occhio p+4 =vetro:La montagna in tasca|Che impressione|*occhio c+2 =vetro:La montagna in tasca
mu4|amb|1 murfug+1|A Petrosa ora facciamo il vetro. È strano: dentro ogni bicchiere c'è scritto piccolissimo «vorrei tornare».|Fatela tornare|z-9 p+9 +murrit|Che resti|c+6 z-4 =vetro:Bicchieri di Petrosa
mu5|mur|1 murrit|Ho visto la montagna, Serenità. Dopo un po' è sempre lì. Le ho portato un occhio di vetro, per scusarmi.|Bentornata|*occhio p+8 =vetro:Il ritorno di Murrina|La legge è cambiata: viaggi|*occhio c-6 p+11 =vetro:Il ritorno di Murrina
#contraffatto
co1|con|1 t>12|Ho notato che lei tossisce. Io mi sono permesso di provare il corno. Così, per la taglia.|E come le sta?|c+7 p-4 +cocosp|Se lo tolga|c-6 p+4 +cocosp
co2|nes|1 cocosp t>4|Contraffatto riceve ogni giovedì ventidue persone e un cappello. Il cappello credo sia una spia.|Infiltrate qualcuno|z-6 +coinf|Vado io, mascherato|c-4 p+3 >co3
co3|msk|mai|(Al giovedì di Contraffatto.) Compagno! Parola d'ordine?|«Abbasso il doge»|c-3 +coinf >co4|«Ho fame»|+coinf p+3 >co4
co4|con|mai|Bene, bene. Lei è il più convinto di tutti, signor... Come ha detto che si chiama?|Doge. Di cognome|c-12 p+9 +cosmas|Un amico|c+3 +copian
co5|nes|1 coinf t>2|Il colpo di Stato è fissato per le nove, ma a Contraffatto si è fermata la pendola. Abbiamo il tempo di un caffè.|Arrestateli tutti|c-14 p+7 +cosmas|Un caffè, e poi si vede|c+6 >co6
co6|con|mai|In nome del Consiglio la dichiaro... ma perché siete tutti seduti a tavola?|Manca solo lei|c-7 p+8 +cosmas|Guardie!|c-11 p+4 +cosmas
co7|can|1 cocosp !coinf !cosmas cocosp+2|Serenità, sotto la finestra ci sono ventidue nobili e un cappello. Hanno una scala.|Togliete la scala|c-9 p+9 +cosmas|Ricevo chi arriva in cima|§congiura
co8|con|1 cosmas+1|Mi hanno proposto l'esilio, il convento o le scuse. Il convento ha un buon cuoco. Lei che cosa consiglia?|Scuse pubbliche|p+12 c-5 =contraffatto:Le scuse in piazza|Il convento|c+5 p+3 =contraffatto:Fra' Contraffatto +cofrate
co9|con|cofrate|Fratello Contraffatto, Serenità. Ho fatto voto di umiltà. Sono il più umile di tutti.|Preghi per me|c+5 p+3|Lavi i piatti|p+7 c-4
co10|con|1 arrcon|Dal carcere le scrivo che la mia parrucca non ha colpe. Ne chieda la grazia almeno per lei.|Grazia alla parrucca|p+9 c+5|Si processi anche quella|p+6 c-9
#regata
re1|nan|1 t>3|C'è la regata, Serenità. Io sono quello bravo, il Biondo è quello bello. Vince sempre quello bello.|Punto su di te|z-7 p+4 +regnan >re2/re3|Punto sul bello|z+6 p-3 >re3
re2|nan|mai|Ho vinto! Il Biondo si è girato verso le ragazze e il ponte non si è spostato.|Offro da bere|z-6 p+13 +regv|Dov'è la mia vincita?|z+13 +regv
re3|nan|mai|Secondo. Per un naso. Il suo è fatto meglio, ci ha tagliato l'acqua.|L'anno prossimo|p+6 +regv|Accorciategli il naso|c-4 p+5 +regv
re4|nan|1 regv regv+1|C'è una che guarda le gare da un balcone di Petrosa. È la figlia dell'ambasciatore. Le ho cantato sotto. Mi ha tirato un sasso. Da loro è affetto, vero?|È affetto|p+7 +nanam|È un sasso|c+3 p-3 +nanam
re5|amb|1 nanam|Mia figlia Breccia ha tirato sassi a un gondoliere. Da noi equivale a tre serenate. Sono molto turbato.|Li faccia parlare|p+9 c-5 +nanok|Lontani uno dall'altra|c+8 p-7 +nanno
re6|nan|1 nanno|Mi hanno trasferito al canale più lontano. Lei tira ancora sassi. Ha un braccio, Serenità, un braccio...|Riavvicinateli|p+10 c-6 +nanok|Dimenticala|p-7 =regata:Il gondoliere triste
re7|nan|1 nanok|Ci sposiamo! Il Biondo mi fa da testimone. Guida lei la gondola degli sposi?|Remo io|p+14 c-6 =regata:Nane e Breccia +tregua|Regalo la gondola|z-9 p+9 =regata:Nane e Breccia +tregua
#gazzetta
gz1|ref|1 t>7|Vorrei fare un foglio che esce ogni settimana e dice che cosa succede. Lo chiamerei «Gazzetta». Costa come una sardina.|Bella idea|p+8 c-6 +gazz|Che cosa succede lo decido io|c+8 p-6 +gazz +censu
gz2|ref|gazz !gzfin|Prima pagina di domani: «Il doge ha un doppio mento». Le va bene o preferisce «tre»?|Uno solo, grazie|z-4 c+5 p-3|Fate voi|p+9 c-5
gz3|ref|1 gazz+1|Una fonte dice che i Dieci in realtà sono sette. Tre sono cappotti. Lo pubblico?|Pubblica|c-16 p+12 +gzlib|Lascia i cappotti in pace|c+11 p-5 +gzbuo
gz4|nes|1 gzlib|I cappotti chiedono la chiusura della Gazzetta. Cioè, noi. Cioè, i cappotti.|La Gazzetta resta|c-11 p+12 +gzfin =gazzetta:La stampa è libera|Chiudetela|c+12 p-14 +gzfin =gazzetta:Vince il silenzio
gz5|ref|1 gzbuo+1|Per obbedire ora stampo solo buone notizie. Ieri il foglio era bianco. Ha venduto benissimo.|Torna alle cattive|p+9 c-6 +gzfin =gazzetta:La stampa è libera|Il bianco è rilassante|c+7 z+6 +gzfin =gazzetta:La gazzetta bianca
#vedova
vd1|ved|1 t>9|Mi sposo, Serenità. È l'ottava volta. Gli altri sette, poveretti, avevano tutti una bella salute.|Auguri a lui|c+5 p+3 +vedm|Lui lo sa?|c-5 p+5 +vedm
vd2|nes|1 vedm|Lo sposo è un uomo dei nostri. Si è offerto volontario. Poi l'ha vista sorridere e ha chiesto le ferie.|Resti al suo posto|c+6 +vedsp|Annullate tutto|c-4 p+4 +vedli
vd3|ved|1 vedsp+1|Il mio ottavo marito è vivo da un anno. Non so più come comportarmi. Temo che sia amore.|Gli voglia bene|p+9 =vedova:L'ottavo marito|La cucina chi la fa?|c+5 p+4 =vedova:L'ottavo marito
vd4|ved|1 vedli+1|Lo sposo è scappato prima della zuppa. È la prima volta che resto vedova di uno vivo. Sto pensando di avvelenare la mia tristezza.|Apra una casa da gioco|z+11 c+5 =vedova:Vedova di un vivo|Scriva le sue memorie|p+10 c-8 =vedova:Vedova di un vivo
#alchimista
zo1|zol|1 t>5|Mi serve una cantina, tre pentole e nessuna domanda.|Che cosa bolle?|c-3 p+3 +zolf|Nessuna domanda|c+3 z-5 +zolf
zo2|zol|1 zolf|Ho mescolato zolfo, carbone e un'altra cosa. La cantina adesso è un attico.|Vendiamolo all'esercito|z+11 p-7 +zolarm|Facciamoci i fuochi|z-6 p+13 +zolfuo
zo3|zol|1 zolarm+1|Ho fatto un cannone così grande che la palla è entrata da sola per curiosità. Vuole accendere lei?|Accendo io|§scoppio|Da lontano|z-8 c+8 >zo4
zo4|cap|mai|Il cannone ha colpito il bersaglio, il muro dietro il bersaglio e un'isola che non avevamo sulle carte.|Aggiungete l'isola|z+9 c+4 =alchimista:L'isola nuova|Smontate il cannone|p+8 c-5 =alchimista:L'isola nuova
zo5|zol|1 zolfuo+1|Per la festa ho preparato un fuoco d'artificio con la sua faccia. Dura nove secondi, poi le cade il naso.|Magnifico|p+15 z-7 =alchimista:Nove secondi di gloria|Senza il naso|p+9 c+4 =alchimista:Nove secondi di gloria
#caffe
ca1|bon|1 t>3|Assaggi questa. È nera, amara e tiene svegli. In Oriente la chiamano «qahwa». Io l'ho chiamata «affare».|Che schifo|c+4 z-3 +caffe|Ancora|z-5 p+5 +caffe
ca2|pat|1 caffe|È nera come il peccato e la gente la beve in piedi, in fretta, senza pregare. Vietiamola.|Vietata|c+9 p-12 +cafvie|Ne assaggi una|p+7 c-4 +caflib
ca3|bon|1 cafvie|Da quando il caffè è vietato, ne vendo il triplo. Lo servono in basilica, nelle ampolline.|Liberalizzate|p+12 z+7 c-6 +caflib|Al Patriarca l'hanno detto?|p+6 c-7 +caflib
ca4|pes|1 caflib+1|Hanno aperto quaranta caffè. La gente ci sta seduta tutto il giorno a dire come governerebbe lei al posto di lei.|Ne apro uno in piazza|z+11 p+8 c-6 =caffe:Il caffè del doge ~caffe|Vado ad ascoltare|p+13 c-7 =caffe:Un doge al bancone ~caffe
#suore
su1|cel|1 t>5|Il nostro convento fa un merletto così fine che si vede solo da innamorati. Vorremmo venderlo fuori città.|Con la tassa|z+10 p-3 +merl|Senza tassa|z-4 p+8 c-5 +merl
su2|nes|1 merl+1|Il merletto delle suore non è un disegno. È una mappa. Rotte, fondali, orari delle guardie.|Fermatele|c+9 p-7 +merpro|A chi la mandano?|c-3 +merpro
su3|cel|1 merpro|Va bene, Serenità, confesso. Facciamo scappare le ragazze chiuse in convento contro la loro volontà. Ricamiamo la strada.|Continuate|c-12 p+12 =suore:La strada ricamata *merletto|Porte aperte per tutte|c-15 p+15 z-6 =suore:Il convento aperto *merletto
#nipote
bo1|bor|1 _bor t>6|Parente caro! Ho avuto un'idea per la zecca: monete di pane. Se avanzano, si mangiano.|Fuori dalla zecca|c-3 z+4 +bort|È quasi un'idea|p+9 z-9 +bort
bo2|bor|1 bort+1|Mi hanno offerto un lavoro vero. Non so come reagire. Da noi in famiglia non è mai successo.|Accetta!|p+8 z+4 =nipote:Bortolo fornaio|Resta, ci divertiamo|c+8 p-10 z-6 +borer
bo3|can|1 borer+1|Il Consiglio pensa a suo nipote come successore. Dicono che è malleabile. Io direi liquido.|Mai|c-10 p+8 =nipote:Bortolo fornaio|È di famiglia|c+13 p-9 +bordoge
bo4|can|1 _bord|Serenità Bortolo, il trono è da questa parte. Quello è l'armadio.|Lo sapevo|c+8 p-4 =nipote:Bortolo doge|Qui si sta bene|p+11 c-3 =nipote:Bortolo doge
#leone
le1|leo|1 T>25 t>5|(È notte. Il leone di pietra sulla colonna gira la testa.) Tu. Quello col cappello.|Parli?!|p+3 +leone >le2|È sonno, passerà|+leone c+3
le2|leo|mai|Da settecento anni. Nessuno risponde mai. Ti farò tre indovinelli, uno per volta. Ho tempo.|Anch'io|p+2|Io molto meno|c+2
le3|leo|1 leone+1|Primo. Più ne togli e più diventa grande. Che cos'è?|Un debito|z-6 >le3n|Un buco|p+5 +leo1 >le3s
le3s|leo|mai|Giusto. Un architetto ci ha messo tre giorni. Un altro ci è caduto dentro.|Avanti il prossimo|p+2|Che fine ha fatto?|p+3
le3n|leo|mai|Sbagliato, ma triste. Era un buco. Ti passo il primo per compassione.|Grazie|+leo1|Umiliante|+leo1 c-3
le4|leo|1 leo1+1|Secondo. Entra in tutte le case senza chiavi, sale le scale senza gambe e quando se ne va lascia la firma sul muro.|L'acqua alta|a-4 p+4 +leo2 >le4s|Il Consiglio|c-5 >le4n
le4s|leo|mai|L'hai imparato a tue spese. Si vede il segno fino alla cintura.|Ne manca uno|p+2|È lana buona|p+3
le4n|leo|mai|Era l'acqua alta. Ma la tua risposta mi piace di più, e la terrò.|Il terzo?|+leo2|Non lo dica a loro|+leo2 c+2
le5|leo|1 leo2+1|Terzo. Lo porti da quando sei doge, ti copre la testa e ti scopre il collo. Tutti lo vogliono e nessuno lo restituisce.|Il corno|p+4 +chiave1 >le6|Un cattivo consiglio|c-4 +chiave1 >le6
le6|leo|mai|Giusto in ogni caso. Apri la mia bocca, in fondo, dietro i denti. C'è una serratura. Io non ci arrivo: ho le zampe.|Che cosa protegge?|a+3 =leone:Tre risposte|Ha l'alito pesante|p+4 =leone:Tre risposte
#fantasma
fa1|fan|1 d>1 t>4|Uuuh. Scusi, è che si usa così. Sono {prec}. Dormo ancora nel suo letto, lato finestra.|Mi ha spaventato|p+2 +fant|Il lato finestra è mio|c+3 +fant
fa2|fan|fant d>1|Sa com'è finito il mio regno? Glielo dico perché ci sta ricascando: {causa}.|Ci starò più attento|c+4 p+3|Che brutta fine|p+4 z+3
fa3|fan|1 fant d>2|Siamo in {n} lassù in soffitta, tutti ex dogi. Giochiamo a carte. Nessuno ammette di aver perso, mai.|Fate piano|c+4 +fansof|Salgo a giocare|p+4 z-5 +fansof
fa4|fan|1 fansof fansof+1|Uno di noi manca. Il primo doge. In soffitta non è mai arrivato. Ma se non è qui, Serenità, dov'è?|È in paradiso|c+3 +pista|Forse non è morto|c-4 +pista
fa5|fan|1 fansof+2 d>3|Stiamo stretti. Ogni volta che uno di voi muore bisogna aggiungere una sedia. Ci faccia un piacere: duri.|Ampliamo la soffitta|z-9 p+6 =fantasma:Una soffitta più grande|Farò il possibile|p+5 c+3 =fantasma:Una promessa ai morti
`;
