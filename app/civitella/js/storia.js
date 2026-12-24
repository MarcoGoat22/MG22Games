"use strict";
/* La storia: che cosa si costruisce, chi nasce, che cosa si scopre. Tutto dipende solo dal giorno,
   quindi la cittadina va avanti anche a pagina chiusa e al ritorno e' sempre al punto giusto.
   gf = giorni passati dall'inizio, con la virgola (1 = primo istante). Un giorno vero e' un anno di vita degli abitanti. */
const EPOCHE = [
  { id: 'paleo', nome: 'Paleolitico', g: 26, detto: 'Il tempo delle tende e del fuoco', case: 7, gente: 19 },
  { id: 'neo', nome: 'Neolitico', g: 38, detto: 'Il tempo dei semi e delle capanne', case: 17, gente: 38 },
  { id: 'ferro', nome: 'Età dei metalli', g: 40, detto: 'Il tempo delle fucine e dei carri', case: 27, gente: 56 },
  { id: 'roma', nome: 'Età romana', g: 48, detto: 'Il tempo delle strade di pietra', case: 47, gente: 98 },
  { id: 'medio', nome: 'Medioevo', g: 50, detto: 'Il tempo delle torri e del castello', case: 66, gente: 140 },
  { id: 'rina', nome: 'Rinascimento', g: 42, detto: 'Il tempo delle cupole e dei giardini', case: 82, gente: 185 },
  { id: 'otto', nome: 'Ottocento', g: 44, detto: 'Il tempo del vapore', case: 102, gente: 240 },
  { id: 'nove', nome: 'Novecento', g: 44, detto: 'Il tempo delle automobili e del cinema', case: 120, gente: 300 },
  { id: 'oggi', nome: 'I giorni nostri', g: 34, detto: 'Il tempo che conosci', case: 134, gente: 350 },
  { id: 'domani', nome: 'Domani', g: 1e6, detto: 'Il tempo che deve ancora venire', case: 146, gente: 400 }];
{ let d = 1; for (const e of EPOCHE) { e.da = d; e.a = d + e.g; d += e.g; } EPOCHE[9].arco = 60; }
const epocaDi = gf => { for (let i = 9; i >= 0; i--) if (gf >= EPOCHE[i].da) return i; return 0; };
const parteEpoca = gf => { const e = EPOCHE[epocaDi(gf)]; return clamp((gf - e.da) / (e.arco || e.g)); };
const curvaEp = (gf, k, primo) => { const i = epocaDi(gf); return mix(i ? EPOCHE[i - 1][k] : primo, EPOCHE[i][k], parteEpoca(gf)); };

/* ---------- edifici: q = in quanti ci vivono, p = quanto spesso capita, z = [vicino,lontano] dal centro da 0 a 1 ---------- */
const TIPI = {
  tenda: { n: 'Tenda di pelli', q: 4 }, tendone: { n: 'Tenda grande', q: 6 },
  capanna: { n: 'Capanna di rami e paglia', q: 5 }, lunga: { n: 'Capanna lunga', q: 7 }, granaio: { n: 'Granaio sulle palafitte', q: 0 },
  campo: { n: 'Campo di grano', q: 0, piatto: 1 }, orto: { n: 'Orto', q: 0, piatto: 1 }, recinto: { n: 'Recinto delle pecore', q: 0, piatto: 1 }, vigna: { n: 'Vigna', q: 0, piatto: 1 }, frutteto: { n: 'Frutteto', q: 0, piatto: 1 },
  legno: { n: 'Casa di legno', q: 5 }, argilla: { n: 'Casa di argilla', q: 5 }, fucina: { n: 'Fucina', q: 2, fumo: 1 },
  domus: { n: 'Domus con cortile', q: 5 }, insula: { n: 'Insula', q: 9 }, taberna: { n: 'Taberna', q: 4 },
  pietra: { n: 'Casa di pietra', q: 5 }, graticcio: { n: 'Casa a graticcio', q: 6 }, torre: { n: 'Casa torre', q: 5 }, forno: { n: 'Forno', q: 3, fumo: 1 }, convento: { n: 'Convento', q: 5 },
  palazzo: { n: 'Palazzo', q: 6 }, loggia: { n: 'Casa con loggia', q: 5 }, casarina: { n: 'Casa dipinta', q: 5 }, giardino: { n: 'Giardino all’italiana', q: 0, piatto: 1 },
  schiera: { n: 'Case a schiera', q: 7 }, villa: { n: 'Villino', q: 4 }, fabbrica: { n: 'Fabbrica', q: 0, fumo: 1 }, scuola: { n: 'Scuola', q: 0 }, serra: { n: 'Serra', q: 0 },
  liberty: { n: 'Palazzina liberty', q: 7 }, popolare: { n: 'Casa popolare', q: 9 }, cinema: { n: 'Cinema', q: 0 }, officina: { n: 'Officina', q: 2 }, bar: { n: 'Bar', q: 3 },
  condominio: { n: 'Condominio', q: 10 }, moderna: { n: 'Villetta moderna', q: 4 }, negozi: { n: 'Negozi', q: 3 }, parco: { n: 'Parco', q: 0, piatto: 1 }, uffici: { n: 'Uffici', q: 0 },
  torreverde: { n: 'Torre giardino', q: 12 }, cupola: { n: 'Casa a cupola', q: 4 }, ortoalto: { n: 'Orto verticale', q: 0 }, atelier: { n: 'Laboratorio', q: 4 }, macerie: { n: 'Casa da ricostruire', q: 0 }
};
/* per epoca: [tipo, peso, vicino, lontano] */
const SCELTE = [
  [['tenda', 3, 0, 1], ['tendone', 1, 0, 1]],
  [['capanna', 5, 0, 1], ['lunga', 2, 0, .7], ['granaio', 1, .1, 1]],
  [['legno', 4, 0, 1], ['argilla', 4, 0, 1], ['fucina', 1, .1, .8], ['granaio', .6, .3, 1]],
  [['domus', 4, 0, 1], ['insula', 3, 0, .7], ['taberna', 3, 0, .5]],
  [['pietra', 6, 0, 1], ['graticcio', 4, 0, 1], ['torre', 1.6, 0, .6], ['forno', .8, 0, .7], ['convento', .6, .5, 1]],
  [['casarina', 5, 0, 1], ['palazzo', 3, 0, .6], ['loggia', 2, 0, .8], ['giardino', .6, .2, .8]],
  [['schiera', 5, .1, 1], ['villa', 2, .4, 1], ['fabbrica', 1.1, .6, 1], ['scuola', .5, .1, .6], ['serra', .5, .4, 1]],
  [['liberty', 4, 0, .6], ['popolare', 4, .3, 1], ['cinema', .5, 0, .5], ['officina', .7, .3, 1], ['bar', 1.2, 0, .6]],
  [['condominio', 4, .3, 1], ['moderna', 3, .3, 1], ['negozi', 1.6, 0, .6], ['parco', 1, 0, 1], ['uffici', 1, .2, .7]],
  [['torreverde', 3, .1, 1], ['cupola', 3, .2, 1], ['ortoalto', 1, .2, 1], ['atelier', 2, 0, .7], ['parco', 1, 0, 1]]];
