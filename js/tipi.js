// Di che tipo è ogni gioco (gruppetti e filtri) e, per il torneo, dove ogni gioco in due segna le vittorie e quali modalità sono in sfida.
// Un gioco nuovo va aggiunto qui: il primo tipo decide il gruppetto, gli altri valgono per i filtri.
const TIPI = [['conoscersi', 'Per conoscersi'], ['classifiche', 'Classifiche'], ['parole', 'Parole'], ['bluff', 'Bluff'], ['ridere', 'Da ridere'], ['mimo', 'Disegno e mimo'], ['quiz', 'Quiz'], ['logica', 'Logica e indizi'], ['memoria', 'Memoria'], ['storie', 'Storie e scelte'], ['tavolo', 'Da tavolo'], ['carte', 'Carte e dadi'], ['mano', 'Riflessi'], ['sport', 'Sport']];
const TIPO = Object.fromEntries(`
lucine conoscersi
siepi tavolo
bugia bluff ridere
parola parole bluff ridere
dogana bluff
idem conoscersi parole
dadi bluff carte
caso logica bluff
atterraggio tavolo carte
asta bluff
apnea logica carte
maschera bluff carte
ciak ridere mimo storie
tetti logica bluff
tipo logica
colori parole conoscersi
mani mano
dimostralo parole bluff quiz
cactus bluff
trulli tavolo
quadrifoglio parole
pallina carte bluff ridere
matrioske tavolo memoria
naso carte logica
vasca tavolo logica
spie parole
bigliettini bluff carte
cartelli parole mimo
bazar carte tavolo
gomme tavolo
frittella tavolo
chideidue conoscersi
cinquina carte
coperta tavolo
cassaforte logica
calzini tavolo
quattromani mano
fagioli tavolo
mossedite tavolo
pupazzo parole
zitti carte conoscersi
dovelho tavolo memoria
pecorelle tavolo
direfare conoscersi ridere
nanna carte
tavolareale tavolo carte
nomicose parole quiz
dominoavana tavolo carte
tristris tavolo
cinquevette carte
saltostagno tavolo
achepiano conoscersi classifiche
fazzoletto tavolo
grandecosi bluff carte
annodati mano ridere
puntapiedi mano ridere
romanzo ridere parole storie
ultimocioccolatino tavolo
tiravento tavolo
infronte ridere mimo
capolavoro mimo memoria
sichef mano ridere
borghiecolline tavolo
incarrozza tavolo carte
classificabuio classifiche conoscersi
iltram conoscersi storie
quantisoldi conoscersi
tieniscambia classifiche conoscersi
chivincerebbe classifiche ridere
iltorneo classifiche
infasce classifiche conoscersi
finchenoncedi conoscersi ridere
sullorlo quiz classifiche
doppioni parole quiz
stessaparola parole conoscersi
triscategorie quiz parole
lapiulunga parole quiz
acquafuochino parole logica
ventidomande quiz logica
regolasegreta logica bluff
catenaregole parole
dipiudimeno quiz
ilpiuvicino quiz
verainventata quiz bluff ridere
loghiamemoria mimo memoria
chisono quiz
alchimia2 logica ridere
passwordimpossibile ridere logica parole
identikit mimo memoria
telefonoassurdo ridere mimo
restooscappo conoscersi ridere
bandierine conoscersi ridere
schiena mimo
nonsidice parole
dito conoscersi ridere
passo carte bluff
frasi ridere carte
palio carte ridere
regalo bluff carte ridere
sogni parole carte
avaria bluff
occhio quiz carte
falsario mimo bluff
dichiarare bluff carte
alibi bluff ridere storie
lupo bluff
gregge conoscersi ridere
bottiglia parole
tinta parole
gatto bluff parole
sintonia conoscersi parole
moka parole mano ridere
acqua parole
telefono mimo ridere
cappello mimo parole
dizionario bluff parole
scarabocchio mimo parole
incognito parole
vadoafondo quiz parole
pastina parole
centra parole logica
linea logica
sumisura logica memoria
cuscino logica
maioliche logica
ricamo logica
spritz logica
nove logica
fortuna logica
fila logica
battelli logica
martorana logica
goat mano sport
rete mano sport
palleggi mano sport
minigolf sport
bowling sport
gesso sport
freccette sport
biliardino mano sport
ping mano sport
disco mano sport
tappi sport
bocce sport
curling sport
undici quiz sport
arrivi quiz sport
chie quiz sport
incroci quiz sport
spogliatoio quiz sport
ragnatele quiz sport
primadopo quiz
cheanno quiz
incrociati quiz
dovesta quiz
chepaese quiz
piugrande quiz
tascabile logica
palazzo logica
porta logica
torna logica bluff
testimone memoria logica
lettere logica parole
udienza storie logica
altrariva storie bluff
sonoio storie bluff
pazienza carte
panettone carte
sbanca carte
settebello carte
gusto carte
pinella carte
cucu carte bluff
scala carte
gomitoli logica
vulcano mano
gallina mano
orto mano
tovaglia mano logica
ghiaccio mano
fette mano
pila mano
virtuale carte sport
ruota carte
sindaco storie
gattolancio mano
luminarie mano
briciole mano
mokainfinita mano
trasloco logica mano
allasbarra storie ridere parole
serenissimo storie
`.trim().split('\n').map(r => { const [i, ...t] = r.split(' '); return [i, t]; }));
// gioco: [voce in cui salva, modalità in sfida (0: tutte)]. Chi manca si gioca solo in squadra e nel torneo non entra.
const GARE = {
    bugia: ["bugia", 0],
    siepi: ["siepi", 0],
    parola: ["infilata", 0],
    idem: ["idem", {"leggo": "Ti leggo nel pensiero"}],
    caso: ["caso", {"sfida": "Interrogatorio"}],
    dadi: ["dadi", 0],
    dogana: ["dogana", {"sfida": "Contrabbandieri", "mancia": "Con la mancia"}],
    asta: ["asta", {"tratta": "Trattativa", "asta": "Asta dal vivo"}],
    apnea: ["apnea", {"perle": "Perle e squali"}],
    atterraggio: ["atterraggio", {"corsa": "Corsa alla pista"}],
    maschera: ["maschera", {"ballo": "Ballo in maschera", "lunga": "Tre maschere"}],
    tetti: ["tetti", {"ruoli": "Guardia e ladro", "astuzie": "Con le astuzie"}],
    tipo: ["chetipo", {"carattere": "Che tipo è?"}],
    ciak: ["ciak", {"equivoci": "Rubascena"}],
    colori: ["colori", {"occhio": "Occhio fino"}],
    dimostralo: ["dimostralo", {"asta": "Rilancio", "buio": "Al buio", "ping": "Botta e risposta"}],
    cactus: ["cactus", {"classica": "Classica", "vivaio": "Col girasole", "domande": "Domande spinose"}],
    mani: ["giulemani", {"uguale": "Quello uguale", "campana": "Sotto la campana"}],
    trulli: ["trulli", {"classica": "Classica", "personaggi": "Gente del paese", "lampo": "Lampo"}],
    pallina: ["pallina", {"classica": "Classica", "semplice": "Solo gelato", "assaggio": "Ti fidi?"}],
    matrioske: ["matrioske", {"tris": "Tris", "quattro": "Quattro in fila", "lampo": "Lampo"}],
    bigliettini: ["biglietti", {"classica": "Lezione normale", "sorpresa": "Verifica a sorpresa", "lampo": "Ricreazione"}],
    vasca: ["vasca", {"classica": "Classica", "raffica": "Raffica", "speciali": "Rubinetti aperti"}],
    cartelli: ["cartelli", {"gara": "Gara di rebus"}],
    gomme: ["gomme", {"classica": "Classica", "giro": "Sottosopra", "pepe": "Peperoncino", "cinque": "Cinque in fila"}],
    frittella: ["frittella", {"classica": "Piastra grande", "veloce": "Piastra piccola", "grate": "Con le grate", "meno": "A dieta"}],
    bazar: ["bazar", {"classica": "Tre mercati", "corto": "Un giro solo", "febbre": "Prezzi pazzi"}],
    chideidue: ["chideidue", {"conosci": "Quanto mi conosci", "pre": "Che cosa preferisce"}],
    coperta: ["coperta", {"classica": "Coperta grande", "piccola": "Copertina", "aiuto": "Barattolo pieno"}],
    cassaforte: ["cassaforte", {"gemme": "Gemme", "numeri": "Numeri", "parola": "Parola segreta"}],
    cinquina: ["cinquina", {"classica": "Partita intera", "veloce": "Solo combinazioni", "ladri": "Ladri di dadi"}],
    calzini: ["calzini", {"classica": "Classica", "quadrati": "Anche a quadrato", "occhio": "Occhio!"}],
    fagioli: ["fagioli", {"classica": "Classica", "svelta": "Svelta", "oro": "Fagioli d'oro"}],
    mossedite: ["mosse", {"classica": "Classica", "piccola": "Tè per due", "vento": "Vento di primavera"}],
    quattromani: ["quattromani", {"sfida": "Uno contro uno", "lunga": "Sfida lunga"}],
    pupazzo: ["sciolga", {"duello": "Un pupazzo in due", "due": "Un pupazzo a testa", "scrivi": "Parole vostre"}],
    dovelho: ["dovelho", {"classica": "Classica", "grande": "Soffitta piena", "trasloco": "Trasloco"}],
    pecorelle: ["pecorelle", {"classica": "Classica", "piccola": "Prato piccolo", "bosco": "Vicino al bosco"}],
    zitti: ["zitti", {"orologio": "Orologio in testa"}],
    direfare: ["direfare", {"classica": "Come in cortile", "sorpresa": "Carta dorata", "assaggio": "Un assaggio"}],
    tavolareale: ["tavolareale", {"corsa": "Tre pedine", "classica": "Classica", "tre": "Ai tre punti"}],
    nomicose: ["nomicose", {"classica": "Classica", "lampo": "Compito a sorpresa", "strane": "Caselle strane"}],
    nanna: ["nanna", {"classica": "Classica", "stesso": "Stesso palazzo", "dodici": "Palazzo alto"}],
    dominoavana: ["dominoavana", {"classica": "Classica", "cinque": "I cinque", "scoperte": "Tessere in tavola"}],
    cinquevette: ["cinquevette", {"breve": "Gita di un giorno", "classica": "Cinque vette", "meteo": "Tempo da lupi"}],
    saltostagno: ["saltostagno", {"pozza": "Pozzanghera", "classica": "Dama classica"}],
    tristris: ["tristris", {"classica": "Classica", "conta": "Conta i riquadri", "svelta": "Primo riquadro"}],
    achepiano: ["achepiano", {"conosci": "Quanto mi conosci?"}],
    grandecosi: ["grandecosi", {"lesta": "Mercatino", "classica": "Banco grande", "libera": "Pesca libera"}],
    annodati: ["annodati", {"sfida": "Chi molla perde", "abbraccio": "Braccia incrociate"}],
    fazzoletto: ["fazzoletto", {"breve": "Orticello", "classica": "Podere"}],
    puntapiedi: ["in-punta-di-piedi", {"sfida": "Chi arriva prima", "spuntino": "Spuntino di mezzanotte"}],
    ultimocioccolatino: ["ultimo-cioccolatino", {"classica": "La scatola perfetta", "breve": "Assaggio", "libera": "Scatola libera"}],
    tiravento: ["tira-vento", {"classica": "Mulino classico", "rapida": "Brezza", "vento": "Raffiche"}],
    romanzo: ["romanzo-quattro-mani", {"parole": "Parole a sorpresa", "conosco": "Ti conosco"}],
    infronte: ["in-fronte", {"racconta": "Racconta", "mima": "Mima", "rumori": "Rumori", "chi": "Chi sono?"}],
    sichef: ["si-chef", {"gara": "Chef contro chef"}],
    borghiecolline: ["borghi-e-colline", {"classica": "Tutta la valle", "breve": "Gita fuori porta", "mano": "Tre in mano"}],
    capolavoro: ["capolavoro", {"memoria": "A memoria", "buio": "A luci spente"}],
    incarrozza: ["in-carrozza", {"classica": "Giro d'Italia", "breve": "Regionale", "scoperti": "Biglietti sul tavolo"}],
    iltram: ["iltram", {"indovina": "Che cosa hai fatto?"}],
    quantisoldi: ["quantisoldi", {"indovina": "Quanto costi?"}],
    classificabuio: ["classificabuio", {"indovina": "Indovina la mia"}],
    tieniscambia: ["tieniscambia", {"indovina": "Indovina i timbri"}],
    iltorneo: ["iltorneo", {"pronostico": "Il pronostico"}],
    infasce: ["infasce", {"indovina": "Rifai la mia"}],
    chivincerebbe: ["chivincerebbe", {"arringa": "Convincimi", "indovina": "Su chi hai puntato?"}],
    finchenoncedi: ["finchenoncedi", {"indovina": "A che punto cede?", "banco": "La valigetta"}],
    doppioni: ["doppioni", {"sfida": "Mai uguali"}],
    sullorlo: ["sullorlo", {"sfida": "Uno contro uno"}],
    triscategorie: ["triscategorie", {"tris": "Tris classico", "furto": "Con i furti"}],
    ventidomande: ["ventidomande", 0],
    acquafuochino: ["acquafuochino", {"sfida": "Una parola a testa", "segreta": "La mia parola"}],
    lapiulunga: ["lapiulunga", {"sfida": "Il più lungo vince"}],
    regolasegreta: ["regolasegreta", {"porta": "Uno alla porta"}],
    ilpiuvicino: ["ilpiuvicino", {"sfida": "Chi ci va più vicino"}],
    dipiudimeno: ["dipiudimeno", {"incassa": "Incassa o rischia", "duello": "Faccia a faccia"}],
    catenaregole: ["catenaregole", {"sfida": "Tre biglietti"}],
    verainventata: ["verainventata", {"racconta": "A chi la racconti", "duello": "Telefono in mezzo"}],
    alchimia2: ["alchimia2", {"gara": "Chi scopre di più"}],
    chisono: ["chisono", {"sfida": "Uno a testa", "prima": "Chi lo dice prima"}],
    loghiamemoria: ["loghiamemoria", {"sfida": "Stesso logo per due"}],
    passwordimpossibile: ["passwordimpossibile", {"dispetto": "Te la rifilo io", "gara": "Chi va più lontano"}],
    restooscappo: ["restooscappo", {"indovina": "Mi conosci?", "rovina": "Rovinami l'appuntamento"}],
    telefonoassurdo: ["telefonoassurdo", {"televendita": "La televendita"}],
    identikit: ["identikit", {"memoria": "Chi ha più occhio"}],
    bandierine: ["bandierine", {"indovina": "Indovina il mio voto"}],
};
if (typeof module !== 'undefined') module.exports = { TIPI, TIPO, GARE };
