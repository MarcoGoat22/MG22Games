// Parole da far indovinare: facili, medie, difficili. REBUS: parola | cartelli, dal più vago al più chiaro
const FACILI = 'pizza|gelato|cane|gatto|sole|luna|treno|aereo|calcio|pioggia|neve|vulcano|pesce|farfalla|castello|fantasma|robot|medico|cuoco|pirata|ombrello|bicicletta|chitarra|libro|scuola|ospedale|chiesa|compleanno|matrimonio|vacanza|spiaggia|montagna|latte|caffè|vino|birra|formaggio|cioccolato|carota|coniglio|cavallo|mucca|ape|ragno|balena|re|regina|bambino|nonna|poliziotto|ladro|chiave|letto|televisione|telefono|lettera|regalo|corona|arcobaleno|tempesta|campeggio|razzo|alieno|gelateria|orologio|candela|panettiere|pescatore|calzini|cappello|occhiali|pigiama'.split('|');
const MEDIE = 'pinguino|sirena|vampiro|mummia|unicorno|drago|cammello|squalo|elefante|canguro|zebra|pavone|lumaca|pipistrello|sottomarino|elicottero|ambulanza|mongolfiera|ascensore|semaforo|ferro da stiro|lavatrice|frigorifero|aspirapolvere|specchio|sauna|cascata|deserto|giungla|polo nord|terremoto|eclissi|trapianto|dentista|astronauta|chirurgo|giardiniere|postino|barbiere|sarta|arbitro|boxe|sci|tuffo|maratona|surf|scacchi|carnevale|Natale|Capodanno|San Valentino|Halloween|luna di miele|divorzio|gemelli|gravidanza|adolescenza|pensione|lotteria|debito|mutuo|mancia|sciopero|esame|laurea|cinema muto|discoteca|serenata|ninna nanna|fuochi d\'artificio|tiramisù|sushi|popcorn|spremuta|limonata|barbecue|uovo di Pasqua|Babbo Natale|Pinocchio|Cenerentola|Tarzan|Titanic|Dracula|King Kong|Cappuccetto Rosso|Robin Hood|Biancaneve|Cleopatra|Sherlock Holmes|Superman|Batman|Colosseo|Torre di Pisa|Tour Eiffel|Venezia|Egitto|Giappone'.split('|');
const DIFFICILI = 'nostalgia|gelosia|coraggio|segreto|bugia|promessa|imbarazzo|noia|fortuna|destino|sogno|incubo|insonnia|vertigini|solletico|starnuto|singhiozzo|eco|ombra|silenzio|gravità|velocità|infinito|democrazia|rivoluzione|preistoria|Medioevo|Rinascimento|evoluzione|inflazione|assicurazione|eredità|fusione|moda|dieta|digiuno|vegetariano|allergia|ipnosi|amnesia|telepatia|reincarnazione|oroscopo|superstizione|miraggio|labirinto|tesoro|naufragio|esilio|fuga|agguato|ricatto|tradimento|perdono|colpo di fulmine|anniversario|suocera|parrucca|tatuaggio|abbronzatura|eleganza|saldi|traffico|fuso orario|giro del mondo|gita scolastica|ultimo giorno di scuola|sala d\'attesa|cambio di stagione|fine del mondo|macchina del tempo|parola d\'ordine|pausa pranzo|notte in bianco|testa fra le nuvole|acqua in bocca|mani bucate|lupo di mare|gallina dalle uova d\'oro|ago nel pagliaio|goccia che fa traboccare il vaso'.split('|');
const CUORI = [['bacio|abbraccio|anello|matrimonio|rosa|cena fuori|divano|coperta|cioccolatini|passeggiata|mano nella mano|film sul divano|colazione a letto|San Valentino|cuscino|gelato in due|foto insieme|valigia|picnic|tramonto'.split('|')][0], ['appuntamento|primo bacio|luna di miele|convivenza|trasloco|messaggio della buonanotte|gelosia|sorpresa|anniversario|serenata|lettera d\'amore|ballo lento|fuga romantica|solletico|massaggio|cena a lume di candela|vacanza al mare|litigio|fare pace|russare'.split('|')][0], ['colpo di fulmine|nostalgia|promessa|complicità|farfalle nello stomaco|primo appuntamento andato male|conoscere i suoceri|piedi freddi sotto le coperte|chi spegne la luce|svegliarsi insieme|amore a distanza|parlare tutta la notte|segreto|perdono|invecchiare insieme|ultima fetta di torta|scegliere il film|dormire abbracciati|perdersi in macchina|fare la spesa insieme'.split('|')][0]];
const REBUS = `pizza|fork-knife,circle,cheese,fire
pompiere|briefcase,shield,drop,fire
vampiro|ghost,moon-stars,tooth,drop
Babbo Natale|user,snowflake,house,gift
pinguino|paw-print,snowflake,bird,prohibit,airplane-tilt
Titanic|film-slate,heart,snowflake,anchor
sirena|user,waves,gender-female,fish
Pinocchio|book-open,tree,arrows-out,chat-circle-dots
Dracula|book-open,castle-turret,moon-stars,tooth
gelato|fork-knife,snowflake,sun,ice-cream
zebra|paw-print,square,minus,horse
dentista|briefcase,first-aid-kit,smiley-nervous,tooth
Natale|calendar,snowflake,church,gift,tree
matrimonio|users,church,confetti,heart
luna di miele|airplane-tilt,bed,heart,moon-stars
vulcano|mountains,arrow-up,lightning,fire
pipistrello|paw-print,moon-stars,arrow-down,bird
sottomarino|car,arrow-down,waves,fish
pirata|user,boat,skull,coins
unicorno|paw-print,rainbow,star-four,horse
ambulanza|lightning,speaker-high,first-aid-kit,car
Cenerentola|book-open,broom,crown,clock,high-heel
Biancaneve|book-open,snowflake,user,skull,orange
Cappuccetto Rosso|book-open,tree,dog,baby,hoodie
Robin Hood|book-open,tree,target,coins,hand-heart
Superman|film-slate,shield,arrow-up,airplane-tilt,user
Sherlock Holmes|book-open,umbrella,magnifying-glass,detective
astronauta|briefcase,arrow-up,moon-stars,rocket
Egitto|globe-hemisphere-west,sun,triangle,cactus
Giappone|globe-hemisphere-west,fish,sword,flower
Venezia|map-pin,mask-happy,waves,boat
Colosseo|map-pin,clock-counter-clockwise,circle,sword
Tour Eiffel|map-pin,heart,arrows-out,triangle,lightbulb
Torre di Pisa|map-pin,buildings,arrow-right,arrow-down
arcobaleno|sun,cloud-rain,palette,rainbow
tempesta|cloud,wind,cloud-rain,lightning
eclissi|sun,circle,moon-stars,prohibit,eye
deserto|globe-hemisphere-west,sun,prohibit,drop
sauna|person-simple,house,drop,thermometer-hot
influenza|bed,drop,thermometer-hot,smiley-sad
insonnia|bed,clock,prohibit,moon-stars
incubo|bed,cloud,smiley-nervous,ghost
compleanno|baby,calendar,gift,cake
Capodanno|clock,confetti,arrow-right,calendar
Halloween|moon-stars,mask-happy,cookie,ghost
San Valentino|calendar,gift,heart,flower
laurea|book-open,hourglass,confetti,graduation-cap
pensione|user,clock-clockwise,prohibit,briefcase
ladro|moon-stars,house,person-simple-run,coins
detective|briefcase,eye,footprints,magnifying-glass
chirurgo|briefcase,knife,heart,first-aid-kit
giardiniere|briefcase,sun,scissors,plant
postino|briefcase,bicycle,house,envelope
cuoco|briefcase,fire,cooking-pot,fork-knife
barbiere|briefcase,user,arrow-down,scissors
sarta|briefcase,scissors,needle,dress
pescatore|briefcase,boat,clock,fish
agricoltore|briefcase,sun,plant,tractor
maratona|sneaker,arrows-out,drop,person-simple-run
sci|mountains,arrow-down,snowflake,person-simple-ski
tuffo|person-simple,arrow-down,waves,drop
picnic|sun,basket,tree,fork-knife
campeggio|tree,moon-stars,campfire,tent
barbecue|users,sun,fish,fire,fork-knife
spremuta|fork-knife,sun,hand-fist,drop,orange
miele|fork-knife,flower,bug-beetle,drop
vino|fork-knife,hourglass,drop,wine
sushi|globe-hemisphere-west,grains,prohibit,fire,fish
popcorn|film-slate,grains,fire,confetti
frigorifero|house,cube,snowflake,carrot
lavatrice|house,spiral,drop,t-shirt
aspirapolvere|house,wind,broom,speaker-high
ascensore|buildings,cube,arrow-up,arrow-down
mongolfiera|cloud,basket,fire,arrow-up,circle
elicottero|cloud,spiral,speaker-high,airplane-tilt
macchina del tempo|clock-counter-clockwise,clock-clockwise,gear,car
giro del mondo|calendar,airplane-tilt,spiral,globe-hemisphere-west
colpo di fulmine|eye,user,lightning,heart
testa fra le nuvole|user,brain,arrow-up,cloud
acqua in bocca|prohibit,chat-circle-dots,drop,smiley
mani bucate|coins,arrow-down,hand,circle
lupo di mare|boat,anchor,user,waves,dog
notte in bianco|bed,prohibit,eye,moon-stars
fuso orario|airplane-tilt,globe-hemisphere-west,arrow-right,clock
tesoro|map-trifold,magnifying-glass,arrow-down,coins
labirinto|wall,arrow-left,arrow-right,question
serenata|house,moon-stars,heart,guitar
ninna nanna|baby,bed,moon-stars,music-notes
gravidanza|gender-female,calendar,circle,baby
gemelli|baby,equals,baby
divorzio|users,house,gavel,heart-break
segreto|ear,chat-circle-dots,prohibit,lock-key
nostalgia|heart,cloud,clock-counter-clockwise,smiley-sad`.split('\n').map(r => { const [p, c] = r.split('|'); return { p, c: c.split(',') }; });
/* aggiunte del 31/12 */
FACILI.push(...`pane|torta|biscotto|mela|banana|fragola|limone|anguria|insalata|pasta|hamburger|patatine fritte|tè|acqua|cocktail|uovo|miele|zucchero|gallina|maiale|pecora|topo|lupo|orso|leone|tigre|scimmia|giraffa|serpente|rana|tartaruga|delfino|granchio|polpo|uccello|gufo|aquila|mosca|zanzara|formica|albero|fiore|rosa|foglia|fungo|cactus|erba|bosco|mare|fiume|lago|isola|deserto|stella|nuvola|vento|fulmine|tramonto|notte|estate|inverno|autunno|primavera|casa|porta|finestra|tavolo|sedia|divano|doccia|bagno|cucina|scala|lampada|orsacchiotto|bambola|palla|palloncino|macchina|autobus|moto|camion|nave|barca|stazione|aeroporto|albergo|ristorante|cinema|teatro|museo|banca|supermercato|farmacia|parco|zoo|circo|piscina|palestra|mercato|maestra|cantante|ballerina|calciatore|pilota|pittore|contadino|pompiere|infermiera|soldato|giudice|cameriere|pagliaccio|mago|strega|principessa|cavaliere|angelo|diavolo|nonno|mamma|papà|fratelli|amici|sposa|scarpe|maglietta|vestito|sciarpa|guanti|anello|borsa|valigia|zaino|matita|quaderno|computer|radio|macchina fotografica|soldi|spada|coltello|forbici|martello|sapone|spazzolino|medicina|musica|ballo|tennis|basket|pallavolo|nuoto|corsa|pesca|festa`.split('|'));
MEDIE.push(...`struzzo|fenicottero|coccodrillo|ippopotamo|rinoceronte|foca|medusa|stella marina|cavalluccio marino|scorpione|coccinella|bruco|riccio|volpe|castoro|panda|koala|lama|pappagallo|cigno|dinosauro|mammut|yeti|mostro di Loch Ness|gnomo|orco|fata|genio della lampada|gigante|zombi|lupo mannaro|centauro|Minotauro|cavallo di Troia|Zeus|gladiatore|faraone|piramide|sfinge|samurai|ninja|cowboy|vichingo|spia|detective|bagnino|idraulico|elettricista|falegname|meccanico|muratore|tassista|camionista|hostess|capitano|avvocato|giornalista|fotografo|regista|scienziato|inventore|veterinario|farmacista|parrucchiere|pizzaiolo|pasticcere|macellaio|fioraio|libraio|bibliotecario|archeologo|minatore|spazzino|babysitter|allenatore|portiere|tifoso|biliardo|bowling|golf|scherma|rugby|pattinaggio|snowboard|paracadute|alpinismo|immersione|equitazione|yoga|karate|tiro con l'arco|pallanuoto|corsa ad ostacoli|staffetta|Olimpiadi|medaglia d'oro|rigore|fuorigioco|semifreddo|panettone|lasagne|risotto|zuppa|frittata|frittelle|crostata|cannolo|cioccolata calda|granita|frullato|spumante|camomilla|aceto|peperoncino|pranzo di Natale|buffet|colazione a letto|cena in famiglia|cena di lavoro|microonde|forno|tostapane|ventilatore|termosifone|condizionatore|caminetto|materasso|sveglia|lampadario|tappeto|tenda|zerbino|campanello|serratura|cassaforte|allarme|citofono|telecomando|videogioco|cuffie|microfono|pianoforte|violino|batteria|tromba|orchestra|coro|concerto|karaoke|opera lirica|balletto|film dell'orrore|cartone animato|telegiornale|pubblicità|quiz televisivo|navigatore|metropolitana|funivia|traghetto|motoscafo|gommone|canoa|zattera|roulotte|trattore|carro attrezzi|autostrada|galleria|ponte|rotonda|parcheggio|benzinaio|multa|incidente|patente|passaporto|dogana|bagaglio|aereo in ritardo|cartolina|souvenir|crociera|safari|villaggio turistico|spiaggia affollata|castello di sabbia|ombrellone|costume da bagno|crema solare|onda|marea|scoglio|faro|porto|laguna|palude|ghiacciaio|valanga|iceberg|grotta|geyser|uragano|grandine|nebbia|siccità|alluvione|stella cadente|luna piena|sistema solare|buco nero|astronave|stazione spaziale|Marte|Parigi|Londra|New York|Roma|Napoli|Cina|India|Messico|Brasile|Australia|Alaska|Africa|Hollywood|Muraglia Cinese|Statua della Libertà|Grand Canyon|Vesuvio|Vaticano|la Bella e la Bestia|Aladino|Peter Pan|la Sirenetta|Raperonzolo|il gatto con gli stivali|Hansel e Gretel|i tre porcellini|Frankenstein|Indiana Jones|Romeo e Giulietta|Ulisse|Mosè|arca di Noè|Adamo ed Eva|Cupido|Befana|Epifania|Ferragosto|Pasqua|Carnevale di Venezia|festa a sorpresa|battesimo|funerale|matrimonio in spiaggia|addio al celibato|trasloco|cantiere|saldi|coda alla cassa|bancomat|rapina|prigione|evasione|processo|testimone|tesoro dei pirati|mappa|bussola|duello|guerra|pace|bandiera|elezioni|torneo|finale di Coppa|influenza|vaccino|gesso|occhiali da vista|apparecchio per i denti|mal di denti|mal di testa|mal di pancia|mal di mare|singhiozzo|parto|asilo|compiti a casa|gita|pagella|lavagna|bidello|biblioteca|laboratorio|esperimento|pozione`.split('|'));
DIFFICILI.push(...`amicizia|amore eterno|invidia|orgoglio|vergogna|pazienza|rabbia|tristezza|felicità|entusiasmo|sorpresa|paura del buio|panico|solitudine|libertà|giustizia|vendetta|tentazione|curiosità|pigrizia|fretta|ritardo|puntualità|attesa|memoria|intuizione|idea geniale|dubbio|decisione|errore|scusa|rimpianto|ricordo d'infanzia|speranza|illusione|disperazione|ambizione|successo|fallimento|rivincita|pareggio|sconfitta|record|sfida|scommessa|imbroglio|spionaggio|complotto|alibi|indizio|colpevole|innocente|confessione|ricompensa|punizione|obbedienza|ribellione|tregua|alleanza|diplomazia|monarchia|dittatura|elezione|tasse|burocrazia|fattura|stipendio|promozione|licenziamento|colloquio di lavoro|smart working|riunione inutile|pausa caffè|crisi economica|investimento|risparmio|sperpero|baratto|collezione|antiquariato|asta|plagio|censura|pettegolezzo|gossip|fake news|messaggio frainteso|password dimenticata|batteria scarica|nessun segnale|virus del computer|intelligenza artificiale|realtà virtuale|clonazione|energia solare|riciclaggio|inquinamento|riscaldamento globale|specie protetta|estinzione|migrazione|letargo|metamorfosi|catena alimentare|fotosintesi|fossile|scavo|glaciazione|Impero romano|crociate|caccia alle streghe|scoperta dell'America|sbarco sulla Luna|corsa all'oro|età dell'oro|leggenda metropolitana|maledizione|profezia|incantesimo|desiderio esaudito|patto col diavolo|vita dopo la morte|angelo custode|coscienza|tentazione notturna|sonnambulismo|dormiveglia|pisolino|sbadiglio contagioso|prurito|fame nervosa|abbuffata|digestione|indigestione|dieta fallita|allergia al polline|raffreddore|convalescenza|effetto collaterale|placebo|agopuntura|meditazione|telecinesi|sesto senso|déjà-vu|coincidenza|incontro casuale|amore a prima vista|amore non corrisposto|triangolo amoroso|matrimonio combinato|crisi di mezza età|ringiovanire|chirurgia estetica|mascherarsi|doppia vita|identità segreta|sosia|gemello cattivo|autoritratto|capolavoro|ispirazione|improvvisazione|applauso|fischi del pubblico|standing ovation|colpo di scena|lieto fine|finale aperto|dietro le quinte|effetti speciali|doppiaggio|cabaret|satira|barzelletta|gioco di parole|scioglilingua|dialetto|traduzione|lingua morta|parola proibita|silenzio imbarazzante|elefante nella stanza|cane che si morde la coda|mosca al naso|pesce fuor d'acqua|lacrime di coccodrillo|sangue freddo|cuore di pietra|testa dura|occhio per occhio|mettere le mani avanti|avere le ali ai piedi|perdere la bussola|toccare ferro|gettare la spugna|rompere il ghiaccio|prendere fischi per fiaschi|costare un occhio della testa|avere il pollice verde|dormire come un sasso|piovere sul bagnato|andare a gonfie vele|cadere dalle nuvole|essere al settimo cielo|fare il ponte|spezzare una lancia|non vedere l'ora|sbarcare il lunario|chiudere un occhio|fare orecchie da mercante|avere le mani in pasta|mettere il carro davanti ai buoi|cercare il pelo nell'uovo|prendere due piccioni con una fava|gallo nel pollaio|castelli in aria|pecora nera|topo di biblioteca|vita da cani|occhi di gatto|braccio destro|quarta dimensione|terzo incomodo|ultima spiaggia|settimana bianca|venerdì diciassette|primo giorno di lavoro|ora legale|anno bisestile|numero fortunato|biglietto vincente|carta igienica finita|porta chiusa con le chiavi dentro|valigia persa|treno perso|ospite inatteso|vicino rumoroso|regalo riciclato`.split('|'));
CUORI[0].push(...`fiori|lettera|dolce|torta di nozze|candele|letto|colazione|gita al mare|passeggiata nel bosco|cinema|popcorn|ballo|musica|bicicletta in due|tenda|falò|stelle|luna|pioggia sotto l'ombrello|gelateria|pizza|ristorante|vino|brindisi|regalo|sorriso|occhi|capelli|profumo|pigiama|doccia|vasca da bagno|piedi freddi|casa|chiavi di casa|gatto in comune|cane|bambini|compleanno|Natale insieme|Capodanno|viaggio in aereo|treno|spiaggia|neve|montagna|telefono|messaggio|foto|canzone|libro sul comodino|spesa|cucina|piatti|lavatrice|televisione|coccole|carezza|sciarpa|cuore`.split('|'));
CUORI[1].push(...`proposta di matrimonio|abito da sposa|testimoni|bouquet|viaggio di nozze|bacio sotto la pioggia|bacio rubato|bacio della buonanotte|bacio al cinema|colpo di telefono|chiamata infinita|rosa rossa|cena bruciata|cucinare in due|corso di ballo|karaoke in due|selfie allo specchio|foto brutta|album dei ricordi|biglietto sul frigo|soprannome|scommessa|gioco da tavolo|rivincita|picnic sotto la pioggia|bagno di notte|tramonto sul mare|alba|stella cadente|camera d'albergo|campeggio|valigia troppo piena|treno perso|traffico in vacanza|navigatore sbagliato|coperta rubata|sveglia presto|domenica a letto|maratona di serie|divano troppo piccolo|montare un armadio|dipingere casa|adottare un gatto|orto sul balcone|spesa del sabato|dividere il conto|dolce in due|un solo cucchiaino|festa a sorpresa|regalo sbagliato|cena dai suoceri|amici in comune|influenza in due|minestrina|massaggio ai piedi|pace dopo il litigio|broncio|scuse|mano sulla schiena|abbraccio da dietro`.split('|'));
CUORI[2].push(...`fidarsi|aspettarsi|mancarsi|desiderarsi|timidezza|imbarazzo del primo appuntamento|la prima impressione|la prima litigata|la nostra canzone|il nostro posto|finire le frasi dell'altro|capirsi con uno sguardo|ridere fino alle lacrime|un silenzio comodo|tenersi il broncio|avere sempre ragione|chiedere scusa per primo|dire ti amo|dirlo troppo presto|un segreto da custodire|la password del cuore|dividere le spese|dividere i cassetti|dividere l'ultima patatina|una bugia gentile|il regalo che non piaceva|far finta di dormire|parlare nel sonno|russare in due|rubare la felpa|le chiavi di casa sua|conoscere gli amici|la foto sul telefono|il messaggio delle tre di notte|l'ultimo saluto al treno|contare i giorni|tornare a casa|casa è dove sei tu|una promessa da mantenere|fare progetti|invecchiare sul divano|innamorarsi ogni giorno|amici prima che amanti|destino o fortuna|anime gemelle|gli opposti si attraggono|la dolce metà|due cuori e una capanna|chimica|un'intesa perfetta|un sogno in due|la routine|rompere la routine|una pazzia per amore|perdersi e ritrovarsi|gelosia per gioco|coraggio di dichiararsi|colazione portata a letto|litigare per il telecomando|dire la stessa cosa insieme`.split('|'));
REBUS.push(...`cane|paw-print,house,bone,dog
gatto|paw-print,house,fish,cat
coniglio|paw-print,sneaker,carrot,rabbit
squalo|paw-print,waves,smiley-nervous,tooth,fish
elefante|paw-print,arrows-out,brain,ear
canguro|paw-print,globe-hemisphere-west,arrow-up,baby,briefcase
struzzo|paw-print,bird,prohibit,airplane-tilt,person-simple-run
gufo|paw-print,moon-stars,eye,bird
fenicottero|paw-print,waves,bird,footprints,orange
lumaca|paw-print,clock,spiral,house
tartaruga|paw-print,shield,house,clock,person-simple-walk
ape|bug-beetle,flower,lightning,crown
ragno|bug-beetle,house,smiley-nervous,needle
farfalla|bug-beetle,palette,flower,butterfly
zanzara|bug-beetle,moon-stars,ear,drop
cammello|paw-print,sun,mountains,cactus,drop
orso polare|paw-print,snowflake,fish,circle
lupo|paw-print,tree,moon-stars,speaker-high,dog
dinosauro|paw-print,clock-counter-clockwise,arrows-out,tooth,bone
drago|book-open,castle-turret,arrow-up,fire
serpente|paw-print,arrows-out,prohibit,footprints,spiral
torta|fork-knife,grains,baby,cake
pane|fork-knife,grains,clock,fire
pasta al forno|fork-knife,grains,cheese,fire
hamburger|fork-knife,circle,cheese,leaf,campfire
toast|fork-knife,square,cheese,fire
limonata|drop,sun,snowflake,smiley-wink,orange
birra|drop,grains,users,soccer-ball,wine
caffè|drop,sun,fire,clock,eye
cioccolata calda|drop,snowflake,fire,cookie,heart
insalata|fork-knife,prohibit,fire,leaf,carrot
fonduta|fork-knife,mountains,users,fire,cheese
granita|fork-knife,sun,drop,snowflake,orange
uovo di Pasqua|calendar,church,circle,gift,rabbit
Pasqua|calendar,church,rabbit,gift,peace
Carnevale|calendar,confetti,users-three,mask-happy
Ferragosto|calendar,sun,waves,fire,prohibit,briefcase
Epifania|calendar,moon-stars,broom,gift
festa a sorpresa|confetti,lock-key,smiley-nervous,cake,users-three
luna park|users-three,star-four,spiral,arrow-up,confetti
circo|tent,horse,mask-happy,users-three
teatro|house,users-three,mask-happy,speaker-high
concerto|users-three,moon-stars,speaker-high,guitar
discoteca|moon-stars,users-three,lightbulb,music-notes
karaoke|smiley-wink,television-simple,speaker-high,music-notes
biblioteca|house,prohibit,speaker-high,book-open
scuola|house,baby,clock,pencil-simple,book-open
ospedale|house,bed,heart,first-aid-kit
chiesa|house,music-notes,hands-praying,church
prigione|house,wall,gavel,lock-key
castello|house,crown,shield,castle-turret
albergo|house,airplane-tilt,moon-stars,bed
ristorante|house,cooking-pot,coins,fork-knife
supermercato|house,carrot,coins,shopping-cart
farmacia|house,coins,plus,first-aid-kit
palestra|house,drop,clock,barbell
stadio|house,users-three,speaker-high,soccer-ball
zoo|users,lock-key,tree,paw-print
acquario|house,cube,waves,fish
museo|house,clock-counter-clockwise,eye,palette
banca|house,lock-key,cube,coins
faro|house,boat,waves,moon-stars,lightbulb
isola deserta|waves,circle,prohibit,users,tree
spiaggia|sun,umbrella,person-simple-swim,waves
polo nord|globe-hemisphere-west,arrow-up,snowflake,thermometer-hot,prohibit
giungla|globe-hemisphere-west,cloud-rain,paw-print,tree
Africa|globe-hemisphere-west,sun,grains,paw-print,tree
Australia|globe-hemisphere-west,arrow-down,sun,waves,rabbit
Napoli|map-pin,mountains,fire,waves,fork-knife
Roma|map-pin,church,sword,castle-turret,clock-counter-clockwise
Londra|map-pin,crown,cloud-rain,clock,umbrella
New York|map-pin,buildings,coins,arrows-out,crown
Hollywood|map-pin,star-four,mountains,film-slate
safari|sun,car,eye,paw-print
crociera|calendar,sun,bed,waves,boat
naufragio|waves,lightning,boat,arrow-down
immersione|person-simple-swim,arrow-down,waves,fish
surf|sun,person-simple,arrow-up,waves
nuoto|waves,arrow-right,drop,person-simple-swim
tennis|circle,minus,hand,trophy
basket|soccer-ball,arrow-up,circle,basket
calcio|users-three,sneaker,flag-checkered,soccer-ball
ciclismo|mountains,trophy,drop,bicycle
Formula 1|clock,trophy,car,flag-checkered
boxe|circle,square,hammer,hand-fist
scherma|users,mask-happy,shield,sword
sollevamento pesi|arrow-up,drop,hand-fist,barbell
tiro con l'arco|eye,arrow-right,feather,target
equitazione|person-simple,arrow-up,trophy,horse
scacchi|users,brain,square,crown,horse
sfida a duello|users,clock,arrow-left,arrow-right,sword
gara di torte|users,trophy,cooking-pot,cake
pallone|circle,person-simple-throw,sneaker,soccer-ball
nascondino|baby,eye,prohibit,magnifying-glass,tree
caccia al tesoro|users,map-trifold,question,magnifying-glass,diamond
medico|briefcase,house,ear,heart,first-aid-kit
re|user,castle-turret,sword,crown
regina|castle-turret,dress,gender-female,crown
principessa|castle-turret,baby,gender-female,dress,crown
cavaliere|user,castle-turret,shield,sword,horse
strega|user,moon-stars,cooking-pot,cat,broom
mago|user,rabbit,smiley-wink,star-four
fantasma|castle-turret,moon-stars,smiley-nervous,ghost
robot|gear,lightning,user,cpu
alieno|rocket,globe-hemisphere-west,question,alien
extraterrestre innamorato|rocket,heart,smiley,alien
angelo|user,cloud,arrow-up,feather
diavolo|user,arrow-down,smiley-angry,fire
giudice|briefcase,book-open,user,gavel
soldato|briefcase,footprints,shield,sword
muratore|briefcase,buildings,hammer,wall
falegname|briefcase,tree,house,hammer
meccanico|briefcase,drop,gear,car
pilota|briefcase,cloud,arrow-up,airplane-tilt
tassista|briefcase,map-pin,coins,car
fioraio|briefcase,heart,coins,flower
pasticcere|briefcase,cooking-pot,cookie,cake
gelataio|briefcase,sun,coins,ice-cream
pittore|briefcase,eye,square,palette
cantante|briefcase,star-four,users-three,music-notes
ballerina|briefcase,music-notes,footprints,dress
fotografo|briefcase,smiley,lightning,eye
bagnino|briefcase,sun,eye,person-simple-swim
astronomo|briefcase,moon-stars,magnifying-glass,star-four
archeologo|briefcase,arrow-down,clock-counter-clockwise,bone
maestra|briefcase,gender-female,baby,book-open
babysitter|briefcase,clock,house,coins,baby
veterinario|briefcase,first-aid-kit,heart,paw-print
minatore|briefcase,mountains,arrow-down,lightbulb,diamond
libraio|briefcase,coins,house,book-open
allenatore|briefcase,speaker-high,users-three,soccer-ball
spia|briefcase,footprints,lock-key,eye
inventore|briefcase,brain,gear,lightbulb
scrittore|briefcase,brain,pencil-simple,book-open
pugile|briefcase,smiley-angry,tooth,hand-fist
cenone|calendar,clock,wine,users-three,fork-knife
brindisi|users,confetti,arrow-up,wine
cena a lume di candela|users,heart,moon-stars,fire,fork-knife
primo appuntamento|users,question,heart,clock,flower
proposta di matrimonio|users,smiley-nervous,question,heart,diamond
anniversario|users,calendar,heart,cake
lettera d'amore|pencil-simple,heart,envelope
bacio|users,arrows-in,heart,smiley
abbraccio|users,arrows-in,hand-heart
litigio|users,speaker-high,lightning,smiley-angry
fare pace|users,smiley-angry,arrow-right,hand-heart,peace
gelosia|users,eye,heart,smiley-angry
amore a distanza|heart,map-pin,arrow-left,arrow-right,airplane-tilt
cuore infranto|user,smiley-sad,lightning,heart-break
convivenza|users,cube,heart,house
trasloco|house,arrow-right,cube,house
suocera|heart,user,gender-female,house,smiley-nervous
nonna|user,gender-female,clock-clockwise,cooking-pot,heart
gravidanza gemellare|gender-female,circle,baby,baby
divano|house,television-simple,smiley,bed
sveglia|moon-stars,arrow-right,sun,speaker-high,clock
doccia|house,arrow-down,cloud-rain,drop
caminetto|house,snowflake,tree,fire
camino di Babbo Natale|house,arrow-down,gift,fire
lampada|house,moon-stars,lightning,lightbulb
televisione|house,eye,film-slate,television-simple
telefono|user,hand,ear,chat-circle-dots
computer|briefcase,square,lightning,cpu
password|cpu,question,pencil-simple,lock-key
ombrello rotto|cloud-rain,wind,smiley-angry,umbrella
incendio|house,speaker-high,smiley-nervous,fire
terremoto|globe-hemisphere-west,arrow-left,arrow-right,lightning,house
valanga|speaker-high,mountains,arrow-down,snowflake
cascata|mountains,arrow-down,waves,drop
fiume|mountains,arrow-right,fish,waves
tramonto|clock,palette,arrow-down,sun
alba|clock,eye,arrow-up,sun
notte|clock,bed,prohibit,sun,moon-stars
estate|calendar,sun,waves,ice-cream
inverno|calendar,snowflake,hoodie,thermometer-hot
autunno|calendar,cloud-rain,arrow-down,leaf
primavera|calendar,plant,sun,flower
stella cadente|moon-stars,arrow-down,heart,star-four
fortuna|coins,hand,leaf,star-four
superstizione|prohibit,broom,smiley-nervous,cat
oroscopo|calendar,question,heart,star-four
segreto di famiglia|users-three,house,prohibit,lock-key
idea|user,brain,arrow-up,lightbulb
silenzio|prohibit,speaker-high,chat-circle-dots
eco|mountains,speaker-high,arrow-left,speaker-high
velocità|clock,arrow-right,wind,lightning
attesa|person-simple,question,clock,hourglass
fame|clock,smiley-sad,circle,fork-knife
sete|sun,cactus,smiley-sad,drop
sonno|clock,arrow-down,eye,bed
mal di denti|smiley-sad,hand,lightning,tooth
raffreddore|snowflake,drop,smiley-sad,thermometer-hot
paura del buio|bed,lightbulb,prohibit,smiley-nervous
vertigini|buildings,arrow-up,spiral,smiley-nervous
mal di mare|boat,waves,spiral,smiley-sad
rapina in banca|mask-happy,coins,lightning,house,person-simple-run
evasione|wall,moon-stars,lock-open,person-simple-run
processo|users-three,question,book-open,gavel
sciopero|briefcase,prohibit,users-three,speaker-high
saldi|calendar,coins,arrow-down,dress,shopping-cart
mancia|fork-knife,hand,smiley,coins
eredità|house,skull,arrow-right,coins
multa|car,clock,envelope,coins
parcheggio|car,clock,question,map-pin
lotteria|question,star-four,smiley,coins
compiti a casa|baby,house,clock,pencil-simple
spazzatura|house,arrow-down,prohibit,basket
bucato|house,basket,drop,sun,t-shirt
trapianto di cuore|bed,scissors,arrow-right,heart,first-aid-kit
letargo|paw-print,snowflake,clock,bed
estinzione|paw-print,clock-counter-clockwise,prohibit,bone
evoluzione|fish,arrow-right,paw-print,arrow-right,user
invenzione della ruota|clock-counter-clockwise,lightbulb,circle,gear
scoperta dell'America|boat,arrow-left,clock-counter-clockwise,globe-hemisphere-west
sbarco sulla Luna|rocket,footprints,flag-checkered,moon-stars
pace nel mondo|sword,prohibit,globe-hemisphere-west,peace
guerra|users-three,fire,smiley-angry,sword
arca di Noè|cloud-rain,waves,paw-print,paw-print,boat
Adamo ed Eva|book-open,gender-male,gender-female,leaf,tree
Romeo e Giulietta|book-open,house,heart,skull,users
il gatto con gli stivali|book-open,crown,sword,sneaker,cat
i tre porcellini|book-open,house,wind,paw-print,paw-print,paw-print
la Sirenetta|book-open,crown,waves,heart,fish
Aladino|book-open,lightbulb,ghost,smiley-wink,star-four
Peter Pan|book-open,baby,airplane-tilt,clock,prohibit
la Bella e la Bestia|book-open,flower,castle-turret,heart,paw-print
Frankenstein|book-open,lightning,skull,needle,user
Batman|film-slate,moon-stars,car,buildings,mask-happy
King Kong|film-slate,buildings,arrow-up,heart,paw-print
E.T.|film-slate,baby,bicycle,house,alien
Lo squalo|film-slate,sun,smiley-nervous,waves,fish
Jurassic Park|film-slate,tree,car,bone,paw-print
Cupido|baby,cloud,target,heart
genio della lampada|lightbulb,cloud,user,star-four
gallina dalle uova d'oro|book-open,bird,circle,coins
topo di biblioteca|house,book-open,book-open,paw-print
cuore di pietra|user,heart,wall
testa dura|user,brain,wall
castelli in aria|brain,cloud,castle-turret
rompere il ghiaccio|users,hammer,snowflake,chat-circle-dots
lacrime di coccodrillo|smiley-sad,drop,mask-happy,paw-print
pollice verde|hand,leaf,plant
pesce fuor d'acqua|prohibit,waves,smiley-nervous,fish
occhio per occhio|eye,arrow-right,equals,eye
ali ai piedi|sneaker,wind,feather,bird
settimo cielo|cloud,cloud,cloud,arrow-up,smiley
fare il ponte|calendar,prohibit,briefcase,airplane-tilt
dormire come un sasso|bed,moon-stars,wall`.split('\n').map(r => { const [p, c] = r.split('|'); return { p, c: c.split(',') }; }));
