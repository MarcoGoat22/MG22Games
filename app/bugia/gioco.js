{
const g = () => S.g, chi = i => esc(nome(i)), da = () => chi(g().da), altro = () => chi(1 - g().da);
const MAZZI = Object.keys(DOMANDE), LIB = Object.fromEntries(MAZZI.map(k => [k, DOMANDE[k].trim().split('\n')]));
const SPECIALI = { doppio: ['Vale doppio', 'Due punti invece di uno.'], lungo: ['Interrogatorio', 'Un minuto intero di domande, senza pause.'], tre: ['Due vere, una falsa', 'Tre frasi: una sola è inventata.'] };
let fine = 0, tic = 0, sospeso = 0; // tempo che scorre: non si salva

function pesca(tre) {
  const u = L().usate, tutte = tre ? TEMI : L().mazzi.flatMap(k => LIB[k]); let lib = tutte.filter(q => !u.includes(q));
  if (!lib.length) { L().usate = u.filter(q => !tutte.includes(q)); lib = tutte; }
  const q = lib[caso(lib.length)]; L().usate.push(q); return q;
}
function turno() { // prepara la domanda e il segreto
  const x = g(); x.n++; x.tipo = 'normale';
  if (L().speciali && x.n > 2 && x.n - x.ultimo > 1 && caso(100) < 42) { const t = mescola(Object.keys(SPECIALI).filter(k => k !== x.prima))[0]; x.tipo = x.prima = t; x.ultimo = x.n; }
  x.q = pesca(x.tipo === 'tre');
  if (x.tipo === 'tre') x.falsa = caso(3);
  else { const s = x.serie[x.da], pari = s.length > 1 && s.at(-1) === s.at(-2); x.vero = pari ? 1 - s.at(-1) : caso(2); s.push(x.vero); } // mai tre volte di fila la stessa cosa
  salva(true); vai('passa');
}
function inizia() { S.g = { da: caso(2), pt: [0, 0], n: 0, ultimo: 0, prima: '', serie: [[], []], conta: [[0, 0], [0, 0]], meta: L().meta }; turno(); }
const secondi = () => g().tipo === 'lungo' ? 60 : g().tipo === 'tre' ? 45 : 30;

/* ---------- schermate ---------- */
const etichetta = () => { const s = SPECIALI[g().tipo]; return s ? `<p class="sopra">${s[0]}</p>` : ''; };
V.home = () => ({ cl: 'home', t: '<h1>La bugia</h1><p>Uno racconta, l\'altra persona decide se crederci. Il naso dice com\'era.</p>', b: S.g ? b('riprendi', 'Riprendi') + b('prep', 'Nuova partita', 'sec') : b('prep', 'Gioca') + b('regole', 'Come si gioca', 'sec') });
V.passa = () => { const s = SPECIALI[g().tipo]; return { t: s ? `<p class="sopra">Turno speciale</p><h2>${s[0]}</h2><p>${s[1]}</p><p class="tenue">Telefono a ${da()}. ${altro()} non guarda.</p>` : `<h2>Racconta ${da()}</h2><p class="tenue">Prendi il telefono. ${altro()} non guarda.</p>`, b: b('leggi', 'Leggi di nascosto') }; };
V.segreto = () => { const x = g(); return x.tipo === 'tre' ? { t: `<p class="dom">${esc(x.q)}</p><p>Due vere e una inventata.</p><div class="verdetto b m">Mente la ${['prima', 'seconda', 'terza'][x.falsa]}</div>`, b: b('racconta', 'Ho le mie tre frasi') + b('cambia', 'Un altro tema', 'sec') }
  : { t: `<p class="dom">${esc(x.q)}</p><p>${x.vero ? 'Rispondi con la' : 'Rispondi con una'}</p><div class="verdetto ${x.vero ? '' : 'b'}">${x.vero ? 'Verità' : 'Bugia'}</div>`, b: b('racconta', 'So che cosa dire') + b('cambia', 'Un\'altra domanda', 'sec') }; };
V.racconto = () => { const x = g(); return { t: `${etichetta()}<p class="dom">${esc(x.q)}</p><p class="tenue">${da()} risponde a voce. Poi ${altro()} prende il telefono e indaga.</p>`, b: b('indaga', `Via alle domande, ${secondi()} secondi`) }; };
V.indaga = () => { const x = g(); return { t: `<h2 id="hh">Fai domande</h2><p>${esc(x.q)}</p><p class="tenue">${altro()}, guarda bene ${da()} in faccia.</p>`, b: `<div class="tempo"><i id="barra"></i></div>` + (x.tipo === 'tre' ? `<p>Qual è quella inventata?</p><div class="tre">${[0, 1, 2].map(i => b('dico', i + 1, '', i)).join('')}</div>` : `<div class="due">${b('dico', 'Non ci credo', '', 0)}${b('dico', 'Ci credo', '', 1)}</div>`) }; };
V.svela = () => { const x = g(); if (sospeso) return { t: '<h2>Vediamo…</h2>', b: b('', 'Avanti', '', '', true) };
  const era = x.tipo === 'tre' ? `Mentiva la ${['prima', 'seconda', 'terza'][x.falsa]}` : x.vero ? 'Era la verità' : 'Era una bugia';
  return { t: `<h2>${era}</h2><p>${x.preso ? `${altro()} ha fiuto` : `${da()} l'ha fatta franca`}: ${quanti(x.vale, 'punto', 'punti')} a ${chi(x.va)}.</p>`, b: b('avanti', x.pt[x.va] >= x.meta ? 'Vedi com\'è finita' : 'Avanti') }; };
