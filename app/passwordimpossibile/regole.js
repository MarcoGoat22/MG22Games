// Contenuti delle regole. ELENCHI: richiesta|risposte valide. QUIZ: richiesta|risposta (=maiuscole e minuscole contano). Aggiungere solo in fondo.
const ELENCHI = `
un mese dell'anno|gennaio,febbraio,marzo,aprile,maggio,giugno,luglio,agosto,settembre,ottobre,novembre,dicembre
un giorno della settimana|lunedì,martedì,mercoledì,giovedì,venerdì,sabato,domenica
una stagione|primavera,estate,autunno,inverno
un tipo di pasta|spaghetti,penne,rigatoni,fusilli,farfalle,orecchiette,lasagne,tagliatelle,bucatini,linguine,gnocchi,ravioli,tortellini,paccheri,trofie,pici,maccheroni,conchiglie,ziti,bavette,vermicelli,cannelloni,pappardelle
un pianeta del sistema solare|mercurio,venere,terra,marte,giove,saturno,urano,nettuno
un segno zodiacale|ariete,toro,gemelli,cancro,leone,vergine,bilancia,scorpione,sagittario,capricorno,acquario,pesci
una regione italiana|abruzzo,basilicata,calabria,campania,emilia,friuli,lazio,liguria,lombardia,marche,molise,piemonte,puglia,sardegna,sicilia,toscana,trentino,umbria,aosta,veneto
uno dei sette nani|dotto,brontolo,pisolo,mammolo,gongolo,eolo,cucciolo
uno dei sette vizi capitali|superbia,avarizia,lussuria,invidia,gola,ira,accidia
un colore dell'arcobaleno|rosso,arancione,giallo,verde,azzurro,blu,indaco,viola
un formaggio|mozzarella,parmigiano,pecorino,gorgonzola,ricotta,provolone,taleggio,scamorza,burrata,stracchino,caciocavallo,fontina,asiago,emmental,brie,grana,mascarpone,feta,gruviera,camembert,edamer,crescenza,robiola,primosale,stracciatella
un gusto di gelato|pistacchio,nocciola,cioccolato,fragola,limone,stracciatella,crema,fiordilatte,cocco,caffè,vaniglia,bacio,puffo,amarena,melone,menta,zuppa inglese,yogurt,mango
uno strumento musicale|chitarra,pianoforte,violino,batteria,tromba,flauto,sassofono,tamburo,arpa,basso,contrabbasso,violoncello,clarinetto,fisarmonica,armonica,organo,trombone,ukulele,triangolo,banjo
un animale della fattoria|mucca,maiale,gallina,pecora,cavallo,asino,capra,oca,anatra,coniglio,tacchino,gallo,toro,papera
un animale della savana|leone,giraffa,zebra,elefante,rinoceronte,iena,ghepardo,gazzella,struzzo,ippopotamo,gnu,leopardo,bufalo,facocero
un frutto|mela,pera,banana,arancia,fragola,ciliegia,pesca,albicocca,uva,kiwi,limone,melone,anguria,ananas,mango,mandarino,prugna,susina,fico,cocco,lampone,mirtillo,melograno,pompelmo,cachi,avocado
una verdura|carota,zucchina,melanzana,spinaci,cavolo,broccoli,insalata,lattuga,finocchio,carciofo,peperone,sedano,cipolla,zucca,bietola,radicchio,cetriolo,asparago,cavolfiore,rucola
uno sport|calcio,tennis,basket,pallavolo,nuoto,rugby,scherma,ciclismo,golf,sci,boxe,judo,karate,pallacanestro,atletica,surf,padel,baseball,hockey,equitazione,ginnastica
una marca di automobili|fiat,ferrari,lancia,alfa,audi,bmw,mercedes,ford,opel,renault,peugeot,citroen,toyota,honda,volvo,tesla,porsche,lamborghini,maserati,volkswagen,dacia,jeep,kia,seat,skoda,nissan,suzuki,mazda
uno dei Beatles|john,paul,george,ringo,lennon,mccartney,harrison,starr
una divinità greca|zeus,era,atena,apollo,artemide,afrodite,ares,ermes,poseidone,ade,dioniso,efesto,demetra,eros
una lettera greca scritta per esteso|alfa,beta,gamma,delta,epsilon,zeta,eta,teta,iota,kappa,lambda,mi,ni,omicron,rho,sigma,tau,phi,chi,psi,omega,theta
un dolce|tiramisù,panettone,pandoro,torta,crostata,cannolo,babà,profiterole,panna cotta,ciambella,gelato,bignè,cornetto,biscotto,budino,pastiera,cassata,torrone,colomba,muffin,cheesecake,crostatina
un capo di abbigliamento|maglia,maglione,pantaloni,camicia,giacca,cappotto,gonna,vestito,calzini,mutande,sciarpa,cappello,guanti,jeans,felpa,canottiera,pigiama,cravatta,costume,berretto,reggiseno
un mobile di casa|tavolo,sedia,armadio,divano,letto,comodino,libreria,poltrona,credenza,scrivania,cassettiera,mensola,sgabello
un elettrodomestico|frigorifero,frigo,lavatrice,lavastoviglie,forno,microonde,aspirapolvere,frullatore,tostapane,asciugacapelli,phon,ferro da stiro,asciugatrice,bollitore,robot,ventilatore,televisione
una parte del corpo|testa,mano,piede,naso,bocca,orecchio,occhio,gamba,braccio,ginocchio,gomito,spalla,pancia,schiena,collo,dito,unghia,capelli,mento,fronte,caviglia,polso
un mestiere|medico,avvocato,cuoco,insegnante,idraulico,elettricista,falegname,barista,cameriere,pompiere,infermiere,architetto,ingegnere,muratore,parrucchiere,fornaio,contadino,pilota,giudice,attore,postino,giornalaio,dentista,veterinario
una capitale europea|roma,parigi,londra,madrid,berlino,lisbona,vienna,atene,praga,varsavia,budapest,dublino,bruxelles,amsterdam,oslo,stoccolma,helsinki,copenaghen,berna,sofia,bucarest,belgrado,zagabria,lubiana,bratislava,tirana,kiev,riga,tallinn,vilnius,sarajevo,skopje,podgorica,reykjavik,minsk,mosca,monaco,valletta
un continente|europa,asia,africa,america,oceania,antartide
un fiume italiano|tevere,arno,adige,ticino,piave,adda,reno,volturno,pescara,ombrone,brenta,tanaro,oglio,mincio,sangro,aterno,metauro,isonzo,tagliamento,ofanto,simeto,garigliano,liri,aniene,trebbia,secchia,panaro
un lago italiano|garda,como,maggiore,trasimeno,bolsena,iseo,bracciano,scanno,braies,orta,lugano,varese,carezza,nemi,vico,massaciuccoli,campotosto
una squadra di calcio italiana|juventus,juve,inter,milan,roma,lazio,napoli,fiorentina,torino,bologna,atalanta,genoa,sampdoria,cagliari,verona,udinese,pescara,bari,palermo,parma,lecce,empoli,monza,como,sassuolo,venezia,cremonese,pisa,ascoli,catania,perugia,brescia,spezia
un gioco di carte|scopa,briscola,poker,burraco,rubamazzo,ramino,tressette,solitario,canasta,bridge,uno,scala,pinnacolo,blackjack,asso
un pezzo degli scacchi|re,regina,torre,alfiere,cavallo,pedone
un modo di dire no|nemmeno per sogno,neanche per sogno,manco per niente,ma quando mai,nemmeno morto,assolutamente no,niente da fare,scordatelo,col cavolo,neanche morto,nemmeno per idea,neanche per idea,mai e poi mai,figurati
un nome affettuoso|amore,tesoro,cucciolo,cucciola,stella,cuore,gioia,topolino,orsetto,patatina,patato,tesorino,amorino,vita,pulcino,piccola,piccolo,ciccio,ciccia
un cartone o personaggio Disney|topolino,paperino,pippo,pluto,minni,cenerentola,biancaneve,bambi,dumbo,aladdin,simba,ariel,elsa,nemo,pinocchio,mulan,pocahontas,peter pan,trilli,rapunzel,stitch,hercules,tarzan,belle,paperina,olaf
una pizza|margherita,diavola,capricciosa,marinara,quattro stagioni,quattro formaggi,napoletana,bufala,ortolana,romana,boscaiola,tonno e cipolla,bianca
un vino|chianti,barolo,montepulciano,prosecco,lambrusco,nebbiolo,primitivo,trebbiano,pecorino,vermentino,brunello,amarone,merlot,chardonnay,falanghina,moscato,barbera,passito,cerasuolo,cabernet
un metallo|oro,argento,ferro,rame,bronzo,piombo,alluminio,zinco,stagno,platino,titanio,acciaio,ottone,nichel,mercurio,cromo
un insetto|ape,mosca,zanzara,formica,farfalla,vespa,coccinella,grillo,cavalletta,scarafaggio,libellula,cimice,cicala,mantide,pulce,falena,calabrone,lucciola,moscerino
un animale marino|squalo,delfino,balena,polpo,tonno,medusa,foca,granchio,seppia,sardina,acciuga,orca,razza,cavalluccio,aragosta,calamaro,salmone,orata,spigola,gambero,cozza,vongola,riccio,tartaruga
una stanza della casa|cucina,bagno,salotto,camera,soggiorno,corridoio,ingresso,cantina,soffitta,studio,ripostiglio,sala,garage
un mezzo di trasporto|auto,treno,aereo,nave,autobus,bicicletta,moto,tram,metro,barca,camion,elicottero,monopattino,taxi,traghetto,funivia,carrozza,razzo
un fenomeno atmosferico|pioggia,neve,vento,grandine,nebbia,tempesta,fulmine,temporale,tornado,uragano,brina,arcobaleno,tuono,sole
un santo del calendario|san giuseppe,san francesco,sant'antonio,san valentino,santa lucia,san gennaro,san pietro,san paolo,santo stefano,santa rita,san nicola,san giovanni,sant'anna,santa chiara,san lorenzo,san giorgio,sant'ambrogio,san martino,san silvestro
una parola che si dice al telefono|pronto,ciao,chi parla,arrivederci,buongiorno,a dopo,ti sento male,non prende,ci sentiamo
una scusa per fare tardi|traffico,sveglia,treno,gomma,chiavi,parcheggio,autobus,pioggia,sciopero,incidente,capo,riunione
un numero maggiore di dieci scritto in lettere|undici,dodici,tredici,quattordici,quindici,sedici,diciassette,diciotto,diciannove,venti,trenta,quaranta,cinquanta,sessanta,settanta,ottanta,novanta,cento,mille
uno dei cinque sensi|vista,udito,olfatto,gusto,tatto
un punto cardinale|nord,sud,ovest,est
un ballo|valzer,tango,salsa,bachata,samba,rumba,mambo,tarantella,polka,liscio,mazurka,flamenco,twist,hip hop,macarena,pizzica,saltarello,lambada
un superalcolico o cocktail|spritz,negroni,mojito,gin,vodka,rum,whisky,grappa,limoncello,tequila,americano,daiquiri,margarita,bellini,amaro,cuba libre,sambuca,mirto
un attrezzo da cucina|padella,pentola,mestolo,frusta,coltello,cucchiaio,forchetta,grattugia,scolapasta,tagliere,mattarello,teglia,imbuto,apribottiglie,moka,cavatappi,spatola,colino
una spezia o un'erba|pepe,sale,basilico,origano,rosmarino,salvia,prezzemolo,cannella,curry,paprika,zafferano,timo,menta,peperoncino,noce moscata,alloro,curcuma,zenzero,aneto,maggiorana
un fiore|rosa,margherita,tulipano,girasole,viola,orchidea,giglio,papavero,ciclamino,lavanda,mimosa,garofano,iris,narciso,geranio,camelia,ortensia,petunia,primula,gelsomino,begonia
un albero|quercia,pino,abete,olivo,ulivo,faggio,castagno,betulla,cipresso,palma,platano,salice,pioppo,larice,acero,tiglio,noce,ciliegio,melo,leccio
`.trim().split('\n').map(r => { const [t, v] = r.split('|'); return { t, v: v.split(',') }; });
const QUIZ = `
il simbolo chimico dell'oro|=Au
il simbolo chimico del ferro|=Fe
la formula dell'acqua|=H2O
la formula dell'anidride carbonica|=CO2
l'anno dello sbarco sulla Luna|1969
l'anno della scoperta dell'America|1492
l'anno dell'Unità d'Italia|1861
l'anno della Rivoluzione francese|1789
l'anno in cui cadde il Muro di Berlino|1989
l'anno in cui l'Italia vinse il Mondiale a Berlino|2006
l'anno in cui l'Italia vinse il Mondiale in Spagna|1982
l'anno in cui affondò il Titanic|1912
l'anno in cui nacque la Repubblica italiana|1946
la data di Natale in cifre, con la barra|25/12
il numero di James Bond|007
i giorni di un anno bisestile|366
i gradi di un angolo giro|360
i minuti che ci sono in un giorno|1440
i secondi che ci sono in un'ora|3600
i denti di un adulto, tutti|32
i tasti di un pianoforte|88
le caselle di una scacchiera|64
le carte di un mazzo da scopa|40
i canti della Divina Commedia|100
il prefisso telefonico dell'Italia|+39
la capitale dell'Australia|canberra
la capitale del Canada|ottawa
la capitale della Turchia|ankara
la capitale della Norvegia|oslo
la capitale del Brasile|brasilia
la capitale dell'Egitto|cairo
la capitale del Perù|lima
la capitale del Marocco|rabat
la capitale della Finlandia|helsinki
la capitale dell'Ungheria|budapest
la capitale del Giappone|tokyo
la capitale di Cuba|avana
la capitale della Corea del Sud|seul
la capitale della Svizzera|berna
la capitale dell'Islanda|reykjavik
il capoluogo della Basilicata|potenza
il capoluogo dell'Abruzzo|aquila
il capoluogo dell'Umbria|perugia
il capoluogo della Calabria|catanzaro
il capoluogo delle Marche|ancona
il capoluogo del Friuli Venezia Giulia|trieste
la città del Colosseo, al contrario|amor
la parola AMORE scritta al contrario|eroma
la parola PASSWORD scritta al contrario|drowssap
la parola GATTO scritta al contrario|ottag
la parola DIVANO scritta al contrario|onavid
la parola NONNA scritta al contrario|annon
la parola PIZZA scritta al contrario|azzip
la parola CASSETTO scritta al contrario|ottessac
il cognome di chi ha scritto i Promessi sposi|manzoni
il cognome di chi ha scritto la Divina Commedia|alighieri
la città da cui viene il pittore della Gioconda|vinci
il nome del burattino che dice le bugie|pinocchio
il nome dell'asino di Shrek|ciuchino
il cognome della famiglia gialla di Springfield|simpson
il nome del maghetto con la cicatrice|harry
il nome della moglie di Fantozzi|pina
il nome del leone figlio di Mufasa|simba
la nave sbattuta contro un iceberg|titanic
il detective di Baker Street|holmes
il mostro del lago scozzese, col suo soprannome|nessie
l'animale che dorme in letargo e ama il miele|orso
il verso della mucca|mu
il verso del gallo|chicchirichì
il contrario di "sempre"|mai
il contrario di "alto"|basso
il plurale di "uovo"|uova
il plurale di "dito"|dita
la femmina del montone|pecora
il piccolo della mucca|vitello
il piccolo del cavallo|puledro
la quinta vocale, tre volte di fila|uuu
le vocali in ordine, senza spazi|aeiou
le prime cinque lettere dell'alfabeto|abcde
le ultime tre lettere dell'alfabeto|xyz
le sette note, tutte attaccate|doremifasollasi
il numero romano che vale cinquanta|=L
il numero romano che vale novanta|=XC
il numero romano che vale quarantanove|=XLIX
il numero romano che vale mille e cento|=MC
la parola CIAO in inglese|hello
la parola GRAZIE in francese|merci
la parola GRAZIE in spagnolo|gracias
la parola AMORE in francese|amour
la parola GATTO in inglese|cat
la parola CUORE in inglese|heart
la parola BIRRA in spagnolo|cerveza
la parola GRAZIE in tedesco|danke
la parola BUONGIORNO in francese|bonjour
quanto fa la metà di 250|125
la radice quadrata di 169|13
quante zampe ha un ragno|8
quanti lati ha un dodecagono|12
quanti minuti dura una partita di calcio|90
la fine del verso "Nel mezzo del cammin di nostra..."|vita
che cosa si canta dopo "Volare"|oh oh
che cosa non fa il monaco|abito
chi dorme non piglia|pesci
rosso di sera, bel tempo si|spera
la gallina vecchia fa buon|brodo
tanto va la gatta al|lardo
can che abbaia non|morde
`.trim().split('\n').map(r => { const [t, v] = r.split('|'); return { t, v: v.replace(/^=/, ''), m: v[0] === '=' }; });
const FACCE = [['un gatto', '🐈🐱😺😸😹😻😼🐈‍⬛'], ['un cane', '🐕🐶🐩🦮'], ['un cuore', '❤️🧡💛💚💙💜🖤🤍🤎💕💖💗💘💝💓💞♥️🩷🩵🩶'], ['una pizza', '🍕'], ['il fuoco', '🔥'], ['un fantasma', '👻'], ['una cacca', '💩'], ['la bandiera italiana', '🇮🇹'], ['un pallone', '⚽🏀🏐🏈⚾🎾'], ['una mucca', '🐄🐮'], ['un razzo', '🚀'], ['un sushi', '🍣'], ['un unicorno', '🦄'], ['una luna', '🌙🌕🌛🌜🌝🌚🌑🌒🌓🌔🌖🌗🌘'], ['il sole', '☀️🌞🌅'], ['un dinosauro', '🦕🦖'], ['un polpo', '🐙'], ['una banana', '🍌'], ['un bicchiere di vino', '🍷'], ['una faccina che ride', '😂🤣😄😆😅😁😃😀'], ['una faccina che piange', '😢😭🥲😿'], ['un\'ape', '🐝'], ['una corona', '👑'], ['una melanzana', '🍆'], ['un gelato', '🍦🍨🍧'], ['un ombrello', '☂️☔🌂⛱️'], ['un maiale', '🐷🐖🐽'], ['un treno', '🚂🚆🚄🚅🚇🚈🚞🚝🚊🚉']];