const DURATA = [.7, .8, .9, 1.4, 1.7, 1.8, 1.6, 1.5, 1.5, 1.5];
const CAMPI = [[], ['campo', 'orto', 'recinto'], ['campo', 'recinto', 'orto', 'campo'], ['campo', 'vigna', 'vigna', 'frutteto', 'recinto'], ['campo', 'recinto', 'orto', 'vigna'], ['vigna', 'frutteto', 'campo', 'orto'], ['campo', 'vigna', 'recinto'], ['campo', 'frutteto', 'vigna'], ['campo', 'vigna', 'frutteto', 'parco'], ['frutteto', 'orto', 'parco']];
const NCAMPI = [0, 9, 14, 20, 22, 20, 16, 12, 9, 8];

/* ---------- opere grandi: luogo, epoca, momento dell'epoca, durata in giorni ---------- */
const OPERE = [
  { id: 'cerchio', l: 'menhir', n: 'Cerchio di pietre', e: 1, t: .5, d: 6, fatto: 'Il cerchio di pietre è finito. All’alba il sole passa proprio in mezzo.' },
  { id: 'tumulo', l: 'colle', n: 'Collina degli antenati', e: 2, t: .2, d: 4, fatto: 'Sulla collina c’è un posto per ricordare chi non c’è più.' },
  { id: 'ponte1', ponte: 0, n: 'Primo ponte', e: 2, t: .55, d: 3, fatto: 'Il primo ponte arriva sull’altra riva.' },
  { id: 'molo', l: 'porto', n: 'Molo', e: 2, t: .8, d: 3, fatto: 'Il molo è pronto: le barche hanno una casa.' },
  { id: 'tempio', l: 'tempio', n: 'Tempio', e: 3, t: .15, d: 8, fatto: 'Il tempio domina la piazza.' },
  { id: 'terme', l: 'terme', n: 'Terme', e: 3, t: .42, d: 6, fatto: 'Le terme sono aperte. Acqua calda per tutti.' },
  { id: 'acquedotto', n: 'Acquedotto', e: 3, t: .3, d: 9, fatto: 'L’acqua delle montagne arriva in piazza.' },
  { id: 'anfiteatro', l: 'anfiteatro', n: 'Anfiteatro', e: 3, t: .6, d: 12, fatto: 'L’anfiteatro è finito. Ci stanno tutti, e avanza posto.' },
  { id: 'castello', l: 'colle', n: 'Castello', e: 4, t: .15, d: 14, fatto: 'Il castello guarda la valle dall’alto.' },
  { id: 'chiesa', l: 'tempio', n: 'Chiesa', e: 4, t: .42, d: 9, fatto: 'La campana suona per la prima volta.' },
  { id: 'mulino', l: 'mulino', n: 'Mulino ad acqua', e: 4, t: .3, d: 4, fatto: 'La ruota del mulino gira.' },
  { id: 'ponte2', ponte: 1, n: 'Ponte lungo', e: 4, t: .7, d: 7, fatto: 'Il ponte lungo collega i due quartieri.' },
  { id: 'duomo', l: 'tempio', n: 'Duomo', e: 5, t: .3, d: 13, fatto: 'La cupola è chiusa. La si vede da tutta la valle.' },
  { id: 'faro', l: 'faro', n: 'Faro', e: 6, t: .2, d: 5, fatto: 'Il faro si accende. Nessuna barca si perde più.' },
  { id: 'stazione', l: 'stazione', n: 'Stazione', e: 6, t: .45, d: 6, fatto: 'Arriva il primo treno. In piazza c’è la banda.' },
  { id: 'pale', n: 'Pale eoliche', e: 8, t: .3, d: 5, fatto: 'Sulle colline girano le pale. L’elettricità la porta il vento.' }];
