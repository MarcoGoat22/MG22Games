{
/* Capolavoro!. S.g: { modo, n:quadro, ord:[indici dei quadri], k:chi tocca, fatti:quanti hanno già disegnato questo quadro, tr:tratti in corso [[x,y,...]] in un foglio 100x100, resto:secondi, op:[tratti,tratti], voti:[[a,b]...], vinto }
   Poco inchiostro: cosa:{ gr, giusta, mostra:[parole], scelta }, pt:[punti per disegno]. */
const g = () => S?.g, M = () => g()?.modo, ins = () => ['dettato', 'tratto', 'poco'].includes(M()), poco = () => M() === 'poco', altro = i => 1 - i;
const GIRI = { memoria: 3, buio: 3, dettato: 4, tratto: 3, poco: 8 }, VEDI = { memoria: 6, buio: 6, dettato: 12, tratto: 6 }, TEMPO = { memoria: 45, buio: 40, dettato: 90, poco: 60 }, META = { dettato: 40, tratto: 55, poco: 14 }, SEGNI = 12, INCH = [90, 170, 260];
const Q = () => QUADRI[g().ord[g().n]], r1 = v => Math.round(v * 10) / 10;

/* ---------- il voto del museo: quanto il disegno ricalca l'originale, spostato e ingrandito al meglio ---------- */
const campioni = i => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('d', QUADRI[i][1]); const t = s.getTotalLength(), n = Math.round(t / 1.8), o = []; for (let k = 0; k <= n; k++) { const p = s.getPointAtLength(t * k / n); o.push([p.x, p.y]); } return o; };
const infitti = tr => { const o = []; for (const l of tr) { o.push([l[0], l[1]]); for (let i = 2; i < l.length; i += 2) { const dx = l[i] - l[i - 2], dy = l[i + 1] - l[i - 1], n = Math.max(1, Math.round(Math.hypot(dx, dy) / 1.8)); for (let k = 1; k <= n; k++) o.push([l[i - 2] + dx * k / n, l[i - 1] + dy * k / n]); } } return o; };
const riq = p => { let a = 1e9, b_ = 1e9, c = -1e9, d = -1e9; for (const [x, y] of p) { a = Math.min(a, x); b_ = Math.min(b_, y); c = Math.max(c, x); d = Math.max(d, y); } return [(a + c) / 2, (b_ + d) / 2, Math.max(4, c - a), Math.max(4, d - b_)]; };
const vicino = (p, q) => { let s = 0; for (const [x, y] of p) { let m = 1e9; for (const [u, v] of q) { const d = (x - u) ** 2 + (y - v) ** 2; if (d < m) m = d; } s += Math.max(0, Math.min(1, (10 - Math.sqrt(m)) / 8.500)); } return s / p.length; };
function voto(tr, i) {
  const o = campioni(i), d = infitti(tr); if (d.length < 8) return 0; const A_ = riq(o), B = riq(d), mx = A_[2] / B[2], my = A_[3] / B[3], me = Math.sqrt(mx * my); let meg = 0;
  for (const [sx, sy] of [[1, 1], [me, me], [mx * .5 + me * .5, my * .5 + me * .5], [me * .9, me * .9], [me * 1.1, me * 1.1]]) { const t = d.map(([x, y]) => [(x - B[0]) * sx + A_[0], (y - B[1]) * sy + A_[1]]), a = vicino(o, t), c = vicino(t, o); meg = Math.max(meg, 2 * a * c / (a + c || 1)); }
  const lu = d.length / o.length, pena = lu > 1.7 ? 1.7 / lu : lu < .45 ? lu / .45 : 1; return Math.round(100 * Math.max(0, Math.min(1, (meg * pena - .42) / .54)));
}
const CRI = [[90, ['Il museo lo compra', 'Il falsario del secolo']], [75, ['Merita la sala grande', 'I critici sono in piedi']], [58, ['Una galleria seria lo prende', 'Promette molto bene']], [40, ['Arte moderna, dicono', 'Il critico piega la testa']], [22, ['Lo appendiamo in corridoio', 'Periodo sperimentale']], [0, ['Sicuri che fosse dritto?', 'Il critico chiede un bicchiere d\'acqua']]];
const critica = (v, k) => CRI.find(c => v >= c[0])[1][k % 2];

