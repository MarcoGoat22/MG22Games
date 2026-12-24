// La Forchetta di Claude: regole del gioco. Nessun disegno qui: si può provare anche senza pagina.
(function (G) {
'use strict';
const D = G.D, ST = G.STORIE;
const GIORNO = 8 * 3600;              // una giornata di gioco dura 8 ore vere, a velocità normale
const CLIENTI_BASE = 150;             // clienti al giorno per un locale medio
const M = { S: null, eventi: {} };
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const int = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
M.util = { rnd, int, pick, clamp, uid };
M.GIORNO = GIORNO;

// piccolo sistema di avvisi verso l'interfaccia
const ascolta = {};
M.su = (e, f) => { (ascolta[e] = ascolta[e] || []).push(f); };
const di = (e, x) => { if (!M.muto) (ascolta[e] || []).forEach(f => f(x)); };
M.di = di;

// numeri casuali ripetibili, per annunci e facciate
function seme(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
M.seme = seme;

// ---------- luoghi ----------
let _com = null;
M.comuni = () => _com || (_com = Object.fromEntries((G.ABRUZZO || G.window.ABRUZZO).comuni.map(c => [c[1], { cod: c[0], nome: c[1], prov: c[2], ab: c[3], x: c[4], y: c[5], d: c[6] }])));
M.fascia = nome => D.COSTA.includes(nome) ? 'costa' : (M.comuni()[nome].prov === 'AQ' || ['Pietracamela', 'Castelli', "Isola del Gran Sasso d'Italia", 'Crognaleto', 'Rocca Santa Maria', 'Valle Castellana', 'Cortino', 'Fano Adriano', 'Caramanico Terme', "Sant'Eufemia a Maiella", 'Palena', 'Pizzoferrato', 'Gamberale', 'Fara San Martino', 'Pretoro', 'Montenerodomo'].includes(nome)) ? 'montagna' : 'collina';
M.zone = nome => {
  if (D.CURATI[nome]) return D.CURATI[nome].zone.map(z => ({ nome: z[0], pass: z[1], testo: z[2], vie: z[3] }));
  const c = M.comuni()[nome], f = M.fascia(nome), g = clamp(.42 + Math.log10(Math.max(c.ab, 80)) * .165, .72, 1.28), t = D.TURISMO.includes(nome) ? .14 : 0;
  const z = [{ nome: c.ab > 8000 ? 'Centro' : 'In paese', pass: g + t, testo: c.ab > 8000 ? 'Negozi, uffici e passeggio.' : 'La piazza, la chiesa, due panchine.', vie: ['In piazza', 'Lungo il corso', 'Vicino al municipio'] }];
  if (f === 'costa') z.push({ nome: 'Lungomare', pass: g + t + .12, testo: 'Vista mare e sabbia sulle scarpe.', vie: ['Sul lungomare', 'Vicino agli stabilimenti'] });
  if (c.ab > 3000) z.push({ nome: 'Zona della stazione e dei viali', pass: g + t - .1, testo: 'Comodo, si parcheggia.', vie: ['Sul viale', 'Vicino alla stazione delle corriere'] });
  if (f === 'montagna') z.push({ nome: 'Fuori dal paese', pass: g + t - .12, testo: 'Prati, vento e camminatori affamati.', vie: ['Lungo il sentiero', 'Alla fontana'] });
  else z.push({ nome: 'Fuori dal paese', pass: g - .15, testo: 'Tra gli ulivi, con il cortile.', vie: ['Lungo la provinciale', 'Tra gli ulivi'] });
  return z.map(k => ({ ...k, pass: Math.round(clamp(k.pass, .6, 1.5) * 100) / 100 }));
};
const TITOLI = ['Ex bottega di {x}', 'Locale d’angolo', 'Piano terra con volte', 'Vecchio forno', 'Ex officina di {x}', 'Locale con cortile', 'Due stanze e una vetrina', 'Ex merceria', 'Locale con soppalco', 'Bottega ristrutturata'];
const CHI = ['un barbiere', 'un sarto', 'un falegname', 'un calzolaio', 'un fotografo', 'un orologiaio', 'un arrotino'];
const PRO = ['Vetrina grande', 'Forno già in muratura', 'Pavimento originale', 'Luce tutto il giorno', 'Cantina asciutta', 'Tavolini fuori', 'Vicini simpatici', 'Canna fumaria a norma', 'Soffitto alto', 'Un glicine sulla porta'];
const CONTRO = ['Insegna da rifare', 'La porta cigola', 'Parcheggio lontano', 'Un gradino di troppo', 'Campane molto vicine', 'Bagno minuscolo', 'Tubi rumorosi', 'Poca luce d’inverno', 'Il citofono fischia'];
// gli annunci cambiano ogni 4 giornate di gioco
M.annunci = (comune, zona, via) => {
  const S = M.S, g = Math.floor(S.giorno / 4), z = M.zone(comune).find(k => k.nome === zona), r = seme([comune, zona, via, g, S.id].join('|')), p = a => a[Math.floor(r() * a.length)];
  const n = 2 + Math.floor(r() * 2.4), out = [];
  for (let i = 0; i < n; i++) {
    const posti = 12 + Math.floor(r() * 5) * 4, pass = clamp(Math.round((z.pass + (r() - .5) * .16) * 100) / 100, .6, 1.65), stato = r();
    const mq = Math.round(posti * 2.4 + r() * 22), id = [comune, via, g, i].join('|');
    let prezzo = 230 * posti * Math.pow(pass, 3.1) * (.8 + stato * .45);
    prezzo = Math.round(prezzo / 50) * 50;
    const affitto = Math.round((18 + posti * 1.5) * Math.pow(pass, 1.7));
    if (S.locali.some(l => l.annuncio === id)) continue;
    out.push({ id, comune, zona, via, civico: 1 + Math.floor(r() * 90), titolo: p(TITOLI).replace('{x}', p(CHI)), posti, mq, pass, prezzo, affitto, pro: p(PRO), contro: stato > .85 ? 'Nessun difetto evidente' : p(CONTRO), stato, seme: Math.floor(r() * 1e9), trattato: S.trattative[id] });
  }
  return out;
};
M.prezzoAnnuncio = a => M.S.trattative[a.id] ? M.S.trattative[a.id] : a.prezzo;
M.tratta = a => {
  if (M.S.trattative[a.id]) return null;
  const ok = Math.random() < .7, p = ok ? Math.round(a.prezzo * rnd(.86, .95) / 50) * 50 : a.prezzo;
  M.S.trattative[a.id] = p; salva(); return { ok, p };
};

// ---------- tempo e meteo ----------
M.fase = (t = M.S.t) => { let f = D.FASI[0]; for (const x of D.FASI) if (t >= x.da) f = x; return f; };
M.data = () => `${M.S.dm} ${D.MESI[M.S.mese]}`;
M.stagione = m => ['inverno', 'inverno', 'primavera', 'primavera', 'primavera', 'estate', 'estate', 'estate', 'autunno', 'autunno', 'autunno', 'inverno'][m];
function nuovoMeteo() {
  const m = M.S.mese, inv = [11, 0, 1].includes(m), est = [5, 6, 7].includes(m), out = {};
  for (const f of ['costa', 'collina', 'montagna']) {
    const due = () => { const r = Math.random(), piove = est ? .14 : inv ? .34 : .36, nuv = est ? .18 : .3;
      if (r < piove) { if ((f === 'montagna' && (inv || m === 2 || m === 10) && Math.random() < .75) || (f === 'collina' && inv && Math.random() < .4) || (f === 'costa' && inv && Math.random() < .15)) return 'neve'; return 'pioggia'; }
      return r < piove + nuv ? 'nuvole' : 'sole'; };
    const a = due(); out[f] = [a, Math.random() < .55 ? a : due()];
  }
  M.S.meteo = out;
}
M.meteo = (loc, t = M.S.t) => { const m = M.S.meteo[M.fascia(loc.comune)]; return m[t < .5 ? 0 : 1]; };
const pesoT = (loc, t) => {
  if (t < .05 || t > .94) return 0;
  const a = [0, 1, 2, 3].map(i => loc.tipi.reduce((s, k) => s + D.TIPI[k].pesi[i], 0) / loc.tipi.length);
  const i = t < .38 ? 0 : t < .54 ? 1 : t < .66 ? 2 : 3, larg = [.33, .16, .12, .28];
  const tot = a.reduce((s, x, j) => s + x * larg[j], 0), da = [.05, .38, .54, .66][i], u = (t - da) / larg[i];
  const onda = i === 0 || i === 3 ? .55 + .9 * Math.sin(Math.PI * clamp(u, 0, 1)) ** 1 : 1;    // pranzo e cena salgono e scendono
  return a[i] * onda / tot;
};
M.pesoT = pesoT;

// ---------- partita ----------
M.nuova = ({ comune, via, zona, tipo, nome, tema }) => {
  const ora = new Date(), S = M.S = { v: 1, id: uid(), creato: Date.now(), ultimo: Date.now(), cassa: 2600, giorno: 1, mese: ora.getMonth(), dm: clamp(Math.ceil(ora.getDate() / 3.1), 1, 10), t: .049, stato: 'aperto', vel: 1,
    locali: [], attivo: null, abituali: {}, oggiEv: [], coda: [], evVisti: {}, registro: [], prestito: 0, tregua: 0, ricette: [], quaderno: {}, scelte: [], candidati: [], trattative: {}, meteo: null, traguardi: {}, diario: [], effetti: [],
    stat: { serviti: 0, perfetti: 0, carezze: 0, incasso: 0, mano: 0 }, viste: {}, assenza: null };
  for (const p of Object.values(D.PIATTI)) if (p.tipo === tipo && p.base) S.ricette.push(p.id);
  nuovoMeteo();
  const z = M.zone(comune).find(k => k.nome === zona);
  const l = creaLocale({ comune, zona, via, civico: int(2, 40), posti: 12, pass: 1, affitto: 38, prezzo: 2400, id: 'inizio' }, tipo, nome, tema || 'base');
  l.passVero = z.pass; S.attivo = l.id;
  const cuoco = creaPersona('cucina', 3); cuoco.pregio = 'solare'; cuoco.difetto = 'sonno'; l.staff.push(cuoco); l.cuocoIniziale = cuoco.id;
  nuoviCandidati(); pianificaEventi();
  nota(`Si apre ${l.nome}, a ${l.comune}. ${cuoco.nome} accende il primo fuoco.`);
  return S;
};
function creaLocale(a, tipo, nome, tema) {
  const S = M.S, arr = tema === 'base' ? { ...D.ARREDO_BASE } : { ...D.ARREDO_BASE, ...D.TEMI[tema].v };
  const l = { id: uid(), annuncio: a.id, nome, comune: a.comune, zona: a.zona, via: a.via, civico: a.civico, posti: a.posti, pass: a.pass, affitto: a.affitto, valore: a.prezzo, tipi: [tipo],
    menu: [], scorte: {}, auto: true, arredo: arr, tema: tema === 'base' ? null : tema, migl: { tavoli: 0, cucina: 0, magazzino: 0, insegna: 0 }, staff: [], rep: 3.4, nota: 22, rec: [], nrec: 0, delega: false, oggi: oggiVuoto(), storico: [], acc: rnd(.3, .9), aperto: S.giorno, posate: arr && Object.keys(arr).length ? { ...arr } : {}, comprati: {} };
  for (const [k, v] of Object.entries(arr)) (l.comprati[k] = l.comprati[k] || []).push(v);
  for (const id of S.ricette) if (D.PIATTI[id].tipo === tipo) l.menu.push({ id, prezzo: D.PIATTI[id].prezzo });
  for (const k in D.INGR) l.scorte[k] = 0;
  S.locali.push(l);
  for (const [k, n] of Object.entries(M.consiglioSpesa(l))) l.scorte[k] = Math.round(n * .7);
  return l;
}
const oggiVuoto = () => ({ clienti: 0, incasso: 0, mance: 0, spesa: 0, persi: 0, stelle: 0, voti: 0, finite: 0, perfetti: 0, piatti: {} });
M.locale = id => M.S.locali.find(l => l.id === id);
M.qui = () => M.locale(M.S.attivo);
const nota = t => { M.S.diario.unshift({ g: M.S.giorno, d: M.data(), t }); M.S.diario.length = Math.min(M.S.diario.length, 80); };
M.nota = nota;
let _salva = () => {}; M.alSalva = f => { _salva = f; }; const salva = () => _salva(); M.salva = salva;
const paga = (n, l) => { M.S.cassa = Math.round((M.S.cassa + n) * 100) / 100; di('cassa', n); };
M.paga = paga;
M.apri = (a, tipo, nome, tema) => {
  const S = M.S, costo = M.prezzoAnnuncio(a) + (tema === 'base' ? 0 : D.TEMI[tema].costo);
  if (S.cassa < costo) return null;
  paga(-costo);
  for (const p of Object.values(D.PIATTI)) if (p.tipo === tipo && p.base && !S.ricette.includes(p.id)) S.ricette.push(p.id);
  const l = creaLocale(a, tipo, nome, tema); l.delega = true;
  l.staff.push(creaPersona('cucina', 2), creaPersona('sala', 2));
  nota(`Nuova apertura: ${nome}, a ${a.comune}, ${a.via}.`); trag(); salva(); return l;
};
M.vendi = l => { if (M.S.locali.length < 2) return 0; const v = M.valoreVendita(l); paga(v); M.S.locali = M.S.locali.filter(x => x !== l); if (M.S.attivo === l.id) M.S.attivo = M.S.locali[0].id; nota(`Hai salutato ${l.nome}. Le chiavi le ha prese una coppia molto emozionata.`); salva(); return v; };
M.valoreVendita = l => Math.round(l.valore * (.55 + l.rep * .05) / 10) * 10;
M.aggiungiTipo = (l, t) => { const c = M.costoTipo(l); if (M.S.cassa < c || l.tipi.length >= 3) return false; paga(-c); l.tipi.push(t); for (const p of Object.values(D.PIATTI)) if (p.tipo === t && p.base) { if (!M.S.ricette.includes(p.id)) M.S.ricette.push(p.id); l.menu.push({ id: p.id, prezzo: p.prezzo }); } trag(); salva(); return true; };
M.costoTipo = l => [0, 650, 1600][l.tipi.length] || 0;
M.cambiaTipo = (l, t) => { if (M.S.cassa < 450) return false; paga(-450); l.tipi = [t]; l.menu = []; for (const p of Object.values(D.PIATTI)) if (p.tipo === t && p.base) { if (!M.S.ricette.includes(p.id)) M.S.ricette.push(p.id); } for (const id of M.S.ricette) if (D.PIATTI[id].tipo === t) l.menu.push({ id, prezzo: D.PIATTI[id].prezzo }); salva(); return true; };

// ---------- numeri del locale ----------
M.ambiente = l => {   // 0..1
  let s = 0; const a = l.arredo;
  for (const k in D.ARREDO) { const v = D.ARREDO[k].voci.find(x => x[0] === a[k]); s += Math.min(v ? v[2] : 0, 200) / 200; }
  let coer = 0; for (const t of Object.values(D.TEMI)) { let n = 0; for (const k in t.v) if (t.v[k] === a[k]) n++; coer = Math.max(coer, n); }
  return clamp(s / 6 * .6 + Math.max(0, coer - 3) / 8 * .4, 0, 1);
};
const capStaff = p => (p.riposo ? 0 : 1) * (38 + 15 * p.liv) * (ST.PREGI[p.pregio].cap || 1) * (ST.DIFETTI[p.difetto].cap || 1) * (.6 + p.umore / 250);
const folla = l => l.tipi.reduce((s, t) => s + D.TIPI[t].folla, 0) / l.tipi.length;
M.capacita = l => {   // quanti clienti al giorno regge la squadra da sola
  const fo = folla(l), cuc = l.staff.filter(p => p.ruolo === 'cucina').reduce((s, p) => s + capStaff(p) * 1.35 * fo, 0), sala = l.staff.filter(p => p.ruolo === 'sala').reduce((s, p) => s + capStaff(p) * 1.25 * fo, 0);
  if (!cuc && !sala) return 0;
  if (!sala) return cuc * .4; if (!cuc) return sala * .35;
  return Math.min(cuc, sala);
};
M.qualStaff = l => { const c = l.staff.filter(p => p.ruolo === 'cucina' && !p.riposo); const base = c.length ? c.reduce((s, p) => s + .46 + p.liv * .045 + (ST.PREGI[p.pregio].qual || 0) + (ST.DIFETTI[p.difetto].qual || 0) + (p.umore - 60) / 500, 0) / c.length : .4; return clamp(base + l.migl.cucina * .04, .25, .98); };
M.modPrezzo = l => { if (!l.menu.length) return 1; return l.menu.reduce((s, m) => s + m.prezzo / D.PIATTI[m.id].prezzo, 0) / l.menu.length; };
const stag = l => { const m = M.S.mese, f = M.fascia(l.comune), tur = D.TURISMO.includes(l.comune) ? 1 : .5; return f === 'costa' ? [.82, .82, .9, 1, 1.05, 1.25, 1.4, 1.45, 1.1, .95, .85, .9][m] : f === 'montagna' ? 1 + tur * [.25, .25, .05, 0, 0, .05, .2, .35, .05, .1, 0, .25][m] : 1; };
const meteoGente = (l, w) => { const caldo = l.tipi.some(t => ['gelateria'].includes(t)), zuppa = l.tipi.some(t => ['ramen', 'bar', 'trattoria', 'pasticceria'].includes(t)); return w === 'sole' ? (caldo ? 1.25 : 1.05) : w === 'nuvole' ? 1 : w === 'pioggia' ? (caldo ? .6 : zuppa ? .97 : .85) : (caldo ? .45 : zuppa ? 1.05 : .82); };
M.richiesta = (l, w = M.meteo(l)) => {
  const eff = M.S.effetti.filter(e => e.loc === l.id).reduce((s, e) => s * e.m, 1), n = l.menu.length, posti = l.posti + l.migl.tavoli * 4;
  const var_ = clamp(.62 + n * .075, .5, 1.12), pr = clamp(1.75 - .75 * M.modPrezzo(l), .35, 1.3);
  const attesa = clamp(.78 + (l.nota / 100) * .5 + (l.rep - 3) * .22, .5, 1.6);
  return CLIENTI_BASE * folla(l) * (.52 + posti / 26) * l.pass * attesa * var_ * pr * stag(l) * meteoGente(l, w) * eff * (1 + l.migl.insegna * .06);
};
M.previsione = l => { const d = M.richiesta(l); return Math.round(l.delega ? Math.min(d, M.capacita(l)) : Math.max(Math.min(d, M.capacita(l)), d * .75)); };
M.consumo = (l, n) => {   // ingredienti per n clienti
  const out = {}, w = l.menu.map(m => pesoPiatto(l, m)), tot = w.reduce((a, b) => a + b, 0) || 1;
  l.menu.forEach((m, i) => { for (const [k, q] of Object.entries(D.PIATTI[m.id].ingr)) out[k] = (out[k] || 0) + n * q * w[i] / tot; });
  return out;
};
M.spazio = l => Math.round(260 * (1 + l.migl.magazzino * .55) * (.7 + l.posti / 40));   // per ingrediente
M.consiglioSpesa = (l, frazione = 1) => { const c = M.consumo(l, M.previsione(l) * 1.12 * frazione), out = {}; for (const k in c) { const s = Math.min(M.spazio(l), Math.ceil(c[k])) - l.scorte[k]; if (s > 0) out[k] = Math.ceil(s); } return out; };
M.prezzoIngr = (k, n = 1) => { const m = M.S.mese, st = (k === 'verdure' || k === 'frutta') ? ([4, 5, 6, 7, 8].includes(m) ? .85 : 1.1) : 1; return D.INGR[k].prezzo * st * n * .8; };
M.compra = (l, k, n, zitto) => { n = Math.min(n, M.spazio(l) - l.scorte[k]); if (n <= 0) return 0; let c = M.prezzoIngr(k, n); if (c > M.S.cassa) { n = Math.floor(M.S.cassa / M.prezzoIngr(k)); if (n <= 0) return 0; c = M.prezzoIngr(k, n); } l.scorte[k] += n; l.oggi.spesa += c; paga(-c); if (!zitto) salva(); return n; };
M.spesaConsigliata = (l, frazione) => { let c = 0; for (const [k, n] of Object.entries(M.consiglioSpesa(l, frazione))) c += M.prezzoIngr(k, n); return c; };
M.faiSpesa = (l, frazione, zitto) => { let tot = 0; for (const [k, n] of Object.entries(M.consiglioSpesa(l, frazione))) tot += M.compra(l, k, n, true); if (!zitto) salva(); return tot; };

function pesoPiatto(l, m, extra) {
  const p = D.PIATTI[m.id], w = M.meteo(l), est = [5, 6, 7].includes(M.S.mese); let x = 1;
  if (p.gusti.includes('caldo')) x *= w === 'pioggia' || w === 'neve' ? 1.4 : est ? .75 : 1.05;
  if (p.gusti.includes('fresco')) x *= est ? 1.45 : w === 'neve' ? .55 : .9;
  x *= clamp(1.9 - .9 * m.prezzo / p.prezzo, .15, 1.5);
  return x;
}
const disponibile = (l, id) => Object.entries(D.PIATTI[id].ingr).every(([k, q]) => l.scorte[k] >= q);
M.disponibile = disponibile;
M.scegliPiatto = (l, chi) => {
  let v = l.menu.filter(m => disponibile(l, m.id));
  if (chi && chi.niente) v = v.filter(m => !chi.niente.includes(m.id));
  if (!v.length) return null;
  const w = v.map(m => pesoPiatto(l, m) * (chi ? 1 + 1.6 * chi.gusti.filter(g => D.PIATTI[m.id].gusti.includes(g)).length - (D.PIATTI[m.id].gusti.includes(chi.odia) ? .9 : 0) : 1)).map(x => Math.max(.05, x));
  let r = rnd(w.reduce((a, b) => a + b, 0)); for (let i = 0; i < v.length; i++) if ((r -= w[i]) <= 0) return v[i]; return v[v.length - 1];
};
const consuma = (l, id) => { const sp = l.staff.reduce((s, p) => s * (ST.PREGI[p.pregio].spreco ? .93 : 1) * (ST.DIFETTI[p.difetto].spreco ? 1.05 : 1), 1); for (const [k, q] of Object.entries(D.PIATTI[id].ingr)) l.scorte[k] = Math.max(0, l.scorte[k] - q * sp); };
M.prendiIngredienti = consuma;
function riordina(l) {   // spesa automatica, un po' più cara: ci pensa il fornitore
  if (!l.auto && !M.assente) return;
  const c = M.consumo(l, M.previsione(l) * .25);
  if (Object.keys(c).some(k => l.scorte[k] < c[k] * .5 + 4)) { const prima = M.S.cassa; if (M.faiSpesa(l, .6, true)) { const extra = (prima - M.S.cassa) * .06; paga(-extra); l.oggi.spesa += extra; } }
}

// ---------- servire ----------
M.stelle = (l, m, { qual, attesa = .3, chi, mano }) => {
  const p = D.PIATTI[m.id], rap = m.prezzo / p.prezzo; let s = 3.15 + (qual - .5) * 2.7;
  s += (M.ambiente(l) - .25) * .9; s -= Math.max(0, rap - 1) * 2.2; s += Math.max(0, 1 - rap) * .9; s -= Math.max(0, attesa - .55) * 2;
  if (chi) { if (chi.gusti.some(g => p.gusti.includes(g))) s += .35; if (p.gusti.includes(chi.odia)) s -= .7; }
  if (mano) s += .15; s += rnd(-.35, .35);
  return clamp(Math.round(s * 2) / 2, 1, 5);
};
M.servi = (l, m, o) => {
  const S = M.S, p = D.PIATTI[m.id], st = M.stelle(l, m, o); let mancia = 0;
  const mm = l.staff.reduce((s, q) => s * (ST.PREGI[q.pregio].mance || 1) * (ST.DIFETTI[q.difetto].mance || 1), 1);
  if (st >= 4 && Math.random() < (o.mano ? .75 : .3)) mancia = Math.round(m.prezzo * rnd(.05, o.mano ? .28 : .14) * mm * 10) / 10;
  paga(m.prezzo + mancia); const t = l.oggi; t.clienti++; t.incasso += m.prezzo; t.mance += mancia; t.stelle += st; t.voti++; t.piatti[m.id] = (t.piatti[m.id] || 0) + 1;
  S.stat.serviti++; S.stat.incasso += m.prezzo + mancia; if (o.mano) { S.stat.mano++; } if (o.perfetto) { S.stat.perfetti++; t.perfetti++; }
  l.rep += (st - l.rep) * (o.mano ? .008 : .005); l.nota = clamp(l.nota + (st - 3.2) * .016, 0, 100);
  if (Math.random() < (o.mano ? .22 : .035)) recensione(l, m, st, o);
  quaderno(l, p.tipo); trag(l);
  return { st, mancia, tot: m.prezzo + mancia };
};
function recensione(l, m, st, o) {
  const F = ST.FRASI, p = D.PIATTI[m.id], w = M.meteo(l), rap = m.prezzo / p.prezzo; let b = st >= 4 ? F.alto : st >= 3 ? F.medio : F.basso; const r = Math.random();
  if (o.attesa > .8 && st < 4) b = F.attesa; else if (rap > 1.2 && r < .5) b = F.prezzo; else if (rap < .85 && st >= 4 && r < .5) b = F.affare; else if (st >= 4 && r < .14) b = F.gatto; else if (st >= 4 && r < .26 && M.ambiente(l) > .5) b = F.bello; else if (st >= 4 && r < .36 && (w === 'pioggia' || w === 'neve')) b = F[w];
  const rec = { id: uid(), a: pick(ST.AUTORI), st, t: pick(b).replace('{piatto}', st && b.includes(F.neve[0]) ? p.nome.toLowerCase() : p.nome), g: M.S.giorno, d: M.data() };
  if (l.rec[0] && l.rec[0].t === rec.t) return;
  l.rec.unshift(rec); l.rec.length = Math.min(l.rec.length, 24); l.nrec++; di('recensione', { l, rec });
}
M.grazie = (l, r) => { if (r.gr) return; r.gr = 1; l.nota = clamp(l.nota + .6, 0, 100); salva(); };
function quaderno(l, tipo) {
  const S = M.S, v = l.staff.reduce((s, q) => s * (ST.PREGI[q.pregio].ricette || 1), 1); S.quaderno[tipo] = (S.quaderno[tipo] || 0) + v;
  const mancano = Object.values(D.PIATTI).filter(p => p.tipo === tipo && !S.ricette.includes(p.id)); if (!mancano.length) return;
  const serve = M.sogliaRicetta(tipo); if (S.quaderno[tipo] < serve || S.scelte.some(s => s.tipo === tipo)) return;
  S.quaderno[tipo] -= serve; S.scelte.push({ id: uid(), tipo, voci: mancano.sort(() => Math.random() - .5).slice(0, 3).map(p => p.id) }); di('scelta');
}
M.sogliaRicetta = t => 70 + 70 * M.S.ricette.filter(r => D.PIATTI[r].tipo === t && !D.PIATTI[r].base).length;
M.impara = (id, dove) => { const S = M.S; if (!id || S.ricette.includes(id)) return false; S.ricette.push(id); const t = D.PIATTI[id].tipo; for (const l of S.locali) if (l.tipi.includes(t) && l.menu.length < 8) l.menu.push({ id, prezzo: D.PIATTI[id].prezzo }); nota(`Nuova ricetta nel quaderno: ${D.PIATTI[id].nome}.`); trag(); di('ricetta', id); salva(); return true; };
M.scegliRicetta = (s, id) => { M.S.scelte = M.S.scelte.filter(x => x.id !== s.id); M.impara(id); salva(); };
const ricettaCaso = l => { const v = Object.values(D.PIATTI).filter(p => l.tipi.includes(p.tipo) && !M.S.ricette.includes(p.id)), w = v.length ? v : Object.values(D.PIATTI).filter(p => !M.S.ricette.includes(p.id)); return w.length ? pick(w).id : null; };

// cliente servito dietro le quinte, senza disegnarlo
function arrivoAstratto(l, molt = 1) {
  const dom = M.richiesta(l), cap = M.capacita(l);
  if (Math.random() > Math.min(1, cap * molt / Math.max(dom, 1))) { l.oggi.persi++; return; }
  const m = M.scegliPiatto(l); if (!m) { l.oggi.finite++; l.nota = clamp(l.nota - .04, 0, 100); return; }
  consuma(l, m.id); M.servi(l, m, { qual: clamp(M.qualStaff(l) + rnd(-.12, .12), .1, 1), attesa: rnd(.1, .3 + .3 * Math.min(1.5, dom / Math.max(cap, 1))) });
}
M.arrivoAstratto = arrivoAstratto;

// ---------- squadra ----------
const DONNE = new Set(['Alba', 'Ilaria', 'Miriam', 'Zoe', 'Greta', 'Loredana', 'Irina', 'Bianca', 'Serena', 'Olga', 'Marisol', 'Chiara', 'Domenica', 'Noemi', 'Leda', 'Priya', 'Elisa', 'Diletta', 'Concetta', 'Aurora']);
function creaPersona(ruolo, liv = 1) {
  const usati = new Set([...(M.S.locali || []).flatMap(l => l.staff.map(p => p.nome)), ...(M.S.candidati || []).map(p => p.nome)]);
  const nome = pick(ST.NOMI.filter(n => !usati.has(n)).concat(usati.size > 35 ? ST.NOMI : [])), f = DONNE.has(nome);
  const p = { id: uid(), nome, cognome: pick(ST.COGNOMI), f, ruolo, liv, xp: 0, umore: int(66, 82), pregio: pick(Object.keys(ST.PREGI)), difetto: pick(Object.keys(ST.DIFETTI)), storia: int(0, ST.STORIE_STAFF.length - 1), cap: 0, chiacchiere: 0, parlato: 0, riposo: 0, dal: M.S.giorno,
    p: { pelle: int(0, 5), taglio: pick(f ? ['bob', 'lungo', 'ricci', 'chignon', 'coda', 'onde', 'caschetto', 'trecce'] : ['corto', 'spettinato', 'ricci', 'rasato', 'onde', 'frangia', 'calvo']), cap: pick(['#2B1D1A', '#4A2F22', '#6B4128', '#8A4A2A', '#B9793A', '#D8B26A', '#1F1A1E', '#9A3F28']), vestito: ruolo === 'cucina' ? 'cuoco' : 'grembiule', col: pick(['#8A3B4A', '#5F7F6E', '#35576B', '#C77A1F', '#6E7F45', '#7A5A7E']), barba: f ? 0 : pick([0, 0, 1, 2, 3]), occhiali: pick([0, 0, 0, 1, 2]), orecchini: f ? pick([0, 1]) : 0, eta: pick([1, 1, 2, 2, 3]) } };
  p.paga = Math.round(34 + liv * 15 + rnd(-5, 5)); return p;
}
M.gen = (t, p) => t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, a, b) => p && p.f ? b : a);
function nuoviCandidati() { const S = M.S, m = Math.max(1, Math.min(4, 1 + Math.floor(S.stat.serviti / 700))); S.candidati = ['sala', 'cucina', 'sala', pick(['cucina', 'sala'])].map(r => creaPersona(r, int(1, m + 1))); }
M.assumi = (l, p) => { const c = p.paga; if (M.S.cassa < c) return false; if (l.staff.length >= M.maxStaff(l)) return false; paga(-c); M.S.candidati = M.S.candidati.filter(x => x !== p); l.staff.push(p); nota(`${p.nome} entra nella squadra di ${l.nome}.`); trag(); salva(); return true; };
M.maxStaff = l => 4 + l.migl.tavoli;
M.saluta = (l, p) => { l.staff = l.staff.filter(x => x !== p); l.staff.forEach(q => q.umore = clamp(q.umore - 5, 0, 100)); nota(`${p.nome} saluta ${l.nome}. ${p.f ? 'L’avete accompagnata' : 'L’avete accompagnato'} alla porta tutti insieme.`); salva(); };
M.sposta = (da, a, p) => { if (a.staff.length >= M.maxStaff(a)) return false; da.staff = da.staff.filter(x => x !== p); a.staff.push(p); salva(); return true; };
M.premia = (l, p) => { const c = p.paga; if (M.S.cassa < c || p.premiato === M.S.giorno) return false; paga(-c); p.premiato = M.S.giorno; p.umore = clamp(p.umore + 16, 0, 100); salva(); return true; };
M.forma = (l, p) => { const c = M.costoCorso(p); if (M.S.cassa < c || p.liv >= 10) return false; paga(-c); p.liv++; p.xp = 0; p.paga += 13; p.umore = clamp(p.umore + 6, 0, 100); salva(); return true; };
M.costoCorso = p => 120 + p.liv * 130;
M.riposa = (l, p) => { p.riposo = p.riposo ? 0 : 1; salva(); };
M.parla = p => {   // una chiacchiera al giorno, ogni due va avanti la storia
  if (p.parlato === M.S.giorno) return null; p.parlato = M.S.giorno; p.chiacchiere++; p.umore = clamp(p.umore + 6, 0, 100);
  const s = ST.STORIE_STAFF[p.storia]; let r;
  if (p.cap < 3 && p.chiacchiere % 2 === 1) { r = { storia: true, t: M.gen(s[p.cap], p), n: p.cap + 1 }; p.cap++; if (p.cap === 3) { p.liv = Math.min(10, p.liv + 1); p.umore = 100; r.fine = true; nota(`${p.nome}: ${r.t}`); } }
  else r = { t: pick(['Oggi in cucina si canta. Male, ma si canta.', 'Ho sistemato le tazze per altezza. Non so perché, mi calma.', 'Claude mi ha seguito fino in dispensa e poi ha finto di passare di lì.', 'Il tavolo quattro traballa. Ci ho messo sotto un cartoncino. È il terzo.', 'Ieri un cliente ha lasciato il piatto così pulito che l’ho guardato due volte.', 'Va tutto bene. Dico davvero.', 'Hai sentito che profumo stamattina? Era il pane del forno accanto. Ma ce lo prendiamo noi il merito.']) };
  salva(); return r;
};
M.stipendi = l => l.staff.reduce((s, p) => s + (p.riposo ? p.paga * .5 : p.paga), 0);

// ---------- abituali ----------
const SOGLIE = [1, 3, 6, 10];
M.abituale = id => M.S.abituali[id] || (M.S.abituali[id] = { v: 0, cap: 0, aff: 0, ul: 0 });
M.visita = (id, st) => { const a = M.abituale(id); a.v++; a.ul = M.S.giorno; a.aff = clamp(a.aff + (st - 2.5) * 3, 0, 100); };
M.storiaPronta = id => { const a = M.abituale(id); return a.cap < 4 && a.v >= SOGLIE[a.cap] - 1; };
M.leggiStoria = id => { const a = M.abituale(id), A = ST.ABITUALI.find(x => x.id === id); if (!M.storiaPronta(id)) return null; const t = A.cap[a.cap]; a.cap++; a.aff = clamp(a.aff + 10, 0, 100); let r = null; if (a.cap === 4) { if (M.impara(A.ricetta)) r = A.ricetta; nota(`${A.nome} ti ha raccontato tutta la sua storia.`); } trag(); salva(); return { t, n: a.cap, ricetta: r }; };
M.scegliAbituale = presenti => { const v = ST.ABITUALI.filter(a => !presenti.includes(a.id) && M.abituale(a.id).ul !== M.S.giorno); return v.length ? pick(v) : null; };

// ---------- eventi ----------
function pianificaEventi() {
  const S = M.S, usati = new Set(), out = [];
  const valido = (e, l) => { if (e.dove && !e.dove.includes(l.comune)) return false; if (e.data && !(S.mese === e.data[0] && S.dm >= e.data[1] && S.dm <= e.data[2])) return false; if (e.mesi && !e.mesi.includes(S.mese)) return false; if (e.meteo && !S.meteo[M.fascia(l.comune)].includes(e.meteo)) return false; if (e.staff && !l.staff.length) return false; const v = S.evVisti[e.id]; return v === undefined || S.giorno - v > (e.data ? 60 : 24); };
  const prova = (filtro) => { const l = pick(S.locali), c = ST.EVENTI.filter(e => !usati.has(e.id) && filtro(e) && valido(e, l)); if (!c.length) return; const e = pick(c); usati.add(e.id); S.evVisti[e.id] = S.giorno; const st = e.staff ? pick(l.staff).id : null; out.push({ k: uid(), id: e.id, loc: l.id, st, t: out.length ? rnd(.58, .85) : rnd(.12, .45) }); };
  // le feste con data hanno la precedenza
  for (const l of S.locali) { const e = ST.EVENTI.find(e => e.data && e.tono === 'festa' && !usati.has(e.id) && valido(e, l)); if (e) { usati.add(e.id); S.evVisti[e.id] = S.giorno; out.push({ k: uid(), id: e.id, loc: l.id, t: rnd(.12, .4) }); break; } }
  if (!out.length) prova(e => e.tono === 'buffo' || e.tono === 'stagione'); if (Math.random() < .55 || !out.length) prova(e => out.length && Math.random() < .5 ? e.tono === 'imprevisto' : !e.data);
  S.oggiEv = out;
}
M.evento = q => { const e = q.id === 'crisi' ? ST.CRISI : ST.EVENTI.find(x => x.id === q.id), l = M.locale(q.loc) || M.S.locali[0], p = l.staff.find(x => x.id === q.st) || l.staff[0]; const f = t => M.gen(t.replaceAll('{locale}', l.nome).replaceAll('{comune}', l.comune).replaceAll('{staff}', p ? p.nome : 'Qualcuno'), p); return { ...e, q, l, p, nome: f(e.nome), testo: f(e.testo), scelte: e.scelte.map(s => ({ ...s, esito: f(s.esito) })), f }; };
M.risolvi = (q, i) => {
  const S = M.S, e = M.evento(q), s = e.scelte[i]; let esito = s.esito, eff = s.eff;
  if (s.caso && Math.random() < s.caso[0]) { esito = e.f(s.caso[1]); eff = s.caso[2]; }
  const l = e.l, r = [], k = Math.max(1, Math.min(6, 1 + (S.locali.length - 1) * .35 + S.giorno * .015));
  if (eff.cassa) { const v = Math.round(eff.cassa * k * (.85 + l.pass * .2)); paga(v); r.push(['cassa', v]); if (v < 0) l.oggi.altro = (l.oggi.altro || 0) - v; else l.oggi.extra = (l.oggi.extra || 0) + v; }
  if (eff.rep) { l.rep = clamp(l.rep + eff.rep, 1, 5); r.push(['stelle', eff.rep]); }
  if (eff.nota) { l.nota = clamp(l.nota + eff.nota * .55, 0, 100); r.push(['fama', eff.nota]); }
  if (eff.umore) { l.staff.forEach(p => p.umore = clamp(p.umore + eff.umore, 0, 100)); if (l.staff.length) r.push(['umore', eff.umore]); }
  if (eff.umoreStaff && e.p) { e.p.umore = clamp(e.p.umore + eff.umoreStaff, 0, 100); r.push(['umore', eff.umoreStaff]); }
  if (eff.gente) { S.effetti.push({ loc: l.id, m: eff.gente[0], g: S.giorno + eff.gente[1] }); r.push(['gente', eff.gente[0] - 1]); }
  if (eff.scorte) for (const [g, n] of Object.entries(eff.scorte)) { l.scorte[g] = Math.max(0, Math.min(l.scorte[g] + n, Math.max(M.spazio(l), l.scorte[g]))); r.push(['scorta', n, g]); }
  if (eff.ricetta) { const id = eff.ricetta === true ? ricettaCaso(l) : eff.ricetta; if (M.impara(id)) r.push(['ricetta', id]); }
  if (eff.prestito) { S.prestito += Math.round(eff.prestito * 1.1); paga(eff.prestito - Math.min(0, S.cassa)); r.push(['cassa', eff.prestito]); }
  if (eff.portaA) { const v = Math.round(eff.portaA - S.cassa); paga(v); r.push(['cassa', v]); }
  if (eff.tregua) S.tregua = eff.tregua;
  S.coda = S.coda.filter(x => x.k !== q.k); S.oggiEv = S.oggiEv.filter(x => x.k !== q.k);
  nota(`${e.nome}. ${esito}`); trag(); salva(); return { esito, r };
};

// ---------- traguardi ----------
function trag(l) {
  const S = M.S, T = S.traguardi, ok = {
    primo: S.stat.mano >= 1, perfetti: S.stat.perfetti >= 10, cento: S.stat.serviti >= 100, mille: S.stat.serviti >= 1000, squadra: S.locali.some(x => x.staff.some(p => p.id !== x.cuocoIniziale)), delega: S.locali.some(x => x.delega), amico: Object.values(S.abituali).some(a => a.cap >= 4), tuttiamici: ST.ABITUALI.every(a => S.abituali[a.id] && S.abituali[a.id].cap >= 4),
    quattro: S.locali.some(x => x.rep >= 4), ricette: S.ricette.length >= 20, secondo: S.locali.length >= 2, cinque: S.locali.length >= 5, misto: S.locali.some(x => x.tipi.length > 1), mare: S.locali.some((x, i) => M.fascia(x.comune) === 'costa'), monte: S.locali.some(x => M.comuni()[x.comune].prov === 'AQ'), gatto: S.stat.carezze >= 50 };
  for (const t of ST.TRAGUARDI) if (!T[t.id] && ok[t.id]) { T[t.id] = S.giorno; paga(t.premio); nota(`Traguardo: ${t.nome}.`); di('traguardo', t); }
}
M.trag = trag;

// ---------- passare del tempo ----------
// dt in secondi veri. quiVisibile(l) può prendersi il cliente e disegnarlo; altrimenti lo serve la squadra.
M.avanza = (dt, quiVisibile) => {
  const S = M.S; if (S.stato !== 'aperto') return;
  const prima = S.t, vel = M.assente ? 1 : S.vel; S.t = Math.min(1, S.t + dt * vel / GIORNO); const dg = S.t - prima;
  if (M.fase(prima).id !== M.fase(S.t).id) { di('fase', M.fase()); for (const l of S.locali) riordina(l); }
  for (const l of S.locali) {
    l.acc += M.richiesta(l) * pesoT(l, (prima + S.t) / 2) * dg;
    while (l.acc >= 1) { l.acc -= rnd(.75, 1.25); if (!(quiVisibile && l.id === S.attivo && quiVisibile(l))) arrivoAstratto(l); }
    // quando il giocatore è lì, la gente entra con un passo piacevole da giocare anche a tempo lento
    if (quiVisibile && l.id === S.attivo && S.t < .97 && pesoT(l, S.t) > 0) { l.vis = (l.vis || .7) + dt / (l.delega ? 38 : 18 / Math.pow(vel, .45)) * clamp(.6 + pesoT(l, S.t) * .35, .6, 1.35); if (l.vis >= 1) { l.vis = rnd(-.25, .25); quiVisibile(l); } }
    l.tr = (l.tr || 0) + dg; if (l.tr > .06) { l.tr = 0; riordina(l); }
  }
  for (const q of S.oggiEv) if (!q.fatto && S.t >= q.t) { q.fatto = 1; if (M.assente && S.coda.length >= 3) continue; S.coda.push(q); di('evento', q); }
  if (S.t >= 1) { if (!M.assente && M.trattieni && M.trattieni()) S.t = .9999; else M.chiudi(); }
};
M.chiudi = () => {
  const S = M.S, R = { g: S.giorno, d: M.data(), loc: [], tot: 0 };
  for (const l of S.locali) {
    const t = l.oggi, sti = Math.round(M.stipendi(l)), aff = S.tregua > 0 ? 0 : l.affitto; paga(-sti - aff);
    let butt = 0; for (const k in l.scorte) { const d = D.INGR[k].dura, sp = l.staff.reduce((s, p) => s * (ST.PREGI[p.pregio].spreco || 1), 1), perso = l.scorte[k] * (1 - d) * sp * (1 - l.migl.magazzino * .15); l.scorte[k] = Math.max(0, l.scorte[k] - perso); butt += M.prezzoIngr(k, perso); }
    const netto = t.incasso + t.mance + (t.extra || 0) - (t.altro || 0) - t.spesa - sti - aff;
    const top = Object.entries(t.piatti).sort((a, b) => b[1] - a[1])[0];
    const r = { id: l.id, nome: l.nome, clienti: t.clienti, persi: t.persi, finite: t.finite, incasso: Math.round(t.incasso), mance: Math.round(t.mance), spesa: Math.round(t.spesa), stip: sti, affitto: aff, altro: Math.round((t.extra || 0) - (t.altro || 0)), netto: Math.round(netto), stelle: t.voti ? Math.round(t.stelle / t.voti * 10) / 10 : 0, rep: Math.round(l.rep * 10) / 10, butt: Math.round(butt), top: top ? top[0] : null, cresce: [] };
    for (const p of l.staff) {
      const car = clamp(t.clienti / Math.max(1, M.capacita(l)), 0, 1.2);
      if (p.riposo) { p.umore = clamp(p.umore + 22, 0, 100); p.riposo = 0; }
      else { p.umore = clamp(p.umore - (3 + car * 5) * (ST.PREGI[p.pregio].stanca || 1) * (ST.DIFETTI[p.difetto].stanca || 1) + 4 + (l.staff.some(q => q.pregio === 'solare') ? 1.5 : 0), 5, 100); p.xp += (6 + car * 8) * (ST.PREGI[p.pregio].xp || 1); }
      const serve = 26 + p.liv * 22; if (p.xp >= serve && p.liv < 10) { p.xp -= serve; p.liv++; p.paga += 8; r.cresce.push(p.nome); }
    }
    l.storico.push([S.giorno, r.netto, r.clienti, r.rep]); if (l.storico.length > 30) l.storico.shift();
    l.oggi = oggiVuoto(); R.loc.push(r); R.tot += r.netto; l.nota = clamp(l.nota - Math.max(0, l.nota - 35) * .06, 0, 100);
  }
  if (S.tregua > 0) S.tregua--;
  if (S.prestito > 0) { const q = Math.min(S.prestito, Math.max(0, Math.round(Math.min(S.cassa * .15, Math.max(40, R.tot * .25))))); if (q > 0) { S.prestito -= q; paga(-q); R.rata = q; } }
  R.cassa = Math.round(S.cassa); S.registro.push(R); if (S.registro.length > 40) S.registro.shift();
  S.stato = 'riepilogo'; di('chiuso', R); salva();
};
M.domani = () => {
  const S = M.S; S.giorno++; S.dm++; if (S.dm > D.GIORNI_MESE) { S.dm = 1; S.mese = (S.mese + 1) % 12; } S.t = 0; S.stato = 'aperto';
  S.effetti = S.effetti.filter(e => e.g >= S.giorno); nuovoMeteo(); nuoviCandidati(); pianificaEventi();
  const v = {}; for (const k in S.trattative) if (k.split('|')[2] == Math.floor(S.giorno / 4)) v[k] = S.trattative[k]; S.trattative = v;
  for (const l of S.locali) if (l.auto || M.assente) M.faiSpesa(l, .8, true);
  if (S.cassa < 40 && !M.assente && !S.coda.some(q => q.id === 'crisi')) { const q = { k: uid(), id: 'crisi', loc: S.locali[0].id, t: 0, fatto: 1 }; S.coda.unshift(q); di('evento', q); }
  di('giorno'); salva();
};
// quando non c'è nessuno davanti allo schermo
const MAX_GIORNI = 9;
M.assenzaDi = sec => {
  const S = M.S; if (sec < 5) return null;
  const inizio = { cassa: S.cassa, giorno: S.giorno, serviti: S.stat.serviti, reg: S.registro.length }, giorni = []; let resto = Math.min(sec, MAX_GIORNI * GIORNO);
  M.assente = true; M.muto = true;
  try {
    while (resto > 0) { if (S.stato === 'riepilogo') { M.domani(); } const p = Math.min(resto, 240); const g = S.giorno; M.avanza(p, null); resto -= p; if (S.stato === 'riepilogo') giorni.push(S.registro[S.registro.length - 1]); }
  } finally { M.assente = false; M.muto = false; }
  const coperto = S.cassa < Math.min(inizio.cassa, 0) || S.cassa < inizio.cassa && inizio.cassa - S.cassa; if (S.cassa < inizio.cassa) S.cassa = inizio.cassa;   // in assenza la cassa non può scendere
  const r = { sec, giorni, guadagno: Math.round(S.cassa - inizio.cassa), clienti: S.stat.serviti - inizio.serviti, coperto: coperto ? Math.round(coperto) : 0, ferie: sec > MAX_GIORNI * GIORNO, coda: S.coda.length };
  salva(); return r;
};
M.passatoTempo = () => { const S = M.S, s = (Date.now() - S.ultimo) / 1000; S.ultimo = Date.now(); return M.assenzaDi(s); };

M.setArredo = (l, k, v) => { const c = M.costoArredo(l, k, v); if (M.S.cassa < c) return false; if (c) paga(-c); (l.comprati[k] = l.comprati[k] || []).includes(v) || l.comprati[k].push(v); l.arredo[k] = v; l.tema = null; salva(); return true; };
M.costoArredo = (l, k, v) => (l.comprati[k] || []).includes(v) ? 0 : D.ARREDO[k].voci.find(x => x[0] === v)[2];
M.setTema = (l, t) => { const c = M.costoTema(l, t); if (M.S.cassa < c) return false; if (c) paga(-c); for (const [k, v] of Object.entries(D.TEMI[t].v)) { (l.comprati[k] = l.comprati[k] || []).includes(v) || l.comprati[k].push(v); l.arredo[k] = v; } l.tema = t; salva(); return true; };
M.costoTema = (l, t) => { const s = Object.entries(D.TEMI[t].v).reduce((a, [k, v]) => a + M.costoArredo(l, k, v), 0); return Math.round(Math.min(s * .6, D.TEMI[t].costo) / 5) * 5; };
M.migliora = (l, k) => { const n = l.migl[k], c = D.MIGLIORIE[k].costi[n]; if (c === undefined || M.S.cassa < c) return false; paga(-c); l.migl[k]++; if (k === 'insegna') l.nota = clamp(l.nota + 8, 0, 100); salva(); return true; };
G.M = M;
})(globalThis);