for (const o of OPERE) { o.da = EPOCHE[o.e].da + EPOCHE[o.e].g * o.t; o.a = o.da + o.d; }
const opera = (id, gf) => { const o = OPERE.find(o => o.id === id); return clamp((gf - o.da) / o.d); };
/* che cosa c'e' in un luogo adesso: l'ultima opera, e quella di prima finche' la nuova non parte */
const inLuogoOra = (l, gf) => { let u = null; for (const o of OPERE) if (o.l === l && gf >= o.da) u = o; return u; };
/* centro della piazza: [da che epoca, cosa] */
const CENTRO_P = ['fuoco', 'fuoco', 'pietra', 'statua', 'pozzo', 'fontana', 'fontana', 'fontana', 'fontana', 'fontana'];

/* ---------- momenti difficili: succedono da soli, mai per colpa di chi guarda, e la citta' si rialza sempre ----------
   e epoca, t momento, d durata in giorni, n case colpite */
const GUAI = [
  { k: 'piena', e: 1, t: .37, d: .9, n: 2, su: 'Il fiume esce dagli argini. Tutti in alto, sulla collina.', giu: 'L’acqua si ritira. La terra bagnata sarà la più fertile.' },
  { k: 'razzia', e: 2, t: .68, d: 1.1, n: 3, su: 'Uomini armati scendono dalle colline. Vogliono il ferro e il grano.', giu: 'Se ne vanno. Nessuno si arrende: si ricomincia da capo, insieme.' },
  { k: 'incendio', e: 3, t: .5, d: .5, n: 5, su: 'Una lucerna cade, un tetto prende fuoco. Il vento fa il resto.', giu: 'L’incendio è spento. Le case nuove avranno muri più spessi.' },
  { k: 'assedio', e: 4, t: .6, d: 2.6, n: 4, su: 'Un esercito si accampa nella valle. Il ponte del castello si alza.', giu: 'L’assedio è finito. Le campane suonano per un’ora intera.' },
  { k: 'febbre', e: 4, t: .86, d: 2, n: 0, su: 'La febbre gira per le case. Si sta dentro, e ci si parla dalle finestre.', giu: 'La febbre passa. In piazza ci si abbraccia di nuovo.' },
  { k: 'incendio', e: 5, t: .62, d: .5, n: 4, su: 'Fuoco nel quartiere delle stoffe! Si fa la catena con i secchi fino al fiume.', giu: 'L’incendio è spento. Chi ha una stanza in più la offre.' },
  { k: 'piena', e: 6, t: .7, d: 1, n: 4, su: 'Piove da giorni e il fiume è salito fino alle case.', giu: 'Il fiume torna nel suo letto. La banda suona mentre si spala il fango.' },
  { k: 'guerra', e: 7, t: .36, d: 4, n: 8, su: 'C’è la guerra. Di notte si spengono tutte le luci.', giu: 'La guerra è finita. Si balla in piazza fino a mattina.' },
  { k: 'tempesta', e: 8, t: .55, d: .8, n: 3, su: 'Una tempesta dal mare porta via tetti e alberi.', giu: 'Torna il sole. Centinaia di persone, con stivali e pale, rimettono tutto a posto.' }];
