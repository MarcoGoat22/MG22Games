{
/* Attenti al cactus! S.g: { modo, n, primo, mazzi:[[..],[..]], file:[[..],[..]] (in ordine), giu:[quanti in fila], di, off:[0,0], sel, chi, N, aperti:['i-k'], fiori, pt, esito, tolto } insieme: { vasi:[12], visti:[[..],[..]], punti, fiori } */
const g = () => S.g, altro = i => 1 - i, squadra = () => g()?.modo === 'insieme', TAPPE = 5, QUOTA = 28, CATTIVI = [3, 4, 4, 5, 5];
const FIG = { a: 'fiore1', b: 'fiore2', c: 'fiore3', g: 'girasole', x: 'cactus' }, vale = t => t === 'x' ? 0 : t === 'g' ? 2 : 1;
const inFila = () => g().giu[0] + g().giu[1], quota = () => L().quota, quale = (i, k) => g().aperti.includes(i + '-' + k);
function manche() { const x = g();
  if (squadra()) { const c = CATTIVI[x.n]; x.vasi = mescola([...Array(c).fill('x'), ...Array(12 - c).fill(0).map((_, i) => 'abc'[i % 3])]); const q = mescola(x.vasi.map((t, i) => t === 'x' ? i : -1).filter(i => i >= 0)), m = Math.ceil(c / 2), z = caso(2); x.visti = z ? [q.slice(0, m), q.slice(m)] : [q.slice(m), q.slice(0, m)]; Object.assign(x, { aperti: [], fiori: 0, esito: null, di: (x.primo + x.n) % 2, guarda: 0, visto: 0 }); salva(); return vai('memo1'); }
  x.file = x.mazzi.map(m => mescola(m)); Object.assign(x, { giu: [1, 1], off: [0, 0], sel: 1, chi: -1, N: 0, aperti: [], fiori: 0, esito: null, visto: 0, scelto: -1, di: (x.primo + x.n) % 2 }); salva(); x.n ? passaA({ i: x.di, poi: 'prep1', segreto: 1 }) : vai('prep1'); }
function nuova(modo) { const m = modo === 'vivaio' ? ['a', 'b', 'c', 'g', 'x'] : ['a', 'b', 'c', 'x']; S.g = { modo, n: 0, primo: caso(2), pt: [0, 0], punti: 0, mazzi: [m, m.slice()], tolto: null }; manche(); }

/* ---------- schermate ---------- */
V.home = () => `<h1>Attenti al cactus!</h1><p>Fiori e spine sotto i coperchi. Quanti ne scopri senza pungerti?</p>${tastiHome()}`;
const prepara = i => `<h2>${chi(i)}, metti in fila i tuoi vasi</h2><p>${g().tolto?.chi === i ? 'Hai perso un vaso: guarda quali ti restano. ' : ''}Entreranno in gioco da sinistra a destra. Tocca due vasi per scambiarli.</p>${b('copri', 'Copri tutto', '', i)}`;
V.prep1 = () => prepara(g().di);
V.cambio = () => `${telA(altro(g().di))}<p>I primi vasi sono coperti. ${chi(g().di)} non deve guardare.</p>${b('tocca', 'Apri')}`;
V.prep2 = () => prepara(altro(g().di));
V.gioco = () => { const x = g(), i = x.di, o = x.off[altro(i)], tot = inFila(), puo = x.giu[i] < x.file[i].length;
  if (o) return `<div class="grossa">${chi(altro(i))} scommette su ${quanti(o, 'fiore', 'fiori')}</div><p>${chi(i)}, ci credi o rilanci?</p>${passo(o + 1, tot)}<div class="due">${b('punta', `Io ${x.sel}`, 'sec')}${b('vedo', 'Fammi vedere')}</div>`;
  return `<div class="grossa">Tocca a ${chi(i)}</div><p>${puo ? 'Aggiungi un vaso, oppure scommetti su quanti fiori sai scoprire.' : 'I tuoi vasi sono tutti in fila: ora devi scommettere.'}</p>${passo(1, tot)}<div class="${puo ? 'due' : ''}">${puo ? b('aggiungi', 'Aggiungi un vaso', 'sec') : ''}${b('punta', `Ne scopro ${x.sel}`)}</div>`; };
const passo = (min, max) => { const x = g(); x.sel = Math.min(max, Math.max(min, x.sel)); return `<div class="conta"><button class="pm" data-a="meno" aria-label="Uno in meno" ${x.sel <= min ? 'disabled' : ''}>−</button><b>${quanti(x.sel, 'fiore', 'fiori')}</b><button class="pm" data-a="piu" aria-label="Uno in più" ${x.sel >= max ? 'disabled' : ''}>+</button></div>`; };
V.svela = () => { const x = g(), mie = nMie(); return `<div class="grossa">${chi(x.chi)}: ${x.fiori} di ${x.N}</div><p>${mie ? `Prima scopri i tuoi, ${mie === 1 ? 'ne manca uno' : `ne mancano ${mie}`}.` : `Ora scegli tra i vasi di ${chi(altro(x.chi))}.`}</p>`; };
const nMie = () => { const x = g(); let n = 0; for (let k = 0; k < x.giu[x.chi]; k++) if (!quale(x.chi, k)) n++; return n; };
V.esito = () => { const x = g(), e = x.esito;
  if (squadra()) return `<h2>${e === 'tutti' ? 'Che giardino!' : e === 'stop' ? 'Ci fermiamo qui' : 'Ahia, che spine!'}</h2><p>${e === 'tutti' ? `Tutti i fiori scoperti: ${x.presi} punti, 5 sono di premio.` : e === 'stop' ? `Portate a casa ${quanti(x.presi, 'punto', 'punti')}.` : `Era un cactus: dei ${quanti(x.fiori, 'fiore', 'fiori')} ne resta la metà, ${quanti(x.presi, 'punto', 'punti')}.`}</p>${b('avanti', x.n + 1 >= TAPPE ? 'Com\'è finita' : 'Prossima serra')}`;
  const fin = x.vinto >= 0; return `<h2>${e.si ? 'Che fiuto!' : 'Ahia, che spine!'}</h2><p>${e.si ? `${chi(x.chi)} ha scoperto ${quanti(x.fiori, 'fiore', 'fiori')} e prende un punto.` : `${chi(x.chi)} ha trovato ${e.suo ? 'il proprio cactus' : `il cactus di ${chi(altro(x.chi))}`} e ${x.mazzi[x.chi].length ? 'perde un vaso a caso' : 'resta senza vasi'}.`}</p>${b('avanti', fin ? 'Com\'è finita' : 'Nuova fila')}`; };
/* insieme */
V.memo1 = () => memo(g().di); V.memo2 = () => memo(altro(g().di));
const memo = i => { const x = g(); return x.guarda ? `<h2>Tienili a mente</h2><p>Questi sono cactus. L'altra persona ne vedrà di diversi.</p>` : `<h2>${chi(i)}, solo per i tuoi occhi</h2><p>Per ${L().sec} secondi vedrai ${quanti(x.visti[i].length, 'cactus', 'cactus')} nella serra. Gli altri li vede ${chi(altro(i))}.</p>` + b('guarda', 'Fammi vedere', '', i); };
V.scava = () => { const x = g(); return `<div class="grossa">${quanti(x.fiori, 'fiore', 'fiori')} su ${12 - CATTIVI[x.n]}</div><p>Parlatene e scoprite un vaso a testa: tocca a ${chi(x.di)}. Una spina e perdete metà dei fiori.</p>${b('stop', 'Ci fermiamo qui', 'sec', '', !x.fiori)}`; };
V.fine = () => { const x = g();
  if (squadra()) { const p = x.punti; return `<h2>${p >= 45 ? 'Pollice verdissimo' : p >= QUOTA ? 'Giardino in fiore' : 'Qualche cerotto'}</h2><p>${quanti(p, 'punto', 'punti')} in ${TAPPE} serre. ${x.vinto === 2 ? `Ne bastavano ${QUOTA}.` : `Per vincere ne servono ${QUOTA}.`} ${x.record ? '<b>È il vostro record.</b>' : `Il vostro record è ${L().record}.`}</p>${premio()}${tastiFine()}`; }
  return `<h2>Vince ${chi(x.vinto)}</h2><p>${x.mazzi[altro(x.vinto)].length ? `${x.pt[x.vinto]} a ${x.pt[altro(x.vinto)]}.` : `${chi(altro(x.vinto))} non ha più vasi.`} Il cactus ringrazia tutti e due.</p>${premio()}${tastiFine()}`; };

/* ---------- scena: i vasi sui ripiani ---------- */
const img = (n, c) => `<img class="${c}" src="img/${n}.webp" alt="">`;
const vaso = (i, k, t, cl) => `<button class="vaso ${cl}" data-a="apri" data-v="${i}-${k}" aria-label="Vaso ${k + 1}">${img(FIG[t], 'd')}${img(i ? 'copri_b' : 'copri_a', 'c')}</button>`;
const el = v => $(`.vaso[data-v="${v}"]`);
function disponi() { const x = g(), f = fScena(), s = $('.serra'); s.className = 'serra';
  if (!x || f === 'home' || f === 'fine') { const v = x && f === 'fine' ? x.vinto : -1; s.classList.add('una'); s.innerHTML = `<div class="ripiano">${(f === 'fine' ? (v < 0 ? ['a', 'x', 'b'] : ['c', 'a', 'b', 'g']) : ['a', 'x', 'c']).map((t, k) => vaso(k % 2, k, t, f === 'home' && k === 1 ? '' : 'aperto')).join('')}</div>`; return; }
  if (squadra()) { const m = f === 'memo1' ? x.di : f === 'memo2' ? altro(x.di) : -1; s.innerHTML = [0, 1].map(r => `<div class="ripiano sei">${x.vasi.slice(r * 6, r * 6 + 6).map((t, k) => { const n = r * 6 + k, su = x.aperti.includes(n) || (f === 'esito') || (m >= 0 && x.guarda && x.visti[m].includes(n)); return vaso(r, n, t, (su ? 'aperto' : f === 'scava' ? 'toccabile' : '') + (f === 'esito' && !x.aperti.includes(n) ? ' mai' : '')); }).join('')}</div>`).join(''); return; }
  if (f === 'prep1' || f === 'prep2') { const i = f === 'prep1' ? x.di : altro(x.di); s.classList.add('una'); s.innerHTML = `<div class="ripiano r${i}">${x.file[i].map((t, k) => vaso(i, k, t, 'aperto' + (x.scelto === k ? ' scelto' : ''))).join('')}</div>`; return; }
  s.innerHTML = [1, 0].map(i => `<div class="ripiano r${i}"><div class="targa">${chi(i)}<span style="display:flex;gap:4px">${Array.from({ length: quota() }, (_, k) => `<i class="${k < x.pt[i] ? '' : 'v'}"></i>`).join('')}</span></div>${x.file[i].map((t, k) => { const via = k >= x.giu[i], su = quale(i, k); return vaso(i, k, t, (f === 'cambio' ? '' : via ? 'via tuo' : su ? 'aperto' : f === 'svela' && (i === x.chi || !nMie()) ? 'toccabile' : '')); }).join('')}</div>`).join(''); }
const alza = v => { const e = el(v), c = $('.c', e), d = $('.d', e); e.classList.remove('toccabile'); c.style.animation = 'none'; e.classList.add('aperto'); c.style.display = 'block'; muovi(c, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-55%) rotate(-16deg)', opacity: 1, offset: .6 }, { transform: 'translateY(-85%) rotate(-24deg)', opacity: 0 }], 420).finished.then(() => c.style.display = '', () => {}); muovi(d, [{ transform: 'scale(.5,.2)' }, { transform: 'scale(.94,1.12)', offset: .6 }, { transform: 'none' }], 420, 'ease-out', 90); };
const cala = (e, r = 0) => { const c = $('.c', e); muovi(c, [{ transform: 'translateY(-90%)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .7 }, { transform: 'scale(1.06,.92)', offset: .85 }, { transform: 'none' }], 380, 'ease-in', r); setTimeout(() => S_.tocco(), FERMO ? 0 : r + 260); };
async function scena(f, calmo, k) { const x = g(), att = () => k === giro; disponi(); if (calmo) return;
  if (f === 'home') { await attesa(900); if (!att()) return; alza('1-1'); S_.colpo(); scuoti($('.serra'), 4); return; }
  if (f === 'prep1' || f === 'prep2') $$('.vaso .d').forEach((e, i) => muovi(e, [{ transform: 'translateY(30%) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], 320, MOLLA, i * 60));
  if (f === 'gioco' && x.nuovo) { const e = el(x.nuovo); x.nuovo = 0; cala(e); }
  if (f === 'fine') { $$('.vaso .d').forEach((e, i) => muovi(e, [{ transform: 'scale(0)' }, { transform: 'none' }], 420, MOLLA, i * 90)); if (x.vinto >= 0 && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } } }

let occupato = false;
async function scopri(i, k) { const x = g(), t = x.file[i][k], v = i + '-' + k; if (occupato) return; occupato = true; x.aperti.push(v); alza(v); const si = t !== 'x'; x.fiori += vale(t); salva();
  if (si) { nota(523 * 2 ** (x.fiori * 2 / 12), 0, .5); await attesa(420); } else { S_.colpo(); navigator.vibrate?.(250); await attesa(200); el(v)?.classList.add('cade'); scuoti($('.serra'), 9); S_.male(); await attesa(1100); }
  occupato = false; if (S.f !== 'svela') return;
  if (si && x.fiori < x.N) { const y = $('#carta .grossa'); y.innerHTML = `${chi(x.chi)}: ${x.fiori} di ${x.N}`; muovi(y, [{ transform: 'scale(1.15)' }, { transform: 'none' }], 240); if (i === x.chi && !nMie()) { disegna(true); } return; }
  if (si) { x.pt[x.chi]++; x.esito = { si: true }; x.tolto = null; x.vinto = x.pt[x.chi] >= quota() ? x.chi : -1; festa(); S_.bene(); }
  else { const m = x.mazzi[x.chi]; m.splice(caso(m.length), 1); x.tolto = { chi: x.chi }; x.esito = { si: false, suo: i === x.chi }; x.vinto = m.length ? -1 : altro(x.chi); }
  vai('esito'); }
async function scava(n) { const x = g(), t = x.vasi[n]; if (occupato || x.aperti.includes(n)) return; occupato = true; x.aperti.push(n); alza((n / 6 | 0) + '-' + n); const si = t !== 'x', tot = 12 - CATTIVI[x.n];
  if (si) { x.fiori++; x.di = altro(x.di); nota(523 * 2 ** (x.fiori / 12), 0, .5); salva(); await attesa(430); } else { S_.colpo(); navigator.vibrate?.(250); await attesa(200); el((n / 6 | 0) + '-' + n)?.classList.add('cade'); scuoti($('.serra'), 9); S_.male(); await attesa(1100); }
  occupato = false; if (S.f !== 'scava') return;
  if (!si) return chiudiSerra('spina'); if (x.fiori === tot) { festa(); S_.bene(); return chiudiSerra('tutti'); } disegna(true); }
function chiudiSerra(e) { const x = g(); x.esito = e; x.presi = e === 'tutti' ? x.fiori + 5 : e === 'stop' ? x.fiori : Math.floor(x.fiori / 2); x.punti += x.presi; vai('esito'); }
const mostra = () => { const x = g(), N = x.off[altro(x.di)] || x.sel; x.chi = x.off[altro(x.di)] ? altro(x.di) : x.di; x.N = Math.max(...x.off); x.fiori = 0; vai('svela'); };

Object.assign(A, {
  quota: v => imposta(l => l.quota = +v), sec: v => imposta(l => l.sec = +v),
  meno: () => { g().sel--; salva(); disegna(true); }, piu: () => { g().sel++; salva(); disegna(true); },
  copri: async i => { const x = g(); if (occupato) return; occupato = true; x.scelto = -1; $$('.vaso').forEach((e, k) => { e.classList.remove('scelto'); $('.c', e).style.display = 'block'; cala(e, k * 70); }); await attesa(FERMO ? 0 : 430 + x.file[i].length * 70); occupato = false; if (!S.g) return; vai(+i === x.di ? 'cambio' : 'gioco'); },
  tocca: () => vai('prep2'),
  aggiungi: () => { const x = g(); x.nuovo = x.di + '-' + x.giu[x.di]; x.giu[x.di]++; x.di = altro(x.di); x.sel = 1; vai('gioco'); },
  punta: () => { const x = g(); x.off[x.di] = x.sel; if (x.sel >= inFila()) { x.di = altro(x.di); return mostra(); } x.di = altro(x.di); x.sel++; vai('gioco'); },
  vedo: () => mostra(),
  apri: v => { const x = g(), [i, k] = v.split('-').map(Number), f = fScena(); if (occupato) return;
    if (f === 'prep1' || f === 'prep2') { const w = f === 'prep1' ? x.di : altro(x.di); if (x.scelto < 0) { x.scelto = k; el(v).classList.add('scelto'); return; } const a = x.scelto; x.scelto = -1; if (a !== k) { [x.file[w][a], x.file[w][k]] = [x.file[w][k], x.file[w][a]]; } salva(); const d = el(w + '-' + a).offsetLeft - el(w + '-' + k).offsetLeft; disponi(); if (a !== k) { muovi($('.d', el(w + '-' + k)), [{ transform: `translateX(${d}px)` }, { transform: 'none' }], 320); muovi($('.d', el(w + '-' + a)), [{ transform: `translateX(${-d}px)` }, { transform: 'none' }], 320); } return; }
    if (f === 'scava') return scava(k);
    if (f !== 'svela' || quale(i, k) || k >= x.giu[i]) return; if (i !== x.chi && nMie()) return scuoti($('#carta'), 3);
    if (i !== x.chi && x.modo === 'domande') { const l = L(); let d = DOMANDE.map((_, n) => n).filter(n => !l.usate.includes(n)); if (!d.length) { l.usate = []; d = DOMANDE.map((_, n) => n); } const n = d[caso(d.length)]; l.usate.push(n); salva(true); return apri(`<h2>${DOMANDE[n]}</h2><p>${chi(altro(x.chi))} risponde a voce. Può dire la verità, oppure no.</p><div class="due">${b('chiudi', 'Ci ripenso', 'sec')}${b('apriDavvero', 'Apro questo', '', v)}</div>`); }
    scopri(i, k); },
  apriDavvero: v => { chiudi(); const [i, k] = v.split('-').map(Number); scopri(i, k); },
  guarda: async i => { const x = g(), k0 = giro; x.guarda = 1; disegna(true); const k = giro; $$('.vaso.aperto').forEach(e => alza(e.dataset.v)); await attesa(L().sec * 1000 + 400); if (k !== giro || !S.g) return; x.guarda = 0; if (S.f === 'memo1') vai('memo2'); else vai('scava'); },
  stop: () => chiudiSerra('stop'),
  avanti: () => { const x = g(); if (squadra()) { if (x.n + 1 < TAPPE) { x.n++; return manche(); } const l = L(); x.vinto = x.punti >= QUOTA ? 2 : -1; if (x.punti > l.record) { x.record = l.record > 0; l.record = x.punti; salva(true); } if (x.vinto === 2) vittoria(2); return vai('fine'); }
    if (x.vinto >= 0) { vittoria(x.vinto); return vai('fine'); } x.n++; manche(); }
});
const esci0 = A.aCasa; A.aCasa = () => { if (S.g) S.g.guarda = 0; esci0(); };

parti({ ch: 'cactus', titoloPrep: 'Che cosa hai piantato?', via: 'Entriamo nella serra', colori: ['#d9446f', '#ffd166', '#1b8a8f', '#7a49cc', '#ffffff'], primo: (x, f) => ({ i: x.di, segreto: f === 'prep1' }), inizio: 'gioco', copri: { prep1: 'prep1', prep2: 'cambio' },
  modi: [['classica', 'Classica', 'In sfida: tre fiori e un cactus a testa. Scommetti su quanti fiori scopri.'], ['vivaio', 'Col girasole', 'In sfida: un vaso in più. Il girasole vale due fiori.'], ['domande', 'Domande spinose', 'In sfida: prima di aprire un vaso altrui, una domanda. Si può mentire.'], ['insieme', 'Giardinieri', 'In squadra: ognuno vede metà dei cactus per pochi secondi, poi si scava insieme.']],
  lib: () => ({ usate: [], quota: 2, sec: 5, record: 0 }), nuova, scena,
  opzioni: l => l.modo === 'insieme' ? `<section><h3>Tempo per guardare</h3>${seg('sec', [[3, '3 secondi'], [5, '5 secondi'], [8, '8 secondi']], l.sec)}</section>` : `<section><h3>Punti per vincere</h3>${seg('quota', [[1, '1 punto'], [2, '2 punti'], [3, '3 punti']], l.quota)}</section>`,
  regole: [{ fig: `<div class="f1">${['fiore1', 'fiore2', 'cactus', 'fiore3'].map(n => img(n, '')).join('')}</div>`, t: 'Tre fiori e un cactus', p: 'Di nascosto metti in fila i tuoi vasi, poi coprili. Il cactus puoi piazzarlo subito in gioco oppure lasciarlo per ultimo.' }, { fig: `<div class="f2"><b>Ne scopro 3!</b>${['copri_a', 'copri_b', 'copri_a'].map(n => img(n, '')).join('')}</div>`, t: 'Scommetti, anche per finta', p: 'A turno aggiungi un vaso coperto oppure dici quanti fiori sai scoprire. L\'altra persona può rilanciare o dirti «Fammi vedere».' }, { fig: `<div class="f3"><b>Ahia!</b>${['fiore2', 'cactus', 'copri_b'].map(n => img(n, '')).join('')}</div>`, t: 'Prima i tuoi, poi gli altri', p: 'Chi ha scommesso di più scopre prima tutti i propri vasi, poi sceglie tra quelli dell\'altra persona. Ci riesci: un punto. Trovi un cactus: perdi un vaso.' }],
  monta: () => { scenaEl.innerHTML = '<div class="serra"></div>'; if (S.g) S.g.guarda = 0; },
  segna: f => { const x = g(); return squadra() ? `<span>Serra <b>${x.n + 1}</b> di ${TAPPE}</span><span><b>${x.punti}</b> ${x.punti === 1 ? 'punto' : 'punti'}</span>` : ''; } });
self.STANZA_GESTI = { get occ() { return occupato; }, set occ(x) { occupato = x; } };
}
