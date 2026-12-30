// Notizie per Vera o inventata. VERE: titolo|come sono andate le cose. FALSE: titolo soltanto. Aggiungere solo in fondo.
const VERE = `
Un'onda di melassa alta otto metri travolge un quartiere di Boston|Gennaio 1919: scoppiò un serbatoio, morirono 21 persone.
L'esercito australiano dichiara guerra agli emù, e la perde|1932: soldati con le mitragliatrici contro gli uccelli che rovinavano i campi. Dopo un mese si ritirarono.
Una città intera non riesce a smettere di ballare per settimane|Strasburgo, 1518: centinaia di persone ballarono fino a crollare. Nessuno sa bene perché.
Un primo ministro va a fare il bagno e sparisce per sempre|Harold Holt, Australia, 1967. Gli hanno poi intitolato una piscina.
Una sonda da 125 milioni si perde su Marte perché hanno confuso le unità di misura|Mars Climate Orbiter, 1999: una squadra usava le libbre, l'altra i newton.
Un orso mangia un carico di cocaina caduto da un aereo|Georgia, Stati Uniti, 1985. Ci hanno fatto anche un film.
Un orso viene arruolato come soldato e porta le munizioni|Wojtek, esercito polacco, battaglia di Montecassino, 1944.
Un gatto diventa sindaco onorario di un paesino dell'Alaska|Stubbs, a Talkeetna, dal 1997 per vent'anni.
Una capra viene sposata per punizione da un uomo in Sudan|2006: gli anziani del villaggio decisero così dopo averlo sorpreso con lei.
Rubata la Gioconda: per due anni nessuno la trova, era in casa di un imbianchino|Vincenzo Peruggia la portò via dal Louvre nel 1911.
Un astronauta gioca a golf sulla Luna|Alan Shepard, Apollo 14, 1971: due palline colpite con un ferro nascosto nella tuta.
Uno stato americano prova a stabilire per legge il valore del pi greco|Indiana, 1897: la legge sbagliata passò alla Camera e si fermò al Senato.
Un uomo vola a 4.900 metri su una sedia da giardino legata a dei palloncini|Larry Walters, Los Angeles, 1982.
Il papa fa processare il cadavere del papa precedente|Il sinodo del cadavere, Roma, 897: papa Formoso fu dissotterrato e messo sul trono.
Una mucca viene accusata di aver bruciato Chicago|1871: era una voce di un giornale. Nel 1997 il consiglio comunale l'ha scagionata.
Napoleone viene assalito da un'orda di conigli|1807: si racconta di una battuta di caccia finita male, i conigli erano allevati e gli corsero incontro.
Una donna sopravvive a una caduta di diecimila metri senza paracadute|Vesna Vulović, assistente di volo, 1972.
Lo stesso uomo sopravvive a tutte e due le bombe atomiche|Tsutomu Yamaguchi era a Hiroshima per lavoro e tornò a casa a Nagasaki.
Una signora sopravvive al Titanic e al naufragio della nave gemella|Violet Jessop, cameriera di bordo, poi infermiera sul Britannic.
La CIA mette microfoni dentro un gatto per spiare i sovietici|Operazione Acoustic Kitty, anni Sessanta. Abbandonata nel 1967.
Dei piccioni vengono addestrati a guidare i missili|Progetto dello psicologo Skinner durante la Seconda guerra mondiale. Mai usato in battaglia.
Un piccione riceve una medaglia per aver salvato quasi duecento soldati|Cher Ami, Prima guerra mondiale, Francia.
Un pinguino viene promosso generale dalla guardia reale norvegese|Sir Nils Olav vive allo zoo di Edimburgo. Grado onorario.
In Svizzera è vietato tenere una sola cavia: si sentirebbe sola|La legge sulla protezione degli animali chiede di tenerle almeno in due.
La Danimarca e il Canada si contendono un'isola a colpi di whisky e grappa|Isola di Hans: per anni ognuno lasciava bandiera e bottiglia. Accordo nel 2022.
Un paese cambia lato di guida in una notte sola|Svezia, 3 settembre 1967: dalla sinistra alla destra.
Un trattore belga sposta per sbaglio il confine con la Francia|2021: un contadino spostò di due metri la pietra di confine perché gli dava fastidio.
Un uomo paga due pizze con 10.000 bitcoin|Laszlo Hanyecz, 22 maggio 2010. Oggi varrebbero centinaia di milioni.
Una banana attaccata al muro con il nastro viene venduta per milioni di dollari|Comedian di Maurizio Cattelan, 6,2 milioni a New York nel 2024.
Un quadro si autodistrugge subito dopo essere stato venduto all'asta|La bambina col palloncino di Banksy, Londra, 2018.
Un robot autostoppista gira il Canada, poi viene distrutto negli Stati Uniti|HitchBOT, 2014 e 2015: finì a pezzi a Filadelfia.
Un uomo fa causa a se stesso e chiede cinque milioni di dollari|Robert Lee Brock, detenuto in Virginia, 1995. Respinta.
Un avvocato chiede 54 milioni di dollari alla lavanderia che gli ha perso i pantaloni|Washington, 2007. Ha perso.
Una partita di calcio finisce 149 a 0, e sono tutti autogol|Madagascar, 2002: la squadra protestava contro l'arbitro.
Un cane vince le elezioni a sindaco in California|Bosco, a Sunol, 1981.
Le Olimpiadi danno medaglie per la pittura e la poesia|Dal 1912 al 1948 c'erano anche le gare d'arte.
Alle Olimpiadi si gareggia al tiro alla fune|Dal 1900 al 1920.
Un maratoneta olimpico finisce la gara dopo 54 anni|Shizo Kanakuri, Giappone: si fermò a Stoccolma nel 1912 e completò nel 1967.
Un maratoneta vince l'oro, poi si scopre che aveva fatto un pezzo in macchina|Fred Lorz, Saint Louis, 1904. Squalificato.
Un ladro invisibile: si copre la faccia di succo di limone per rapinare due banche|McArthur Wheeler, Pittsburgh, 1995: credeva che le telecamere non lo vedessero.
In Francia si può sposare una persona morta|Serve il permesso del presidente della Repubblica.
Una donna sposa la Torre Eiffel|Erika Eiffel, cerimonia simbolica nel 2007.
In Giappone c'è un'isola abitata soprattutto da conigli|Okunoshima, prefettura di Hiroshima.
In Alaska un orso vince ogni anno il titolo di più grasso, con votazione online|Fat Bear Week, parco di Katmai.
In Inghilterra si corre giù da una collina dietro a una forma di formaggio|Cooper's Hill, Gloucester, ogni primavera.
In Finlandia c'è il campionato del mondo di trasporto della moglie|A Sonkajärvi. Il premio è il peso della moglie in birra.
In Finlandia hanno inventato il campionato di lancio del cellulare|Savonlinna, dal 2000.
In Spagna ogni agosto un paese intero si tira i pomodori|La Tomatina di Buñol.
In Thailandia si organizza un banchetto per migliaia di scimmie|Lopburi, ogni novembre.
In Galles c'è una gara di corsa tra uomini e cavalli, e a volte vince un uomo|Man versus Horse, a Llanwrtyd Wells. Primo uomo vincitore nel 2004.
Un villaggio austriaco cambia nome perché i turisti rubavano i cartelli|Fucking, dal 2021 si chiama Fugging.
Si corre una regata remando dentro zucche giganti|Succede ogni autunno in vari paesi, per esempio a Kasterlee, in Belgio.
La Coca-Cola bianca viene prodotta in segreto per un generale sovietico|Per il maresciallo Žukov, anni Quaranta: senza colorante, sembrava vodka.
La Pepsi riceve navi da guerra sovietiche come pagamento|1989: sottomarini e altre navi da rottamare in cambio di bibite.
Un'intera flotta di paperelle di gomma attraversa gli oceani|1992: caddero da una nave e aiutarono gli scienziati a studiare le correnti.
Garfield arriva sulle spiagge francesi per trent'anni sotto forma di telefoni|Bretagna: venivano da un container perso. Mistero risolto nel 2019.
Le mucche hanno le migliori amiche|Uno studio inglese ha misurato meno stress quando stanno con la compagna preferita.
Le lontre dormono tenendosi per mano|Le lontre marine lo fanno per non allontanarsi con la corrente.
I vombati fanno la cacca a cubetti|È vero, e la spiegazione ha vinto un premio Ig Nobel nel 2019.
Un pollo vive diciotto mesi senza testa|Mike, Colorado, dal 1945 al 1947.
Un cavallo che sa fare i conti gira la Germania, ma leggeva solo la faccia del padrone|Hans l'intelligente, inizio Novecento.
Un elefante viene mandato in dono al papa|Annone, bianco, regalato a Leone X nel 1514 dal re del Portogallo.
Un rinoceronte viene eletto in consiglio comunale|Cacareco, San Paolo del Brasile, 1959: centomila voti di protesta.
Gli ippopotami di un narcotrafficante si moltiplicano e invadono un fiume|Colombia: discendono dallo zoo privato di Pablo Escobar.
Un soldato giapponese continua la guerra per 29 anni nella giungla|Hiroo Onoda, Filippine, si arrese nel 1974.
La guerra più breve della storia dura meno di un'ora|Inghilterra contro Zanzibar, 27 agosto 1896.
Una guerra comincia per un secchio di legno|Modena e Bologna, 1325. Il secchio è ancora a Modena.
Una guerra scoppia dopo una partita di calcio|Honduras ed El Salvador, 1969. I motivi veri erano altri, ma la partita fece da scintilla.
Inglesi e tedeschi escono dalle trincee e giocano a pallone a Natale|1914, fronte occidentale.
Un calciatore segna un gol con un pallone da spiaggia che spiazza il portiere|Sunderland contro Liverpool, 2009.
Un cane ritrova la Coppa del Mondo rubata|Pickles, Londra, 1966, sotto una siepe.
Una partita viene sospesa perché un gatto invade il campo|È successo molte volte, anche in Premier League e in Turchia.
Una lampadina è accesa da più di un secolo|A Livermore, in California, nella caserma dei pompieri, dal 1901.
Un uomo vende la Torre Eiffel, due volte|Victor Lustig, 1925: si spacciava per funzionario e la vendeva come rottame.
Un falso dottore opera davvero su una nave da guerra e salva tutti|Ferdinand Demara, marina canadese, guerra di Corea.
Un ragazzo di quattordici anni costruisce un reattore a fusione in garage|Taylor Wilson, Stati Uniti, 2008.
Una rete tv inglese fa credere che gli spaghetti crescono sugli alberi|BBC, primo aprile 1957. Molti chiamarono per avere una pianta.
Il cadavere di un bandito finisce appeso in un luna park e tutti lo credono finto|Elmer McCurdy, scoperto nel 1976 durante le riprese di una serie tv.
Charlie Chaplin viene rubato dalla tomba per chiedere un riscatto|Svizzera, 1978. Ritrovato dopo undici settimane.
Uno scienziato si fa pungere apposta da più di ottanta insetti per fare la classifica del dolore|Justin Schmidt.
Uno scienziato beve un bicchiere di batteri per dimostrare di avere ragione|Barry Marshall, 1984: provò che causano l'ulcera. Nobel nel 2005.
Un premio Nobel viene sciolto nell'acido per nasconderlo ai nazisti|Copenaghen, 1940. Dopo la guerra l'oro fu recuperato e le medaglie rifatte.
I Romani usavano la pipì per lavare i vestiti|Le lavanderie la raccoglievano: contiene ammoniaca.
Nell'antico Egitto ci si radeva le sopracciglia quando moriva il gatto|Lo racconta Erodoto.
Il Big Ben va indietro perché ci si sono posati troppi uccelli|Agosto 1949: gli storni sulla lancetta la rallentarono di quattro minuti e mezzo.
Un castoro fa risparmiare un milione di euro costruendo la diga che lo Stato aspettava da anni|Repubblica Ceca, 2025: otto castori la fecero al posto degli operai.
Dei castori vengono lanciati col paracadute|Idaho, 1948, per spostarli in una zona isolata.
Un'intera cittadina australiana vive sottoterra per il caldo|Coober Pedy.
Un comune italiano si raggiunge solo a piedi, in bici o in funivia|Chamois, in Valle d'Aosta.
In Norvegia c'è un paese che si illumina con degli specchi in montagna|Rjukan: d'inverno il sole non arriva, dal 2013 lo riflettono in piazza.
Alle Svalbard serve proteggersi dagli orsi appena si esce dal paese|È obbligatorio avere mezzi adatti a spaventarli.
A Longyearbyen non ci si può far seppellire facilmente: il terreno è ghiacciato|Il permafrost non lascia decomporre i corpi.
Un uomo vive diciotto anni in aeroporto|Mehran Karimi Nasseri, Parigi, dal 1988 al 2006. Ha ispirato The Terminal.
Un aereo atterra sulla Piazza Rossa, guidato da un ragazzo di diciott'anni|Mathias Rust, tedesco, 1987.
Un aereo finisce il carburante a metà volo e atterra su una pista di go-kart|Il Gimli Glider, Canada, 1983: errore tra libbre e chili.
Un pilota esce per metà dal finestrino e l'equipaggio lo tiene per le gambe fino all'atterraggio|British Airways 5390, 1990. È sopravvissuto.
Dei ladri rubano cinque tonnellate di Nutella da un camion|Bad Hersfeld, Germania, 2013.
In Canada rubano tremila tonnellate di sciroppo d'acero|Quebec, 2011 e 2012: valeva 18 milioni di dollari.
Una banda di pensionati svaligia un caveau di Londra|Hatton Garden, 2015: il più vecchio aveva 76 anni.
In un paese spagnolo una signora restaura un Cristo e lo trasforma in una specie di scimmietta|Borja, 2012. Da allora è un'attrazione turistica.
Un paese misura la felicità dei cittadini oltre alla ricchezza|Il Bhutan, con la Felicità interna lorda.
La polizia sfratta due pinguini da sotto un chiosco di sushi, e loro tornano|Wellington, Nuova Zelanda, 2019.
Un principe nomina maresciallo dell'aria il suo barboncino|Foo Foo, Thailandia. Il principe oggi è re.
Un imperatore romano fa raccogliere conchiglie ai soldati come bottino di guerra contro il mare|Caligola, secondo Svetonio.
Un autore di tragedie muore perché un'aquila gli lascia cadere in testa una tartaruga|Eschilo, almeno secondo gli antichi.
Un uomo muore dalle risate guardando un asino che mangia fichi|Crisippo, filosofo, secondo Diogene Laerzio.
Un re svedese muore dopo un cenone con quattordici dolci|Adolfo Federico, 1771.
Un ambasciatore viene lanciato dalla finestra e si salva cadendo sul letame|Defenestrazione di Praga, 1618. I tre caduti sopravvissero.
Un quadro di Matisse resta appeso a testa in giù per 47 giorni al museo|MoMA di New York, 1961: nessuno se ne accorse, tranne una visitatrice.
Un asteroide porta il nome di Freddie Mercury|17473 Freddiemercury, dal 2016.
Mandano una Tesla nello spazio con un manichino al volante|SpaceX, 2018.
Un batterio viene dimenticato su una telecamera e torna vivo dalla Luna|Si raccontò così per Apollo 12. Oggi molti pensano a una contaminazione dopo il rientro.
Una tartaruga arriva intorno alla Luna prima degli uomini|Zond 5, Unione Sovietica, settembre 1968.
Una scimmia fa causa per un selfie|Naruto, macaco indonesiano, rappresentato da un'associazione. Ha perso.
Una società di giardinaggio ospita per errore una conferenza sulle elezioni americane|Four Seasons Total Landscaping, Filadelfia, 2020.
Una nave si mette di traverso e blocca un pezzo del commercio mondiale|Ever Given, canale di Suez, 2021.
Un'azienda vende aria di montagna in lattina|Vitality Air, Canada: la comprano soprattutto in Asia.
Un distributore automatico in Giappone vende insetti da mangiare|A Kumamoto, dal 2018.
Una compagnia giapponese affitta parenti e amici finti|Family Romance e altre: si possono prenotare anche invitati al matrimonio.
In Islanda deviano una strada per non disturbare gli elfi|È successo più volte, anche a Gálgahraun e per una roccia vicino ad Álfhólsvegur.
A Venezia vietano ai turisti di dar da mangiare ai piccioni|Dal 2008 vale anche nella piazza più famosa della città.
A Singapore è vietato vendere gomme da masticare|Dal 1992, salvo quelle terapeutiche.
In Corea del Nord c'è uno stadio da oltre centomila posti|Il Primo Maggio di Pyongyang, il più grande del mondo per molti.
Per un errore di traduzione il papa dice una parolaccia in diretta|Papa Francesco, marzo 2014: «cazzo» al posto di «caso».
Miss Universo viene incoronata per sbaglio e le tolgono la corona in diretta|2015, il presentatore Steve Harvey lesse il nome sbagliato.
Agli Oscar viene premiato il film sbagliato|2017: annunciarono La La Land, aveva vinto Moonlight.
Un miliardario buca con il gomito il Picasso che ha appena venduto|Steve Wynn, Le Rêve, 2006.
Un bambino inciampa e sfonda un quadro del Seicento con il pugno|Taipei, 2015, tenendo in mano una bibita.
`.trim().split('\n').map(r => { const [t, s] = r.split('|'); return { k: t, s, v: 1 }; });
// Inventate da noi: non risultano mai successe.
const FALSE = `
Un comune olandese assume un'oca come guardiana del municipio, con stipendio in grano
Un treno svizzero arriva in anticipo di un'ora e il macchinista viene multato
Un uomo di Lione nasconde per sette anni un canguro alla moglie
In Belgio una statua di cioccolato si scioglie durante l'inaugurazione e inonda la piazza
Un paese del Portogallo vota per abolire il lunedì
Una nave da crociera torna indietro perché ha dimenticato il capitano al porto
Un ladro si addormenta nel museo dentro un sarcofago e lo trova una scolaresca
In Austria un sindaco proibisce ai galli di cantare prima delle otto, e un gallo fa ricorso
Una signora di Oslo vince alla lotteria tre volte con i numeri della targa del vicino
Un archeologo scopre un antico tempio romano sotto la propria lavatrice
Un pappagallo testimone di nozze ripete per sbaglio il nome dell'ex
Un paesino canadese elegge come vicesindaco un pupazzo di neve, che dura fino ad aprile
In Scozia una pecora attraversa da sola tutto il paese per tornare dal vecchio padrone
Una biblioteca danese riceve un libro in ritardo di 211 anni, con la multa in monete d'epoca
Un cuoco di Marsiglia cucina la frittata più lunga di un'autostrada
Un gruppo di turisti applaude per venti minuti un tecnico, credendolo un'opera d'arte
Un cane si laurea in scienze agrarie in Uruguay per aver seguito tutte le lezioni
La Finlandia manda per errore l'intero alfabeto in un allarme sul telefono dei cittadini
Un astronomo chiama una stella come la suocera e poi chiede di cambiarle nome
Un prete polacco confessa i fedeli in seggiovia per tutto l'inverno
Un milionario brasiliano compra un'isola e scopre che è una nave arrugginita
Una mucca svizzera sale da sola su un treno e scende alla fermata giusta
Un pittore tedesco espone una tela bianca e la vende due volte allo stesso cliente
Il Lussemburgo chiude per un giorno perché tutti sono allo stesso matrimonio
Un ragazzo spagnolo manda il curriculum al re e viene assunto come giardiniere
Un vigile di Anversa multa per errore la propria macchina undici volte in un mese
Un'orchestra norvegese suona un concerto intero con strumenti di formaggio
In Nuova Zelanda le pecore ricevono una carta d'imbarco per volare
Un signore di Budapest vive un anno dentro una vetrina di un negozio di mobili
Un falegname irlandese costruisce una sedia così comoda che la vietano in ufficio
Un paese della Bretagna cambia nome per tre giorni in onore di una torta
In Canada un alce entra in un cinema e resta fino ai titoli di coda
Un tassista di Atene riporta un cliente a casa in Norvegia perché aveva perso l'aereo
Un gabbiano ruba il microfono durante un discorso del ministro della pesca
Una squadra di scacchi ungherese viene squalificata per troppo profumo
Un parco danese mette le strisce pedonali per i ricci, con un vigile
Un uomo di Cork si iscrive a un corso di francese e per sei mesi segue quello sbagliato, di finlandese
In Giappone un ascensore si scusa a voce con chi ha aspettato troppo, e la gente ci litiga
Un'azienda ceca brevetta l'ombrello per scarpe
Una città svedese organizza la gara di chi sta più a lungo in fila
In Argentina un cavallo segna un gol in una partita ufficiale di calcio, convalidato
Un maestro estone insegna geografia solo con mappe disegnate dagli alunni, e un turista ci si perde
Un hotel di Vienna offre una stanza dove è sempre il 25 dicembre
Un gatto di Bruges viene nominato direttore del museo della birra
Un paese dell'Ohio mette in vendita la sua unica curva
Un giudice francese condanna un vicino a suonare meglio la tromba
Un'impresa islandese affitta silenzio: una stanza vuota con il timbro del notaio
Una coppia di Porto si sposa in un autolavaggio in funzione
In Polonia un orologio pubblico va all'indietro per due anni e nessuno lo segnala
Un pescatore croato pesca la propria dentiera persa l'anno prima
Una scuola di Rotterdam sostituisce la campanella con un tenore
Un ex pugile apre una scuola di uncinetto e batte il record di sciarpa più corta
Un elicottero viene chiamato per salvare un aquilone di tremila euro
Un barbiere di Siviglia taglia i capelli a un'intera orchestra durante il concerto
In Lettonia un ponte viene inaugurato prima del fiume
Un paese alpino paga chi accetta di farsi svegliare dalle campane
Un ladro restituisce una bicicletta con le gomme nuove e una lettera di scuse in rima
Una signora belga lascia l'eredità al suo navigatore
In Slovenia un'intera classe viene promossa per aver salvato un'anatra
Un ristorante di Lisbona fa pagare di più a chi parla al telefono e di meno a chi canta
Un treno merci perde un vagone di coriandoli e colora trenta chilometri di binari
Un uomo in Austria presenta i documenti per adottare il proprio nonno
La Danimarca regala un semaforo a ogni coppia che compie 50 anni di matrimonio
Un vivaio inglese coltiva un prato a forma di impronta digitale della regina
Un postino greco consegna una cartolina spedita da se stesso trent'anni prima
Un gelataio di Nizza inventa il gusto ombra, e lo denunciano perché non sa di niente
Un aeroporto norvegese assume un musicista per suonare quando piove
In Perù un lama viene fermato in autostrada con la patente del padrone al collo
Una compagnia aerea vende per un giorno solo i posti in piedi, ma solo per i nonni
Un campione di nuoto affitta una piscina e scopre che è dipinta
Un'università olandese dà un esame di pisolino, con voto
Un sindaco francese ordina per legge che a Natale nevichi
Un paese basco gioca a tombola con un gregge numerato
Un ladro di gioielli a Praga viene tradito dal suo pappagallo che chiede il riscatto
Una fabbrica di puzzle spedisce per errore mille scatole con lo stesso pezzo
In Turchia due villaggi si scambiano il nome per confondere gli esattori
Un regista danese gira un film di dieci ore su una porta chiusa, e alla fine si apre
Un'anziana di Cardiff prende per anni il tè con un manichino credendolo il vicino timido
Un signore di Gand colleziona scontrini degli altri e ci apre un museo
Un meteorologo rumeno viene licenziato per aver azzeccato tutto
Un pinguino di uno zoo tedesco impara a premere il tasto dell'ascensore e gira da solo
Un comune spagnolo mette all'asta il proprio eco
Un camionista porta 4.000 ciabatte sinistre dalla Polonia al Portogallo per niente
Una squadra di curling scozzese si allena con le teiere e vince il torneo
Un gruppo di suore belghe arriva seconda a un campionato europeo di freccette
Un giardiniere di Versailles nasconde per anni una faccia nelle siepi, si vede solo dall'aereo
Un paese islandese organizza il funerale di una macchina del caffè
Una nave di sale si scioglie durante una mareggiata nel Baltico
Un notaio svizzero scrive un testamento su un formaggio, e il topo non è ammesso come erede
In Estonia si vota per sbaglio con le schede dell'anno prima, e vince lo stesso
Un astronauta dimentica le chiavi di casa nello spazio
Un cinema di Malmö proietta per una settimana il film al contrario e il pubblico lo preferisce
Un sosia di Napoleone viene eletto presidente di un circolo della vela e affonda
In Bulgaria una mongolfiera a forma di mucca viene inseguita da un toro
Una banca di Zagabria chiusa per un giorno perché nessuno ricorda la combinazione
Un allenatore serbo sostituisce il portiere con il massaggiatore e vince ai rigori
Un uomo di Ostenda pesca un telefono che squilla, ed è per lui
In Sardegna un gregge finisce su una navetta aeroportuale e parte in orario
Un poeta norvegese vince una causa contro il vento
Una scultura di ghiaccio a Riga viene arrestata per vagabondaggio
Un fabbro spagnolo fa una chiave così grande che serve un cavallo per girarla
Una squadra di pallanuoto rumena scopre a fine partita di aver giocato in quattro centimetri d'acqua
Un orto di Amburgo produce la carota più storta d'Europa, assicurata per diecimila euro
Un villaggio irlandese affitta la nebbia ai registi
Un fornaio di Digione brucia il pane e lo vende come arte contemporanea
Un'isola greca ha un solo semaforo, e un comitato per spegnerlo
Un ministro austriaco si presenta alla riunione sbagliata e la presiede
Un coro di Tampere canta sott'acqua il compleanno di una foca
Una coppia svedese divide la casa con una linea di gesso, e il gatto diventa ambasciatore
In Bolivia un villaggio fa correre le patate in discesa e scommette sul formaggio
Un signore di Bristol tiene il posto in fila per sei giorni davanti al negozio sbagliato
Un clown viene eletto arbitro di una finale di dama
Un pianista di Cracovia suona un piano senza corde, e lo pagano per il bis
Una classe di Utrecht trova una lettera di un alieno, ed era il bidello
Un'agenzia di viaggi di Bilbao vende settimane al mare in montagna
Un capotreno belga annuncia le fermate in rima per un mese e viene promosso
Un vecchio faro bretone viene venduto a un signore che ha paura del buio
`.trim().split('\n').map(k => ({ k, s: 'Inventata di sana pianta.', v: 0 }));
