// Prima o dopo?: esce un anno, o un altro fatto, e si dice se il fatto sul francobollo è successo prima o dopo.
{
const { bollo, arte, timbro, anno, pesca } = QUIZ, D = DISEGNI, { caso, esc } = K, OGGI = 2026;
const fatto = i => FATTI[i], scena = f => arte(D.scena(f[2], f[3]));
// quanto è lontano l'anno proposto: più il fatto è antico, più la distanza è larga
const passo = (a, liv) => { const era = a >= 1900 ? 1 : a >= 1700 ? 2 : a >= 1400 ? 3 : 7, [m, M] = [[22, 45], [9, 21], [2, 7]][liv]; return Math.round((m + caso(M - m + 1)) * era); };
const livello = x => x.livello === 'facile' ? 0 : x.livello === 'difficile' ? 2 : Math.min(2, Math.floor((x.chi.length > 1 ? x.n / x.chi.length : x.p[0]) / 5)); // «crescente» parte piano
function pescaFatto(x, lista) { const l = livello(x), k = FATTI.map((f, i) => i).filter(i => (lista ? lista(FATTI[i]) : true) && (l === 0 ? FATTI[i][1] <= 2 : l === 1 ? FATTI[i][1] >= 1 : FATTI[i][1] >= 2)); return pesca(k.length ? k : FATTI.map((f, i) => i).filter(i => !lista || lista(FATTI[i])), i => FATTI[i][3], x); }
QUIZ.avvia({
  chiave: 'prima-o-dopo', nome: 'Prima o dopo?', turni: true, memoria: 260,
  testo: 'Esce un anno e un fatto della storia. È successo prima o dopo?',
  vetrina: () => bollo(scena(['', 0, 'razzo', 'aa']), 'v1') + bollo(scena(['', 0, 'corona', 'corona1']), 'v2') + bollo(arte(D.scena('nave', 'nave1')) + timbro(1492), 'v3'),
  modi: [['anno', 'Con l\'anno', 'Esce un anno: il fatto viene prima o dopo?'], ['fatto', 'Fatto contro fatto', 'Due fatti senza date: quale è successo prima?']],
  livelli: [['crescente', 'Crescente'], ['facile', 'Facile'], ['difficile', 'Difficile']],
  passi: [['img/r1.webp', 'Guarda l\'anno', 'In alto c\'è un anno, sul francobollo un fatto vero della storia.'], ['img/r2.webp', 'Prima o dopo?', 'Decidi se il fatto è successo prima o dopo quell\'anno. Il timbro svela la data giusta.'], ['img/r3.webp', 'Tre errori', 'Da soli si va avanti fino al terzo errore. In compagnia una domanda a testa, e vince chi ne indovina di più.']],
  domanda: x => { let i = pescaFatto(x), f = fatto(i), p = passo(f[0], livello(x));
    if (x.modo === 'fatto') for (;;) { const d = Math.max(2, Math.round(p * .5)), va = h => Math.abs(h[0] - f[0]) >= d && Math.abs(h[0] - f[0]) <= Math.max(12, p * 2.5); if (FATTI.some(va)) return { id: f[3], i, j: pescaFatto(x, va) }; i = pescaFatto(x); f = fatto(i); p = passo(f[0], livello(x)); } // i fatti più antichi a volte non hanno un vicino adatto: se ne pesca un altro
    let a = f[0] + (caso(2) ? p : -p); if (a > OGGI - 2) { const resta = OGGI - 2 - f[0]; a = resta >= 10 ? f[0] + 10 + caso(resta - 9) : f[0] - p; } if (a === 0) a = 1; return { id: f[3], i, a }; },
  vista: (q, r) => { const f = fatto(q.i);
    const carta = (h, cl) => bollo(scena(h) + `<div class="dice">${esc(h[3])}</div>` + (r ? timbro(anno(h[0])) : ''), cl);
    if (q.j !== undefined) { const h = fatto(q.j); return `${carta(f, 'mezzo entra')}<p class="chiede frase">è successo prima o dopo di</p>${carta(h, 'mezzo entra')}`; }
    return `<p class="chiede">È successo prima o dopo il</p><div class="anno ${q.a < 0 ? 'ac' : ''}">${anno(q.a)}</div>${carta(f, 'entra colpo' + (r && !r.ok ? ' trema' : ''))}`; },
  tasti: () => `<div class="tasti">${K.b('rispondi', 'Prima', '', 'prima')}${K.b('rispondi', 'Dopo', '', 'dopo')}</div>`,
  giusta: (q, v) => (fatto(q.i)[0] < (q.a ?? fatto(q.j)[0])) === (v === 'prima'),
  dice: (q, r) => { const a = fatto(q.i)[0], c = q.a ?? fatto(q.j)[0], d = Math.abs(a - c) - (a < 0 !== c < 0 ? 1 : 0), quando = a < c ? 'prima' : 'dopo'; return [r.ok ? 'Giusto!' : `No, ${quando}`, `${d === 1 ? 'Un anno' : d + ' anni'} ${quando}.`]; },
  riga: q => [fatto(q.i)[3], anno(fatto(q.i)[0])]
});
}
