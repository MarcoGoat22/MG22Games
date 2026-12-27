// Le regole, senza niente di grafico: così le può giocare anche il collaudatore automatico (prove/bot.js)
const DOGE = (() => {
  const ASSI = [['a', 'Acqua'], ['p', 'Popolo'], ['z', 'Zecca'], ['c', 'Consiglio']];
  const STAG = ['inv', 'pri', 'est', 'aut'], STAGN = ['Inverno', 'Primavera', 'Estate', 'Autunno'];
  const RELIQUIE = {
    antidoto: ['Antidoto', 'Una zuppa avvelenata non ti uccide più.', 'Dal medico, dopo la peste'],
    cannocchiale: ['Cannocchiale', 'A Carnevale vedi chi c\'è sotto la maschera.', 'Da chi guarda la luna'],
    chiave: ['Mappa delle uscite', 'Una volta per regno, quando il Consiglio ti vuole fuori, esci da una porta segreta e torni.', 'Dalla cella ventisette'],
    occhio: ['Occhio di vetro', 'Prima di scegliere vedi se un equilibrio sale o scende, non solo quanto si muove.', 'Da una vetraia che voleva vedere una montagna'],
    forziere: ['Doppio fondo', 'Una volta per regno, a zecca vuota salta fuori un gruzzolo.', 'Sbancando il Ridotto'],
    perla: ['Perla della laguna', 'Una volta per regno il mare si ferma un attimo prima.', 'Ballando a Carnevale'],
    pane: ['Pane del re dei matti', 'Una volta per regno il popolo ti perdona.', 'Lasciando governare il buffone'],
    merletto: ['Merletto ricamato', 'Una volta per regno puoi tornare indietro di una scelta.', 'Dalle suore che ricamano strade']
  };
  const STATI = {
    peste: ['Peste', 'Il popolo cala a ogni stagione', { p: -2 }], guerra: ['Guerra', 'La zecca cala a ogni stagione', { z: -2 }],
    opera: ['Opera in cartellone', 'Il popolo cresce piano, per otto stagioni', { p: 1 }, 8], caffe: ['Caffè aperti', 'La zecca cresce piano, per dieci stagioni', { z: 1 }, 10],
    carnevale: ['Carnevale', 'Chi parla può essere in maschera, fino a primavera', {}, 1]
  };
  // morti: titolo, racconto, come la racconta il fantasma, soprannome
  const MORTI = {
    a0: [['Laguna asciutta', 'L\'acqua se n\'è andata una mattina senza salutare. Le navi di Petrosa sono arrivate a piedi.', 'per una laguna rimasta all\'asciutto', 'del Fango'], ['In secca', 'Una gondola, un canale vuoto e un discorso tenuto in piedi sulla prua. La prua era alta. Il fondo no.', 'cadendo in un canale senz\'acqua', 'in Secca']],
    a1: [['Acqua altissima', 'Il mare ha salito le scale, ha bussato ed è entrato. Si è seduto sul trono. C\'era già qualcuno.', 'con l\'acqua oltre il corno', 'dell\'Acqua Alta'], ['Alla deriva', 'Il letto a baldacchino è stato visto passare davanti al faro. A bordo si dormiva benissimo.', 'alla deriva sul proprio letto', 'il Galleggiante']],
    p0: [['Rivolta dei cucchiai', 'In piazza erano in quattromila, con le posate. La minestra non c\'era. Il doge sì.', 'durante la rivolta dei cucchiai', 'dei Cucchiai'], ['Fuori dalla finestra', 'Il popolo è salito, ha chiesto permesso e ha aperto la finestra. Bella vista.', 'uscendo dalla finestra senza volerlo', 'della Finestra']],
    p1: [['Troppo amore', 'Portato in trionfo per tre giorni e tre notti. Al quarto nessuno ricordava su quale ponte l\'avevano posato.', 'in un trionfo senza fermate', 'l\'Amatissimo, o l\'Amatissima'], ['Re per un\'ora', 'La folla ha gridato «re». Il Consiglio ha sentito benissimo. In questa città «re» è una malattia che si cura in fretta.', 'per un applauso di troppo', 'dell\'Applauso']],
    z0: [['Casse vuote', 'Venduti il trono, il tappeto e la porta. Il nuovo proprietario ha chiesto con gentilezza di liberare la stanza.', 'per un conto non pagato', 'del Conto'], ['Pignoramento', 'I creditori hanno portato via tutto, compresa la sedia. Sfortunatamente era una sedia a sei metri d\'altezza, per il ritratto.', 'per il pignoramento di una sedia', 'della Sedia']],
    z1: [['Sotto l\'oro', 'Il pavimento della zecca ha ceduto. Nove tonnellate di zecchini e, sotto, un ultimo pensiero molto lucente.', 'sotto nove tonnellate di zecchini', 'd\'Oro'], ['Vicini invidiosi', 'Con tanto oro in cassa, tre regni si sono messi d\'accordo per la prima volta nella storia.', 'per l\'invidia di tre regni', 'il Tesoro']],
    c0: [['Un voto solo', 'Senza più un Consiglio, qualcuno in un corridoio buio ha fatto da solo la votazione. È passata con un voto.', 'in un corridoio troppo buio', 'del Corridoio'], ['Dimissioni a sorpresa', 'La lettera di dimissioni era già scritta, firmata e asciutta. Mancava solo il doge, che infatti è mancato.', 'per dimissioni scritte da altri', 'dalle Dimissioni']],
    c1: [['Doge di legno', 'Il Consiglio ha fatto fare una statua molto somigliante. Governa meglio, firma tutto e non mangia.', 'per la concorrenza di una statua', 'di Legno'], ['Un cenno del capo', 'I Dieci decidono, il doge annuisce. A forza di annuire si è addormentato, e in Consiglio nessuno sveglia nessuno.', 'annuendo', 'l\'Annuente']],
    vecchiaia: [['Nel proprio letto', 'Lato finestra, col gabbiano sul davanzale. È successo solo due volte in settecento anni. In città hanno spento le lanterne per una sera.', 'nel proprio letto, che invidia', 'il Longevo, o la Longeva']],
    veleno: [['Alla salute', 'La zuppa fumava, il bicchiere pure. Il brindisi era sincero da una parte sola.', 'per un brindisi', 'della Zuppa']],
    congiura: [['Ventidue nobili e un cappello', 'Sono arrivati in cima tutti insieme. Il cappello è stato il primo a parlare.', 'per una scala appoggiata alla finestra', 'della Scala']],
    scoppio: [['Il cannone curioso', 'Ha funzionato al primo colpo. Un pezzo del corno è stato ritrovato a Petrosa, dove l\'hanno messo in un museo.', 'accendendo una miccia molto corta', 'il Botto']],
    corno: [['Tre di coppe', 'Il corno ducale è passato alla vedova Morosa per un tre di coppe. L\'ha tenuto un quarto d\'ora, poi l\'ha dato al Consiglio. Le stava bene.', 'per un tre di coppe', 'Tre di Coppe']]
  };
  const SECOLI = {
    pace: ['Pari', 'Il mare si è infilato l\'anello e si è ritirato di un passo, quel tanto che basta. La mattina dopo la poltrona del cancelliere era vuota. Sopra c\'erano un paio d\'occhiali e un biglietto: «Finalmente. Grazie. Il quarantunesimo documento era una lettera per lei».'],
    sposo: ['Le nozze vere', 'Hanno visto il doge entrare in acqua in abito da cerimonia, a braccetto con nessuno. Da quel giorno la marea arriva due volte al giorno sotto il palazzo, puntuale. Il popolo dice che è una visita ai parenti.'],
    padrone: ['Padrone del mare', 'Le onde si aprono, si chiudono, si inchinano. Nessuno ha più osato contraddire Salmastra. E nessuno, da quel giorno, ha più sentito il rumore del mare. Dicono che era la parte migliore.'],
    sommersa: ['La città di sotto', 'L\'acqua è salita piano, con educazione, casa per casa. Nessuno si è fatto male. Nelle notti chiare, dal largo, si vedono le lanterne accese sul fondo e si sente qualcuno che si lamenta del prezzo delle vongole.'],
    repubblica: ['Senza corno', 'Il corno ducale è in una teca, tra il ventaglio della vedova e un mestolo. Al suo posto, ogni cinque anni, c\'è una fila lunghissima di gente con una scheda in mano. Si lamentano tutti. Funziona.']
  };
  const STORIE = { patto: ['Il patto col mare', 4], pulce: ['Pulce', 4], gatto: ['Il consigliere gatto', 2], petrosa: ['La Repubblica di Petrosa', 3], peste: ['I giorni del becco', 2], porte: ['Le Porte del Mare', 2], rino: ['Clementina', 3], stelle: ['La donna che guarda la luna', 3], v27: ['La cella ventisette', 2], opera: ['Il doge tradito', 3], veleno: ['Una zuppa sospetta', 2], pirata: ['Barbacorta', 2], vetro: ['La vetraia e la montagna', 3], contraffatto: ['La taglia del corno', 2], regata: ['Quello bravo e quello bello', 2], gazzetta: ['La Gazzetta', 3], vedova: ['L\'ottavo marito', 2], alchimista: ['Tre pentole', 2], caffe: ['Nera e amara', 2], suore: ['Il merletto', 2], nipote: ['Bortolo', 2], leone: ['Gli indovinelli del leone', 1], fantasma: ['Quelli della soffitta', 2], calli: ['L\'archivio di notte', 1], ridotto: ['Il Ridotto', 1], carnevale: ['Carnevale', 2] };

  // ---------- lettura delle carte ----------
  const impronta = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  const K = {}; let sez = '';
  for (const r of CARTE.split('\n')) { if (r[0] === '#') { sez = r.slice(1); continue; } if (!r.includes('|')) continue; const [id, w, c, t, a, ea, b, eb] = r.split('|'); const k = id || '_' + impronta(t); K[k] = { id: k, w, c: c.split(' ').filter(Boolean), t, a, ea: ea.trim().split(/\s+/).filter(Boolean), b, eb: (eb || '').trim().split(/\s+/).filter(Boolean), st: id ? sez : '' }; }
  // gli esiti contengono spazi: rimetto insieme «=storia:parole parole»
  const cuci = e => { const o = []; for (const x of e) { const u = o.at(-1); if (u?.[0] === '=' && !/^([apzc][+-]\d|[+\->~*§^=])/.test(x)) o[o.length - 1] = u + ' ' + x; else o.push(x); } return o; };
  // bilanciamento: nei testi il popolo riceve più carezze che schiaffi, qui i pesi tornano pari
  const PESO = { p: [.95, 1.95], z: [1.7, 1.3], c: [1.4, 1.42], a: [1.7, 1.85] };
  const pesa = e => cuci(e).map(x => { const q = /^([apzc])([+-])(\d+)$/.exec(x); return q ? q[1] + q[2] + Math.max(2, Math.round(q[3] * PESO[q[1]][q[2] === '+' ? 0 : 1])) : x; });
  for (const k in K) { K[k].ea = pesa(K[k].ea); K[k].eb = pesa(K[k].eb); }
  const MAREA = [4, -4, -4, 4]; // d'autunno e d'inverno l'acqua sale, in primavera e d'estate cala
  const FUORI = /^(n\d+|rd\d.*)$/; // carte che non fanno passare il tempo

  const nuovoSecolo = (s, n) => ({ n, anno: 700, t: 0, st: 1, f: {}, st8: {}, coda: [], una: {}, vis: {}, dogi: s?.dogi || 0, ord: 0, r: null });
  const NM = ['Orso', 'Zanobio', 'Ludovico', 'Teodato', 'Aurelio', 'Baldo', 'Ermolao', 'Fosco', 'Gerardo', 'Ottone', 'Pancrazio', 'Silvestro'], NF = ['Aurora', 'Bianca', 'Elena', 'Fiordalisa', 'Ginevra', 'Isotta', 'Leonora', 'Marina', 'Olimpia', 'Quirina', 'Serafina', 'Zanetta'];
  const CA = ['Gradinata', 'Tramontin', 'Bacalà', 'Malcanton', 'Sottovento', 'Remigio', 'Scarparo', 'Pontelungo', 'Beccafico', 'Marangon', 'Salvadego', 'Boccadoro', 'Quattropali', 'Stivaletti', 'Paternostro', 'Mezzaluna'];
  const ROM = n => { let o = ''; for (const [v, s] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { o += s; n -= v; } return o; };
  const uno = a => a[Math.floor(Math.random() * a.length)];

  // L = libreria permanente: { m: mondo, muro: [dogi], storie: {id:[esiti]}, morti: {}, volti: {}, rel: [], inc: [fatti], sec: {} }
  function eleggi(L) {
    const m = L.m, pr = L.muro.at(-1), f = m.f; let nome, tipo, fam = '', rf = {};
    if (f.gatdoge) { tipo = 'gat'; nome = 'Sardina'; delete f.gatdoge; rf._gat = 1; }
    else if (f.pudoge) { tipo = 'pul'; nome = 'Pulce'; delete f.pudoge; rf._pul = 1; }
    else if (f.bordoge) { tipo = 'bor'; nome = 'Bortolo'; delete f.bordoge; rf._bord = 1; }
    else { tipo = Math.random() < .5 ? 'm' : 'f'; do nome = uno(tipo === 'm' ? NM : NF); while (nome === pr?.base); fam = uno(CA); }
    m.dogi++; m.ord = (m.ord || 0) + 1; const q = L.muro.filter(x => x.base === nome).length + 1;
    if (m.r === null && m.ord > 1) m.anno += Math.floor(Math.random() * 2);
    m.r = { base: nome, nome: nome + (q > 1 ? ' ' + ROM(q) : '') + (fam ? ' ' + fam : ''), tipo, seme: Math.floor(Math.random() * 1e6), t: 0, da: m.anno, v: { a: 50, p: 50, z: 50, c: 50 }, f: rf, usa: {}, carta: null, prima: null, fine: null };
    m.st8 = {}; if (f.guerra) m.st8.guerra = 99; if (f.peste) m.st8.peste = 99;
    m.r.carta = L.muro.length ? (m.ord === 1 ? 'sec1' : rf._gat ? 'gac1' : rf._pul ? 'pu12' : rf._bord ? 'bo4' : 'nuo' + (1 + Math.floor(Math.random() * 4))) : 'ini1';
    if (['gac1', 'pu12', 'bo4'].includes(m.r.carta)) m.una[m.r.carta] = 1; return m.r;
  }
  function vale(L, k) {
    const m = L.m, r = m.r, c = K[k];
    for (const x of c.c) {
      let q; if (x === 'mai') return false; if (x === '1') { if (m.una[k]) return false; continue; } if (x[0] === 'w') continue;
      if (STAG.includes(x)) { if (STAG[m.st] !== x) return false; continue; }
      if (q = /^([apzctTd])([<>])(\d+)$/.exec(x)) { const v = { t: r.t, T: m.t, d: m.ord }[q[1]] ?? r.v[q[1]]; if (q[2] === '>' ? v <= +q[3] : v >= +q[3]) return false; continue; }
      if (q = /^(\w+)\+(\d+)$/.exec(x)) { if (m.f[q[1]] === undefined || m.anno - m.f[q[1]] < +q[2]) return false; continue; }
      if (x[0] === '!') { if (ha(m, x.slice(1))) return false; continue; } if (!ha(m, x)) return false;
    } return true;
  }
  const ha = (m, n) => (n[0] === '_' ? m.r.f[n] : m.f[n]) !== undefined;
  function pesca(L) {
    const m = L.m, r = m.r;
    const i = m.coda.findIndex(x => x[0] <= m.t && !(x[1] === 'rep1' && !r.f._pul)); if (i >= 0) return m.coda.splice(i, 1)[0][1];
    const cand = [], pesi = []; let tot = 0; const ult = m.ultW || [];
    for (const k in K) { const c = K[k]; if (!vale(L, k)) continue; const da = m.vis[k] === undefined ? 999 : m.t - m.vis[k]; if (da < 34) continue;
      let p = da === 999 ? 3 : 1; if (c.st) p *= c.c.includes('1') ? 3.2 : 1.6; else if (c.c.length) p *= 1.7; if (/[apzc][<>]\d/.test(c.c.join(' ')) && !c.st) p *= 2.2;
      if (c.st === 'patto' && c.c.includes('pri')) p *= 6; if (/^(ve5|co7|sp1\d|sp[3-9])$/.test(k)) p *= 2.4; if (k === 'n0') p *= 2; if (k === 'cv1') p *= 3; if (r.f._gat && /^gac/.test(k)) p *= 6; if (ult.includes(c.w)) p *= .22; cand.push(k); pesi.push(p); tot += p; }
    if (!cand.length) { let b = null; for (const k in K) if (!K[k].c.length && K[k].w && (b === null || (m.vis[k] ?? -1) < (m.vis[b] ?? -1))) b = k; return b; }
    let x = Math.random() * tot; for (let j = 0; j < cand.length; j++) if ((x -= pesi[j]) <= 0) return cand[j]; return cand.at(-1);
  }
  const asse = e => { const o = {}; for (const x of e) { const q = /^([apzc])([+-]\d+)$/.exec(x); if (q) o[q[1]] = +q[2]; } return o; };
  const morte = (k) => { const n = Math.floor(Math.random() * MORTI[k].length); return [k, n]; };

  // una scelta: destra = true/false. Restituisce { mossi, rel, storia, stato, salvo, fine, secolo }
  function scegli(L, destra) {
    const m = L.m, r = m.r, c = K[r.carta], ef = destra ? c.eb : c.ea, out = { mossi: {} }; let poi = null, morto = null;
    r.prima = L.rel.includes('merletto') && !r.usa.merletto && !/[§^=*]/.test(ef.map(x => x[0]).join('')) ? JSON.stringify({ ...m, r: { ...r, prima: null } }) : null;
    m.una[r.carta] = 1; m.vis[r.carta] = m.t; m.ultW = [...(m.ultW || []), c.w].slice(-3); L.volti[c.w] = 1; L.viste[r.carta] = 1;
    const muovi = (k, d) => { const pre = r.v[k]; r.v[k] = Math.max(0, Math.min(100, pre + d)); out.mossi[k] = (out.mossi[k] || 0) + r.v[k] - pre; };
    for (const x of ef) { let q;
      if (q = /^([apzc])([+-]\d+)$/.exec(x)) muovi(q[1], +q[2]);
      else if (q = /^>>(\d+):(\w+)$/.exec(x)) m.coda.push([m.t + +q[1], q[2]]);
      else if (x[0] === '>') poi = uno(x.slice(1).split('/'));
      else if (x[0] === '+') { if (x[1] === '_') r.f[x.slice(1)] = 1; else if (m.f[x.slice(1)] === undefined) m.f[x.slice(1)] = m.anno; }
      else if (x[0] === '-') { delete m.f[x.slice(1)]; delete r.f[x.slice(1)]; }
      else if (x.startsWith('~-')) { delete m.st8[x.slice(2)]; }
      else if (x[0] === '~') { const s = x.slice(1); m.st8[s] = STATI[s][3] ? m.t + STATI[s][3] : 1e9; out.stato = s; }
      else if (x[0] === '*') { const s = x.slice(1); if (!L.rel.includes(s)) { L.rel.push(s); out.rel = s; } }
      else if (x[0] === '=') { const [s, e] = x.slice(1).split(':'); const l = L.storie[s] ||= []; out.storia = [s, e, !l.includes(e)]; if (!l.includes(e)) l.push(e); r.st = [...(r.st || []), e]; }
      else if (x[0] === '§') morto = x.slice(1);
      else if (x[0] === '^') out.secolo = x.slice(1); }
    if (morto === 'veleno' && L.rel.includes('antidoto')) { morto = null; out.salvo = 'antidoto'; }
    if (out.secolo) { const s = out.secolo; L.sec[s] = (L.sec[s] || 0) + 1; const st = s === 'repubblica' ? 'pulce' : 'patto', l = L.storie[st] ||= [], e = SECOLI[s][0]; if (!l.includes(e)) l.push(e); chiudi(L, ['^' + s, 0]); return out; }
    if (!FUORI.test(r.carta)) { m.t++; r.t++; m.st = (m.st + 1) % 4; if (m.st === 0) m.anno++; muovi('a', MAREA[m.st]);
      for (const s in m.st8) { if (m.st8[s] <= m.t || (s === 'carnevale' && m.st === 1)) { delete m.st8[s]; continue; } for (const k in STATI[s][2]) muovi(k, STATI[s][2][k]); } }
    // salvagenti
    const salva = (k, val, id) => { if (r.v[k] === val && L.rel.includes(id) && !r.usa[id]) { r.usa[id] = 1; r.v[k] = val ? 72 : 28; out.salvo = id; } };
    salva('a', 0, 'perla'); salva('a', 100, 'perla'); salva('p', 0, 'pane'); salva('z', 0, 'forziere'); salva('c', 0, 'chiave'); salva('c', 100, 'chiave');
    if (!morto) for (const [k] of ASSI) { if (r.v[k] <= 0) { morto = k + 0; break; } if (r.v[k] >= 100) { morto = k + 1; break; } }
    if (!morto && !poi && r.t > 56 && Math.random() < (r.t - 56) * .012) morto = 'vecchiaia';
    if (morto) { if (poi && K[poi].st && !/^(n|rd|gac|rep)\d/.test(poi)) m.coda.push([m.t + 3, poi]); /* la storia riprende col prossimo doge */ const f = morte(morto); chiudi(L, f); out.fine = f; return out; }
    r.carta = poi || pesca(L); m.vis[r.carta] = m.t; if (K[r.carta].c.includes('1')) m.una[r.carta] = 1; return out;
  }
  const chiaveMorte = f => f[0] + '.' + f[1];
  function chiudi(L, f) {
    const m = L.m, r = m.r; r.fine = f; r.prima = null; const s = f[0][0] === '^', M = s ? null : MORTI[f[0]][f[1]];
    let sop = s ? 'dell\'Anello' : M[3]; if (f[0] === '^repubblica') sop = 'Senza Corno'; if (sop.includes(', o ')) sop = sop.split(', o ')[r.tipo === 'f' || r.tipo === 'pul' ? 1 : 0];
    L.muro.push({ base: r.base, nome: r.nome, sop, tipo: r.tipo, seme: r.seme, da: r.da, a: m.anno, t: r.t, f: chiaveMorte(f), sec: m.n }); if (!s) L.morti[chiaveMorte(f)] = 1; else m.finito = f[0].slice(1);
    m.coda = m.coda.filter(x => !/^gac|^rep/.test(x[1])); if (L.muro.length > 400) L.muro.shift();
  }
  function prossimo(L) { if (L.m.finito) { L.m = nuovoSecolo(L.m, L.m.n + 1); L.m.dogi = L.muro.length; } else L.m.r = null; return eleggi(L); }
  function indietro(L) { const r = L.m.r; if (!r?.prima) return false; const t = JSON.parse(r.prima); t.r.usa.merletto = 1; L.m = t; return true; }
  const durata = t => { const a = Math.floor(t / 4), s = t % 4, S = ['', 'una stagione', 'due stagioni', 'tre stagioni'][s]; return a ? (a === 1 ? 'un anno' : a + ' anni') + (s ? ' e ' + S : '') : S || 'un pomeriggio'; };
  const causa = x => { const [k, n] = x.f.split('.'); return k[0] === '^' ? 'con l\'anello al dito' : MORTI[k][n]?.[2] || ''; };
  function testo(L, k = L.m.r.carta) { const p = L.muro.at(-1), x = K[k]; return x.t.replace('{prec}', p?.nome || 'chi c\'era prima').replace('{causa}', p ? causa(p) : '').replace('{anni}', p ? durata(p.t) : '').replace('{n}', Math.max(2, L.muro.length)); }
  const inizio = () => { const L = { m: null, muro: [], storie: {}, morti: {}, volti: {}, viste: {}, rel: [], inc: [], sec: {} }; L.m = nuovoSecolo(null, 1); return L; };
  const totMorti = Object.values(MORTI).reduce((a, b) => a + b.length, 0);
  return { ASSI, STAGN, RELIQUIE, STATI, MORTI, SECOLI, STORIE, K, inizio, eleggi, scegli, prossimo, indietro, testo, asse, durata, causa, vale, ha, totMorti };
})();
if (typeof module !== 'undefined') module.exports = DOGE;
