// La Forchetta di Claude: contenuti del gioco (cucine, piatti, arredo, luoghi).
// Le vie di Pescara, Montesilvano, Sulmona e Villalago esistono davvero; gli annunci sono inventati.
(function (G) {
'use strict';

const TIPI = {
  trattoria: { folla: 0.85, nome: 'Trattoria abruzzese', breve: 'Trattoria', colore: '#A8482F', tema: 'rustico', pesi: [1.25, .35, .7, 1.4], frase: 'Chitarra, pallotte e il sugo che borbotta.' },
  bar:       { folla: 1.75, nome: 'Bar e caffetteria', breve: 'Bar', colore: '#8A5A34', tema: 'bistrot', pesi: [.9, 1.3, 1.5, .5], frase: 'Caffè, chiacchiere e l’aperitivo delle sei.' },
  pizzeria:  { folla: 1.05, nome: 'Pizzeria', breve: 'Pizzeria', colore: '#C4552D', tema: 'retro', pesi: [.8, .4, .9, 1.7], frase: 'Il forno acceso e la fila il sabato sera.' },
  sushi:     { folla: 0.85, nome: 'Sushi', breve: 'Sushi', colore: '#4E7A78', tema: 'giapponese', pesi: [1.1, .3, .9, 1.5], frase: 'Riso tiepido, pesce freddo, gesti precisi.' },
  braceria:  { folla: 0.95, nome: 'Braceria e arrosticini', breve: 'Braceria', colore: '#7B3B2A', tema: 'baita', pesi: [1, .3, 1, 1.6], frase: 'La fornacella sempre accesa.' },
  pesce:     { folla: 0.75, nome: 'Cucina di mare', breve: 'Cucina di mare', colore: '#3F7C8C', tema: 'marina', pesi: [1.3, .3, .8, 1.4], frase: 'Quello che le barche portano la mattina.' },
  gelateria: { folla: 1.6, nome: 'Gelateria', breve: 'Gelateria', colore: '#C9748A', tema: 'confetto', pesi: [.6, 1.9, 1.1, 1], frase: 'Coni, coppe e la panna montata al momento.' },
  pasticceria:{ folla: 1.55, nome: 'Pasticceria', breve: 'Pasticceria', colore: '#B8752E', tema: 'confetto', pesi: [.9, 1.7, 1, .7], frase: 'Parrozzo, bocconotti e vetrine lucide.' },
  ramen:     { folla: 0.95, nome: 'Ramen e ravioli', breve: 'Ramen', colore: '#9C3E3A', tema: 'giapponese', pesi: [1.2, .4, .8, 1.5], frase: 'Ciotole fumanti e vetri appannati.' },
  messicano: { folla: 1, nome: 'Taqueria', breve: 'Taqueria', colore: '#C77A1F', tema: 'fiesta', pesi: [.9, .5, 1.2, 1.4], frase: 'Lime, coriandolo e tortillas calde.' },
  burger:    { folla: 1.05, nome: 'Paninoteca', breve: 'Paninoteca', colore: '#A5642A', tema: 'retro', pesi: [1.1, .6, 1, 1.4], frase: 'Panini alti due mani e patatine.' },
  verde:     { folla: 1, nome: 'Bistrot dell’orto', breve: 'Bistrot dell’orto', colore: '#6E7F45', tema: 'orto', pesi: [1.4, .7, .9, 1], frase: 'Quello che c’è nell’orto, cucinato con calma.' },
};

const INGR = {
  farina:    { nome: 'Farina e pasta', prezzo: .6, dura: 1 },
  riso:      { nome: 'Riso', prezzo: .7, dura: 1 },
  verdure:   { nome: 'Verdure', prezzo: .8, dura: .88 },
  frutta:    { nome: 'Frutta', prezzo: .9, dura: .88 },
  carne:     { nome: 'Carne', prezzo: 2.1, dura: .92 },
  pesce:     { nome: 'Pesce fresco', prezzo: 2.6, dura: .84 },
  latticini: { nome: 'Latte e formaggi', prezzo: 1, dura: .93 },
  uova:      { nome: 'Uova', prezzo: .5, dura: .97 },
  dolci:     { nome: 'Zucchero e cioccolato', prezzo: .8, dura: 1 },
  caffe:     { nome: 'Caffè e tè', prezzo: .5, dura: 1 },
  bevande:   { nome: 'Bibite e vino', prezzo: 1.1, dura: 1 },
  dispensa:  { nome: 'Olio e spezie', prezzo: .5, dura: 1 },
};

// id | nome | cucina | disegno | colori | ingredienti | prezzo | secondi | gusti | 1 = si conosce dall'inizio
const P = `
chitarra|Spaghetti alla chitarra|trattoria|pasta|#E9BE62,#B5432C|farina2 carne1 dispensa1|11|10|caldo,terra,sostanzioso|1
pallotte|Pallotte cace e ove|trattoria|polpette|#D9A05B,#B5432C|uova2 latticini1 farina1|9|9|caldo,terra|1
sagne|Sagne e fagioli|trattoria|zuppa|#B9683C,#E9C98A|farina1 verdure2 dispensa1|9|9|caldo,verdura,sostanzioso|1
scrippelle|Scrippelle ’mbusse|trattoria|zuppa|#E8C46E,#F3DE9C|uova2 farina1 latticini1|10|10|caldo,leggero|0
timballo|Timballo teramano|trattoria|fettasalata|#D98A4A,#B5432C|farina2 carne1 latticini1 uova1|13|13|caldo,sostanzioso,terra|0
agnello|Agnello cace e ove|trattoria|piatto|#9A5B3A,#EBCB72|carne2 uova1 latticini1|16|13|caldo,terra,sostanzioso|0
virtu|Le virtù|trattoria|zuppa|#8E9A4A,#D9A05B|verdure3 farina1 carne1|14|14|caldo,verdura,sostanzioso|0
zafferano|Risotto allo zafferano di Navelli|trattoria|risotto|#F0B52E,#FBE7A6|riso2 latticini1 dispensa2|15|13|caldo,leggero|0
caffe|Caffè|bar|tazza|#FFFFFF,#5A3420|caffe1|1.6|4|caldo,caffè|1
cappuccino|Cappuccino|bar|tazza|#F3D9B8,#C99864|caffe1 latticini1|2.4|5|caldo,caffè,dolce|1
cornetto|Cornetto|bar|cornetto|#DE9F4F,#B97430|farina1 dolci1 uova1|2.2|4|dolce,leggero|1
toast|Toast al prosciutto|bar|toast|#E2B06A,#E58D7F|farina1 carne1 latticini1|5.5|7|caldo,terra|0
spritz|Spritz con le olive|bar|calice|#EE8A33,#F6C27A|bevande2 frutta1|6.5|6|fresco,vino|0
cioccolata|Cioccolata calda|bar|tazza|#F7E8D6,#4A2A1C|dolci2 latticini1|4.5|7|caldo,dolce|0
tagliere|Tagliere della Maiella|bar|tagliere|#C98A54,#B5483C|carne1 latticini2|12|8|terra,vino,sostanzioso|0
genziana|Amaro di genziana|bar|bicchiere|#E0B63C,#F5E3A0|bevande1 dispensa1|4.5|4|vino|0
margherita|Pizza margherita|pizzeria|pizza|#C6402B,#FBF3DE|farina2 latticini1 verdure1|8|9|caldo,sostanzioso|1
marinara|Pizza marinara|pizzeria|pizza|#C6402B,#7C9A3E|farina2 verdure1 dispensa1|6.5|8|caldo,verdura,leggero|1
fritti|Fritti misti|pizzeria|fritto|#DBA04A,#B9742C|riso1 farina1 latticini1|6|7|caldo,sostanzioso|1
diavola|Pizza diavola|pizzeria|pizza|#C6402B,#8C2A1E|farina2 latticini1 carne1|9.5|9|caldo,piccante,terra|0
ortolana|Pizza ortolana|pizzeria|pizza|#E9C36A,#6E8B3D|farina2 latticini1 verdure2|9.5|9|caldo,verdura|0
fichi|Pizza cotta e fichi|pizzeria|pizza|#EBCF8E,#8A4A6A|farina2 carne1 frutta1|11|10|dolce,terra|0
calzone|Calzone ripieno|pizzeria|calzone|#DDA354,#B9742C|farina2 latticini2 carne1|10.5|11|caldo,sostanzioso|0
nigiri|Nigiri misti|sushi|nigiri|#EE7F5E,#FBF6EC|riso1 pesce2|13|8|fresco,mare,leggero|1
hosomaki|Hosomaki al cetriolo|sushi|maki|#2F4038,#8DB05A|riso1 verdure1 dispensa1|7|7|fresco,verdura,leggero|1
miso|Zuppa di miso|sushi|zuppa|#C99A5C,#EADBB8|verdure1 dispensa2|5.5|6|caldo,leggero|1
uramaki|Uramaki salmone|sushi|maki|#FBF6EC,#EE7F5E|riso2 pesce1 verdure1|12|9|fresco,mare|0
sashimi|Sashimi|sushi|sashimi|#EE7F5E,#D9415A|pesce3|17|8|fresco,mare,leggero|0
tempura|Tempura di gamberi|sushi|fritto|#EFC26B,#E8795A|pesce1 farina1 dispensa1|14|10|caldo,mare|0
matcha|Mochi al tè verde|sushi|mochi|#A9BC6B,#F4EFE0|riso1 dolci1 caffe1|6.5|6|dolce,leggero|0
arrosticini|Arrosticini|braceria|spiedini|#8C4A2B,#D9A05B|carne2 dispensa1|10|9|caldo,terra,sostanzioso|1
bruschetta|Pane e olio alla brace|braceria|toast|#D9A05B,#C6402B|farina1 verdure1 dispensa1|5|6|caldo,verdura,leggero|1
patate|Patate sotto la cenere|braceria|fritto|#E3B455,#B98A3A|verdure2 dispensa1|5.5|8|caldo,verdura|1
salsiccia|Salsiccia di fegato|braceria|piatto|#8C3E2B,#E3B455|carne2 verdure1|10|10|caldo,terra,piccante|0
tagliata|Tagliata al rosmarino|braceria|piatto|#A2443A,#7C9A3E|carne3 verdure1|19|12|terra,sostanzioso|0
scamorza|Scamorza alla piastra|braceria|piatto|#F1D79A,#C78A3C|latticini3|9.5|8|caldo,leggero|0
costine|Costine al miele|braceria|piatto|#8A3F25,#E3A02C|carne2 dolci1 dispensa1|15|13|dolce,terra,sostanzioso|0
paranza|Frittura di paranza|pesce|fritto|#E2AE55,#C98A3A|pesce2 farina1 dispensa1|14|9|caldo,mare,sostanzioso|1
cozze|Cozze alla marinara|pesce|cozze|#2E3A4A,#EE9A4E|pesce2 dispensa1|11|9|caldo,mare|1
insalatamare|Insalata di mare|pesce|insalata|#F0A58E,#8DB05A|pesce2 verdure1|13|7|fresco,mare,leggero|1
brodetto|Brodetto di pesce|pesce|zuppa|#C6402B,#F0A58E|pesce3 verdure1 dispensa1|21|14|caldo,mare,sostanzioso|0
scapece|Scapece allo zafferano|pesce|piatto|#EDB23A,#F4E2B8|pesce2 dispensa2|14|9|fresco,mare|0
vongole|Spaghetti alle vongole|pesce|pasta|#EBCB7C,#A99A7C|farina2 pesce2 dispensa1|15|11|caldo,mare|0
rospo|Coda di rospo alla cacciatora|pesce|piatto|#E9D9BC,#C6402B|pesce3 verdure1|20|13|caldo,mare,piccante|0
cono|Cono due gusti|gelateria|cono|#F2B8C0,#8A5638|latticini1 dolci1|3.2|4|fresco,dolce|1
fragola|Coppa alla fragola|gelateria|coppa|#E56A6F,#FBF3EA|latticini1 frutta2|5.5|6|fresco,dolce,leggero|1
granita|Granita al limone|gelateria|coppa|#F6E47A,#FFFBE0|frutta1 dolci1|3.5|5|fresco,leggero|1
affogato|Affogato al caffè|gelateria|coppa|#F6E9CF,#5A3420|latticini1 caffe1 dolci1|5|5|fresco,caffè,dolce|0
confettogelato|Gelato al confetto|gelateria|cono|#F7EEF0,#E9A9B8|latticini1 dolci2|4.5|5|fresco,dolce|0
miele|Cono allo zafferano e miele|gelateria|cono|#F0B52E,#FBE7A6|latticini1 dolci1 dispensa1|5|5|fresco,dolce|0
frappe|Frappè alla liquirizia di Atri|gelateria|frappe|#6B5550,#F3E6DA|latticini2 dolci1|5.5|6|fresco,dolce|0
parrozzo|Parrozzo|pasticceria|cupola|#4A2A1C,#E9C062|uova1 farina1 dolci2|5|5|dolce,sostanzioso|1
bocconotto|Bocconotti|pasticceria|tortina|#DDA862,#5A3420|farina1 dolci1 uova1|3|4|dolce|1
pizzelle|Ferratelle|pasticceria|ferratelle|#E8BE6C,#C9923C|farina1 uova1 dolci1|3.5|6|dolce,leggero|1
cicerchiata|Cicerchiata|pasticceria|cicerchiata|#E0A23A,#D9415A|farina1 dolci2 uova1|5|7|dolce|0
fiadone|Fiadone|pasticceria|tortina|#E6B45E,#F6DE9A|latticini2 uova1 farina1|5.5|8|terra,leggero|0
pandispagna|Pizza dolce|pasticceria|torta|#F3E1BE,#C65A72|uova2 dolci2 farina1|6.5|8|dolce,vino|0
confetti|Fiori di confetti|pasticceria|confetti|#E9899B,#F0B52E|dolci3|9|5|dolce|0
shoyu|Ramen in brodo|ramen|ramen|#C98A4A,#F0C35C|farina2 carne1 uova1|13|11|caldo,sostanzioso,terra|1
ravioli|Ravioli al vapore|ramen|ravioli|#F4EAD6,#D9C6A0|farina1 carne1 verdure1|8|8|caldo,leggero|1
involtini|Involtini croccanti|ramen|fritto|#D99A45,#8DB05A|farina1 verdure2|6|7|caldo,verdura|1
piccanteramen|Ramen piccante|ramen|ramen|#C2452E,#F0C35C|farina2 carne1 dispensa2|14|11|caldo,piccante,sostanzioso|0
udon|Udon di verdure|ramen|pasta|#F0DFB8,#7C9A3E|farina2 verdure2|12|9|caldo,verdura|0
bao|Bao al maiale|ramen|bao|#FAF3E6,#9A4A2F|farina1 carne1 dolci1|9|8|caldo,terra,dolce|0
gyoza|Gyoza ripassati|ramen|ravioli|#E7BE78,#C08A3E|farina1 carne1 dispensa1|9.5|9|caldo,terra|0
tacos|Tacos di carne|messicano|taco|#EBC161,#A8482F|farina1 carne1 verdure1|9|7|piccante,terra|1
guacamole|Guacamole e nachos|messicano|nachos|#EDBE57,#8DB05A|frutta1 verdure1 farina1|7.5|6|fresco,verdura|1
quesadilla|Quesadilla|messicano|quesadilla|#E8B966,#F6DE9A|farina1 latticini2|8|8|caldo,sostanzioso|1
burrito|Burrito|messicano|burrito|#EAD3A6,#A8482F|farina1 carne1 riso1 verdure1|11|9|caldo,piccante,sostanzioso|0
ceviche|Ceviche|messicano|coppa|#F6D9C6,#8DB05A|pesce2 frutta1|14|8|fresco,mare,piccante|0
churros|Churros al cioccolato|messicano|churros|#D69A4C,#4A2A1C|farina1 dolci2|6|7|caldo,dolce|0
chili|Chili di fagioli|messicano|zuppa|#8C2F22,#EBC161|verdure2 carne1 dispensa1|11|10|caldo,piccante,sostanzioso|0
hamburger|Hamburger della casa|burger|burger|#D9954A,#7A3B24|farina1 carne2 verdure1|11|9|caldo,terra,sostanzioso|1
patatine|Patatine|burger|patatine|#F0C04E,#C6402B|verdure2 dispensa1|4.5|6|caldo|1
porchetta|Panino con la porchetta|burger|panino|#DDA354,#B5684A|farina1 carne2|8|7|terra,sostanzioso|1
cheese|Doppio con pecorino|burger|burger|#D9954A,#F0C04E|farina1 carne2 latticini2|14|11|caldo,terra,sostanzioso|0
vegburger|Burger di ceci|burger|burger|#C98A42,#7C9A3E|farina1 verdure3|10.5|9|caldo,verdura|0
polloburger|Pollo croccante|burger|panino|#DDA354,#E8B050|farina1 carne2 dispensa1|11.5|10|caldo,piccante|0
birra|Birra di montagna|burger|birra|#E9A93A,#FFF6E0|bevande2|5.5|4|fresco,vino|0
insalatona|Insalata dell’orto|verde|insalata|#7C9A3E,#D9553F|verdure3 dispensa1|9|6|fresco,verdura,leggero|1
vellutata|Vellutata di zucca|verde|zuppa|#EE9A3C,#F8D89A|verdure2 latticini1|9|9|caldo,verdura,leggero|1
centrifuga|Succo di mela e carota|verde|bicchiere|#F09A3E,#F9CF8A|frutta2 verdure1|5|4|fresco,leggero,dolce|1
farro|Farro con le erbe|verde|insalata|#C9A05A,#7C9A3E|farina1 verdure2 dispensa1|10|8|verdura,leggero|0
parmigiana|Parmigiana|verde|fettasalata|#C6402B,#F1D79A|verdure2 latticini2|12|12|caldo,verdura,sostanzioso|0
frittata|Frittata di ortiche|verde|tortina|#EBC24E,#6E8B3D|uova2 verdure1|8.5|8|caldo,verdura|0
tortamele|Torta di mele|verde|fetta|#E3B067,#C9803A|frutta2 farina1 dolci1|5.5|6|dolce,leggero|0
`.trim().split('\n').map(r => {
  const [id, nome, tipo, forma, col, ingr, prezzo, tempo, gusti, base] = r.split('|');
  const i = {}; ingr.split(' ').forEach(x => { const m = x.match(/^([a-z]+)(\d)$/); i[m[1]] = +m[2]; });
  return { id, nome, tipo, forma, col: col.split(','), ingr: i, prezzo: +prezzo, tempo: +tempo, gusti: gusti.split(','), base: base === '1' };
});
const PIATTI = Object.fromEntries(P.map(p => [p.id, p]));

// ---------- arredo ----------
// ogni voce: [id, nome, costo, colori...]
const ARREDO = {
  parete: { nome: 'Colore pareti', voci: [
    ['burro', 'Giallo burro', 0, '#F2D9A0'], ['pesca', 'Pesca', 60, '#EFBE9C'], ['salvia', 'Salvia', 60, '#B9C2A0'], ['mare', 'Verde acqua', 60, '#A9CBC4'],
    ['confetto', 'Rosa confetto', 60, '#F0C3BF'], ['mattone', 'Terra bruciata', 60, '#C47A58'], ['notte', 'Blu di sera', 80, '#51667C'], ['vino', 'Vino', 80, '#8A4550'], ['calce', 'Bianco calce', 40, '#F3EBDD'], ['zafferano', 'Zafferano', 80, '#E9B24C']] },
  motivo: { nome: 'Rivestimento', voci: [
    ['liscio', 'Intonaco liscio', 0], ['boiserie', 'Pannelli di legno', 140], ['righe', 'Carta a righe', 90], ['fiori', 'Carta a fiori', 120], ['piastrelle', 'Piastrelle', 150], ['mattoni', 'Mattoni a vista', 160], ['pietra', 'Pietra della Maiella', 190], ['shoji', 'Pannelli shoji', 170]] },
  pavimento: { nome: 'Pavimento', voci: [
    ['assi', 'Assi di legno', 0, '#B98352'], ['cotto', 'Cotto', 120, '#BF6E49'], ['scacchi', 'A scacchi', 150, '#E9DDC8'], ['pietra', 'Pietra chiara', 170, '#BFB39E'], ['graniglia', 'Graniglia', 180, '#D8C2B0'], ['stuoia', 'Stuoie', 130, '#D3BD84']] },
  bancone: { nome: 'Bancone', voci: [
    ['abete', 'Abete chiaro', 0, '#D9A469', '#B87F48'], ['noce', 'Noce', 160, '#8E5A3A', '#6B402A'], ['marmo', 'Marmo', 320, '#EFE8DE', '#7C5A48'], ['maiolica', 'Maiolica', 280, '#E8D9BC', '#4F7F88'], ['zinco', 'Zinco', 220, '#B9BDB9', '#5E5A55'], ['bambu', 'Bambù', 180, '#DDBE7C', '#8E8A4C'], ['laccato', 'Laccato rosso', 240, '#F0DFC6', '#A83C32']] },
  luci: { nome: 'Lampade', voci: [
    ['smalto', 'Campane smaltate', 0, '#5F7F6E'], ['vimini', 'Vimini', 110, '#CFA061'], ['carta', 'Lanterne di carta', 100, '#F6E6C4'], ['filo', 'Lampadine a filo', 90, '#6B5240'], ['ottone', 'Coni d’ottone', 180, '#C9983F'], ['ferro', 'Ferro battuto', 200, '#4A3A34'], ['rosse', 'Lanterne rosse', 120, '#C4432F']] },
  quadri: { nome: 'Alle pareti', voci: [
    ['niente', 'Niente', 0], ['gransasso', 'Il Gran Sasso', 80], ['trabocco', 'Il trabocco', 80], ['ceramiche', 'Ceramiche di Castelli', 160], ['lavagna', 'Lavagna del giorno', 60], ['specchio', 'Specchio tondo', 120], ['manifesti', 'Manifesti', 70], ['festoni', 'Festoni di carta', 50], ['onda', 'Stampa dell’onda', 90]] },
  mensola: { nome: 'Mensola', voci: [
    ['barattoli', 'Barattoli', 0], ['vini', 'Bottiglie di vino', 120], ['tazze', 'Tazze', 80], ['libri', 'Libri', 90], ['ceramica', 'Vasi e brocche', 110], ['sake', 'Sakè e gatto portafortuna', 130], ['radio', 'Radio e dischi', 140], ['conserve', 'Conserve e pomodori', 90]] },
  piante: { nome: 'Piante', voci: [
    ['nessuna', 'Nessuna', 0], ['basilico', 'Vasi di basilico', 40], ['felci', 'Felci appese', 90], ['ulivo', 'Un ulivo', 160], ['cactus', 'Cactus', 60], ['bonsai', 'Bonsai', 140], ['limoni', 'Limoni in vaso', 150]] },
  tende: { nome: 'Finestra', voci: [
    ['nessuna', 'Senza tende', 0], ['lino', 'Lino chiaro', 50], ['quadretti', 'A quadretti', 50], ['righe', 'Righe da spiaggia', 60], ['noren', 'Noren', 70], ['velluto', 'Velluto', 110]] },
  sedie: { nome: 'Tavoli e sedie', voci: [
    ['paglia', 'Sedie di paglia', 0, '#C08A4F'], ['bistrot', 'Sedie da bistrot', 180, '#5B4636'], ['colorate', 'Sedie colorate', 160, '#D9705A'], ['panche', 'Panche di legno', 140, '#A06B40'], ['ferro', 'Ferro da giardino', 170, '#6F8676'], ['velluto', 'Poltroncine', 280, '#8A4550']] },
  cuccia: { nome: 'Posto di Claude', voci: [
    ['niente', 'Direttamente sul bancone', 0], ['scatola', 'Una scatola di cartone', 5, '#C79A63'], ['cuscino', 'Cuscino', 40, '#A9C0B4'], ['cesta', 'Cesta di vimini', 70, '#C08F52'], ['trono', 'Cuscino di velluto con nappe', 160, '#8A3B4A']] },
};
const TEMI = {
  rustico:    { nome: 'Rustico di paese', costo: 380, v: { parete: 'burro', motivo: 'boiserie', pavimento: 'cotto', bancone: 'noce', luci: 'smalto', quadri: 'ceramiche', mensola: 'conserve', piante: 'basilico', tende: 'quadretti', sedie: 'paglia', cuccia: 'cesta' } },
  marina:     { nome: 'Casa al mare', costo: 420, v: { parete: 'calce', motivo: 'boiserie', pavimento: 'assi', bancone: 'maiolica', luci: 'vimini', quadri: 'trabocco', mensola: 'ceramica', piante: 'limoni', tende: 'righe', sedie: 'colorate', cuccia: 'cuscino' } },
  giapponese: { nome: 'Sera a Kyoto', costo: 440, v: { parete: 'calce', motivo: 'shoji', pavimento: 'stuoia', bancone: 'bambu', luci: 'carta', quadri: 'onda', mensola: 'sake', piante: 'bonsai', tende: 'noren', sedie: 'panche', cuccia: 'cuscino' } },
  bistrot:    { nome: 'Caffè letterario', costo: 460, v: { parete: 'salvia', motivo: 'boiserie', pavimento: 'scacchi', bancone: 'marmo', luci: 'ottone', quadri: 'specchio', mensola: 'libri', piante: 'felci', tende: 'lino', sedie: 'bistrot', cuccia: 'trono' } },
  retro:      { nome: 'Anni Sessanta', costo: 420, v: { parete: 'pesca', motivo: 'piastrelle', pavimento: 'graniglia', bancone: 'laccato', luci: 'smalto', quadri: 'manifesti', mensola: 'radio', piante: 'cactus', tende: 'righe', sedie: 'colorate', cuccia: 'scatola' } },
  baita:      { nome: 'Rifugio di montagna', costo: 450, v: { parete: 'mattone', motivo: 'pietra', pavimento: 'assi', bancone: 'noce', luci: 'ferro', quadri: 'gransasso', mensola: 'vini', piante: 'nessuna', tende: 'quadretti', sedie: 'panche', cuccia: 'cesta' } },
  confetto:   { nome: 'Confetto', costo: 430, v: { parete: 'confetto', motivo: 'righe', pavimento: 'graniglia', bancone: 'marmo', luci: 'ottone', quadri: 'specchio', mensola: 'tazze', piante: 'basilico', tende: 'lino', sedie: 'velluto', cuccia: 'trono' } },
  orto:       { nome: 'Serra d’inverno', costo: 420, v: { parete: 'salvia', motivo: 'mattoni', pavimento: 'pietra', bancone: 'abete', luci: 'filo', quadri: 'lavagna', mensola: 'barattoli', piante: 'felci', tende: 'nessuna', sedie: 'ferro', cuccia: 'cesta' } },
  fiesta:     { nome: 'Fiesta', costo: 400, v: { parete: 'zafferano', motivo: 'liscio', pavimento: 'cotto', bancone: 'maiolica', luci: 'filo', quadri: 'festoni', mensola: 'ceramica', piante: 'cactus', tende: 'righe', sedie: 'colorate', cuccia: 'scatola' } },
};
const ARREDO_BASE = { parete: 'burro', motivo: 'liscio', pavimento: 'assi', bancone: 'abete', luci: 'smalto', quadri: 'niente', mensola: 'barattoli', piante: 'nessuna', tende: 'nessuna', sedie: 'paglia', cuccia: 'niente' };

const MIGLIORIE = {
  tavoli:    { nome: 'Tavoli in più', testo: 'Quattro posti in più, quindi più clienti.', costi: [900, 2200, 5200] },
  cucina:    { nome: 'Cucina', testo: 'Un fuoco in più al bancone e piatti più buoni.', costi: [700, 1900, 4800] },
  magazzino: { nome: 'Dispensa', testo: 'Più spazio per le scorte, che durano di più.', costi: [350, 900, 2100] },
  insegna:   { nome: 'Insegna', testo: 'Più gente si accorge del locale.', costi: [400, 1200, 3000] },
};

// ---------- luoghi ----------
const COSTA = ['Martinsicuro', 'Alba Adriatica', 'Tortoreto', 'Giulianova', 'Roseto degli Abruzzi', 'Pineto', 'Silvi', "Città Sant'Angelo", 'Montesilvano', 'Pescara', 'Francavilla al Mare', 'Ortona', 'San Vito Chietino', 'Rocca San Giovanni', 'Fossacesia', 'Torino di Sangro', 'Casalbordino', 'Vasto', 'San Salvo'];
const TURISMO = ['Roccaraso', 'Rivisondoli', 'Pescocostanzo', 'Scanno', 'Villalago', 'Pescasseroli', 'Ovindoli', "Santo Stefano di Sessanio", 'Castelli', 'Campo di Giove', 'Pacentro', 'Anversa degli Abruzzi', 'Caramanico Terme', 'Rocca di Mezzo', 'Pietracamela', 'Guardiagrele', 'Civitella del Tronto', 'Atri', 'Tagliacozzo', 'Opi', 'Civitella Alfedena', 'Barrea', 'Rocca Calascio', 'Calascio', 'Navelli', 'Sulmona', "L'Aquila", 'Bominaco', 'Fara San Martino'];

// [zona, passaggio 0.6-1.6, descrizione, vie]
const CURATI = {
  'Pescara': { testo: 'La città grande sul mare: passaggio tutto l’anno, affitti alti.', zone: [
    ['Centro', 1.55, 'Vetrine, uffici e passeggio fino a sera.', ['Corso Umberto I', 'Corso Vittorio Emanuele II', 'Piazza della Rinascita', 'Via Firenze', 'Via Nicola Fabrizi', 'Via Piave', 'Via Trento', 'Viale Bovio', 'Piazza Sacro Cuore']],
    ['Piazza Muzii e il mercato', 1.45, 'Di giorno le cassette di frutta, di sera i tavolini.', ['Piazza Muzii', 'Via Cesare Battisti', 'Via Clemente de Cesaris', 'Viale Edmondo de Amicis', 'Via Venezia', 'Via Palermo']],
    ['Pescara Vecchia', 1.4, 'La città antica, piccola e piena di musica.', ['Corso Manthoné', 'Via delle Caserme', 'Via dei Bastioni', 'Piazza dell’Unione']],
    ['Riviera nord', 1.4, 'Palme, biciclette e stabilimenti.', ['Viale della Riviera', 'Lungomare Matteotti', 'Piazza Primo Maggio', 'Largo Mediterraneo', 'Viale Regina Margherita', 'Viale Regina Elena']],
    ['Borgo Marino', 1.15, 'Le barche, le reti e il ponte sul mare.', ['Via Renato Paolucci', 'Piazza Caduti del Mare', 'Lungofiume nord']],
    ['Porta Nuova', 1.15, 'Studenti, tribunale e botteghe di quartiere.', ['Piazza Garibaldi', 'Viale Pindaro', 'Viale Gabriele D’Annunzio', 'Viale Vittorio Pepe']],
    ['Pineta e riviera sud', 1.2, 'I pini, lo stadio e il mare più tranquillo.', ['Viale Primo Vere', 'Lungomare Papa Giovanni XXIII', 'Piazza Le Laudi']],
    ['Pescara Colli', .95, 'In alto, con la basilica e la vista.', ['Largo Madonna dei Sette Dolori', 'Via del Santuario']],
  ] },
  'Montesilvano': { testo: 'Spiaggia lunga, grandi alberghi e un colle antico alle spalle.', zone: [
    ['Lungomare e Grandi Alberghi', 1.35, 'D’estate non si dorme, d’inverno si passeggia.', ['Viale Aldo Moro', 'Viale Europa', 'Viale Abruzzo', 'Via Strasburgo', 'Via Finlandia', 'Via Lussemburgo']],
    ['Centro', 1.15, 'La stazione, i negozi e la vita di tutti i giorni.', ['Corso Umberto I', 'Via Giuseppe Verrotti', 'Via Gabriele D’Annunzio', 'Via Roma', 'Via Marinelli']],
    ['Villa Verrocchio', 1, 'Quartiere di famiglie, a due passi dal mare.', ['Via Sangro', 'Via Belice', 'Via Alberto D’Andrea']],
    ['Villa Carmine e Colonnetta', .9, 'Verso l’interno, lungo la vecchia strada.', ['Via Vestina', 'Via Giovanni Chiarini', 'Via Palmiro Togliatti']],
    ['Montesilvano Colle', .8, 'Il borgo sul colle, silenzioso e con il belvedere.', ['Piazza Umberto I', 'Largo Belvedere']],
  ] },
  'Sulmona': { testo: 'La città dei confetti e di Ovidio, chiusa fra le montagne.', zone: [
    ['Corso Ovidio e l’Annunziata', 1.3, 'Il salotto della città, con i confetti in vetrina.', ['Corso Ovidio', 'Piazza XX Settembre', 'Piazza dell’Annunziata', 'Via Panfilo Mazara', 'Vico Odorisio', 'Via Ercole Ciofano', 'Via Marco Barbato']],
    ['Piazza Garibaldi e il mercato', 1.25, 'L’acquedotto medievale, il mercato e la Giostra.', ['Piazza Garibaldi', 'Piazza del Carmine', 'Piazza Plebiscito', 'Via Dorrucci', 'Via Manlio D’Eramo']],
    ['Porta Romana e le mura', .95, 'Appena fuori dal centro, si parcheggia facile.', ['Circonvallazione Orientale', 'Circonvallazione Occidentale', 'Via Porta Romana', 'Via Cornacchiola']],
    ['Villa comunale e viali', 1, 'Alberi alti e passeggiate della domenica.', ['Viale Matteotti', 'Viale della Repubblica', 'Piazza Capograssi', 'Viale Costanza']],
    ['Stazione', .85, 'Pendolari di giorno, quiete di sera.', ['Piazza Vittime Civili di Guerra', 'Via Stazione Introdacqua']],
    ['Badia e Fonte d’Amore', .75, 'L’abbazia, l’eremo e gli orti sotto il Morrone.', ['Via Fonte d’Amore', 'Frazione Badia', 'Frazione Marane']],
  ] },
  'Villalago': { testo: 'Un borgo in cima alla roccia, con i laghi ai piedi. Pochi abitanti e molti amici.', zone: [
    ['Il borgo', .95, 'Scale, archi e la piazza dove si sa tutto di tutti.', ['Piazza Celestino Lupi', 'Piazza Municipio', 'Via Francesco Gatta', 'Via Giuseppe Sciore', 'Via Michelangelo Galante']],
    ['Lungo la strada', .85, 'Dove si fermano le auto e le moto.', ['Via Risorgimento', 'Via della Difesa', 'Via Don Giovanni Bosco', 'Via Nicola Casciano', 'Via Giuseppe Caranfa']],
    ['Riviera sul lago di Scanno', 1.1, 'Pedalò, gelati e tramonti sull’acqua.', ['Riva del lago di Scanno']],
    ['Lago di San Domenico', .9, 'L’eremo nella roccia e l’acqua verde.', ['Vicino al ponte dell’eremo']],
  ] },
};
const NOTE_COMUNI = {
  "L'Aquila": 'Capoluogo, fontane e la Perdonanza a fine agosto.', 'Teramo': 'La città delle virtù e delle scrippelle.', 'Chieti': 'In alto sul colle, con la vista fino al mare.', 'Scanno': 'Il lago a forma di cuore e i costumi antichi.',
  'Navelli': 'Il paese dello zafferano.', 'Castelli': 'Il paese delle ceramiche, sotto il Gran Sasso.', 'Vasto': 'Terrazza sul golfo e brodetto.', 'Ortona': 'Il porto, il castello e i trabocchi vicini.', 'Atri': 'Calanchi e liquirizia.',
  'Roccaraso': 'Sci d’inverno, aria buona d’estate.', 'Pescasseroli': 'Nel cuore del Parco nazionale.', 'Cocullo': 'Il paese dei serpari, il primo maggio.', 'Giulianova': 'Mare, pesce e biciclette.', 'Lanciano': 'Città di fiere e mercanti.',
  'Santo Stefano di Sessanio': 'Pietra, lenticchie e silenzio.', 'Pacentro': 'Torri e vicoli ai piedi del Morrone.', 'Guardiagrele': 'Le sise delle monache e il ferro battuto.', 'San Vito Chietino': 'La costa dei trabocchi.', 'Campli': 'La Scala Santa e la porchetta.',
  'Fara San Martino': 'Acqua di montagna e pasta famosa.', 'Avezzano': 'La Marsica, le patate e le carote del Fucino.', 'Francavilla al Mare': 'Una spiaggia lunga e tanti pittori.', 'Pescocostanzo': 'Merletti, ferro battuto e neve.', 'Popoli Terme': 'Le sorgenti e le terme.',
};

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const GIORNI_MESE = 10;
const FASI = [
  { id: 'preparativi', nome: 'Preparativi', da: 0, frase: 'Si accendono i fuochi' },
  { id: 'pranzo', nome: 'Pranzo', da: .05, frase: 'I primi tavoli' },
  { id: 'pomeriggio', nome: 'Pomeriggio', da: .38, frase: 'Si respira un po’' },
  { id: 'aperitivo', nome: 'Aperitivo', da: .54, frase: 'La luce si fa dorata' },
  { id: 'cena', nome: 'Cena', da: .66, frase: 'Il momento più pieno' },
  { id: 'chiusura', nome: 'Si chiude piano', da: .94, frase: 'Gli ultimi se ne vanno' },
];

G.D = { TIPI, INGR, PIATTI, ARREDO, TEMI, ARREDO_BASE, MIGLIORIE, COSTA, TURISMO, CURATI, NOTE_COMUNI, MESI, GIORNI_MESE, FASI };
})(globalThis);
