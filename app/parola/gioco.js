{
const g = () => S.g, chi = i => esc(nome(i)), da = () => chi(g().da), altro = () => chi(1 - g().da);
const MODI = [['crescendo', 'Crescendo', 'Parole sempre più difficili, poi due alla volta.'], ['facile', 'Tranquilla', 'Solo parole di tutti i giorni.'], ['doppia', 'Doppio filo', 'Sempre due parole nello stesso discorso.']];
let tic = 0;

function pesca(mazzo, tutte, evita) { const u = L().usate[mazzo] = L().usate[mazzo] || []; let lib = tutte.filter(p => !u.includes(p)); if (!lib.length) { u.length = 0; lib = tutte.filter(p => p !== evita); } const p = lib[caso(lib.length)]; u.push(p); return p; }
function parole() { // il giro (un turno a testa) decide quanto sono difficili
  const x = g(), giro = Math.ceil(x.n / 2), m = L().modo, prendi = k => pesca(k, PAROLE[k]);
  if (Math.max(...x.pt) >= x.meta) return [prendi(m === 'facile' ? 'facili' : 'medie')]; // spareggio: una parola sola, così qualcuno vince
  if (m === 'facile') return [prendi('facili')];
  if (m === 'doppia') return giro < 3 ? [prendi('facili'), prendi('medie')] : [prendi('medie'), prendi('difficili')];
  return giro < 2 ? [prendi('facili')] : giro < 4 ? [prendi('medie')] : giro < 5 ? [prendi('difficili')] : [prendi('facili'), prendi('medie')];
}
function turno() { const x = g(); x.n++; x.arg = pesca('argomenti', ARGOMENTI); x.p = parole(); x.trovate = 0; x.prove = 0; x.muta = 0; salva(true); vai('passa'); }
function inizia() { S.g = { da: caso(2), n: 0, pt: [0, 0], meta: L().meta, conta: [[0, 0], [0, 0]] }; turno(); }
const due = () => g().p.length > 1, tentativi = () => g().p.length + 1;
function chiudiTurno() { // ogni parola trovata va a chi ascolta, ogni parola passata a chi parla
  const x = g(), n = x.p.length, sue = x.muta ? 0 : n - x.trovate; x.sue = sue; x.pt[x.da] += sue; x.pt[1 - x.da] += n - sue; x.conta[x.da][0] += n; x.conta[x.da][1] += sue;
  x.finita = Math.max(...x.pt) >= x.meta && x.pt[0] !== x.pt[1]; if (x.finita) L().vinte[x.pt[0] > x.pt[1] ? 0 : 1]++;
  salva(true); (sue ? [392, 494, 587, 784] : [440, 370, 330]).forEach((f, i) => nota(f, 1.500 + i * .11, .8)); for (let i = 0; i < 8; i++) nota(900 + (i % 2) * 120, i * .2, .05, .025); vai('svela'); }

/* ---------- schermate ---------- */
V.home = () => ({ cl: 'home', t: '<h1>La parola infilata</h1><p>Parla di qualsiasi cosa e nascondi nel discorso una parola che non c\'entra niente.</p>', b: S.g ? b('riprendi', 'Riprendi') + b('prep', 'Nuova partita', 'sec') : b('prep', 'Gioca') + b('regole', 'Come si gioca', 'sec') });
V.passa = () => ({ t: `<h2>Parla ${da()}</h2><p class="tenue">Prendi il telefono. ${altro()} non guarda.</p>`, b: b('leggi', 'Leggi di nascosto') });
V.segreto = () => ({ t: `<p>Parla di</p><h2>${esc(g().arg)}</h2><p>e infila ${due() ? 'queste due parole' : 'questa parola'} senza farti scoprire.</p>`, b: `<div class="due">${b('cambia', 'Cambia', 'sec')}${b('parla', 'Comincio')}</div>` });
V.parla = () => ({ t: `<p>${da()} parla di</p><h2>${esc(g().arg)}</h2><p class="tenue" id="nn">Butta lì anche altre cose strane, per confondere.</p>`, b: b('finito', 'Ho finito') });
V.detta = () => ({ t: `<h2>${due() ? 'Le hai dette tutte e due?' : 'L\'hai detta?'}</h2><p class="tenue">Rispondi sul serio, ${da()}.</p>`, b: `<div class="due">${b('muta', 'No', 'sec')}${b('sidetta', 'Sì')}</div>` });
V.indovina = () => { const x = g(), r = tentativi() - x.prove; return { t: `<h2>${altro()}, che parola era?</h2><p>${due() ? (x.trovate ? 'Una trovata, ne manca un\'altra. ' : 'Erano due. ') : ''}${r === 1 ? 'Ultimo tentativo' : `Hai ${r} tentativi`}, a voce.</p><p class="tenue">${da()} dice se è giusta.</p>`, b: `<div class="due">${b('sbagliata', 'No, non è', 'sec')}${b('trovata', 'Sì, era quella')}</div>` }; };
V.svela = () => { const x = g(), n = x.p.length, r = n - x.sue; let t, d;
  if (x.muta) t = 'Rimasta nella testa', d = `Non detta: ${quanti(n, 'punto', 'punti')} a ${altro()}.`;
  else if (!r) t = due() ? 'Passate tutte e due' : 'Passata liscia', d = `${quanti(n, 'punto', 'punti')} a ${da()}.`;
  else if (!x.sue) t = due() ? 'Trovate tutte e due' : 'Trovata', d = `${quanti(n, 'punto', 'punti')} a ${altro()}.`;
  else t = 'Una sì e una no', d = 'Un punto a testa.';
  return { t: `<h2>${t}</h2><p>${d}</p>`, b: b('avanti', x.finita ? 'Vedi com\'è finita' : 'Avanti') }; };
V.fine = () => { const x = g(), v = x.pt[0] > x.pt[1] ? 0 : 1; return { t: `<h2>Vince ${chi(v)}</h2><p>${x.pt[v]} a ${x.pt[1 - v]}.</p><p class="tenue">Parole passate: ${chi(0)} ${x.conta[0][1]} su ${x.conta[0][0]}, ${chi(1)} ${x.conta[1][1]} su ${x.conta[1][0]}.</p>`, b: `<div class="due">${b('prep', 'Cambia', 'sec')}${b('via', 'Rivincita')}</div>` }; };

function scena(f) {
  clearInterval(tic); const x = S.g, tempo = L().tempo * 1000;
  Telaio.stato(f === 'home' ? { parole: ['pinguino'], ricama: true } : { parole: f === 'segreto' ? x.p : f === 'svela' ? x.p : f === 'fine' ? ['brava', 'gente'] : [], ricama: f === 'svela' || f === 'fine', tempo: f === 'parla' ? tempo : 0 });
  if (f === 'parla') { const fine = performance.now() + tempo; let u = -1; tic = setInterval(() => { const r = Math.ceil((fine - performance.now()) / 1000); if (r === u) return; u = r; $('#segna').textContent = r > 0 ? `${r} secondi` : 'Tempo finito'; if (r <= 5 && r > 0) nota(620, 0, .08, .05); if (r <= 0) { clearInterval(tic); nota(330, 0, .6, .1); $('#nn').textContent = 'Tempo finito: chiudi la frase.'; } }, 120); }
}

/* ---------- pagine ---------- */
P.prep = () => { const l = L(), v = l.vinte; return `<div class="scorri"><div><h2>Ago e filo</h2>${campiNomi()}<section><h3>Come</h3><div class="modi">${MODI.map(([k, t, d]) => `<button data-a="modo" data-v="${k}" ${pr(l.modo === k)}><b>${t}</b>${d}</button>`).join('')}</div></section><section><h3>Quanto si parla</h3>${seg('tempo', [[40, '40 secondi'], [60, 'Un minuto'], [90, 'Un minuto e mezzo']], l.tempo)}</section><section><h3>Si vince a</h3>${seg('meta', [[5, '5 punti'], [7, '7 punti'], [10, '10 punti']], l.meta)}</section>${v[0] + v[1] ? `<section><h3>Vittorie</h3><p>${chi(0)} ${v[0]}, ${chi(1)} ${v[1]}</p></section>` : ''}<section><button class="link" data-a="regole">Come si gioca</button></section></div></div><div class="piede">${b('via', 'Infilate l\'ago')}</div>`; };
F.regole = () => `<h2>Come si gioca</h2><ol><li>Chi parla legge di nascosto un argomento e una parola che non c'entra niente. Per esempio: le vacanze, e «pinguino».</li><li>Parla dell'argomento finché il filo rosso gira attorno al telaio, e a un certo punto dice la parola. «In albergo il cameriere era vestito come un pinguino…»</li><li>L'altra persona ascolta, poi ha due tentativi per dire qual era.</li><li>Se la trova, il punto è suo. Se la parola è passata, il punto va a chi parlava.</li></ol><p>Con due parole ci sono tre tentativi, e ogni parola vale un punto. Vale dirla al plurale o dentro un modo di dire.</p>${b('chiudi', 'Ho capito')}`;

Object.assign(A, {
  via: inizia, modo: v => imposta(l => l.modo = v), tempo: v => imposta(l => l.tempo = +v), meta: v => imposta(l => l.meta = +v),
  leggi: () => { nota(294, 0, .2, .05); vai('segreto'); }, cambia: () => { const x = g(); x.arg = pesca('argomenti', ARGOMENTI); x.p = parole(); salva(true); disegna(true); },
  parla: () => { nota(392, 0, .2, .06); nota(523, .1, .3, .06); vai('parla'); }, finito: () => vai('detta'),
  muta: () => { g().muta = 1; chiudiTurno(); }, sidetta: () => vai('indovina'),
  trovata: () => { const x = g(); x.prove++; x.trovate++; nota(587, 0, .3); x.trovate === x.p.length || x.prove >= tentativi() ? chiudiTurno() : vai('indovina'); },
  sbagliata: () => { const x = g(); x.prove++; nota(233, 0, .3, .06); x.prove >= tentativi() ? chiudiTurno() : vai('indovina'); },
  avanti: () => { const x = g(); if (x.finita) return vai('fine'); x.da = 1 - x.da; turno(); }
});

parti({ ch: 'infilata', nomi: ['Giocatore 1', 'Giocatore 2'], lib: () => ({ t: 0, nomi: ['', ''], modo: 'crescendo', tempo: 60, meta: 7, usate: {}, vinte: [0, 0] }), inizio: 'passa', copri: { segreto: 'passa', parla: 'passa' }, scena,
  monta: () => Telaio.monta($('#scena')), segna: f => f === 'fine' ? '' : `${nome(0)} ${g().pt[0]}, ${nome(1)} ${g().pt[1]}` });
}