for (const w of GUAI) { w.g = EPOCHE[w.e].da + EPOCHE[w.e].g * w.t; w.f = w.g + w.d; w.lotti = []; }
/* l'inverno duro capita solo se fuori e' inverno davvero: lo decide la data d'inizio */
const inverno = { da: 0, a: 0 };
const preparaInverno = inizio => {
  inverno.da = inverno.a = 0; for (let i = EVENTI.length - 1; i >= 0; i--) if (EVENTI[i].inv) EVENTI.splice(i, 1);
  for (let d = 9; d < 90; d++) { const x = new Date(inizio + d * 864e5); if (x.getMonth() < 2 && x.getDate() > 4 && x.getDate() < 24) { inverno.da = d + 1; inverno.a = d + 4; EVENTI.push({ g: d + 1, inv: 1, t: 'Un inverno duro. La neve arriva alle ginocchia e ci si stringe tutti vicino al fuoco.', k: 'difficile' }, { g: d + 4, inv: 1, t: 'Il gelo allenta la presa. Il fuoco non si è mai spento.', k: 'opera' }); break; } }
  EVENTI.sort((a, b) => a.g - b.g);
};
const invernoDuro = gf => gf > inverno.da && gf < inverno.a ? 1 : 0;
const guaioOra = gf => { for (const w of GUAI) if (gf >= w.g && gf < w.f) return w; return null; };
/* ---------- cantieri, giorno per giorno ---------- */
const LAV = LOTTI.map(() => []);           /* lavori di ogni lotto, in ordine */
const NL = LOTTI.length, maxDist = LOTTI[NL - 1].dist;
const st = { d: 0, costruiti: 0, campi: 0 };
const lavora = (l, k, da, e, ist) => { const T = TIPI[k], d = ist ? .001 : (T.piatto ? .3 : 1) * DURATA[e] * mix(.8, 1.25, h1(l.seme + da)); const j = { l: l.i, k, e, da: ist ? -1 : da, a: ist ? 0 : da + d, s: floor(h1(l.seme + da * 3.3) * 1e5), storico: false }; LAV[l.i].push(j); return j; };
const ultimo = l => LAV[l.i][LAV[l.i].length - 1];
const casaSu = l => { const u = ultimo(l); return u && !TIPI[u.k].piatto; };
const scegliTipo = (r, e, l) => { const z = l.dist / maxDist / .8, c = SCELTE[e].filter(s => z >= s[2] - .05 && z <= s[3] + .05), T = c.length ? c : SCELTE[e]; let q = r() * T.reduce((a, s) => a + s[1], 0); for (const s of T) if ((q -= s[1]) <= 0) return s[0]; return T[0][0]; };
const giornoLavori = d => {
  const r = caso(d * 31 + 7 + SM), e = epocaDi(d), pe = parteEpoca(d), raggiunge = opera('ponte1', d) >= 1;
  if (d === 1) { for (let i = 0; i < 2; i++) lavora(LOTTI[i], 'tenda', 0, 0, 1); lavora(LOTTI[3], 'tendone', 1.0001, 0).a = 1.6; st.costruiti = 3; return; }
  for (const w of GUAI) if (floor(w.g) === d && w.n) { /* case colpite, vicine tra loro, e il cantiere che le rifa' */
    const q = caso(w.g * 97 + SM), v = LOTTI.filter(l => casaSu(l) && ultimo(l).a < d && !ultimo(l).storico), c = w.k === 'piena' ? { x: 9, y: -4 } : v.length ? q.uno(v) : null; if (!c) continue; v.sort((a, b) => hypot(a.x - c.x, a.y - c.y) - hypot(b.x - c.x, b.y - c.y));
    v.slice(0, w.n).forEach((l, i) => { const g = w.g + w.d * (.12 + .6 * i / w.n), u = ultimo(l), m = lavora(l, 'macerie', g, w.e); m.a = g + .001; m.era = u.k; w.lotti.push(l.i); lavora(l, scegliTipo(q, w.e, l), w.f + .3 + i * .45, w.e); });
  }
  const liberi = LOTTI.filter(l => (!l.oltre || raggiunge) && !casaSu(l));
  /* case nuove, sempre un po' piu' in la' */
  let n = floor(curvaEp(d, 'case', 3) + .5) - st.costruiti; while (n-- > 0 && liberi.length) { const l = liberi.splice(floor(r() * min(5, liberi.length)), 1)[0]; if (ultimo(l)) st.campi--; lavora(l, scegliTipo(r, e, l), d + r() * .75, e); st.costruiti++; }
  /* campi, dove la citta' finisce */
  const bordo = curvaEp(d, 'case', 3) + 7; if (st.campi < NCAMPI[e] && r() < .5) { const v = LOTTI.filter(l => l.i > bordo && l.i < bordo + 44 && !ultimo(l) && (!l.oltre || raggiunge)); if (v.length) { lavora(r.uno(v.slice(0, 14)), r.uno(CAMPI[e]), d + r() * .7, e); st.campi++; } }
  if (e > 1) for (const l of LOTTI) { const u = ultimo(l); if (u && TIPI[u.k].piatto && u.e < e && r() < .012 && u.a < d) { lavora(l, r.uno(CAMPI[e]), d + r() * .7, e); } }
  /* le case vecchie lasciano il posto alle nuove; qualcuna resta per sempre */
  if (e > 0) {
    const v = LOTTI.filter(l => casaSu(l) && ultimo(l).e < e && ultimo(l).a < d - 1 && !ultimo(l).storico), g = max(3, (1 - pe) * EPOCHE[e].g * .85), q = min(4, v.length / g), k = floor(q) + (r() < q % 1 ? 1 : 0);
    v.sort((a, b) => ultimo(a).e - ultimo(b).e || h1(a.seme) - h1(b.seme));
    for (let i = 0; i < k && v.length; i++) { const l = v.shift(), u = ultimo(l); if (u.e >= 3 && u.e < 8 && r() < .2) { u.storico = true; i--; continue; } lavora(l, scegliTipo(r, e, l), d + r() * .8, e); }
  }
  /* finita la storia, qualche ritocco ogni tanto */
  if (e === 9 && r() < .3) { const v = LOTTI.filter(l => casaSu(l) && ultimo(l).a < d - 60 && !ultimo(l).storico); if (v.length) lavora(r.uno(v), scegliTipo(r, 9, r.uno(v)), d + r() * .7, 9); }
};
/* che cosa si vede su un lotto al momento gf: {j, p} con p da 0 a 1 (1 = finito), prec = quello di prima mentre si smonta */
const suLotto = (i, gf) => { const L = LAV[i]; for (let k = L.length - 1; k >= 0; k--) if (gf >= L[k].da) { const j = L[k]; return { j, p: clamp((gf - j.da) / (j.a - j.da)), prec: k ? L[k - 1] : null }; } return null; };

