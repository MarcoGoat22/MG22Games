// Chi è più grande?: due Paesi, si tocca il più grande. Le sagome partono grandi uguali e alla fine tornano in scala.
{
const { bollo, timbro } = QUIZ, { caso, esc, mischia } = K;
const P = s => PAESI.find(p => p[0] === s), TINTE = [['#f6d06a', '#8a2f4d'], ['#a9d5e3', '#27417e']];
const livello = x => x.livello === 'facile' ? 0 : x.livello === 'difficile' ? 2 : Math.min(2, Math.floor((x.chi.length > 1 ? x.n / x.chi.length : x.p[0]) / 5));
const val = (q, p) => q.t === 'area' ? p[6] : p[7], lato = p => Math.max(p[9], p[10]) * p[11];
const num = n => Math.round(n).toLocaleString('it-IT'), volte = r => r >= 10 ? num(r) : r.toFixed(1).replace('.', ',').replace(',0', '');
const gente = n => n >= 1e6 ? [n >= 1e7 ? num(n / 1e6) : (n / 1e6).toFixed(1).replace('.', ','), 'milioni'] : n >= 1000 ? [num(n / 1000) + ' mila', 'abitanti'] : [num(n), 'abitanti'];
// le due sagome si adattano al riquadro: il quadrato 100x100 contiene sempre il lato più lungo
const sagoma = (p, i, k) => { const m = Math.max(p[9], p[10]); return `<div class="arte sagoma" style="background:${TINTE[i][0]};--k:${k}"><svg viewBox="${(p[9] - m) / 2} ${(p[10] - m) / 2} ${m} ${m}" fill="${TINTE[i][1]}" stroke="${TINTE[i][1]}" stroke-width="${m / 260}" stroke-linejoin="round" aria-hidden="true"><path d="${p[12]}"/></svg></div>`; };
QUIZ.avvia({
  chiave: 'chi-e-piu-grande', nome: 'Chi è più grande?', turni: true, memoria: 160,
  testo: 'Due Paesi. Tocca il più grande, e non fidarti della carta appesa a scuola.',
  vetrina: () => bollo(sagoma(P('gl') || P('no'), 0, 1), 'v1') + bollo(sagoma(P('dz'), 1, 1), 'v2') + bollo(sagoma(P('au'), 0, 1) + timbro('km²'), 'v3'),
  modi: [['misto', 'Tutti e due', 'Una volta la superficie, una volta gli abitanti.'], ['area', 'Superficie', 'Chi occupa più terra?'], ['gente', 'Abitanti', 'Dove vivono più persone?']],
  livelli: [['crescente', 'Crescente'], ['facile', 'Facile'], ['difficile', 'Difficile']],
  passi: [['img/r1.webp', 'Due Paesi', 'Le sagome sono disegnate grandi uguali apposta: non danno nessun aiuto.'], ['img/r2.webp', 'Tocca il più grande', 'Leggi bene la domanda: a volte conta la superficie, a volte quante persone ci vivono.'], ['img/r3.webp', 'In scala vera', 'Dopo la risposta le sagome prendono le misure giuste, e il timbro dice i numeri.']],
  domanda: x => { const l = livello(x), t = x.modo === 'misto' ? (x.n % 2 ? 'gente' : 'area') : x.modo, [m, M] = [[2, 9], [1.35, 3], [1.14, 1.7]][l], q = { t };
    const k = PAESI.filter(p => (t === 'area' ? p[12] : p[7]) && (l === 0 ? p[5] === 1 : l === 1 ? p[5] <= 2 : true)), vicini = x.usate.slice(-10).join();
    for (let g = 0; g < 900; g++) { const a = k[caso(k.length)], c = k[caso(k.length)], va = val(q, a), vc = val(q, c), r = Math.max(va, vc) / Math.min(va, vc), id = t[0] + [a[0], c[0]].sort().join('-'); if (a === c || r < (t === 'area' && (a[14] || c[14]) ? Math.max(1.4, m) : m) || r > M * (g > 600 ? 3 : 1)) continue; if (g < 700 && (x.usate.includes(id) || vicini.includes(a[0] + '-') || vicini.includes('-' + a[0]) || vicini.includes(c[0] + '-') || vicini.includes('-' + c[0]))) continue; return { ...q, id, a: a[0], c: c[0] }; }
    return { ...q, id: t[0] + 'it-ru', a: 'it', c: 'ru' }; },
  vista: (q, r) => { const c = [P(q.a), P(q.c)], L = Math.max(...c.map(lato)); return `<p class="chiede">${q.t === 'area' ? 'Quale occupa più superficie?' : 'Quale ha più abitanti?'}</p><div class="duello entra ${r && !r.ok ? 'trema' : ''}">${c.map((p, i) => { const d = bollo((q.t === 'area' ? sagoma(p, i, (lato(p) / L).toFixed(4)) : bandiera(p[0])) + `<div class="dice">${esc(p[1])}</div>` + (r ? timbro(...(q.t === 'area' ? [num(p[6]), 'km²'] : gente(p[7]))) : ''), 'colpo ' + (q.t === 'area' ? '' : 'band')); return r ? d : `<button class="tocca" data-a="rispondi" data-v="${p[0]}" aria-label="${esc(p[1])}">${d}</button>`; }).join('')}</div>`; },
  tasti: () => '<p class="nota">Tocca il francobollo giusto</p>',
  giusta: (q, v) => { const [a, c] = [P(q.a), P(q.c)]; return v === (val(q, a) > val(q, c) ? q.a : q.c); },
  dice: (q, r) => { const [a, c] = [P(q.a), P(q.c)], [g, p] = val(q, a) > val(q, c) ? [a, c] : [c, a], k = volte(val(q, g) / val(q, p)); return [r.ok ? 'Giusto!' : esc(g[1]), q.t === 'area' ? `È ${k} volte l'altro.` : `Ha ${k} volte gli abitanti dell'altro.`]; },
  riga: q => { const [a, c] = [P(q.a), P(q.c)], g = val(q, a) > val(q, c) ? a : c; return [`${a[1]} o ${c[1]}, ${q.t === 'area' ? 'superficie' : 'abitanti'}`, g[1]]; }
});
}
