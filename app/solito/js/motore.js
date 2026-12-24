// Il Solito: le regole del gioco. Nessun disegno qui dentro.
(function (G) {
'use strict';
const D = G.D, M = G.M = { S: null, clienti: [], vassoio: [], vista: 'fuori', velocita: 1, pausa: false, chiacchiere: [] };
// ---------- utili ----------
const caso = a => a[Math.floor(Math.random() * a.length)], tra = (a, b) => a + Math.random() * (b - a), lim = (x, a, b) => Math.max(a, Math.min(b, x)), dec = x => Math.round(x * 100) / 100;
M.util = { caso, tra, lim, dec, uid: () => Math.random().toString(36).slice(2, 10) };
const asc = {}; M.su = (n, f) => { (asc[n] = asc[n] || []).push(f); }; let muto = 0; const di = (n, a) => { if (muto) return; (asc[n] || []).forEach(f => { try { f(a); } catch (e) { console.error(e); } }); }; M.di = di;
M.euro = x => (x < 0 ? '−' : '') + '€ ' + Math.abs(x).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });
M.euro0 = x => (x < 0 ? '−' : '') + '€ ' + Math.abs(Math.round(x)).toLocaleString('it-IT', { useGrouping: 'always' });
M.orario = m => { m = Math.floor(m); return Math.floor(m / 60) % 24 + ':' + String(m % 60).padStart(2, '0'); };
const GM = 13 / 60 * 60 / 60; // minuti di gioco per secondo vero: 13 ore di apertura = 1 ora
M.GM = GM;
// ---------- partita nuova ----------
M.nuova = o => {
  const d = o.data || new Date();
  const S = { v: 1, id: M.util.uid(), chi: o.chi, con: o.con || (o.chi === 'leo' ? 'emma' : 'leo'), nomi: o.nomi || {}, nome: o.nome || 'Bar del Mare', sogno: o.sogno || 'nuovo', giorno: 0, mese0: d.getMonth(), g0: Math.min(30, d.getDate()), dow0: d.getDay(), ora: 420, fase: 'fuori', soldi: 650, rep: 2.3,
    orari: [7, 20], riposo: d.getDay() === 1 ? 2 : 1, fascia: 'medio', prezzi: {}, forn: { caffe: 1, forno: 1, bibite: 1 }, auto: true, scorte: {}, vet: {}, arr: {}, magazzino: [], consegne: [], attr: { macchina: 0, spremi: 0, aper: 0 },
    oggi: null, ieri: null, tot: { clienti: 0, incasso: 0, arredi: 0, carezze: 0, prod: {} }, traguardi: {}, album: [], abi: {}, sop: [], promo: {}, serata: 'nessuna', tut: 0, meteo: 'sole', evento: null, debito: 0, affittoDopo: 0, musica: false, ambiente: false, orologio: false, ultimo: Date.now(), casa: null,
    qui: 'lungo', sala: 'm', pano: 'mare', bar: {}, staff: [], contratto: { tipo: 'affitto', canone: D.AFFITTO }, logo: 0, divisa: 0, tazze: 0, pubb: null, cand: null, annuncio: null, custode: null, tavola: {}, scelte: [] };
  for (const k in D.ARREDO) S.arr[k] = 0; for (const k in D.SCORTE) S.scorte[k] = D.SCORTE[k].serve ? 0 : Math.round(D.SCORTE[k].q * .8);
  M.S = S; M.sistemaSala(); iniziaGiorno(true); return S;
};
// partite salvate da versioni precedenti: aggiunge ciò che manca
M.carica = s => { const b = M.S; M.nuova({ chi: s.chi }); const base = M.S; M.S = Object.assign(base, s); for (const k of ['arr', 'attr', 'scorte', 'forn', 'tot', 'vet']) M.S[k] = Object.assign({}, k === 'arr' ? Object.fromEntries(Object.keys(D.ARREDO).map(q => [q, 0])) : k === 'attr' ? { macchina: 0, spremi: 0, aper: 0 } : {}, s[k]); M.clienti = []; M.vassoio = []; M.macinato = false; M.gruppo = null; if (!M.S.contratto) M.S.contratto = { tipo: 'affitto', canone: D.AFFITTO }; M.sistemaSala(); M.popola(); return M.S; };
// ---------- calendario ----------
M.data = (n = M.S.giorno) => { const S = M.S, t = S.g0 - 1 + n; return { g: t % 30 + 1, m: (S.mese0 + Math.floor(t / 30)) % 12, dow: (S.dow0 + n) % 7 }; };
M.dataTesto = n => { const d = M.data(n); return d.g + ' ' + D.MESI[d.m]; };
M.festa = n => { const d = M.data(n); return D.FESTE.find(f => f.m === d.m + 1 && f.g === d.g) || null; };
M.stagione = () => ['inverno', 'inverno', 'primavera', 'primavera', 'primavera', 'estate', 'estate', 'estate', 'autunno', 'autunno', 'autunno', 'inverno'][M.data().m];
const TRAM = [17, 17.7, 18.3, 19.8, 20.3, 20.8, 20.7, 20.1, 19.2, 18.3, 16.8, 16.6];
M.luce = () => { const S = M.S, h = S.ora / 60, t = TRAM[M.data().m], al = 7.8 - (t - 16.6) * .5; return h < al ? 'alba' : h < t - .7 ? 'giorno' : h < t + .5 ? 'tramonto' : 'notte'; };
M.dolce = () => { const d = M.data(); return (d.m === 11 && d.g >= 8) || (d.m === 0 && d.g <= 6) ? 'panettone' : 'torta'; };
M.riposo = () => M.S.riposo != null && M.data().dow === M.S.riposo && M.S.giorno > 0;
// ---------- valori ----------
M.valore = () => { const k = Object.keys(D.ARREDO); return k.reduce((s, q) => s + D.ARREDO[q].m[M.S.arr[q]][2], 0) / (k.length * 4.6); };
M.stile = () => { const n = {}; for (const q in D.ARREDO) { const t = D.ARREDO[q].m[M.S.arr[q]][3]; if (t) n[t] = (n[t] || 0) + 1; } const l = Object.entries(n).sort((a, b) => b[1] - a[1]); return l.length && l[0][1] >= 2 ? l[0][0] : null; };
M.disponibile = p => { const s = D.PROD[p].serve; return !s || M.S.attr[s] > 0; };
M.prezzo = p => { const S = M.S, d = D.PROD[p]; let x = d.p * D.FASCE[S.fascia].k + (S.prezzi[p] || 0); x = Math.max(.2, Math.round(x * 10) / 10); if (p === 'spritz' && S.promo.giovedi && M.data().dow === 4) x = Math.min(x, 5); return x; };
M.pz = (s, v) => Math.round(D.ARREDO[s].m[v][1] * [1, .8, 1.5, .85]['mpgk'.indexOf(M.S.sala)] / 10) * 10; M.costoScorta = (k, f) => dec(D.SCORTE[k].c * D.FORN[f == null ? M.S.forn[D.SCORTE[k].r] : f].k);
const ha = (p, n = 1) => { const u = D.PROD[p].usa; for (const k in u) if ((M.S.scorte[k] || 0) < u[k] * n) return false; return true; };
M.ha = ha;
const consuma = p => { const u = D.PROD[p].usa; for (const k in u) M.S.scorte[k] = Math.max(0, (M.S.scorte[k] || 0) - u[k]); };
// ---------- giornata ----------
const vuotoOggi = () => ({ clienti: 0, incasso: 0, mance: 0, spese: [], prod: {}, voti: 0, somma: 0, rep0: M.S.rep });
const spesa = (nome, v, g) => { M.S.soldi = dec(M.S.soldi - v); M.S.oggi.spese.push(g ? [nome, dec(v), 1] : [nome, dec(v)]); }; // g = una spesa grande (un locale): sullo scontrino sta per conto suo
function iniziaGiorno(primo, altro) {
  const S = M.S; S.ora = S.orari[0] * 60; S.fase = 'fuori'; S.oggi = vuotoOggi(); M.clienti = []; M.vassoio = []; M.macinato = false; M.gruppo = null; M.arrivoTra = primo ? 6 : 8; S.avvisi = [];
  const st = M.stagione(), pr = { inverno: .38, autunno: .32, primavera: .2, estate: .07 }[st]; if (!altro) S.meteo = !primo && Math.random() < pr ? 'pioggia' : 'sole'; M.tavoli.forEach(t => { t.gr = null; t.cose = []; t.t = 0; }); M.camerieri = []; if (!altro) S.tavola = {};
  if (S.consegne.length) { const l = S.consegne; S.consegne = []; for (const c of l) { if (c.a) { S.attr[c.a] = c.v; if (c.a === 'macchina') { M.macinato = false; } if (c.a === 'aper') S.scorte.aperitivo = Math.max(S.scorte.aperitivo, 20); if (c.a === 'spremi') S.scorte.arance = Math.max(S.scorte.arance, 12); } else metti(c.s, c.v); S.avvisi.push('È arrivato: ' + (c.a ? D.ATTR[c.a].m[c.v][0] : D.ARREDO[c.s].nome.toLowerCase() + ', ' + D.ARREDO[c.s].m[c.v][0].toLowerCase()) + '.'); } }
  S.evento = null; if (!primo && !altro && Math.random() < .4) { const e = caso(D.EVENTI); S.evento = e.id; S.avvisi.push(e.t); if (e.id === 'nonna') S.scorte.arance += 8; if (e.id === 'recensione') S.rep = Math.min(5, S.rep + .04); }
  const f = M.festa(); if (f && !altro) { S.avvisi.unshift(f.loro ? f.nome + ' è oggi!' : 'Oggi è ' + f.nome + '.'); ricordo(f.nome, f.loro ? 'Una giornata nostra, al bar.' : 'Festa al bar, giorno ' + S.giorno + '.', 'festa'); }
  if (S.meteo === 'pioggia') S.avvisi.push('Fuori piove.');
  riempi(true); if (S.evento === 'ritardo') S.vet.cornetto = 0; di('giorno');
}
function metti(s, v) { const S = M.S, old = S.arr[s]; if (old > 0) S.magazzino.push({ s, v: old }); S.arr[s] = v; S.tot.arredi++; if (S.tot.arredi === 1) ricordo('Il primo pezzo nuovo', D.ARREDO[s].nome + ': ' + D.ARREDO[s].m[v][0] + '.'); di('arredo'); }
const VET = () => Object.keys(D.PROD).filter(p => D.PROD[p].cap);
function riempi(tutto) { const S = M.S; for (const p of VET()) { const k = Object.keys(D.PROD[p].usa)[0], c = D.PROD[p].cap; if (p === 'cornetto' && S.evento === 'ritardo' && S.ora < 540) { S.vet[p] = 0; continue; } if (tutto || (S.vet[p] || 0) < Math.min(c, Math.ceil(c / 3))) { const q = Math.min(c, S.scorte[k] || 0); if (q !== S.vet[p]) { S.vet[p] = q; di('vetrina', p); } } } }
M.entra = () => { const S = M.S; if (S.fase !== 'fuori') return; if (M.riposo()) return; S.fase = 'aperto'; if (S.giorno === 0) ricordo('La prima apertura', S.nome + ', ' + M.dataTesto() + '. Una lampadina, un gatto e il mare davanti.', 'porta'); di('fase'); };
function ricordo(t, x, k) { if (muto) return; const S = M.S; S.album.push({ t, x, g: S.giorno, d: M.dataTesto(), k: k || 'bar' }); if (S.album.length > 120) S.album.shift(); di('ricordo', t); } M.ricordo = ricordo;
const RITMO = { 6: .7, 7: .9, 8: 1.55, 9: 1.25, 10: .75, 11: .7, 12: 1.1, 13: 1.35, 14: .6, 15: .5, 16: .65, 17: .8, 18: 1.1, 19: 1.2, 20: 1, 21: .8, 22: .6, 23: .4 };
M.ressa = () => (RITMO[Math.floor(M.S.ora / 60)] || .5) >= 1.1;
function affluenza() {   // clienti all'ora di gioco
  const S = M.S, h = Math.floor(S.ora / 60), fe = M.festa(), st = M.stagione(); let k = (RITMO[h] || .4) * 8.6 * (.62 + S.rep * .15);
  if (h >= 17 && S.attr.aper) k *= 1.25; if (h >= 18 && S.serata !== 'nessuna') k *= D.SERATE[S.serata].k; if (h < 11 && S.promo.colazione) k *= 1.15; if (h >= 17 && S.promo.giovedi && M.data().dow === 4) k *= 1.25; if (S.evento === 'comitiva' && h === 11) k *= 2.2; if (S.evento === 'corrente' && h >= 18) k *= 1.2;
  k *= { popolare: 1.12, medio: 1, elegante: M.valore() > .6 ? .95 : .78 }[S.fascia] * { inverno: .92, primavera: 1, estate: 1.18, autunno: .96 }[st] * (S.meteo === 'pioggia' ? .85 : 1) * (fe ? 1.15 : 1) * M.fattoreLocale(h, st); return k;
}
M.affluenza = affluenza;
// ---------- clienti ----------
const PELLI = [['#fbdcc2', '#e8b092'], ['#efc49e', '#d0976f'], ['#f6d0ae', '#dda27e'], ['#d9a47c', '#b67f58'], ['#a8734f', '#845538']], CAP = [['#7a4630', '#54301f'], ['#3d2a28', '#1f1415'], ['#c98f4e', '#94602f'], ['#5b4636', '#3a2b20'], ['#a8583a', '#7c3c26'], ['#8a5a3c', '#5f3a26']], GRI = [['#d8d0c6', '#a0958b'], ['#b9b2ab', '#8a837d']];
const MAG = [['#b8644c', '#944a3a'], ['#7d9785', '#5f7a69'], ['#e0ad52', '#b98435'], ['#c9b8a4', '#a5937f'], ['#8f9bb0', '#6d7a92'], ['#a9828c', '#86616c'], ['#f4ead9', '#d3bd9f'], ['#6f7f8a', '#53626d'], ['#d9917a', '#b66f5a'], ['#8ea08c', '#6e806c']], PAN = ['#54607e', '#6e5b4c', '#4b4a55', '#8a7358', '#5d6a5c'], GON = ['#7a8f73', '#e8dcc8', '#8a5a5a', '#54607e', '#b98d62'], SCA = ['#efe4d6', '#6b4031', '#3a3338', '#a5583f'];
function aspetto(f) {
  const eta = Math.random() < .2, m = caso(MAG), o = { pelle: caso(PELLI), capelli: eta ? caso(GRI) : caso(CAP), maglia: m[0], maglia2: m[1], scarpe: caso(SCA), incl: Math.round(tra(-4, 4)) };
  if (f) { o.f = 1; o.stile = caso(['lungo', 'caschetto', 'chignon']); if (Math.random() < .4) o.gonna = caso(GON); else { o.pant = caso(PAN); o.cinta = '#6b4a35'; } if (Math.random() < .35) { const g = caso(MAG); o.giacca = [g[0], g[1], g[1]]; o.maglia = '#f4ead9'; o.maglia2 = '#d3bd9f'; o.collo = 'v'; o.collana = 1; } else if (Math.random() < .5) o.maglione = 1; if (Math.random() < .4) o.borsa = caso(['#6b4a35', '#8a5a3a', '#4b3a34']); }
  else { o.stile = eta && Math.random() < .6 ? 'nonno' : 'corto'; o.pant = caso(PAN); o.cinta = '#4a352b'; const r = Math.random(); if (r < .3) { o.collo = 'camicia'; } else if (r < .5) { o.maglia = '#f6efe2'; o.maglia2 = '#c9baa5'; o.righe = caso(['#3f5f86', '#8a4a40', '#4f6b56']); } else if (r < .75) { o.collo = 'colletto'; o.maglione = 1; } if (eta && Math.random() < .5) o.baffi = 1; }
  if (Math.random() < .2) o.occhiali = 1; if (Math.random() < .5) o.ridi = 1; if (Math.random() < .2 && !o.borsa) o.gesto = 1; return o;
}
// posti davanti al bancone (x, z) nel mondo della scena
M.POSTI = [[.1, .92], [-.36, 1.02], [.98, 1.05], [-1.02, 1.25]]; M.ENTRATA = [-1.0, 7.3];
// la sala di adesso: tavoli, sedie e strade libere per camminare. I numeri sono in locali.js, gli stessi di gen/scenaG.js
M.sala = () => D.SALE[M.S && M.S.sala || 'm'] || D.SALE.m;
const sedieDi = t => t.flatMap(([x, z, , v], i) => v === 'z' ? [[x, z + .68, 1, i], [x, z - .66, -1, i]] : [[x - .72, z + .05, 1, i], [x + .72, z + .05, -1, i]]);
for (const k in D.SALE) D.SALE[k].sedie = sedieDi(D.SALE[k].tavoli);
M.sistemaSala = () => { const s = M.sala(); M.TAVOLI = s.tavoli; M.SEDIE = s.sedie; M.ENTRATA = s.entra; if (!M.tavoli || M.tavoli.length !== s.tavoli.length) M.tavoli = s.tavoli.map(() => ({ gr: null, cose: [], t: 0 })); };
M.TAVOLI = D.SALE.m.tavoli; M.SEDIE = D.SALE.m.sedie; M.tavoli = M.TAVOLI.map(() => ({ gr: null, cose: [], t: 0 })); M.camerieri = [];
const PASSO = .25; function griglia(s) {
  if (s.gr) return s.gr; const nx = Math.ceil((s.x[1] - s.x[0]) / PASSO) + 1, nz = Math.ceil((s.z - .8) / PASSO) + 1, b = new Uint8Array(nx * nz), og = [...s.tavoli.map(t => [t[0], t[1], .56]), ...s.sedie.map(q => [q[0], q[1], .4]), [-1.95, .98, .36], [-1.4, .98, .36], [s.gatto[0], s.gatto[1], .34]];
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = s.x[0] + i * PASSO, z = .8 + j * PASSO; if (og.some(o => Math.hypot(x - o[0], z - o[1]) < o[2])) b[j * nx + i] = 1; } return s.gr = { nx, nz, b, x0: s.x[0] };
}
// cammino breve che gira intorno ai tavoli
M.strada = (da, a, s = M.sala()) => {
  const g = griglia(s), cel = p => [lim(Math.round((p[0] - g.x0) / PASSO), 0, g.nx - 1), lim(Math.round((p[1] - .8) / PASSO), 0, g.nz - 1)], [ax, az] = cel(da), [bx, bz] = cel(a), N = g.nx * g.nz, co = new Float32Array(N).fill(1e9), pa = new Int32Array(N).fill(-1), ini = az * g.nx + ax, fin = bz * g.nx + bx, ap = [[0, ini]]; co[ini] = 0;
  while (ap.length) { let m = 0; for (let i = 1; i < ap.length; i++) if (ap[i][0] < ap[m][0]) m = i; const [, k] = ap.splice(m, 1)[0]; if (k === fin) break; const x = k % g.nx, z = k / g.nx | 0; for (let dx = -1; dx < 2; dx++) for (let dz = -1; dz < 2; dz++) { if (!dx && !dz) continue; const X = x + dx, Z = z + dz; if (X < 0 || Z < 0 || X >= g.nx || Z >= g.nz) continue; const q = Z * g.nx + X, c = co[k] + Math.hypot(dx, dz) * (g.b[q] ? 14 : 1); if (c < co[q] - 1e-4) { co[q] = c; pa[q] = k; ap.push([c + Math.hypot(X - bx, Z - bz), q]); } } }
  const l = []; for (let k = fin; k >= 0; k = pa[k]) l.unshift([g.x0 + (k % g.nx) * PASSO, .8 + (k / g.nx | 0) * PASSO]); l[0] = da; l[l.length - 1] = a; if (l.length < 2) return [da, a]; const lib = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .12); for (let i = 1; i < n; i++) { const [x, z] = cel([p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n]); if (g.b[z * g.nx + x]) return false; } return true; };
  const o = [l[0]]; let i = 0; while (i < l.length - 1) { let j = l.length - 1; while (j > i + 1 && !lib(l[i], l[j])) j--; o.push(l[j]); i = j; } return o;
};
const lungh = p => { let t = 0; for (let i = 1; i < p.length; i++) t += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return t; };
// mette in cammino: c.p nella sala, c.pb come si vede dal bancone (che ha sempre la stessa forma)
const daBanco = p => p; const cammina = (c, da, a, st, vel = 1.55, pb) => { c.p = M.strada(da, a); c.pb = M.S.sala === 'm' || M.S.sala === 'k' ? c.p : pb ? M.strada(pb[0], pb[1], D.SALE.m) : c.p; c.t = 0; c.dur = Math.max(.7, lungh(c.p) / vel); c.st = st; di('muove', c); };
M.dove = (c, banco) => { const p = banco ? c.pb : c.p, k = Math.max(0, Math.min(1, c.dur ? c.t / c.dur : 1)), e = k < .12 ? k * k / .24 : k > .88 ? 1 - (1 - k) * (1 - k) / .24 : k - .06, L = lungh(p); let r = lim(e / .88, 0, 1) * L; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (r <= d || i === p.length - 1) { const q = d ? Math.min(1, r / d) : 1; return { x: p[i - 1][0] + (p[i][0] - p[i - 1][0]) * q, z: p[i - 1][1] + (p[i][1] - p[i - 1][1]) * q, dx: p[i][0] - p[i - 1][0], dz: p[i][1] - p[i - 1][1], ferma: k >= 1 }; } r -= d; } return { x: p[0][0], z: p[0][1], dx: 0, dz: 0, ferma: 1 }; };
function ordineDi(breve) {
  const S = M.S, h = S.ora / 60, l = [], st = M.stile(), g = st && D.GUSTI[st] || {}; let tot = 0;
  for (const p in D.PROD) { const d = D.PROD[p]; if (!M.disponibile(p) || !ha(p) || h < d.ore[0] || h > d.ore[1] || (p === 'cornetto' && S.evento === 'ritardo' && h < 9)) continue; const w = d.peso * (g[p] || 1) * (p === 'torta' && S.evento === 'compleanno' ? 2 : 1) * (M.stagione() === 'estate' && D.SCORTE[Object.keys(d.usa)[0]].r === 'bibite' ? 1.6 : 1); l.push([p, w]); tot += w; }
  const uno = no => { let r = Math.random() * l.filter(x => !no.includes(x[0])).reduce((s, x) => s + x[1], 0); for (const [p, w] of l) { if (no.includes(p)) continue; r -= w; if (r <= 0) return p; } return null; };
  if (!l.length) return ['acqua']; const n = Math.random() < (breve ? .62 : .5) ? 1 : breve || Math.random() < .88 ? 2 : 3, o = []; const dolci = ['cornetto', 'bombolone', 'torta', 'tramezzino'], bere = Object.keys(D.PROD).filter(p => !dolci.includes(p));
  if (h < 11 && S.promo.colazione && Math.random() < .5 && ha('cappuccino') && l.some(x => x[0] === 'cornetto')) return ['cappuccino', 'cornetto'];
  while (o.length < n) { const no = [...o]; if (o.some(p => dolci.includes(p))) no.push(...dolci); if (o.some(p => bere.includes(p)) && Math.random() < .85) no.push(...bere); const p = uno(no); if (!p) break; o.push(p); } return o.length ? o : ['acqua'];
}
const elenco = l => [...new Set(l)].map(p => { const n = l.filter(x => x === p).length, f = p === 'torta' && M.festa() && D.DOLCI[M.festa().nome]; return n > 1 ? D.PIU[p](n) : f ? f[1] : D.PROD[p].un; });
function frase(c) {
  const h = M.S.ora / 60, f = M.festa(), sal = f && D.AUGURI[f.nome] && Math.random() < .6 ? D.AUGURI[f.nome] : caso(D.SALUTI[h < 12 ? 'mattina' : h < 17 ? 'giorno' : 'sera']), l = elenco(c.ordine.map(o => o.p)); let t = l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1];
  if (c.abit) return caso(['Il solito.', 'Buongiorno. Il solito, grazie.', 'Per me il solito.']).replace('Buongiorno', h < 14 ? 'Buongiorno' : 'Buonasera'); const a = caso(D.APRE); t = a ? a + t : t.charAt(0).toUpperCase() + t.slice(1); return sal + ' ' + t + caso(D.CHIUSE);
}
let nid = 1;
M.nuovoCliente = (o = {}) => {
  const lib = M.POSTI.findIndex((_, i) => !M.clienti.some(c => c.posto === i && ['entra', 'attesa', 'paga'].includes(c.st))); if (lib < 0) return null; const f = o.f != null ? o.f : Math.random() < .5, c = { id: nid++, nome: o.nome || caso(D.NOMI[f ? 'f' : 'm']), asp: o.asp || aspetto(f), car: o.car || caso(['allegro', 'allegro', 'gentile', 'gentile', 'gentile', 'curioso', 'brontolone']), abit: o.abit || null, posto: lib, att: 0, h: o.h || (f ? tra(1.62, 1.72) : tra(1.7, 1.82)), malus: 0, gr: o.gr || null };
  c.ordine = (o.ordine || ordineDi()).map(p => ({ p, ok: 0 })); c.frase = o.frase || frase(c); M.clienti.push(c); cammina(c, M.ENTRATA, M.POSTI[lib], 'entra', 1.7, [D.SALE.m.entra, M.POSTI[lib]]); di('cliente', c); return c;
};
// ---------- i gruppi: uno ordina per tutti, poi si siedono con quello che hanno preso ----------
M.gruppi = new Map(); const accantoA = (s, sa = M.sala()) => sa.tavoli[s[3]][3] === 'z' ? [s[0] + .45, s[1]] : [s[0], s[1] - .45], liberi = () => M.TAVOLI.map((_, i) => i).filter(i => !M.tavoli[i].gr && !M.tavoli[i].cose.length), coppiaA = i => M.clienti.filter(c => c.sedia != null && M.SEDIE[c.sedia][3] === i);
// dal bancone si vede sempre la sala tipo: ogni posto ha il suo corrispondente lì
M.sedieB = k => D.SALE.m.sedie[k] || null; const versoB = k => { const s = M.sedieB(k); return s ? accantoA(s, D.SALE.m) : [-1, 6.5]; };
const nuovoGruppo = (n, tav) => { const g = { id: nid++, n, tav, sedi: tav == null ? [] : [tav * 2, tav * 2 + 1].sort(() => Math.random() - .5), cose: [], seduti: 0, pronti: 0, t: 0 }; M.gruppi.set(g.id, g); if (tav != null) M.tavoli[tav].gr = g.id; return g; };
const durata = () => tra(230, 430) * (M.ressa() ? .82 : 1.25) * (liberi().length < 3 ? .78 : 1);
M.arriva = (o = {}) => {
  const lib = liberi(), n = o.abit || o.sola ? 1 : Math.random() < .62 ? 2 : 1, siede = lib.length && Math.random() < .95, tav = siede ? caso(lib) : null, serve = tav != null && !o.abit && M.inTurno('cameriere').length && Math.random() < .42, r = Math.random(), f = n === 2 ? (r < .6 ? [1, 0] : r < .82 ? [1, 1] : [0, 0]).sort(() => Math.random() - .5) : [Math.random() < .5 ? 1 : 0], ord = f.map(() => ordineDi(n === 2)), g = nuovoGruppo(n, tav); g.ord = ord;
  if (serve) { g.serve = 1; f.forEach((x, j) => compagno(g, x, j, 'siede')); return g; }
  const a = M.nuovoCliente(Object.assign({ f: f[0], gr: g.id, ordine: o.ordine || ord.flat() }, o)); if (!a) { if (tav != null) M.tavoli[tav].gr = null; M.gruppi.delete(g.id); return null; } if (o.ordine) g.ord = [o.ordine]; a.capo = 1; a.n = n; a.posto2 = 0;
  if (n === 2) compagno(g, f[1], 1, tav != null && Math.random() < .68 ? 'siede' : 'aspetta'); return g;
};
function compagno(g, f, j, st) {
  const c = { id: nid++, nome: caso(D.NOMI[f ? 'f' : 'm']), asp: aspetto(f), car: 'gentile', ospite: 1, gr: g.id, j, h: f ? tra(1.62, 1.72) : tra(1.7, 1.82), att: 0, ordine: [], malus: 0 }, e = [M.ENTRATA[0] + .5, M.ENTRATA[1] - (j ? 0 : .3)]; M.clienti.push(c);
  if (st === 'siede') { c.sedia = g.sedi[j]; cammina(c, e, accantoA(M.SEDIE[c.sedia]), 'siede', 1.5, [[D.SALE.m.entra[0] + .5, D.SALE.m.entra[1]], versoB(c.sedia)]); c.t = -.5 - j * .5; }
  else { const s = M.sala().attesa; cammina(c, e, [s[0] + tra(-.15, .3), s[1] + tra(0, .3)], 'aspetta', 1.5); c.t = -.7; }
}
const grDi = c => c.gr && M.gruppi.get(c.gr); M.grDi = grDi;
function vaASedere(c, g, da) { c.sedia = g.sedi[c.capo || c.j == null ? 0 : c.j]; cammina(c, da || c.p[c.p.length - 1], accantoA(M.SEDIE[c.sedia]), 'siede', 1.4, [da || (c.pb || c.p)[c.pb ? c.pb.length - 1 : c.p.length - 1], versoB(c.sedia)]); }
// quello che hanno preso si divide fra i due posti
const COSA = { caffe: 't', cappuccino: 't', cornetto: 'd', bombolone: 'd', torta: 'd', tramezzino: 'v', acqua: 'o', frizz: 'o', coca: 'o', pepsi: 'o', chinotto: 'o', limone: 'o', spremuta: 'b', spritz: 's', analcolico: 's' }; M.COSA = COSA;
const MANGIA = ['cornetto', 'bombolone', 'torta', 'tramezzino'];
function appoggia(g) { const l = []; g.ord.forEach((o, j) => o.forEach(p => l.push({ p, s: g.sedi[j] % 2, v: 0, f: MANGIA.includes(p) ? tra(.3, .55) : tra(.72, .93) }))); const t = M.tavoli[g.tav]; t.cose = l; g.dur = g.t = durata(); g.pronti = 1; di('tavoli'); }
function saluta(c, i) { const s = c.sedia != null ? M.SEDIE[c.sedia] : null, da = s ? accantoA(s) : c.p[c.p.length - 1], pb = s ? versoB(c.sedia) : (c.pb || c.p)[(c.pb || c.p).length - 1]; c.sedia = null; cammina(c, da, [M.ENTRATA[0] + (i ? .5 : 0), M.ENTRATA[1]], 'esce', 1.5, [pb, D.SALE.m.entra]); c.t = -(i || 0) * .5; }
function congeda(g) { M.clienti.filter(c => c.gr === g.id).forEach((c, i) => saluta(c, i)); if (g.tav != null) { const t = M.tavoli[g.tav]; t.gr = null; t.t = 24; t.cose.forEach(x => { x.v = 1; }); } M.gruppi.delete(g.id); di('tavoli'); }
function gruppi(d) {
  for (const g of [...M.gruppi.values()]) {
    const q = M.clienti.filter(c => c.gr === g.id); if (!q.length) { if (g.tav != null && M.tavoli[g.tav].gr === g.id) M.tavoli[g.tav].gr = null; M.gruppi.delete(g.id); continue; } if (g.tav == null) continue;
    if (!g.pronti) { if (g.serve) { if (!g.chiesto && q.every(c => c.st === 'seduto')) { g.chiesto = 1; M.compiti.push({ k: 'ordine', g: g.id, tav: g.tav }); } if (!M.inTurno('cameriere').length && g.chiesto) { g.serve = 0; pagaTavolo(g); appoggia(g); } } continue; }
    if (M.S.fase === 'chiude') g.t = Math.min(g.t, 2 + g.tav * 1.1); g.t -= d; const k = 1 - g.t / g.dur; let cambia = 0; for (const x of M.tavoli[g.tav].cose) if (!x.v && k > x.f) { x.v = 1; cambia = 1; } if (cambia) di('tavoli'); if (g.t <= 0 && q.every(c => c.st === 'seduto')) congeda(g);
  }
  M.tavoli.forEach((t, i) => { if (!t.gr && t.cose.length) { const cam = M.inTurno('cameriere').length; if (cam) { if (!M.compiti.some(x => x.k === 'pulisci' && x.tav === i) && !M.camerieri.some(c => c.fa && c.fa.k === 'pulisci' && c.fa.tav === i)) M.compiti.push({ k: 'pulisci', tav: i }); } else { t.t -= d; if (t.t <= 0) { t.cose = []; di('tavoli'); } } } });
}
function pagaTavolo(g) { const c = { ordine: g.ord.flat().map(p => ({ p })), att: tra(5, 25), malus: .1, n: g.n }; for (const o of c.ordine) { if (D.PROD[o.p].cap && M.S.vet[o.p] > 0) { M.S.vet[o.p]--; di('vetrina', o.p); } consuma(o.p); segna(c, o.p); } c.conto = dec(conto(c.ordine.map(o => o.p)) * 1.1); incassa(c, 1.2); traguardi(); di('tavolo', { c, g }); }
// ---------- il cameriere: prende l'ordine, porta il vassoio, sparecchia ----------
M.compiti = []; const accantoT = i => { const s = M.TAVOLI[i]; return s[3] === 'z' ? [s[0] + .72, s[1]] : [s[0], s[1] - .72]; };
function camerieri(d) {
  const l = M.inTurno('cameriere').slice(0, 2), s = M.sala(), casa = i => [s.attesa[0] - .1 - i * .45, s.attesa[1] - .15 + i * .1]; M.camerieri = M.camerieri.filter(c => l.some(x => x.id === c.id) || (M.clienti.length && c.fa)); l.forEach((x, i) => { if (!M.camerieri.some(c => c.id === x.id)) M.camerieri.push({ id: x.id, nome: x.nome, asp: M.vestito(x), h: x.f ? 1.68 : 1.77, st: 'fermo', p: [casa(i), casa(i)], pb: [casa(i), casa(i)], t: 1, dur: 1, i }); });
  for (const c of M.camerieri) {
    c.t += d; const va = (a, st) => { const da = M.dove(c); cammina(c, [da.x, da.z], a, st, 1.75); };
    if (c.st === 'fermo') { const k = M.compiti.shift(); if (k) { const g = k.g && M.gruppi.get(k.g); if (k.g && !g) continue; c.fa = k; va(accantoT(k.tav), 'va'); } }
    else if (c.st === 'va' && c.t >= c.dur) { c.st = 'opera'; c.att = c.fa.k === 'ordine' ? 3.4 : 1.4; const g = c.fa.g && M.gruppi.get(c.fa.g); if (g && c.fa.k === 'ordine') { const q = M.clienti.find(x => x.gr === g.id && x.st === 'seduto'); if (q) { const e = elenco(g.ord.flat()), t = e.length > 1 ? e.slice(0, -1).join(', ') + ' e ' + e[e.length - 1] : e[0]; di('parla', { c: q, t: t.charAt(0).toUpperCase() + t.slice(1) + ', grazie.', ms: 3000 }); } } }
    else if (c.st === 'opera') { c.att -= d; if (c.att <= 0) { const k = c.fa, g = k.g && M.gruppi.get(k.g); if (k.k === 'pulisci') { const t = M.tavoli[k.tav]; if (!t.gr) { c.porta = t.cose.slice(0, 3).map(() => 't'); t.cose = []; di('tavoli'); } c.fa = null; va(casa(c.i), 'torna'); } else if (k.k === 'ordine') { va(casa(c.i), 'prepara'); } else { c.porta = null; if (g) { pagaTavolo(g); appoggia(g); const q = M.clienti.find(x => x.gr === g.id); if (q && Math.random() < .5) di('parla', { c: q, t: caso(['Grazie!', 'Che buono.', 'Grazie mille.']), ms: 1500 }); } c.fa = null; va(casa(c.i), 'torna'); } } }
    else if (c.st === 'prepara' && c.t >= c.dur + 4.5) { const g = M.gruppi.get(c.fa.g); if (!g) { c.fa = null; c.st = 'fermo'; } else { c.porta = g.ord.flat().slice(0, 3).map(p => COSA[p]); c.fa = { k: 'porta', g: g.id, tav: g.tav }; va(accantoT(g.tav), 'va'); } }
    else if (c.st === 'torna' && c.t >= c.dur) { c.st = 'fermo'; c.porta = null; }
  }
}
// chi era già seduto quando si torna al bar
M.popola = () => {
  const S = M.S; M.gruppi.clear(); M.compiti = []; M.camerieri = []; M.tavoli.forEach(t => { t.gr = null; t.cose = []; }); if (S.fase !== 'aperto' || S.tut < 9 || S.ora < S.orari[0] * 60 + 25) return; const h = affluenza() * .95 / 277 * 340 / 1.62; let n = Math.min(M.TAVOLI.length - 1, Math.round(h)); const l = liberi();
  while (n-- > 0 && l.length) { const tav = l.splice(Math.floor(Math.random() * l.length), 1)[0], due = Math.random() < .7 ? 2 : 1, g = nuovoGruppo(due, tav); g.ord = Array.from({ length: due }, () => ordineDi(due === 2)); for (let j = 0; j < due; j++) { const f = Math.random() < .5 ? 1 : 0; compagno(g, f, j, 'siede'); const c = M.clienti[M.clienti.length - 1]; c.st = 'seduto'; c.t = c.dur; } appoggia(g); g.t = g.dur * tra(.2, .95); }
};
const inAttesa = () => M.clienti.filter(c => c.st === 'attesa'); M.inAttesa = inAttesa;
M.scelto = null; M.scegli = id => { M.scelto = id; di('scelto'); };
const sel = () => inAttesa().find(c => c.id === M.scelto) || inAttesa()[0] || null; M.sel = sel;
const vuole = (c, p) => c && c.st === 'attesa' && c.ordine.find(o => o.p === p && !o.ok);
// consegna il prodotto p al cliente giusto. chi = id se lo ha trascinato su qualcuno. Ritorna { c, ok }
M.porgi = (p, chi) => {
  let c = chi != null ? inAttesa().find(x => x.id === chi) : null; if (!c) c = vuole(sel(), p) ? sel() : inAttesa().find(x => vuole(x, p)) || sel(); if (!c) return null; const o = vuole(c, p);
  if (o) { o.ok = 1; segna(c, p); } else { const k = D.CAR[c.car]; if (c.sbagliato) return { c, ok: false, no: true }; c.sbagliato = 1; c.malus += k.k; if (k.tiene && c.ordine.some(x => !x.ok)) { const q = c.ordine.find(x => !x.ok); q.p = p; q.ok = 1; segna(c, p); di('parla', { c, t: caso(k.sbaglio) }); finito(c); return { c, ok: true, tenuto: true }; } di('parla', { c, t: caso(k.sbaglio) }); return { c, ok: false }; }
  finito(c); return { c, ok: true };
};
function segna(c, p) { const S = M.S; S.oggi.prod[p] = (S.oggi.prod[p] || 0) + 1; S.tot.prod[p] = (S.tot.prod[p] || 0) + 1; }
// si può ancora dare questo prodotto? (scorte, oppure già pronto sul vassoio)
function producibile(p) { return ha(p) || M.vassoio.some(v => v.p === p || (p === 'cappuccino' && v.p === 'caffe' && M.S.scorte.latte > 0) || ((p === 'spritz' || p === 'analcolico') && v.p === 'calice')) || (p === 'caffe' && !!M.gruppo); }
function esaurito(c) { const v = c.ordine.filter(o => !o.ok && !producibile(o.p)).map(o => D.PROD[o.p].nome.toLowerCase()); c.manca = 0; c.malus -= .4; c.ordine = c.ordine.filter(o => o.ok || producibile(o.p)); if (c.ordine.length) { di('parla', { c, t: 'Finito? Fa niente, va bene così.' }); finito(c); } else { di('parla', { c, t: 'Finito? Allora passo domani.' }); c.attesaFin = 1; const g = grDi(c); if (g) congeda(g); else saluta(c, 0); M.S.rep = lim(M.S.rep - .01, .5, 5); } di('esaurito', v); }
function finito(c) { if (c.ordine.every(o => o.ok)) { c.st = 'paga'; c.conto = conto(c.ordine.map(o => o.p)); c.attP = 0; di('paga', c); } else di('servito', c); }
function conto(l) { const S = M.S; let s = l.reduce((a, p) => a + M.prezzo(p), 0); if (S.promo.colazione && S.ora < 660 && l.includes('cappuccino') && l.includes('cornetto')) s = s - M.prezzo('cappuccino') - M.prezzo('cornetto') + 2; return dec(s); } M.conto = conto;
function voto(att, malus) { const S = M.S, q = (D.FORN[S.forn.caffe].q + D.FORN[S.forn.forno].q + D.FORN[S.forn.bibite].q) / 3 + (S.attr.macchina === 2 ? .2 : S.attr.macchina === 1 ? .08 : 0), v = M.valore(), serv = lim(5 - Math.max(0, att - 30) * .022 + malus, 2, 5), pr = S.fascia === 'elegante' ? (v > .6 ? .1 : -.5) : S.fascia === 'popolare' ? .15 : 0; return lim(serv * .5 + (1.6 + 3.4 * v) * .5 + q + pr, 1, 5); }
function incassa(c, k = 1) {
  const S = M.S, v = voto(c.att, c.malus); let m = Math.random() < .3 * k * (v / 4) ? caso([.1, .2, .2, .3, .5, 1]) : 0; const x = dec(c.conto + m); S.soldi = dec(S.soldi + x); S.oggi.incasso = dec(S.oggi.incasso + c.conto); S.oggi.mance = dec(S.oggi.mance + m); S.oggi.clienti += c.n || 1; S.tot.clienti += c.n || 1; S.tot.incasso = dec(S.tot.incasso + c.conto); S.oggi.voti++; S.oggi.somma += v; S.rep = lim(S.rep + (v - S.rep) * .0022, .5, 5); return m;
}
M.incassa = id => {
  const c = M.clienti.find(x => x.id === id && x.st === 'paga') || M.clienti.find(x => x.st === 'paga'); if (!c) return null; const m = incassa(c); c.mancia = m; di('incasso', { c, m }); vai(c); storia(c); traguardi(); return c;
};
function vai(c) {   // dopo aver pagato: chi ha un tavolo va a sedersi con quello che ha preso, gli altri lo portano via
  const g = grDi(c), da = M.POSTI[c.posto]; c.porta = c.ordine.slice(0, 3).map(o => COSA[o.p]); if (!g || g.tav == null) { if (g) { M.clienti.filter(x => x.gr === g.id).forEach((x, i) => saluta(x, i)); M.gruppi.delete(g.id); } else saluta(c, 0); return; }
  if (g.n === 1) g.ord = [c.ordine.map(o => o.p)]; else { const l = c.ordine.map(o => o.p), k = Math.min(g.ord[0].length, l.length); g.ord = [l.slice(0, k), l.slice(k)]; } vaASedere(c, g, da); for (const x of M.clienti) if (x.gr === g.id && x.st === 'aspetta') { x.t = x.dur; vaASedere(x, g); x.t = -.6; }
}
function storia(c) { if (!c.abit) return; const S = M.S, a = D.ABITUALI[c.abit], q = S.abi[c.abit] = S.abi[c.abit] || { vis: 0, ep: 0 }; q.vis++; if (a.ep[q.ep] && q.vis >= 1 + q.ep * 2) { const e = a.ep[q.ep]; q.ep++; di('storia', { chi: a, e, asp: c.asp }); if (e.fine) ricordo(a.nome, e.fine, 'persona'); } }
// ---------- preparazioni ----------
M.macchina = () => {   // tocco sulla macchina
  const S = M.S; if (M.gruppo) return 'occupata'; if (!ha('caffe')) return 'finito'; if (S.attr.macchina === 0 && !M.macinato) return 'macina'; if (M.vassoio.length >= 3) return 'pieno'; M.macinato = false; M.gruppo = { t: 0, dur: [2, 1.5, 1.1][S.attr.macchina], n: S.attr.macchina === 1 || S.attr.macchina === 2 ? Math.min(2, 3 - M.vassoio.length, Math.max(1, inAttesa().reduce((s, c) => s + c.ordine.filter(o => !o.ok && (o.p === 'caffe' || o.p === 'cappuccino')).length, 0))) : 1 }; di('prepara', 'caffe'); return 'ok';
};
M.macina = () => { if (M.S.attr.macchina !== 0) return 'inutile'; if (M.macinato) return 'pronto'; if (!ha('caffe')) return 'finito'; M.macinato = true; di('prepara', 'macina'); return 'ok'; };
const metteSu = p => { if (M.vassoio.length >= 3) return 'pieno'; const v = { id: nid++, p }; M.vassoio.push(v); di('vassoio'); return v; };
M.latte = () => { const v = M.vassoio.find(x => x.p === 'caffe'); if (!v) return 'niente'; if ((M.S.scorte.latte || 0) < 1) return 'finito'; M.S.scorte.latte--; v.p = 'cappuccino'; di('vassoio'); return v; };
M.spremi = () => { if (M.spremendo) return 'occupata'; if (!ha('spremuta')) return 'finito'; if (M.vassoio.length >= 3) return 'pieno'; M.spremendo = { t: 0, dur: 1.4 }; di('prepara', 'spremuta'); return 'ok'; };
M.calice = () => { if (!ha('spritz')) return 'finito'; if (M.vassoio.some(x => x.p === 'calice')) return 'gia'; return metteSu('calice'); };
M.versa = p => { const v = M.vassoio.find(x => x.p === 'calice'); if (!v) return 'niente'; M.S.scorte.aperitivo = Math.max(0, M.S.scorte.aperitivo - 1); v.p = p; di('vassoio'); return v; };
M.togli = id => { M.vassoio = M.vassoio.filter(x => x.id !== id); di('vassoio'); };
M.daVetrina = p => { const S = M.S; if (!(S.vet[p] > 0)) return false; S.vet[p]--; consuma(p); di('vetrina', p); M.riempiTra = 6; return true; };
M.rimettiVetrina = p => { const S = M.S; S.vet[p]++; const u = D.PROD[p].usa; for (const k in u) S.scorte[k] += u[k]; di('vetrina', p); };
// ---------- aiuto ----------
M.aiuto = null; // { fino, prox }
M.chiama = auto => { if (M.aiuto) return false; M.aiuto = { t: auto ? 26 : 40, prox: 1.6 }; di('aiuto', { auto }); return true; };
function serviTutto(c) { for (const o of c.ordine) if (!o.ok) { if (D.PROD[o.p].cap && M.S.vet[o.p] > 0) { M.S.vet[o.p]--; di('vetrina', o.p); } consuma(o.p); o.ok = 1; segna(c, o.p); } c.st = 'paga'; c.conto = conto(c.ordine.map(o => o.p)); }
function paga(c, k) { const m = incassa(c, k); di('incasso', { c, m, aiuto: 1 }); vai(c); if (M.vista !== 'banco') { const q = c.abit; if (q) { M.S.abi[q] = M.S.abi[q] || { vis: 0, ep: 0 }; } } traguardi(); }
// ---------- il tempo ----------
M.relax = () => M.vista === 'sala' || M.vista === 'tavolo';   // seduto: guarda la sala oppure il suo tavolo
let inattivo = 0; M.tocco = () => { inattivo = 0; }; M.inattivo = () => inattivo;
M.avanza = dt => {   // dt in secondi veri
  const S = M.S; if (!S || M.pausa) return; if (S.fase !== 'aperto' && S.fase !== 'chiude') return; inattivo += dt; const v = M.relax() ? M.velocita : 1, d = dt * v; const tut = S.tut < 9 && M.vista === 'banco';
  if (S.fase === 'aperto') { S.ora += d * GM * (tut ? .4 : 1); if (S.ora >= S.orari[1] * 60) { S.ora = S.orari[1] * 60; S.fase = 'chiude'; di('fase'); } }
  // arrivi
  if (S.fase === 'aperto' && !tut) { M.arrivoTra -= d; if (M.arrivoTra <= 0 && !liberi().length && Math.random() < .75) M.arrivoTra = tra(5, 11); /* tutto pieno: chi passa torna tra poco */ if (M.arrivoTra <= 0) { const max = M.ressa() || S.evento === 'comitiva' ? 4 : M.sala().k > 1.2 ? 3 : 2, a = affluenza(); if (inAttesa().length + M.clienti.filter(c => c.st === 'entra' || c.st === 'paga').length < max && S.ora < S.orari[1] * 60 - 8) { const ab = abitualeOra(); const g = M.arriva(ab || {}); M.gente2 = g ? g.n : 1; } else M.gente2 = 1; M.arrivoTra = tra(.55, 1.45) * 60 / a / GM * .84 * (M.gente2 || 1); } }
  // clienti
  for (const c of [...M.clienti]) {
    if (c.t < c.dur) c.t += d;
    if (c.st === 'entra' && c.t >= c.dur) { c.st = 'attesa'; if (!sel() || M.scelto == null || !inAttesa().some(x => x.id === M.scelto)) M.scelto = c.id; di('attesa', c); }
    else if (c.st === 'attesa') { c.att += d; if (c.ordine.some(o => !o.ok && !producibile(o.p))) { c.manca = (c.manca || 0) + d; if (c.manca > 5) esaurito(c); } } else if (c.st === 'paga') { c.attP = (c.attP || 0) + d; }
    else if (c.st === 'siede' && c.t >= c.dur) { c.st = 'seduto'; const g = grDi(c); if (g && c.porta) { c.porta = null; appoggia(g); } di('seduto', c); }
    else if (c.st === 'esce' && c.t >= c.dur) { M.clienti = M.clienti.filter(x => x !== c); di('via', c); }
  }
  gruppi(d); camerieri(d); if (S.fase === 'aperto' && !tut) M.durante(d);
  // preparazioni
  if (M.gruppo) { M.gruppo.t += dt; if (M.gruppo.t >= M.gruppo.dur) { const n = M.gruppo.n; M.gruppo = null; for (let i = 0; i < n; i++) { if (ha('caffe') && M.vassoio.length < 3) { S.scorte.caffe--; metteSu('caffe'); } } di('pronto', 'caffe'); } }
  if (M.spremendo) { M.spremendo.t += dt; if (M.spremendo.t >= M.spremendo.dur) { M.spremendo = null; S.scorte.arance--; metteSu('spremuta'); di('pronto', 'spremuta'); } }
  if (M.riempiTra != null) { M.riempiTra -= d; if (M.riempiTra <= 0) { M.riempiTra = null; riempi(); } } else if (VET().some(p => (S.vet[p] || 0) < Math.min(D.PROD[p].cap, S.scorte[Object.keys(D.PROD[p].usa)[0]] || 0) / 3)) M.riempiTra = 5;
  // chi serve quando lui è seduto, oppure quando arriva l'aiuto
  if (M.relax()) { M.banTra = (M.banTra == null ? 5 : M.banTra) - d; if (M.banTra <= 0) { const p = M.clienti.find(c => c.st === 'paga'); if (p) paga(p, .8); else { const c = inAttesa()[0]; if (c) { serviTutto(c); di('servito', c); } } M.banTra = tra(4, 8) * M.svelto(); } if (M.vista === 'sala') chiacchiera(dt); }
  else if (M.vista === 'banco' && !tut) { if (M.inTurno('barista').length) { const c = inAttesa().find(x => x.att > 32 && x !== sel() && !x.ordine.some(o => o.ok)); if (c) { serviTutto(c); di('servito', c); } const p = M.clienti.find(x => x.st === 'paga' && x.attP > 14); if (p) paga(p, 1); } const n = inAttesa().length; if (!M.aiuto && n >= 3) { M.ressaT = (M.ressaT || 0) + d; if (M.ressaT > 9) { M.ressaT = 0; M.chiama(true); } } else M.ressaT = 0; if (M.aiuto) { M.aiuto.t -= d; M.aiuto.prox -= d; if (M.aiuto.prox <= 0) { M.aiuto.prox = 5.5; const s = sel(), c = M.clienti.find(x => x.st === 'paga' && x.attP > 3) || inAttesa().find(x => x !== s && !x.ordine.some(o => o.ok)) || (inAttesa().length ? inAttesa()[0] : null); if (c) { if (c.st === 'paga') paga(c, 1); else { serviTutto(c); di('servito', c); di('aiutoFa', c); } } } if (M.aiuto.t <= 0) { M.aiuto = null; di('aiutoFine'); } } }
  if (S.fase === 'chiude') { M.chiusT = (M.chiusT || 0) + d; if (!M.clienti.length || (M.chiusT > 45 && !M.clienti.some(c => ['entra', 'attesa', 'paga'].includes(c.st)))) { M.chiusT = 0; M.fineGiornata(); } }
  if (inattivo > 180 && M.vista === 'banco' && !tut && !M.clienti.some(c => c.st === 'paga')) { inattivo = 0; di('riposa'); }
};
function abitualeOra() { const S = M.S; if (S.qui !== 'lungo') return null; const h = Math.floor(S.ora / 60); for (const k in D.ABITUALI) { const a = D.ABITUALI[k]; if (a.ora !== h || (k === 'tonino' && !S.staff.some(x => x.ruolo === 'barista')) || S.giorno < (a.dopo || 1) || (S.oggi.abi = S.oggi.abi || {})[k] || M.clienti.some(c => c.abit === k)) continue; if (a.ordine.some(p => !ha(p))) continue; S.oggi.abi[k] = 1; if ((S.giorno + k.length) % 2) continue; const asp = Object.assign({}, G.FIG ? G.FIG.CAST[a.cast] : {}); if (k === 'tonino') delete asp.grembiule; return { nome: a.nome, asp, abit: k, car: 'gentile', ordine: a.ordine, h: 1.74 }; } return null; }
// parla una coppia alla volta (due nelle ore piene), e solo se tutti e due sono seduti e si vedono
const dialoghi = []; let chT = 4, ultimi = [];
const siVede = c => !M.inquadra || M.inquadra(c);
M.dialoga = i => { const q = coppiaA(i); if (q.length < 2 || q.some(c => c.st !== 'seduto' || !siVede(c)) || !grDi(q[0]) || (grDi(q[0]).pronti && grDi(q[0]).t < 12) || dialoghi.some(x => x.i === i)) return false; const S = M.S, r = Math.random(), k = r < .66 ? 'vita' : r < .7 ? 'abruzzo' : r < .8 && S.meteo === 'pioggia' ? 'pioggia' : r < .8 ? 'gatto' : S.fascia === 'elegante' && Math.random() < .5 ? 'cari' : S.fascia === 'popolare' && Math.random() < .5 ? 'economici' : M.valore() > .5 ? 'buono' : 'cosi'; const l = D.DIALOGHI[k].filter(x => !ultimi.includes(x)); if (!l.length) return false; const t = caso(l); ultimi.push(t); if (ultimi.length > 14) ultimi.shift(); if (Math.random() < .5) q.reverse(); dialoghi.push({ i, q: q.map(c => c.id), b: t.split('|'), n: 0, t: 0 }); return true; };
function chiacchiera(dt) {
  for (const x of [...dialoghi]) { x.t -= dt; if (x.t > 0) continue; const c = M.clienti.find(c => c.id === x.q[x.n % 2]), altro = M.clienti.find(c => c.id === x.q[(x.n + 1) % 2]), t = x.b[x.n]; if (!t || !c || !altro || c.st !== 'seduto' || altro.st !== 'seduto' || !siVede(c)) { dialoghi.splice(dialoghi.indexOf(x), 1); continue; } const ms = 1700 + t.length * 52; di('parla', { c, t, ms }); x.n++; x.t = ms / 1000 + .25; }
  chT -= dt; if (chT > 0 || dialoghi.length >= (M.ressa() ? 2 : 1)) return; chT = tra(3.5, 8); const l = M.TAVOLI.map((_, i) => i); while (l.length && !M.dialoga(l.splice(Math.floor(Math.random() * l.length), 1)[0])) { /* prova un altro tavolo */ }
}
M.pulisci = i => { const t = M.tavoli[i]; if (t.gr || !t.cose.length) return false; t.cose = []; di('tavoli'); return true; };
// ---------- chiusura ----------
function forniture() {
  const S = M.S; let tot = 0, buttati = 0; for (const k in D.SCORTE) { const d = D.SCORTE[k]; if (d.serve && !S.attr[d.serve]) continue; const ven = Object.keys(D.PROD).reduce((s, p) => s + (D.PROD[p].usa[k] || 0) * (S.oggi.prod[p] || 0), 0); if (d.fresco) { buttati += S.scorte[k]; S.scorte[k] = 0; } if (S.auto) { const ob = Math.round(Math.max(d.q * .45, Math.min(d.q * 2.2, ven * 1.2 + 3))), n = Math.max(0, ob - S.scorte[k]); S.scorte[k] += n; tot += n * M.costoScorta(k); } else if (d.fresco) { /* senza riordino automatico li compra lui */ } } if (tot) spesa('Forniture', tot); return buttati;
}
function chiudi(altro) {
  const S = M.S; S.fase = 'chiuso'; const o = S.oggi; if (S.serata !== 'nessuna') spesa(D.SERATE[S.serata].nome, D.SERATE[S.serata].costo); o.buttati = forniture(); S.serata = 'nessuna';
  o.mese = (S.giorno + 1) % 30 === 0; if (o.mese) { if (S.affittoDopo) { spesa('Affitto rimandato', S.affittoDopo); S.affittoDopo = 0; } if (S.contratto.tipo === 'affitto') spesa('Affitto del mese', S.contratto.canone); spesa('Bollette del mese', M.bollette()); M.stipendi(spesa); if (S.debito > 0) { const r = Math.min(S.debito, 220); spesa('Rata del prestito', r); S.debito = dec(S.debito - r); } }
  o.sp = dec(o.spese.reduce((s, x) => s + (x[2] ? 0 : x[1]), 0)); o.utile = dec(o.incasso + o.mance - o.sp); o.voto = o.voti ? o.somma / o.voti : null; if (!S.tot.migliore || o.incasso > S.tot.migliore) { if (S.giorno > 0 && S.tot.migliore) o.record = 1; S.tot.migliore = o.incasso; }
  M.clienti = []; M.vassoio = []; M.gruppo = null; M.macinato = false; M.aiuto = null; M.gruppi.clear(); M.camerieri = []; M.compiti = []; M.fineStaff(altro); if (altro) return; traguardi(); di('fase'); di('salva');
}
M.chiudiOra = () => { const S = M.S; if (S.fase === 'aperto') { S.fase = 'chiude'; di('fase'); } };
M.domani = () => { const S = M.S; S.ieri = { inc: S.oggi.incasso, ut: S.oggi.utile }; S.giorno++; iniziaGiorno(false); M.mattinaAltri(); di('fase'); di('salva'); };
M.saltaRiposo = () => { M.S.oggi = vuotoOggi(); M.S.fase = 'chiuso'; M.fineAltri(); const a = M.S.oggi.altri; M.S.oggi.utile = 0; M.domani(); return a; };
// mentre lui non c'è: la giornata in corso finisce, poi il bar chiude e aspetta
M.assenza = (sec, tutto) => {
  const S = M.S; if (S.fase !== 'aperto' && S.fase !== 'chiude') return null; if (sec < 25) return null; const min0 = S.ora, fine = S.orari[1] * 60; let m = Math.min(sec * GM, fine - S.ora), cl = 0, inc = 0; if (S.tut < 9) S.tut = 9; M.clienti = []; M.gruppi.clear(); M.vassoio = []; M.gruppo = null; M.aiuto = null;
  while (m > 0) { const p = Math.min(15, m); S.ora += p; m -= p; let n = affluenza() * p / 60 * .92; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); for (let i = 0; i < n; i++) { const c = { ordine: ordineDi().map(q => ({ p: q, ok: 0 })), att: tra(5, 40), malus: 0 }; for (const o of c.ordine) { consuma(o.p); segna(c, o.p); } c.conto = conto(c.ordine.map(o => o.p)); incassa(c, .8); cl++; inc += c.conto; } } riempi(true); traguardi();
  const chiuso = S.ora >= fine - .01; if (tutto) return { cl, inc: dec(inc) }; if (chiuso) { M.assente = true; M.fineGiornata(); M.assente = false; } else M.popola(); return { cl, inc: dec(inc), chiuso, da: min0 };
};
// ---------- soldi e acquisti ----------
M.compra = (s, v) => { const S = M.S, p = M.pz(s, v), i = S.magazzino.findIndex(x => x.s === s && x.v === v); if (i >= 0) { S.magazzino.splice(i, 1); metti(s, v); di('salva'); return 'subito'; } if (S.consegne.some(c => c.s === s)) return 'gia'; if (S.soldi < p) return 'soldi'; spesa(D.ARREDO[s].nome, p); S.consegne.push({ s, v }); di('soldi'); di('salva'); return 'ok'; };
M.compraAttr = (a, v) => { const S = M.S, p = D.ATTR[a].m[v][1]; if (S.consegne.some(c => c.a === a)) return 'gia'; if (S.soldi < p) return 'soldi'; spesa(D.ATTR[a].m[v][0], p); S.consegne.push({ a, v }); di('soldi'); di('salva'); return 'ok'; };
M.vendi = i => { const S = M.S, x = S.magazzino[i]; if (!x) return 0; const p = Math.round(D.ARREDO[x.s].m[x.v][1] * .45); S.magazzino.splice(i, 1); S.soldi = dec(S.soldi + p); di('soldi'); di('salva'); return p; };
M.ordina = (k, n) => { const S = M.S, c = dec(M.costoScorta(k) * n); if (S.soldi < c) return 'soldi'; spesa('Forniture', c); S.scorte[k] = (S.scorte[k] || 0) + n; riempi(); di('soldi'); return 'ok'; };
M.inCrisi = () => M.S.soldi < 0;
M.crisi = (q, i) => { const S = M.S; if (q === 'rimanda') { const a = S.contratto.canone; S.soldi = dec(S.soldi + a); S.affittoDopo += a; } if (q === 'prestito') { S.soldi = dec(S.soldi + 1500); S.debito += 1650; } if (q === 'vendi') { const k = Object.keys(D.ARREDO).filter(x => S.arr[x] > 0).sort((a, b) => D.ARREDO[b].m[S.arr[b]][1] - D.ARREDO[a].m[S.arr[a]][1])[0]; if (k) { S.soldi = dec(S.soldi + Math.round(D.ARREDO[k].m[S.arr[k]][1] * .5)); S.arr[k] = 0; di('arredo'); } } di('soldi'); di('salva'); };
function traguardi() { const S = M.S; for (const [id, n, , f] of D.TRAGUARDI) if (!S.traguardi[id] && f(S)) { S.traguardi[id] = S.giorno + 1; ricordo(n, 'Traguardo raggiunto.', 'stella'); di('traguardo', n); } const s = D.SOGNI[S.sogno].prog(S); if (s[0] >= s[1] && S.sognoFatto !== S.sogno && !muto) { S.sognoFatto = S.sogno; ricordo('Il sogno', D.SOGNI[S.sogno].nome + ': ce l’avete fatta.', 'stella'); di('traguardo', 'Il sogno: ' + D.SOGNI[S.sogno].nome); } } M.traguardi = traguardi;
M.conCompagnia = () => !M.S.custode; M.accanto = () => M.S.con; M.nomeAccanto = () => M.S.nomi.con || (M.accanto() === 'emma' ? 'La tua compagna' : 'Il tuo compagno'); M.soprannomi = () => [...D.ACCANTO[M.accanto()].sop, ...M.S.sop];
M.carezza = () => { M.S.tot.carezze++; traguardi(); };
// per gestione.js
M.aspetto = aspetto; M._ = { spesa, iniziaGiorno, chiudi, ricordo, vuotoOggi, affluenza, zitto: f => { muto++; try { return f(); } finally { muto--; } } };
})(window.IS = window.IS || {});