/* ---------- partita ---------- */
function nuova(modo) {
  const l = L(), x = S.g = { modo, n: 0, k: caso(2), fatti: 0, tr: [], op: [], voti: [], pt: [], festa: 0 };
  if (modo === 'poco') { const u = l.poco || []; x.ord = mescola(COSE.map((_, i) => i)).sort((a, b) => u.includes(a) - u.includes(b)).slice(0, GIRI.poco); l.poco = [...u, ...x.ord].slice(-40); prepara(); }
  else { let lib = mescola(QUADRI.map((_, i) => i).filter(i => !l.usati.includes(i))); if (lib.length < GIRI[modo]) { l.usati = []; lib = mescola(QUADRI.map((_, i) => i)); } x.ord = lib.slice(0, GIRI[modo]); l.usati.push(...x.ord); }
  vai('pronti');
}
function prepara() { const x = g(), r = mescola(COSE[x.ord[x.n]]); x.cosa = { giusta: r[caso(6)], mostra: r, scelta: '' }; }
const pulisci = () => { const x = g(); x.tr = []; delete x.resto; };

V.home = () => `<h1>Capolavoro!</h1><p>Guardate un quadro per pochi secondi e rifatelo a memoria. Il museo dà il voto.</p>${tastiHome()}`;
V.pronti = () => { const x = g(), a = chi(x.k), c = chi(altro(x.k)), s = VEDI[M()];
  const t = { memoria: [`Tocca a te`, `Hai ${s} secondi per guardare il quadro, poi lo rifai a memoria. ${c} non sbircia.`], buio: [`${a}, si disegna al buio`, `Guardi il quadro ${s} secondi, poi si spegne la luce: il dito disegna, ma il segno non si vede.`], dettato: [`${a} detta, ${c} disegna`, `${a} guarda il quadro per ${s} secondi. Poi lo descrive a forme e linee, senza mai dire che cos'è.`], tratto: ['Guardate insieme', `${s} secondi per il quadro, poi un segno a testa: quando si alza il dito tocca all'altro. ${SEGNI} segni in tutto.`], poco: [`${a} disegna`, `Leggi la parola senza farti vedere e disegnala. Meno inchiostro usi, più punti valgono se ${c} indovina.`] }[M()];
  return `${M() === 'tratto' ? `<h2>${t[0]}</h2>` : telA(x.k)}<p>${M() === 'tratto' ? '' : `${t[0]}. `}${t[1]}</p>${b(poco() ? 'inizia' : 'guarda', 'Apri')}`; };
V.guarda = () => `<h2>${Q()[0]}</h2><p>${M() === 'dettato' ? 'Guarda forme, linee e posizioni.' : 'Guarda bene ogni linea.'}</p>${b('basta', M() === 'dettato' ? 'Me lo ricordo' : 'Ora si disegna', 'sec')}`;
V.passa = () => `${telA(altro(g().k))}<p>${chi(g().k)} detta: «un cerchio grande in basso, due linee storte sopra…». Il nome del quadro non si dice.</p>${b('inizia', 'Apri')}`;
V.disegno = () => { const x = g(); return `${poco() ? `<h2>${x.cosa.giusta}</h2>` : M() === 'tratto' ? `<h2><span class="ma" style="background:${coloriTr()[x.tr.length % 2]}">Segno di ${chi(mano())}</span></h2>` : ''}<div class="${M() === 'tratto' ? '' : 'due'}">${M() === 'tratto' ? '' : M() === 'buio' ? '<p class="buio_">Il segno non si vede, ma c\'è.</p>' : b('annulla', poco() ? 'Ricomincia' : 'Togli l\'ultimo', 'sec', '', !x.tr.length)}${b('finito', 'Finito', '', '', !x.tr.length)}</div>`; };
const mano = () => { const x = g(); return (x.k + x.tr.length) % 2; };
V.indovina = () => { const x = g(); return x.pronto ? `<h2>Che cos'è?</h2><div class="scelte">${x.cosa.mostra.map((t, i) => `<button data-a="scegli" data-v="${i}">${t}</button>`).join('')}</div>` : `${telA(altro(x.k))}<p>C'è un disegno da indovinare, con sei risposte che si somigliano.</p>${b('vedi', 'Apri')}`; };
V.detto = () => { const x = g(), p = x.pt.at(-1), ok = x.cosa.scelta === x.cosa.giusta; return `<h2>${ok ? `${x.cosa.giusta}, giusto!` : `Era: ${x.cosa.giusta}`}</h2><p>${ok ? `${['', 'Tanto inchiostro: un punto.', 'Mano leggera: due punti.', 'Quasi niente inchiostro: tre punti!'][p]}` : `Sembrava: ${x.cosa.scelta}. Niente punti.`}</p>${b('dopo_', x.n + 1 >= GIRI.poco ? 'Come è finita?' : 'Il prossimo')}`; };
V.mostra = () => { const x = g(), v = x.voti.at(-1), ult = x.n + 1 >= GIRI[M()]; return `<h2>${ins() ? critica(v[0], x.n) : v[0] === v[1] ? 'Stesso voto' : `Meglio ${chi(+(v[1] > v[0]))}`}</h2>${ins() ? `<p>Il museo dà ${v[0]} su 100.</p>` : `<p>${critica(Math.max(...v), x.n)}.</p>`}${b('dopo_', ult ? 'Come è finita?' : 'Il prossimo quadro')}`; };
const somma = i => g().voti.reduce((s, v) => s + (v[i] || 0), 0), media = () => Math.round(somma(0) / Math.max(1, g().voti.length)), punti = () => g().pt.reduce((a, c) => a + c, 0);
V.fine = () => { const x = g(), w = x.vinto; if (poco()) return `<h2>${w === 2 ? 'Vi capite con due segni' : 'Serviva più inchiostro'}</h2><p>${quanti(punti(), 'punto', 'punti')} in otto disegni, ne servivano ${META.poco}. Record: ${L().poco}.</p>${w === 2 ? premio() : ''}${tastiFine()}`; if (ins()) return `<h2>${w === 2 ? 'Mostra aperta al pubblico!' : 'Mostra rimandata'}</h2><p>Voto medio ${media()}, ne serviva ${META[M()]}. Record: ${L()[M()]}.</p>${w === 2 ? premio() : ''}${tastiFine()}`; return `<h2>${w < 0 ? 'Pari merito' : `Vince ${chi(w)}!`}</h2>${punteggio(somma(0), somma(1))}${w >= 0 ? premio() : ''}${tastiFine()}`; };

