{
/* Una pallina di troppo. S.g: { modo, n, primo, mazzo:[], scarti:[], coni:[{ n:[numeri], mod:[2,4..,'x'], panna, st:'su'|'fermo'|'giu', dop }], di, pt, punti, tris:{chi,n}, sceglie:carta, cons } */
const g = () => S?.g, altro = i => 1 - i, squadra = () => g()?.modo === 'insieme', CONI = 6, META = 105, META7 = 15;
const GUSTI = ['ghiaccio', 'liquirizia', 'amarena', 'puffo', 'mango', 'vaniglia', 'mirtillo', 'nocciola', 'menta', 'limone', 'fragola', 'cioccolato', 'pistacchio'];
const numeri = () => { const a = [0]; for (let i = 1; i < 13; i++) for (let k = 0; k < i; k++) a.push(i); return a; }, MOD = [2, 4, 6, 8, 10, 'x'];
const carte = m => [...numeri(), ...MOD.map(v => 'm' + v), ...(m === 'classica' ? ['f', 'f', 'f', 't', 't', 't', 'p', 'p', 'p'] : m === 'assaggio' ? [] : ['p', 'p', 'p'])];
const vuoto = () => ({ n: [], mod: [], panna: 0, st: 'su' }), somma = c => (c.n.reduce((a, b) => a + b, 0) * (c.mod.includes('x') ? 2 : 1)) + c.mod.reduce((a, b) => a + (b === 'x' ? 0 : +b), 0) + (c.n.length === 7 ? META7 : 0);
const quota = () => L().quota, cono = () => g().coni[squadra() ? 0 : g().di], attivi = () => g().coni.map((c, i) => c.st === 'su' ? i : -1).filter(i => i >= 0);
const FIG = c => c[0] === 'm' ? (c === 'mx' ? 'salsa' : 'granella') : { f: 'cubetto', t: 'paletta', p: 'panna' }[c] || 'g' + c;
const NOMI = { f: ['Colpo di freddo', 'Chi lo riceve si ferma subito e incassa.'], t: ['Tris', 'Chi lo riceve deve prendere tre palline di fila.'] };
function mazzo() { const x = g(); if (!x.mazzo.length) { const tavolo = x.coni.flatMap(c => [...c.n.map(String), ...c.mod.map(v => 'm' + v), ...(c.panna ? ['p'] : [])]), v = carte(x.modo).map(String); tavolo.forEach(t => { const i = v.indexOf(t); if (i >= 0) v.splice(i, 1); }); x.mazzo = mescola(v); } return x.mazzo; }
function nuova(modo) { S.g = { modo, n: 0, primo: caso(2), pt: [0, 0], punti: 0, mazzo: [] }; S.g.coni = []; turno(); }
function turno() { const x = g(); x.coni = squadra() ? [vuoto()] : [vuoto(), vuoto()]; x.di = (x.primo + x.n) % 2; x.tris = null; x.sceglie = null; x.cons = null; x.fatto = 0; vai('gioco'); }

/* ---------- schermate ---------- */
const rischio = () => { const m = mazzo(), c = cono(), k = m.filter(v => /^\d/.test(v) && c.n.includes(+v)).length; return !c.n.length ? 'La prima pallina non fa mai danni.' : k ? `Nel banco ci sono ${quanti(k, 'pallina', 'palline')} che ti farebbe${k === 1 ? '' : 'ro'} crollare, su ${m.length}.`.replace('ti farebbe', squadra() ? 'vi farebbe' : 'ti farebbe') : 'Nel banco non c\'è più niente che ti faccia crollare!'; };
V.home = () => `<h1>Una pallina di troppo</h1><p>Un altro gusto o ti fermi? Se ne esce uno che hai già, crolla tutto.</p>${tastiHome()}`;
V.gioco = () => { const x = g(), c = cono(), v = c.n.length + c.mod.length;
  if (x.tris) return `<div class="grossa">Tris per ${squadra() ? 'voi' : chi(x.tris.chi)}!</div><p>Ancora ${quanti(x.tris.n, 'pallina', 'palline')} da prendere per forza.</p>${b('ancora', 'Avanti la prossima')}`;
  return `<div class="grossa">Tocca a ${chi(x.di)}</div><p>${rischio()}</p><div class="due">${b('fermo', v ? `${squadra() ? 'Ci fermiamo' : 'Mi fermo'} a ${somma(c)}` : 'Mi fermo', 'sec', '', !v)}${b('ancora', 'Un\'altra!')}</div>`; };
V.scegli = () => { const x = g(), [t, d] = NOMI[x.sceglie]; return `<div class="grossa">${t}!</div><p>${d} ${chi(x.di)}, a chi lo dai?</p><div class="due">${attivi().map(i => b('dai', i === x.di ? 'Lo tengo io' : `A ${chi(i)}`, i === x.di ? 'sec' : '', i)).join('')}</div>`; };
V.spia = () => { const x = g(), a = altro(x.di); return `<div class="grossa">Solo per ${chi(a)}</div><p>Copri lo schermo e sbircia la prossima pallina. Poi dai un consiglio: vero o falso, decidi tu.</p><div class="spia" id="spia" role="button" tabindex="0">Tieni premuto per sbirciare</div><div class="due">${b('cons', '«Lasciala»', 'sec', 0, !x.visto)}${b('cons', '«Prendila!»', '', 1, !x.visto)}</div>`; };
V.dubbio = () => { const x = g(), c = cono(), v = c.n.length + c.mod.length; return `<div class="grossa">${chi(altro(x.di))} dice: ${x.cons ? 'prendila!' : 'lasciala'}</div><p>${chi(x.di)}, ti fidi? ${rischio()}</p><div class="due">${b('fermo', v ? `Mi fermo a ${somma(c)}` : 'Mi fermo', 'sec', '', !v)}${b('ancora', 'La prendo')}</div>`; };
V.conto = () => { const x = g(); if (squadra()) { const c = x.coni[0]; return `<h2>${c.st === 'giu' ? 'Splat!' : c.n.length === 7 ? 'Sette gusti!' : 'Gelato servito'}</h2><p>${c.st === 'giu' ? 'Due palline uguali: questo gelato vale zero.' : `${somma(c)} punti in cassa.`} Siete a ${x.punti}, ne servono ${META}.</p>${b('avanti', x.n + 1 < CONI ? 'Prossimo cono' : 'Com\'è finita')}`; }
  const q = x.coni.findIndex(c => c.n.length === 7); return `<h2>${q >= 0 ? `Sette gusti per ${chi(q)}!` : x.coni.every(c => c.st === 'giu') ? 'Tutto per terra' : 'Il conto, grazie'}</h2><p>${x.coni.map((c, i) => `${chi(i)} ${c.st === 'giu' ? 'resta a mani vuote' : `incassa ${somma(c)}`}`).join(', ')}.</p>${b('avanti', x.vinto >= 0 ? 'Com\'è finita' : 'Altri due coni')}`; };
V.fine = () => { const x = g(); if (squadra()) { const p = x.punti; return `<h2>${p >= META + 40 ? 'Maestri gelatieri' : p >= META ? 'Gelateria di successo' : 'Quanto gelato per terra'}</h2><p>${quanti(p, 'punto', 'punti')} con ${CONI} coni. ${x.vinto === 2 ? `Ne bastavano ${META}.` : `Per vincere ne servono ${META}.`} ${x.record ? '<b>È il vostro record.</b>' : `Il vostro record è ${L().record}.`}</p>${premio()}${tastiFine()}`; }
  return `<h2>Vince ${chi(x.vinto)}!</h2><p>${x.pt[x.vinto]} a ${x.pt[altro(x.vinto)]}. A ${chi(altro(x.vinto))} tocca offrire il gelato.</p>${premio()}${tastiFine()}`; };

/* ---------- scena ---------- */
const lato = k => [0, .05, -.045, .055, -.05, .04, -.02][k] || 0;
const gelato = (c, tr) => { const f = c.n.length, a = Math.max(0, f - 1) * .55; return `<div class="gelato ${tr && c.st === 'su' && f > 1 ? 'traballa' : ''} ${c.st === 'giu' ? 'sciolto' : ''}" style="--a:${a}deg;--t:${2.8 - f * .22}s"><img class="cono" src="img/cono.webp" alt="" style="z-index:0">${c.n.map((v, k) => `<img class="g" src="img/g${v}.webp" alt="${GUSTI[v]}, ${v}" style="--k:${k};--s:${lato(k)};z-index:${k + 1}">`).join('')}${c.n.map((v, k) => `<span class="num ${c.dop === v ? 'doppio' : ''}" style="--k:${k};--s:${lato(k)}">${v}</span>`).join('')}</div>`; };
const extra = c => `<div class="extra">${c.panna ? '<span><img src="img/panna.webp" alt="Panna, ti salva una volta"></span>' : ''}${c.mod.map(m => `<span><img src="img/${m === 'x' ? 'salsa' : 'granella'}.webp" alt="">${m === 'x' ? '' : `<em>+${m}</em>`}</span>`).join('')}</div>`;
function banco() { const x = g(), f = fScena(), q = $('.banco');
  if (!x || f === 'home') { q.className = 'banco'; q.innerHTML = [[10, 8, 9, 3], [11, 5, 6]].map(n => `<div class="posto">${gelato({ ...vuoto(), n }, 1)}</div>`).join(''); return; }
  q.className = 'banco ' + (squadra() ? 'uno' : ''); const fin = ['conto', 'fine'].includes(f);
  q.innerHTML = x.coni.map((c, i) => `<div class="posto" data-p="${i}"><div class="scontrino ${c.st === 'giu' ? 'giu' : c.st === 'fermo' ? 'fermo' : !fin && (squadra() || i === x.di) ? 'ora' : ''}">${c.st === 'giu' ? 'Splat' : c.st === 'fermo' ? 'In cassa' : squadra() ? 'Il vostro cono' : 'Nel cono'}<b>${c.st === 'giu' ? 0 : somma(c)}</b></div>${gelato(c, !fin)}${extra(c)}</div>`).join(''); }
const cadi = i => { const q = $(`.posto[data-p="${i}"] .gelato`); if (!q) return; q.classList.remove('traballa'); $$('.g', q).forEach((e, k) => muovi(e, [{ transform: 'none' }, { transform: `translate(${(k % 2 ? 1 : -1) * (18 + k * 12)}px,-24px) rotate(${(k % 2 ? 1 : -1) * 30}deg)`, offset: .3 }, { transform: `translate(${(k % 2 ? 1 : -1) * (40 + k * 16)}px,${60 + k * 46}px) rotate(${(k % 2 ? 1 : -1) * 130}deg)` }], 620, 'ease-in', k * 25)); $$('.num', q).forEach(e => { if (!e.classList.contains('doppio')) e.style.opacity = 0; }); };
function scena(f, calmo, k) { const x = g(); banco(); if (calmo) return; if (f === 'spia') x.visto = 0;
  if (f === 'home') $$('.gelato .g').forEach((e, i) => muovi(e, [{ transform: 'translateY(-160px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .7 }, { transform: 'scale(1.06,.9)', offset: .85 }, { transform: 'none' }], 420, 'ease-in', i * 90));
  if (f === 'conto') { const s = x.coni.some(c => c.n.length === 7); if (s && !x.fst) { x.fst = 1; salva(); festa(); S_.festa(); } }
  if (f === 'fine' && x.vinto >= 0 && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } }

/* ---------- pescare ---------- */
let occ = false;
async function pesca() { const x = g(); if (occ || !x) return; occ = true; carta.inert = true; const c = mazzo().pop(), i = squadra() ? 0 : x.di, co = x.coni[i], num = /^\d/.test(c), v = +c; let doppio = num && co.n.includes(v);
  const e = document.createElement('img'); e.className = 'nuovo'; e.src = `img/${FIG(c)}.webp`; e.alt = ''; scenaEl.append(e); S_.tocco(); const p = $(`.posto[data-p="${i}"] .gelato`).getBoundingClientRect(), s = scenaEl.getBoundingClientRect(), d = $(`.posto[data-p="${i}"]`).offsetWidth * .36;
  await muovi(e, [{ transform: 'scale(0) rotate(-30deg)' }, { transform: 'scale(1.1)', offset: .7 }, { transform: 'none' }], 300, 'ease-out').finished; nota(num ? 380 + v * 26 : 900, 0, .3, .08); await attesa(num ? 160 : 420);
  const X_ = p.left - s.left - s.width / 2, Y_ = num ? p.top - s.top - s.height * .44 - (p.width || d) * (1.4 + co.n.length * .5) : 0;
  if (num) await muovi(e, [{ transform: 'none' }, { transform: `translate(${X_}px,${Math.max(Y_, -s.height * .28)}px) scale(.85)` }], 260, 'ease-in').finished; else await muovi(e, [{ transform: 'none', opacity: 1 }, { transform: `translate(${X_}px,40px) scale(.4)`, opacity: 0 }], 260, 'ease-in').finished; e.remove();
  if (g() !== x) { occ = false; carta.inert = false; return; }
  let caduto = false, salvo = false;
  if (num) { if (doppio && co.panna) { co.panna = 0; salvo = true; } else { co.n.push(v); if (doppio) { co.dop = v; co.st = 'giu'; caduto = true; } } }
  else if (c[0] === 'm') co.mod.push(c === 'mx' ? 'x' : +c.slice(1));
  else if (c === 'p') { if (!co.panna) co.panna = 1; else if (!squadra() && x.coni[altro(i)].st === 'su') x.coni[altro(i)].panna = 1; }
  if (x.tris) { x.tris.n--; if (caduto || x.tris.n <= 0) x.tris = null; }
  salva(); banco(); const ult = $$(`.posto[data-p="${i}"] .gelato .g`).at(-1); if (num && !salvo) { S_.colpo(); muovi(ult, [{ transform: 'scale(1.12,.8)' }, { transform: 'scale(.96,1.05)', offset: .5 }, { transform: 'none' }], 260, 'ease-out'); }
  if (caduto) { S_.male(); navigator.vibrate?.(200); await attesa(380); cadi(i); scuoti($('.banco'), 7); await attesa(700); }
  if (salvo) { S_.bene(); avviso(`Salvato dalla panna! Il secondo ${GUSTI[v]} non conta.`); await attesa(1300); }
  occ = false; carta.inert = false; if (g() !== x) return;
  if (!caduto && co.n.length === 7) { co.st = 'fermo'; return chiudiTurno(); }
  if (c === 'f' || c === 't') { x.sceglie = c; if (attivi().length > 1) return vai('scegli'); return A.dai(x.di); }
  passa(); }
const avviso = t => { const e = document.createElement('div'); e.className = 'scontrino fermo'; e.style.cssText = 'top:46%;white-space:normal;width:78%;font-size:17px;padding:12px;z-index:40'; e.textContent = t; scenaEl.append(e); muovi(e, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], 220, MOLLA); setTimeout(() => e.remove(), 1500); };
function passa() { const x = g(); x.cons = null; if (x.tris) return prossimo(x.tris.chi); if (squadra()) { if (x.coni[0].st !== 'su') return chiudiTurno(); return prossimo(altro(x.di)); } const a = attivi(); if (!a.length) return chiudiTurno(); prossimo(a.includes(altro(x.di)) ? altro(x.di) : x.di); }
function prossimo(i) { const x = g(); x.di = i; vai(x.modo === 'assaggio' && x.coni[i].n.length ? 'spia' : 'gioco', true); }
function chiudiTurno() { const x = g(); if (x.fatto) return; x.fatto = 1; x.tris = null; if (squadra()) { if (x.coni[0].st !== 'giu') x.punti += somma(x.coni[0]); } else { x.coni.forEach((c, i) => { if (c.st !== 'giu') x.pt[i] += somma(c); }); const m = Math.max(...x.pt); x.vinto = m >= quota() && x.pt[0] !== x.pt[1] ? x.pt.indexOf(m) : -1; } x.fst = 0; setTimeout(() => g() === x && vai('conto'), FERMO ? 0 : 350); }
Object.assign(A, {
  quota: v => imposta(l => l.quota = +v), ancora: () => pesca(),
  fermo: () => { const c = cono(); c.st = 'fermo'; nota(1200, 0, .4); nota(1600, .1, .5); passa(); },
  dai: i => { const x = g(), k = x.sceglie; x.sceglie = null; i = +i; if (k === 'f') { x.coni[i].st = 'fermo'; S_.bene(); return passa(); } x.tris = { chi: i, n: 3 }; prossimo(i); },
  cons: v => { g().cons = +v; vai('dubbio'); },
  avanti: () => { const x = g(); x.n++; if (squadra()) { if (x.n < CONI) return turno(); const l = L(); x.vinto = x.punti >= META ? 2 : -1; if (x.punti > l.record) { x.record = l.record > 0; l.record = x.punti; salva(true); } if (x.vinto === 2) vittoria(2); return vai('fine'); } if (x.vinto < 0) return turno(); vittoria(x.vinto); vai('fine'); }
});
const spia = su => { const e = $('#spia'); if (!e || S.f !== 'spia') return; const m = mazzo(), c = m.at(-1); e.innerHTML = su ? `<img src="img/${FIG(c)}.webp" alt=""><span>${/^\d/.test(c) ? `${GUSTI[c]}, ${c}` : c === 'mx' ? 'raddoppia le palline' : `granella, +${c.slice(1)}`}</span>` : 'Tieni premuto per sbirciare'; if (su) g().visto = 1; else if (g().visto) $$('[data-a=cons]').forEach(b => b.disabled = false); };
carta.addEventListener('pointerdown', e => { if (e.target.closest('#spia')) spia(true); }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { if ($('#spia img')) spia(false); }); carta.addEventListener('contextmenu', e => e.preventDefault());

const fg = (n, o = {}) => gelato({ ...vuoto(), n, ...o }, 1);
parti({ ch: 'pallina', titoloPrep: 'Due coni, grazie', via: 'Apriamo la gelateria', colori: ['#ff8fa6', '#fbe94f', '#8fe0c0', '#7d6bd6', '#ffffff'], primo: x => x.di, inizio: 'gioco', copri: { spia: 'spia' },
  modi: [['classica', 'Classica', 'In sfida: palline, salse e sorprese da fare all\'altra persona.'], ['semplice', 'Solo gelato', 'In sfida: niente dispetti, solo coraggio e panna.'], ['assaggio', 'Ti fidi?', 'In sfida: chi non gioca sbircia la pallina e consiglia. Forse mente.'], ['insieme', 'Un cono in due', 'In squadra: un solo cono, si sceglie a turno. Sei coni in tutto.']],
  lib: () => ({ quota: 100, record: 0 }), nuova, scena,
  opzioni: l => l.modo === 'insieme' ? '' : `<section><h3>Si vince a</h3>${seg('quota', [[60, '60 punti'], [100, '100 punti'], [200, '200 punti']], l.quota)}</section>`,
  regole: [{ fig: `<div class="f">${fg([10, 5, 8])}${fg([12, 9])}</div>`, t: 'Un gusto alla volta', p: 'A turno aggiungi una pallina oppure ti fermi e incassi. Ogni gusto ha il suo numero: il pistacchio vale 12 e nel banco ce ne sono 12, la liquirizia vale 1 ed è una sola.' }, { fig: `<div class="f">${fg([7, 11, 7], { dop: 7 })}</div>`, t: 'Mai due uguali', p: 'Se esce un gusto che hai già, il gelato cade e in quel giro prendi zero. Se arrivi a sette gusti diversi, il giro finisce e hai 15 punti in più.' }, { fig: `<div class="f"><div class="extra"><img src="img/panna.webp" alt=""><img src="img/cubetto.webp" alt=""><img src="img/paletta.webp" alt=""></div></div>`, t: 'Panna, freddo e tris', p: 'La panna ti salva da un doppione. Il colpo di freddo ferma chi vuoi tu, il tris gli fa prendere tre palline di fila. Granella e cioccolato danno punti in più.' }],
  monta: () => { scenaEl.innerHTML = '<div class="banco"></div>'; if (S.g) S.g.visto = 0; },
  segna: f => { const x = g(); return squadra() ? `<span>Cono <b>${Math.min(CONI, x.n + 1)}</b> di ${CONI}</span><span><b>${x.punti}</b> punti</span>` : punteggio(x.pt[0], x.pt[1], ['conto', 'fine'].includes(f) ? -1 : f === 'spia' ? altro(x.di) : x.di); } });
self.STANZA_GESTI = { get occ() { return occ; }, set occ(x) { occ = x; } };
}