/* ---------- abitanti ---------- */
const NOMI_EP = [
  ['Aru,Tok,Nam,Bru,Oro,Kan,Uto,Dak,Mor,Ebo,Rok,Tam', 'Ama,Lua,Iri,Uma,Nea,Osa,Mei,Ila,Suna,Awa,Eda,Rua'],
  ['Baro,Tano,Orso,Leno,Mako,Ruro,Dino,Karo,Belo,Tiro,Vano,Siro', 'Mira,Tala,Nora,Sela,Dana,Rina,Vela,Lina,Oria,Zena,Isa,Bruna'],
  ['Pacuvio,Ovio,Vibio,Trebio,Numerio,Gavio,Stazio,Erennio,Minazio,Papio,Salvio,Vario', 'Vibia,Ovia,Pacia,Trebia,Gavia,Salvia,Eria,Paola,Varia,Mamia,Numeria,Statia'],
  ['Marco,Lucio,Gaio,Tito,Quinto,Publio,Aulo,Decimo,Sesto,Flavio,Livio,Ovidio', 'Livia,Giulia,Claudia,Flavia,Cornelia,Lucilla,Valeria,Drusilla,Aurelia,Marzia,Silvia,Ottavia'],
  ['Berardo,Guido,Rinaldo,Ugo,Oddo,Lapo,Baldo,Tommaso,Celestino,Gualtiero,Manfredi,Pietro', 'Gemma,Lapa,Berta,Matilde,Chiara,Bice,Adelina,Ginevra,Isolda,Fiore,Costanza,Agnese'],
  ['Lorenzo,Cosimo,Raffaello,Sandro,Leonardo,Nicolò,Filippo,Cola,Ludovico,Jacopo,Ascanio,Fabrizio', 'Beatrice,Isabella,Lucrezia,Simonetta,Ippolita,Caterina,Vittoria,Laura,Bianca,Fiammetta,Eleonora,Violante'],
  ['Giuseppe,Vittorio,Umberto,Gabriele,Domenico,Achille,Carlo,Ettore,Luigi,Antonio,Camillo,Oreste', 'Assunta,Margherita,Concetta,Adele,Teresa,Rosina,Carolina,Filomena,Amalia,Elvira,Ida,Virginia'],
  ['Mario,Franco,Sergio,Dino,Enzo,Bruno,Aldo,Gino,Renato,Ennio,Walter,Nino', 'Anna,Giuliana,Franca,Loredana,Mirella,Carla,Luciana,Rosanna,Piera,Ornella,Wanda,Marisa'],
  ['Luca,Matteo,Andrea,Davide,Simone,Alessio,Federico,Marco,Edoardo,Gabriele,Riccardo,Samuele', 'Barbara,Sara,Giulia,Martina,Alice,Elisa,Chiara,Francesca,Giorgia,Sofia,Aurora,Marta'],
  ['Leo,Elio,Noè,Orion,Teo,Sole,Milo,Zeno,Ariel,Nilo,Brando,Kai', 'Luna,Nova,Stella,Alba,Iris,Mia,Gaia,Zoe,Lea,Cielo,Vega,Ambra']].map(c => c.map(s => s.split(',')));