/* ---------- il foglio ---------- */
const liscio = l => { if (l.length < 4) return `M${l[0]} ${l[1]}h.1`; let d = `M${l[0]} ${l[1]}`; for (let i = 2; i < l.length - 2; i += 2) d += `Q${l[i]} ${l[i + 1]} ${r1((l[i] + l[i + 2]) / 2)} ${r1((l[i + 1] + l[i + 3]) / 2)}`; return d + `L${l.at(-2)} ${l.at(-1)}`; };
const pezzi = i => QUADRI[i][1].split(/(?=M)/), COL = ['#e8452c', '#2456c9'], NERO = '#17211e';
const svg = (dd, col = NERO, cl = '') => `<svg viewBox="0 0 100 100" class="${cl}">${dd.map((d, i) => `<path d="${d}" pathLength="1" stroke="${Array.isArray(col) ? col[i % 2] : col}"/>`).join('')}</svg>`;
const quadro = (dentro, cl = '', targa = '') => `<div class="qu ${cl}"><div class="tela">${dentro}</div><img src="img/cornice.webp" alt="">${targa ? `<b class="targa">${targa}</b>` : ''}</div>`;
const traccia = (e, ms = 900, da = 0) => { const p = $$('path', e), q = ms / p.length; p.forEach((x, i) => { x.style.strokeDasharray = 1; x.animate([{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: .02 }, { strokeDashoffset: 0, opacity: 1 }], { duration: FERMO ? 1 : q, delay: FERMO ? 0 : da + i * q, fill: 'both', easing: 'ease-in-out' }).finished.then(() => x.style.strokeDasharray = 'none').catch(() => {}); }); };
const inch = () => infitti(g().tr).length * 1.8, coloriTr = () => M() === 'tratto' ? (g().k ? [COL[1], COL[0]] : COL) : NERO;
let foglio = null, li = null;
function dipingi() { const e = $('.fo svg'); if (!e) return; const x = g(), c = coloriTr(); e.innerHTML = M() === 'buio' ? '' : x.tr.map((l, i) => `<path d="${liscio(l)}" stroke="${Array.isArray(c) ? c[i % 2] : c}"/>`).join(''); barra(); }
function barra() { const e = $('.bar i'); if (!e) return; const x = g(); if (poco()) { const v = Math.min(1, inch() / INCH[2]); e.style.transform = `scaleX(${1 - v})`; e.parentNode.dataset.p = inch() <= INCH[0] ? 3 : inch() <= INCH[1] ? 2 : 1; $('.bar b').textContent = `Vale ${quanti(+e.parentNode.dataset.p, 'punto', 'punti')}`; } else if (M() === 'tratto') { e.style.transform = `scaleX(${1 - x.tr.length / SEGNI})`; $('.bar b').textContent = `${quanti(SEGNI - x.tr.length, 'segno', 'segni')}`; } }
const dove = e => { const r = foglio.getBoundingClientRect(); return [r1(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))), r1(Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)))]; };
function giu(e) { if (li || S.f !== 'disegno' || !foglio || foglio.dataset.chiuso) return; e.preventDefault(); try { foglio.setPointerCapture(e.pointerId); } catch {} const x = g(); li = { id: e.pointerId, l: dove(e) }; x.tr.push(li.l); if (M() !== 'buio') { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), c = coloriTr(); p.setAttribute('stroke', Array.isArray(c) ? c[(x.tr.length - 1) % 2] : c); p.setAttribute('d', liscio(li.l)); $('.fo svg').append(p); li.p = p; } soffio(0, .05, 2600, .05); }
function mosso(e) { if (!li || e.pointerId !== li.id) return; const [a, c] = dove(e), l = li.l, d = Math.hypot(a - l.at(-2), c - l.at(-1)); if (d < 1) return; l.push(a, c); li.p?.setAttribute('d', liscio(l)); if ((li.s = (li.s || 0) + d) > 9) { li.s = 0; soffio(0, .05, 2000 + Math.random() * 900, .035); } if (poco()) { barra(); if (inch() >= INCH[2]) { su(e); foglio.dataset.chiuso = 1; S_.colpo(); scuoti($('.fo'), 4); setTimeout(() => S.f === 'disegno' && A.finito(), 700); } } }
function su(e) { if (!li || e.pointerId !== li.id) return; li = null; const x = g(); salva(); disegna_(); if (M() === 'tratto' && x.tr.length >= SEGNI) { foglio.dataset.chiuso = 1; setTimeout(() => S.f === 'disegno' && A.finito(), 700); } }
function disegna_() { carta.innerHTML = `<div>${V.disegno()}</div>`; barra(); }
async function orologio(sec, fatto) { const q = giro, t0 = performance.now(), e = $('.bar i'), x = g(); let u = -1; while (q === giro) { const r = sec - (performance.now() - t0) / 1000, s = Math.max(0, Math.ceil(r)); if (S.f === 'disegno') x.resto = s; if (!poco() || S.f === 'guarda') { if (e) e.style.transform = `scaleX(${Math.max(0, r / (S.f === 'guarda' ? VEDI[M()] : TEMPO[M()]))})`; } if (s !== u) { u = s; const n = $('.bar b'); if (n && !poco()) n.textContent = s; if (s <= 5 && s) nota(660, 0, .08, .1); } if (r <= 0) return fatto(); await attesa(80); } }

