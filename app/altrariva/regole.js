// Regole, documenti e passeggeri. Date in giorni; la notte 1 è il 1° novembre 1958.
const REGOLE = (() => {
  const T = typeof TESTI !== 'undefined' ? TESTI : require('./testi.js'), V = typeof VOLTI !== 'undefined' ? VOLTI : require('./volti.js');
  const D = (g, m, a = 1958) => Math.round(Date.UTC(a, m - 1, g) / 864e5), OGGI = n => D(n, 11);
  const MESI = 'gen feb mar apr mag giu lug ago set ott nov dic'.split(' '), MESIL = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split(' ');
  const data = (d, l) => { const x = new Date(d * 864e5); return l ? `${x.getUTCDate()} ${MESIL[x.getUTCMonth()]} ${x.getUTCFullYear()}` : `${x.getUTCDate()} ${MESI[x.getUTCMonth()]} ${x.getUTCFullYear()}`; };
  const UFFICI = ['Cuma', 'Averno', 'Tenaro'], ALTROVE = ['Rovigo', 'Viterbo', 'Chiasso', 'Frosinone', 'Voghera', 'Battipaglia'];
  const RIVE = { elisi: 'Campi Elisi', asfodeli: 'Prati di Asfodeli', attesa: 'Sala d\'attesa' };
  const DOC = { cert: 'Certificato', big: 'Biglietto', ob: 'Obolo', bag: 'Valigia', las: 'Lasciapassare', pro: 'Proroga', altro: 'Foglio' };
  // regole in ordine di arrivo: k chiave, da notte, t testo per il foglio
  const LEGGE = [
    { k: 'cert', da: 1, t: 'I defunti presentano il certificato di trapasso.' },
    { k: 'trap', da: 1, t: 'Il trapasso dev\'essere già avvenuto. Chi è in anticipo torna quando è ora.' },
    { k: 'foto', da: 1, t: 'La foto dev\'essere della persona che hai davanti. Cappelli e scialli non contano.' },
    { k: 'big', da: 2, t: 'Serve il biglietto, con la data di stanotte.' },
    { k: 'nome', da: 2, t: 'Il nome è lo stesso su tutte le carte.' },
    { k: 'ob', da: 3, t: 'Si paga un obolo d\'argento, quello con la civetta. Altre monete non valgono.' },
    { k: 'uff', da: 4, t: 'Il certificato viene da Cuma, dall\'Averno o da Tenaro.' },
    { k: 'timbro', da: 4, t: 'Il timbro del certificato ha una civetta. Altri animali sono falsi.' },
    { k: 'vivo', da: 5, t: 'Chi fa il fiato è vivo: passa solo con il lasciapassare, e non gli servono certificato né obolo.' },
    { k: 'las', da: 5, t: 'Il lasciapassare non è scaduto ed è firmato Proserpina.' },
    { k: 'peso', da: 6, t: 'La valigia pesa al massimo 10 rimpianti.' },
    { k: 'dich', da: 6, t: 'Il peso dichiarato è quello che segna la bilancia.' },
    { k: 'ogg', da: 6, t: 'In valigia niente specchi e niente orologi.' },
    { k: 'riva', da: 7, t: r => r.chiusa ? `Stanotte ${r.chiusa === 'attesa' ? 'è chiusa la Sala d\'attesa' : 'sono chiusi i ' + RIVE[r.chiusa]}: chi ha quel biglietto resta qui.` : 'Stanotte tutte le rive sono aperte.' },
    { k: 'pror', da: 8, t: r => `Chi è trapassato da più di 40 giorni (prima del ${data(r.oggi - 40, 1).replace(' 1958', '')}) mostra una proroga ancora valida.` },
    { k: 'num', da: 9, t: 'Il numero di pratica è lo stesso su certificato e biglietto.' },
    { k: 'ric', da: 10, t: 'I ricercati dell\'avviso non salgono e non se ne vanno: suona la campana.' },
    { k: 'rich', da: 11, t: r => `Richiamati in vita, da rimandare indietro: ${r.richiamati.join(', ')}.` },
    { k: 'classe', da: 12, solo: 'ponte', t: 'Solo stanotte: cabine riservate agli ispettori. Chi ha il biglietto di cabina non sale.' },
    { k: 'destra', da: 13, t: 'La civetta dell\'obolo guarda a sinistra. Quella che guarda a destra è fuori corso.' }];
  const vale = (l, r) => r.n >= l.da && (!l.solo || r[l.solo]);
  const legge = r => LEGGE.filter(l => vale(l, r)).map(l => ({ k: l.k, nuova: l.da === r.n || l.k === 'riva' && r.n > 7 || l.k === 'rich', t: typeof l.t === 'function' ? l.t(r) : l.t }));

  /* ---- che cosa non va in un passeggero: [{k, campi, msg}] ---- */
  function valuta(p, r) {
    const v = [], d = p.d, n = r.n, no = (k, campi, msg) => v.push({ k, campi, msg }), ap = p.gatto ? p.nome : p.nome + ' ' + p.cogn;
    const vivo = p.vivo && n >= 5;
    if (n >= 10 && p.ric) no('ric', ['viso.foto', 'cert.foto', 'cert.nome'], 'Era sull\'avviso dei ricercati.');
    if (n >= 11 && r.richiamati.includes(ap)) no('rich', ['cert.nome', 'big.nome'], 'Il suo nome era fra i richiamati in vita: bisognava mandare indietro questa persona.');
    if (vivo) { if (!d.las) no('vivo', ['viso.fiato', 'manca'], 'Respirava, e non aveva il lasciapassare.'); }
    else if (!d.cert) no('manca', ['manca'], 'Mancava il certificato di trapasso.');
    if (d.cert) {
      if (d.cert.trap > r.oggi) no('trap', ['cert.trap'], 'La data del trapasso non era ancora arrivata.');
      if (d.cert.altraFoto) no('foto', ['cert.foto', 'viso.foto'], 'La foto del certificato era di un\'altra persona.');
      if (n >= 4 && !UFFICI.includes(d.cert.uff)) no('uff', ['cert.uff'], `L'ufficio di ${d.cert.uff} non esiste.`);
      if (n >= 4 && d.cert.timbro !== 'civetta') no('timbro', ['cert.timbro'], 'Il timbro del certificato era falso.');
      if (n >= 8 && r.oggi - d.cert.trap > 40) { if (!d.pro) no('pror', ['cert.trap', 'manca'], 'Era qui da più di 40 giorni, senza proroga.'); else if (d.pro.scade < r.oggi) no('pror', ['pro.scade'], 'La proroga era scaduta.'); }
    }
    if (n >= 2) {
      if (!d.big) no('manca', ['manca'], 'Mancava il biglietto.');
      else {
        if (d.big.data !== r.oggi) no('data', ['big.data'], 'Il biglietto non era per stanotte.');
        if (n >= 7 && d.big.riva === r.chiusa) no('riva', ['big.riva'], `Il biglietto era per ${RIVE[r.chiusa]}, chiusi stanotte.`.replace('Sala d\'attesa, chiusi', 'la Sala d\'attesa, chiusa').replace('per Prati', 'per i Prati').replace('per Campi', 'per i Campi'));
        if (n >= 9 && d.cert && d.cert.num !== d.big.num) no('num', ['cert.num', 'big.num'], 'Il numero di pratica non era lo stesso.');
        if (r.ponte && d.big.classe === 'cabina') no('classe', ['big.classe'], 'Aveva un biglietto di cabina, e le cabine erano riservate.');
      }
      const nn = ['cert', 'big', 'las', 'pro'].filter(k => d[k]).map(k => [k + '.nome', d[k].nome]); if (new Set(nn.map(x => x[1])).size > 1) no('nome', nn.map(x => x[0]), 'I nomi sulle carte non erano gli stessi.');
    }
    if (n >= 3 && !vivo) { if (!d.ob) no('manca', ['manca'], 'Mancava l\'obolo.'); else if (d.ob !== 'civetta' && d.ob !== 'destra') no('ob', ['ob'], 'La moneta non era un obolo.'); else if (n >= 13 && d.ob === 'destra') no('ob', ['ob'], 'La civetta guardava a destra: obolo fuori corso.'); }
    if (n >= 5 && d.las && (vivo || !d.cert)) { if (d.las.scade < r.oggi) no('scade', ['las.scade'], 'Il lasciapassare era scaduto.'); if (d.las.firma !== 'Proserpina') no('firma', ['las.firma'], 'La firma del lasciapassare era falsa.'); }
    if (n >= 6 && d.bag) { if (d.bag.bil > 10) no('peso', ['bag.bil'], 'La valigia pesava più di 10 rimpianti.'); if (d.bag.dich !== d.bag.bil) no('dich', ['bag.dich', 'bag.bil'], 'Il peso dichiarato non era quello della bilancia.'); if (d.bag.ogg.some(o => /specchi|orologi|svegli/.test(o))) no('ogg', ['bag.ogg'], 'In valigia c\'era un oggetto vietato.'); }
    return v;
  }
  const giusta = (p, r) => { const v = valuta(p, r); return v.some(x => x.k === 'ric') ? 'camp' : v.length ? 'no' : 'si'; };

  /* ---- costruzione ---- */
  const sesso = (t, s) => String(t).replace(/\{([^|{}]*)\|([^{}]*)\}/g, (_, a, b) => s === 'f' ? b : a);
  const uno = (r, a) => a[Math.floor(r() * a.length)], tra = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  function pesca(r, usati, k, a) { const u = usati[k] ||= [], liberi = a.map((_, i) => i).filter(i => !u.includes(i)); if (!liberi.length) { u.length = 0; return pesca(r, usati, k, a); } const i = uno(r, liberi); u.push(i); return a[i]; }
  // carte perfette per la notte r
  function carte(x, r, R, usati) {
    const o = r.oggi, ap = x.gatto ? x.nome : x.nome + ' ' + x.cogn, num = tra(R, 11, 99) + '/' + tra(R, 1000, 9999), d = {};
    if (!x.vivo || r.n < 5) {
      d.cert = { nome: ap, nascita: x.nascita, trap: x.trap ?? o - tra(R, 1, 34), mest: x.mest, causa: x.causa, uff: uno(R, UFFICI), timbro: 'civetta', num };
      if (r.n >= 8 && o - d.cert.trap > 40) d.pro = { nome: ap, scade: o + tra(R, 0, 20), mot: x.mot || 'non se la sentiva ancora' };
      if (r.n >= 3) d.ob = 'civetta';
    } else d.las = { nome: ap, mot: x.mot || uno(R, ['visita a un parente', 'motivi di studio', 'consegna di un ombrello', 'chiedere scusa a uno zio', 'ritirare una ricetta', 'dire una cosa rimasta in sospeso']), scade: o + tra(R, 0, 9), firma: 'Proserpina' };
    if (r.n >= 2) { const aperte = Object.keys(RIVE).filter(k => k !== r.chiusa || r.n < 7); d.big = { nome: ap, data: o, riva: x.riva && aperte.includes(x.riva) ? x.riva : uno(R, aperte), num, classe: !r.ponte && R() < .35 ? 'cabina' : 'ponte' }; }
    if (r.n >= 6) { const b = tra(R, 1, 10), ogg = x.ogg || [pesca(R, usati, 'ogg', T.oggetti), pesca(R, usati, 'ogg', T.oggetti)].slice(0, tra(R, 1, 2)); d.bag = { ogg: [...ogg], dich: b, bil: b }; }
    return d;
  }
  const storpia = (r, c) => { const V2 = 'aeiou'; for (let i = 0; i < 40; i++) { const j = tra(r, 1, c.length - 2), ch = c[j]; if (V2.includes(ch) && !V2.includes(c[j - 1])) { const n = uno(r, [...'aeio'].filter(x => x !== ch)); return c.slice(0, j) + n + c.slice(j + 1); } } return c + 'ni'; };
  const FALSI = { ob: ['bottone', 'gettone', 'cioccolato', 'tappo', 'lira', 'pulcino'], timbro: ['gallina', 'pipistrello', 'papera', 'niente'] };
  // guasti possibili: da che notte, e come si applicano. Tornano la chiave se riusciti
  const GUASTI = {
    manca: [1, (p, r, R) => { const c = p.vivo ? ['las', 'big'] : ['cert', ...(r.n >= 2 ? ['big'] : []), ...(r.n >= 3 ? ['ob'] : [])], k = uno(R, c); p.tasca = R() < .5 ? { [k]: p.d[k] } : null; delete p.d[k]; return 1; }],
    trap: [1, (p, r, R) => !p.vivo && (p.d.cert.trap = r.oggi + tra(R, 1, 25), delete p.d.pro, 1)],
    foto: [1, (p, r, R) => !p.vivo && (p.d.cert.altraFoto = V.altro(R, p.f), 1)],
    data: [2, (p, r, R) => (p.d.big.data = r.oggi + uno(R, [-1, 1, -2, 2, -30, -7, 7]), 1)],
    nome: [2, (p, r, R) => { const k = uno(R, ['big', p.d.cert ? 'cert' : 'las']); p.d[k].nome = R() < .55 ? p.nome + ' ' + storpia(R, p.cogn) : uno(R, p.s === 'f' ? T.nomiF : T.nomiM) + ' ' + p.cogn; return p.d[k].nome !== p.nome + ' ' + p.cogn; }],
    ob: [3, (p, r, R) => !p.vivo && (p.d.ob = uno(R, FALSI.ob), 1)],
    timbro: [4, (p, r, R) => !p.vivo && (p.d.cert.timbro = uno(R, FALSI.timbro), 1)],
    uff: [4, (p, r, R) => !p.vivo && (p.d.cert.uff = uno(R, ALTROVE), 1)],
    vivo: [5, null], las: [5, null],
    peso: [6, (p, r, R) => (p.d.bag.bil = p.d.bag.dich = tra(R, 11, 24), 1)],
    dich: [6, (p, r, R) => (p.d.bag.bil = tra(R, 4, 10), p.d.bag.dich = tra(R, 1, p.d.bag.bil - 2), 1)],
    ogg: [6, (p, r, R) => (p.d.bag.ogg.push(uno(R, T.proibiti)), 1)],
    riva: [7, (p, r) => r.chiusa && (p.d.big.riva = r.chiusa, 1)],
    pror: [8, (p, r, R) => { if (p.vivo) return 0; p.d.cert.trap = r.oggi - tra(R, 58, 300); if (R() < .5) delete p.d.pro; else p.d.pro = { nome: p.nome + ' ' + p.cogn, scade: r.oggi - tra(R, 1, 20), mot: 'non se la sentiva ancora' }; return 1; }],
    num: [9, (p, r, R) => { if (p.vivo) return 0; const c = [...p.d.big.num]; const i = uno(R, [3, 4, 5, 6]), j = i === 6 ? 5 : i + 1; if (c[i] !== c[j]) [c[i], c[j]] = [c[j], c[i]]; else c[i] = String((+c[i] + 5) % 10 || 5); p.d.big.num = c.join(''); return p.d.big.num !== p.d.cert.num; }],
    ric: [10, null], rich: [11, null],
    classe: [12, (p, r) => r.ponte && (p.d.big.classe = 'cabina', 1)],
    destra: [13, (p, r) => !p.vivo && (p.d.ob = 'destra', 1)] };
  const PESI = { manca: 1.1, trap: 1, foto: 1.4, data: 1, nome: 1.3 };

  /* passeggero comune. tipo: 'g' a caso, 'bene' in regola, altrimenti il guasto voluto */
  function comune(r, R, usati, tipo = 'g') {
    let k = null;
    if (tipo === 'g') { if (R() < .5) { const c = Object.keys(GUASTI).filter(x => GUASTI[x][0] <= r.n && !['ric', 'rich'].includes(x) && (x !== 'classe' || r.ponte) && (x !== 'riva' || r.chiusa)); const w = c.map(x => (PESI[x] || 1) * (GUASTI[x][0] >= r.n - 1 ? 2.2 : 1)); let q = R() * w.reduce((a, b) => a + b, 0); k = c.find((_, i) => (q -= w[i]) <= 0) || c[0]; } } else if (tipo !== 'bene') k = tipo;
    for (let giro = 0; giro < 30; giro++) {
      const s = R() < .5 ? 'm' : 'f', nascita = D(tra(R, 1, 28), tra(R, 1, 12), tra(R, 1872, 1932)), eta = Math.floor((r.oggi - nascita) / 365.25);
      const mest = sesso((m => m.includes('{') ? m : s === 'f' ? m.split('|')[1] || m : m.split('|')[0])(pesca(R, usati, 'mest', T.mestieri)), s);
      const x = { nome: pesca(R, usati, s, s === 'f' ? T.nomiF : T.nomiM), cogn: pesca(R, usati, 'cogn', T.cognomi), s, nascita, mest, causa: pesca(R, usati, 'causa', T.cause), vivo: k === 'vivo' || k === 'las' || (!k && r.n >= 5 && R() < .16) };
      const p = { nome: x.nome, cogn: x.cogn, s, vivo: x.vivo, f: V.caso(R, s, eta), arr: pesca(R, usati, 'arr', T.arrivo), par: pesca(R, usati, 'par', T.parla) };
      if (!x.vivo && !k && r.n >= 8 && R() < .22) x.trap = r.oggi - tra(R, 60, 260);
      if (k === 'ric' || k === 'rich') { if (k === 'ric') { p.ric = 1; p.f = { ...r.volti[r.n === 10 || R() < .5 ? 1 : 0], ca: tra(R, 0, 2), a: tra(R, 0, 7) }; p.s = x.s = p.f.s; if (s !== p.s) { p.nome = x.nome = pesca(R, usati, p.s, p.s === 'f' ? T.nomiF : T.nomiM); x.mest = 'viaggiatore di commercio'; } } else { const [a, ...b] = r.richiamati[tra(R, 0, r.richiamati.length - 1)].split(' '); p.nome = x.nome = a; p.cogn = x.cogn = b.join(' '); p.s = x.s = T.nomiF.includes(a) ? 'f' : 'm'; p.f = V.caso(R, p.s, eta); x.mest = 'in convalescenza'; } }
      p.d = carte(x, r, R, usati);
      if (k === 'vivo') { delete p.d.las; if (R() < .4) { const c = carte({ ...x, vivo: 0 }, r, R, usati); p.d.cert = c.cert; p.d.ob = c.ob; p.d.big.num = c.cert.num; } }
      if (k === 'las') { if (R() < .5) p.d.las.scade = r.oggi - tra(R, 1, 9); else p.d.las.firma = uno(R, ['Prosperina', 'Persefone', 'P. Rossi', 'Proserpino']); }
      if (GUASTI[k]?.[1] && !GUASTI[k][1](p, r, R)) continue;
      // dal terzo giorno qualcuno ha solo dimenticato una carta in tasca
      const v = valuta(p, r); if (!!v.length !== !!k) continue;
      if (r.volti && !p.ric) { while (r.volti.some(q => q.t === p.f.t && q.n === p.f.n && q.c === p.f.c)) p.f = V.caso(R, p.s, eta); }
      return p;
    }
    return comune(r, R, usati, 'bene');
  }
  // condizioni della notte
  function notte(n, R, extra = {}) {
    const r = { n, oggi: OGGI(n), chiusa: null, ponte: false, volti: null, richiamati: [], ...extra };
    if (n >= 10 && !r.volti) r.volti = [0, 1].map(i => ({ ...V.caso(R, i ? 'f' : 'm', 45), ca: 0 }));
    return r;
  }
  return { D, OGGI, data, valuta, giusta, comune, carte, notte, legge, sesso, LEGGE, GUASTI, RIVE, DOC, UFFICI, FALSI, uno, tra, pesca };
})();
if (typeof module !== 'undefined') module.exports = REGOLE;