const LAVORI = [
  ['Raccoglie bacche', 'Va a caccia', 'Scheggia la selce', 'Tiene vivo il fuoco', 'Concia le pelli', 'Dipinge con l’ocra', 'Pesca con le mani'],
  ['Semina il grano', 'Alleva le pecore', 'Fa i vasi', 'Tesse la lana', 'Pesca nel fiume', 'Macina il grano', 'Intreccia i cesti'],
  ['Lavora il ferro', 'Fonde il bronzo', 'Guida il carro', 'Semina il farro', 'Alleva le pecore', 'Pesca in mare', 'Tesse la lana', 'Scambia le merci'],
  ['Lastrica le strade', 'Fa il muratore', 'Vende olio e vino', 'Cura la vigna', 'Insegna a leggere', 'Recita a teatro', 'Pesca in mare', 'Cuoce il pane', 'Fa mosaici'],
  ['Fa il fabbro', 'Cuoce il pane', 'Alleva le pecore', 'Fa il muratore', 'Copia i libri', 'Suona il liuto', 'Tesse la lana', 'Fa la guardia al castello', 'Vende al mercato', 'Pesca in mare'],
  ['Dipinge', 'Scolpisce il marmo', 'Stampa i libri', 'Cuce i vestiti', 'Studia le stelle', 'Fa il muratore', 'Vende stoffe', 'Cura i giardini', 'Pesca in mare', 'Compone musica'],
  ['Lavora in fabbrica', 'Guida il treno', 'Insegna a scuola', 'Accende i lampioni', 'Vende i giornali', 'Fa il muratore', 'Cuce i vestiti', 'Suona nella banda', 'Pesca in mare', 'Cura i malati'],
  ['Ripara automobili', 'Proietta i film', 'Fa il caffè al bar', 'Insegna a scuola', 'Guida il tram', 'Fa il muratore', 'Scrive per il giornale', 'Pesca in mare', 'Vende gelati', 'Lavora in ufficio'],
  ['Programma computer', 'Insegna a scuola', 'Fa il caffè al bar', 'Cura i malati', 'Progetta case', 'Coltiva bio', 'Consegna pacchi', 'Fa il muratore', 'Suona in un gruppo', 'Studia'],
  ['Coltiva sui tetti', 'Ripara i robot', 'Disegna le nuvole', 'Insegna a scuola', 'Cura il mare', 'Racconta le storie antiche', 'Fa il caffè al bar', 'Studia le stelle', 'Costruisce case']];
const GENTE = [], FAM = []; /* tutti quelli mai vissuti; famiglie {id, casa} */
const ETA_ADULTO = 17, eta = (p, gf) => floor(gf - p.nato);
const nasce = (d, sesso, fam, ma, pa, r) => { const e = epocaDi(max(1, d)), l = NOMI_EP[e][sesso ? 1 : 0]; let n = r.uno(l); for (let i = 0; i < 6 && GENTE.slice(-70).some(p => p.n === n && !p.via); i++) n = r.uno(l); const p = { id: GENTE.length, n, f: sesso, nato: d, muore: d + r.tra(66, 92), fam, ma, pa, con: null, h: r(), arriva: d, m: floor(r() * 1e4) }; GENTE.push(p); return p; };
const nuovaFam = casa => { const f = { id: FAM.length, casa }; FAM.push(f); return f.id; };
const vivo = (p, gf) => gf >= p.arriva && gf < p.muore;
const EVENTI = []; /* {g, t, k} k: opera, nascita, arrivo, scoperta, addio, coppia */
const abitatiDa = d => LOTTI.map((l, i) => { const s = suLotto(i, d + 1); return s ? TIPI[s.j.k].q : 0; });
let vivi = [];
const cercaCasa = (q, r, d) => { const occ = new Map(); for (const p of vivi) { const c = FAM[p.fam].casa; occ.set(c, (occ.get(c) || 0) + 1); } let m = -1, mv = -99; for (let i = 0; i < NL; i++) { if (!q[i]) continue; const v = q[i] - (occ.get(i) || 0) + h1(i + d) * .5; if (v > mv) { mv = v; m = i; } } return m < 0 ? 0 : m; };
const giornoGente = d => {
  const r = caso(d * 77 + 13 + SM), q = abitatiDa(d);
  if (d === 1) {
    const mk = (casa, l) => { const f = nuovaFam(casa); let a, b; for (const [e, s] of l) { const p = nasce(1 - e, s, f, null, null, r); p.arriva = -99; p.muore = max(p.muore, 1 + 14 + r() * 20); vivi.push(p); if (!a) a = p; else if (!b) { b = p; a.con = b.id; b.con = a.id; } else { p.ma = (a.f ? a : b).id; p.pa = (a.f ? b : a).id; } } };
    mk(0, [[27.4, 0], [25.2, 1], [6.3, 0], [2.4, 1]]); mk(1, [[33.1, 1], [35.7, 0], [11.8, 1]]); EVENTI.push({ g: 1, t: 'Sette persone si fermano vicino al fiume. C’è acqua, ci sono bacche. Restano.', k: 'arrivo' }); return;
  }
  for (const p of vivi) if (p.muore < d + 1 && p.muore >= d) EVENTI.push({ g: p.muore, t: `${p.n} ha vissuto ${eta(p, p.muore)} anni felici. Stanotte in cielo c’è una stella in più.`, k: 'addio', p: p.id });
  vivi = vivi.filter(p => p.muore > d + 1); const casePiene = i => q[i] === 0;
  for (const f of new Set(vivi.map(p => p.fam))) if (casePiene(FAM[f].casa)) FAM[f].casa = cercaCasa(q, r, d);
  const pos = curvaEp(d, 'gente', 7), manca = pos - vivi.length;
  /* coppie */
  const soli = vivi.filter(p => p.con === null && eta(p, d) >= 20 && eta(p, d) < 44); for (const a of soli) { if (a.con !== null || r() > .22) continue; const b = soli.find(b => b !== a && b.con === null && b.f !== a.f && b.fam !== a.fam && b.ma !== a.ma && abs(b.nato - a.nato) < 11); if (!b) continue; a.con = b.id; b.con = a.id; const f = nuovaFam(cercaCasa(q, r, d)); a.fam = b.fam = f; EVENTI.push({ g: d + .3 + r() * .5, t: `${a.n} e ${b.n} vanno a vivere insieme.`, k: 'coppia', p: a.id }); }
  /* nascite */
  const madri = vivi.filter(p => p.f && p.con !== null && eta(p, d) >= 19 && eta(p, d) < 42 && GENTE[p.con].muore > d); let nasc = 0;
  for (const m of madri) { const figli = vivi.filter(x => x.ma === m.id).length, ult = GENTE.filter(x => x.ma === m.id).reduce((a, x) => max(a, x.nato), -99); if (d - ult < 2.2) continue; const pr = (manca > 0 ? .16 : .035) * (figli > 3 ? .2 : 1) * (madri.length < 6 ? 1.5 : 1); if (r() < pr) { const b = nasce(d + r(), r() < .5 ? 1 : 0, m.fam, m.id, m.con, r); vivi.push(b); nasc++; EVENTI.push({ g: b.nato, t: `È nat${b.f ? 'a' : 'o'} ${b.n}, figli${b.f ? 'a' : 'o'} di ${m.n} e ${GENTE[m.con].n}.`, k: 'nascita', p: b.id }); } }
  /* chi arriva da lontano */
  if (manca - nasc > 4 + pos * .03 && r() < .6 && d > 3) { const c = cercaCasa(q, r, d), f = nuovaFam(c), g = d + .2 + r() * .6, a = nasce(d - r.tra(22, 33), 1, f, null, null, r), b = nasce(d - r.tra(22, 35), 0, f, null, null, r); a.con = b.id; b.con = a.id; a.arriva = b.arriva = g; vivi.push(a, b); const nf = floor(r() * 3); for (let i = 0; i < nf; i++) { const x = nasce(d - r.tra(1, 13), r() < .5 ? 1 : 0, f, a.id, b.id, r); x.arriva = g; vivi.push(x); } EVENTI.push({ g, t: `Arriva una famiglia da lontano: ${a.n}, ${b.n}${nf ? nf === 1 ? ' e un bambino' : ` e ${nf} bambini` : ''}.`, k: 'arrivo', p: a.id }); }
};

