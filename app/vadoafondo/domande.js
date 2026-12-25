// Le domande: liste (argomenti, Paesi, comuni) e parole del dizionario. DOM.scegli(...) dà una domanda pronta con .prova(testo) e .esempi()
const DOM = (() => {
  const { piatto, mischia, uno, impronta, distanza } = B;
  const METRI = [100, 250, 450, 700, 850, 1000], FASCE = ['A pelo d\'acqua', 'Acqua bassa', 'Al largo', 'In profondità', 'Nell\'abisso', 'Perla nera'];
  const GRUPPI = { natura: 'Natura', tavola: 'A tavola', casa: 'Cose e mestieri', mondo: 'Mondo', sapere: 'Cultura', svago: 'Cinema, musica, giochi', giorno: 'Vita di ogni giorno', parole: 'Parole italiane' };
  const ARTI = /^(il|lo|la|l|i|gli|le|un|uno|una|the|dei|degli|delle|del|della|dell) (?=.)/, SIGLE = new Set('bmw dr mg ds byd gmc tvr nsu pc cp n21 dkny msgm gcds dc cmp ea7 kfc csi er ncis u2 rem bts pfm bmx mma f1 gta fifa pes wwe pubg nba 2k ii iii iv xx omd mgmt nwa bb zz dj abc tv dvd cd uv pvc mdf sla hiv aids sars mers sup trx lp jw lu qq vk aol msn icq vlc imdb spid io'.split(' '));
  const PICCOLE = new Set('di da de del nella nello della delle dei degli dell d e il lo la le gli i in a al alla alle con su per un una of the and y van von der den ter nel sul che non'.split(' '));
  const titolo = t => t.split(' ').map((w, i) => SIGLE.has(w) ? w.toUpperCase() : i && PICCOLE.has(w) ? w : w.replace(/^([^\p{L}]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase()).replace(/(['-])(\p{L})(?=\p{L}\p{L})/gu, (m, a, b) => a + b.toUpperCase()))  .join(' ').replace('Dicaprio', 'DiCaprio').replace(/^(.+) IO /, '$1 Io ').replace(/^IO /, 'Io ').replace(/\bMc(\p{L})/gu, (m, a) => 'Mc' + a.toUpperCase()).replace(/([&.])(\p{L})(?=$|[ .&])/gu, (m, a, b) => a + b.toUpperCase()).replace(/^(D|L|O|Dell|Nell|All|C)'(\p{L})/u, (m, a, b) => a + "'" + b.toUpperCase());
  const prima = t => t[0].toUpperCase() + t.slice(1), taglia = { L: 'la' };
  const mostra = (t, segni) => t !== t.toLowerCase() ? t : segni.includes('P') ? titolo(t).replace(/ (d[aei]l?|dell[ao]|dalla|lo|la) (?=\p{L})/gu, (m, a) => ' ' + a[0].toUpperCase() + a.slice(1) + ' ') : segni.includes('N') ? titolo(t) : prima(t);
  const LET = { a: 'la A', b: 'la B', c: 'la C', d: 'la D', e: 'la E', f: 'la F', g: 'la G', h: 'la H', i: 'la I', l: 'la L', m: 'la M', n: 'la N', o: 'la O', p: 'la P', q: 'la Q', r: 'la R', s: 'la S', t: 'la T', u: 'la U', v: 'la V', z: 'la Z', j: 'la J', k: 'la K', w: 'la W', x: 'la X', y: 'la Y' };
  /* ---------- liste ---------- */
  const mem = new Map();
  const dentro = a => a[5].flatMap((s, f) => s ? s.split(',').map(x => { const al = x.split('='); return { n: mostra(al[0], a[4]), al: al.map(piatto), f }; }) : []);
  // liste che ne contengono altre: un tonno è anche un animale, uno spritz anche una bevanda. Fuori i nomi che lì non valgono
  const UNISCI = { animali: [['insetti', 'uccelli', 'pesci', 'sotto-mare'], /^(pesce|plancton)$/], 'sotto-mare': [['pesci'], /^(pesce rosso|carpa.*|trota.*|luccio|tinca|persico.*|pesce persico|pesce gatto|siluro|cavedano|barbo|salmerino|coregone|lavarello|alborella|triotto|scardola|guppy|discus|neon|piranha|pangasio|tilapia|black bass|temolo|scazzone|lucioperca|sandra|betta.*|pesce combattente|scalare|savetta|vairone|arapaima|gambusia|platy|persico trota|persico reale|abramide|cobite|persico sole)$/], 'cosa-vola': [['uccelli', 'insetti'], /^(pinguino|struzzo|emu|casuario|nandu|kiwi|kakapo|formica.*|pulce|pidocchio|insetto stecco|bruco|scarafaggio|forbicina|cimice dei letti|pesciolino d argento|dodo|ragno.*|baco da seta|processionaria|termite|dorifora|punteruolo.*)$/], bevande: [['cocktail', 'vini'], /^$/] };
  function leggi(a) {
    if (mem.has(a[0])) return mem.get(a[0]); const via = ((window.TOGLI || {})[a[0]] || '').split(','), v = dentro(a).filter(x => !via.includes(x.al[0])), k = new Map(v.flatMap(x => x.al.map(z => [z, x]))), nuove = (window.AGGIUNTE || {})[a[0]];
    for (const x of v) x.veri = x.al.length; if (nuove) for (const x of nuove.split(',')) { const [t, f] = x.split('@'), al = t.split('='), c = k.get(piatto(al[0])) || (f ? null : al.map(q => k.get(piatto(q))).find(Boolean)); if (c) { c.al.push(...al.map(piatto)); if (f) c.f = +f; } else { const z = { n: mostra(al[0], a[4]), al: al.map(piatto), f: +(f ?? 3), veri: 1 }; v.push(z); z.al.forEach(q => k.set(q, z)); } }
    for (const x of ((window.RIMESSE || {})[a[0]] || '').split(',').filter(Boolean)) { const [t, f] = x.split('@'), al = t.split('=').map(piatto), c = k.get(al[0]); if (c) { c.f = +f; c.al.push(...al.slice(1)); } }
    const u = UNISCI[a[0]]; if (u) for (const id of u[0]) for (const x of leggi(ARGOMENTI.find(z => z[0] === id))) if (!x.al.some(z => k.has(z)) && !u[1].test(x.al[0])) { const z = { ...x, f: Math.min(4, x.f + 1) }; v.push(z); z.al.forEach(q => k.set(q, z)); }
    mem.set(a[0], v); return v;
  }
  // la radice di una parola, senza la desinenza: fico e fichi, ciliegia e ciliege, orologio e orologi
  const radice = t => t.split(' ').map(w => w.length < 3 ? w : w.replace(/(.)\1+/g, '$1').replace(/(?:h?i?[aeou]|h?i)$/, '')).join(' '), GENERICI = new Set(['natura', 'tavola', 'casa', 'giorno']);
  const TROPPO = /^(pesce|torta|pasta|pane|vino|cane|gatto|insetto|albero|fiore|frutto|carta|cosa|uccello|animale|crema|colla|porta|casa|salsa|latte di|succo di|olio di|cassa|tavolo da|scarpe|scarpe da|gioco|campo|mani|mano|una|uno|non|sono|avere|paura|paura di|fare|roba|formaggio|salame|punto|testa|borsa)$/;
  const PREFISSI = { laghi: /^(lago|laghi) (di |del |della |d |dell )?/, monti: /^(monte|monti|pizzo|vulcano|cima|massiccio|catena) (di |del |della |dell |degli )?/, fiumi: /^(fiume|rio) /, 'fiumi-ita': /^(fiume|torrente) /, isole: /^(isola|isole|isolotto) (di |del |della |d |dell |delle )?/, lingue: /^(lingua|dialetto) /, elementi: /^elemento /, imperatori: /^(imperatore|re) / }, COGNOMI = new Set(['pittori', 'scrittori', 'musicisti', 'filosofi']);
  function lista(d, voci, segni = '') { // d = { id, q, g, l }
    const M = new Map(), solo = k => k.replace(/ /g, ''); for (const v of voci) for (const k of v.al) { for (const z of [k, k.replace(ARTI, ''), solo(k)]) if (z && !M.has(z)) M.set(z, v); }
    if (segni.includes('P')) { const c = new Map(); for (const v of voci) { const w = v.al[0].split(' '); if (w.length > 1) { const u = w.at(-1); if (u.length > 3) c.set(u, c.has(u) ? null : v); } } for (const [k, v] of c) if (v && !M.has(k)) M.set(k, v); }
    const comuni = GENERICI.has(d.g) && !/^nomi-/.test(d.id), Q = new Map(); // solo per i nomi comuni: singolari, plurali, e la prima parola quando ne basta una
    if (comuni) { const metti = (k, v) => Q.set(k, Q.has(k) && Q.get(k) !== v ? null : v), tutte = voci.flatMap(v => v.al.map(k => [k, v])); for (const [k, v] of tutte) if (radice(k).length > 1) metti(radice(k), v); const capo = new Map(); for (const [k, v] of tutte) if (k.includes(' ')) { const u = k.split(' ')[0]; if (u.length > 3) capo.set(u, capo.has(u) && capo.get(u) !== v ? null : v); } for (const [k, v] of capo) if (v && !M.has(k) && !TROPPO.test(k)) M.set(k, v.f > 2 ? { ...v, f: 2 } : v); }
    if (!voci.some(v => v.f === 5)) { const l = voci.filter(v => v.f === 4).sort((a, b) => impronta(d.id + a.n) - impronta(d.id + b.n)).slice(0, voci.length > 60 ? 2 : 1); voci = voci.map(v => l.includes(v) ? { ...v, f: 5 } : v); for (const m of [M, Q]) for (const [k, v] of m) { const i = l.indexOf(v); if (i >= 0) m.set(k, voci.find(z => z.f === 5 && z.n === v.n)); } }
    const chiavi = [...M.keys()];
    // si mostra quello che è stato scritto, se è un altro nome della stessa cosa; k dice quando due risposte sono la stessa
    function prova(t) { const v = trova(t); if (!v) return vicina(t); const q = piatto(t).replace(ARTI, ''), i = v.al.indexOf(q); return i > 0 && v.n.toLowerCase() !== q && q.length > 3 && !/[&.]/.test(t) ? { ...v, n: mostra(t.trim().toLowerCase().replace(/’/g, "'").replace(/^(il|lo|la|i|gli|le|un|uno|una) (?=.)|^(l|un)'(?=.)/, ''), segni), k: d.g === 'giorno' && i >= v.veri ? radice(q) : v.al[0] } : { ...v, k: v.al[0] }; }
    // quasi giusta: non si accetta da sola, si propone («Volevi dire…?»). Una lettera di scarto, due nelle parole lunghe
    function vicina(t) {
      const q = piatto(t).replace(ARTI, ''), max = scarto(q); if (!max) return null; let m = 99, r = null, c = '';
      for (const k of chiavi) { if (k.length < 4 || Math.abs(k.length - q.length) > max) continue; const e = distanza(q, k, max); if (e > max) continue; const v = M.get(k); if (!v.al.some(z => z === k || z.replace(ARTI, '') === k || solo(z) === k) && (k.length < 6 || !(' ' + piatto(v.n) + ' ').includes(' ' + k + ' '))) continue; const p = peso(q, k, e) + v.f; if (p < m) { m = p; r = v; c = k; } }
      if (!r) return null; const n = r.al.indexOf(c) > 0 ? mostra(c, segni) : r.n; return { forse: n, k: r.al[0] };
    }
    function trova(t) {
      let q = piatto(t); if (!q) return null; if (M.has(q)) return M.get(q); q = q.replace(ARTI, ''); if (M.has(q)) return M.get(q); const u = solo(q); if (M.has(u)) return M.get(u);
      if (comuni) { const v = Q.get(radice(q)); if (v) return v; }
      const pre = PREFISSI[d.id]; if (pre) { const z = q.replace(pre, ''); if (z !== q && z.length > 1) { const v = trova(z); if (v) return v; } }
      if (COGNOMI.has(d.id) && q.includes(' ')) { const w = q.split(' '); for (const z of [w.slice(-2).join(' '), w.at(-1)]) if (z !== q && z.length > 3 && M.has(z)) return M.get(z); } // Alessandro Manzoni vale Manzoni
      if (d.id === 'monete' && q.includes(' ')) { const z = q.split(' ')[0]; if (z.length > 3 && M.has(z)) return M.get(z); } // dollaro canadese vale dollaro
      if (comuni && q.length > 3) for (const f of 'aeiou') { const z = q.slice(0, -1) + f; if (M.has(z)) return M.get(z); }
      if (comuni && q.includes(' ')) { const w = q.split(' '); for (let i = w.length - 1; i > 0; i--) { const z = w.slice(0, i).join(' '); if (z.length < 3 || TROPPO.test(z)) continue; const v = M.get(z) || Q.get(radice(z)); if (v) return v; } }
      if (comuni && (d.g === 'giorno' || d.g === 'casa')) { let r = null, l = 3; for (const k of chiavi) if (k.length > l && (' ' + q + ' ').includes(' ' + k + ' ')) { l = k.length; r = M.get(k); } if (r) return r; }
      return null;
    }
    return { ...d, quante: voci.length, prova, esempi: () => [5, 4, 3, 2].flatMap(f => mischia(voci.filter(v => v.f === f)).slice(0, f === 5 ? 1 : 2)) };
  }
  /* ---------- dizionario ---------- */
  let W = null, F; const BRUTTE = /^(puttan|troi[ae]$|cazz|merd|stronz|culat|fott|negr[oiae]$|froc|mignott|zoccol|bocchin|sborr|figa|fica$|minchi|coglion|scopa[rtv]|stupr|incul)/;
  // quante lettere si possono sbagliare; una parola corta che esiste davvero (pane) non è un errore di battitura (cane)
  const scarto = q => { const n = q.replace(/ /g, '').length; if (n < 4) return 0; apri(); const vera = cerca(q) >= 0; return n < 7 ? (vera ? 0 : 1) : vera ? 1 : 2; };
  const una = t => t.replace(/(.)\1+/g, '$1'), peso = (q, k, e) => e * 10 + (k[0] === q[0] ? 0 : 4) + (una(k) === una(q) ? -7 : 0); // le doppie sono l'errore più comune
  function vicinaW(w, ok) { // solo fra le parole con la stessa iniziale, che stanno tutte in fila
    const max = scarto(w); if (!max) return null; let a = 0, b = W.length; while (a < b) { const h = a + b >> 1; W[h] < w[0] ? a = h + 1 : b = h; } let m = 99, r = -1;
    for (let i = a; i < W.length && W[i][0] === w[0]; i++) { const k = W[i], l = k.length - w.length; if (l > max || l < -max || !ok(k)) continue; const e = distanza(w, k, max); if (e > max) continue; const p = peso(w, k, e) + F[i]; if (p < m && !BRUTTE.test(k)) { m = p; r = i; } } return r < 0 ? null : { forse: prima(W[r]), k: W[r] };
  }
  const V36 = c => { const n = c.charCodeAt(0); return n < 58 ? n - 48 : n - 87; };
  function apri() { if (W) return; const s = PAROLE, n = s.length; W = []; F = []; let i = 0, p = ''; while (i < n) { const k = V36(s[i++]); let j = i; while (s.charCodeAt(j) > 57) j++; p = p.slice(0, k) + s.slice(i, j); W.push(p); F.push(s.charCodeAt(j) - 48); i = j + 1; } }
  const cerca = w => { let a = 0, b = W.length - 1; while (a <= b) { const m = a + b >> 1; if (W[m] === w) return m; if (W[m] < w) a = m + 1; else b = m - 1; } return -1; };
  const fascia = i => F[i] < 5 ? F[i] : impronta(W[i]) % 7 ? 4 : 5;
  function parola(d) {
    return { ...d, parola: 1, prova(t) { apri(); const w = piatto(t).replace(/ /g, ''); if (!w) return null; const i = cerca(w); if (i < 0) return vicinaW(w, d.ok) || { no: 'Non è nel mio dizionario' }; if (!d.ok(w)) return { no: 'Non rispetta la domanda' }; return { n: prima(piatto(t) === t.trim().toLowerCase() ? w : t.trim().toLowerCase()), al: [w], k: w, f: fascia(i) }; },
      esempi() { apri(); const c = [[], [], [], [], [], []], da = Math.floor(Math.random() * W.length), VERBI = /(er|ir|ar)[aeoi]$|(ss|r|v)(i|e|ero|imo|iamo|ate|ete|ite)$|mo$|(cele|mene|tene)$/;
        for (const pulito of [1, 0]) { for (let k = 0; k < W.length; k++) { const i = (da + k * 7919) % W.length, w = W[i], f = F[i]; if (f > 1 && f < 5 && c[f].length < 3 && d.ok(w) && !BRUTTE.test(w) && (!pulito || !VERBI.test(w)) && !c[f].some(v => v.al[0] === w)) { c[f].push({ n: prima(w), al: [w], f }); if (c[2].length + c[3].length + c[4].length > 8) break; } } if (c[2].length + c[3].length + c[4].length > 3) break; }
        return [...c[4].slice(0, 2), ...c[3].slice(0, 3), ...c[2].slice(0, 2)]; } };
  }
  const conta = (w, l) => w.split(l).length - 1, VOC = /[aeiou]/g, giro = w => [...w].reverse().join('');
  const PAR = [];
  const pa = (id, q, l, ok) => PAR.push({ id: 'p' + id, q, g: 'parole', l, ok });
  for (const [x, l] of Object.entries({ gn: 2, sci: 1, zu: 2, qu: 1, psi: 2, str: 1, gl: 2, pn: 3, tras: 1, sbr: 2, spi: 1, ro: 1, ba: 1, za: 2, ch: 1, gh: 2, vu: 3, ub: 3, ip: 2, eu: 3, cia: 1, squ: 2, pre: 1, tele: 1, auto: 1, anti: 1, bis: 2, tri: 1, foto: 2, cion: 3, sma: 2, fru: 2, zi: 2, lu: 1, no: 1, um: 2, ot: 2, ie: 3, af: 2, og: 2 })) pa('in-' + x, `Una parola che inizia con «${x}»`, l, w => w.startsWith(x) && w.length > x.length + 1);
  for (const [x, l] of Object.entries({ zione: 1, aggio: 1, ista: 1, mente: 1, evole: 2, ardo: 2, iere: 1, tore: 1, ezza: 1, anza: 2, otto: 1, ello: 1, ina: 1, acchio: 3, ume: 2, estre: 3, erba: 3, izio: 2, orso: 2, ancia: 2, ossa: 2, eria: 1, ale: 1, ura: 1, etto: 1, ozzo: 2, uffa: 3, agna: 2, iglio: 2, isma: 3, ologo: 2, logia: 2, metro: 2, fero: 3, cida: 2, crazia: 3, uno: 2, oio: 2, aio: 1, ie: 1, asi: 3, tu: 3 })) pa('fi-' + x, `Una parola che finisce in «-${x}»`, l, w => w.endsWith(x) && w.length > x.length);
  for (const [x, l] of Object.entries({ cq: 2, zz: 1, mb: 1, nz: 1, gli: 1, tt: 1, bb: 1, sg: 2, sf: 1, dr: 1, uo: 1, ae: 2, oo: 3, ii: 3, tl: 3, pt: 3, gm: 3, bs: 3, nf: 2, scia: 2, ghi: 1, vv: 2, ff: 1, sm: 1, eo: 1 })) pa('co-' + x, `Una parola che contiene «${x}», ma non all'inizio`, l, w => w.indexOf(x, 1) > 0);
  for (const [x, l] of Object.entries({ gatto: 3, mare: 2, sale: 2, oro: 1, ape: 1, oca: 2, orto: 2, arte: 1, remo: 2, uovo: 3, rosa: 2, vino: 2, casa: 2, cane: 2, sole: 2, pane: 3, topo: 3, riso: 2, mano: 2, neve: 3, amo: 1, tre: 1, sei: 2, otto: 2, uno: 2, mille: 3, cento: 2, luna: 3, lato: 1, passo: 2, porta: 2, vento: 2, ala: 1, dente: 2, collo: 2, letto: 2, pera: 2, mela: 3, lana: 2, sera: 2, toro: 3, ramo: 2 })) pa('na-' + x, `Una parola che ne nasconde un'altra: «${x}»`, l, w => w.length > x.length + 1 && w.includes(x) && w !== x);
  for (const l of 'abcdefgilmnoprstuvz') { const a = l === 's' || l === 'p' || l === 'c' ? 1 : 2; for (const n of [4, 5, 7, 9]) pa(`l${n}-${l}`, `Una parola di ${n} lettere che inizia con ${LET[l]}`, Math.min(3, a + (n === 9 ? 1 : 0) + ('uz'.includes(l) ? 1 : 0)), w => w[0] === l && w.length === n); }
  for (const l of 'zvgbdcp') pa('tr-' + l, `Una parola con almeno tre volte ${LET[l]}`, l === 'c' || l === 'p' ? 2 : 3, w => conta(w, l) > 2);
  for (const l of 'rsltnm') pa('qu-' + l, `Una parola con almeno quattro volte ${LET[l]}`, 3, w => conta(w, l) > 3);
  for (const l of 'aeiou') { pa('so-' + l, `Una parola di almeno ${l === 'u' ? 4 : 6} lettere che ha solo ${LET[l].slice(3)} come vocale`, l === 'u' ? 3 : 2, w => w.length >= (l === 'u' ? 4 : 6) && (w.match(VOC) || []).every(v => v === l) && w.includes(l)); if (l !== 'u') pa('sz-' + l, `Una parola di almeno 9 lettere senza ${LET[l]}`, l === 'a' ? 1 : 2, w => w.length > 8 && !w.includes(l)); }
  pa('cinque', 'Una parola che contiene tutte e cinque le vocali', 2, w => [...'aeiou'].every(v => w.includes(v)));
  pa('cinqueu', 'Una parola con tutte e cinque le vocali, una volta sola ciascuna', 3, w => [...'aeiou'].every(v => conta(w, v) === 1));
  pa('palin', 'Una parola palindroma, cioè uguale letta al contrario', 3, w => w.length > 2 && w === giro(w));
  pa('uguali', 'Una parola che inizia e finisce con la stessa lettera, di almeno 5 lettere', 1, w => w.length > 4 && w[0] === w.at(-1));
  pa('conso', 'Una parola che finisce con una consonante, di almeno 4 lettere', 2, w => w.length > 3 && !/[aeiou]$/.test(w));
  pa('tredoppie', 'Una parola con due doppie', 2, w => (w.match(/([a-z])\1/g) || []).length > 1);
  pa('tredop3', 'Una parola con tre doppie', 3, w => (w.match(/([a-z])\1/g) || []).length > 2);
  pa('lunga', 'Una parola di almeno 15 lettere', 2, w => w.length > 14); pa('lunga12', 'Una parola di almeno 12 lettere', 1, w => w.length > 11);
  pa('due', 'Una parola di sole tre lettere', 1, w => w.length === 3); pa('gira', 'Una parola che letta al contrario ne dà un\'altra', 3, w => { const g = giro(w); return w.length > 2 && g !== w && cerca(g) >= 0; });
  pa('trevoc', 'Una parola con tre vocali di fila', 1, w => /[aeiou]{3}/.test(w)); pa('quattrovoc', 'Una parola con quattro vocali di fila', 3, w => /[aeiou]{4}/.test(w)); pa('senzadop', 'Una parola di almeno 10 lettere, tutte diverse', 3, w => w.length > 9 && new Set(w).size === w.length);
  pa('jkwxy', 'Una parola con una di queste lettere: J, K, W, X, Y', 2, w => /[jkwxy]/.test(w));
  /* ---------- Paesi e comuni ---------- */
  const paese = p => { const a = p[0].split('='); return { n: a[0], al: a.map(piatto), f: p[3] }; }, capit = p => ({ n: p[1], al: [piatto(p[1])], f: p[4] });
  const DI = { Africa: 'dell\'Africa', Asia: 'dell\'Asia', Europa: 'dell\'Europa', America: 'dell\'America (Nord, Centro o Sud)', Oceania: 'dell\'Oceania' };
  const REG = { "Valle d'Aosta/Vallée d'Aoste": "Valle d'Aosta", 'Trentino-Alto Adige/Südtirol': 'Trentino-Alto Adige' }, IN = r => r === 'Marche' ? 'nelle Marche' : r === 'Lazio' ? 'nel Lazio' : r === 'Molise' ? 'nel Molise' : 'in ' + r;
  let CO = null; const comuni = () => CO ||= COMUNI.map(([r, s]) => [r, s.split(';').map(x => { const n = x.slice(0, -1); return { n: n.split('/')[0], al: n.split('/').map(piatto), f: +x.at(-1) }; })]); const tutti = () => comuni().flatMap(c => c[1]);
  const CON = 'Italia|Francia|Germania|Russia|Cina|Brasile|Austria|Svizzera|Turchia|Ungheria|Serbia|Iran|India|Arabia Saudita|Algeria|Libia|Egitto|Etiopia|Kenya|Sudan|Ciad|Niger|Mali|Sudafrica|Tanzania|Zambia|Argentina|Bolivia|Perù|Colombia|Thailandia|Polonia|Romania|Ucraina|Afghanistan'.split('|');
  const ART = { Italia: 'l\'Italia', Francia: 'la Francia', Germania: 'la Germania', Russia: 'la Russia', Cina: 'la Cina', Brasile: 'il Brasile', Austria: 'l\'Austria', Svizzera: 'la Svizzera', Turchia: 'la Turchia', Ungheria: 'l\'Ungheria', Serbia: 'la Serbia', Iran: 'l\'Iran', India: 'l\'India', 'Arabia Saudita': 'l\'Arabia Saudita', Algeria: 'l\'Algeria', Libia: 'la Libia', Egitto: 'l\'Egitto', Etiopia: 'l\'Etiopia', Kenya: 'il Kenya', Sudan: 'il Sudan', Ciad: 'il Ciad', Niger: 'il Niger', Mali: 'il Mali', Sudafrica: 'il Sudafrica', Tanzania: 'la Tanzania', Zambia: 'lo Zambia', Argentina: 'l\'Argentina', Bolivia: 'la Bolivia', 'Perù': 'il Perù', Colombia: 'la Colombia', Thailandia: 'la Thailandia', Polonia: 'la Polonia', Romania: 'la Romania', Ucraina: 'l\'Ucraina', Afghanistan: 'l\'Afghanistan' };
  const ELE = []; // { id, q, g, l, fa() }
  const el = (id, q, g, l, fa) => ELE.push({ id, q, g, l, fa });
  for (const a of ARGOMENTI) {
    el(a[0], a[1], a[2], a[3], () => lista({ id: a[0], q: a[1], g: a[2], l: a[3] }, leggi(a), a[4]));
    if (a[4].includes('L')) { const c = {}; for (const v of a[5].flatMap((s, f) => s ? s.split(',').map(x => [piatto(x.split('=')[0])[0], f]) : [])) (c[v[0]] ||= []).push(v[1]); for (const l in c) if (LET[l] && c[l].length > 11 && c[l].filter(f => f < 2).length > 1) { const id = a[0] + '-' + l, q = `${a[1]} che inizia con ${LET[l]}`; el(id, q, a[2], Math.min(3, a[3] + (c[l].filter(f => f < 2).length < 4 ? 1 : 0)), () => lista({ id, q, g: a[2], l: a[3] }, leggi(a).filter(v => v.al[0][0] === l), a[4])); ELE.at(-1).let = 1; } }
  }
  const st = (id, q, l, f, che = paese) => { const v = STATI.filter(f); if (v.length > 4) el(id, q, 'mondo', l, () => lista({ id, q, g: 'mondo', l }, v.map(che))); };
  el('stati', 'Un Paese del mondo', 'mondo', 1, () => lista({ id: 'stati', q: 'Un Paese del mondo', g: 'mondo', l: 1 }, STATI.map(paese))); el('capi', 'Una capitale del mondo', 'mondo', 1, () => lista({ id: 'capi', q: 'Una capitale del mondo', g: 'mondo', l: 1 }, STATI.map(capit)));
  for (const c in DI) { st('st-' + c, 'Un Paese ' + DI[c], c === 'Oceania' ? 3 : 1, p => p[2] === c); if (c !== 'Oceania') st('ca-' + c, 'Una capitale ' + DI[c], 2, p => p[2] === c, capit); }
  for (const c of CON) st('cf-' + c, `Un Paese che confina con ${ART[c]}`, ['Italia', 'Francia', 'Germania'].includes(c) ? 1 : 2, p => p[6].includes(c));
  for (const l of 'abcegilmnpst') { st('sl-' + l, `Un Paese del mondo che inizia con ${LET[l]}`, 2, p => piatto(p[0])[0] === l); st('cl-' + l, `Una capitale del mondo che inizia con ${LET[l]}`, 3, p => piatto(p[1])[0] === l, capit); }
  st('senzaconfini', 'Un Paese che non confina con nessuno via terra', 2, p => !p[6].length); st('grandi', 'Un Paese con più di 50 milioni di abitanti', 1, p => p[5] > 5e7); st('piccoli', 'Un Paese con meno di un milione di abitanti', 3, p => p[5] < 1e6); st('stan', 'Un Paese che finisce in «-stan»', 2, p => /stan$/.test(p[0].split('=')[0])); st('ia', 'Un Paese che finisce in «-ia»', 1, p => /ia$/.test(p[0].split('=')[0])); st('dueparole', 'Un Paese con il nome di almeno due parole', 2, p => / /.test(p[0].split('=')[0]));
  const cm = (id, q, l, f) => el(id, q, 'mondo', l, () => lista({ id, q, g: 'mondo', l }, tutti().filter(f)));
  COMUNI.forEach(([r], i) => { const n = REG[r] || r, q = `Un comune ${IN(n)}`; el('re-' + i, q, 'mondo', ['Abruzzo', 'Lombardia', 'Lazio', 'Sicilia', 'Campania', 'Toscana', 'Puglia'].includes(n) ? 1 : 2, () => lista({ id: 're-' + i, q, g: 'mondo', l: 2 }, comuni()[i][1])); });
  for (const l of 'abcfglmnoprstvz') cm('co-' + l, `Un comune italiano che inizia con ${LET[l]}`, 2, v => v.al[0][0] === l);
  cm('san', 'Un comune italiano con un santo o una santa nel nome', 2, v => /^(san|santa|sant|santo|santi) /.test(v.al[0])); cm('monte', 'Un comune italiano che ha «monte» nel nome', 2, v => /monte/.test(v.al[0])); cm('castel', 'Un comune italiano che ha «castel» nel nome', 2, v => /castel/.test(v.al[0])); cm('ate', 'Un comune italiano che finisce in «-ate»', 3, v => /ate$/.test(v.al[0])); cm('ago', 'Un comune italiano che finisce in «-ago»', 3, v => /ago$/.test(v.al[0])); cm('ano', 'Un comune italiano che finisce in «-ano»', 2, v => /ano$/.test(v.al[0])); cm('corto', 'Un comune italiano di quattro o cinque lettere', 2, v => /^[a-z]{4,5}$/.test(v.al[0])); cm('mare', 'Un comune italiano che ha «mare», «marina» o «lago» nel nome', 2, v => /\b(mare|marina|marittima|lago)\b/.test(v.al[0])); cm('terme', 'Un comune italiano che ha «terme» o «bagni» nel nome', 3, v => /\b(terme|bagni|bagno)\b/.test(v.al[0])); cm('acqua', 'Un comune italiano che ha «acqua», «fonte» o «ponte» nel nome', 3, v => /(acqua|fonte|ponte)/.test(v.al[0]));
  for (const p of PAR) ELE.push({ ...p, fa: () => parola(p) });
  const perId = Object.fromEntries(ELE.map(e => [e.id, e]));
  // n domande diverse: mai due volte lo stesso argomento, gruppi mescolati. liv = 'facile' | 'misto' | 'difficile'
  function scegli(n, { liv = 'misto', senza = [], r = Math.random, usate = [] } = {}) {
    let gr = Object.keys(GRUPPI).filter(g => !senza.includes(g)); if (!gr.length) gr = Object.keys(GRUPPI); const o = [], giri = []; while (giri.length < n) giri.push(...mischia(gr, r)); const presi = new Set(usate), basi = new Set();
    for (let i = 0; i < n; i++) { const vuole = liv === 'facile' ? [1] : liv === 'difficile' ? [2, 3] : i < n * .45 ? [1] : i < n * .8 ? [1, 2] : [2, 3]; let l = ELE.filter(e => e.g === giri[i] && !presi.has(e.id) && !basi.has(e.id.replace(/-.$/, ''))), k = l.filter(e => vuole.includes(e.l)); if (k.length < 3) k = l; const s = k.filter(e => !e.let), t = k.filter(e => e.let); const e = uno(t.length && (r() < .3 || !s.length) ? t : s.length ? s : ELE, r); presi.add(e.id); basi.add(e.id.replace(/-.$/, '')); o.push(e.id); }
    return o;
  }
  return { voci: id => leggi(ARGOMENTI.find(a => a[0] === id)), freq: w => { apri(); const i = cerca(w); return i < 0 ? null : F[i]; }, METRI, FASCE, GRUPPI, scegli, fa: id => perId[id].fa(), n: ELE.length, ELE, apri, get parole() { apri(); return W.length; } };
})();
