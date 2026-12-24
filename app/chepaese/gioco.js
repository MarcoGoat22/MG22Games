// Che Paese è?: sagoma, bandiera o capitale, quattro risposte. E le regioni d'Italia.
{
const { bollo, timbro, pesca } = QUIZ, { caso, esc, mischia } = K;
const CONT = { Europe: 'Europa', Asia: 'Asia', Africa: 'Africa', Americas: 'America', Oceania: 'Oceania' };
const TINTE = [['#f6d06a', '#8a2f4d'], ['#a9d5e3', '#d9472f'], ['#f6b8a4', '#27417e'], ['#cfe3c0', '#1e6a49'], ['#d9cdf0', '#5a4691'], ['#fbe3b4', '#c2571e']];
const P = s => PAESI.find(p => p[0] === s), R = n => REGIONI.find(r => r[0] === n);
// bandiere quasi uguali: mai insieme tra le risposte
const GEMELLE = [['ro', 'td', 'ad', 'md'], ['id', 'mc', 'pl', 'sg'], ['nl', 'lu', 'py', 'hr'], ['ie', 'ci', 'in', 'ne'], ['au', 'nz'], ['si', 'sk', 'ru', 'rs'], ['no', 'is', 'dk'], ['ml', 'gn', 'sn'], ['ve', 'co', 'ec'], ['hn', 'ni', 'sv', 'gt', 'ar'], ['qa', 'bh'], ['ye', 'eg', 'sy', 'iq', 'sd'], ['jo', 'ps', 'kw', 'ae', 'sd'], ['my', 'us', 'lr'], ['it', 'mx', 'hu', 'bg'], ['cu', 'pr'], ['tr', 'tn'], ['se', 'fi'], ['at', 'lv', 'pe'], ['tj', 'hu', 'ir'], ['bj', 'gn', 'cm']];
const simili = (a, c) => GEMELLE.some(g => g.includes(a) && g.includes(c));
const livello = x => x.livello === 'facile' ? 0 : x.livello === 'difficile' ? 2 : Math.min(2, Math.floor((x.chi.length > 1 ? x.n / x.chi.length : x.p[0]) / 6));
const svelaCap = (p) => { // la capitale non si chiede quando ripete il nome del Paese
  const a = p[1].toLowerCase(), c = p[2].toLowerCase(); return c && !a.includes(c.slice(0, 5)) && !c.includes(a.slice(0, 5)); };
const segno = nome => { let h = 0; for (const c of nome) h = (h * 31 + c.charCodeAt(0)) % 997; return TINTE[h % TINTE.length]; };
const sagoma = (nome, w, h, d) => { const [f, c] = segno(nome); return `<div class="arte sagoma" style="background:${f}"><svg viewBox="0 0 ${w} ${h}" fill="${c}" stroke="${c}" stroke-width="${Math.max(w, h) / 260}" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></div>`; };
QUIZ.avvia({
  chiave: 'che-paese-e', nome: 'Che Paese è?', turni: true, memoria: 110,
  testo: 'Una sagoma, una bandiera o una capitale. Quattro risposte, una giusta.',
  vetrina: () => bollo(sagoma('Cile', P('jp')[9], P('jp')[10], P('jp')[12]), 'v1') + bollo(bandiera('br'), 'v2 piena') + bollo(sagoma('Francia', P('it')[9], P('it')[10], P('it')[12]) + timbro('Roma'), 'v3'),
  modi: [['misto', 'Un po\' di tutto', 'Sagome, bandiere e capitali mescolate.'], ['sagome', 'Sagome', 'Si riconosce il Paese dalla forma.'], ['bandiere', 'Bandiere', 'Di chi è questa bandiera?'], ['capitali', 'Capitali', 'Di quale Paese è la capitale?'], ['regioni', 'Regioni d\'Italia', 'Le venti regioni, dalla forma.']],
  livelli: [['crescente', 'Crescente'], ['facile', 'Facile'], ['difficile', 'Difficile']],
  passi: [['img/r1.webp', 'Guarda il francobollo', 'C\'è la sagoma di un Paese, una bandiera o il nome di una capitale.'], ['img/r2.webp', 'Quattro risposte', 'Una sola è giusta. Più vai avanti, più i Paesi si fanno rari e le risposte si somigliano.'], ['img/r3.webp', 'Tre errori', 'Da soli si va avanti fino al terzo errore. In compagnia una domanda a testa.']],
  domanda: x => { const l = livello(x), t = x.modo === 'misto' ? ['sagome', 'bandiere', 'capitali'][caso(3)] : x.modo;
    if (t === 'regioni') { const r = pesca(REGIONI, r => 'r' + r[0], { usate: x.usate.slice(-16) }); return { id: 'r' + r[0], t, s: r[0], o: mischia([r[0], ...mischia(REGIONI.filter(y => y !== r)).slice(0, 3).map(y => y[0])]) }; }
    const va = p => t === 'sagome' ? p[12] : t === 'capitali' ? svelaCap(p) : true, k = PAESI.filter(p => va(p) && (l === 0 ? p[5] === 1 : l === 1 ? p[5] <= 2 : p[5] >= 2)), p = pesca(k, p => t[0] + p[0], x);
    // risposte sbagliate: prima dalla stessa zona, poi dallo stesso continente, di notorietà simile
    const alt = PAESI.filter(c => c !== p && !simili(c[0], p[0]) && (l > 0 || c[5] <= 2)), voto = c => (c[4] === p[4] ? [1.2, 3, 5][l] : 0) + (c[3] === p[3] ? 2.500 : 0) - Math.abs(c[5] - p[5]) * 1.200 + Math.random() * 3, o = [];
    for (const [c] of alt.map(c => [c, voto(c)]).sort((a, b) => b[1] - a[1])) { if (o.length === 3) break; if (t !== 'bandiere' || !o.some(z => simili(z, c[0]))) o.push(c[0]); }
    return { id: t[0] + p[0], t, s: p[0], o: mischia([p[0], ...o]) }; },
  vista: (q, r) => { const reg = q.t === 'regioni', p = reg ? R(q.s) : P(q.s);
    const f = reg ? sagoma(p[0], p[2], p[3], p[4]) : q.t === 'sagome' ? sagoma(p[1], p[9], p[10], p[12]) : q.t === 'bandiere' ? bandiera(p[0]) : (() => { const [a, c] = segno(p[2]), l = K.lungo(p[2]); return `<div class="arte" style="background:${a};color:${c}"><div class="cap" style="font-size:${l < 6 ? 'min(27vw,110px)' : l < 9 ? 'min(18.500vw,82px)' : l < 12 ? 'min(14vw,62px)' : 'min(11vw,50px)'}">${esc(p[2])}</div></div>`; })();
    return `<p class="chiede">${reg ? 'Che regione è?' : q.t === 'bandiere' ? 'Di chi è questa bandiera?' : q.t === 'capitali' ? 'Di quale Paese è la capitale?' : 'Che Paese è?'}</p>${bollo(f + (r ? `<div class="dice">${esc(reg ? p[0] : p[1])}</div>${timbro(reg ? p[1] : q.t === 'capitali' ? CONT[p[3]] : p[2] || CONT[p[3]], reg ? 'capoluogo' : q.t === 'capitali' || !p[2] ? '' : 'capitale')}` : ''), `grande entra colpo ${q.t === 'bandiere' ? 'band' : ''} ${r && !r.ok ? 'trema' : ''}`)}`; },
  tasti: q => `<div class="quattro">${q.o.map(s => { const n = q.t === 'regioni' ? s : P(s)[1]; return K.b('rispondi', esc(n), n.length > 17 ? 'lungo' : '', s); }).join('')}</div>`,
  giusta: (q, v) => v === q.s,
  dice: (q, r) => { const n = s => q.t === 'regioni' ? s : P(s)[1]; return [r.ok ? 'Giusto!' : esc(n(q.s)), r.ok ? (q.t === 'regioni' ? '' : `Siamo in ${CONT[P(q.s)[3]]}.`) : `Hai risposto ${esc(n(r.v))}.`]; },
  riga: q => q.t === 'regioni' ? ['Regione dalla forma', q.s] : [q.t === 'capitali' ? `${P(q.s)[2]} è la capitale` : q.t === 'bandiere' ? 'Bandiera' : 'Sagoma', P(q.s)[1]]
});
}