/* ---------- scoperte ---------- */
const SCOPERTE = [
  ['Una scintilla tra due pietre: adesso il fuoco si accende quando serve.', 'Un cane smette di ringhiare e resta a dormire vicino alla brace.', 'Qualcuno lascia l’impronta della mano sulla roccia, con l’ocra rossa.', 'Un osso forato fischia. È il primo flauto.', 'Una pietra legata a un bastone: nasce l’ascia.', 'Le pelli si cuciono con un ago d’osso. L’inverno fa meno paura.', 'Gli ultimi mammut passano verso nord. Tutti si fermano a guardare.', 'Una vecchia racconta una storia e nessuno va a dormire.'],
  ['Un seme caduto è diventato spiga. L’anno dopo lo fanno apposta.', 'Le pecore restano nel recinto, e sembrano contente.', 'L’argilla vicino al fuoco diventa dura: nasce il primo vaso.', 'Acqua e farina su una pietra calda. È il pane.', 'La lana diventa filo, il filo diventa coperta.', 'Un tronco scavato galleggia. Il fiume diventa una strada.', 'Il latte dimenticato è diventato formaggio.', 'Un gatto arancione decide che il granaio è suo.', 'Si contano i giorni con le tacche su un osso.'],
  ['Una pietra verde nel fuoco cola come acqua: è il rame.', 'Rame e stagno insieme: nasce il bronzo.', 'La ruota. Sembra ovvia, adesso.', 'Il ferro è più duro di tutto quello che c’era prima.', 'L’aratro di ferro apre la terra come burro.', 'Una nave straniera porta perle blu e parole nuove.', 'Si scrivono i primi segni. Dicono: tre sacchi di farro.', 'L’uva pestata e dimenticata è diventata vino.', 'I guerrieri si salutano e tornano a casa a mietere.'],
  ['La strada di pietra arriva fino alla città grande.', 'Un arco sta su da solo. Il muratore ci si siede sotto per dimostrarlo.', 'In piazza si legge la legge ad alta voce.', 'Il primo mosaico raffigura un gatto. Arancione.', 'Al teatro ridono anche i senatori.', 'Si scalda il pavimento con l’aria calda. Nessuno vuole più uscire.', 'Il vetro soffiato: si vede il vino senza aprire la brocca.', 'Un medico mette in ordine le erbe e scrive a cosa servono.', 'Un poeta di queste parti scrive d’amore.', 'I vigili di notte spengono un incendio in tempo.'],
  ['Il mulino macina da solo: basta il fiume.', 'I monaci salvano i libri copiandoli, uno per uno.', 'Al mercato arrivano le spezie. Tutto sa di lontano.', 'Gli occhiali! Il vecchio copista piange di gioia.', 'La campana dà l’ora a tutta la valle.', 'Un cantastorie resta tre giorni e se ne va con un maiale.', 'Le pecore scendono al mare per l’inverno e tornano in primavera.', 'I primi confetti si regalano agli sposi.', 'La bussola punta sempre dalla stessa parte.', 'Un pellegrino scambia una storia per una zuppa.', 'I vetri colorati fanno un arcobaleno sul pavimento.'],
  ['Una macchina stampa cento pagine in un’ora.', 'Un ragazzo guarda la luna con due lenti e vede le montagne.', 'Il pittore usa la fornaia come modella per una regina.', 'Arrivano i pomodori. Nessuno si fida, all’inizio.', 'La prima ricetta della pasta col pomodoro fa litigare tutti.', 'Si suona in piazza ogni domenica.', 'Un architetto disegna la città come la vorrebbe.', 'Un inventore prova a volare dal castello. Atterra nel fieno.', 'Il caffè arriva dal porto, e la gente parla più in fretta.'],
  ['Il telaio a vapore fa il lavoro di dieci mani.', 'I lampioni si accendono tutti insieme.', 'La scuola è per tutti, anche per chi porta le pecore.', 'Una fotografia: stare fermi, per favore.', 'La mongolfiera passa sopra i tetti.', 'Arriva la corrente. La prima lampadina non si spegne mai.', 'Un dottore si lava le mani, e funziona.', 'Il telefono: una voce da un’altra città.', 'Le biciclette spaventano le galline.', 'I pescatori costruiscono casette di legno sull’acqua.'],
  ['La prima automobile fa più rumore che strada.', 'Al cinema la gente scappa dal treno sullo schermo.', 'La radio canta in tutte le cucine.', 'Le donne votano, e la fila fa il giro della piazza.', 'La macchina del caffè sbuffa nel nuovo bar.', 'La vespa: due persone, una sciarpa, il lungomare.', 'La televisione arriva al bar. Tutti in piedi, dietro.', 'Un uomo cammina sulla Luna. Stanotte nessuno dorme.', 'Il frigorifero manda in pensione il venditore di ghiaccio.', 'Il primo computer occupa una stanza intera.'],
  ['Tutti hanno un telefono in tasca. Qualcuno alza ancora gli occhi.', 'Le strade del centro tornano a chi cammina.', 'I pannelli sui tetti bevono il sole.', 'Il vecchio cinema riapre, con le poltrone rosse.', 'Una bambina ritrova la mano di ocra sulla roccia. Ci appoggia la sua: è uguale.', 'Un gatto arancione dorme sul cofano di un’auto elettrica.', 'Il pane si fa ancora come allora: acqua, farina e fuoco.', 'Sulla riva torna a nidificare il fratino.'],
  ['Gli alberi crescono anche sui palazzi.', 'Il fiume è così pulito che si vede il fondo.', 'Un robot impara a fare la pasta. Quasi.', 'Le macchine non fanno più rumore. Si sentono i grilli.', 'Dal porto parte una nave senza motore e senza fumo.', 'Qualcuno saluta la valle da una stazione tra le stelle.', 'Si pianta un albero per ogni bambino.', 'Attorno al fuoco, in piazza, si raccontano le storie dell’inizio.', 'Un gatto arancione guarda tutto dal tetto più alto. Come sempre.', 'Una scuola insegna ad ascoltare.', 'I ghiacciai ricominciano a crescere.', 'Una lingua dimenticata torna in una canzone.']];
