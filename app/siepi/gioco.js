{
const g = () => S.g, SIEPI = { 7: 6, 9: 10 }, metti = Giardino.metti;
let prova = null, montato = 0; // prova: la siepe che si sta scegliendo
const DEMO = { n: 7, pos: [[3, 2], [1, 4]], w: [{ r: 1, c: 1, o: 'h', i: 1 }, { r: 2, c: 3, o: 'v', i: 0 }, { r: 0, c: 4, o: 'v', i: 0 }, { r: 3, c: 4, o: 'h', i: 1 }, { r: 3, c: 0, o: 'v', i: 1 }, { r: 4, c: 2, o: 'h', i: 0 }].map((s, id) => ({ ...s, id })) };

const VITA = 8; // in autunno una siepe dura otto turni
const MODI = [['classico', 'Classico', 'Il giardino è vuoto, le siepi restano.'], ['antico', 'Giardino antico', 'Sei siepi ci sono già, uguali per tutti e due.'], ['autunno', 'Autunno', `Ogni siepe dura ${VITA} turni, poi appassisce e sparisce.`]];
function vecchie(n) { // tre siepi a caso e le tre gemelle dall'altra parte
  const x = { n, w: [], pos: [[n - 1, (n - 1) / 2], [0, (n - 1) / 2]] };
  for (let i = 0; x.w.length < 6 && i < 400; i++) { const s = { r: 1 + caso(n - 3), c: caso(n - 1), o: caso(2) ? 'h' : 'v', i: -1, id: x.w.length }, t = { ...s, r: n - 2 - s.r, c: n - 2 - s.c, id: x.w.length + 1 };
    if (Regole.perche(x, s)) continue; x.w.push(s); if (Regole.perche(x, t)) x.w.pop(); else x.w.push(t); }
  return x.w;
}
function inizia() {
  nasce = 1;   scena.di = ''; const l = L(), n = l.lato, m = (n - 1) / 2; prova = null;
  S.g = { n, pos: [[n - 1, m], [0, m]], modo: l.modo, w: l.modo === 'antico' ? vecchie(n) : [], id: 10, sp: [SIEPI[n], SIEPI[n]], t: l.primo, storia: [], vince: -1 }; l.primo = 1 - l.primo; salva(true); vai('turno');
}
const ricorda = () => { const x = g(); x.storia.push({ pos: x.pos.map(p => [...p]), w: x.w.map(s => ({ ...s })), sp: [...x.sp], t: x.t }); };
function passaTurno() { const x = g(); if (x.modo === 'autunno') x.w = x.w.filter(s => --s.v > 0); x.t = 1 - x.t; prova = null; vai('turno'); }
function muovi(p) { const x = g(); ricorda(); x.pos[x.t] = p; nota(330, 0, .12, .07); nota(415, .07, .16, .06);
  if (p[0] === Regole.meta(x.n, x.t)) { x.vince = x.t; L().vinte[x.t]++; L().primo = 1 - x.t; salva(true); [392, 494, 587, 784].forEach((f, i) => nota(f, .15 + i * .11, 1)); vai('vince'); return Giardino.petali(x.t); }
  passaTurno(); }

/* ---------- schermate ---------- */
const chi = i => esc(nome(i));
V.home = () => ({ cl: 'home', t: '<h1>Siepi</h1><p>Attraversate il giardino per primi. Quando serve, piantate una siepe tra i piedi all\'altro gatto.</p>', b: S.g && S.g.vince < 0 ? b('riprendi', 'Riprendi') + b('prep', 'Nuova partita', 'sec') : b('prep', 'Gioca') + b('regole', 'Come si gioca', 'sec') });
V.turno = () => { const x = g(), s = x.sp[x.t], prima = !x.storia.length;
  return { t: strisce() + `<p class="dice">${prima ? 'Tocca una pietra chiara, o pianta una siepe.' : ''}</p>`, b: `<div class="tre2">${b('annulla', '<svg viewBox="0 0 24 24"><path d="M9 6 4.500 10.500 9 15M5 10.500h9a5 5 0 0 1 0 10h-3"/></svg>', 'sec ico', '', prima)}${b('siepe', s ? 'Pianta una siepe' : 'Siepi finite', '', '', !s)}</div>` }; };
V.pianta = () => { const no = Regole.perche(g(), prova); return { t: strisce() + `<p class="dice" id="dice">${no || 'Trascina la siepe col dito, poi piantala.'}</p>`, b: `<div class="tre">${b('lascia', X, 'sec ico')}${b('gira', 'Gira', 'sec')}${b('pianta', 'Pianta', '', '', no)}</div>` }; };
V.vince = () => { const x = g(), v = L().vinte; return { t: `<h2>Vince ${chi(x.vince)}</h2><p>${v[0] === v[1] ? `Siete pari, ${v[0]} a ${v[1]}.` : `${chi(0)} ${v[0]}, ${chi(1)} ${v[1]}.`}</p>`, b: `<div class="due">${b('prep', 'Cambia', 'sec')}${b('via', 'Rivincita')}</div>` }; };
function strisce() { const x = g(); return `<div class="chi">${[0, 1].map(i => `<div class="g ${x.t === i ? 'ora' : ''}">${Giardino.icona(i)}<div><b>${chi(i)}</b><span aria-label="${quanti(x.sp[i], 'siepe rimasta', 'siepi rimaste')}">${quanti(x.sp[i], 'siepe', 'siepi')}</span></div></div>`).join('')}</div>`; }

function scena(f) {
  const x = f === 'home' ? DEMO : g(), chiave = x.n;
  if (montato !== chiave) { Giardino.campo(chiave); montato = chiave; }
  const box = $('#siepi'); if (scena.di !== x.pos.length + (x === DEMO ? 'd' : 'g')) { box.innerHTML = ''; scena.di = x.pos.length + (x === DEMO ? 'd' : 'g'); }
  Giardino.siepi(x.w); metti(0, x.pos[0]); metti(1, x.pos[1]);
  Giardino.passi(f === 'turno' ? Regole.passi(x) : [], x.t); Giardino.prova(f === 'pianta' ? prova : null, f === 'pianta' && !Regole.perche(x, prova), x.t);
  [0, 1].forEach(i => $('#g' + i).classList.toggle('salta', f === 'vince' && x.vince === i || f === 'turno' && x.t === i));
  $('#giardino').classList.toggle('scelgo', f === 'pianta');
}
function aggiorna() { // mentre si trascina: solo siepe, frase e tasto, senza ridisegnare
  const no = Regole.perche(g(), prova); Giardino.prova(prova, !no, g().t); $('#dice').textContent = no || 'Trascina la siepe col dito, poi piantala.'; $('[data-a=pianta]').disabled = !!no; }
function tocco(tipo, p) {
  if (S.f === 'turno' && tipo === 'su') { const s = Regole.passi(g()).find(([r, c]) => r === p.r && c === p.c); if (s) muovi(s); }
  else if (S.f === 'pianta' && tipo !== 'su' && (p.wr !== prova.r || p.wc !== prova.c)) { prova.r = p.wr; prova.c = p.wc; nota(260, 0, .05, .03); aggiorna(); }
}

/* ---------- pagine ---------- */
P.prep = () => { const l = L(), v = l.vinte; return `<div class="scorri"><div><h2>Il giardino</h2>${campiNomi()}<section><h3>Quanto grande</h3>${seg('lato', [[7, 'Piccolo<br>6 siepi a testa'], [9, 'Grande<br>10 siepi a testa']], l.lato)}<p class="nota">${l.lato === 7 ? 'Si finisce in pochi minuti.' : 'Più lungo, con più modi di fare e disfare la strada.'}</p></section><section><h3>Come</h3><div class="modi">${MODI.map(([k, t, d]) => `<button data-a="modo" data-v="${k}" ${pr(l.modo === k)}><b>${t}</b>${d}</button>`).join('')}</div></section>${v[0] + v[1] ? `<section><h3>Vittorie</h3><p>${chi(0)} ${v[0]}, ${chi(1)} ${v[1]}</p><button class="link" data-a="azzera">Riparti da zero</button></section>` : ''}<section><button class="link" data-a="regole">Come si gioca</button></section></div></div><div class="piede">${b('via', 'Entrate in giardino')}</div>`; };
F.regole = () => `<h2>Come si gioca</h2><ol><li>Il gatto arancione parte in basso e vuole arrivare in cima. Il gatto nero fa la strada opposta. Vince chi tocca per primo una pietra colorata dall'altra parte.</li><li>A ogni turno fai <b>una cosa sola</b>: un passo, oppure una siepe.</li><li>Una siepe è lunga due pietre e nessuno la può attraversare, nemmeno chi l'ha piantata.</li><li>Non si può chiudere del tutto la strada a un gatto: un giro, anche lungo, deve restare.</li><li>Se i due gatti sono vicini, uno può saltare l'altro.</li></ol><p>Il telefono resta in mezzo: non c'è niente da nascondere.</p>${b('chiudi', 'Ho capito')}`;
F.azzera = () => `<h2>Azzerare le vittorie?</h2><p>Si riparte da 0 a 0.</p>${b('azzeraSi', 'Azzera')}${b('chiudi', 'Lascia così', 'sec')}`;

Object.assign(A, {
  via: inizia, lato: v => imposta(l => l.lato = +v), modo: v => imposta(l => l.modo = v), azzera: () => apri(F.azzera()), azzeraSi: () => { chiudi(); imposta(l => l.vinte = [0, 0]); },
  siepe: () => { const x = g(), [r, c] = x.pos[1 - x.t], giu = x.t === 0; // parte davanti all'altro gatto
    const lim = v => Math.max(0, Math.min(x.n - 2, v)), prove = [[giu ? r : r - 1, c], [giu ? r : r - 1, c - 1]].map(([a, d]) => ({ r: lim(a), c: lim(d), o: 'h', i: x.t }));
    prova = prove.find(s => !Regole.perche(x, s)) || prove[0]; nota(220, 0, .12, .05); vai('pianta', true); },
  gira: () => { prova.o = prova.o === 'h' ? 'v' : 'h'; nota(300, 0, .08, .05); aggiorna(); },
  lascia: () => { prova = null; vai('turno', true); },
  pianta: () => { const x = g(); if (Regole.perche(x, prova)) return; ricorda(); x.w.push({ ...prova, id: ++x.id, ...(x.modo === 'autunno' && { v: VITA + 1 }) }); x.sp[x.t]--; nota(150, 0, .2, .1); nota(196, .08, .25, .07); passaTurno(); },
  annulla: () => { const x = g(), s = x.storia.pop(); if (!s) return; x.pos = s.pos; x.w = s.w; x.sp = s.sp; x.t = s.t; nota(262, 0, .12, .05); vai('turno', true); }
});

parti({ ch: 'siepi', nomi: ['Giocatore 1', 'Giocatore 2'], lib: () => ({ t: 0, nomi: ['', ''], lato: 7, modo: 'classico', primo: 0, vinte: [0, 0] }), primo: x => x.t, inizio: 'turno', copri: { pianta: 'turno' }, scena,
  monta: () => Giardino.monta($('#giardino'), tocco), segna: f => f === 'vince' ? '' : `Tocca a ${nome(g().t)}` });
}