V.fine = () => { const x = g(), v = x.pt[0] > x.pt[1] ? 0 : 1, q = i => x.conta[i][0] ? x.conta[i][1] / x.conta[i][0] : 0, m = q(0) === q(1) ? -1 : q(0) > q(1) ? 0 : 1;
  return { t: `<h2>Vince ${chi(v)}</h2><p>${x.pt[v]} a ${x.pt[1 - v]}.</p><p>${m < 0 ? 'A bugie siete pari: nessuno dei due è affidabile.' : `La faccia più tosta è di ${chi(m)}: l'ha fatta franca ${x.conta[m][1] === 1 ? 'una volta' : x.conta[m][1] + ' volte'} su ${x.conta[m][0]}.`}</p>`, b: `<div class="due">${b('prep', 'Cambia', 'sec')}${b('via', 'Rivincita')}</div>` }; };

function scena(f, calmo) {
  clearInterval(tic); const x = S.g;
  if (f === 'home') return Teatro.stato({});
  Teatro.stato({ chiuso: f === 'passa' || f === 'segreto', faccia: f === 'svela' ? (sospeso ? 'sospeso' : x.tipo === 'tre' ? 'falso' : x.vero ? 'vero' : 'falso') : f === 'fine' ? 'vero' : '' });
  if (f === 'indaga') { const tot = secondi() * 1000; fine = performance.now() + tot; $('#barra').animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: tot, fill: 'forwards' }); let ultimo = 99;
    tic = setInterval(() => { const r = Math.ceil((fine - performance.now()) / 1000); if (r === ultimo) return; ultimo = r; $('#segna').textContent = r > 0 ? `${r} secondi` : 'Tempo finito'; if (r <= 5 && r > 0) nota(660, 0, .08, .05); if (r <= 0) { clearInterval(tic); nota(330, 0, .5, .1); $('#hh').textContent = 'Adesso decidi'; } }, 120); }
}

