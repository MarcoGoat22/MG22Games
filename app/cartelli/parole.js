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