/* ---------- comandi ---------- */
Object.assign(A, {
  guarda: () => { pulisci(); vai('guarda'); }, basta: () => vai(M() === 'dettato' ? 'passa' : 'disegno'), inizia: () => { pulisci(); vai('disegno'); },
  annulla: () => { const x = g(); if (poco()) x.tr = []; else x.tr.pop(); salva(); dipingi(); disegna_(); },
  finito: () => { const x = g(); li = null; if (S.f !== 'disegno') return; if (poco()) { x.pronto = 0; return vai('indovina'); } const v = voto(x.tr, x.ord[x.n]); if (ins()) { x.op = [x.tr]; x.voti.push([v]); return vai('mostra'); } x.op[x.k] = x.tr; (x.vt ||= [])[x.k] = v; if (++x.fatti < 2) { x.k = altro(x.k); pulisci(); return vai('pronti'); } x.voti.push([...x.vt]); vai('mostra'); },
  vedi: () => { g().pronto = 1; vai('indovina'); },
  scegli: v => { const x = g(), c = x.cosa; c.scelta = c.mostra[v]; const ok = c.scelta === c.giusta, i = inch(); x.pt.push(ok ? i <= INCH[0] ? 3 : i <= INCH[1] ? 2 : 1 : 0); ok ? S_.bene() : S_.male(); vai('detto'); },
  dopo_: () => { const x = g(), l = L(); if (++x.n < GIRI[M()]) { x.fatti = 0; x.k = ins() ? altro(x.k) : x.k; x.vt = []; pulisci(); if (poco()) prepara(); return vai('pronti'); }
    if (ins()) { const v = poco() ? punti() : media(); l[M()] = Math.max(l[M()], v); x.vinto = v >= META[M()] ? 2 : -1; } else { const a = somma(0), c = somma(1); x.vinto = a === c ? -2 : +(c > a); }
    if (x.vinto >= 0) vittoria(x.vinto); else salva(true); vai('fine'); }
});

