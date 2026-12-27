// Le regole: chi bussa, quali errori fa un finto, che cosa succede la mattina. Nessun disegno di pagina qui.
const M = (() => {
  const G = id => GENTE.find(g => g.id === id), F = id => FORESTIERI.find(g => g.id === id), TU = { pelle: 'chiara', fa: 'lunga', capd: 'corti', capc: '#3a2418', occhi: 'marroni', naso: 'lungo', bocca: 'dritta', cappello: 'militare', cappc: '#26304f', abito: 'divisa', abitoc: '#26304f' };
  const uno = (a, r) => a[Math.floor(r() * a.length)], cap = t => t[0].toUpperCase() + t.slice(1), altro = v => v === 'sx' ? 'dx' : 'sx', lato = v => v === 'sx' ? 'sinistra' : 'destra';
  const SCI = Object.keys(VOLTI.SCIARPE), MOSTRI = { treocchi: 'Aveva un occhio in più.', pupille: 'Aveva le pupille orizzontali, da capra.', bocca: 'Aveva troppa bocca e troppi denti.', storto: 'Aveva un occhio molto più in basso dell\'altro.', naso: 'Non aveva il naso, solo i buchi.', neri: 'Aveva gli occhi tutti neri.', doppia: 'Aveva una seconda bocca sotto la prima.' };
  const PROVE = { fiato: 'Fiato', mani: 'Mani', ombra: 'Ombra', domanda: 'Chiedi', gatto: 'Gatto', camera: 'Camera' }, DA = { fiato: 1, mani: 1, ombra: 2, domanda: 3, gatto: 3, camera: 4 };
  const pesca = (pesi, r) => { const k = Object.keys(pesi), t = k.reduce((s, x) => s + pesi[x], 0); let v = r() * t; for (const x of k) if ((v -= pesi[x]) < 0) return x; return k[0]; };

  // differenze possibili rispetto alla foto: [tratti cambiati, spiegazione]
  function diversi(g) {
    const f = g.f, d = [], da = ' (guardando la foto)';
    if (f.neo) d.push([{ neo: altro(f.neo) }, `Il neo era a ${lato(altro(f.neo))}: nella foto è a ${lato(f.neo)}.`], [{ neo: '' }, 'Gli mancava il neo.']);
    if (f.cicatrice) d.push([{ cicatrice: altro(f.cicatrice) }, `La cicatrice era a ${lato(altro(f.cicatrice))}: nella foto è a ${lato(f.cicatrice)}.`]);
    if (f.orecchino) d.push([{ orecchino: altro(f.orecchino) }, `L'orecchino era all'orecchio di ${lato(altro(f.orecchino))}: nella foto è a ${lato(f.orecchino)}.`]);
    if (f.benda) d.push([{ benda: altro(f.benda) }, 'La benda era sull\'occhio sbagliato.']);
    if (f.occhiali) d.push([{ occhiali: { tondi: 'quadri', quadri: 'tondi', mezzi: 'gatto', gatto: 'mezzi' }[f.occhiali] }, 'Gli occhiali avevano un\'altra forma.']);
    if (f.nasino) d.push([{ nasino: altro(f.nasino) }, 'L\'anellino al naso era dalla parte sbagliata.']);
    if (f.dente === 'oro') d.push([{ dente: '', bocca: 'riso' }, 'Gli mancava il dente d\'oro.']); if (f.dente === 'buco') d.push([{ dente: '', bocca: 'riso' }, 'Aveva tutti i denti: nella foto ne manca uno.']); if (f.dente === 'ferretto') d.push([{ dente: '', bocca: 'riso' }, 'Non aveva l\'apparecchio ai denti.']);
    if (f.lentiggini) d.push([{ lentiggini: 0 }, 'Non aveva le lentiggini.']);
    if (!f.senzaocchi) d.push([{ occhi: { azzurri: 'marroni', verdi: 'marroni', marroni: 'azzurri', grigi: 'marroni' }[f.occhi] }, `Aveva gli occhi di un altro colore: nella foto sono ${f.occhi}.`]);
    if (f.barba === 'baffi' || f.barba === 'baffoni') d.push([{ barba: f.barba === 'baffi' ? 'baffoni' : 'baffi' }, 'I baffi erano di un\'altra misura.']);
    if (f.cappello && f.cappello !== 'cuoca') d.push([{ cappc: ['#b5352b', '#dfe5f0', '#e6a92e'].filter(c => c !== f.cappc)[0] }, 'Il cappello era di un altro colore.']);
    return d;
  }
  function novita(g, r) { // cose successe oggi, scritte nel quaderno
    const f = g.f, d = [[{ cerotto: 'sx' }, 'Si è tagliato la guancia di sinistra: ha un cerotto.', 'cerotto'], [{ cerotto: 'dx' }, 'Si è tagliato la guancia di destra: ha un cerotto.', 'cerotto']];
    if (f.occhiali) d.push([{ senza: 1 }, 'Ha rotto gli occhiali: è fuori senza.', 'occhiali']); if (f.cappello && f.capd) d.push([{ nudo: 1 }, 'Ha perso il cappello: è fuori a testa nuda.', 'cappello']); if (f.benda !== 'sx' && !f.occhiali) d.push([{ nero: 1 }, 'Ha preso una botta: occhio nero, quello di sinistra.', 'occhio']);
    const n = uno(d, r); return { f: n[0], t: g.s === 'f' ? n[1].replace('tagliato', 'tagliata') : n[1] };
  }
  const spNov = { cerotto: 'Non aveva il cerotto.', senza: 'Aveva gli occhiali, ma oggi li ha rotti.', nudo: 'Aveva il cappello, ma l\'ha perso.', nero: 'Non aveva l\'occhio nero.' };

  // chi bussa. Finto: err = elenco di errori veri, sp = spiegazioni
  function abitante(S, id, finto, pesi, nd, r, o = {}) {
    const g = G(id), k = (S.usc[id] || 0) % 4, u = g.usc[k], v = { tipo: 'g', id, k, finto, segnato: o.segnato !== false, sc: o.sc || (r() < .6 ? uno(SCI, r) : ''), t: g.t, m: '', x: 0, err: [], sp: [], fatte: {}, tr: {} };
    v.nov = o.nov === undefined ? null : o.nov; if (v.nov) Object.assign(v.tr, v.nov.f); v.scv = v.sc;
    v.non = v.segnato ? -1 : Math.floor(r() * NONSEGNATO.length);
    if (finto) { const w = { ...pesi }; if (!v.segnato) { v.err.push('stanza'); v.sp.push(`${g.c} era già in camera, a dormire.`); nd = 0; }
      if (o.ricco) nd = Math.max(nd, 1); delete w.stanza; if (!v.sc) delete w.sciarpa; if (!v.nov) delete w.novita; if (!v.segnato) { delete w.racconto; }
      while (nd-- > 0 && Object.keys(w).length) { const e = pesca(w, r); delete w[e]; if (e === 'foto') delete w.mostro; if (e === 'mostro') delete w.foto; sbaglia(v, g, e, r); } }
    v.gesto = gesto(v, r, o.liv); return v;
  }
  function sbaglia(v, g, e, r) {
    v.err.push(e);
    if (e === 'mostro') { let k = uno(Object.keys(MOSTRI), r); if (g.f.benda && (k === 'storto' || k === 'treocchi')) k = 'bocca'; if (g.f.barba && k === 'doppia') k = 'pupille'; v.m = k; v.sp.push(MOSTRI[k]); }
    if (e === 'foto') { const usate = v.nov ? Object.keys(v.nov.f) : [], dd = diversi(g).filter(d => { const q = Object.keys(d[0])[0]; return !(q === 'occhiali' && usate.includes('senza')) && !(q === 'cappc' && usate.includes('nudo')) && !(q === 'neo' && usate.includes('cerotto')); }), d = uno(dd, r); Object.assign(v.tr, d[0]); v.sp.push(g.s === 'f' ? d[1].replace('Gli mancava', 'Le mancava') : d[1]); }
    if (e === 'sciarpa') { v.scv = uno(SCI.filter(c => c !== v.sc), r); v.sp.push(`La sciarpa era ${v.scv}: ${g.c} è ${g.s === 'f' ? 'uscita' : 'uscito'} con quella ${v.sc}.`); }
    if (e === 'novita') { const q = Object.keys(v.nov.f)[0]; delete v.tr[q]; v.sp.push(spNov[q]); }
    if (e === 'fiato') v.sp.push('Il suo fiato non appannava il vetro.');
    if (e === 'ombra') { v.om = uno(['corna', 'braccia', 'becco'], r); v.sp.push('La sua ombra non era quella di una persona.'); }
    if (e === 'mani') { const q = v.tipo === 'g' && g.mani && r() < .5 ? 'segno' : uno(['sei', 'lunghe'], r); v.ma = q; v.sp.push(q === 'sei' ? 'Aveva sei dita in una mano.' : q === 'lunghe' ? 'Aveva le dita troppo lunghe, con una falange in più.' : { anello: 'Le mancava l\'anello.', dito: 'Aveva tutte le dita: a Tullio ne manca mezza.', tatuaggio: 'Non aveva il tatuaggio sulla mano.', fascia: 'Non aveva la fascia alla mano.', macchie: 'Non aveva le macchie d\'inchiostro.' }[g.mani]); }
    if (e === 'domanda') v.sp.push(v.tipo === 'g' ? 'Ha sbagliato a rispondere su se stess' + (g.s === 'f' ? 'a.' : 'o.') : 'Ripeteva la domanda invece di rispondere.');
    if (e === 'racconto') { v.x = 1; v.sp.push('La sua storia non tornava con il quaderno.'); }
    if (e === 'tic') { v.t = uno(GENTE.filter(q => q.t !== g.t), r).t; v.sp.push(`Ti ha detto «${v.t}»: ${g.c} dice sempre «${g.t}».`); }
  }
  let no = 9; // la notte in corso: i gesti parlano solo di prove che si possono già fare
  function gesto(v, r, liv) {
    const nas = v.err.filter(e => ['fiato', 'ombra', 'mani', 'domanda'].includes(e)); if (nas.length) return uno(GESTI[nas[0]], r);
    return r() < ({ facile: .12, difficile: .42 }[liv] ?? .25) ? uno(GESTI[uno(['fiato', 'mani', 'ombra', 'domanda'].slice(0, no === 1 ? 2 : no === 2 ? 3 : 4), r)], r) : uno(GESTI.niente, r);
  }
  function forestiero(id, finto, pesi, nd, r, liv) {
    const v = { tipo: 'f', id, finto, m: '', x: 0, err: [], sp: [], fatte: {}, tr: {}, sc: '', scv: r() < .4 ? uno(SCI, r) : '' };
    if (finto) { const w = {}; for (const e of ['mostro', 'fiato', 'ombra', 'mani', 'domanda', 'racconto']) if (pesi[e]) w[e] = pesi[e]; if (!Object.keys(w).length) w.racconto = 1; while (nd-- > 0 && Object.keys(w).length) { const e = pesca(w, r); delete w[e]; sbaglia(v, F(id), e, r); } }
    v.gesto = gesto(v, r, liv); return v;
  }

  // chi abita davvero al rifugio, adesso
  const presenti = S => GENTE.map(g => g.id).filter(id => !S.persi[id] && !S.dentro.some(x => x.id === id));
  function notte(S, n, r) {
    no = n;
    const N = NOTTI[Math.min(n, 10) - 1], liv = S.liv, pres = B.mischia(presenti(S), r), nFor = Math.min(n === 1 ? 1 : 2, N.n - 1); let k = N.k;
    const ins = N.n - nFor, coppia = n >= 3 && pres.length > 4, chi = []; // prima chi bussa da meno tempo
    // dieci protagonisti per storia, così i loro racconti arrivano in fondo; gli altri otto passano ogni tanto
    const quanti = coppia ? ins - 1 : ins, fresco = (a, b) => (S.vista[a] || 0) - (S.vista[b] || 0), pr = pres.filter(id => S.prot.includes(id) && (S.storie[id] || []).length < 4).sort(fresco), al = pres.filter(id => !pr.includes(id)).sort(fresco), na = Math.max(n % 2, quanti - pr.length), nomi = B.mischia([...pr.slice(0, quanti - na), ...al.slice(0, na)], r); for (const id of nomi) S.vista[id] = n;
    let forest = B.mischia(FORESTIERI.map(f => f.id).filter(id => !S.visti.includes(id)), r); if (forest.length < 8) forest = forest.concat(B.mischia(S.visti, r));
    const visF = forest.slice(0, N.n - nomi.length - (coppia ? 1 : 0)); S.visti.push(...visF.filter(x => !S.visti.includes(x)));
    const finti = new Set(); if (n === 1) { finti.add(nomi[1]); finti.add(nomi[3] || nomi[2]); } else { if (r() < .75) { finti.add(visF[0]); k--; } for (const x of B.mischia(nomi, r)) if (k > 0) { finti.add(x); k--; } }
    const nonSegnati = new Set(); if (N.e.stanza) { const a = nomi.filter(x => finti.has(x)), b = nomi.filter(x => !finti.has(x)); if (a.length && r() < .75) nonSegnati.add(uno(a, r)); if (b.length && r() < .6) nonSegnati.add(uno(b, r)); }
    const lista = nomi.map(id => { const g = G(id), nov = N.e.novita && !nonSegnati.has(id) && r() < .34 ? novita(g, r) : null, sc = n < 3 && r() < .4 ? '' : r() < .72 ? uno(SCI, r) : '';
      const v = abitante(S, id, finti.has(id), N.e, N.d, r, { segnato: !nonSegnati.has(id), sc: nonSegnati.has(id) ? '' : sc, nov, liv }); if (nov && v.finto && n > 5 && r() < .5 && !v.err.includes('novita')) { v.err = []; v.sp = []; v.m = ''; v.x = 0; v.t = g.t; v.scv = v.sc; v.tr = { ...nov.f }; delete v.om; delete v.ma; sbaglia(v, g, 'novita', r); v.gesto = gesto(v, r, liv); } return v; });
    for (const id of visF) lista.push(forestiero(id, finti.has(id), N.e, N.d, r, liv));
    let ord = n === 1 ? lista : B.mischia(lista, r);
    if (coppia) { // la stessa persona bussa due volte: una vera, una no
      const c = ord.filter(v => v.tipo === 'g' && v.segnato), a = uno(c.length ? c : ord.filter(v => v.tipo === 'g'), r), d = abitante(S, a.id, !a.finto, N.e, N.d, r, { segnato: a.segnato, sc: a.sc, nov: a.nov, liv, ricco: 1 }), i = ord.indexOf(a), p = Math.min(ord.length, i + 1 + Math.floor(r() * 3)); ord.splice(p, 0, d); }
    const sp = S.m === 'storia' && SPECIALI[n]; if (sp) { const v = { tipo: 's', id: n, fatte: {} }; if (n === 10) ord.push(v); else ord.splice(1 + Math.floor(r() * (ord.length - 1)), 0, v); }
    // il quaderno delle uscite: chi è segnato, più uno che rientra da solo
    const uscite = []; for (const v of ord) if (v.tipo === 'g' && v.segnato && !uscite.some(u => u.id === v.id)) uscite.push({ id: v.id, k: v.k, sc: v.sc, nov: v.nov ? v.nov.t : '' });
    return { n, vis: ord, i: 0, uscite: B.mischia(uscite, r), avvisi: B.mischia(ord.filter(v => v.tipo === 'f').map(v => v.id), r), rientrati: [], gatto: false, fiam: fiammiferi(S, ord.length) };
  }
  const fiammiferi = (S, n) => Math.round(n * ({ facile: 1.7, difficile: .8 }[S.liv] ?? 1.15)) + 1 + Math.min(3, S.avanzo || 0);

  // una prova: che cosa si vede e si legge
  function prova(v, q, i) {
    if (v.tipo === 's') { const s = SPECIALI[v.id]; return (s.nes ? NES.prove : s.prove)[q] || 'Nessuna risposta.'; }
    const g = v.tipo === 'g' ? G(v.id) : F(v.id), e = v.err;
    if (q === 'fiato') return e.includes('fiato') ? 'Soffia sul vetro. Il vetro resta com\'era.' : 'Soffia sul vetro, e il vetro si appanna.';
    if (q === 'ombra') return 'Alzi la lampada. Guarda la sua ombra sulla neve.'; if (q === 'mani') return 'Appoggia le mani al vetro.' + (v.tipo === 'g' && g.mani ? ' Confrontale con la scheda.' : '');
    if (q === 'gatto') return v.finto ? 'Brace gonfia la coda e soffia.' : g.gatto ? 'Brace soffia: sente odore di cane.' : 'Brace si gira dall\'altra parte e si riaddormenta.';
    if (q === 'camera') { const s = G(v.id); return e.includes('stanza') ? `Suoni alla ${s.st}. Una voce assonnata: «Chi è, a quest'ora?» È ${s.c}. È in camera.` : `Suoni alla ${s.st}. Squilla a vuoto.`; }
    if (q === 'domanda') { if (v.tipo === 'f') return e.includes('domanda') ? `«${g.q.replace('?', '')}» ripete. «${g.q.replace('?', '')}. Sì.»` : `«${g.a}»`; const ko = e.includes('domanda'), T = t => t.replace('{T}', v.t); return i === 0 ? `«La ${ko ? (g.st + 5) % 18 + 1 : g.st}, ${v.t}.»` : `«${T((ko ? g.rx : g.r)[i - 1])}»`; }
  }
  const dice = v => { if (v.tipo === 's') return SPECIALI[v.id].d; if (v.tipo === 'f') return F(v.id)[v.x ? 'x' : 'd']; const g = G(v.id); return (v.segnato ? g.usc[v.k][v.x ? 'x' : 'd'] : NONSEGNATO[v.non]).replace('{T}', v.t); };
  const nome = v => v.tipo === 's' ? SPECIALI[v.id].n : (v.tipo === 'g' ? G(v.id) : F(v.id)).n, corto = v => v.tipo === 's' ? SPECIALI[v.id].c : (v.tipo === 'g' ? G(v.id) : F(v.id)).c;
  const tratti = v => ({ ...(v.tipo === 'g' ? G(v.id) : F(v.id)).f, ...v.tr, sciarpa: v.scv });
  const mani = v => { const g = v.tipo === 'g' ? G(v.id) : F(v.id); return [g.f.pelle, g.mani || '', v.ma || '']; };

  // la decisione
  function decidi(S, v, apri) {
    v.esito = apri ? 'a' : 'c'; const T = S.t;
    if (v.tipo === 's') { const s = SPECIALI[v.id]; if (s.nes) { const k = [4, 6, 8].indexOf(v.id); if (apri) S.nes++; else if (k === 0) T.fiam += 3; return { t: (apri ? NES.a : NES.c)[k] }; } if (apri) { if (s.perdi) T.fiam = Math.max(0, T.fiam - s.perdi); if (s.dai) T.fiam += s.dai; if (s.entra) S.dentro.push({ id: 'tu', tipo: 's', n: 'Chi sta al tuo posto', notte: T.n, sp: ['Aveva la tua faccia.'] }); } return { t: apri ? s.a : s.c, male: apri && s.male }; }
    const altroFinto = S.dentro.findIndex(x => x.id === v.id && x.notte === T.n);
    if (apri) { T.rientrati.push(v.id); if (v.finto) S.dentro.push({ id: v.id, tipo: v.tipo, tr: tratti(v), m: v.m, n: nome(v), notte: T.n, sp: v.sp }); else { S.conta.veri++; if (altroFinto >= 0) { S.dentro.splice(altroFinto, 1); return { t: `Sulle scale ${corto(v)} incontra ${corto(v)}. Uno dei due salta dalla finestra. Era il primo.`, doppio: 1 }; } }
      return { t: `${uno(['Entra e si pulisce le scarpe.', '«Che caldo, qui» dice.', 'Prende la chiave e sale.', 'Si ferma un momento alla stufa, poi sale.', 'Ti fa un cenno e va su.'], Math.random)}` }; }
    if (v.finto) { S.conta.presi++; for (const e of v.err) S.colti[e] = (S.colti[e] || 0) + 1; return { t: v.sp.join(' '), preso: 1, piu: v.tipo !== 'g' ? '' : v.segnato ? (T.vis.some(x => x !== v && x.id === v.id) ? '' : `Un'ora dopo rientra ${corto(v)}, ver${G(v.id).s === 'f' ? 'a' : 'o'}, dal retro.`) : '' }; }
    S.conta.fuori++; T.fuori = [...(T.fuori || []), v]; return { t: 'Resta lì ancora un momento. Poi si volta e scende gli scalini. Le orme sulla neve sono normali.', vero: 1 };
  }

  // la mattina: chi manca, chi è a tavola
  function alba(S, r) {
    const T = S.t, note = [], manca = [], doppi = new Set(T.vis.filter(v => v.tipo === 'g' && v.finto).map(v => v.id));
    for (const v of T.fuori || []) { if (v.tipo === 'f') note.push(`${nome(v)} diceva la verità. Ha dormito alla malga, ed è ripartit${F(v.id).s === 'f' ? 'a' : 'o'} senza salutare.`); else if (!S.dentro.some(x => x.id === v.id)) { const g = G(v.id), o = g.s === 'f' ? 'a' : 'o'; S.freddo[v.id] = (S.freddo[v.id] || 0) + 1; if (S.freddo[v.id] > 1) { S.persi[v.id] = 'valle'; note.push(`${g.c} era ver${o}, per la seconda volta. È sces${o} in valle a piedi e non torna.`); } else note.push(`${g.c} era ver${o}. Ha passato la notte nella stalla, e non ti saluta.`); } }
    let vitt = presenti(S).filter(id => !T.rientrati.includes(id)); if (vitt.length < 2) vitt = presenti(S); vitt = B.mischia(vitt, r);
    for (const d of S.dentro.filter(x => x.tipo !== 's').slice(0, 2)) { const id = vitt.pop(); if (!id) break; S.persi[id] = 'bosco'; d.prese = [...(d.prese || []), id]; manca.push({ id, t: uno(MANCA, r) }); }
    const tav = []; const vero = v => v.tipo !== 's' && !S.persi[v.id] && !S.dentro.some(x => x.id === v.id) && (v.esito === 'a' ? !v.finto : v.finto && v.tipo === 'g' && !(T.fuori || []).some(x => x.id === v.id)); // anche chi era stato copiato: quello vero è rientrato dopo
    for (const v of T.vis) if (vero(v) && !tav.some(x => x.id === v.id)) { if (v.tipo === 'g') { const l = S.storie[v.id] ||= []; if (!l.includes(v.k)) l.push(v.k); S.usc[v.id] = (S.usc[v.id] || 0) + 1; } tav.push({ id: v.id, tipo: v.tipo, tr: v.finto ? { ...G(v.id).f, ...(v.nov ? v.nov.f : {}) } : tratti(v), n: nome(v), col: v.tipo === 'g' ? cap(G(v.id).col) : uno(['Mangia di gusto e chiede il bis', 'Pane, burro e due tazze di caffè', 'Svuota il piatto e lo pulisce col pane'], r), p: (v.tipo === 'g' ? G(v.id).usc[v.k] : F(v.id)).p }); }
    for (const d of S.dentro) if (d.tipo !== 's') tav.push({ id: d.id, tipo: d.tipo, tr: d.tr, n: d.n, falso: 1, col: d.tipo === 'g' ? cap(G(d.id).colx) : uno(['Non tocca niente. Il latte ha fatto la pelle', 'Taglia il pane in quadratini e non ne mangia uno', 'Tiene la tazza in mano, piena, finché si raffredda'], r), p: uno(VAGO, r) });
    // finti mandati via: la persona vera torna da sola
    S.avanzo = T.fiam; T.alba = { note, manca, tav: B.mischia(tav, r), detto: '', visti: [] }; return T.alba;
  }
  function accusa(S, id) {
    const A = S.t.alba, x = A.tav.find(q => q.id === id); A.accusato = id;
    if (x.falso) { const i = S.dentro.findIndex(q => q.id === id), d = S.dentro.splice(i, 1)[0]; S.conta.scoperti++; let t = `Vi fermate sulla porta. Nessuna protesta. Sul gradino smette di sembrare ${x.tipo === 'g' ? G(id).c : 'qualcuno'}. ${d.sp.join(' ')}`; if (x.tipo === 'g') { t += ` Un'ora dopo bussa ${G(id).c}, in carne, ossa e raffreddore.`; } const pr = d.prese || [], salvi = S.liv === 'facile' ? pr : pr.slice(-1); for (const q of salvi) delete S.persi[q]; if (salvi.length) t += ` Dal bosco ${salvi.length > 1 ? 'tornano' : 'torna'} anche ${salvi.map(q => G(q).c).join(', ')}.`; A.tav = A.tav.filter(q => q.id !== id); A.detto = t; A.giusto = 1; }
    else { const s = x.tipo === 'g' ? G(id) : F(id), o = s.s === 'f' ? 'a' : 'o'; if (x.tipo === 'g') S.persi[id] = 'cacciato'; S.conta.cacciati++; A.tav = A.tav.filter(q => q.id !== id); A.detto = `${s.c} ti guarda a lungo, prende il cappotto ed esce. Era ver${o}. A tavola nessuno parla più.`; A.giusto = 0; }
  }
  function finale(S) {
    const persi = Object.keys(S.persi).length, d = S.dentro.length; let id = persi === 0 && S.conta.fuori < 5 ? 'tutti' : persi <= 4 ? 'quasi' : 'pochi';
    if (S.conta.fuori >= 9) id = 'gelo'; if (d) id = 'dentro'; if (d >= 3 || presenti(S).length < 4) id = 'loro';
    const x = d ? S.dentro[d - 1] : null; return { id, x: x ? (x.id === 'tu' ? 'Quello con la tua faccia' : x.n) : 'Qualcuno', coda: S.nes >= 3 && id !== 'loro' };
  }
  // una storia nuova riprende i racconti da dove si erano fermati nelle partite prima
  const manca1 = l => [0, 1, 2, 3].find(k => !l.includes(k));
  const nuovo = (m, liv, sto = {}) => ({ m, liv, notte: 1, vista: {}, prot: B.mischia(GENTE.map(g => g.id)).sort((a, b) => (manca1(sto[a] || []) === undefined) - (manca1(sto[b] || []) === undefined)).slice(0, 10), usc: Object.fromEntries(GENTE.map(g => [g.id, manca1(sto[g.id] || []) || 0])), visti: [], persi: {}, dentro: [], freddo: {}, storie: {}, colti: {}, nes: 0, avanzo: 0, conta: { veri: 0, presi: 0, fuori: 0, scoperti: 0, cacciati: 0 } });
  // notte senza fine e notte di oggi: un visitatore alla volta, con errori che si fanno più fini
  function sciolto(S, i, r) { no = 9; const n = Math.min(10, 2 + Math.floor(i / 3)), N = NOTTI[n - 1], x = { ...S, persi: {}, dentro: [] }, finto = r() < .5, liv = S.liv; if (r() < .28) { let l = FORESTIERI.map(f => f.id).filter(id => !S.ult.includes(id)); return { n, v: forestiero(uno(l, r), finto, N.e, N.d, r, liv) }; } const id = uno(GENTE.map(g => g.id).filter(q => !S.ult.includes(q)), r), seg = !(N.e.stanza && r() < .15); x.usc = { [id]: Math.floor(r() * 4) }; const nov = N.e.novita && seg && r() < .25 ? novita(G(id), r) : null; return { n, v: abitante(x, id, finto, N.e, N.d, r, { segnato: seg, sc: seg && r() < .7 ? uno(SCI, r) : '', nov, liv }) }; }
  return { G, F, TU, PROVE, DA, notte, sciolto, prova, dice, nome, corto, tratti, mani, decidi, alba, accusa, finale, nuovo, presenti, diversi, lato };
})();