const scoperteDi = i => { const e = EPOCHE[i], n = SCOPERTE[i].length; return SCOPERTE[i].map((t, k) => ({ g: e.da + (e.arco || e.g) * (k + .45) / n, t, k: 'scoperta' })); };
for (let i = 0; i < 10; i++) { EVENTI.push(...scoperteDi(i)); if (i) EVENTI.push({ g: EPOCHE[i].da, t: `Comincia una nuova epoca: ${EPOCHE[i].nome}. ${EPOCHE[i].detto}.`, k: 'epoca' }); }
for (const o of OPERE) EVENTI.push({ g: o.da, t: `Si comincia a costruire: ${o.n.toLowerCase()}.`, k: 'cantiere' }, { g: o.a, t: o.fatto, k: 'opera' });

for (const w of GUAI) EVENTI.push({ g: w.g, t: w.su, k: 'difficile' }, { g: w.f, t: w.giu, k: 'opera' });

/* calcola la storia fino al giorno chiesto (una volta sola per giorno) */
const finoA = gf => { const D = ceil(gf) + 1; if (st.d >= D) return; while (st.d < D) { st.d++; giornoLavori(st.d); giornoGente(st.d); if (typeof STIRPI !== 'undefined') STIRPI.giorno(st.d); } EVENTI.sort((a, b) => a.g - b.g); };
const abitanti = gf => { const l = []; for (const p of GENTE) if (vivo(p, gf)) l.push(p); return l; };
const mestiere = (p, gf) => { const a = eta(p, gf); if (a < 1) return 'Appena nat' + (p.f ? 'a' : 'o'); if (a < 4) return 'Impara a camminare'; if (a < 13) return 'Gioca tutto il giorno'; if (a < ETA_ADULTO) return 'Impara un mestiere'; if (a > 72) return 'Racconta storie'; const e = epocaDi(gf), l = LAVORI[e]; return l[p.m % l.length]; };