/* ---------- pagine ---------- */
P.prep = () => { const l = L(), v = l.vinte; return `<div class="scorri"><div><h2>Prima del sipario</h2>${campiNomi()}<section><h3>Si vince a</h3>${seg('meta', [[5, '5 punti'], [7, '7 punti'], [10, '10 punti']], l.meta)}</section><section><h3>Domande</h3><div class="chips">${MAZZI.map(k => `<button data-a="mazzo" data-v="${k}" ${pr(l.mazzi.includes(k))}>${k}</button>`).join('')}</div></section><section><h3>Turni speciali</h3>${seg('speciali', [[1, 'Ogni tanto'], [0, 'Mai']], l.speciali)}<p class="nota">Punto doppio, interrogatorio di un minuto, due vere e una falsa.</p></section>${v[0] + v[1] ? `<section><h3>Vittorie</h3><p>${chi(0)} ${v[0]}, ${chi(1)} ${v[1]}</p></section>` : ''}<section><button class="link" data-a="regole">Come si gioca</button></section></div></div><div class="piede">${b('via', l.mazzi.length ? 'Su il sipario' : 'Scegli almeno un mazzo', '', '', !l.mazzi.length)}</div>`; };
F.regole = () => `<h2>Come si gioca</h2><ol><li>Chi racconta legge la domanda di nascosto. Sotto c'è scritto <b>Verità</b> oppure <b>Bugia</b>.</li><li>Risponde a voce: una storia vera, o una inventata ma credibile.</li><li>L'altra persona ha mezzo minuto per fare domande e guardare bene chi parla.</li><li>Poi tocca «Ci credo» o «Non ci credo». Se era una bugia, al burattino cresce il naso.</li></ol><p>Chi indovina prende il punto. Se invece ci casca, il punto va a chi ha raccontato. Poi vi scambiate. Nel turno «due vere, una falsa» indovinare vale due punti.</p>${b('chiudi', 'Ho capito')}`;

Object.assign(A, {
  via: inizia, meta: v => imposta(l => l.meta = +v), speciali: v => imposta(l => l.speciali = +v), mazzo: v => imposta(l => l.mazzi = l.mazzi.includes(v) ? l.mazzi.filter(k => k !== v) : [...l.mazzi, v]),
  leggi: () => { nota(247, 0, .2, .05); vai('segreto'); }, cambia: () => { const x = g(); x.q = pesca(x.tipo === 'tre'); salva(true); disegna(true); },
  racconta: () => { nota(330, 0, .2, .06); nota(440, .1, .3, .06); vai('racconto'); }, indaga: () => vai('indaga'),
  dico: v => { const x = g(); x.preso = x.tipo === 'tre' ? +v === x.falsa : +v === x.vero; x.va = x.preso ? 1 - x.da : x.da; x.vale = x.tipo === 'doppio' || (x.tipo === 'tre' && x.preso) ? 2 : 1;
    x.pt[x.va] += x.vale; x.conta[x.da][0]++; if (!x.preso) x.conta[x.da][1]++;
    if (x.pt[x.va] >= x.meta) L().vinte[x.va]++; salva(true); sospeso = 1; [196, 185, 196, 185, 196].forEach((f, i) => nota(f, i * .24, .22, .06)); vai('svela');
    setTimeout(() => { sospeso = 0; if (S.f !== 'svela') return; const falso = x.tipo === 'tre' || !x.vero; falso ? nota(260, 0, 1.200, .08, 'triangle', 780) : [392, 494, 587].forEach((f, i) => nota(f, i * .1, .9)); disegna(); }, 1500); },
  avanti: () => { const x = g(); if (x.pt[x.va] >= x.meta) return vai('fine'); x.da = 1 - x.da; turno(); }
});

parti({ ch: 'bugia', nomi: ['Giocatore 1', 'Giocatore 2'], lib: () => ({ t: 0, nomi: ['', ''], meta: 7, mazzi: [...MAZZI], speciali: 1, usate: [], vinte: [0, 0] }), inizio: 'passa', copri: { segreto: 'passa', indaga: 'racconto' }, scena,
  monta: () => Teatro.monta($('#scena')), segna: f => f === 'fine' || (f === 'svela' && sospeso) ? '' : `${nome(0)} ${g().pt[0]}, ${nome(1)} ${g().pt[1]}` });
}
