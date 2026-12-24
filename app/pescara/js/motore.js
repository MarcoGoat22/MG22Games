// Il motore della carriera: S e' tutta la partita salvata, M le regole. Niente schermo qui dentro.
let S = null;
const milioni = n => { const a = Math.abs(n), s = n < 0 ? '-' : ''; return a >= 1e6 ? s + (a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace('.', ',').replace(',0', '') + ' M€' : a >= 1e3 ? s + Math.round(a / 1e3) + ' mila €' : s + Math.round(a) + ' €'; };
const semi = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const valoreMercato = p => { const o = p.v ?? valoreGrezzo(p.at, p.ruolo); const e = p.eta < 21 ? 1.7 : p.eta < 24 ? 1.35 : p.eta < 28 ? 1.1 : p.eta < 31 ? .8 : p.eta < 33 ? .45 : .2; const pot = 1 + Math.max(0, (p.pot || o) - o) * .045; return Math.round(6e4 * Math.exp(.18 * (o - 50)) * e * pot / 1000) * 1000; };
const stipendioDi = (o, eta = 26) => Math.round(4e4 * Math.exp(.142 * (o - 50)) * (eta < 21 ? .55 : eta > 32 ? .85 : 1) / 1000) * 1000;
// articoli: il Bari, la Roma, l'Inter, lo Spezia
const FEMM = new Set('juventus roma lazio fiorentina sampdoria samb torres pianese salernitana casertana cavese carrarese ternana reggiana cremonese triestina fermana pistoiese lucchese nocerina reggina pergolettese juvestabia vispesaro dinamo stella giana vado'.split(' ').filter(x => x !== 'vado'));
const artC = (id, d = '') => { const n = CLUB[id].nome, f = FEMM.has(id), v = /^[AEIOUÀ]/i.test(n), z = /^(S[^aeiouàèh]|Z)/i.test(n); const a = v ? "l'" : f ? 'la ' : z ? 'lo ' : 'il '; return (d === 'a' ? (v ? "all'" : f ? 'alla ' : z ? 'allo ' : 'al ') : d === 'da' ? (v ? "dall'" : f ? 'dalla ' : z ? 'dallo ' : 'dal ') : a) + n; };
const maiu = t => t[0].toUpperCase() + t.slice(1);
const fasciaLega = l => l && l[0] === 'C' ? 'C' : l;

const M = {
  g: p => S.rosa.find(x => x.id === p),
  club: id => CLUB[id],
  f: id => id === 'pescara' && !S.finto ? M.forzaMia() : (S.f[id] ?? CLUB[id].f),
  lega: () => S.lega,
  // ---------- persone ----------
  nuovoId: () => ++S.nid,
  persona(o = {}) {
    const R = o.R || Math.random, u = v => v[Math.floor(R() * v.length)]; let naz = 'Italia', n, c, pelle;
    if (R() < (o.str ?? .18)) { const s = u(STRANIERI); naz = s[0]; n = u(s[1].split(',')); c = u(s[2].split(',')); pelle = tra(s[3] + Math.floor(R() * 2), 0, 5); }
    else { n = u(NOMI); c = u(R() < (o.abr ?? .04) ? COGNOMI_ABR : COGNOMI); pelle = R() < .06 ? 3 + Math.floor(R() * 2) : Math.floor(R() * 2.4); }
    return { nome: n, cognome: c, naz, face: [pelle, Math.floor(R() * 1e6)] };
  },
  attributi(r, ovr, R = Math.random) {
    const w = RUOLI[r].pesi, a = w.map((k, i) => { const min = r === 'POR' ? [-40, -22, 6, -8] : [0, 0, 0, 0]; return ovr + (k - .25) * 46 + min[i] + (R() - .5) * 11; });
    const d = ovr - valoreGrezzo(a, r); return a.map(x => +tra(x + d, 8, 99).toFixed(2));
  },
  giocatore(r, ovr, eta, o = {}) {
    const R = o.R || Math.random, p = { id: o.id ?? M.nuovoId(), ...M.persona(o), ruolo: r, eta, at: M.attributi(r, ovr, R) };
    const c = eta <= 17 ? 9 + R() * 17 : eta <= 19 ? 6 + R() * 15 : eta <= 21 ? 3 + R() * 12 : eta <= 24 ? R() * 7 : R() * 2;
    p.pot = tra(ovr + c * (o.talento || 1), ovr, 99); if (p.pot > 82) p.pot = Math.max(ovr, 82 + (p.pot - 82) * .5); p.pot = +p.pot.toFixed(1); // i fuoriclasse restano rari
    const t = Object.keys(TRATTI); p.tratti = []; if (R() < .42) p.tratti.push(t[Math.floor(R() * t.length)]); if (p.tratti[0] === 'bandiera' && !o.casa) p.tratti = [];
    p.en = 92 + R() * 8; p.mor = 62 + R() * 16; p.stip = stipendioDi(ovr, eta); p.anni = 1 + Math.floor(R() * 3); p.s = { p: 0, g: 0, a: 0, v: 0, n: 0 }; p.inf = 0; p.sq = 0; p.gia = 0; p.storia = [];
    return p;
  },
  v: p => valoreGrezzo(p.at, p.ruolo),
  // rosa delle altre squadre: sempre la stessa dato il seme, cambia a ricambio lento negli anni
  _ai: {},
  rosaAI(id) {
    const an = S.anno, k = id + an + '_' + Math.round(M.f(id) * 2) + '_' + (S.presi || []).length; if (M._ai[k]) return M._ai[k];
    const f = S.f[id] ?? CLUB[id].f, rs = ['POR', 'DC', 'DC', 'DC', 'TER', 'TER', 'MED', 'MED', 'CEN', 'CEN', 'ALA', 'ALA', 'ATT', 'ATT', 'POR', 'DC', 'TER', 'CEN', 'ALA', 'ATT'];
    const v = rs.map((r, i) => {
      const R0 = semi(S.seme + id + i), dur = 4 + Math.floor(R0() * 5), sf = Math.floor(R0() * dur); let gen = Math.floor((an - 2026 + sf) / dur); while ((S.presi || []).includes(id + '-' + i + '-' + gen)) gen += 100;
      const R = semi(S.seme + id + i + 'g' + gen), nato = 2026 - sf + (gen % 100) * dur, eta0 = 18 + Math.floor(R() * 10), eta = eta0 + Math.max(0, an - nato), delta = (i > 13 ? -4.5 : 0) + (R() - .5) * 7 + (i === 12 || i === 10 ? 1.5 : 0);
      const curva = eta < 21 ? -3.5 : eta < 23 ? -1.5 : eta > 34 ? -4 : eta > 32 ? -2 : .6, ovr = tra(f + delta + curva, 30, 95);
      const p = M.giocatore(r, ovr, Math.min(eta, 37), { R, id: id + '-' + i + '-' + gen, str: f > 70 ? .5 : f > 62 ? .3 : .14, abr: ['pineto', 'laquila', 'teramo', 'chieti', 'giulianova'].includes(id) ? .5 : .02 }); p.club = id; p.v = M.v(p); return p;
    });
    if (Object.keys(M._ai).length > 260) M._ai = {}; return M._ai[k] = v;
  },
  indoleAI: id => { const R = semi(S.seme + id + 'st' + S.anno); const st = ['possesso', 'fasce', 'ripartenze'], md = Object.keys(MODULI); return { stile: st[Math.floor(R() * 3)], mod: md[Math.floor(R() * md.length)] }; },
  // ---------- formazione ----------
  disponibili: () => S.rosa.filter(p => !p.inf && !p.sq),
  schiera(rosa, mod, auto = true) {
    const sl = MODULI[mod].p.map((s, i) => ({ i, r: s[0] })), lib = rosa.slice(), out = Array(11);
    const ord = sl.slice().sort((a, b) => (b.r === 'POR') - (a.r === 'POR'));
    for (const s of ord) { let b = null, bv = -1; for (const p of lib) { const x = valoreIn(p, s.r) * (.72 + .28 * Math.min(1, (p.en ?? 96) / 85)) * (p.ruolo === s.r ? 1.02 : 1); if (x > bv) { bv = x; b = p; } } out[s.i] = b; lib.splice(lib.indexOf(b), 1); }
    // qualche scambio per migliorare l'insieme
    for (let k = 0; k < 2; k++) for (let i = 0; i < 11; i++) for (let j = i + 1; j < 11; j++) { const a = out[i], b = out[j], ri = sl[i].r, rj = sl[j].r; if (a && b && valoreIn(a, rj) + valoreIn(b, ri) > valoreIn(a, ri) + valoreIn(b, rj) + .1) { out[i] = b; out[j] = a; } }
    return out;
  },
  autoXI(riposa) { const d = M.disponibili(); S.xi = M.schiera(d.length >= 11 ? d : S.rosa.filter(p => !p.sq), S.mod).map(p => p ? p.id : null); },
  sistemaXI() { // toglie chi non puo' giocare e riempie i buchi
    const ok = new Set(M.disponibili().map(p => p.id)); S.xi = S.xi.slice(0, 11); while (S.xi.length < 11) S.xi.push(null);
    const visti = new Set(); S.xi = S.xi.map(id => ok.has(id) && !visti.has(id) ? (visti.add(id), id) : null);
    S.xi.forEach((id, i) => { if (id != null) return; const r = MODULI[S.mod].p[i][0], c = M.disponibili().filter(p => !visti.has(p.id)).sort((a, b) => valoreIn(b, r) - valoreIn(a, r))[0]; if (c) { S.xi[i] = c.id; visti.add(c.id); } });
  },
  forzaMia() { const v = S.rosa.map(M.v).sort((a, b) => b - a).slice(0, 14); return v.reduce((a, b) => a + b, 0) / (v.length || 1); },
  intesa: () => Math.round((S.int.mod[S.mod] || 0) * .5 + (S.int.stile[S.stile] || 0) * .5),
  copia: (p, pos, slot) => ({ id: p.id, nome: p.nome, cognome: p.cognome, ruolo: p.ruolo, at: p.at.slice(), en: p.en ?? 96, mor: p.mor, tratti: p.tratti || [], face: p.face, eta: p.eta, pos, slot, n: p.n, v: valoreIn(p, pos), _p: p.id }),
  latoMio(umano = true) {
    M.sistemaXI(); const xi = S.xi.map((id, i) => { const p = M.g(id); return p ? M.copia(p, MODULI[S.mod].p[i][0], i) : null; }).filter(Boolean);
    const pan = M.disponibili().filter(p => !S.xi.includes(p.id)).sort((a, b) => M.v(b) - M.v(a)); const por = pan.find(p => p.ruolo === 'POR'), alt = pan.filter(p => p !== por).slice(0, 11);
    return { club: CLUB.pescara, xi, pan: (por ? [por] : []).concat(alt).map(p => M.copia(p, p.ruolo, null)), mod: S.mod, stile: S.stile, indole: S.indole, intesa: M.intesa(), umano, rig: S.rig, pun: S.pun };
  },
  latoAI(id, o = {}) {
    const t = M.indoleAI(id), rosa = (id === 'pescara' && !o.finto ? S.rosa : M.rosaAI(id)).slice(), xi0 = M.schiera(rosa, o.mod || t.mod), dif = o.contro != null ? M.f(id) - o.contro : 0;
    const xi = xi0.map((p, i) => M.copia({ ...p, en: 90 + Math.random() * 8 }, MODULI[o.mod || t.mod].p[i][0], i)), num = [1, 5, 6, 13, 2, 3, 4, 8, 10, 14, 7, 11, 9, 19, 12, 15, 22, 21, 17, 20]; xi.forEach(p => p.n = p.n || num[+String(p.id).split('-')[1]] || 9);
    const ind = dif < -5 ? 'difendi' : dif > 7 ? 'attacca' : 'equilibrio';
    return { club: CLUB[id], xi, pan: rosa.filter(p => !xi0.includes(p)).map(p => ({ ...M.copia(p, p.ruolo, null), n: num[+String(p.id).split('-')[1]] || 18 })), mod: o.mod || t.mod, stile: o.stile || t.stile, indole: ind, indole0: ind, intesa: 74, umano: !!o.umano };
  },
  // ---------- stagione ----------
  nuova(nome, sogno) {
    S = { v: 1, seme: Math.floor(Math.random() * 1e9), nid: 0, nome: nome || 'Mister', sogno: sogno || 'europa', anno: 2026, lega: 'CB', i: 0, f: {}, l: {}, rosa: [], mod: '4-3-3', xi: [], stile: 'possesso', indole: 'equilibrio', rig: null, pun: null, cap: null,
      int: { mod: { '4-3-3': 45 }, stile: { possesso: 45 } }, cassa: 1.1e6, fid: 60, tif: 52, str: { stadio: 1, centro: 1, vivaio: 1, scout: 1 }, cant: null, spon: null, prezzo: 1, all: 'tattica', merc: [], off: [], presi: [], conti: {}, storia: [], albo: [], stor: [], news: [], visti: {}, gio: 0, vince: 0, serie: 0, ev: null, visto: {} };
    for (const c of Object.values(CLUB)) { if (c.lega0 === 'EU') continue; S.f[c.id] = c.f; S.l[c.id] = c.lega0; }
    const rosa = [['POR', 59, 29], ['POR', 50, 20], ['DC', 60, 31], ['DC', 57, 24], ['DC', 54, 21], ['DC', 51, 19], ['TER', 57, 27], ['TER', 56, 23], ['TER', 52, 20], ['TER', 50, 30], ['MED', 59, 33], ['MED', 54, 22], ['CEN', 60, 28], ['CEN', 57, 25], ['CEN', 53, 19], ['ALA', 58, 24], ['ALA', 57, 22], ['ALA', 51, 18], ['ALA', 53, 27], ['ATT', 61, 32], ['ATT', 56, 23], ['ATT', 50, 18]];
    const num = [1, 12, 5, 6, 15, 23, 2, 3, 13, 26, 4, 18, 8, 10, 21, 7, 11, 17, 14, 9, 19, 20];
    rosa.forEach(([r, o, e], i) => { let p; do p = M.giocatore(r, o - 1.3 + caso(-1.2, 1.2), e, { abr: .3, str: .13, casa: true }); while (S.rosa.some(x => x.cognome === p.cognome)); p.n = num[i]; p.v = undefined; S.rosa.push(p); });
    const cap = S.rosa[10]; cap.nome = 'Domenico'; cap.cognome = 'Di Febo'; cap.naz = 'Italia'; cap.face[0] = 0; cap.tratti = ['leader']; S.cap = cap.id; S.rosa[19].tratti = ['rigorista']; S.rig = S.rosa[19].id; S.rosa[14].tratti = ['studioso']; S.rosa[14].pot = 78; S.rosa[17].pot = 74; S.pun = S.rosa[13].id; S.rosa[13].tratti = ['piazzati']; S.rosa[4].tratti = [];
    M.apriStagione(true); M.autoXI(); return S;
  },
  squadre: l => Object.keys(S.l).filter(id => S.l[id] === l),
  tabella: () => ({ pt: 0, g: 0, v: 0, n: 0, p: 0, gf: 0, gs: 0, s: '' }),
  classifica(l = S.lega) { const t = S.tab[l]; return Object.keys(t).map(id => ({ id, ...t[id] })).sort((a, b) => b.pt - a.pt || (b.gf - b.gs) - (a.gf - a.gs) || b.gf - a.gf || M.nomeC(a.id).localeCompare(M.nomeC(b.id))); },
  nomeC: id => CLUB[id].nome,
  posto: (id = 'pescara', l = S.l[id]) => M.classifica(l).findIndex(x => x.id === id) + 1,
  giornata(l, g) { // coppie della giornata g (1..38), metodo del cerchio
    const o = S.ord[l], n = o.length, r = (g - 1) % (n - 1), out = []; for (let i = 0; i < n / 2; i++) { const a = i === 0 ? n - 1 : (r + i) % (n - 1), b = (r + n - 1 - i) % (n - 1); let c = i === 0 ? [o[b], o[a]] : [o[a], o[b]]; if (i === 0 ? r % 2 : i % 2) c = [c[1], c[0]]; if (g > n - 1) c = [c[1], c[0]]; out.push(c); } return out;
  },
  apriStagione(prima) {
    S.tab = {}; S.ord = {}; S.marc = {}; for (const l of Object.keys(LEGHE)) { const sq = M.squadre(l); S.tab[l] = {}; sq.forEach(id => S.tab[l][id] = M.tabella()); S.ord[l] = sq.sort(() => Math.random() - .5); }
    S.lega = S.l.pescara; const F = fasciaLega(S.lega);
    // impegni dell'anno: campionato, coppe, finestre di mercato
    const cal = [], cop = { 2: 1, 5: 2, 10: 3, 15: 4, 21: 5, 28: 6 }, eg = { 3: 1, 6: 2, 8: 3, 11: 4, 13: 5, 16: 6 }, ek = { 23: 1, 26: 2, 30: 3, 34: 4 };
    for (let g = 1; g <= 38; g++) { cal.push({ t: 'lega', g }); if (cop[g]) cal.push({ t: 'coppa', r: cop[g] }); if (S.euroQ && eg[g]) cal.push({ t: 'euro', g: eg[g] }); if (S.euroQ && ek[g]) cal.push({ t: 'eurok', r: ek[g] }); }
    S.cal = cal; S.ris = {}; S.i = 0; S.post = null; S.finita = false; S.conti = {}; S.serieV = [];
    // Coppa Italia: A, B e le migliori di C
    const c = M.squadre('A').concat(M.squadre('B')); const C = ['CA', 'CB', 'CC'].flatMap(M.squadre).filter(x => x !== 'pescara').sort((a, b) => M.f(b) - M.f(a)); const part = c.includes('pescara') ? c.concat(C.slice(0, 24)) : c.concat(C.slice(0, 23), 'pescara');
    const teste = part.sort((a, b) => M.f(b) - M.f(a)), alte = teste.slice(0, 32), basse = teste.slice(32).sort(() => Math.random() - .5); S.coppa = { nome: 'Coppa Italia', vive: alte.sort(() => Math.random() - .5).flatMap((a, i) => [basse[i], a]), r: 0, ris: [], esito: null };
    // coppa europea
    S.euro = null; if (S.euroQ) { const E = EURO[S.euroQ], ita = (S.euroI?.[S.euroQ] || []).filter(x => x !== 'pescara'), est = CLUB_EU.map(x => x[0]).filter(x => CLUB[x].f >= E.f[0] && CLUB[x].f <= E.f[1]).sort(() => Math.random() - .5).slice(0, 23 - ita.length); const sq = est.concat(ita); const ord = sq.slice().sort((a, b) => M.f(b) - M.f(a)), k = ord.length / 6; const avv = [...Array(6)].map((_, i) => uno(ord.slice(Math.floor(i * k), Math.floor((i + 1) * k)))).sort(() => Math.random() - .5); S.euro = { k: S.euroQ, sq: sq.concat('pescara'), avv, tab: {}, r: 0, ko: null, ris: [], esito: null }; S.euro.sq.forEach(id => S.euro.tab[id] = M.tabella()); }
    // obiettivo della societa'
    const ran = M.squadre(S.lega).sort((a, b) => M.f(b) - M.f(a)).indexOf('pescara') + 1;
    const O = { C: [['Vincere il campionato', 1], ['Arrivare tra le prime 4', 4], ['Entrare nei playoff', 9], ['Salvarsi', 15]], B: [['Andare in Serie A', 2], ['Entrare nei playoff', 8], ['Metà classifica', 12], ['Salvarsi', 16]], A: [['Vincere lo scudetto', 1], ['Andare in Champions', 4], ['Andare in Europa', 7], ['Metà classifica', 12], ['Salvarsi', 17]] }[F];
    S.ob = O.find(o => o[1] >= ran + 1) || O[O.length - 1]; if (prima) S.ob = O[2];
    S.sponO = SPONSOR.slice().sort(() => Math.random() - .5).slice(0, 3).map((n, i) => { const b = { C: 6e5, B: 3e6, A: 15e6 }[F] * (.75 + S.tif / 200) * (S.euroQ ? 1.4 : 1); return [{ n, fisso: Math.round(b / 1e4) * 1e4, v: 0, ob: 0, d: 'Tutto subito, nessun pensiero' }, { n, fisso: Math.round(b * .55 / 1e4) * 1e4, v: Math.round(b * .042 / 1e3) * 1e3, ob: 0, d: 'Meno fisso, un premio per ogni vittoria' }, { n, fisso: Math.round(b * .6 / 1e4) * 1e4, v: 0, ob: Math.round(b * 1 / 1e4) * 1e4, d: 'Premio grosso solo se centri l\'obiettivo' }][i]; }); S.spon = null;
    if (prima) S.promO = S.prom = null; else M.offriPromesse();
    S.mercato = 'estate'; M.rinfrescaMercato(true); S.off = []; M._ai = {};
  },
  data(i = S.i) { let g = 0, inf = 0; for (let k = 0; k <= Math.min(i, S.cal.length - 1); k++) { const c = S.cal[k]; if (c.t === 'lega') { g = c.g; inf = 0; } else inf = 3; } const d = new Date(S.anno, 7, 23 + (g - 1) * 7 + inf); return d; },
  dataTesto: (i) => M.data(i).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }),
  finestra: () => { const c = S.cal[S.i]; if (S.post) return null; if (!c) return null; const g = c.g || S.cal.slice(0, S.i).filter(x => x.t === 'lega').length; return S.i === 0 || (c.t === 'lega' && g <= 3) || g <= 2 ? 'estate' : g >= 18 && g <= 21 ? 'inverno' : null; },
  // il prossimo impegno del Pescara
  prossima() {
    if (S.post) { const t = S.post.tab, c = t && M.coppia(t, 'pescara'); return c ? { t: 'post', nome: S.post.nome + ', ' + M.nomeTurno(t), a: c, neutro: t.vive.length === 2, secca: true } : null; }
    const c = S.cal[S.i]; if (!c) return null;
    if (c.t === 'lega') { const a = M.giornata(S.lega, c.g).find(x => x.includes('pescara')); return { t: 'lega', nome: LEGHE[S.lega].nome + ', giornata ' + c.g, a, g: c.g }; }
    if (c.t === 'coppa') { const a = M.coppia(S.coppa, 'pescara'); return a ? { t: 'coppa', nome: 'Coppa Italia, ' + M.nomeTurno(S.coppa), a, secca: true, neutro: S.coppa.vive.length === 2 } : null; }
    if (c.t === 'euro') { const o = S.euro.avv[c.g - 1]; return { t: 'euro', nome: EURO[S.euro.k].sig + ', partita ' + c.g + ' di 6', a: c.g % 2 ? ['pescara', o] : [o, 'pescara'], g: c.g }; }
    if (c.t === 'eurok') { const a = S.euro.ko && M.coppia(S.euro.ko, 'pescara'); return a ? { t: 'eurok', nome: EURO[S.euro.k].sig + ', ' + M.nomeTurno(S.euro.ko), a, secca: true, neutro: S.euro.ko.vive.length === 2 } : null; }
  },
  coppia(t, id) { const k = t.vive.indexOf(id); if (k < 0) return null; const c = k % 2 ? [t.vive[k - 1], id] : [id, t.vive[k + 1]]; return c.includes(null) ? null : c; },
  nomeTurno: t => ({ 2: 'finale', 4: 'semifinale', 8: 'quarti', 16: 'ottavi', 32: 'sedicesimi', 64: 'primo turno' })[t.vive.length] || 'turno',
  // risultato veloce tra due squadre
  veloce(a, b, neutro, secca) {
    const d = (M.f(a) + (neutro ? 0 : 1.9) - M.f(b)) * .052, pois = l => { let k = 0, p = Math.exp(-l), s = p; const r = Math.random(); while (r > s && k < 9) { k++; p *= l / k; s += p; } return k; };
    const g = [pois(1.29 * Math.exp(d)), pois(1.29 * Math.exp(-d))]; let r = null; if (secca && g[0] === g[1]) r = Math.random() < .5 + d * .1 ? [5, 4] : [3, 4]; return { g, r, w: r ? (r[0] > r[1] ? 0 : 1) : g[0] > g[1] ? 0 : g[1] > g[0] ? 1 : -1 };
  },
  segnaTab(t, a, b, g) { const f = (id, x, y) => { const r = t[id]; if (!r) return; r.g++; r.gf += x; r.gs += y; if (x > y) { r.v++; r.pt += 3; } else if (x === y) { r.n++; r.pt++; } else r.p++; r.s = (r.s + (x > y ? 'V' : x === y ? 'N' : 'P')).slice(-5); }; f(a, g[0], g[1]); f(b, g[1], g[0]); },
  marcatore(id, n) { if (id === 'pescara') return; const L = S.marc[S.lega] = S.marc[S.lega] || {}; const r = M.rosaAI(id).slice(0, 14); for (let k = 0; k < n; k++) { const p = pesca(r, p => PESO_ATT[p.ruolo] * Math.pow(p.v / 60, 2) + .02); const e = L[p.id] = L[p.id] || [p.nome[0] + '. ' + p.cognome, id, 0]; e[2]++; } },
  giocaTurno(t, mia, premio) { // mia = { a:[casa,fuori], w:0/1, g, r }
    const out = [], ris = []; for (let k = 0; k < t.vive.length; k += 2) { const a = t.vive[k], b = t.vive[k + 1]; if (a === null || b === null) { out.push(a ?? b); continue; } let r; if (mia && a === mia.a[0] && b === mia.a[1]) r = { g: mia.g, r: mia.r, w: mia.w }; else r = M.veloce(a, b, t.vive.length === 2, true); const w = r.w === 0 ? a : b; out.push(w); ris.push([a, b, r.g[0], r.g[1], r.r ? r.r[0] : null, r.r ? r.r[1] : null]); if ((a === 'pescara' || b === 'pescara') && w !== 'pescara') t.esito = M.nomeTurno(t); }
    t.ris.push({ n: M.nomeTurno(t), p: ris }); t.vive = out; t.r++; if (out.length === 1) { t.vince = out[0]; if (out[0] === 'pescara') t.esito = 'vinta'; } return ris;
  },
  incasso(casaMia, tipo, avv) {
    const cap = STRUTTURE.stadio.liv[S.str.stadio - 1][2]; const big = tra((M.f(avv) - M.forzaMia()) * .012, -.05, .2) + (DERBY[avv] ? .22 : 0) + (tipo === 'lega' ? 0 : tipo === 'coppa' ? -.08 : .18);
    const lv = { C: .62, B: .82, A: 1.02 }[fasciaLega(S.lega)], pr = { .8: 1.13, 1: 1, 1.3: .82 }[S.prezzo] || 1, dom = 21000 * lv * (.28 + S.tif / 100 * .95) * (1 + big) * pr * ({ 1: 1, 2: 1.06, 3: 1.12, 4: 1.24, 5: 1.36 })[S.str.stadio];
    const sp = Math.round(tra(dom * caso(.94, 1.05), 1500, cap)); return { sp, eur: Math.round(sp * LEGHE[S.lega].biglietto * S.prezzo * (tipo === 'eurok' || S.post ? 1.4 : 1)) };
  },
  soldi(k, n) { S.cassa += n; S.conti[k] = (S.conti[k] || 0) + n; },
  monte: () => S.rosa.reduce((a, p) => a + (p.prest ? p.stip * .6 : p.stip), 0),
  // chiude l'impegno: g = Gara giocata (o null se il Pescara riposava)
  chiudi(gara, pr) {
    const c = S.post ? { t: 'post' } : S.cal[S.i], R = { news: [], soldi: 0, altri: [], pos0: S.tab[S.lega].pescara ? M.posto() : 0 }; let mia = null;
    if (gara) {
      const io = gara.l[0].club.id === 'pescara' ? 0 : 1, gm = gara.gol[io], gs = gara.gol[1 - io], w = gara.vince(); mia = { a: pr.a, g: gara.gol, r: gara.rig ? gara.rig.r : null, w: w < 0 ? 0 : w }; const es = w < 0 ? 0 : w === io ? 1 : -1; R.es = es; R.io = io; if (!S.post) (S.ris = S.ris || {})[S.i] = [pr.a[1 - io], pr.a[0] === 'pescara' ? gm : gs, pr.a[0] === 'pescara' ? gs : gm, es > 0 ? 'V' : es < 0 ? 'P' : 'N'];
      R.pag = gara.pagelle(io); const avv = pr.a[1 - io], der = DERBY[avv];
      for (const { p, v } of R.pag) { const x = M.g(p.id); if (!x) continue; const min = (p.uscito || (p.espulso ? 60 : 90)) - (p.entrato || 0); x.s.p++; x.s.v += v; x.s.n++; x.en = tra(p.enm ?? 60, 20, 100); x.mor = tra(x.mor + es * 2.4 + (v - 6) * 1.6 + 1, 5, 100); x.min = (x.min || 0) + min; x.gi = 0; if (p.inf) { x.inf = Math.max(1, Math.round(p.inf * (1 - .1 * (S.str.centro - 1)))); R.news.push({ k: 'inf', t: x.nome + ' ' + x.cognome + ' si ferma: ' + (x.inf === 1 ? 'una settimana' : x.inf + ' settimane') + '.' }); } if (v >= 8.5) x.mor = tra(x.mor + 3, 0, 100); }
      for (const e of gara.ev) if (e.i === io) { const x = M.g(e.chi.id); if (!x) continue; if (e.k === 'gol') { x.s.g++; const a = e.ass && M.g(e.ass.id); if (a) a.s.a++; if (pr.t === 'lega') { const L = S.marc[S.lega] = S.marc[S.lega] || {}; const z = L['p' + x.id] = L['p' + x.id] || [x.nome[0] + '. ' + x.cognome, 'pescara', 0]; z[2]++; } } if (e.k === 'giallo') { x.gia++; if (x.gia % 5 === 0) { x.sq = 1; x._n = 1; R.news.push({ k: 'sq', t: x.cognome + ' era diffidato: salta la prossima.' }); } } if (e.k === 'rosso') { x.sq = 1; x._n = 1; R.news.push({ k: 'sq', t: x.cognome + ' è squalificato per la prossima.' }); } }
      S.rosa.forEach(p => { if (!gara.l[io].xi.concat(gara.l[io].usciti).some(q => q.id === p.id)) { p.gi = (p.gi || 0) + 1; } });
      if (pr.t === 'lega') for (const e of gara.ev) if (e.k === 'gol' && e.i !== io) { const L = S.marc[S.lega] = S.marc[S.lega] || {}; const z = L[e.chi.id] = L[e.chi.id] || [e.chi.nome[0] + '. ' + e.chi.cognome, avv, 0]; z[2]++; }
      S.gio++; if (es > 0) { S.vince++; S.serie = Math.max(1, S.serie + 1); } else S.serie = es < 0 ? Math.min(-1, S.serie - 1) : 0;
      const att = M.f(avv) - M.forzaMia() + (io ? 1.9 : -1.9); const su = x => x > 60 ? (100 - x) / 40 : 1, dF = (es > 0 ? 1.7 + att * .12 : es < 0 ? -1.9 + att * .12 : att * .12) * (pr.t === 'lega' ? 1 : .7), dT = (es > 0 ? 1.3 : es < 0 ? -1.5 : -.2) * (der ? 2.6 : 1) + (gm >= 3 ? .5 : 0); S.fid = tra(S.fid + dF * (dF > 0 ? su(S.fid) : 1), 0, 100); S.tif = tra(S.tif + dT * (dT > 0 ? su(S.tif) : 1), 3, 100);
      if (io === 0 && !pr.neutro) { const z = M.incasso(true, pr.t, avv); R.inc = z; M.soldi('biglietti', z.eur); } else if (pr.neutro) M.soldi('biglietti', LEGHE[S.lega].biglietto * 9000);
      if (S.spon && es > 0 && S.spon.v) M.soldi('sponsor', S.spon.v);
      const rec = S.rec = S.rec || {}; if (es > 0 && (!rec.vit || gm - gs > rec.vit[0] - rec.vit[1])) rec.vit = [gm, gs, avv, S.anno]; const E = EURO[S.euro?.k]; if (E && es > 0 && pr.t[0] === 'e') M.soldi('premi', E.vitt);
      R.titolo = M.giornale(gara, io, pr, es);
      // intesa con modulo e stile usati
      const cr = S.all === 'tattica' ? 1.8 : 1, L0 = gara.l[io]; for (const [o, k] of [[S.int.mod, L0.mod], [S.int.stile, L0.stile]]) { for (const z in o) if (z !== k) o[z] = Math.max(15, o[z] - .4); o[k] = tra((o[k] ?? 25) + (100 - (o[k] ?? 25)) * .045 * cr, 0, 100); }
    }
    // squalifiche scontate
    if (gara) S.rosa.forEach(p => { if (p._n) delete p._n; else if (p.sq > 0) p.sq--; });
    if (c.t === 'lega') {
      for (const l of Object.keys(LEGHE)) for (const [a, b] of M.giornata(l, c.g)) { let g; if (mia && l === S.lega && a === mia.a[0] && b === mia.a[1]) g = mia.g; else { g = M.veloce(a, b).g; if (l === S.lega) { M.marcatore(a, g[0]); M.marcatore(b, g[1]); } } M.segnaTab(S.tab[l], a, b, g); if (l === S.lega) R.altri.push([a, b, g[0], g[1]]); }
      R.pos = M.posto(); S.stor.push(R.pos); S.tif += ((haOpera('museo') ? 74 : 55) - S.tif) * .016; S.fid += (55 - S.fid) * .012; M.settimana(R); S.i++;
    } else if (c.t === 'coppa') { const v = S.coppa.vive.includes('pescara'); R.altri = M.giocaTurno(S.coppa, mia); if (v && S.coppa.vive.includes('pescara')) { const pz = [0, 6e4, 1.2e5, 4e5, 1e6, 2e6, 4e6][S.coppa.r]; M.soldi('premi', pz); R.news.push({ k: 'ok', t: 'Turno superato in Coppa Italia: ' + milioni(pz) + ' in cassa.' }); } if (S.coppa.vince === 'pescara') M.trofeo('Coppa Italia', R); M.recupera(.45); S.i++; }
    else if (c.t === 'euro') { const E = S.euro; const re = E.sq.filter(x => x !== 'pescara'); if (mia) { M.segnaTab(E.tab, mia.a[0], mia.a[1], mia.g); } const o = E.avv[c.g - 1]; const lib = re.filter(x => x !== o).sort(() => Math.random() - .5); for (let k = 0; k + 1 < lib.length; k += 2) { const r = M.veloce(lib[k], lib[k + 1]); M.segnaTab(E.tab, lib[k], lib[k + 1], r.g); } if (c.g === 6) { const cl = M.classEuro().map(x => x.id).slice(0, 16), v = []; for (const [a, b] of [[1, 16], [8, 9], [4, 13], [5, 12], [2, 15], [7, 10], [3, 14], [6, 11]]) v.push(cl[a - 1], cl[b - 1]); E.ko = { vive: v, r: 0, ris: [], esito: null }; if (!cl.includes('pescara')) { E.esito = 'girone'; R.news.push({ k: 'no', t: 'L\'avventura in ' + EURO[E.k].nome + ' finisce qui.' }); } else { M.soldi('premi', EURO[E.k].turno); R.news.push({ k: 'ok', t: 'Agli ottavi di ' + EURO[E.k].nome + '! ' + milioni(EURO[E.k].turno) + ' in cassa.' }); } } M.recupera(.45); S.i++; }
    else if (c.t === 'eurok') { const E = S.euro, v = E.ko.vive.includes('pescara'); M.giocaTurno(E.ko, mia); if (v && E.ko.vive.includes('pescara')) { M.soldi('premi', EURO[E.k].turno); R.news.push({ k: 'ok', t: 'Turno superato in ' + EURO[E.k].sig + ': ' + milioni(EURO[E.k].turno) + '.' }); } if (E.ko.vince === 'pescara') M.trofeo(EURO[E.k].nome, R); E.esito = E.ko.esito || E.esito; M.recupera(.45); S.i++; }
    else if (c.t === 'post') { M.giocaTurno(S.post.tab, mia); M.recupera(.7); M.avantiPost(R); }
    if (!S.post && S.i >= S.cal.length && !S.finita) M.finePrimaFase(R);
    R.fin = M.finestra(); if (R.fin === 'inverno' && S.mercato !== 'inverno') { S.mercato = 'inverno'; M.rinfrescaMercato(true); R.news.push({ k: 'mer', t: 'Riapre il mercato di gennaio, per quattro giornate.' }); } if (!R.fin && S.mercato) { S.mercato = null; S.merc = []; M.rinfrescaMercato(true); }
    M.sistemaXI(); return R;
  },
  classEuro: () => Object.keys(S.euro.tab).map(id => ({ id, ...S.euro.tab[id] })).sort((a, b) => b.pt - a.pt || (b.gf - b.gs) - (a.gf - a.gs) || b.gf - a.gf),
  recupera(k) { const c = 1 + .06 * (S.str.centro - 1); S.rosa.forEach(p => { p.en = tra(p.en + (100 - p.en) * .72 * k * c * (p.tratti.includes('notte') ? .75 : 1) * (p.eta > 32 ? .88 : 1), 0, 100); }); },
  // la settimana tra due giornate: allenamento, crescita, soldi, cantieri, voglie
  settimana(R) {
    const c = 1 + .15 * (S.str.centro - 1), a = S.all; M.recupera(a === 'riposo' ? 1.18 : a === 'atletica' ? .86 : 1);
    for (const p of S.rosa) {
      if (p.inf > 0) { p.inf--; p.en = Math.max(p.en, 80); if (!p.inf) R.news.push({ k: 'ok', t: p.cognome + ' è guarito.' }); }
      const v = M.v(p), gioca = p.gi ? Math.max(.35, 1 - p.gi * .15) : 1; let d;
      if (p.eta <= 24) d = Math.max(0, p.pot - v) * .0125 * (.35 + .65 * gioca) * c * (p.eta <= 22 && a === 'giovani' ? 2 : 1) * (p.tratti.includes('studioso') ? 1.35 : 1); else if (p.eta <= 29) d = Math.max(0, p.pot - v) * .008 * c + .004 * c; else if (p.eta <= 31) d = -.004; else d = -.018 * (p.eta - 30) * (1.1 - .06 * S.str.centro);
      if (d > 0 && v > 76) d *= Math.max(.2, 1 - (v - 76) / 20); // vicino al vertice si cresce piano
      const w = a === 'tecnica' ? [1.5, 1.5, .7, .7] : a === 'atletica' ? [.7, .7, 1.4, 1.7] : [1, 1, 1, 1]; p.at = p.at.map((x, i) => +tra(x + d * (d > 0 ? w[i] : i === 3 ? 1.8 : .75), 5, 99).toFixed(3)); if (a === 'tecnica' && p.eta < 30) { const k = Math.max(0, 1 - Math.max(0, v - 70) / 18); p.at[0] += .012 * c * k; p.at[1] += .012 * c * k; } if (a === 'atletica' && p.eta < 32) { p.at[2] += .008 * c; p.at[3] += .02 * c; } p.at = p.at.map(x => Math.min(99, x));
      // umore: chi e' forte e non gioca si intristisce
      const r = S.rosa.filter(q => q.ruolo === p.ruolo && M.v(q) > v + .5).length; const pro = { POR: 1, DC: 2, TER: 2, MED: 1, CEN: 2, ALA: 2, ATT: 1 }[p.ruolo] > r; if (pro && (p.gi || 0) >= 3 && !p.inf) p.mor -= 2.2; p.mor += (62 - p.mor) * .035 + (a === 'riposo' ? 1.4 : 0); const L = M.g(S.cap); if (L && L.tratti.includes('leader')) p.mor += .35; p.mor = tra(p.mor, 3, 100);
    }
    if (Math.random() < .05 / c) { const p = uno(M.disponibili()); if (p && S.rosa.length > 16) { p.inf = Math.ceil(caso(.2, 3)); R.news.push({ k: 'inf', t: p.cognome + ' si è fatto male in allenamento: ' + (p.inf === 1 ? 'una settimana' : p.inf + ' settimane') + '.' }); } }
    const L = LEGHE[S.lega]; M.soldi('tv', L.tv / 38); if (S.spon) M.soldi('sponsor', S.spon.fisso / 38); M.soldi('negozio', { C: 5e3, B: 3.5e4, A: 2.4e5 }[fasciaLega(S.lega)] * (.4 + S.tif / 80) * (haOpera('ruota') ? 1.6 : 1)); M.soldi('stipendi', -M.monte() / 38);
    const man = Object.entries(S.str).reduce((s, [k, l]) => s + STRUTTURE[k].costi.slice(0, l).reduce((x, y) => x + y, 0) * .05, { C: 4e5, B: 2.2e6, A: 9.5e6 }[fasciaLega(S.lega)]); M.soldi('gestione', -man / 38 * 2);
    if (S.cant && --S.cant.w <= 0) { S.str[S.cant.k]++; const z = STRUTTURE[S.cant.k]; R.news.push({ k: 'lav', t: 'Lavori finiti: ' + z.liv[S.str[S.cant.k] - 1][0] + '!' }); R.lavori = S.cant.k; S.tif = tra(S.tif + (S.cant.k === 'stadio' ? 6 : 2), 0, 100); S.cant = null; }
    if (S.cassa < 0) { S.rosso = (S.rosso || 0) + 1; S.fid = tra(S.fid - 1, 0, 100); } else S.rosso = 0;
    // offerte per i nostri
    if (S.off.length < 3 && Math.random() < (M.finestra() ? (S.rosa.some(p => p.vend) ? .5 : .24) : .04)) { const pp = S.rosa.filter(p => !p.prest && !S.off.some(o => o.p === p.id)); const p = pesca(pp, p => Math.pow(M.v(p) / 55, 3) * (p.vend ? 7 : 1) * (p.tratti.includes('bandiera') ? .1 : 1)); if (p) M.offerta(p); }
    S.off = S.off.filter(o => --o.s > 0 && M.g(o.p)); if (Math.random() < .34) M.rinfrescaMercato(false);
    if (S.cal[S.i].g === 27) M.leva(R);
    const E = typeof EVENTI !== 'undefined' && !S.ev && Math.random() < .4; if (E) M.sorteggiaEvento();
    S.sold = (S.sold || []).concat(Math.round(S.cassa)).slice(-76);
  },
  offerta(p) { const v = M.v(p), cand = Object.keys(S.l).concat(CLUB_EU.map(x => x[0])).filter(id => id !== 'pescara' && Math.abs(M.f(id) - v - 1) < 4.5); if (!cand.length) return; S.off.push({ p: p.id, c: uno(cand), e: Math.round(valoreMercato(p) * caso(.75, 1.3) * (p.vend ? .88 : 1.05) / 1000) * 1000, s: 3 }); },
  // ---------- mercato ----------
  prestigio: () => ({ C: 56, B: 65, A: 73.5 })[fasciaLega(S.lega)] * .45 + M.forzaMia() * .55 + (S.tif - 50) * .02 + (S.euroQ ? 1.5 : 0) + (haOpera('faro') ? 1.6 : 0),
  rinfrescaMercato(tutto) {
    const n = S.mercato ? 14 + S.str.scout * 4 : 5; if (tutto) S.merc = []; else { S.merc = S.merc.filter(m => Math.random() < .8 || m.seg); } const fm = M.forzaMia(), sv = !S.mercato; const cand = sv ? [] : Object.keys(S.l).concat(S.str.scout >= 4 ? CLUB_EU.map(x => x[0]) : []).filter(id => id !== 'pescara' && Math.abs(M.f(id) - fm) < 9);
    let k = 0; while (S.merc.length < n && k++ < 200) {
      if (!sv && Math.random() < .68) { const id = uno(cand), p = uno(M.rosaAI(id)), v = M.v(p); if (S.merc.some(m => m.p.id === p.id) || v < fm - 5 || v > fm + 8.5) continue; const giov = p.eta <= 21 && Math.random() < .6; S.merc.push({ t: giov && M.f(id) > fm + 1 ? 'prestito' : 'cessione', p: M.snello(p), c: id, e: Math.round(valoreMercato(p) * caso(.85, 1.4) / 1000) * 1000 }); }
      else { const r = uno(Object.keys(RUOLI)), eta = Math.random() < .3 ? Math.floor(caso(17, 21)) : Math.floor(caso(21, 35)), o = fm + caso(-7, eta > 30 ? 5 : 2) - (eta < 21 ? 4 : 0) - (sv ? 2 : 0), p = M.giocatore(r, o, eta, { talento: 1 + .12 * (S.str.scout - 1), str: .22 }); S.merc.push({ t: 'svincolato', p, c: null, e: 0 }); }
    }
  },
  snello: p => ({ ...p, at: p.at.slice(), tratti: p.tratti.slice(), s: { p: 0, g: 0, a: 0, v: 0, n: 0 }, storia: [] }),
  interesse(m) { const d = M.prestigio() - M.v(m.p) + (m.p.eta > 30 ? 2 : 0) + (m.t === 'prestito' ? 3.5 : 0) + (m.p.tratti.includes('bandiera') ? -2 : 0); return d > -1.5 ? 2 : d > -5.5 ? 1 : 0; },
  ingaggio: m => Math.round(stipendioDi(M.v(m.p), m.p.eta) * ({ 2: 1, 1: 1.3, 0: 1.8 })[M.interesse(m)] * (m.t === 'svincolato' ? 1.12 : 1) / 1000) * 1000,
  tratta(m, cifra) { // esito di un'offerta al club
    if (m.t !== 'cessione') return { ok: true }; const x = cifra / m.e; m.tent = (m.tent || 0) + 1; const pr = x >= 1 ? 1 : x < .68 ? 0 : Math.pow((x - .68) / .32, 1.35) * .85; if (Math.random() < pr) { m.acc = cifra; return { ok: true }; }
    if (m.tent >= 3 || (x < .6 && Math.random() < .5)) { m.chiuso = true; return { ok: false, chiuso: true }; } m.contro = Math.round(m.e * tra(1 - m.tent * .04, .88, 1) / 1000) * 1000; return { ok: false, contro: m.contro };
  },
  puoRosa: () => S.rosa.length < 28,
  compra(m, anni) {
    const e = m.t === 'cessione' ? (m.acc ?? m.e) : 0, p = m.p; if (e > S.cassa) return 'soldi'; if (!M.puoRosa()) return 'rosa'; if (M.interesse(m) === 0) return 'no';
    M.soldi('acquisti', -e); if (m.c) (S.presi = S.presi || []).push(p.id); const q = { ...p, id: M.nuovoId(), stip: m.t === 'prestito' ? stipendioDi(M.v(p), p.eta) : M.ingaggio(m), anni: m.t === 'prestito' ? 1 : anni || 3, prest: m.t === 'prestito' ? m.c : undefined, mor: 74, en: 92, gi: 0, da: m.c, costo: e }; delete q.v; delete q.club; q.n = M.numero(q); S.rosa.push(q); S.merc = S.merc.filter(x => x !== m); S.tif = tra(S.tif + (M.v(q) > M.forzaMia() ? 1.5 : .3), 0, 100); M._ai = {}; return q;
  },
  numero(p) { const pr = { POR: [1, 12, 22], DC: [5, 6, 13, 15], TER: [2, 3, 23, 27], MED: [4, 16, 18], CEN: [8, 10, 14, 21], ALA: [7, 11, 17, 20], ATT: [9, 19, 99, 45] }[p.ruolo], u = new Set(S.rosa.map(x => x.n)); let n = pr.find(x => !u.has(x)); if (!n) { n = 24; while (u.has(n)) n++; } return n; },
  vendi(o) { const p = M.g(o.p); if (S.rosa.length <= 16) return false; M.soldi('cessioni', o.e); S.off = S.off.filter(x => x.p !== o.p); M.via(p); const best = S.rosa.filter(q => M.v(q) > M.v(p)).length; if (best < 5) S.tif = tra(S.tif - 3, 0, 100); if (p.tratti.includes('bandiera')) S.tif = tra(S.tif - 7, 0, 100); return true; },
  via(p) { S.rosa = S.rosa.filter(x => x !== p); if (S.cap === p.id) S.cap = S.rosa.slice().sort((a, b) => b.eta - a.eta)[0]?.id; if (S.rig === p.id) S.rig = null; if (S.pun === p.id) S.pun = null; M.sistemaXI(); },
  rinnovo(p) { const v = M.v(p); return { stip: Math.round(Math.max(p.stip * .9, stipendioDi(v, p.eta) * (p.mor > 70 ? .95 : p.mor < 40 ? 1.3 : 1.06)) / 1000) * 1000, ok: !p.prest && (p.mor > 28 || p.tratti.includes('bandiera')) && v < M.prestigio() + 9 }; },
  rinnova(p, anni) { const r = M.rinnovo(p); if (!r.ok) return false; p.stip = r.stip; p.anni = anni; p.mor = tra(p.mor + 8, 0, 100); return true; },
  rescindi(p) { const c = Math.round(p.stip * p.anni * .35); if (S.cassa < c || S.rosa.length <= 16) return false; M.soldi('acquisti', -c); M.via(p); return true; },
  // quanto sappiamo del futuro di un giocatore: forbice di stelle
  stelle(p, mio) { const e = mio ? .4 : { 1: 5, 2: 3.4, 3: 2.2, 4: 1.1, 5: 0 }[S.str.scout], R = semi(p.cognome + p.face[1]), x = p.pot + (R() - .5) * 2 * e; return tra(Math.round((x - 44) / 5) / 2 + .5, .5, 5); },
  leva(R) { const l = S.str.vivaio, n = (l === 1 ? 2 : 3 + (l > 3 ? 1 : 0)) + (haOpera('casa') ? 1 : 0); S.giov = [...Array(n)].map(() => { const e = Math.floor(caso(16, 19)), o = { 1: 45, 2: 48, 3: 52, 4: 57, 5: 61 }[l] + caso(-4, 5); const p = M.giocatore(uno(['POR', 'DC', 'DC', 'TER', 'TER', 'MED', 'CEN', 'CEN', 'ALA', 'ALA', 'ATT', 'ATT']), o, e, { abr: .5, str: .1, casa: true, talento: 1 + .22 * (l - 1) + (haOpera('casa') ? .25 : 0) }); p.stip = 2e4; p.anni = 3; p.viv = true; if (Math.random() < .25) p.tratti = ['bandiera']; return p; }); R.leva = true; R.news.push({ k: 'viv', t: 'Il settore giovanile presenta ' + n + ' ragazzi: vai a vederli.' }); },
  promuovi(p) { if (!M.puoRosa()) return false; p.n = M.numero(p); S.rosa.push(p); S.giov = S.giov.filter(x => x !== p); S.tif = tra(S.tif + 1, 0, 100); return true; },
  costruisci(k) { const l = S.str[k], c = STRUTTURE[k].costi[l]; if (S.cant || l >= 5 || S.cassa < c) return false; M.soldi('lavori', -c); S.cant = { k, w: STRUTTURE[k].tempi[l], t: STRUTTURE[k].tempi[l] }; return true; },
  trofeo(n, R) { S.albo.push({ n, a: S.anno }); R.trofeo = n; S.tif = tra(S.tif + 14, 0, 100); S.fid = tra(S.fid + 20, 0, 100); S.rosa.forEach(p => p.mor = tra(p.mor + 15, 0, 100)); },
  // ---------- finale di stagione ----------
  finePrimaFase(R) {
    const pos = M.posto(), F = fasciaLega(S.lega), cl = l => M.classifica(l).map(x => x.id); S.pos = pos; S.sale = []; S.scende = []; const X = S.esiti = { su: [], giu: [] };
    // Serie A: retrocesse
    X.giu.push(...cl('A').slice(17).map(id => [id, 'B'])); const b = cl('B'); X.su.push([b[0], 'A'], [b[1], 'A']); X.giu.push(...b.slice(17).map(id => [id, 'C']));
    const tabB = { vive: [b[2], null, b[5], b[6], b[3], null, b[4], b[7]], r: 0, ris: [], esito: null }, po = { vive: [b[15], b[16]], r: 0, ris: [], esito: null }; const C = {}; for (const l of ['CA', 'CB', 'CC']) { const c = cl(l); X.su.push([c[0], 'B']); X.giu.push([c[19], 'D']); C[l] = c; }
    S.camp = { A: cl('A')[0], B: b[0], CA: C.CA[0], CB: C.CB[0], CC: C.CC[0] };
    S.att = { tabB, po, C: Object.fromEntries(['CA', 'CB', 'CC'].map(l => [l, { vive: [1, 8, 4, 5, 2, 7, 3, 6].map(k => C[l][k]), r: 0, ris: [], esito: null }])), pc: Object.fromEntries(['CA', 'CB', 'CC'].map(l => [l, [{ vive: [C[l][15], C[l][18]], r: 0, ris: [], esito: null }, { vive: [C[l][16], C[l][17]], r: 0, ris: [], esito: null }]])) };
    if (pos === 1) M.trofeo(F === 'A' ? 'Scudetto' : 'Campionato di ' + LEGHE[S.lega].nome, R);
    let mio = null; if (F === 'B' && pos >= 3 && pos <= 8) mio = { k: 'B', nome: 'Playoff per la Serie A', tab: tabB }; if (F === 'B' && (pos === 16 || pos === 17)) mio = { k: 'po', nome: 'Playout', tab: po }; if (F === 'C' && pos >= 2 && pos <= 9) mio = { k: 'C', nome: 'Playoff per la Serie B', tab: S.att.C[S.lega] }; if (F === 'C' && pos >= 16 && pos <= 19) mio = { k: 'pc', nome: 'Playout', tab: S.att.pc[S.lega].find(t => t.vive.includes('pescara')) };
    S.post = mio; if (mio) { R.post = mio.nome; M.avantiPost(R, true); } else M.risolviPost(R);
  },
  avantiPost(R, primo) { // salta i turni in cui il Pescara riposa, passa alla fase nazionale
    const P = S.post; let t = P.tab; if (!primo && t.vince && P.k === 'C' && t.vince === 'pescara') { const al = ['CA', 'CB', 'CC'].filter(l => l !== S.lega).map(l => { const u = S.att.C[l]; while (!u.vince) M.giocaTurno(u); return u.vince; }), dentro = new Set(['pescara', ...al]), terza = [1, 2].map(k => ['CA', 'CB', 'CC'].map(l => M.classifica(l)[k]).filter(x => !dentro.has(x.id)).sort((a, b) => b.pt - a.pt)[0]).find(Boolean).id; S.att.fin = { vive: ['pescara', terza, al[0], al[1]], r: 0, ris: [], esito: null }; P.k = 'F'; P.nome = 'Final four per la Serie B'; P.tab = t = S.att.fin; R.news.push({ k: 'ok', t: 'Playoff del girone vinti. Ora la fase nazionale: quattro squadre, un posto in Serie B.' }); return; }
    while (t.vive.includes('pescara') && !t.vince && !M.coppia(t, 'pescara')) M.giocaTurno(t); if (t.vince || !t.vive.includes('pescara')) { S.post = null; M.risolviPost(R); }
  },
  risolviPost(R) {
    const X = S.esiti, A = S.att, fin = t => { while (!t.vince) M.giocaTurno(t); return t.vince; }; X.su.push([fin(A.tabB), 'A']); const pp = A.po.ris.length ? A.po.ris[0].p[0].slice(0, 2) : A.po.vive.slice(), pv = fin(A.po); X.giu.push([pp.find(x => x !== pv), 'C']);
    if (!A.fin) { const w = ['CA', 'CB', 'CC'].map(l => fin(A.C[l])); const t = ['CA', 'CB', 'CC'].map(l => M.classifica(l)[1]).filter(x => !w.includes(x.id)).sort((a, b) => b.pt - a.pt)[0]?.id || M.classifica('CA')[2].id; A.fin = { vive: [w[0], t, w[1], w[2]], r: 0, ris: [], esito: null }; } X.su.push([fin(A.fin), 'B']);
    for (const l of ['CA', 'CB', 'CC']) for (const t of A.pc[l]) { const s = t.ris.length ? t.ris[0].p[0].slice(0, 2) : t.vive.slice(), v = fin(t); X.giu.push([s.find(x => x !== v), 'D']); }
    S.finita = true; const m = [...X.su, ...X.giu].find(x => x[0] === 'pescara'); S.esito = m ? (X.su.includes(m) ? 'su' : m[1] === 'D' ? 'ripescato' : 'giu') : 'resta'; R.finita = true;
    // Europa per l'anno dopo
    const a = M.classifica('A').map(x => x.id), cv = S.coppa.vince; const E = { CL: a.slice(0, 4), EL: [], CO: [] }; const r = a.slice(4).filter(x => x !== cv); if (!E.CL.includes(cv) && cv) E.EL.push(cv); while (E.EL.length < 2) E.EL.push(r.shift()); E.CO.push(r.shift()); if (S.euro?.ko?.vince === 'pescara' && !E.CL.includes('pescara')) { for (const k of ['EL', 'CO']) E[k] = E[k].filter(x => x !== 'pescara'); E[{ CL: 'CL', EL: 'CL', CO: 'EL' }[S.euro.k]].push('pescara'); }
    S.euroI = E; S.euroN = Object.keys(E).find(k => E[k].includes('pescara')) || null;
    // premi e giudizio della societa'
    const F = fasciaLega(S.lega), pos = S.pos, ok = pos <= S.ob[1] || S.esito === 'su'; const pz = LEGHE[S.lega].posto * (21 - pos); M.soldi('premi', pz); if (S.esito === 'su') M.soldi('premi', F === 'C' ? 2.4e6 : 9e6); if (ok && S.spon?.ob) M.soldi('sponsor', S.spon.ob); S.fid = tra(S.fid + (ok ? 12 + (S.ob[1] - pos) : -14) + (S.esito === 'su' ? 15 : S.esito === 'giu' || S.esito === 'ripescato' ? -18 : 0), 12, 100); S.tif = tra(S.tif + (S.esito === 'su' ? 14 : S.esito === 'giu' ? -14 : S.esito === 'ripescato' ? -18 : ok ? 4 : -4), 12, 100); S.obOk = ok; const prom = M.saldaPromessa();
    const top = S.rosa.filter(p => p.s.n > 9).sort((x, y) => y.s.v / y.s.n - x.s.v / x.s.n)[0], bom = S.rosa.slice().sort((x, y) => y.s.g - x.s.g)[0]; const T = S.tab[S.lega].pescara; S.storia.push({ a: S.anno, l: S.lega, pos, pt: T.pt, v: T.v, n: T.n, p: T.p, gf: T.gf, gs: T.gs, e: S.esito, cop: S.coppa.esito, eu: S.euro ? [S.euro.k, S.euro.ko?.esito || S.euro.esito] : null, bom: bom ? [bom.nome + ' ' + bom.cognome, bom.s.g] : null, top: top ? [top.nome + ' ' + top.cognome, +(top.s.v / top.s.n).toFixed(2)] : null, ok, prom });
    R.fineStagione = true;
  },
  nuovaStagione() {
    const R = { via: [], rit: [], sc: [] }, X = S.esiti; M.scriviLeggende();
    // promozioni e retrocessioni
    const inC = []; let d = Object.keys(S.l).filter(id => S.l[id] === 'D'); for (const [id, l] of X.su) { S.l[id] = l; if (id !== 'pescara') S.f[id] += l === 'A' ? 2.2 : 3; } for (const [id, l] of X.giu) { if (l === 'D') { if (id === 'pescara') { S.l[id] = 'C'; inC.push(id); } else { S.l[id] = 'D'; S.f[id] = Math.min(S.f[id], 52); } } else if (l === 'C') { S.l[id] = 'C'; inC.push(id); } else { S.l[id] = l; S.f[id] -= 1; } }
    // i tre gironi tornano a 20: chi scende dalla B e chi sale dalla D riempie i buchi
    const ripe = X.giu.some(x => x[0] === 'pescara' && x[1] === 'D'); d = d.sort((a, b) => S.f[b] + caso(6) - S.f[a] - caso(6)); const G = ['CA', 'CB', 'CC'], buchi = () => G.map(l => [l, 20 - M.squadre(l).length]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]); inC.sort((a, b) => (b === 'pescara') - (a === 'pescara'));
    for (const id of inC) { const b = buchi(); S.l[id] = id === 'pescara' && b.some(x => x[0] === 'CB') ? 'CB' : b[0][0]; } let b; while ((b = buchi()).length) { const id = d.shift(); S.l[id] = b[0][0]; S.f[id] = Math.max(S.f[id], caso(51.5, 55)); }
    if (S.l.pescara === 'C') S.l.pescara = 'CB';
    // le altre squadre cambiano forza con calma
    for (const id of Object.keys(S.l)) { if (id === 'pescara') continue; const l = S.l[id], m = l === 'D' ? 51 : l === 'A' ? Math.max(77, M.forzaMia() - 5) : LEGHE[l].media, t = CLUB[id].f * .8 + m * .2; S.f[id] = +tra(S.f[id] + (t - S.f[id]) * .3 + caso(-1.7, 1.7), 48, 91).toFixed(2); if (l[0] === 'C') S.f[id] = Math.min(S.f[id], 63.5); if (l === 'B') S.f[id] = tra(S.f[id], 60, 72.5); if (l === 'A') S.f[id] = Math.max(S.f[id], 69); }
    // chi vince fa scuola: le grandi si rinforzano per riprendere il Pescara
    const mia = M.forzaMia(); R.grandi = []; if (S.lega === 'A' && mia > 78) for (const id of M.squadre('A').filter(x => x !== 'pescara').sort((a, b) => S.f[b] - S.f[a]).slice(0, 6).concat(CLUB_EU.map(x => x[0]).filter(x => CLUB[x].f > 84))) { const f = M.f(id), t = Math.min(94, mia + caso(-2, 2.5)); if (t > f + .5) { S.f[id] = +(f + (t - f) * .85).toFixed(2); if (S.l[id]) R.grandi.push([t - f, id]); } } R.grandi = R.grandi.sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]);
    S.anno++; S.euroQ = S.lega === 'A' || S.coppa.vince === 'pescara' || S.euroN ? S.euroN : null;
    for (const p of S.rosa.slice()) { p.storia.push([S.anno - 1, p.s.p, p.s.g, p.s.n ? +(p.s.v / p.s.n).toFixed(2) : 0]); p.s = { p: 0, g: 0, a: 0, v: 0, n: 0 }; p.eta++; p.gia = 0; p.sq = 0; p.inf = Math.max(0, p.inf - 8); p.en = 100; p.mor = tra(p.mor * .5 + 34, 0, 100); p.gi = 0; p.anni--; if (!p.prest) p.stip = Math.max(p.stip, Math.round(stipendioDi(M.v(p), p.eta) * .55 / 1000) * 1000); if (p.prest) { R.rit.push([p.nome + ' ' + p.cognome, p.prest]); M.via(p); } else if (p.eta > 36 || (p.eta > 34 && Math.random() < .4)) { R.via.push(p.nome + ' ' + p.cognome); M.via(p); } else if (p.anni <= 0) { if (S.rosa.length > 15 && p.rin !== true) { R.sc.push(p.nome + ' ' + p.cognome); M.via(p); } else { p.anni = 1; p.stip = M.rinnovo(p).stip; } } }
    M.apriStagione(false); while (S.rosa.length < 18) { const man = ['POR', 'DC', 'TER', 'MED', 'CEN', 'ALA', 'ATT'].map(r => [r, S.rosa.filter(p => p.ruolo === r).length / { POR: 2, DC: 4, TER: 4, MED: 2, CEN: 3, ALA: 3, ATT: 3 }[r]]).sort((a, b) => a[1] - b[1])[0][0]; const p = M.giocatore(man, M.forzaMia() - 6, Math.floor(caso(18, 21)), { abr: .5, casa: true, talento: .45 }); p.viv = true; p.stip = 3e4; p.n = M.numero(p); S.rosa.push(p); R.riemp = (R.riemp || 0) + 1; }
    M.autoXI(); return R;
  },
  // titolo del giornale dopo la partita
  giornale(g, io, pr, es) {
    const a = g.gol[io], b = g.gol[1 - io], avv = artC(pr.a[1 - io]), avvA = artC(pr.a[1 - io], 'a'), goal = g.ev.filter(e => e.k === 'gol' && e.i === io), c = {}; goal.forEach(e => c[e.chi.cognome] = (c[e.chi.cognome] || 0) + 1); const b1 = Object.entries(c).sort((x, y) => y[1] - x[1])[0], tardi = goal.length && goal[goal.length - 1].min > 85 && Math.abs(a - b) <= 1 && es > 0, d = DERBY[CLUB[pr.a[1 - io]].id];
    const altre = g.ev.filter(e => e.k === 'gol'); let sotto = 0, min0 = 0; altre.forEach(e => { sotto += e.i === io ? 1 : -1; min0 = Math.min(min0, sotto); });
    if (g.rig) return es > 0 ? uno(['Nervi d\'acciaio: il Pescara passa ai rigori', 'Dal dischetto è festa biancazzurra']) : uno(['Rigori amari, il Pescara esce', 'La lotteria dei rigori premia ' + avv]);
    if (b1 && b1[1] >= 3) return uno([b1[0] + ' ne fa ' + b1[1] + ': pallone a casa', 'Tripletta! ' + b1[0] + ' travolge ' + avv]); if (es > 0 && d) return uno(['Il derby è biancazzurro', 'Il derby è nostro: ' + a + ' a ' + b]); if (tardi) return uno([goal[goal.length - 1].chi.cognome + ' al ' + goal[goal.length - 1].min + '\': l\'Adriatico esplode', 'All\'ultimo respiro, ci pensa ' + goal[goal.length - 1].chi.cognome].slice(io ? 1 : 0));
    if (es > 0 && min0 < 0) return uno(['Rimonta Pescara: ' + a + ' a ' + b, 'Sotto, poi sopra: carattere Pescara']); if (es > 0 && a - b >= 3) return uno(['Pescara a valanga', 'Spettacolo Pescara, ' + a + ' gol ' + avvA]); if (es > 0 && a === 1) return uno([(b1 ? b1[0] : 'Un gol') + ' basta e avanza', 'Di misura, ma che peso', 'Tre punti di cuore']); if (es > 0) return uno(['Il Delfino salta anche ' + avv, 'Il Pescara va, ' + avv + ' si arrende', S.serie > 3 ? 'E sono ' + S.serie + ' di fila' : 'Bel Pescara, bella vittoria']);
    if (es === 0) return a === 0 ? uno(['Zero gol, qualche sbadiglio', 'Muro contro muro']) : uno(['Un punto a testa, qualche rimpianto', 'Pari e patta con ' + avv, 'Botta e risposta: ' + a + ' a ' + b]);
    if (d) return 'Derby amaro, città in silenzio'; if (b - a >= 3) return uno(['Giornata nera per il Delfino', maiu(avv) + ' passeggia, Pescara da rifare']); return uno(['Il Pescara inciampa', maiu(avv) + ' fa festa, noi no', S.serie < -2 ? 'Crisi: ' + -S.serie + ' sconfitte di fila' : 'Sconfitta di misura, testa alla prossima']);
  }
};
if (typeof module !== 'undefined') module.exports = { M, getS: () => S, setS: x => { S = x; }, milioni, valoreMercato };
