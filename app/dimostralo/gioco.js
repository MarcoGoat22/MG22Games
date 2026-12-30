{
/* Dimostralo! S.g: { modo, n, primo, cat, off:[ultima offerta di ognuno], di (chi parla), chi (chi prova), N, fatte, sec, pt, punti, vale, esito } */
const g = () => S.g, META = 5, TAPPE = 6, QUOTA = 9, lampo = () => g().modo === 'ping', squadra = () => g().modo === 'insieme';
const altro = i => 1 - i, cat = () => `<div class="cat">${CATEGORIE[g().cat]}</div>`;
let oro = 0, scad = 0; // orologio: vive solo mentre si gioca
function pesca() { const l = L(); let v = CATEGORIE.map((_, i) => i).filter(i => !l.usate.includes(i)); if (!v.length) { l.usate = []; v = CATEGORIE.map((_, i) => i); } g().cat = v[caso(v.length)]; l.usate.push(g().cat); }
function manche() { const x = g(); pesca(); Object.assign(x, { off: [0, 0], di: (x.primo + x.n) % 2, chi: -1, N: 0, fatte: 0, sel: 3, vale: 1, esito: null, cambi: 0 }); salva(true); x.n && x.modo === 'buio' ? passaA({ i: x.di, poi: 'buio1', segreto: 1 }) : vai({ asta: 'offri', buio: 'buio1', ping: 'via_', insieme: 'scala' }[x.modo]); }
function nuova(modo) { S.g = { modo, n: 0, primo: caso(2), pt: [0, 0], punti: 0 }; manche(); }

/* ---------- schermate ---------- */
const passo = min => { const x = g(); if (x.sel < min) x.sel = min; return `<div class="conta"><button class="pm" data-a="meno" aria-label="Una in meno" ${x.sel <= min ? 'disabled' : ''}>−</button><b>${x.sel}</b><button class="pm" data-a="piu" aria-label="Una in più" ${x.sel >= 40 ? 'disabled' : ''}>+</button></div>`; };
const cambia = () => g().cambi < 2 ? link('cambia', 'Un\'altra categoria') : '';
V.home = () => `<h1>Dimostralo!</h1><p>Quante ne sai dire? Spara un numero. Se nessuno ci crede, il tempo parte.</p>${tastiHome()}`;
V.offri = () => { const x = g(), o = x.off[altro(x.di)];
  return o ? `${cat()}<p>${chi(altro(x.di))} dice di saperne dire <b>${o}</b>. ${chi(x.di)}, che fai?</p>${passo(o + 1)}<div class="due">${b('dico', `Ne so ${x.sel}`, 'sec')}${b('sfida', 'Dimostralo!')}</div>`
    : `${cat()}<p>${chi(x.di)}, quante ne sai dire in ${L().sec} secondi?</p>${passo(1)}${b('dico', `Ne so ${x.sel}`)}${cambia()}`; };
const buio = i => `${cat()}<p>${chi(i)}, scegli di nascosto: quante ne sai dire in ${L().sec} secondi?</p>${passo(1)}${b('segreto', 'Nascondi il numero', '', i)}${i === g().di ? cambia() : ''}`;
V.buio1 = () => buio(g().di);
V.cambio = () => { const i = altro(g().di); return `${telA(i)}<p>Il primo numero è coperto. ${chi(altro(i))} non deve guardare.</p>${b('tocca', 'Apri')}`; };
V.buio2 = () => buio(altro(g().di));
V.scopri = () => { const x = g(); return `${cat()}<p>${x.pari ? `Stesso numero! Prova ${chi(x.chi)}, e stavolta vale 2 punti.` : `${chi(x.chi)} ha detto di più: ora lo deve dimostrare.`}</p>${b('pronti', 'Avanti')}`; };
V.pronti = () => { const x = g(); return `${cat()}<p>${chi(x.chi)} deve dirne <b>${x.N}</b> in ${L().sec} secondi. Il telefono lo tiene ${chi(altro(x.chi))}, che conta le risposte giuste.</p>${b('parti', 'Via al tempo!', 'grande')}`; };
V.prova = () => { const x = g(); return `${cat()}${b('buona', squadra() ? 'Detta!' : 'Giusta!', 'grande')}<div class="due">${b('togli', 'Togli l\'ultima', 'sec', '', !x.fatte)}${b('basta', squadra() ? 'Ci arrendiamo' : 'Si arrende', 'sec')}</div>`; };
V.via_ = () => { const x = g(); return `${cat()}<p>Una a testa, senza ripetere. Avete ${L().ping} secondi per ogni risposta: dilla e tocca il tasto. Comincia ${chi(x.di)}.</p>${b('partiPing', 'Via!', 'grande')}${cambia()}`; };
V.ping = () => { const x = g(); return `${cat()}<p>Tocca a <b>${chi(x.di)}</b></p>${b('detta', 'Detta!', 'grande' + (x.di ? ' sec' : ''))}${b('nonvale', 'L\'ultima non valeva', 'oro', '', !x.fatte)}`; };
V.scala = () => { const x = g(); return `${cat()}<p>Una a testa, prima ${chi(x.di)}. Quanto in alto puntate, in ${L().sec} secondi?</p><div class="scelte">${[[8, 1], [12, 2], [16, 3]].map(([n, p]) => `<button class="b ${p === 2 ? 'sec' : p === 3 ? 'oro' : ''}" data-a="punta" data-v="${n}-${p}"><b>${n}</b><small>${quanti(p, 'punto', 'punti')}</small></button>`).join('')}</div>${cambia()}`; };
V.esito = () => { const x = g(), e = x.esito; let t, p;
  if (squadra()) { t = e.si ? 'Din don!' : 'Niente campana'; p = e.si ? `${x.N} su ${x.N}: ${quanti(x.vale, 'punto', 'punti')} per voi.` : `Ne avete dette ${x.fatte} su ${x.N}.`; }
  else if (lampo()) { t = `Punto a ${chi(e.a)}`; p = e.no ? `La risposta di ${chi(altro(e.a))} non valeva.` : `${chi(altro(e.a))} non ha trovato la risposta dopo ${quanti(x.fatte, 'risposta giusta', 'risposte giuste')}.`; }
  else { t = e.si ? 'Dimostrato!' : 'Era un bluff'; p = e.si ? `${chi(x.chi)} ne ha dette ${x.N} e prende ${quanti(x.vale, 'punto', 'punti')}.` : `${chi(x.chi)} si ferma a ${x.fatte} su ${x.N}: ${quanti(x.vale, 'punto', 'punti')} a ${chi(e.a)}.`; }
  return `<h2>${t}</h2><p>${p}</p>${b('avanti', finito() ? 'Com\'è finita' : 'Prossima categoria')}`; };
const finito = () => squadra() ? g().n + 1 >= TAPPE : Math.max(...g().pt) >= META;
V.fine = () => { const x = g();
  if (squadra()) { const q = x.punti; return `<h2>${q >= 13 ? 'Re del luna park' : q >= QUOTA ? 'La campana suona per voi' : 'Il martello pesava'}</h2><p>${quanti(q, 'punto', 'punti')} in ${TAPPE} categorie. ${x.vinto === 2 ? `Ne bastavano ${QUOTA}.` : `Per vincere ne servono ${QUOTA}.`} ${x.record ? '<b>È il vostro record.</b>' : `Il vostro record è ${L().record}.`}</p>${premio()}${tastiFine()}`; }
  return `<h2>Vince ${chi(x.vinto)}</h2><p>${Math.max(...x.pt)} a ${Math.min(...x.pt)}. ${chi(altro(x.vinto))} può sempre chiedere la rivincita.</p>${premio()}${tastiFine()}`; };

/* ---------- scena: la torre del luna park ---------- */
const altezza = k => { const n = tacche(); return Math.min(100, k / n * 100); };
const tacche = () => { const x = g(); if (!x) return 10; if (lampo()) return Math.max(10, Math.ceil((x.fatte + 1) / 10) * 10); return x.N || Math.max(10, x.sel, ...x.off); };
function scala() { const n = tacche(), ogni = Math.ceil(n / 10), f = g()?.fatte || 0; $('.scala').innerHTML = Array.from({ length: n }, (_, i) => i + 1).filter(i => (n - i) % ogni === 0).map(i => `<i class="${['prova', 'ping', 'esito'].includes(S.f) && i <= f ? 'preso' : ''}" style="bottom:${i / n * 100}%"></i><b style="bottom:${i / n * 100}%">${i}</b>`).join(''); }
const peso = k => $('.peso').style.bottom = 10 + altezza(k) * .71 + '%';
const cartello = (i, a, c, d = '', cl = '') => { const e = $$('#scena .cartello')[i]; e.className = `cartello ${i ? 'd' : ''} ${c === '' ? 'muto' : ''} ${cl}`; e.innerHTML = `<span>${a}</span><b>${c}</b>${d ? `<small>${d}</small>` : ''}`; };
const din = () => { muovi($('.campana'), [0, 16, -13, 9, -6, 3, 0].map(v => ({ rotate: v + 'deg' })), 900, 'ease-out'); [1320, 2640, 3510].forEach((f, i) => nota(f, 0, 1.6 - i * .4, .09 / (i + 1), 'sine')); };
const martella = () => { muovi($('.martello'), [{ rotate: '0deg' }, { rotate: '26deg', offset: .35 }, { rotate: '-52deg', offset: .6 }, { rotate: '-46deg', offset: .75 }, { rotate: '0deg' }], 620, 'ease-in-out'); setTimeout(() => { S_.colpo(); scuoti($('.gioco'), 4); }, FERMO ? 0 : 370); };
function cartelli() { const x = g(), f = fScena();
  if (!x || f === 'home') { cartello(0, '', ''); cartello(1, '', ''); return; }
  if (f === 'offri') [0, 1].forEach(i => cartello(i, chi(i), x.off[i] || (i === x.di ? '?' : ''), x.off[i] ? 'ne so dire' : 'tocca a te'));
  else if (['buio1', 'buio2', 'cambio'].includes(f)) [0, 1].forEach(i => { const ora = f !== 'cambio' && i === (f === 'buio1' ? x.di : altro(x.di)), dopo_ = i === altro(x.di) && f !== 'buio2'; cartello(i, chi(i), ora ? '?' : dopo_ ? '' : '✓', ora ? 'sceglie' : 'ha scelto'); });
  else if (f === 'scopri') [0, 1].forEach(i => cartello(i, chi(i), x.off[i], 'ne so dire'));
  else if (f === 'pronti') { cartello(0, 'Da dire', x.N); cartello(1, 'Secondi', L().sec); }
  else if (f === 'prova') { cartello(0, 'Dette', x.fatte, 'di ' + x.N); cartello(1, 'Secondi', resta()); }
  else if (f === 'ping') { cartello(0, 'Dette', x.fatte); cartello(1, 'Secondi', resta()); }
  else if (f === 'esito') { const s = squadra(); cartello(0, s ? 'Punti' : chi(0), s ? x.punti : x.pt[0], s ? `ne servono ${QUOTA}` : 'punti'); s ? cartello(1, 'Dette', x.fatte, 'di ' + x.N) : cartello(1, chi(1), x.pt[1], 'punti'); }
  else { cartello(0, '', ''); cartello(1, '', ''); } }
const resta = () => Math.max(0, Math.ceil((scad - Date.now()) / 1000));
function orologio(sec, k, fine) { clearInterval(oro); scad = Date.now() + sec * 1000; let u = -1; const giro_ = () => { if (!['prova', 'ping'].includes(S.f)) return clearInterval(oro); const r = resta(); if (r !== u) { u = r; const e = $$('#scena .cartello')[1]; $('b', e).textContent = r; e.classList.toggle('fretta', r <= 5); if (r <= 5 && r) { nota(880, 0, .12, .08, 'square'); muovi(e, [{ scale: 1.12 }, { scale: 1 }], 220); } } if (Date.now() >= scad) { clearInterval(oro); fine(); } }; oro = setInterval(giro_, 100); giro_(); }
async function scena(f, calmo, k) { const x = g(), att = () => k === giro; scala(); cartelli();
  if (f === 'home') { peso(0); if (calmo) return; await attesa(500); if (!att()) return; martella(); await attesa(400); if (!att()) return; peso(10); await attesa(330); if (!att()) return; din(); await attesa(900); if (att()) peso(0); return; }
  if (calmo && f !== 'esito') return;
  if (f === 'offri') peso(Math.max(...x.off));
  if (['buio1', 'buio2', 'cambio', 'scala', 'via_'].includes(f)) peso(0);
  if (f === 'scopri') { peso(0); martella(); await attesa(400); if (att()) peso(x.N); $$('#scena .cartello').forEach(e => muovi(e, [{ transform: 'rotateY(90deg)' }, { transform: 'none' }], 360, MOLLA)); }
  if (f === 'pronti') { peso(0); setTimeout(() => att() && S_.colpo(), 260); }
  if (f === 'esito' && !x.visto) { x.visto = 1; salva(); if (x.esito.si) { din(); festa(); S_.festa(); } else { S_.male(); if (!lampo()) { peso(0); setTimeout(() => { if (att()) { S_.colpo(); scuoti($('.gioco'), 5); } }, 300); } else din(); } } else if (f === 'esito') peso(x.esito.si ? x.N : 0);
  if (f === 'fine') { peso(x.vinto >= 0 ? tacche() : 0); if (x.vinto >= 0 && !x.festa) { x.festa = 1; salva(); martella(); setTimeout(() => att() && din(), 600); festa(); S_.festa(); } } }
function chiudiProva(si) { clearInterval(oro); const x = g(); x.visto = 0; x.esito = { si, a: si ? x.chi : altro(x.chi) }; if (squadra()) { if (si) x.punti += x.vale; } else x.pt[x.esito.a] += x.vale; navigator.vibrate?.(si ? 60 : 200); vai('esito'); }
function chiudiPing(a, no) { clearInterval(oro); const x = g(); x.visto = 0; x.esito = { a, no, si: false }; x.pt[a]++; navigator.vibrate?.(200); vai('esito'); }
const batti = () => { scala(); cartelli(); peso(g().fatte); };

Object.assign(A, {
  sec: v => imposta(l => l.sec = +v), ping: v => imposta(l => l.ping = +v),
  meno: () => { g().sel--; ritocca(); }, piu: () => { g().sel++; ritocca(); },
  cambia: () => { g().cambi++; pesca(); salva(true); disegna(true); muovi($('.cat'), [{ transform: 'rotateX(90deg)' }, { transform: 'none' }], 300, MOLLA); },
  dico: () => { const x = g(); x.off[x.di] = x.sel; x.di = altro(x.di); x.sel++; vai('offri'); martella(); },
  sfida: () => { const x = g(); x.chi = altro(x.di); x.N = x.off[x.chi]; vai('pronti'); },
  segreto: i => { const x = g(); x.off[i] = x.sel; x.sel = 3; if (+i === x.di) return vai('cambio'); x.pari = x.off[0] === x.off[1]; x.chi = x.pari ? caso(2) : x.off[0] > x.off[1] ? 0 : 1; x.vale = x.pari ? 2 : 1; x.N = x.off[x.chi]; vai('scopri'); },
  tocca: () => vai('buio2'), pronti: () => vai('pronti'), punta: v => { const [n, p] = v.split('-').map(Number), x = g(); x.N = n; x.vale = p; x.chi = 2; parti_(); },
  parti: () => parti_(),
  buona: () => { const x = g(); x.fatte++; nota(440 * 2 ** (x.fatte / 12), 0, .25, .1); salva(); if (x.fatte >= x.N) { scala(); peso(x.fatte); setTimeout(() => S.f === 'prova' && chiudiProva(true), 330); $$('#carta button').forEach(e => e.disabled = true); clearInterval(oro); return; } batti(); $('[data-a=togli]').disabled = false; },
  togli: () => { const x = g(); if (x.fatte) x.fatte--; batti(); $('[data-a=togli]').disabled = !x.fatte; salva(); }, basta: () => chiudiProva(false),
  partiPing: () => { vai('ping'); martella(); orologio(L().ping + 1, giro, () => chiudiPing(altro(g().di))); },
  detta: () => { const x = g(); x.fatte++; x.di = altro(x.di); nota(440 * 2 ** ((x.fatte % 13) / 12), 0, .25, .1); salva(); disegna(true); peso(x.fatte); orologio(L().ping, giro, () => chiudiPing(altro(g().di))); },
  nonvale: () => chiudiPing(g().di, 1),
  avanti: () => { const x = g(); if (!finito()) { x.n++; return manche(); } const l = L(); if (squadra()) { x.vinto = x.punti >= QUOTA ? 2 : -1; if (x.punti > l.record) { x.record = l.record > 0; l.record = x.punti; salva(true); } } else x.vinto = x.pt[0] > x.pt[1] ? 0 : 1; if (x.vinto >= 0) vittoria(x.vinto); vai('fine'); }
});
const parti_ = () => { vai('prova'); martella(); orologio(L().sec, giro, () => chiudiProva(false)); };
function ritocca() { salva(); const s = carta.scrollTop; disegna(true); carta.scrollTop = s; scala(); if (S.f === 'offri') { const c = $$('#scena .cartello')[g().di]; } }

const I = (n, cl = '') => `<img class="${cl}" src="img/${n}.webp" alt="">`;
parti({ ch: 'dimostralo', titoloPrep: 'Chi la spara più grossa?', via: 'Al martello!', colori: ['#c9251c', '#f2b134', '#14586a', '#fbe9c6'], primo: (x, f) => ({ i: x.di, segreto: f === 'buio1' }), inizio: 'offri', copri: { buio1: 'buio1', buio2: 'cambio', prova: 'pronti', ping: 'via_' },
  modi: [['asta', 'Rilancio', 'In sfida: si alza a turno il numero, finché uno dice «Dimostralo!».'], ['buio', 'Al buio', 'In sfida: scegliete il numero di nascosto. Chi ha detto di più lo dimostra.'], ['ping', 'Botta e risposta', 'In sfida: una a testa, pochi secondi. Chi si blocca perde il punto.'], ['insieme', 'Tutti e due al martello', 'In squadra: sei categorie, scegliete quanto rischiare.']],
  lib: () => ({ usate: [], sec: 45, ping: 8, record: 0 }), nuova, scena,
  opzioni: l => l.modo === 'ping' ? `<section><h3>Tempo per ogni risposta</h3>${seg('ping', [[5, '5 secondi'], [8, '8 secondi'], [12, '12 secondi']], l.ping)}</section>` : `<section><h3>Tempo per dimostrarlo</h3>${seg('sec', [[30, '30 secondi'], [45, '45 secondi'], [60, '60 secondi']], l.sec)}</section>`,
  regole: [{ fig: '<div class="f1"><div class="cartello"><span>Tu</span><b>6</b><small>ne so dire</small></div><div class="cartello d"><span>Io</span><b>8</b><small>ne so dire</small></div></div>', t: 'Spara un numero', p: 'Esce una categoria, per esempio «Formaggi». A turno dite quanti ne sapreste nominare, alzando sempre il numero. Potete anche bluffare.' }, { fig: `<div class="f2"><div class="cartello d"><b>8</b><small>Dimostralo!</small></div>${I('martello')}</div>`, t: 'Non ci credi?', p: 'Tocca «Dimostralo!». Chi ha detto l\'ultimo numero deve elencarli davvero prima che finisca il tempo. L\'altra persona tiene il telefono e conta quelli giusti.' }, { fig: `<div class="f3">${I('torre', 't')}${I('peso', 'p')}${I('campana', 'c')}</div>`, t: 'Fai suonare la campana', p: `Se arrivi al numero, la campana suona e il punto è tuo. Se il tempo finisce prima, il punto va a chi non ti ha creduto. Vince chi arriva a ${META}.` }],
  monta: () => { scenaEl.innerHTML = `<div class="gioco"><div class="cartello muto"></div><div class="asta">${I('torre', 'torre')}<div class="scala"></div>${I('campana', 'campana')}${I('base', 'base')}${I('peso', 'peso')}${I('martello', 'martello')}</div><div class="cartello d muto"></div></div>`; },
  segna: f => { const x = g(); return squadra() ? `<span>Categoria <b>${x.n + 1}</b> di ${TAPPE}</span><span><b>${x.punti}</b> ${x.punti === 1 ? 'punto' : 'punti'}</span>` : punteggio(x.pt[0], x.pt[1], f === 'offri' || f === 'ping' ? x.di : -1); } });
}