/* ---------- scena ---------- */
let casa_ = caso(QUADRI.length);
function conta(e, v, da) { const q = giro; if (FERMO) return e.textContent = v; e.textContent = '0'; setTimeout(async () => { const t0 = performance.now(); while (q === giro) { const k = Math.min(1, (performance.now() - t0) / 700); e.textContent = Math.round(v * (1 - (1 - k) ** 3)); if (k === 1) return muovi(e, [{ transform: 'scale(1.35)' }, { transform: 'none' }], 260, MOLLA); await attesa(30); } }, da); }
function scena(f, calmo) {
  const x = g(), T = $('.sala'); foglio = null; li = null; const cade = () => calmo || $$('.qu').forEach((e, i) => muovi(e, [{ transform: 'translateY(-130%) rotate(-5deg)' }, { transform: 'translateY(0) rotate(4deg)', offset: .6 }, { transform: 'rotate(-2deg)', offset: .8 }, { transform: 'none' }], 620, 'ease-out', i * 110));
  scenaEl.className = f === 'disegno' && M() === 'buio' ? 'notte' : '';
  if (!x || f === 'home') { T.innerHTML = quadro(svg(pezzi(casa_)), 'solo', QUADRI[casa_][0]); cade(); if (!calmo) traccia($('.tela'), 1700, 450); casa_ = (casa_ + 1 + caso(5)) % QUADRI.length; return; }
  if (f === 'pronti' || f === 'passa') { T.innerHTML = quadro(`<div class="telo"><b>?</b></div>`, 'solo', poco() ? `Disegno ${x.n + 1} di ${GIRI.poco}` : `Quadro ${x.n + 1} di ${GIRI[M()]}`); return cade(); }
  if (f === 'guarda') { T.innerHTML = quadro(svg(pezzi(x.ord[x.n])), 'solo') + '<div class="bar"><i></i><b></b></div>'; muovi($('.tela'), [{ clipPath: 'inset(0 50%)' }, { clipPath: 'inset(0 0)' }], 320); return void orologio(VEDI[M()], () => A.basta()); }
  if (f === 'disegno') { T.innerHTML = `<div class="fo"><svg viewBox="0 0 100 100"></svg></div><div class="bar"><i></i><b></b></div>`; foglio = $('.fo'); dipingi(); if (!calmo) muovi(foglio, [{ transform: 'translateY(40px) rotate(3deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 280); if (TEMPO[M()] && !poco()) orologio(x.resto || TEMPO[M()], () => { S_.colpo(); A.finito(); }); return; }
  if (f === 'indovina' || f === 'detto') { T.innerHTML = quadro(x.pronto ? svg(x.tr.map(liscio)) : '<div class="telo"><b>?</b></div>', 'solo'); if (!x.pronto) return cade(); if (f === 'indovina' && !calmo) traccia($('.tela'), 900, 100); if (f === 'detto' && !calmo) x.cosa.scelta === x.cosa.giusta ? muovi($('.qu'), [{ transform: 'scale(1.09)' }, { transform: 'none' }], 420, MOLLA) : muovi($('.qu'), [{ transform: 'none' }, { transform: 'rotate(9deg)', offset: .5 }, { transform: 'rotate(6deg)' }], 420); return; }
  if (f === 'mostra') { const v = x.voti.at(-1), o = x.ord[x.n], ori = svg(pezzi(o)); const op = i => quadro(svg(x.op[i].map(liscio), M() === 'tratto' ? (x.k ? [COL[1], COL[0]] : COL) : NERO), 'op') ;
    T.innerHTML = ins() ? `<div class="mo due__">${quadro(ori, 'or', 'Originale')}${op(0)}</div><div class="vt"><b class="v0"></b></div>` : `<div class="mo tre__">${quadro(ori, 'or', Q()[0])}<div>${op(0)}<p>${chi(0)}<b class="v0"></b></p></div><div>${op(1)}<p>${chi(1)}<b class="v1"></b></p></div></div>`;
    cade(); $$('.op .tela').forEach((e, i) => { if (!calmo) traccia(e, 1000, 500 + i * 300); }); [0, 1].forEach(i => { const e = $('.v' + i); if (e) calmo ? e.textContent = v[i] : conta(e, v[i], 1500 + i * 300); }); if (!calmo) setTimeout(() => S.f === 'mostra' && (Math.max(...v) >= 58 ? S_.bene() : S_.male()), 2200); return; }
  if (f === 'fine') { const t = x.op.filter(Boolean); T.innerHTML = poco() ? quadro(svg(x.tr.map(liscio)), 'solo', 'Ultima opera') : t.length > 1 && x.vinto >= 0 ? quadro(svg(x.op[x.vinto].map(liscio)), 'solo', chi(x.vinto)) : quadro(svg(t[0].map(liscio)), 'solo', Q0()); cade(); if (!calmo) traccia($('.tela'), 900, 400); if (!x.festa) { x.festa = 1; salva(); if (x.vinto >= 0) { festa(); S_.festa(); } else S_.male(); } }
}
const Q0 = () => QUADRI[g().ord.at(-1)][0];
scenaEl.addEventListener('pointerdown', e => { if (e.target.closest('.fo')) giu(e); }); scenaEl.addEventListener('pointermove', mosso); for (const n of ['pointerup', 'pointercancel']) scenaEl.addEventListener(n, su);
scenaEl.addEventListener('touchmove', e => { if (S.f === 'disegno') e.preventDefault(); }, { passive: false });

const F_ = h => `<div class="f">${h}</div>`;
parti({ ch: 'capolavoro', titoloPrep: 'Apre la mostra', via: 'Si comincia', colori: ['#e8452c', '#f2b632', '#2456c9', '#ffffff', '#f7a9b8'], inizio: 'pronti', copri: { guarda: 'pronti' },
  modi: [['memoria', 'A memoria', 'In sfida: sei secondi per guardare, poi rifai il quadro. Tre quadri.'], ['buio', 'A luci spente', 'In sfida: disegni senza vedere il segno. Si scopre alla fine.'], ['dettato', 'Sotto dettatura', 'Insieme: chi ha visto il quadro lo descrive, l\'altro lo disegna.'], ['tratto', 'Un segno a testa', 'Insieme: lo stesso quadro, un segno per uno.'], ['poco', 'Poco inchiostro', 'Insieme: una parola da far capire con meno segno possibile.']],
  lib: () => ({ usati: [], dettato: 0, tratto: 0, poco: 0 }), nuova, scena, opzioni: () => '',
  regole: [{ fig: F_(quadro(svg(pezzi(2)))), t: 'Guarda il quadro', p: 'Avete pochi secondi. Guardate le linee, quante sono e dove stanno: poi il quadro sparisce.' }, { fig: F_(`<div class="fo fin">${svg(['M23 30L34 41C45 35 55 36 66 40L77 22L75 60C73 76 62 80 49 81C33 80 25 70 23 56Z', 'M40 55V59', 'M60 54V60', 'M47 67H55'])}</div>`), t: 'Rifallo col dito', p: 'Disegna sul foglio bianco. Più il disegno somiglia all\'originale, più il voto sale. Grandezza e posizione non contano.' }, { fig: F_('<div class="voto_"><b>87</b><span>su 100</span></div>'), t: 'Il museo dà il voto', p: 'Scarabocchi e linee in più lo abbassano. Certe modalità sono in sfida, altre insieme per una media da raggiungere.' }],
  monta: () => { scenaEl.innerHTML = '<div class="sala"></div>'; },
  segna: f => { const x = g(); if (!x) return ''; if (f === 'guarda' || f === 'disegno' || (f === 'fine' && !ins())) return ''; return poco() ? `<span>Disegno <b>${Math.min(x.n + 1, 8)}/8</b></span><span>Punti <b>${punti()}/${META.poco}</b></span>` : ins() ? `<span>Quadro <b>${Math.min(x.n + 1, GIRI[M()])}/${GIRI[M()]}</b></span>${x.voti.length ? `<span>Media <b>${media()}/${META[M()]}</b></span>` : ''}` : [0, 1].map(i => `<span class="${f === 'pronti' && x.k === i ? 'tocca' : ''}">${chi(i)}<b>${f === 'mostra' ? somma(i) - x.voti.at(-1)[i] : somma(i)}</b></span>`).join(''); } });
}
