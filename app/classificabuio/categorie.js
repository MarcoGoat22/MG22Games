// Classifica al buio: categorie. "# Gruppo", poi righe "Titolo|che cosa va al primo posto|voci separate da virgola" (almeno 12 voci)
const CAT = `
# Mangiare
Primi piatti|il più buono|carbonara,lasagne,amatriciana,cacio e pepe,gnocchi al pomodoro,spaghetti alle vongole,trofie al pesto,ravioli burro e salvia,risotto ai funghi,pasta al forno,tagliatelle al ragù,orecchiette con le cime di rapa,tortellini in brodo,pasta alla norma,spaghetti aglio e olio
Pizze|la più buona|margherita,diavola,quattro formaggi,capricciosa,marinara,bufala,wurstel e patatine,salsiccia e friarielli,prosciutto e funghi,tonno e cipolla,ananas,ortolana,napoli,mortadella e pistacchio,bianca con patate
Gelati|il gusto migliore|pistacchio,nocciola,stracciatella,limone,cioccolato fondente,fragola,fiordilatte,caffè,cocco,mango,menta e cioccolato,amarena,zabaione,bacio,puffo
Dolci|il più buono|tiramisù,cannolo siciliano,cheesecake,panna cotta,torta della nonna,babà,crostata,millefoglie,sfogliatella,profiterole,torta al cioccolato,zuppa inglese,pastiera,crème caramel,maritozzo
Colazioni|la migliore|cornetto e cappuccino,pane e marmellata,uova e bacon,yogurt e frutta,pancake,latte e biscotti,fette biscottate e miele,solo un caffè,brioche col gelato,toast,torta fatta in casa,pane burro e zucchero,porridge
Cibo da strada|il più buono|arancini,supplì,panzerotto,porchetta,arrosticini,olive all'ascolana,pizza al taglio,kebab,patatine fritte,cuoppo di pesce,piadina,focaccia,hot dog,crocchette,panino con la salsiccia
Verdure|la più buona|melanzane,zucchine,carciofi,pomodori,spinaci,broccoli,peperoni,carote,finocchi,insalata,asparagi,cavolfiore,zucca,cime di rapa,cetrioli
Frutta|la più buona|fragole,anguria,pesche,ciliegie,mango,banana,uva,melone,arance,mele,kiwi,fichi,ananas,albicocche,lamponi
Formaggi|il più buono|parmigiano,mozzarella di bufala,gorgonzola,pecorino,burrata,stracchino,scamorza affumicata,brie,taleggio,ricotta,provolone piccante,fontina,feta,emmental
Salumi|il più buono|prosciutto crudo,mortadella,salame,bresaola,speck,prosciutto cotto,pancetta,ventricina,coppa,nduja,porchetta,finocchiona,culatello
Panini|il migliore|crudo e mozzarella,cotto e formaggio,tonno e pomodoro,porchetta,mortadella,caprese,hamburger,cotoletta,frittata,salame,speck e brie,pollo e maionese,nutella
Snack salati|il migliore|patatine classiche,popcorn,taralli,arachidi,pistacchi,olive,crackers,grissini,nachos,pretzel,pop corn al caramello,lupini,patatine al formaggio,mandorle salate
Merende da bambini|la più buona|pane e nutella,pane e olio,merendina alla ciliegia,succo e biscotti,pizza bianca,gelato confezionato,pane e pomodoro,budino,crostatina,banana schiacciata,latte e cacao,ghiacciolo,pane e zucchero
Cucine del mondo|la migliore|italiana,giapponese,messicana,cinese,indiana,greca,thailandese,americana,francese,turca,spagnola,peruviana,libanese,coreana
Cose da mettere nella carbonara|la meno grave|guanciale,pancetta,panna,cipolla,prosciutto cotto,parmigiano,pecorino,aglio,piselli,prezzemolo,funghi,burro,zucchine
Salse|la più buona|maionese,ketchup,salsa barbecue,pesto,senape,salsa di soia,salsa rosa,guacamole,tzatziki,besciamella,salsa tonnata,tabasco,salsa verde,hummus
Bevande|la più buona|acqua frizzante,cola,tè freddo alla pesca,spremuta d'arancia,chinotto,limonata,birra,vino rosso,cedrata,aranciata,frullato,latte freddo,gassosa,tè freddo al limone
Aperitivi|il migliore|spritz,prosecco,negroni,americano,birra media,mojito,gin tonic,crodino,hugo,vino bianco,bellini,analcolico alla frutta,campari soda
Cibi delle feste|il più buono|panettone,pandoro,colomba,cotechino,torrone,uovo di cioccolato,capitone,struffoli,frappe,castagnole,agnello al forno,tacchino ripieno,panforte,cartellate
Cose da mangiare a mezzanotte|la migliore|avanzi della cena,pizza fredda,cereali,un cucchiaio di nutella,spaghetti aglio e olio,una fetta di formaggio,biscotti,gelato dalla vaschetta,patatine,un panino,uno yogurt,cioccolata,frutta
Cene pigre|la migliore|toast,uova al tegamino,pasta col tonno,pizza surgelata,tortellini in busta,insalatona,latte e biscotti,sushi a domicilio,minestrina,affettati e pane,quattro salti in padella,patate al forno,frittata
Cose che cucina la nonna|la più buona|lasagne,polpette,brodo,torta di mele,parmigiana di melanzane,pane fatto in casa,marmellata,arrosto con patate,pasta fresca,biscotti,frittata di zucchine,sugo della domenica,ciambellone
Risotti|il più buono|alla milanese,ai funghi,alla zucca,ai frutti di mare,allo speck,ai quattro formaggi,al radicchio,agli asparagi,al limone,al nero di seppia,al tartufo,con salsiccia,ai gamberi e zucchine
Secondi di carne|il più buono|cotoletta alla milanese,tagliata,ossobuco,polpette al sugo,saltimbocca,pollo arrosto,arrosticini,hamburger,scaloppine al limone,brasato,coniglio alla cacciatora,spezzatino,straccetti con rucola,salsiccia alla brace
Secondi di pesce|il più buono|frittura mista,orata al forno,salmone alla piastra,polpo con patate,impepata di cozze,baccalà fritto,tonno scottato,gamberoni,seppie ripiene,brodetto,spiedini,sarde a beccafico,branzino al sale
Contorni|il più buono|patate al forno,insalata mista,patate fritte,purè,cicoria ripassata,peperonata,caponata,fagiolini,funghi trifolati,zucchine grigliate,carciofi alla romana,piselli e pancetta,verdure pastellate
Antipasti|il più buono|bruschette,prosciutto e melone,insalata di mare,caprese,fritto misto,crostini toscani,vitello tonnato,alici marinate,tagliere di salumi,carpaccio,supplì,cocktail di gamberi,fiori di zucca
Zuppe|la più buona|minestrone,pasta e fagioli,pasta e ceci,ribollita,vellutata di zucca,zuppa di pesce,brodo di pollo,zuppa di cipolle,crema di funghi,zuppa di lenticchie,passato di verdure,pappa al pomodoro,ramen
Formati di pasta|il migliore|spaghetti,rigatoni,penne,fusilli,farfalle,linguine,orecchiette,tagliatelle,paccheri,bucatini,conchiglie,trofie,gnocchetti sardi,chitarra
Piatti abruzzesi|il più buono|arrosticini,chitarra con le pallottine,pallotte cacio e ova,brodetto di pesce,timballo teramano,ferratelle,pizza dolce,scrippelle 'mbusse,bocconotti,porchetta,cacio marcetto,parrozzo,sagne e fagioli,confetti
Piatti romani|il più buono|carbonara,amatriciana,cacio e pepe,gricia,coda alla vaccinara,carciofi alla giudia,saltimbocca,supplì,trippa,puntarelle,abbacchio,maritozzo,filetto di baccalà,pizza bianca con la mortazza
Piatti napoletani e siciliani|il più buono|pizza,parmigiana,arancine,pasta alla genovese,sfogliatella,cannolo,cassata,pasta e patate con provola,caponata,ragù napoletano,pane e panelle,babà,pasta con le sarde,mozzarella in carrozza
Sushi e dintorni|il più buono|nigiri al salmone,uramaki,sashimi,tempura,ravioli,edamame,temaki,poke,gyoza,yakitori,mochi,onigiri,zuppa di miso
Cibi da fast food|il migliore|hamburger doppio,patatine,crocchette di pollo,milkshake,anelli di cipolla,hot dog,kebab,ali piccanti,nachos col formaggio,panino al pesce,gelato in coppetta,tacos,pizza al trancio
Pesci e frutti di mare|il più buono|salmone,tonno,gamberi,vongole,cozze,polpo,calamari,orata,alici,ostriche,scampi,baccalà,pesce spada,sogliola
Biscotti|il più buono|frollini,savoiardi,cantucci,amaretti,cookies al doppio cioccolato,wafer,biscotti al burro,cookies con gocce,biscotti della nonna,baci di dama,lingue di gatto,biscotti integrali,krumiri
Torte|la più buona|sacher,torta di mele,torta paradiso,tiramisù a torta,red velvet,torta al limone,crostata di frutta,millefoglie,torta di carote,foresta nera,caprese,cheesecake ai frutti di bosco,torta di ricotta,pan di Spagna con crema
Cioccolata|la più buona|fondente,al latte,bianca,con nocciole,gianduia,con riso soffiato,al peperoncino,al sale,ruby,di Modica,cremino,con arancia,uovo di Pasqua
Tipi di caffè|il migliore|espresso,macchiato,cappuccino,lungo,ristretto,americano,shakerato,marocchino,corretto,moka,ginseng,decaffeinato,in ghiaccio con mandorla,caffellatte
Tisane e bevande calde|la migliore|camomilla,tè nero,tè verde,cioccolata calda,tisana ai frutti rossi,latte e miele,zenzero e limone,tè alla menta,finocchio,orzo,karkadè,punch,brodo in tazza
Birre e vini|il migliore|birra chiara,birra rossa,birra artigianale,prosecco,Montepulciano,Chianti,Barolo,Pecorino,Vermentino,rosato,spumante dolce,lambrusco,vino della casa,Primitivo
Cocktail|il migliore|mojito,negroni,spritz,margarita,gin tonic,piña colada,moscow mule,daiquiri alla fragola,cosmopolitan,old fashioned,bloody mary,caipirinha,espresso martini,cuba libre
Cose sul pane|la migliore|burro e marmellata,nutella,olio e sale,pomodoro,mortadella,burro e acciughe,miele,avocado,stracchino,tonno,burro d'arachidi,ricotta,maionese,zucchero
Cose da mangiare al mare|la migliore|panino con la frittata,anguria,insalata di riso,pesca,focaccia,gelato,cocco,parmigiana fredda,cotolette,tramezzino,pizza fredda,melone,patatine
Ingredienti|quello a cui non rinunceresti|olio d'oliva,aglio,cipolla,basilico,sale,pomodoro,parmigiano,peperoncino,burro,limone,farina,uova,prezzemolo,aceto
Spezie e profumi in cucina|la migliore|pepe,curry,paprika,zafferano,cannella,noce moscata,origano,rosmarino,zenzero,cumino,salvia,timo,vaniglia
Cose strane da mangiare|la meno terribile|lumache,rane,grilli,trippa,cervello fritto,formaggio con i vermi,sanguinaccio,coccodrillo,uova di quaglia,medusa,alghe,zampe di gallina,durian
Cose da gustare a Pasqua|la più buona|colomba,uovo al latte,uovo fondente,agnello,casatiello,pastiera,uova sode,pizza di Pasqua,torta pasqualina,fiadoni,salame,lasagne,ovetti
Merende di scuola|la migliore|panino al salame,pizzetta,cracker,merendina,focaccia,frutta,tarallucci,schiacciatina,succo,yogurt da bere,barretta,patatine,tramezzino della macchinetta
Cose da ordinare al bar|la migliore|cornetto vuoto,cornetto alla crema,bombolone,toast,tramezzino,spremuta,caffè e acqua,pasta di mandorle,pizzetta calda,cappuccino,crostatina,maritozzo,cioccolata con panna
Gnocchi e ripieni|i più buoni|gnocchi alla sorrentina,gnocchi al gorgonzola,ravioli ricotta e spinaci,cappelletti in brodo,cannelloni,tortelli di zucca,agnolotti del plin,culurgiones,gnocchi alla romana,canederli,casoncelli,gnocchi al ragù,panzerotti di pasta al forno
Cose da farcire|la migliore|focaccia,piadina,rosetta,ciabatta,tigella,crescentina,toast,panino al latte,cornetto salato,pita,arepa,friselle,pane carasau
Pizze strane|la più accettabile|con la patatina,con la nutella,con l'ananas,col kebab,con i frutti di mare,con le uova,con la pera e il gorgonzola,con i carciofi,col radicchio,con la zucca,con i fichi e il crudo,col pistacchio,con le fragole
Abbinamenti azzardati|il più buono|prosciutto e melone,formaggio e miele,patatine e gelato,fichi e salame,cioccolato e peperoncino,pane e cioccolata,pere e pecorino,burro d'arachidi e marmellata,salmone e arancia,fragole e aceto balsamico,popcorn e cioccolato,mela e formaggio
Cose croccanti|la più soddisfacente|patatine,crosta del pane,pollo fritto,sedano,granella di nocciole,cono del gelato,bruschetta,torrone,nachos,caramello bruciato,crosta delle lasagne,cereali,mela verde
Parti del pasto|la più importante|antipasto,primo,secondo,contorno,dolce,caffè,ammazzacaffè,pane,vino,frutta,bis,scarpetta
Cose da ordinare a domicilio|la migliore|pizza,sushi,hamburger,poke,cinese,kebab,indiano,gelato,pollo fritto,piadina,messicano,insalatona
Menù del bambino|il migliore|cotoletta e patatine,pasta in bianco,pasta al pomodoro,pizza wurstel,bastoncini di pesce,polpette,hamburger,gnocchi al burro,sofficini,crocchette di pollo,tortellini con la panna,frittata
Dolci abruzzesi e del sud|il più buono|bocconotti,ferratelle,parrozzo,cicerchiata,confetti,cassata,cannoli,pasticciotto,babà,zeppole,pastiera,sfogliatella,mostaccioli
Errori in cucina|il più perdonabile|pasta scotta,troppo sale,pizza bruciata sotto,caffè senza polvere,torta sgonfia,sugo attaccato,riso colloso,carne dura,uovo troppo cotto,dolce con il sale,arrosto crudo,frittata rotta
Frasi al ristorante|la più bella|offre la casa,oggi c'è il tartufo,il dolce lo dividiamo,c'è posto fuori,arriva subito,ancora un po' di vino,lo chef consiglia,porto due cucchiaini,il conto è già pagato,le patatine sono finite,la cucina sta chiudendo,c'è da aspettare un'ora
Panini del fast food|il più buono|doppio cheeseburger,pollo croccante,bacon e cheddar,pesce impanato,vegetariano,triplo hamburger,cheeseburger semplice,pulled pork,col guacamole,con l'uovo,piccante,con gli anelli di cipolla
Merende dell'estate|la migliore|anguria fredda,ghiacciolo,granita con la brioche,pesca,gelato,cocco fresco,focaccia in spiaggia,macedonia,yogurt gelato,pizzetta del bar,panino con la mortadella,frappè
Cose da tenere sempre in frigo|la più importante|uova,latte,parmigiano,acqua fresca,burro,prosciutto,yogurt,insalata,birra,maionese,limoni,avanzi,marmellata
Attrezzi da cucina|il più utile|moka,padella antiaderente,mestolo,grattugia,apribottiglie,pelapatate,friggitrice ad aria,forno a microonde,robot da cucina,mattarello,frullatore,bilancia,scolapasta
# Viaggi
Città italiane|la più bella|Roma,Firenze,Venezia,Napoli,Bologna,Torino,Palermo,Siena,Verona,Lecce,Genova,Milano,Matera,Trieste,Perugia
Città europee|la più bella|Parigi,Londra,Barcellona,Amsterdam,Lisbona,Praga,Vienna,Berlino,Atene,Budapest,Madrid,Copenaghen,Dublino,Siviglia,Istanbul
Viaggi lontani|dove andare subito|Giappone,New York,Islanda,Thailandia,Australia,Messico,Perù,Maldive,Kenya,Canada,Nuova Zelanda,Brasile,India,Hawaii,Norvegia
Regioni per una vacanza|la migliore|Sardegna,Sicilia,Puglia,Toscana,Trentino,Abruzzo,Liguria,Campania,Umbria,Calabria,Marche,Valle d'Aosta,Veneto,Basilicata
Mezzi per viaggiare|il migliore|treno,aereo,auto,camper,nave,moto,traghetto,bicicletta,pullman,barca a vela,treno di notte,a piedi,Vespa
Dove dormire in vacanza|il posto migliore|hotel cinque stelle,campeggio,agriturismo,casa in affitto,ostello,villaggio turistico,casa sull'albero,baita,barca,igloo di vetro,castello,bed and breakfast,camper
Cose da mettere in valigia per prime|la più importante|caricabatterie,mutande,spazzolino,costume,medicine,scarpe comode,libro,felpa,crema solare,cuscino,occhiali da sole,cuffie,passaporto,ombrello
Souvenir|il più bello da ricevere|calamita,maglietta,tazza,cibo tipico,palla di neve,cartolina,cappello,portachiavi,una pietra raccolta lì,liquore locale,quadretto,sabbia in bottiglia,calzini
Mari|il più bello|Sardegna,Salento,Grecia,Maldive,Caraibi,Croazia,Costiera Amalfitana,Sicilia,Canarie,Costa dei Trabocchi,Tropea,Mar Rosso,Cinque Terre
Cose da fare in vacanza|la più bella|dormire fino a tardi,visitare musei,mangiare ovunque,prendere il sole,camminare senza meta,fare foto,uscire la sera,fare il bagno di notte,comprare cose inutili,guardare il tramonto,noleggiare uno scooter,fare immersioni,fare colazione in hotel
Imprevisti in vacanza|il peggiore|valigia persa,pioggia tutti i giorni,volo cancellato,scottatura,albergo sporco,telefono rotto,portafoglio perso,mal di pancia,auto in panne,litigio in viaggio,vicini rumorosi,zanzare,passaporto scaduto
Monumenti|il più bello|Colosseo,Torre Eiffel,Sagrada Familia,Torre di Pisa,Taj Mahal,Piramidi,Statua della Libertà,Duomo di Milano,Grande Muraglia,Fontana di Trevi,Partenone,Big Ben,Machu Picchu
Paesi d'Europa|il migliore da visitare|Spagna,Grecia,Portogallo,Francia,Irlanda,Norvegia,Croazia,Islanda,Germania,Olanda,Svizzera,Austria,Polonia,Turchia
Isole italiane|la più bella|Sardegna,Sicilia,Capri,Ischia,Elba,Favignana,Lampedusa,Ponza,Procida,Pantelleria,Tremiti,Stromboli,Giglio,Salina
Isole nel mondo|la più bella|Bali,Maldive,Santorini,Creta,Zanzibar,Cuba,Mauritius,Seychelles,Hawaii,Ibiza,Madagascar,Malta,Tenerife,Corsica
Posti d'Abruzzo|il più bello|Pescara,Sulmona,Villalago,Scanno,Roccaraso,Costa dei Trabocchi,Campo Imperatore,Pacentro,L'Aquila,Santo Stefano di Sessanio,Montesilvano,Vasto,Rocca Calascio,Lago di Campotosto
Borghi italiani|il più bello|Civita di Bagnoregio,Alberobello,San Gimignano,Polignano a Mare,Portofino,Scanno,Positano,Orvieto,Taormina,Assisi,Manarola,Cefalù,Ostuni,Spello
Laghi|il più bello|Garda,Como,Maggiore,Trasimeno,Scanno,Bolsena,Braies,Iseo,Bracciano,Carezza,Orta,Campotosto,Loch Ness
Montagne|la più bella|Gran Sasso,Majella,Monte Bianco,Tre Cime di Lavaredo,Etna,Cervino,Vesuvio,Everest,Kilimangiaro,Marmolada,Fuji,Monte Rosa,Terminillo
Città americane|la migliore da vedere|New York,Los Angeles,San Francisco,Miami,Las Vegas,Chicago,New Orleans,Boston,Washington,Seattle,Austin,San Diego,Nashville
Città lontane|la migliore da vedere|Tokyo,Rio de Janeiro,Bangkok,Dubai,Singapore,Sydney,Città del Messico,Hong Kong,Marrakech,Il Cairo,Buenos Aires,Città del Capo,Seul,Kyoto
Compagni di viaggio|il migliore|chi organizza tutto,chi segue e basta,chi guida sempre,chi fa mille foto,chi trova i ristoranti,chi si sveglia tardi,chi parla con tutti,chi porta le medicine,chi non ha mai soldi,chi vuole camminare,chi vuole stare in spiaggia,chi parla le lingue,chi ride sempre
Cose da fare in autostrada|la migliore|cantare,dormire,mangiare un panino,contare le macchine rosse,fermarsi all'autogrill,ascoltare un podcast,giocare a indovinelli,litigare sul navigatore,guardare fuori,telefonare ai parenti,scegliere la musica,parlare di tutto,stare zitti
Cose dell'autogrill|la migliore|panino caldo,caffè,toblerone gigante,bagno pulito,orsetti gommosi,peluche,salumi da portare a casa,cd in offerta,giornale,occhiali da sole,patatine,sgranchirsi le gambe,acqua fresca
Viaggi da sogno in due|il più romantico|Parigi,Venezia,Maldive,Santorini,gita in vigna,treno panoramico,crociera sul Nilo,baita con la neve,Kyoto in primavera,road trip americano,terme in Toscana,aurora in Norvegia,weekend in un castello
Parchi divertimento|quello dove andare|Gardaland,Disneyland,Mirabilandia,Cinecittà World,Rainbow Magicland,Leolandia,Europa-Park,PortAventura,Aqualandia,Zoomarine,Etnaland,Legoland,Italia in Miniatura
Capitali|la più bella|Roma,Parigi,Londra,Madrid,Lisbona,Berlino,Vienna,Praga,Atene,Amsterdam,Budapest,Copenaghen,Dublino,Stoccolma
Città italiane d'arte|la più bella|Firenze,Venezia,Siena,Verona,Lecce,Matera,Pisa,Perugia,Ravenna,Urbino,Mantova,Orvieto,Assisi,Lucca
Spiagge famose|la più bella|Cala Goloritzé,Scala dei Turchi,Tropea,Cala Mariolu,Baia delle Zagare,Spiaggia dei Conigli,La Pelosa,San Vito Lo Capo,Copacabana,Navagio,Maya Bay,Punta Cana
Viaggi avventurosi|il più bello|giro d'Islanda in macchina,safari in Kenya,cammino di Santiago,Transiberiana,deserto del Sahara,Patagonia,Route 66,trekking in Nepal,giro del Giappone in treno,crociera sul Nilo,aurora boreale in Norvegia,Amazzonia,Australia in camper
Posti in aereo|il migliore|finestrino davanti,finestrino sull'ala,corridoio davanti,corridoio in fondo,uscita di emergenza,prima classe,posto centrale,vicino al bagno,ultima fila,accanto a chi dorme,accanto a un neonato,accanto a chi parla sempre
Cose da fare in aeroporto|la migliore|guardare gli aerei,fare colazione,provare profumi,dormire sulle sedie,girare per i negozi,leggere,guardare la gente,comprare il cuscino da viaggio,mangiare senza guardare l'ora,cercare una presa,controllare il gate cento volte,scrivere a casa
Tipi di vacanza|il migliore|mare,montagna,città d'arte,crociera,campeggio,villaggio turistico,viaggio in macchina,agriturismo,terme,viaggio zaino in spalla,casa dei nonni,divano di casa,isola deserta
Vacanze in Italia|la migliore|Costiera Amalfitana,Salento,Dolomiti,Cinque Terre,Toscana in campagna,Sicilia in macchina,Sardegna,Riviera Romagnola,Lago di Garda,Umbria,Abruzzo tra mare e monti,Isole Eolie,Langhe
Posti da vedere una volta nella vita|il primo|piramidi,Machu Picchu,Grande Muraglia,Grand Canyon,Taj Mahal,Petra,Santorini,cascate del Niagara,Colosseo,Venezia di notte,Kyoto coi ciliegi,Angkor Wat,Polo Nord
Compagni di volo|il migliore|chi dorme subito,chi offre caramelle,chi racconta la sua vita,chi ha paura e ti stringe il braccio,chi applaude all'atterraggio,chi si alza sempre,bambino curioso,chi legge,chi russa,chi mangia un panino al tonno,chi guarda il tuo film,suora sorridente
Città del mondo dove mangiare|la migliore|Napoli,Bologna,Tokyo,Bangkok,Palermo,Istanbul,San Sebastián,Città del Messico,Parigi,Roma,New York,Lima,Hanoi
Giri in Abruzzo|il più bello|trabocchi in bici,Campo Imperatore,lago di Scanno,Rocca Calascio,Pescasseroli,gole del Sagittario,Vasto al tramonto,Sulmona e i confetti,Santo Stefano di Sessanio,grotte di Stiffe,Civitella del Tronto,Pacentro
# Voi due
Appuntamenti|il più bello|cena fuori,cinema,picnic,terme,concerto,pizza sul divano,gita al mare,luna park,passeggiata in centro,museo,escape room,lezione di cucina,aperitivo al tramonto,notte in hotel
Gesti romantici|il più bello|colazione a letto,un bigliettino nascosto,fiori senza motivo,una lettera scritta a mano,un viaggio a sorpresa,un massaggio,cucinare per te,una dedica in pubblico,ascoltarti davvero,venirti a prendere,tenerti la mano,un messaggio al mattino,ballare in cucina
Regali da ricevere|il più bello|un viaggio,un profumo,un libro,un gioiello,un orologio,una cena,un album di foto,un maglione,un cucciolo,un biglietto per un concerto,un cesto di cibo,un massaggio,una cosa fatta a mano,un aggeggio tecnologico
Faccende di casa|la meno brutta|lavare i piatti,passare l'aspirapolvere,stirare,pulire il bagno,fare la lavatrice,stendere,buttare la spazzatura,cucinare,fare la spesa,rifare il letto,spolverare,lavare i vetri,pulire il forno,svuotare la lavastoviglie
Difetti in casa|il più fastidioso|lasciare le luci accese,calzini in giro,russare,rubare le coperte,non chiudere il dentifricio,fare tardi,finire le cose senza dirlo,telefono a tavola,lasciare i cassetti aperti,piatti nel lavandino,asciugamano bagnato sul letto,cambiare canale,monopolizzare il bagno
Modi di passare la domenica|il migliore|dormire,pranzo dai parenti,gita fuori porta,divano e serie,passeggiata,partita in TV,brunch,pulizie e musica,giochi da tavolo,centro commerciale,mare anche d'inverno,cucinare con calma,sport
Coccole|la più bella|grattini sulla schiena,abbraccio lungo,bacio sulla fronte,massaggio ai piedi,carezze sui capelli,dormire abbracciati,mano nella mano,testa sulle ginocchia,bacio sul collo,solletico,abbraccio da dietro,naso contro naso,una coperta in due
Soprannomi|il più carino|amore,tesoro,cucciolo,patata,topo,gioia,vita,stella,polpetta,orsetto,trottolino,pulcino,fagiolino,scricciolo
Motivi per litigare|il più sciocco|cosa mangiare stasera,la temperatura in casa,la strada da fare,chi ha ragione,il posto in frigo,la suocera,il telecomando,il messaggio non risposto,quanto manca alla partenza,il parcheggio,il volume della TV,la lista della spesa,una serie vista di nascosto
Qualità in una persona|la più importante|sincerità,ironia,gentilezza,intelligenza,pazienza,coraggio,dolcezza,ambizione,generosità,puntualità,curiosità,allegria,affidabilità,calma
Cose da fare insieme una volta nella vita|la prima da fare|vedere l'aurora boreale,volo in mongolfiera,corso di ballo,viaggio in camper,paracadute,cammino di Santiago,adottare un animale,imparare una lingua,dormire sotto le stelle,maratona,crociera,safari,ristrutturare una casa
Frasi da sentirsi dire|la più bella|ti amo,mi manchi,avevi ragione,ho cucinato io,sei speciale,oggi ci penso io,torno prima,ho prenotato,ti ho pensato,scusa,sono fiero di te,dormi pure,ti ho preso il dolce
Canzoni d'amore|la più bella|Albachiara,Il cielo in una stanza,La cura,Senza fine,Perfect,Someone Like You,A te,Your Song,E penso a te,Azzurro,Every Breath You Take,Sei nell'anima,All of Me,Vivo per lei
Cene romantiche|la migliore|a lume di candela,in riva al mare,su una terrazza,sul tappeto di casa,in un castello,in barca,al ristorante stellato,pizza dal cartone,picnic al tramonto,cucinata insieme,in mongolfiera,al buio totale,trattoria con la tovaglia a quadri
Posti per un bacio|il più bello|sotto la pioggia,in cima a una ruota panoramica,sul portone di casa,al tramonto in spiaggia,al cinema,in ascensore,sotto il vischio,in stazione,sulla neve,in mezzo alla folla,in macchina,sott'acqua,in cucina
Cose che fanno innamorare|la più forte|la risata,gli occhi,la voce,il profumo,le mani,l'intelligenza,la gentilezza,il modo di vestire,come guarda,come cucina,come tratta gli altri,la sicurezza,la timidezza
Sorprese|la più bella|weekend segreto,cena già pronta,biglietti per un concerto,amici nascosti in salotto,lettera nel cappotto,casa piena di palloncini,cucciolo con il fiocco,video con i ricordi,canzone scritta per te,colazione a letto,caccia al tesoro,torta di mezzanotte,mazzo di fiori in ufficio
Film da vedere abbracciati|il migliore|Notting Hill,Pretty Woman,Titanic,Le pagine della nostra vita,Dirty Dancing,Ghost,La La Land,C'è posta per te,Il favoloso mondo di Amélie,Tre metri sopra il cielo,Love Actually,Harry ti presento Sally,Il diario di Bridget Jones
Attività da provare insieme|la più divertente|corso di ceramica,ballo latino,escape room,karaoke,go-kart,arrampicata,degustazione di vini,pattinaggio,corso di sushi,quad,canoa,paintball,massaggio di coppia
Abitudini di coppia|la più bella|il bacio prima di uscire,il caffè insieme,la serie della sera,la passeggiata dopo cena,la pizza del venerdì,dirsi buonanotte,la telefonata a metà giornata,fare la spesa insieme,cucinare la domenica,il viaggio dell'anno,lavarsi i denti insieme,raccontarsi la giornata,il gelato d'estate
Cose da dividere in casa|la più difficile|il bagno,l'armadio,il telecomando,le coperte,il frigo,la scrivania,il caricabatterie,il cassetto dei calzini,il cuscino buono,il silenzio,l'ultima fetta,il termostato,la macchina
Ruoli in coppia|quello che ti somiglia di più|chi cucina,chi guida,chi organizza,chi fa ridere,chi si preoccupa,chi spende,chi risparmia,chi parla con i vicini,chi monta i mobili,chi ricorda le date,chi sceglie il film,chi si addormenta prima,chi chiede scusa
Regali fatti a mano|il più bello|sciarpa,torta,album di ricordi,barattolo di bigliettini,quadro,canzone,ricettario,braccialetto,lettera lunga,video,candela,cornice con foto,buoni da riscattare
Paure da affrontare insieme|la più grande|volare,altezza,ragni,buio,mare profondo,parlare in pubblico,dentista,trasloco,film horror,spazi chiusi,temporali,serpenti,conoscere i parenti
Cose da fare a letto la domenica|la migliore|dormire,fare colazione,guardare una serie,parlare,coccolarsi,leggere,ascoltare la pioggia,fare progetti,guardare il soffitto,giocare a carte,fare il solletico,rispondere ai messaggi
Primi momenti di una storia|il più bello|primo sguardo,primo messaggio,primo appuntamento,primo bacio,prima risata,primo viaggio,prima cena a casa,prima foto insieme,prima litigata,primo ti amo,prima notte,prima volta coi genitori
Luoghi per una dichiarazione|il migliore|spiaggia di notte,terrazza,macchina sotto la pioggia,cucina di casa,treno in partenza,ristorante,stadio,panchina del parco,cima di una montagna,fila al supermercato,ascensore bloccato,ponte
Modi di fare la pace|il migliore|abbraccio senza parole,scuse vere,cena preparata,battuta al momento giusto,bigliettino,passeggiata,gelato,messaggio lungo,far finta di niente,regalo,solletico,dormirci sopra
Cose da non dire mai in coppia|la meno grave|sei come tua madre,calmati,te l'avevo detto,fai come vuoi,il mio ex invece,non è niente,sei sempre in ritardo,hai cambiato qualcosa,quanto l'hai pagato,stai esagerando,ero distratto,dopo ne parliamo
Date da festeggiare|la più importante|anniversario,compleanno,San Valentino,primo bacio,primo viaggio,capodanno,Natale,giorno del trasloco,primo stipendio,adozione del cane,mesiversario,ferragosto
Cose che fa chi vuole bene|la più bella|ascolta,aspetta,ricorda i dettagli,porta la coperta,tiene l'ultimo pezzo,accompagna in aeroporto,manda la canzone giusta,chiama per sapere come va,dice la verità,fa ridere,non giudica,prepara il caffè
Matrimoni|il più bello|sulla spiaggia,in un castello,in Comune con pochi amici,in campagna,a Las Vegas,in montagna con la neve,in un borgo,a sorpresa,in giardino da voi,in barca,a tema film,fuga in due senza dirlo
Cose da matrimonio|la più importante|cibo,musica,vestito,amici,torta,fotografo,posto,anelli,discorsi,viaggio di nozze,fiori,bomboniere
Case per voi due|la migliore|attico in centro,casa sul mare,baita in montagna,casale in campagna,barca,casa sull'albero,camper,loft,villetta con giardino,monolocale a Parigi,casa dei nonni ristrutturata,faro
Camere della casa ideale|la prima da avere|cucina enorme,cabina armadio,sala cinema,terrazza,vasca con vista,camino,biblioteca,palestra,giardino,piscina,stanza dei giochi,cantina dei vini,studio per due
Animali da prendere insieme|il migliore|cane,gatto,due gatti,coniglio,tartaruga,pesci,pappagallo,cavallo,capretta,criceto,riccio,gallina,asino
Balli da imparare in due|il migliore|tango,salsa,valzer,bachata,rock and roll,liscio,lento,swing,flamenco,samba,merengue,pizzica
Messaggi da ricevere|il più bello|sono sotto casa,ti penso,ho una sorpresa,ho comprato la pizza,mi manchi,guarda la luna,sto tornando,stasera decidi tu,ho prenotato,com'è andata,ti ho sognato,buonanotte
Piccoli dispetti|il più divertente|nascondere le chiavi,cambiare la suoneria,mangiare l'ultimo biscotto,rubare la coperta,mani fredde sulla schiena,scrivere sullo specchio,spaventare dietro la porta,cambiare lingua al telefono,mettere il sale nello zucchero,sabotare il cruciverba,scegliere il film noioso,finire l'acqua calda
# Cinema e TV
Film d'animazione|il più bello|Il re leone,Toy Story,Alla ricerca di Nemo,Ratatouille,Up,Shrek,Frozen,La sirenetta,Aladdin,Inside Out,Coco,La bella e la bestia,Monsters & Co.,La città incantata,L'era glaciale
Film famosi|il più bello|Titanic,Il gladiatore,Harry Potter,Il signore degli anelli,Jurassic Park,Forrest Gump,Matrix,Pulp Fiction,Il padrino,Avatar,Star Wars,Ritorno al futuro,La La Land,Inception,Interstellar
Film italiani|il più bello|La vita è bella,Perfetti sconosciuti,Tre uomini e una gamba,Bianco rosso e Verdone,Chiedimi se sono felice,La grande bellezza,Nuovo Cinema Paradiso,Fantozzi,C'è ancora domani,Benvenuti al Sud,Amici miei,Non ci resta che piangere,Il postino,Lo chiamavano Trinità
Serie TV|la più bella|Friends,Breaking Bad,Stranger Things,La casa di carta,Il trono di spade,Squid Game,The Office,Gomorra,Grey's Anatomy,Lost,Bridgerton,How I Met Your Mother,Peaky Blinders,Black Mirror,Dr. House
Generi di film|il migliore|commedia,horror,thriller,fantascienza,romantico,azione,animazione,fantasy,guerra,western,musical,drammatico,documentario,giallo
Supereroi|il più forte|Spider-Man,Batman,Superman,Iron Man,Thor,Hulk,Wonder Woman,Captain America,Black Panther,Wolverine,Deadpool,Flash,Doctor Strange,Aquaman
Cattivi dei film|il più cattivo|Joker,Darth Vader,Voldemort,Scar,Malefica,Hannibal Lecter,Thanos,Crudelia De Mon,Ursula,Sauron,Capitan Uncino,Gollum,Jafar,Freddy Krueger
Cartoni da bambini|il più bello|Tom e Jerry,I Simpson,Dragon Ball,Pokémon,Doraemon,Holly e Benji,Sailor Moon,SpongeBob,Winx,Scooby-Doo,Lupin,Heidi,Peppa Pig,Ladybug,Naruto
Programmi TV|il migliore|Sanremo,MasterChef,X Factor,Amici,L'eredità,Affari tuoi,Striscia la notizia,Quattro ristoranti,Pechino Express,Il grande fratello,Temptation Island,Ballando con le stelle,Bake Off,Chi l'ha visto
Personaggi Disney|il migliore|Topolino,Paperino,Pippo,Stitch,Olaf,Genio,Timon,Pumbaa,Mushu,Dory,Zio Paperone,Trilli,Bambi,Baloo
Cose al cinema|la più bella|popcorn,sedie comode,il buio,i trailer,la sala vuota,la coca grande,il 3D,mano nella mano,l'intervallo,commentare all'uscita,i posti in fondo,le caramelle,arrivare in anticipo
Saghe|la più bella|Harry Potter,Star Wars,Il signore degli anelli,Fast and Furious,Pirati dei Caraibi,Marvel,Hunger Games,Twilight,James Bond,Indiana Jones,Rocky,Jurassic Park,Mission Impossible,Shrek
Horror|il più spaventoso|L'esorcista,Shining,It,Scream,The Ring,Saw,Annabelle,Venerdì 13,Nightmare,Halloween,The Conjuring,Paranormal Activity,Suspiria,Psyco
Commedie|la più divertente|Una notte da leoni,Mamma ho perso l'aereo,Mrs. Doubtfire,Scemo e più scemo,Frankenstein Junior,Il diavolo veste Prada,Ti presento i miei,Johnny Stecchino,Quo vado,L'aereo più pazzo del mondo,The Mask,Ghostbusters,Una poltrona per due,Zoolander
Film d'azione|il più bello|Die Hard,Mission Impossible,Mad Max,John Wick,Terminator,Kill Bill,Rambo,300,Fast and Furious,Point Break,Speed,Top Gun,Taken,Il corvo
Risate all'italiana|il più bello|Tre uomini e una gamba,Così è la vita,Chiedimi se sono felice,La banda dei Babbi Natale,Sole a catinelle,Che bella giornata,Benvenuti al Nord,Ricomincio da tre,Scusate il ritardo,Il ciclone,Fantozzi,Febbre da cavallo,Il secondo tragico Fantozzi
Film di Natale|il più bello|Mamma ho perso l'aereo,Il Grinch,Una poltrona per due,Love Actually,Nightmare Before Christmas,Polar Express,Elf,A Christmas Carol,Vacanze di Natale,La vita è meravigliosa,Klaus,Gremlins,Miracolo nella 34ª strada
Serie comiche|la più divertente|Friends,The Big Bang Theory,Scrubs,Modern Family,La tata,Boris,Willy il principe di Bel-Air,Brooklyn Nine-Nine,How I Met Your Mother,Camera Café,The Office,Due uomini e mezzo,Tutto in famiglia,I Cesaroni
Serie da brividi|la più bella|Stranger Things,The Walking Dead,Dexter,Mindhunter,Dark,Sherlock,Mercoledì,Black Mirror,The Last of Us,Hannibal,Twin Peaks,You,American Horror Story,X-Files
Serie italiane|la più bella|Gomorra,Montalbano,Un medico in famiglia,I Cesaroni,Don Matteo,Boris,Romanzo criminale,Mare fuori,Doc,Suburra,Skam Italia,Distretto di polizia,L'amica geniale,Elisa di Rivombrosa
Cartoni anni ottanta e novanta|il più bello|Lady Oscar,Lupin,I Cavalieri dello zodiaco,Holly e Benji,Occhi di gatto,L'Uomo Tigre,Mila e Shiro,I Puffi,Dragon Ball,Sailor Moon,È quasi magia Johnny,Tartarughe Ninja,Ken il guerriero,Heidi
Personaggi dei Simpson e simili|il più simpatico|Homer,Bart,Lisa,Marge,Ned Flanders,Boe,Krusty,Peter Griffin,Stewie,Brian,Cartman,Kenny,Patrick Stella,Squiddi
Personaggi di Harry Potter|il migliore|Harry,Hermione,Ron,Silente,Hagrid,Piton,Sirius Black,Luna Lovegood,Dobby,Draco Malfoy,Neville,Fred e George,Bellatrix,McGranitt
Attori e attrici|il più bravo|Leonardo DiCaprio,Tom Hanks,Meryl Streep,Brad Pitt,Johnny Depp,Julia Roberts,Robert De Niro,Al Pacino,Scarlett Johansson,Jim Carrey,Denzel Washington,Emma Stone,Will Smith,Morgan Freeman
Comici e attori italiani|il più bravo|Totò,Massimo Troisi,Roberto Benigni,Carlo Verdone,Alberto Sordi,Paolo Villaggio,Checco Zalone,Paola Cortellesi,Antonio Albanese,Marcello Mastroianni,Anna Magnani,Christian De Sica,Bud Spencer,Pierfrancesco Favino
Cani, gatti e animali famosi|il più simpatico|Rex,Lassie,Hachiko,Beethoven,Garfield,Gatto Silvestro,Pluto,Scooby-Doo,Snoopy,Babe,Willy il coyote,Bugs Bunny,Free Willy,King Kong
Coppie famose dei film|la più bella|Jack e Rose,Rhett e Rossella,Edward e Bella,Shrek e Fiona,Sandy e Danny,Romeo e Giulietta,Lilli e il vagabondo,Wall-E ed Eva,Belle e la Bestia,Carl ed Ellie,Topolino e Minnie,Mia e Sebastian,Sam e Molly
Film di animazione classici|il più bello|Il re leone,La sirenetta,Aladdin,La bella e la bestia,Biancaneve,Cenerentola,Pinocchio,Bambi,Dumbo,Peter Pan,Il libro della giungla,La carica dei 101,Gli Aristogatti
Film Pixar|il più bello|Toy Story,Alla ricerca di Nemo,Up,Inside Out,Coco,Ratatouille,Wall-E,Monsters & Co.,Gli Incredibili,Cars,Luca,Soul,Ribelle
Film da piangere|il più commovente|Titanic,Il miglio verde,La vita è bella,Ghost,Le pagine della nostra vita,Hachiko,Up,Il re leone,Forrest Gump,Schindler's List,A Star Is Born,Colpa delle stelle,Io prima di te
Film romantici|il migliore|Notting Hill,Pretty Woman,Titanic,Dirty Dancing,La La Land,Harry ti presento Sally,Colazione da Tiffany,Ghost,Love Actually,Orgoglio e pregiudizio,Il favoloso mondo di Amélie,50 volte il primo bacio,Ti va di ballare?
Film di fantascienza|il migliore|Interstellar,Matrix,Blade Runner,E.T.,Ritorno al futuro,Alien,Avatar,Guerre stellari,Inception,Terminator,Jurassic Park,Dune,2001: Odissea nello spazio
Film di avventura|il migliore|Indiana Jones,I pirati dei Caraibi,Jumanji,La mummia,Il gladiatore,Il Signore degli Anelli,Jurassic Park,I Goonies,Zorro,La storia infinita,Hook,Cast Away
Film gialli e misteri|il migliore|Seven,Shutter Island,Assassinio sull'Orient Express,Il silenzio degli innocenti,Psycho,La finestra sul cortile,Il sesto senso,Knives Out,Gone Girl,I soliti sospetti,Prisoners,Memento
Film italiani famosi|il più bello|La vita è bella,Nuovo Cinema Paradiso,La grande bellezza,Il postino,Perfetti sconosciuti,Mediterraneo,Ladri di biciclette,La dolce vita,C'è ancora domani,Tre uomini e una gamba,Amici miei,I soliti ignoti
Posti dei film dove vivere|il migliore|Hogwarts,la Contea,Narnia,Pandora,la casa di Up,Agrabah,Jurassic Park,la fabbrica di cioccolato,Gotham City,l'isola che non c'è,la casa di Mamma ho perso l'aereo,Arendelle,Wakanda
Poteri dei maghi|il migliore|volare su una scopa,diventare invisibile,trasformare le persone,far lievitare le cose,parlare coi serpenti,smaterializzarsi,preparare pozioni,vedere il futuro,cancellare i ricordi,aprire ogni porta,evocare un animale,fermare il tempo
Quiz e giochi in TV|il più bello|Chi vuol essere milionario?,L'eredità,Affari tuoi,La ruota della fortuna,Avanti un altro!,Passaparola,Sarabanda,I soliti ignoti,Reazione a catena,Ciao Darwin,Caduta libera,Ok il prezzo è giusto
Talent e reality|il più divertente|Amici,X Factor,MasterChef,Grande Fratello,L'isola dei famosi,Ballando con le stelle,Temptation Island,Pechino Express,Bake Off,Italia's Got Talent,4 ristoranti,The Voice
Momenti di un film|il più bello|inizio,primo bacio,colpo di scena,inseguimento,discorso finale,scontro finale,lieto fine,titoli di coda,scena in cui tutti cantano,addio,ritorno del protagonista,scena dopo i titoli
Generi di serie|il migliore|commedia,gialla,fantasy,storica,medica,sugli avvocati,adolescenti,zombie,documentario,spaziale,di spie,romantica
Serie sul posto di lavoro|la migliore|Grey's Anatomy,The Office,Scrubs,Dr. House,E.R.,Brooklyn Nine-Nine,Elite,Glee,Suits,The Resident,Skam Italia,I liceali
# Musica
Cantanti italiani|il migliore dal vivo|Vasco Rossi,Tiziano Ferro,Ligabue,Laura Pausini,Jovanotti,Elisa,Cesare Cremonini,Mengoni,Ultimo,Zucchero,Giorgia,Annalisa,Emma,Eros Ramazzotti,Gianna Nannini
Artisti internazionali|il migliore|Beyoncé,Ed Sheeran,Taylor Swift,Bruno Mars,Adele,Eminem,Rihanna,Coldplay,Lady Gaga,The Weeknd,Shakira,Drake,Billie Eilish,Dua Lipa,Harry Styles
Leggende della musica|la più grande|Queen,Beatles,Michael Jackson,Pink Floyd,Elvis Presley,Bob Marley,Rolling Stones,Whitney Houston,Abba,Nirvana,David Bowie,Madonna,Led Zeppelin,U2
Cantautori|il più grande|Fabrizio De André,Lucio Dalla,Lucio Battisti,Francesco De Gregori,Franco Battiato,Rino Gaetano,Pino Daniele,Paolo Conte,Francesco Guccini,Ivano Fossati,Antonello Venditti,Edoardo Bennato,Luigi Tenco
Generi musicali|il migliore|pop,rock,rap,jazz,classica,reggaeton,indie,metal,techno,blues,trap,country,latino,anni ottanta,cantautori
Strumenti|il più bello|pianoforte,chitarra,violino,batteria,sax,flauto,arpa,tromba,fisarmonica,basso,ukulele,violoncello,armonica,tamburello
Canzoni da karaoke|la più bella da urlare|Azzurro,50 special,Bohemian Rhapsody,Nel blu dipinto di blu,Certe notti,Sarà perché ti amo,Gloria,Wonderwall,Vita spericolata,Dancing Queen,La solitudine,Mamma Maria,Zitti e buoni,Felicità
Canzoni di Sanremo|la più bella|Volare,Zitti e buoni,Brividi,Soldi,Due vite,Perdere l'amore,Vacanze romane,Non amarmi,Fai rumore,Luce,La terra dei cachi,Musica leggerissima,Vita spericolata,Come saprei
Quando ascoltare musica|il momento migliore|in macchina,sotto la doccia,cucinando,correndo,prima di dormire,in treno,facendo le pulizie,studiando,al mare,appena svegli,a una festa,quando piove,lavorando
Gruppi italiani|il migliore|Måneskin,Pooh,Negramaro,Modà,Litfiba,Subsonica,883,Pinguini Tattici Nucleari,Nomadi,PFM,Elio e le Storie Tese,Lunapop,Stadio,Thegiornalisti
Rap e trap italiani|il migliore|Fabri Fibra,Marracash,Salmo,Caparezza,Guè,Lazza,Sfera Ebbasta,Tedua,Geolier,J-Ax,Emis Killa,Clementino,Nitro,Fedez
Canzoni di cantautori|la più bella|La canzone del sole,Il mio canto libero,Caruso,Com'è profondo il mare,Piccolo grande amore,Mille giorni di te e di me,Con il nastro rosa,L'anno che verrà,Emozioni,Attenti al lupo,Strada facendo,Una donna per amico,4 marzo 1943
Canzoni di Vasco e Ligabue|la più bella|Albachiara,Vita spericolata,Sally,Certe notti,Urlando contro il cielo,Una canzone per te,Un senso,Siamo solo noi,Piccola stella senza cielo,Balliamo sul mondo,Il giorno di dolore che uno ha,Rewind,Come nelle favole
Tormentoni estivi|il più bello|Vamos a la playa,Macarena,Despacito,Waka Waka,Asereje,Roma-Bangkok,Tropicana,Un'estate al mare,L'estate sta finendo,Danza kuduro,Mambo n. 5,La isla bonita,Bomba,Amore e capoeira
Canzoni internazionali|la più bella|Imagine,Hey Jude,Billie Jean,Hotel California,Smells Like Teen Spirit,Shape of You,Rolling in the Deep,Yesterday,Wonderwall,Viva la vida,Don't Stop Me Now,Sweet Child O' Mine,With or Without You,Knockin' on Heaven's Door
Canzoni dei cartoni|la più bella da cantare|Il cerchio della vita,Hakuna Matata,Let It Go,In fondo al mar,Un amico in me,Il mondo è mio,Occhi di gatto,Holly e Benji,Pokémon,Dragon Ball,Lo stretto indispensabile,Supercalifragilistichespiralidoso,Pollon
Balli|il più bello da saper fare|tango,salsa,bachata,valzer,liscio,hip hop,tip tap,rock and roll,danza classica,flamenco,pizzica,twist,ballo di gruppo,moonwalk
Feste con musica|la migliore|festival in spiaggia,concerto allo stadio,discoteca,sagra col liscio,jazz in un locale piccolo,opera all'Arena,karaoke tra amici,concerto in piazza,festa in casa,silent disco,falò con la chitarra,rave nel bosco,musica dal vivo al pub
Canzoni di Battisti|la più bella|Il mio canto libero,Emozioni,La canzone del sole,Acqua azzurra acqua chiara,Una donna per amico,E penso a te,I giardini di marzo,Mi ritorni in mente,Ancora tu,Con il nastro rosa,Non è Francesca,Sì viaggiare
Canzoni dei Queen|la più bella|Bohemian Rhapsody,We Will Rock You,We Are the Champions,Don't Stop Me Now,Somebody to Love,I Want to Break Free,Radio Ga Ga,Another One Bites the Dust,Under Pressure,Love of My Life,Crazy Little Thing Called Love,The Show Must Go On
Canzoni dei Beatles|la più bella|Hey Jude,Let It Be,Yesterday,Here Comes the Sun,Come Together,Help!,Twist and Shout,Yellow Submarine,Something,Penny Lane,Eleanor Rigby,Blackbird,All You Need Is Love
Canzoni di Lucio Dalla e De Gregori|la più bella|Caruso,L'anno che verrà,Attenti al lupo,Com'è profondo il mare,Piazza Grande,4/3/1943,Rimmel,La donna cannone,Generale,Buonanotte fiorellino,Futura,La leva calcistica del '68,Titanic
Canzoni degli 883|la più bella|Gli anni,Hanno ucciso l'Uomo Ragno,Sei un mito,Come mai,Nord sud ovest est,La regina del Celebrità,Nessun rimpianto,Una canzone d'amore,Tieni il tempo,Rotta per casa di Dio,La dura legge del gol,Grazie mille
Canzoni da macchina|la migliore|Azzurro,Sì viaggiare,Certe notti,Nel blu dipinto di blu,Don't Stop Believin',Highway to Hell,Gli anni,L'isola che non c'è,Bohemian Rhapsody,La notte vola,Felicità,Maracaibo
Canzoni da matrimonio|la migliore|A te,Perfect,Il mio canto libero,All of Me,Can't Help Falling in Love,La cura,At Last,Thinking Out Loud,Meraviglioso,What a Wonderful World,Sei nell'anima,L'essenziale
Artisti da vedere dal vivo|il migliore|Queen,Michael Jackson,Vasco Rossi,Beyoncé,Coldplay,U2,Taylor Swift,Bruce Springsteen,Madonna,Jovanotti,Cesare Cremonini,Ligabue,Elton John
Dove sentire un concerto|il posto migliore|stadio in prima fila,stadio in tribuna,teatro,spiaggia,piccolo locale,arena antica,piazza del paese,montagna,salotto di casa,palazzetto,parco,dietro le quinte
Decenni della musica|il migliore|anni Cinquanta,anni Sessanta,anni Settanta,anni Ottanta,anni Novanta,anni Duemila,anni Dieci,anni Venti,Ottocento,Settecento,quello della tua adolescenza,quello dei tuoi genitori
Opere e musica classica|la più bella|Nessun dorma,La primavera di Vivaldi,Per Elisa,Inno alla gioia,Il lago dei cigni,La cavalcata delle valchirie,Va' pensiero,La donna è mobile,Bolero di Ravel,Lo schiaccianoci,Eine kleine Nachtmusik,Chiaro di luna
# Sport
Calciatori di sempre|il più forte|Maradona,Pelé,Messi,Cristiano Ronaldo,Ronaldo il Fenomeno,Zidane,Ronaldinho,Roberto Baggio,Del Piero,Totti,Maldini,Cruijff,Van Basten,Platini,Buffon
Attaccanti|il più forte|Messi,Cristiano Ronaldo,Mbappé,Haaland,Lewandowski,Ibrahimović,Suárez,Benzema,Salah,Neymar,Eto'o,Shevchenko,Batistuta,Inzaghi,Henry
Numeri dieci|il più grande|Maradona,Roberto Baggio,Totti,Del Piero,Zidane,Ronaldinho,Messi,Platini,Pelé,Rui Costa,Modrić,Riquelme,Neymar,Rivaldo
Difensori|il più forte|Maldini,Cannavaro,Nesta,Sergio Ramos,Baresi,Chiellini,Bonucci,Roberto Carlos,Cafu,Van Dijk,Thiago Silva,Beckenbauer,Zanetti,Scirea
Portieri|il più forte|Buffon,Casillas,Neuer,Yashin,Zoff,Donnarumma,Oblak,Courtois,Dida,Julio Cesar,Van der Sar,Alisson,Ederson,Peruzzi
Squadre italiane|la più simpatica|Juventus,Milan,Inter,Napoli,Roma,Lazio,Fiorentina,Torino,Bologna,Genoa,Atalanta,Pescara,Palermo,Cagliari
Squadre europee|la più forte di sempre|Real Madrid,Barcellona,Manchester United,Liverpool,Bayern Monaco,Milan,Manchester City,Ajax,Chelsea,Juventus,Inter,Paris Saint-Germain,Arsenal,Borussia Dortmund
Sport da guardare|il più bello|calcio,tennis,basket,Formula 1,MotoGP,pallavolo,nuoto,sci,atletica,rugby,ciclismo,pugilato,ginnastica artistica,pattinaggio
Sport da fare|il più bello|calcetto,padel,nuoto,corsa,palestra,yoga,bicicletta,tennis,sci,arrampicata,ballo,camminata,pallavolo,surf
Sportivi|il più grande|Michael Jordan,Usain Bolt,Roger Federer,Valentino Rossi,Michael Schumacher,Federica Pellegrini,Muhammad Ali,LeBron James,Jannik Sinner,Alberto Tomba,Serena Williams,Fausto Coppi,Rafa Nadal,Lewis Hamilton
Esultanze|la più bella|scivolata sulle ginocchia,togliersi la maglia,dito alla bocca,capriola,cuore con le mani,correre dai tifosi,ballo di gruppo,braccia aperte,l'aeroplanino,ciuccio in bocca,restare fermi,salto col giro,abbraccio alla panchina
Momenti della partita|il più bello|gol al novantesimo,rigore parato,rovesciata,gol da centrocampo,dribbling a tre,fischio finale,punizione all'incrocio,rimonta,parata sulla linea,tunnel,gol di tacco,calci di rigore,contropiede
Calciatori italiani|il più forte|Roberto Baggio,Totti,Del Piero,Pirlo,Paolo Rossi,Maldini,Gianni Rivera,Gigi Riva,Buffon,Cannavaro,Vieri,Inzaghi,Barella,Cassano
Calciatori di oggi|il più forte|Mbappé,Haaland,Vinicius,Yamal,Bellingham,Lautaro Martinez,Osimhen,Leao,Salah,Kane,Pedri,Dybala,Donnarumma,Musiala
Centrocampisti|il più forte|Pirlo,Iniesta,Xavi,Modrić,Zidane,Gerrard,Lampard,Kroos,Gattuso,Vidal,De Bruyne,Seedorf,Nedved,Kanté
Allenatori|il migliore|Carlo Ancelotti,José Mourinho,Pep Guardiola,Jürgen Klopp,Antonio Conte,Marcello Lippi,Arrigo Sacchi,Alex Ferguson,Massimiliano Allegri,Giovanni Trapattoni,Fabio Capello,Zdenek Zeman,Luciano Spalletti,Claudio Ranieri
Mondiali ed Europei|il più bello|Italia 2006,Spagna 1982,Euro 2020,Italia 1990,Brasile 2014,Francia 1998,Usa 1994,Qatar 2022,Messico 1986,Russia 2018,Giappone e Corea 2002,Euro 2000,Messico 1970
Stadi|il più bello|San Siro,Maracanã,Camp Nou,Olimpico,Bernabéu,Anfield,Wembley,Old Trafford,Allianz di Torino,La Bombonera,Signal Iduna Park,Diego Armando Maradona,Adriatico,Allianz di Monaco
Coppe|quella da vincere|Champions League,Coppa del Mondo,scudetto,Europeo,Coppa Italia,Europa League,Pallone d'oro,Supercoppa,Coppa America,Copa Libertadores,Conference League,torneo del bar,promozione in Serie A
Ruoli nel calcio|il più bello|portiere,centravanti,trequartista,terzino,regista,stopper,ala,mediano,allenatore,seconda punta,capitano,dodicesimo uomo in tribuna,arbitro
Cose da stadio|la più bella|coreografia,coro della curva,panino con la salsiccia,ingresso delle squadre,sciarpa al collo,birra all'intervallo,gol sotto la curva,trasferta in pullman,striscioni ironici,fischio d'inizio,tamburi,giro di campo finale,discussioni all'uscita
Sport olimpici|il più bello da guardare|cento metri,ginnastica,nuoto,scherma,tuffi,salto in alto,pallavolo,judo,canottaggio,staffetta,nuoto artistico,arrampicata,marcia,tiro con l'arco
Sport strani|il più divertente|curling,lancio del telefonino,hockey sott'acqua,corsa nei sacchi,braccio di ferro,scacchi e boxe,quidditch,corsa col formaggio,tiro alla fune,bob,badminton,orienteering,ruzzola
Sport invernali|il più bello|sci,snowboard,pattinaggio artistico,hockey,slittino,salto dal trampolino,biathlon,curling,fondo,bob,sci alpinismo,ciaspole,palla di neve
Piloti e motori|il più grande|Ayrton Senna,Michael Schumacher,Valentino Rossi,Lewis Hamilton,Niki Lauda,Giacomo Agostini,Marc Marquez,Max Verstappen,Gilles Villeneuve,Charles Leclerc,Alain Prost,Casey Stoner,Max Biaggi
Esercizi in palestra|il meno odioso|squat,plank,tapis roulant,panca,addominali,burpees,trazioni,cyclette,affondi,curl per i bicipiti,vogatore,stretching,flessioni,step
Allenamenti|il meno faticoso|corsa,nuoto,pilates,yoga,pesi,spinning,crossfit,camminata,boxe,ballo,stretching,padel
Tennisti|il più forte|Federer,Nadal,Djokovic,Sinner,Alcaraz,Sampras,Agassi,McEnroe,Borg,Panatta,Murray,Serena Williams
Campioni di basket|il più forte|Michael Jordan,LeBron James,Kobe Bryant,Magic Johnson,Larry Bird,Shaquille O'Neal,Stephen Curry,Tim Duncan,Kareem Abdul-Jabbar,Kevin Durant,Dino Meneghin,Danilo Gallinari
Gesti tecnici del calcio|il più bello|rovesciata,punizione all'incrocio,tunnel,colpo di tacco,cucchiaio,dribbling,tiro al volo,parata in tuffo,assist di esterno,colpo di testa,sombrero,tackle pulito
Maglie da calcio|la più bella|Italia azzurra,Brasile gialla,Argentina a strisce,Juventus bianconera,Inter nerazzurra,Milan rossonera,Napoli azzurra,Roma giallorossa,Barcellona blaugrana,Real Madrid bianca,Boca Juniors,Olanda arancione,Pescara biancazzurra
Partite da vedere dal vivo|la migliore|finale dei Mondiali,finale di Champions,derby di Milano,derby di Roma,Superclásico argentino,Barcellona Real Madrid,partita del Pescara,finale di Wimbledon,Gran Premio di Monza,finale NBA,Olimpiadi,palio di Siena
Sport da fare in due|il migliore|padel,tennis,ballo,bici,ping pong,bowling,nuoto,trekking,pattinaggio,racchettoni,arrampicata,kayak
Scuse per non allenarsi|la più credibile|piove,ho mangiato troppo,mi fa male il ginocchio,ho dimenticato le scarpe,comincio lunedì,fa troppo caldo,c'è la partita,ho dormito male,la palestra è chiusa,devo lavorare,non trovo i calzini,mi sono già allenato ieri
Sport sulla neve e sull'acqua|il più divertente|surf,sci,snowboard,vela,kitesurf,sub,rafting,sci nautico,slittino,canoa,pattinaggio,tuffi
Circuiti e corse|la più bella|Monza,Mugello,Monte Carlo,Silverstone,Spa,Imola,Suzuka,Giro d'Italia,Tour de France,maratona di New York,Milano Sanremo,24 Ore di Le Mans
# Animali e natura
Animali|il più bello|cane,gatto,delfino,leone,panda,koala,cavallo,pinguino,volpe,elefante,lontra,tigre,coniglio,bradipo,capibara
Razze di cani|la più bella|golden retriever,labrador,bassotto,husky,carlino,barboncino,pastore tedesco,beagle,chihuahua,corgi,dalmata,bulldog francese,border collie,maremmano
Animali che fanno paura|il più spaventoso|squalo,ragno,serpente,coccodrillo,scorpione,orso,medusa,vespa,topo,pipistrello,scarafaggio,lupo,ippopotamo,murena
Animali da avere in casa|il migliore|gatto,cane,coniglio,pesce rosso,criceto,pappagallo,tartaruga,canarino,furetto,porcellino d'India,iguana,riccio,gallina,maialino
Cuccioli|il più tenero|gattino,cagnolino,pulcino,panda,agnellino,foca,riccio,coniglietto,elefantino,pinguino,volpe,cerbiatto,anatroccolo,koala
Animali per un giorno|quale essere|aquila,gatto di casa,delfino,leone,bradipo,farfalla,balena,scimmia,cavallo,lupo,gabbiano,tartaruga marina,panda,camaleonte
Stagioni e momenti|il più bello|alba d'estate,tramonto al mare,prima neve,pioggia alla finestra,foglie d'autunno,primo giorno di primavera,temporale di notte,nebbia al mattino,notte di San Lorenzo,arcobaleno,brina sui campi,vento caldo,cielo dopo la pioggia
Fiori|il più bello|rosa,girasole,tulipano,orchidea,margherita,peonia,lavanda,papavero,giglio,ortensia,mimosa,ciclamino,gelsomino,ninfea
Posti nella natura|il più bello|bosco,spiaggia deserta,lago di montagna,cascata,vetta,deserto,campo di girasoli,grotta,isola,vulcano,ghiacciaio,laguna,uliveto,scogliera
Profumi|il più buono|pane appena sfornato,caffè al mattino,pioggia sull'asfalto,mare,erba tagliata,libro nuovo,bucato pulito,basilico,vaniglia,legno bruciato,benzina,cocco,arancia sbucciata,pelle di neonato
Gatti|il più bello|siamese,persiano,certosino,maine coon,europeo tigrato,nero,rosso,sphynx,calico,bengala,norvegese,scottish fold,bianco con gli occhi blu
Uccelli|il più bello|aquila,gufo,pappagallo,fenicottero,pettirosso,pavone,colibrì,cigno,gabbiano,picchio,tucano,civetta,cicogna,struzzo
Animali del mare|il più bello|delfino,tartaruga,balena,cavalluccio marino,polpo,foca,manta,pesce pagliaccio,orca,stella marina,squalo,granchio,medusa,razza
Animali della fattoria|il più simpatico|mucca,maiale,gallina,capra,pecora,asino,cavallo,coniglio,papera,oca,tacchino,cane da pastore,gatto di campagna,pulcino
Animali della savana|il più bello|leone,giraffa,elefante,zebra,rinoceronte,ghepardo,ippopotamo,suricato,struzzo,gazzella,iena,facocero,leopardo
Insetti|il meno brutto|farfalla,coccinella,ape,libellula,formica,grillo,lucciola,mantide,scarabeo,cavalletta,cicala,bombo,falena
Versi degli animali|il più divertente da imitare|gallina,asino,mucca,scimmia,gatto in amore,lupo,papera,maiale,gallo,foca,elefante,pecora,leone
Alberi|il più bello|ulivo,quercia,ciliegio in fiore,pino,salice piangente,palma,betulla,cipresso,abete,castagno,magnolia,acero,baobab
Fenomeni della natura|il più spettacolare|aurora boreale,eruzione,fulmine,eclissi,arcobaleno doppio,stelle cadenti,tromba marina,nevicata,marea,geyser,grandine,mare fosforescente,superluna
Meteo|il giorno migliore|sole a venticinque gradi,pioggia leggera,neve fitta,vento forte,nebbia,temporale estivo,cielo velato,sole d'inverno,caldo torrido,brezza di mare,cielo terso,pioggia col sole,grigio e fresco
Mesi|il migliore|gennaio,febbraio,marzo,aprile,maggio,giugno,luglio,agosto,settembre,ottobre,novembre,dicembre
Cose da raccogliere|la più bella|funghi,castagne,conchiglie,more,fiori di campo,olive,uva,sassi strani,ciliegie,stelle alpine,noci,fragoline di bosco,pigne
Pianeti e cose del cielo|la più affascinante|Saturno,Giove,Marte,Luna,Sole,Venere,Via Lattea,buco nero,cometa,Nettuno,Plutone,stella polare,Terra
Razze di gatti|la più bella|persiano,siamese,maine coon,certosino,sphynx,bengala,ragdoll,soriano,norvegese,siberiano,british shorthair,abissino
Animali del bosco|il più bello|volpe,lupo,cervo,scoiattolo,riccio,gufo,cinghiale,orso,tasso,lepre,picchio,capriolo
Animali buffi|il più simpatico|ornitorinco,capibara,bradipo,lama,pinguino,fenicottero,suricato,axolotl,panda rosso,lontra,struzzo,tapiro,foca
Dinosauri|il più bello|tirannosauro,triceratopo,brachiosauro,velociraptor,stegosauro,pterodattilo,anchilosauro,spinosauro,diplodoco,allosauro,parasaurolofo,iguanodonte
Animali in cui rinascere|il migliore|gatto di casa,aquila,delfino,leone,bradipo,cane viziato,tartaruga,cavallo selvaggio,panda,farfalla,lupo,balena,pinguino
Suoni della natura|il più rilassante|pioggia,onde,ruscello,vento tra le foglie,grilli,uccellini,temporale lontano,fuoco,neve che scricchiola,rane,cicale,cascata
Tramonti e albe|il più bello|sul mare,in montagna,nel deserto,sulla città,dall'aereo,in campagna,sul lago,sulla neve,dalla terrazza di casa,in macchina,su un'isola,dietro un castello
Frutti da raccogliere dall'albero|il più buono|ciliegie,fichi,arance,albicocche,mele,pere,pesche,limoni,melograni,noci,prugne,cachi,nespole
Piante da balcone|la più bella|geranio,basilico,rosmarino,lavanda,gelsomino,petunia,ciclamino,cactus,bouganville,peperoncino,limone in vaso,edera,menta
# Vita di tutti i giorni
Cose fastidiose|la più fastidiosa|zanzara di notte,gente che mastica forte,connessione lenta,sveglia alle sei,coda alla posta,calzino bagnato,mignolo contro lo spigolo,vicino col trapano,telefonate dei call center,batteria al due per cento,chi non mette la freccia,pubblicità prima del video,etichetta che gratta,carrello con la ruota storta
Piccole gioie|la più bella|lenzuola pulite,trovare soldi in tasca,doccia calda,parcheggio sotto casa,togliersi le scarpe,primo sorso di caffè,sedia libera al bar,pacco che arriva,messaggio che aspettavi,sconto alla cassa,semaforo verde,cuscino fresco,finire il lavoro prima
Momenti della giornata|il migliore|appena svegli,colazione,metà mattina,pausa pranzo,primo pomeriggio,aperitivo,cena,dopo cena sul divano,a letto prima di dormire,notte fonda,tramonto,doccia serale,ritorno a casa
Giorni speciali|il più bello|compleanno,Natale,Capodanno,Ferragosto,Pasqua,San Valentino,primo giorno di ferie,Carnevale,Halloween,anniversario,ultimo giorno di scuola,vigilia di Natale,Pasquetta
Stanze di casa|la preferita|cucina,camera da letto,salotto,bagno,balcone,giardino,studio,terrazza,cantina,soffitta,cabina armadio,garage,ingresso
Lavori|il più bello|astronauta,cuoco,insegnante,medico,attore,calciatore,veterinario,scrittore,pilota,giardiniere,pompiere,architetto,pasticcere,musicista,fotografo
Lavori che non farei|il peggiore|call center,camionista,chirurgo,politico,arbitro,guardiano di notte,dentista,becchino,parcheggiatore,ragioniere,pescatore d'inverno,controllore,palombaro
Materie di scuola|la migliore|italiano,matematica,storia,geografia,scienze,inglese,educazione fisica,arte,musica,filosofia,latino,chimica,fisica,tecnologia
Scuse per non uscire|la migliore|ho mal di testa,domani mi alzo presto,non ho niente da mettere,piove,sto aspettando un pacco,il gatto sta male,ho già mangiato,non trovo parcheggio,sono al verde,la macchina non parte,devo lavare i capelli,ho ospiti,mi sono addormentato
Cose da avere sempre in borsa|la più utile|fazzoletti,caricabatterie,acqua,gomme da masticare,burro di cacao,cuffie,ombrello,cerotti,penna,caramelle,crema mani,contanti,snack,salviettine
App del telefono|quella da non togliere mai|WhatsApp,Instagram,TikTok,YouTube,mappe,fotocamera,Spotify,meteo,banca,Netflix,note,calcolatrice,Facebook,sveglia
Invenzioni|la più importante|ruota,internet,elettricità,lavatrice,telefono,aereo,frigorifero,stampa,penicillina,automobile,aria condizionata,moka,carta igienica,televisione
Vestiti comodi|il più comodo|tuta,pigiama,felpa col cappuccio,ciabatte,calzettoni,maglietta vecchia,jeans larghi,accappatoio,leggings,scarpe da ginnastica,maglione grande,costume,camicia di lino
Colori|il più bello|blu,rosso,verde,giallo,nero,bianco,viola,arancione,rosa,azzurro,grigio,oro,bordeaux,turchese
Superstizioni|quella a cui credi di più|gatto nero,passare sotto una scala,sale rovesciato,specchio rotto,venerdì diciassette,toccare ferro,quadrifoglio,brindare con l'acqua,cappello sul letto,ombrello aperto in casa,cornetto rosso,incrociare le dita,letto coi piedi alla porta
Posti dove fare la fila|il peggiore|posta,medico,supermercato,luna park,aeroporto,bagno dell'autogrill,museo,banca,casello,gelateria,discoteca,ufficio pubblico,buffet
Auto da sogno|la più bella|Ferrari,Lamborghini,Porsche,Fiat 500 d'epoca,Maserati,Tesla,Mini,Mustang,Range Rover,Aston Martin,Alfa Romeo Duetto,Maggiolino,Jeep,Rolls-Royce
Cose da comprare senza pensarci|la più bella|libri,scarpe,cose per la casa,trucchi,gadget,piante,vestiti,cibo buono,candele,biglietti per concerti,quaderni,attrezzi da cucina,giochi
Elettrodomestici|il più utile|lavatrice,frigorifero,lavastoviglie,microonde,friggitrice ad aria,aspirapolvere,forno,asciugatrice,ferro da stiro,frullatore,condizionatore,robot da cucina,asciugacapelli
Oggetti da scrivania|il più bello da avere|penna buona,quaderno nuovo,evidenziatori,lampada,spillatrice,tazza di matite,foglietti adesivi,calendario,calcolatrice,puntine,forbici,righello,pianta piccola
Modi di svegliarsi|il migliore|luce del sole,odore di caffè,sveglia del telefono,bacio,gatto in faccia,musica dolce,silenzio,pioggia,bambini urlanti,campane,cane che lecca,colazione a letto,da soli a mezzogiorno
Modi di addormentarsi|il migliore|leggendo,con una serie,abbracciati,con la pioggia,contando le pecore,con la musica,sul divano,ripensando alla giornata,con un podcast,dopo la doccia,al buio totale,col ventilatore,in macchina da passeggeri
Posti dove dormire bene|il migliore|il tuo letto,amaca,divano,spiaggia,treno,prato,letto d'hotel,tenda,macchina,letto dei nonni,sdraio,aereo,barca
Cose che si perdono sempre|la più grave|chiavi,telefono,portafoglio,calzini,elastici,penne,occhiali,ombrello,telecomando,cuffie,scontrini,accendini,tappi
Cose da fare quando piove|la migliore|dormire,film,cucinare un dolce,leggere,mettere in ordine,giochi da tavolo,guardare fuori,bagno caldo,cinema,museo,telefonare agli amici,passeggiare lo stesso,videogiochi
Cose da fare senza telefono|la migliore|leggere,camminare,cucinare,parlare,disegnare,dormire,fare sport,scrivere,giocare a carte,suonare,giardinaggio,guardare le stelle,sistemare l'armadio
Negozi|quello dove passare un'ora|libreria,ferramenta,negozio di scarpe,supermercato,profumeria,negozio di elettronica,mercatino dell'usato,pasticceria,negozio di piante,negozio di giochi,Ikea,cartoleria,negozio di animali
Cose del supermercato|la più bella|assaggi gratis,reparto dolci,offerte,cassa veloce,pane caldo,carrello che scorre,banco dei formaggi,surgelati d'estate,scaffale delle novità,bollini,reparto casa,banco del pesce,patatine
Difetti dei telefoni|il più fastidioso|batteria che finisce,schermo rotto,memoria piena,aggiornamenti,lentezza,correttore automatico,notifiche,cavo che non carica,surriscaldamento,suoneria nel momento sbagliato,autoparlante gracchiante,foto mosse,tasto che non va
Rumori|il più fastidioso|trapano,gesso sulla lavagna,forchetta sul piatto,zanzara,allarme dell'auto,russare,martello pneumatico,masticazione,rubinetto che gocciola,sveglia,cane che abbaia,polistirolo,sedia trascinata
Cose da dire in ascensore|la meno imbarazzante|fa caldo oggi,a che piano va,buongiorno,che tempo,niente,è lento eh,abita qui da molto,che buon profumo,ha visto la partita,scusi,sale o scende,lunedì eh,bello lo specchio
Cose del lavoro|la migliore|pausa caffè,stipendio,colleghi simpatici,ferie,uscita anticipata,ticket pasto,smart working,festa di Natale,sedia comoda,progetto finito,riunione annullata,venerdì pomeriggio,tredicesima
Cose del lavoro da abolire|la prima da abolire|riunioni inutili,mail di notte,badge,colleghi rumorosi,straordinari,stampante rotta,cravatta,lunedì,pausa troppo corta,report,traffico per arrivarci,capo ansioso,aria condizionata polare
Mestieri di una volta|il più affascinante|arrotino,calzolaio,lampionaio,spazzacamino,sarto,maniscalco,cantastorie,lattaio,telegrafista,orologiaio,carbonaio,proiezionista,ricamatrice
Scarpe|la più bella|sneakers,stivali,sandali,tacchi,mocassini,infradito,scarponcini,ballerine,anfibi,espadrillas,scarpe da calcio,zoccoli,pantofole
Accessori|il più bello|occhiali da sole,orologio,cappello,sciarpa,cintura,borsa,anello,orecchini,zaino,cravatta,braccialetto,guanti,papillon
Tagli e barbe|il più bello|capelli lunghi,rasato,ricci,frangia,caschetto,coda,trecce,barba lunga,baffi,pizzetto,chignon,cresta,ciuffo
Odori di casa|il migliore|sugo della domenica,bucato,torta in forno,caffè,candela alla vaniglia,legna,pulito al limone,incenso,cuoio,basilico sul balcone,pop corn,pane tostato,pioggia dalla finestra
Social e passatempi del telefono|il migliore|TikTok,Instagram,YouTube,giochi,notizie,chat,foto vecchie,mappe a caso,shopping online,podcast,ricette,meteo,annunci di case
Lingue|la più bella|italiano,francese,spagnolo,inglese,giapponese,portoghese,tedesco,arabo,greco,russo,cinese,napoletano,latino,svedese
Lettere dell'alfabeto|la più bella|A,B,E,G,L,M,O,Q,R,S,V,Z,X
Numeri|il più bello|uno,due,tre,quattro,cinque,sette,otto,nove,dieci,tredici,diciassette,cento,zero
Nomi da cane|il più bello|Fido,Rex,Luna,Leo,Birba,Zorro,Pippo,Maya,Argo,Kira,Biscotto,Briciola,Otto,Nerone
Nomi da gatto|il più bello|Micio,Romeo,Minù,Oreo,Silvestro,Neve,Tigre,Nuvola,Pallina,Merlino,Cleopatra,Simba,Fusa,Baffo
Piccole sconfitte|la meno grave|autobus appena partito,telefono scarico,ombrello dimenticato,macchia sulla camicia,coda sbagliata,password dimenticata,calzino bucato,toast bruciato,sveglia non suonata,parcheggio rubato,gelato caduto,latte finito
Piccole vittorie|la più bella|parcheggio sotto casa,semafori tutti verdi,soldi trovati in tasca,pasta al dente perfetta,uscire prima dal lavoro,ultimo posto a sedere,cruciverba finito,capelli venuti bene,sconto inaspettato,inbox vuota,sveglia che puoi spegnere,pacco in anticipo
Pulizie|la meno noiosa|lavare i piatti,passare l'aspirapolvere,spolverare,stirare,pulire il bagno,fare i vetri,cambiare le lenzuola,lavare i pavimenti,svuotare la lavastoviglie,piegare i panni,buttare la spazzatura,pulire il forno
Tipi di vicino|il migliore|chi porta le torte,chi non si sente mai,chi suona il pianoforte,chi innaffia sul tuo balcone,chi ti riceve i pacchi,chi si lamenta sempre,chi cucina la cipolla,chi fa feste,chi sposta mobili di notte,chi presta gli attrezzi,chi sa tutto di tutti,chi ha dieci gatti
Tipi di collega|il migliore|chi porta i cornetti,chi fa battute,chi risolve tutto,chi parla poco,chi ruba le penne,chi fa solo riunioni,chi manda mail a mezzanotte,chi copre i tuoi errori,chi si lamenta,chi conosce tutti,chi canta alla scrivania,chi arriva sempre tardi
Cose da hotel|la più bella|colazione a buffet,letto enorme,accappatoio,vista,vasca,minibar,cioccolatino sul cuscino,saponette,aria condizionata,piscina,carta non disturbare,ciabattine
Cose che si rompono sempre|la meno grave|cuffie,ombrello,cerniera,occhiali da sole,schermo del telefono,bicchieri,caricatore,ciabatte,lavatrice,tapparella,penna,sandali
Tasche e borse|l'oggetto più utile|chiavi,fazzoletti,caricatore,burro cacao,gomme da masticare,cuffie,monete,penna,occhiali da sole,cerotti,crema mani,elastico per capelli
Case automobilistiche|la più bella|Ferrari,Lamborghini,Fiat,Alfa Romeo,Porsche,BMW,Audi,Mercedes,Maserati,Mini,Jeep,Volkswagen,Tesla
Auto di una volta|la più bella|Fiat 500,Fiat Panda,Vespa e sidecar,Maggiolino,Fiat Uno,Mini Cooper,Alfa Romeo Duetto,Citroën 2CV,Renault 4,Fiat 600,Lancia Delta,Ape Piaggio
Orari per uscire|il migliore|alle sette di sera,alle nove,a mezzanotte,all'alba,dopo pranzo,alle undici di mattina,alle cinque del pomeriggio,alle due di notte,all'ora dell'aperitivo,appena svegli,appena smette di piovere,mai
Modi di salutare|il migliore|abbraccio,due baci,stretta di mano,cinque,cenno con la testa,ciao da lontano,inchino,pacca sulla spalla,bacio sulla fronte,saluto con la mano,occhiolino,urlo dal balcone
Cose che dicono i genitori|la più vera|mettiti la maglia,mangia piano,chiama quando arrivi,non fare tardi,te l'avevo detto,chi c'era?,quando ero giovane io,chiudi la porta,questa casa non è un albergo,hai mangiato?,vai piano,copriti la gola
Cose di cui fare collezione|la più bella|calamite,vinili,francobolli,cartoline,libri,scarpe,tazze,monete,conchiglie,biglietti del cinema,piante,figurine,sfere di neve
Corsi da seguire|il migliore|cucina,ceramica,fotografia,chitarra,teatro,lingue,pasticceria,giardinaggio,difesa personale,cucito,degustazione di vini,pittura,falegnameria
Passatempi|il migliore|leggere,cucinare,videogiochi,puzzle,passeggiare,suonare,disegnare,pescare,giardinaggio,modellismo,cruciverba,uncinetto,guardare serie
Tipi di libro|il migliore|giallo,romanzo d'amore,fantasy,fumetto,biografia,storico,horror,raccolta di poesie,saggio,libro di cucina,fantascienza,libro per ragazzi
Tessuti e coperte|il più morbido|pile,cotone,lana,seta,lino,velluto,cashmere,jeans,piumone,flanella,spugna,ciniglia
# Assurdità
Superpoteri|il migliore|volare,invisibilità,teletrasporto,leggere nel pensiero,fermare il tempo,forza sovrumana,parlare con gli animali,vedere il futuro,respirare sott'acqua,guarire subito,cambiare aspetto,viaggiare nel tempo,non dover dormire,mangiare senza ingrassare
Poteri inutili|il più utile|far crescere le unghie a comando,sapere sempre che ore sono,far bollire l'acqua con lo sguardo,parlare con i piccioni,trovare parcheggio il martedì,non perdere mai un calzino,indovinare il peso delle angurie,asciugarsi in un secondo,far starnutire gli altri,aprire ogni barattolo,cambiare colore ai semafori,annusare le bugie,fischiare in dodici lingue
Cose da portare su un'isola deserta|la più utile|coltello,accendino,corda,telo,canna da pesca,libro,crema solare,chitarra,cuscino,pentola,cane,specchio,bottiglia vuota,amaca
Come sopravvivere agli zombie|la mossa migliore|chiudersi in un supermercato,scappare in barca,salire sul tetto,travestirsi da zombie,rubare un camper,andare in montagna,fidarsi dei vicini,nascondersi in cantina,correre e basta,diventare zombie subito,prendere un carro armato,vivere in un faro,fare amicizia
Se vincessi un milione|la prima spesa|casa al mare,giro del mondo,auto sportiva,smettere di lavorare,aiutare la famiglia,aprire un ristorante,investire tutto,festa enorme,barca,donare a chi ha bisogno,un robot che pulisce,una squadra di calcio,cuoco personale
Epoche in cui vivere|la migliore|antica Roma,Medioevo,Rinascimento,anni sessanta,anni ottanta,antico Egitto,preistoria,far west,Belle Époque,il futuro fra cento anni,anni novanta,antica Grecia,epoca dei pirati
Creature fantastiche|la più bella da avere|drago,unicorno,sirena,fenice,fantasma gentile,elfo,troll,yeti,gnomo,fata,grifone,mostro di Loch Ness,vampiro,folletto
Compagni di cella|il migliore|un mimo,tua nonna,un cane,un cuoco,un ex compagno di scuola,un venditore di aspirapolvere,un filosofo,un clown,un pappagallo che parla,il tuo capo,un mago,un cantante lirico,un arbitro
Cose dal soffitto|la meno brutta|spaghetti,coriandoli,gattini,acqua tiepida,monete,piume,polpette,calzini,bolle di sapone,rane,lettere d'amore,miele,palline da ping pong
Modi di arrivare a una festa|il più bello|elicottero,cavallo bianco,monopattino,mongolfiera,limousine,trattore,paracadute,cannone,cammello,carro armato,sommergibile,triciclo,trasportati dalla folla
Ultime parole famose|la più pericolosa|tanto non piove,ci metto cinque minuti,questo lo aggiusto io,conosco una scorciatoia,non è piccante,tranquilla è spento,reggimi un attimo questo,stavolta smetto,l'ho sempre fatto così,ne mangio solo uno,non serve il navigatore,tengo a mente io,il cane non morde
Odori da togliere dal mondo|il peggiore|pesce vecchio,cavolo bollito,spogliatoio,uovo marcio,fogna,aglio in ascensore,sudore in autobus,frigo dimenticato,vernice,fritto nei vestiti,piedi,cipolla sulle mani,cane bagnato
Animali giganti|il meno pericoloso|gatto gigante,piccione gigante,formica gigante,coniglio gigante,ragno gigante,criceto gigante,zanzara gigante,tartaruga gigante,gallina gigante,papera gigante,ape gigante,lumaca gigante,capra gigante
Suoni|il più bello|risata di un bambino,onde del mare,fusa del gatto,pioggia sul tetto,moka che borbotta,fuoco nel camino,applausi,carta da regalo strappata,campane lontane,vinile che parte,tappo che salta,grilli d'estate,passi sulla neve
Poteri dei cartoni|il più utile|onda energetica,occhi laser,ali,stiramento,sputare fuoco,mimetizzarsi,correre velocissimo,arrampicarsi sui muri,martello magico,mantello dell'invisibilità,bacchetta,scarpe che volano,telecinesi
Oggetti magici|il più utile|lampada del genio,bacchetta magica,macchina del tempo,tappeto volante,specchio che parla,sfera di cristallo,anello del potere,stivali delle sette leghe,borsa senza fondo,pozione d'amore,clessidra che ferma il tempo,chiave che apre tutto,penna che dice la verità
Animali parlanti|quello con cui cenare|gatto snob,cane entusiasta,gufo professore,pappagallo pettegolo,squalo vegetariano,lumaca filosofa,mucca cantante,scimmia avvocata,pesce smemorato,capra anarchica,piccione romano,bradipo motivatore,struzzo ansioso
Mostri|il meno spaventoso|vampiro,lupo mannaro,mummia,Frankenstein,zombie,fantasma,mostro sotto il letto,strega,King Kong,Godzilla,ragno gigante,clown,yeti
Cose da trovare in cantina|la migliore|tesoro dei pirati,macchina del tempo,vino antico,passaggio segreto,scheletro educato,diario di un bisnonno,flipper funzionante,cucciolo di drago,quadro famoso,orchestra di topi,porta per un'altra città,mappa,cento barattoli di marmellata
Leggi assurde|la prima da approvare|pisolino obbligatorio,lunedì abolito,pizza gratis il venerdì,vietato parlare prima del caffè,multa a chi russa,ferie per ogni compleanno,un gatto per famiglia,vietati i vocali lunghi,balli obbligatori alle poste,obbligo di dire buongiorno,sedie ovunque,vietato spoilerare,karaoke in Parlamento
Mezzi assurdi|quello per andare al lavoro|struzzo,carrello della spesa,catapulta,mongolfiera,gondola,skateboard a razzo,elefante,scivolo gigante,cannone,tappeto volante,canguro,sottomarino,altalena molto lunga
Case strane|la più bella|casa sull'albero,faro,igloo,castello,sottomarino,mulino,casa a testa in giù,vagone di treno,casa di marzapane,trullo,bolla sott'acqua,torre dell'orologio,dirigibile
Lavori inventati|il migliore|assaggiatore di gelati,collaudatore di materassi,accarezzatore di cani,inventore di scuse,annusatore di pioggia,spettatore professionista,contatore di nuvole,scaldaletti,raccontatore di sogni,allenatore di lumache,controllore di tramonti,critico di abbracci,traduttore di gatti
Cose da dire a un alieno|la prima|ciao,da dove vieni,hai fame,non sono io il capo,mi fai un giro,quanto consuma,conosci la carbonara,parcheggia meglio,portami con te,siete tutti verdi,facciamo una foto,sai giocare a briscola,non toccare il gatto
Modi di diventare ricchi|il migliore|inventare un'app,trovare un tesoro,vincere alla lotteria,sposare un re,scrivere un successo,vendere aria di mare,aprire una pizzeria sulla Luna,brevettare il silenzio,allevare unicorni,fare il calciatore,ereditare un castello,indovinare i numeri,vendere ombrelli nel deserto
Scuse per il ritardo|la più credibile|traffico,sveglia rotta,treno,gatto sulle ginocchia,rapimento alieno,chiavi perse,gomma a terra,ascensore bloccato,mi hai detto le nove,una papera sulla strada,ho sbagliato giorno,ho salvato un bambino,ero già in ritardo ieri
Personaggi a cena|il più interessante|Leonardo da Vinci,Cleopatra,Napoleone,Einstein,Babbo Natale,Sherlock Holmes,Garibaldi,Dante,un pirata,Marilyn Monroe,Giulio Cesare,Dracula,Mozart
Catastrofi buffe|la meno grave|pioggia di polpette,piccioni che comandano,tutti parlano in rima,niente gravità il martedì,mare di gelatina,gatti alti due metri,sedie che scappano,tutto odora di cipolla,gli specchi rispondono,le scarpe si scambiano,le nuvole cadono,i semafori cantano,il sole fa le pause
Cose da gridare in biblioteca|la più bella|tombola!,ho finito!,chi ha preso il mio panino?,buon compleanno!,al ladro!,silenzio!,gol!,è pronto!,sorpresa!,mi sposo!,ho ragione io!,vi voglio bene!
Cambiamenti di sé per un giorno|il migliore|diventare altissimi,avere la coda,parlare ogni lingua,avere quattro braccia,essere famosi,tornare bambini,essere invisibili,cambiare voce,avere le ali,non sentire la fatica,avere la barba lunga,diventare un gatto
Cose da far cadere da una torre|la più spettacolare|anguria,gelatina gigante,pianoforte,palloni colorati,sacco di farina,televisore,torta nuziale,mille palline,secchio di vernice,cuscino di piume,armadio,uovo gigante
Armi contro un gigante|la più efficace|solletico,torta avvelenata,ninna nanna,biglia sotto il piede,complimento,specchio,fionda,cane minuscolo,contratto illeggibile,peperoncino,indovinello,multa
Cibi con cui costruire una casa|il migliore|pan di zenzero,torrone,lasagne,pane carasau,cioccolata,formaggio,wafer,grissini,pizza,marshmallow,biscotti secchi,parmigiano
Oggetti che dovrebbero parlare|il più utile|frigorifero,specchio,macchina,bilancia,letto,telefono scarico,scarpe,porta di casa,pianta,ombrello,calzino perso,forno
Oggetti che è meglio che stiano zitti|il peggiore da sentire|bilancia,water,materasso,carta di credito,specchio del bagno,diario,sveglia,frigorifero di notte,sedile della macchina,pentola,telefono,pattumiera
Premi inutili|il più ambito|miglior parcheggio,più calzini spaiati,sbadiglio dell'anno,peggior barzelletta,ritardo più lungo,miglior pisolino,più bella scusa,pianta sopravvissuta,starnuto più forte,più veloce a dire no,miglior faccia al risveglio,più tasche piene
Feste da inventare|la migliore|festa del pisolino,giorno senza riunioni,giornata del bis,festa dei calzini,notte dei desideri,giorno dello scambio di vestiti,festa del cane,giorno del silenzio,sagra dell'avanzo,festa del complimento,giorno in cui si mangia il dolce prima,giornata del divano
Domande a un oracolo|la più utile|chi vincerà la partita,dove sono le chiavi,quando smette di piovere,che cosa mangiamo stasera,che numeri escono,chi ha finito il latte,se esistono gli alieni,quanto vivrò,che cosa pensa il gatto,chi ha ragione,dove andremo in vacanza,che film guardare
Statue in tuo onore|la migliore|a cavallo,sul divano,con la pizza in mano,che dorme,in posa da supereroe,con il gatto,di ghiaccio,di cioccolato,alta cento metri,che balla,con un errore nel nome,che cerca le chiavi
Sfide contro un bambino di cinque anni|la più difficile da vincere|memory,corsa,discussione,nascondino,resistere al sonno,mangiare verdure,disegno,saltare sul letto,fare domande,imitare animali,gara di urla,costruzioni
# Ricordi e infanzia
Giochi del cortile|il più bello|nascondino,palla avvelenata,campana,un due tre stella,rubabandiera,strega comanda color,mosca cieca,salto della corda,biglie,guardie e ladri,elastico,lupo mangia frutta,quattro cantoni
Giochi da tavolo|il migliore|Monopoly,Risiko,Cluedo,Scarabeo,Uno,Forza 4,dama,scacchi,Tombola,Pictionary,Gioco dell'oca,Indovina chi,Jenga,Trivial Pursuit
Giochi di carte|il migliore|scopa,briscola,burraco,poker,scala quaranta,Uno,tressette,solitario,ruba mazzetto,blackjack,asso pigliatutto,macchiavelli,bestia
Videogiochi|il più bello|Super Mario,FIFA,Pokémon,GTA,The Sims,Minecraft,Tetris,Zelda,Mario Kart,Call of Duty,Pac-Man,Crash Bandicoot,Fortnite,Animal Crossing
Giocattoli|il più bello|Lego,Barbie,macchinine,Game Boy,peluche,trenino,Tamagotchi,yo-yo,pistola ad acqua,Plastilina,bambolotto,Furby,trottole,cubo di Rubik
Cose degli anni novanta|la più bella|videocassette,Game Boy,Walkman,Nokia 3310,schede telefoniche,Festivalbar,figurine,Tamagotchi,diario segreto,floppy disk,rullino delle foto,pattini in linea,cabina telefonica,MTV
Giostre|la più bella|montagne russe,ruota panoramica,autoscontri,calcinculo,casa degli orrori,trenino,brucomela,tappeti elastici,torre di caduta,tazze che girano,scivolo d'acqua,tiro a segno,cavalli
Favole|la più bella|Cenerentola,Biancaneve,Pinocchio,Cappuccetto Rosso,I tre porcellini,Hansel e Gretel,Il brutto anatroccolo,La bella addormentata,Il gatto con gli stivali,Pollicino,Peter Pan,Aladino,La sirenetta,Alice nel paese delle meraviglie
Punizioni da bambini|la peggiore|niente televisione,a letto senza cena,niente cortile,in camera a pensare,niente dolce,niente videogiochi,scrivere cento volte,chiedere scusa in pubblico,niente gita,mettere in ordine,aiutare la nonna,niente paghetta,niente festa
Ricordi di scuola|il più bello|gita,ricreazione,intervallo sotto la pioggia,bigliettini in classe,ultimo giorno,supplenza,recita,primo amore,merenda scambiata,assemblea,la campanella,partite in palestra,firma falsa sul diario
Caramelle|la più buona|liquirizia,orsetti gommosi,frizzi pazzi,lecca lecca,caramelle mou,rossana,gomma da masticare,marshmallow,menta forte,rotelle,cola gommosa,gelatine alla frutta,confetti,zucchero filato
Materie e momenti dell'asilo|il più bello|pisolino,pittura con le dita,merenda,recita,girotondo,pongo,gioco dei travestimenti,giardino,collana di pasta,canzoncine,favola letta dalla maestra,castelli di cubi,lavoretto per la mamma
Cose da mare di quando eri piccolo|la più bella|secchiello,braccioli,gelato a forma di piede,pista per le biglie,pedalò con lo scivolo,cocco bello,sabbia nei panini,tuffi dal papà,salvagente a papera,gioco dei tamburelli,caccia ai granchi,bagno dopo tre ore,retino
Merendine degli anni novanta|la più buona|Girella,Tegolino,Soldino,Fiesta,Kinder Brioss,Buondì,Ringo,patatine con la sorpresa,Billy,Estathé,Winner Taco,Calippo,Big Babol,Goleador
Giochi di Game Boy, Play e computer|il più bello|Tetris,Snake,Super Mario Land,Pokémon Rosso,Crash Bandicoot,Tomb Raider,Gran Turismo,Prato fiorito,Pinball,Tekken,The Sims,Age of Empires,Metal Slug,Winning Eleven
Regali da bambini|il più bello|bicicletta,console,casa delle bambole,trenino,cagnolino,pista delle macchinine,monopattino,chitarra,tenda degli indiani,set da mago,roller,microscopio,karaoke
Travestimenti di Carnevale|il migliore|Zorro,principessa,pirata,Uomo Ragno,fata,cowboy,strega,Batman,coccinella,ninja,clown,sirena,dinosauro,Arlecchino
Programmi da bambini|il più bello|Bim Bum Bam,Melevisione,Solletico,Art Attack,Albero azzurro,Game Boat,Disney Club,Zecchino d'oro,Ciao Ciao,Hamtaro,Teletubbies,Takeshi's Castle,Giochi senza frontiere
Paure da bambini|la più grande|buio,mostro sotto l'armadio,clown,temporali,dottore,uomo nero,cane del vicino,perdersi al supermercato,cantina,acqua alta,interrogazione,bambole,ascensore
Bugie da bambini|la più furba|ho mal di pancia,ho già lavato i denti,è stato il gatto,non ho compiti,l'ha detto la mamma,non ho sonno,ho perso il diario,è caduto da solo,non l'ho toccato,ho mangiato tutto,il mio amico può,stavo per dirtelo,non ho sentito
Cose di scuola|la più bella|astuccio nuovo,zaino,diario con le dediche,odore di libri nuovi,lavagna,banco vicino alla finestra,compagno di banco,gessetti colorati,macchinetta,laboratorio,biblioteca,palestra,penna cancellabile
Gite scolastiche|la più bella|parco acquatico,Roma,zoo,fattoria didattica,Parigi,museo egizio,Pompei,planetario,settimana bianca,Praga,fabbrica di cioccolato,Venezia,acquario di Genova
Giochi da spiaggia e da festa|il più bello|nascondino,gavettoni,bandiera genovese,tiro alla fune,sedie musicali,mosca cieca,ruba il fazzoletto,limbo,caccia al tesoro,gara di tuffi,twister,telefono senza fili,schiaffo del soldato
Cose nello zaino di scuola|la più preziosa|merenda,astuccio nuovo,diario,figurine,penna a quattro colori,gomma profumata,bigliettini,tablet,quaderno a quadretti,libro coperto male,elastici,compasso
Giochi elettronici di una volta|il più bello|Game Boy,Tamagotchi,Nintendo 64,Play Station,Commodore 64,Sega Mega Drive,sapientino,grillo parlante,Super Nintendo,Snake sul telefono,flipper,macchinetta radiocomandata
Cose che facevi in macchina da piccolo|la più bella|contare le macchine rosse,dormire,cantare,chiedere quanto manca,disegnare sul vetro,litigare per il posto,mangiare biscotti,giocare con le targhe,guardare la luna che ti segue,leggere e star male,fare le facce agli altri,abbracciare il pupazzo
Pupazzi e bambole|il più bello|orsacchiotto,Barbie,Cicciobello,Action Man,Furby,Trudi,Big Jim,Playmobil,Polly Pocket,Gormiti,Bratz,coniglio di pezza,Puffi
Cose da nonni|la più bella|monetina di nascosto,caramelle nella scatola,storie di una volta,pranzo infinito,orto,copriletto fatto a mano,siesta,carte dopo cena,vecchie foto,odore di sugo,sedia a dondolo,consigli non richiesti
Attività al centro estivo|la più bella|piscina,caccia al tesoro,calcio,gavettoni,laboratorio di pasta di sale,spettacolo finale,gita,canti,pranzo al sacco,palla avvelenata,braccialetti,riposino
Personaggi delle favole|il più simpatico|Cappuccetto Rosso,Pinocchio,Biancaneve,Cenerentola,il lupo cattivo,il gatto con gli stivali,Pollicino,la strega di Hansel e Gretel,la fata turchina,il principe ranocchio,la Sirenetta,Barbablù
Primi giorni|il più emozionante|di scuola,di vacanza,di lavoro,di università,in una casa nuova,con la patente,al mare,di neve,con il cane,di fidanzamento,in palestra,dell'anno
# Estate e inverno
Cose da spiaggia|la più importante|crema solare,ombrellone,materassino,racchettoni,libro,cruciverba,panino,borsa frigo,occhiali da sole,musica,maschera e boccaglio,sdraio,carte da gioco,telo grande
Attività al mare|la più bella|dormire,nuotare,passeggiare sulla riva,castelli di sabbia,beach volley,leggere,andare in pedalò,snorkeling,mangiare,tuffarsi dagli scogli,cercare conchiglie,guardare la gente,giocare a carte
Vicini d'ombrellone|il peggiore|chi mette la musica,chi scuote il telo,chi gioca a racchettoni addosso,chi urla al telefono,chi fuma,chi dà consigli,chi russa,chi porta le lasagne,chi racconta la sua vita,chi sposta il tuo telo,chi litiga,chi alza la sabbia,chi fissa
Cose dell'inverno|la più bella|cioccolata calda,neve,camino,piumone,maglioni,Natale,sci,vin brulé,film sotto la coperta,castagne,città illuminata,zuppa calda,pattinaggio,guanti e sciarpa
Cose di Natale|la più bella|albero,presepe,regali,cenone,mercatini,film di Natale,tombola,luci in strada,canzoni,panettone,parenti,calendario dell'avvento,vischio,letterina
Regali brutti|il peggiore|calzini,bagnoschiuma,candela,soprammobile,cravatta,tazza con foto,agenda,libro già letto,ciabatte,portafoto,maglione della nonna,buono scaduto,pianta finta
Buoni propositi|il più difficile|andare in palestra,mangiare sano,usare meno il telefono,risparmiare,leggere di più,dormire prima,smettere di lamentarsi,imparare una lingua,bere più acqua,essere puntuali,mettere in ordine,chiamare di più i parenti,cucinare di più
Modi di passare Capodanno|il migliore|cenone in casa,discoteca,piazza col concerto,baita in montagna,viaggio all'estero,a letto alle dieci,solo voi due,con gli amici,crociera,terme,al lavoro,cena al ristorante,giochi e tombola
Cose per rinfrescarsi|la migliore|anguria,granita,doccia fredda,ventilatore,mare,condizionatore,ghiacciolo,piscina,piedi nella bacinella,acqua e menta,dormire sul pavimento,centro commerciale,ventaglio
Granite e ghiaccioli|il gusto migliore|limone,menta,fragola,mandorla,cola,anice,arancia,gelsi,caffè,tamarindo,pesca,amarena,ananas
Cose di Ferragosto|la più bella|grigliata,gavettoni,bagno di mezzanotte,falò,fuochi d'artificio,anguria,pranzo infinito,spiaggia piena,città vuota,sagra,tornei di carte,concerto,dormire tutto il giorno
Cose di Halloween e Carnevale|la più bella|zucca intagliata,dolcetto o scherzetto,festa in maschera,coriandoli,film horror,frappe,carri,trucco spaventoso,castagnole,stelle filanti,scherzi,casa dei fantasmi,parata
Cose di Capodanno|la più bella|brindisi,fuochi,lenticchie,trenino,conto alla rovescia,mutande rosse,messaggi a mezzanotte,cotechino,concerto in piazza,tombola,buoni propositi,primo bacio dell'anno,dormire il primo
Cose della montagna|la più bella|rifugio,polenta,sentiero,silenzio,neve,ruscello,mucche,baita,seggiovia,stelle,aria fresca,vin brulé,cima raggiunta
Cose del campeggio|la più bella|tenda,falò,stelle,bagni in comune,caffè sul fornelletto,zanzare,amaca,vicini simpatici,sacco a pelo,chitarra,torcia,doccia fredda,colazione all'aperto
Attività con la neve|la più bella|pupazzo di neve,slittino,palle di neve,sci,angeli nella neve,ciaspolata,cioccolata al rifugio,igloo,motoslitta,passeggiata notturna,foto,spalare,guardarla dalla finestra
Vestiti d'inverno|il più bello|cappotto,maglione a collo alto,sciarpa lunga,guanti,berretto con pompon,stivali,piumino,calze di lana,pile,cardigan,dolcevita,mantella,giaccone di pelle
Vestiti d'estate|il più bello|vestito leggero,camicia di lino,costume,pantaloncini,infradito,canottiera,cappello di paglia,copricostume,gonna lunga,camicia a fiori,bermuda,sandali,maglietta bianca
Addobbi di Natale|il più bello|albero vero,luci calde,palline rosse,presepe,puntale a stella,ghirlanda,calze al camino,candele,vischio,Babbo Natale sul balcone,neve finta,renna luminosa,tovaglia rossa
Sagre|quella dove andare subito|dell'arrosticino,della porchetta,del pesce fritto,della castagna,del tartufo,dell'uva,della polenta,del fungo,della ciliegia,dello gnocco,della birra,del peperoncino,della salsiccia
Rumori d'estate|il più bello|cicale,onde,ventilatore,bicchieri al bar,musica in lontananza,fuochi d'artificio,bambini in piscina,campanella del gelato,grilli di notte,racchettoni,motorino che passa,temporale improvviso
Cose del primo freddo|la più bella|coperta sul divano,cioccolata calda,castagne,foglie secche,maglione preferito,camino,minestrone,luci di Natale,naso rosso,vetri appannati,vin brulé,buio alle cinque
Serate d'estate|la migliore|falò in spiaggia,cinema all'aperto,gelato in giro,cena in terrazza,concerto in piazza,stelle cadenti,sagra di paese,bagno di notte,partita a carte fuori,luna park,passeggiata sul lungomare,anguria con gli amici
Serate d'inverno|la migliore|film sotto la coperta,giochi da tavolo,cena con la zuppa,mercatini di Natale,pattinaggio sul ghiaccio,teatro,cinema,raclette con gli amici,libro e tisana,bagno caldo,tombola,passeggiata sulla neve
Regali di Natale|il più bello|viaggio,libro,pigiama,profumo,biglietti per un concerto,gioco da tavolo,sciarpa,gioiello,telefono,buono spa,calzini buffi,cesto di cibo,cosa fatta a mano
Cose della tombola|la più bella|fare ambo,fare tombola,sbagliare numero,smorfia napoletana,usare i fagioli,panariello che gira,cartella fortunata,nonna che bara,premi strani,novanta la paura,discussioni sulla cinquina,tombolino
Dolci di Natale nel mondo|il più buono|panettone,pandoro,struffoli,tronchetto,pan di zenzero,Stollen,torrone,panforte,pudding,roccocò,calcionetti,tartufini
Rimedi contro il caldo|il migliore|ventilatore,aria condizionata,doccia fredda,granita,dormire sul pavimento,mare,montagna,ventaglio,anguria,persiane chiuse,piedi nell'acqua,centro commerciale
Rimedi contro il raffreddore|il migliore|brodo,tè con miele,dormire,doccia calda,spremuta,coperta,film a letto,inalazioni,coccole,latte caldo,passeggiata,lamentarsi
# Storia e libri
Epoche storiche|la più affascinante|antico Egitto,antica Roma,antica Grecia,Medioevo,Rinascimento,Settecento,Belle Époque,anni Venti,anni Sessanta,preistoria,Vichinghi,Far West,età dei pirati
Personaggi storici a cena|il più interessante|Leonardo da Vinci,Cleopatra,Napoleone,Giulio Cesare,Dante,Einstein,Mozart,Galileo,Caterina de' Medici,Garibaldi,Frida Kahlo,Colombo,Gandhi
Invenzioni antiche|la più importante|ruota,scrittura,fuoco controllato,stampa,bussola,vetro,aratro,carta,polvere da sparo,orologio,acquedotto,ombrello,occhiali
Libri famosi|il più bello|Il piccolo principe,I promessi sposi,La Divina Commedia,1984,Il nome della rosa,Harry Potter,Il Signore degli Anelli,Orgoglio e pregiudizio,Don Chisciotte,L'isola del tesoro,Dracula,Il barone rampante,Se questo è un uomo
Libri per ragazzi|il più bello|Pinocchio,Cuore,La fabbrica di cioccolato,Harry Potter,Il giro del mondo in ottanta giorni,Alice nel paese delle meraviglie,Il libro della giungla,Matilde,Piccole donne,Peter Pan,Geronimo Stilton,Le cronache di Narnia
Fumetti|il più bello|Topolino,Dylan Dog,Tex,Diabolik,Asterix,Lupo Alberto,One Piece,Dragon Ball,Peanuts,Mafalda,Batman,Corto Maltese,L'Uomo Ragno
Quadri famosi|il più bello|La Gioconda,Notte stellata,L'urlo,La nascita di Venere,Il bacio di Klimt,La ragazza col turbante,Guernica,Le ninfee,L'ultima cena,La persistenza della memoria,La grande onda,I girasoli,Las Meninas
Divinità antiche|la più interessante|Zeus,Atena,Afrodite,Apollo,Poseidone,Ade,Dioniso,Ermes,Artemide,Thor,Odino,Anubi,Iside
Eroi e viaggi mitici|il più bello|viaggio di Ulisse,fatiche di Ercole,Teseo e il minotauro,Orfeo ed Euridice,Icaro,Perseo e Medusa,Giasone e il vello d'oro,guerra di Troia,Enea,Prometeo,Re Mida,Amore e Psiche
Modi di dire|il più bello|in bocca al lupo,acqua in bocca,avere le mani bucate,non vedo l'ora,cadere dalle nuvole,prendere due piccioni con una fava,costare un occhio della testa,essere al verde,toccare ferro,fare il passo più lungo della gamba,piove sul bagnato,dormire sugli allori
Proverbi|il più vero|chi dorme non piglia pesci,chi va piano va sano e va lontano,l'abito non fa il monaco,meglio tardi che mai,chi semina raccoglie,chi trova un amico trova un tesoro,non tutto il male viene per nuocere,l'appetito vien mangiando,il lupo perde il pelo ma non il vizio,ride bene chi ride ultimo,chi fa da sé fa per tre,quando il gatto non c'è i topi ballano
Parole italiane|la più bella|mamma,amore,libertà,meriggiare,sussurro,farfalla,nostalgia,abbraccio,luce,gioia,magari,cielo,casa,ciao
Parole buffe|la più buffa|pantofola,cincischiare,sgabuzzino,ciabatta,zuzzurellone,bislacco,sbirulino,perepepè,gnocco,ghirigoro,scaramanzia,cocomero,zigzag
Lavori del passato|il più affascinante|pirata,cavaliere,scriba egizio,gladiatore,alchimista,esploratore,giullare,corsaro,maniscalco,guardiano del faro,cercatore d'oro,copista,spazzacamino
`.trim().split('\n').reduce((a, r) => { if (r[0] === '#') a.gr.push(r.slice(2)); else if (r) { const [t, c, v] = r.split('|'); a.push({ g: a.gr.length - 1, t, c, v: v.split(',') }); } return a; }, Object.assign([], { gr: [] }));
