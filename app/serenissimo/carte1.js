// Una carta per riga: id | chi parla | condizioni | testo | risposta a sinistra | effetti | risposta a destra | effetti
// Condizioni (tutte insieme): 1 = una volta sola; mai = arriva solo se chiamata; inv pri est aut = stagione; t>8 = stagioni di regno; d>2 = quanti dogi;
//   a p z c < > numero = acqua, popolo, zecca, consiglio; nome = ricordo presente; !nome = assente; nome+8 = passati almeno 8 anni; w3 = pesa di più
// Effetti: a+5 p-8 z+3 c-4; +nome mette un ricordo, -nome lo toglie (con _ davanti vale solo per questo regno); >id carta subito dopo (>x/y a caso); >>4:id fra 4 carte;
//   ~peste accende uno stato, ~-peste lo spegne; *id reliquia; §id morte; =storia:finale; ^id finale del secolo
const CARTE_1 = `
ini1|can|mai|Buongiorno, Serenità. Sono Ormesino, il cancelliere. Questa è la poltrona, quello è il corno da mettere in testa. Domande?|Che fine ha fatto chi c'era prima?|>ini2|Nessuna, cominciamo|>ini3
ini2|can|mai|La Repubblica di Salmastra ha avuto tredici dogi. Uno è morto di vecchiaia. Lo ricordiamo con stupore.|E gli altri dodici?|>ini3|Rassicurante|>ini3
ini3|can|mai|Quattro cose da tenere in equilibrio: l'acqua, il popolo, la zecca, il Consiglio. Se una si svuota è un guaio. Se trabocca, anche.|E se sbaglio?|>ini4|Tutto chiaro|>ini4
ini4|can|mai|Se sbaglia, il Consiglio elegge qualcun altro e la città ricomincia da dove l'ha lasciata. Salmastra si ricorda tutto. Io pure.|È una minaccia?|c-3|È un sollievo|c+3
nuo1|can|mai|Buongiorno, Serenità. {prec} ci ha lasciati {causa}. Il corno è stato lavato.|Due volte, spero|p+2|Mi sta largo|c+3
sec1|can|mai|Buongiorno, Serenità. Sono Ormesino, il cancelliere. Ci siamo già visti? No, impossibile. Eppure so già come prende il caffè.|Anche lei ha un'aria nota|c+3|Cominciamo|c+2
nuo2|can|mai|Il palazzo le dà il benvenuto, Serenità. Le carte lasciate da {prec} sono tutte lì. Anche quelle bruciacchiate.|Le leggo stasera|c+3|Finite di bruciarle|c-4 p+2
nuo3|can|mai|Il Consiglio ha votato settantadue volte. Alla settantatreesima avevano fame ed è uscito il suo nome.|Mi commuovo|c+4|C'è avanzato da mangiare?|z+2 p+2
nuo4|can|mai|{prec} ha regnato {anni}. Il popolo ha già cominciato a rimpiangere. Di solito ci mette tre giorni.|Farò di meglio|p+4|Farò di peggio|c+4 p-3
|can||Ci sono novantasei documenti da firmare. Le consiglio di non leggere il quarantunesimo.|Leggo solo quello|c-9 z+6|Firmo tutto|c+9 z-5
|can||Il corno ducale ha perso un'altra perla. La settimana scorsa ne aveva venti. Oggi ne ha venti, ma una è un cece.|Cercate la perla|z+4 c-5|Il cece resta|z+5 p+3
|can||Un ambasciatore aspetta in anticamera da tre anni. Ha messo su famiglia.|Lo ricevo|c-6 z+5|Dategli una stanza più grande|z-6 p+5
|can|t>6|Serenità, la vedo bere acqua dal rubinetto d'oro. Le ricordo che è finto. Anche l'acqua.|Sostituite il rubinetto|z-6 c+3|All'acqua ci tengo|a-3 p+3
|can||Il palazzo pende di un altro dito verso il canale. Le palline rotolano da sole fino alla sala del trono.|Puntellatelo|z-11 c+4|Una gara di palline|p+9 c-6
|can|c<35|Il Consiglio si riunisce senza di lei. Io ho visto solo la porta chiusa e undici cappelli.|Entro lo stesso|c+12 p-4|Porto via i cappelli|c-6 p+8
|can|c>65|Il Consiglio le ha preparato il discorso di domani, quello di dopodomani e quello funebre.|Li scrivo da me|c-14 p+5|Almeno sono scritti bene|c+6 z+4
|can|z<35|Ho contato le monete due volte. La seconda ce n'erano meno.|Cena senza lume|z+8 c-5|Non contatele più|z-4 c+5
|pes||Serenità, le vongole sono care, il pane è caro, e io sono cara a mio marito ma lui non lo dice.|Pane a prezzo fisso|p+11 z-9|Lo dico io a suo marito|p+4 c+3
|pes||Al mercato c'è un tale che vende sardine come baby storioni. Lo menano o lo mena lei?|Una multa|z+7 p-4|Menatelo|p+9 c-6
|pes||Hanno messo la tassa sui remi. Ho visto uno remare con una sedia.|La sedia va tassata|z+9 p-11|Via la tassa|z-9 p+11
|pes|est|Con questo caldo i canali fanno un odore che si può appoggiare un gomito.|Dragateli|z-10 a-5 p+8|Profumate i ponti|z-5 p+3 c+3
|pes|p<35|Glielo dico perché mi sta simpatica la sua faccia: in piazza stanno affilando i cucchiai.|I cucchiai non tagliano|p-7 c+4|Porto io la minestra|p+14 z-8
|pes|p>65|Le hanno dedicato un baccalà. È l'onore più grande, dopo il branzino.|Punto al branzino|p+6 c-7|Lo mangio in piazza|p+8 c-5
|pes||I ragazzi si tuffano dal ponte grande. Ieri uno è finito dentro una gondola. Dentro una signora, quasi.|Vietato tuffarsi|p-8 c+6|Gara di tuffi|p+10 c-5
|pes||Io dico che ci vuole un mercato coperto. Il tetto lo mette lei, il pesce lo metto io.|Il tetto c'è, è il cielo|z+4 p-8|Costruiamolo|z-13 p+13
|pat||Serenità, il campanile ha bisogno di una campana nuova. Quella vecchia suona in dialetto.|Resti il dialetto|p+6 c-4|Campana nuova|z-11 c+7
|pat||Ho fatto un sogno: un angelo con in mano una fattura.|Che importo?|z-10 c+8|Gli angeli lavorano gratis|z+3 c-8
|pat||È arrivato il dito di un santo. È il dodicesimo dito dello stesso santo.|Che santo generoso|p+8 z-5|Contiamo le mani|p-6 c-5 z+6
|pat|p>50|La processione quest'anno passa sull'acqua. Letteralmente. Ho fatto un voto.|Mettiamo una passerella|z-6 p+8|Camminate con fede|p+6 a+5 c-6
|pat||Le donne del mercato bestemmiano in rima. In rima baciata, per giunta.|Multa a terzina|z+8 p-9|Un premio di poesia|p+10 c-8
|pat|inv|Fa freddo in basilica. I fedeli pregano in fretta e se ne vanno prima della questua.|Legna per tutti|z-8 p+9|Questua all'inizio|z+8 p-7
|ban||Potremmo mettere un po' meno oro nelle monete. Il peso lo recuperiamo con l'autorevolezza.|Oro vero|z-9 p+6|Autorevolezza|z+14 p-9
|ban||Un nobile chiede un prestito. Dà in garanzia un palazzo che appartiene a un altro nobile, che ci ha già chiesto un prestito.|Prestito a tutti e due|z-9 c+12|A nessuno|z+5 c-10
|ban||Ho calcolato quanto costa Vostra Serenità al giorno. Vuole saperlo?|No, grazie|z-5 c+3|Tagliate la mia cena|z+8 p+5 c-3
|ban|z>65|La zecca è così piena che le guardie dormono sulle monete. Dicono che fa bene alla schiena.|Spendiamo per la città|z-15 p+14|Altre guardie, altre schiene|z+6 c+5
|ban|z<35|Serenità, in cassa c'è un topo. È l'unica cosa in cassa che vale qualcosa.|Tassa straordinaria|z+17 p-15|Vendiamo gli arazzi|z+13 c-10
|ban||C'è chi propone di tassare le finestre. Le case diventerebbero buie, ma molto redditizie.|Tassiamole|z+13 p-12|La luce è gratis|z-4 p+8
|ban||Con la lotteria di San Procopio il popolo spera e noi incassiamo. È l'invenzione perfetta.|Organizzala|z+11 p-3|E se vincono?|z-7 p+10
|cap||Dodici navi, undici equipaggi. Una se ne va in giro da sola e, devo dire, si comporta bene.|Arruolate gente|z-8 p-5 c+5|Promuovete la nave|p+7 c-3
|cap||L'Arsenale può fare una galea in un giorno. Se poi galleggia, due giorni.|Due giorni, grazie|z-9 a+3 c+5|Una al giorno|z-6 p-6 c+9
|cap||I marinai chiedono il rancio caldo. Finora lo descrivevamo caldo.|Cucine a bordo|z-9 p+9|Descrivetelo meglio|z+4 p-8
|cap|aut|Nebbia, Serenità. Stamattina ho dato battaglia per un'ora al faro.|Chi ha vinto?|p+5 c-4|Più lanterne|z-8 a+3 p+4
|cap||Il mare oggi è strano. Le onde vengono da sole contro il palazzo. Solo contro il palazzo.|Alzate i sacchi|a-8 z-5|Le lascio entrare|a+9 p+3
|arc||Ho disegnato un ponte che si apre, si chiude e, volendo, gira. Un passante no, però.|Un ponte normale|z-8 p+8|Facciamolo girare|z-13 p+6 c+4
|arc||Sotto la città ci sono un milione di pali. Ne ho contati novecentonovantanovemila. Poi ho smesso di camminare lì sopra.|Rinforzate|z-12 a-5 p+4|Era un milione tondo?|c+5 a+6
|arc||Un nobile vuole una scala a chiocciola fuori dal palazzo. Dice che dentro gli gira la testa.|Che la faccia dentro|c-8 p+3|Bella, la voglio anch'io|z-11 c+7
|arc|a>60|Le cantine sono piene d'acqua. Il vino galleggia. I cantinieri anche, ma quelli per scelta.|Pompe subito|a-14 z-9|Salviamo il vino|a+4 c+6 p+4
|arc|a<40|I canali sono così bassi che le gondole camminano. Ho visto cose sul fondo che non le descrivo.|Aprite le chiuse|a+14 z-6|Ripulite il fondo|a-4 z+9 p+5
|nes||Lei non mi ha visto. Io non sono qui. Però il conte Grimaldello ieri ha detto «mah» durante il suo discorso.|Tenetelo d'occhio|c+8 p-6|Anch'io ho detto «mah»|c-7 p+7
|nes||Nella bocca del leone hanno imbucato quaranta denunce. Trentanove accusano il vicino di casa. Una accusa un pollo.|Processate il pollo|p+8 c-5|Processate i vicini|c+9 p-10
|nes||So tutto di tutti. Per esempio so che lei parla nel sonno. Fa ottimi discorsi.|Smettete di ascoltare|c-9 p+3|Trascriveteli|c+7 p+3
|nes|c>60|I Dieci si chiedono se un doge serva davvero. Sono in nove a chiederselo. Il decimo sono io.|E lei che risponde?|c-8 z-4|Ditelo anche a loro: servo|c+7 p-5
|nes||Un cittadino dorme con un pugnale sotto il cuscino. L'ho sostituito con un cucchiaio.|Ottimo lavoro|c+6 p-3|E il suo cucchiaio dov'è?|p+6 c-6
|con||Mi permetto di osservare che un Contraffatto sul trono non russerebbe durante le udienze.|Io non russo|c-8 p+4|Era un ruggito|p+6 c-5
|con||La mia parrucca è costata quanto una galea. E naviga meglio.|Tassa sulle parrucche|z+11 c-11|Dove l'ha comprata?|c+9 p-6
|con||Propongo che ai nobili sia riservato il lato all'ombra della strada.|L'ombra è di tutti|p+10 c-10|Il lato buono, sì|p-11 c+10
|con|p>60|Il popolo l'applaude troppo, Serenità. L'ultimo che è piaciuto tanto l'abbiamo dovuto dipingere in fretta.|Applaudono piano, ormai|p-8 c+7|Si applauda anche a lei|p+4 c-8
|ved||Stasera ricevo. Ci saranno tutti quelli che contano, e anche alcuni che contano solo i soldi degli altri.|Vengo anch'io|c+9 z-5|Ho carte da firmare|c-6 z+4
|ved||Ho sentito un segreto su di lei. È falso, ma è così bello che lo racconterei lo stesso.|Lo racconti|p+8 c-7|Quanto vuole per tacere?|z-9 c+6
|ved|est|Ad agosto me ne vado in villa. La città puzza e i mariti si guastano.|Buona campagna|c-4 p+3|Posso venire?|c+8 p-7 z-3
|cuo||Risi e bisi per cinquanta ambasciatori. Ne sono venuti ottanta. Io dico che trenta sono cuochi travestiti.|Allungate il brodo|z+5 c-7|Date anche i miei|p+6 z-7
|cuo||Il nobile Contraffatto ha rimandato indietro la polenta. DUE volte.|Chiedetegli scusa|c+7 p-4|Terza polenta|c-8 p+7
|cuo||La dispensa ha un buco. Non nel muro: nei conti.|Chi ha le chiavi?|z+8 c-6|Mangiano anche i topi|z-7 p+4
|cuo|inv|Le ho fatto il brodo. È quello che si fa ai malati e ai dogi. Di solito coincidono.|Mi sento benissimo|c+3 p-3|Due tazze|p+5 z-3
|buf||Serenità, che differenza c'è tra lei e una gondola? La gondola qualcuno la guida.|Fuori|p-7 c+5|Un'altra!|p+9 c-7
|buf||Mi hanno pagato per far ridere il Consiglio. Ho letto a voce alta il bilancio.|Hanno riso?|c-7 p+6|Una lapide per l'umorismo|c+6 p-4
|buf||Oggi faccio il doge io e lei fa il buffone. Tanto è martedì, non se ne accorge nessuno.|Scambio accettato|p+11 c-9|Ognuno al suo posto|c+6 p-5
|gab||Il gabbiano è entrato dalla finestra. Ha in bocca un trattato firmato.|Inseguitelo|c+6 p-3 z-3|Che ratifichi pure|p+7 c-8
|gab||Il gabbiano ha mangiato la merenda del Patriarca. Guarda la sua.|Dividiamo|p+5 z-2|Scacciatelo|p-4 c+4
|gab|t>10|Il gabbiano è tornato con altri quaranta. Si sono messi in fila. Sembra un'udienza.|Udienza concessa|p+8 c-7 z-4|Chiudete le finestre|c+5 a-4
|mae||Ho composto una cantata per lei. Dura quanto un regno. Speriamo lungo, il regno.|Solo il ritornello|p+4 z-4|Tutta|z-8 c+8 p-4
|mae||Il primo violino e il secondo violino non si parlano. Si sente.|Fateli suonare più forte|p-5 c+4|Un anello per tutti e due|z-6 p+8
|ref||Ho stampato mille copie del suo ritratto. C'è un piccolo errore: è il ritratto di un cavallo.|Distruggetele|z-6 p-4|È somigliante|p+11 c-6
|ref||L'editto diceva «vietato gettare rifiuti». È uscito «vietato gettare i figli». Entrambi, in fondo, ragionevoli.|Ristampate|z-6 c+4|Valgono tutti e due|p+7 c-5
|bon||Vengo da un paese dove il re riceve sdraiato e i sudditi stanno seduti. Funziona benissimo.|Mi sdraio|p+5 c-9|E gli affari?|z+10 p-3
|bon||Questa è una noce che dentro contiene un'altra noce. Costa come tre noci.|Ne prendo cento|z-9 p+6|Una basta|z-3 p+3
|bon||La seta è rimasta in dogana, il doganiere è rimasto nella seta. Sta benissimo, tra l'altro.|Che paghi|z+10 c-4|È un bell'uomo in seta|p+6 z-4
|nan||Serenità, noi gondolieri vogliamo le gondole di tutti i colori. Nere sembrano una fila di funerali.|Nere, è elegante|c+7 p-5|Colorate|p+10 c-8
|nan||Ho portato in giro un signore che voleva vedere la città vera. Lo sto ancora portando in giro.|Dagli una mappa|p+3 z-3|Fatti pagare a ore|z+8 p-3
|nan||La regola è che nei canali stretti passa chi canta più forte. Sono tre ore che cantiamo in due.|Senso unico|c+6 p-5|Passo io, stonando|p+9 c-5
|cor||Le ho portato le sanguisughe. Quella grande si chiama Teresa.|Sto già meglio|p+3 z+2|Piacere, Teresa|c+4 p-3 z-4
|cor||Ho una cura per tutti i mali. Causa solo un male, ma è un male che non ha ancora nessuno.|No|c-4 p+5|Provatela sui consiglieri|c-11 p+8
|cel||Nel mio convento le suore hanno fatto voto di silenzio. Hanno fatto anche un coro. Se la cavano.|Vengo a sentirle|p+7 z-4|Un voto alla volta|c+6 p-4
|cel||Il muro del convento ha una breccia larga come un innamorato.|Muratela|c+7 p-6 z-3|Allargatela|p+10 c-9
|bor||Zio caro! O zia. Insomma, parente. Avrei bisogno di un posto dove non si lavora ma si firma.|Trovati un mestiere|c-4 p+7|Ispettore delle maree|c+7 p-8 +_bor
|bor|_bor|Ho ispezionato la marea. È salita. Poi è scesa. Vorrei un aumento.|Bravo, continua|z-6 c+5|Ispeziona dall'acqua|p+9 c-6
|pio||Le celle sotto i tetti d'estate sono un forno. Un detenuto ci ha fatto lievitare il pane. Buono.|Aprite le finestrelle|p+7 c-7|Apra un forno|z+9 c-4
|pio||Ho trentadue prigionieri e trentatré coperte. Qualcuno sta entrando di nascosto.|Fuori l'intruso|c+4 p-4|Inverno duro, eh?|p+8 c-6
|zol||Ho quasi trasformato il piombo in oro. Per ora l'ho trasformato in un buco nel soffitto.|Riparate il soffitto|z-6 c+4|Ancora un tentativo|z-9 c-4 p+5
|mur||Il vetro è come il Consiglio: quando è caldo si piega, quando è freddo taglia.|E quando si rompe?|c-8 p+4|Lavoriamolo caldo|c+8 z-4
|mur||Un duca ha ordinato un lampadario di quattrocento braccia. Il suo soffitto ne regge sei.|Avvisatelo|z-6 p+5|Pagamento anticipato|z+13 c-3
|tes||Le tessere d'oro della basilica si staccano di notte. Sempre quelle degli occhi.|Riattaccatele|z-7 c+5|Chi vuole che non vediamo?|c-6 p+5
|amb||La Repubblica di Petrosa saluta. In piedi, a braccia conserte.|Salutiamo a braccia aperte|p+4 c-4 z+3|Salutiamo da seduti|c+7 p+3 z-4
|amb||Da noi, a Petrosa, tutto è di pietra: le case, i letti, i sorrisi.|Vi mandiamo dei cuscini|z-5 c+5|Si sente|p+7 c-6
|ste||Ho contato le stelle sopra il palazzo. Ne manca una da ieri. Ha per caso firmato qualcosa?|Forse|c-5 p+4|Ricontate|z-4 c+4
|nba||Quando i granchi salgono le scale, la città ha tre giorni. Oggi ne ho visto uno sul primo gradino. Si riposava.|Alziamo gli argini|z-9 a-9|Che si accomodi|a+7 p+5
|nba||Voi di città avete paura dell'acqua che sale. Io ho paura quando si ritira. Vuol dire che prende la rincorsa.|Pregate per noi|c+4 a-4|Che cosa vuole?|a+5 c-5
|pat|a>70|L'acqua è arrivata all'altare. I pesci entrano, fanno il giro e, devo dire, stanno zitti più dei fedeli.|Dighe di sacchi|a-15 z-8|Battezzateli|a+3 p+9 c-4
|ban|a>70|I magazzini del sale sono allagati. Abbiamo il mare più salato della costa.|Spostate le merci|z-10 a-4|Vendiamo salamoia|z+7 p-4 a+3
|cap|a<30|Le navi sono appoggiate su un fianco come cani al sole. Così non salpa nessuno.|Scavate un canale|a+15 z-11|Riposo per tutti|p+7 c-7
|pes|a<30|La laguna è una pozzanghera. Il pesce me lo vengono a vendere a piedi.|Offerte al mare|a+13 z-8|Raccogliete vongole|z+7 p+5 a-3
|nes|p<30|In città circola una sua caricatura. La vendono a due soldi. Io ne ho comprate sei.|Sequestratele|p-8 c+8|Ne autografo una|p+13 c-5
|con|c<30|Senza il Consiglio lei è solo un cappello con sotto una persona.|Un gran bel cappello|c-7 p+7|Parliamone, conte|c+13 p-5
|ban|z>70|Con tutto quest'oro potremmo comprare Petrosa. O una pace. O un regno più lungo.|Doni ai poveri|z-17 p+13|Doni ai nobili|z-15 c+13
|can|est|Il sole ha sciolto la cera dei sigilli. Per oggi siamo tutti senza leggi.|Un giorno di festa|p+10 c-9|Usate la colla|c+6 z-3
|can|aut|Domani è il giorno in cui si ricordano i dogi morti. L'elenco è lungo. Porti un panino.|Leggo i nomi io|c+6 p+5|Solo le iniziali|c-7 p-3
|pes|aut|È stagione di moeche. I granchi cambiano il guscio e per un'ora sono teneri. Come certi consiglieri.|Colpite adesso|c-10 p+6|Una frittura per tutti|z-7 p+11
|nan|pri|È primavera, Serenità. I gondolieri sospirano sotto i ponti. È un problema di traffico.|Vietati i sospiri|c+6 p-8|Una settimana di sospiri|p+9 z-5
|bon|pri|Sono tornate le navi dall'Oriente. Una ha riportato un marinaio in più di quelli partiti.|Benvenuto a lui|p+7 z+5 c-4|Chi è?|c+6 z+5
|arc|inv|Il canale grande è ghiacciato. La gente ci cammina e si accorge di quanto è brutta la facciata dal basso.|Mercato sul ghiaccio|p+11 z+4 a-5|Rompete il ghiaccio|a+7 z-6 c+4
|cuo|est|Ho inventato una cosa fredda con le uova e il latte. Il Patriarca ne ha chiesta una terza porzione e poi si è confessato.|Per il popolo intero|z-9 p+13|Solo a palazzo|c+8 p-6
|cor|inv|C'è un raffreddore in giro. Lo dico piano perché costa: i medici dovrebbero lavorare tutti.|Medici gratis|z-11 p+12|Fazzoletti|z-3 p+3
|mur|aut|Le fornaci mangiano un bosco all'anno. Il bosco è finito. Ho adocchiato i mobili del palazzo.|Legna dalle montagne|z-10 c+4|Prenda il trono di riserva|c-9 z+5 p+5
|tes|t>8|Devo farle il ritratto, Serenità. In mosaico, come a tutti. Preferisce adesso, col colorito, o dopo?|Adesso|z-5 p+5|Dopo, senza fretta|c-3 z+3
|tes|t>12|Il suo ritratto è a metà. Ho finito il naso. È venuto più onesto del resto.|Fate anche il resto onesto|p+7 c-5|Accorciate il naso|c+5 p-4
`;
