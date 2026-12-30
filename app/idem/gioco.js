{
/* Idem. S.g: { modo, tot, n, primo, dom, r:[[..],[..]], pari:[[i,j]...], punti, pt, storia } */
const g = () => S.g, MAXR = 6, duello = () => g().modo === 'leggo';
const pulisci = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\b(il|lo|la|i|gli|le|un|uno|una|l|d|di|del|della|dei|delle|al|alla|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
function distanza(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length]; }
const radice = t => t.split(' ').map(p => p.length > 3 ? p.replace(/h?[aeio]$/, '') : p).join(' '); // singolare e plurale contano uguali
function uguali(a, b) { a = pulisci(a); b = pulisci(b); if (!a || !b) return false; if (a === b || radice(a) === radice(b)) return true; const l = Math.min(a.length, b.length); return l > 5 && a[0] === b[0] && distanza(a, b) <= 1; }
const n3 = () => g().modo === 'lampo' ? 1 : 3, primo = () => (g().primo + g().n) % 2, secondo = () => 1 - primo();
function carta_() { const x = g(), l = L(); let lib = DOMANDE.filter(d => !l.usate.includes(d)); if (!lib.length) { l.usate = []; lib = DOMANDE; } x.dom = lib[caso(lib.length)]; l.usate.push(x.dom); }
function turno() { const x = g(); carta_(); x.r = [[], []]; x.pari = []; x.conta = 0; salva(true); vai('passa'); }
function nuova(modo) { S.g = { modo, tot: modo === 'lampo' ? 10 : MAXR, n: 0, primo: caso(2), punti: 0, pt: [0, 0], storia: [] }; turno(); }

/* ---------- schermate ---------- */
V.home = () => `<h1>Idem</h1><p>Pensate la stessa cosa? Scrivetela di nascosto, poi scopritelo insieme.</p>${tastiHome()}`;
const domanda = () => `<div class="dom">${esc(g().dom)}</div>`;
const come = { insieme: 'Tre risposte a testa. Metti in alto quella di cui sei più sicuro.', leggo: '', lampo: 'Una risposta sola a testa, la prima che viene in mente.' };
V.passa = () => { const x = g(); return `${domanda()}<p>${duello() ? `${chi(primo())} scrive tre risposte vere. Poi ${chi(secondo())} prova a indovinarle.` : come[x.modo].replace('sicuro', 'convinto')}</p>${b('scrivi', `Comincia ${chi(primo())}`, '', primo())}${x.n < 1 || !x.cambiata ? link('cambia', 'Un\'altra domanda') : ''}`; };
const modulo = i => { const x = g(), v = x.r[i]; return `<p class="chiscrive">${duello() && i === secondo() ? `Che cosa ha scritto ${chi(primo())}?` : `Scrive ${chi(i)}`}</p>${domanda()}<form class="campi" autocomplete="off">${Array.from({ length: n3() }, (_, k) => `<label><i>${n3() > 1 ? k + 1 : ''}</i><input type="text" id="r${k}" data-r="${k}" value="${esc(v[k] || '')}" maxlength="26" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="${k === n3() - 1 ? 'done' : 'next'}" aria-label="Risposta ${k + 1}"></label>`).join('')}</form>${b('fatto', 'Fatto', '', i, v.filter(t => pulisci(t || '')).length < n3())}`; };
V.scrivi1 = () => modulo(primo());
V.cambio = () => `${telA(secondo())}<p>Le risposte sono coperte.${duello() ? ' Ora provi a indovinarle.' : ` ${chi(primo())} non deve guardare.`}</p>${b('scrivi', 'Apri', '', secondo())}`;
V.scrivi2 = () => modulo(secondo());
V.scopri = () => { const x = g(), A_ = 0, B_ = 1;
  const riga = k => { const a = x.pari.find(p => p[0] === k), bb = x.pari.find(p => p[1] === k); return `<div class="riga2 ${k < x.conta ? 'su' : ''}"><button data-a="unisci" data-v="0-${k}" class="r ${a ? 'ok' : ''}" ${x.conta < n3() || a ? 'disabled' : ''}>${k < x.conta ? esc(x.r[A_][k]) : '?'}</button><em>${a && a[1] === k ? 'Idem!' : ''}</em><button data-a="unisci" data-v="1-${k}" class="r ${bb ? 'ok' : ''}" ${x.conta < n3() || bb ? 'disabled' : ''}>${k < x.conta ? esc(x.r[B_][k]) : '?'}</button></div>`; };
  const fine = x.conta >= n3(), p = valore(x);
  return `${domanda()}<div class="nomi"><span>${chi(A_)}</span><i></i><span>${chi(B_)}</span></div>${Array.from({ length: n3() }, (_, k) => riga(k)).join('')}${fine ? `<p class="esito">${frase(x, p)}</p>${n3() > 1 && x.pari.length < 3 ? `<p class="tenue">${x.tocco ? 'Ora tocca quella uguale dall\'altra parte.' : 'Due risposte dicono la stessa cosa? Toccale tutte e due.'}</p>` : x.pari.length < n3() ? link('stessa', 'In realtà è la stessa cosa') : ''}${b('avanti', x.n + 1 >= x.tot ? 'Com\'è finita' : 'Prossima domanda')}` : ''}`; };
const valore = x => x.modo === 'lampo' ? x.pari.length : x.pari.reduce((s, p) => s + (p[0] === p[1] ? 2 : 1), 0) + (x.pari.length === 3 ? 2 : 0);
const frase = (x, p) => x.modo === 'lampo' ? (p ? 'Un punto. Vi leggete nel pensiero.' : 'Niente, stavolta ognuno per conto suo.') : p === 0 ? 'Zero punti. Ma siete proprio voi due?' : `${quanti(p, 'punto', 'punti')}${duello() ? ` a ${chi(secondo())}` : ''}${x.pari.length === 3 ? ': tutte e tre, con 2 punti in più!' : '.'}`;
const META = { insieme: 20, lampo: 5 };
V.fine = () => { const x = g();
  if (duello()) { const v = x.vinto; return `<h2>${v < 0 ? 'Vi conoscete uguale' : `Vince ${chi(v)}`}</h2><p>${Math.max(...x.pt)} a ${Math.min(...x.pt)}. ${v < 0 ? 'Nessuno dei due legge meglio nel pensiero.' : `È ${chi(v)} che legge meglio nel pensiero.`}</p>${premio()}${tastiFine()}`; }
  const q = x.punti / x.max, t = q >= .6 ? 'Una testa sola' : q >= .4 ? 'Quasi gemelli' : q >= .2 ? 'Vi state studiando' : 'Due pianeti diversi';
  return `<h2>${t}</h2><p>${quanti(x.punti, 'punto', 'punti')}. ${x.vinto === 2 ? `Bastavano ${META[x.modo]} punti per vincere.` : `Per vincere ne servono ${META[x.modo]}.`} ${x.record ? '<b>È il vostro record.</b>' : `Il vostro record è ${L().record[x.modo] || 0}.`}</p>${premio()}${tastiFine()}`; };

/* ---------- scena: due pappagalli sul ramo ---------- */
const posa = (a, b) => $$('.pap').forEach((p, i) => $$('img', p).forEach(e => e.style.opacity = +e.src.includes('_' + [a, b][i] + '.')));
const salta = (i, k = 26) => muovi($$('.pap')[i], [{ transform: 'none' }, { transform: 'scale(1.05,.93)', offset: .18 }, { transform: `translateY(-${k}%) scale(.97,1.04)`, offset: .5 }, { transform: 'scale(1.04,.95)', offset: .85 }, { transform: 'none' }], 480, 'ease-out');
const fumetto = (i, t) => { const f = $$('.fum')[i]; f.innerHTML = t ? `<span>${t}</span>` : ''; f.classList.toggle('su', !!t); };
function sposta(m) { const q = $('.ramo'); q.dataset.m = m; }
async function scena(f, calmo, k) {
  const x = g(); if (calmo) return; const att = () => k === giro; fumetto(0, ''); fumetto(1, '');
  if (f === 'home') { posa('parla', 'parla'); sposta('due'); fumetto(0, 'Gelato!'); fumetto(1, 'Gelato!'); salta(0, 8); salta(1, 8); return; }
  if (f === 'passa') { posa('fermo', 'fermo'); sposta('due'); }
  if (f === 'scrivi1' || f === 'scrivi2') { const i = f === 'scrivi1' ? primo() : secondo(); posa('fermo', 'fermo'); sposta(i ? 'dx' : 'sx'); }
  if (f === 'cambio') { posa(primo() ? 'fermo' : 'contento', primo() ? 'contento' : 'fermo'); sposta('due'); salta(primo(), 10); }
  if (f === 'fine') { posa('contento', 'contento'); sposta('due'); salta(0); salta(1); if (x.vinto >= 0 && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } }
  if (f === 'scopri') {
    sposta('due'); if (x.conta >= n3()) return posa(x.pari.length ? 'contento' : 'fermo', x.pari.length ? 'contento' : 'fermo');
    for (let q = x.conta; q < n3(); q++) { posa('fermo', 'fermo'); await attesa(q ? 700 : 420); if (!att()) return; x.conta = q + 1; salva(); const y = carta.scrollTop; disegna(true); k = giro; carta.scrollTop = y; const r = $$('.riga2')[q], p = x.pari.find(p => p[0] === q || p[1] === q); posa('parla', 'parla'); $$('.r', r).forEach((e, i) => muovi(e, [{ transform: 'rotateX(90deg)' }, { transform: 'none' }], 260, MOLLA)); if (p) { posa('contento', 'contento'); salta(0); salta(1); S_.bene(); const e = $('em', r); e.textContent && muovi(e, [{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'none' }], 320, MOLLA); } else nota(300, 0, .2, .07); }
    if (x.pari.length === n3()) festa();
  }
}
const calcola = x => { x.pari = []; const a = x.r[0], c = x.r[1], presi = new Set(); for (let k = 0; k < n3(); k++) if (uguali(a[k], c[k])) { x.pari.push([k, k]); presi.add(k); } for (let i = 0; i < n3(); i++) if (!x.pari.some(p => p[0] === i)) for (let j = 0; j < n3(); j++) if (!presi.has(j) && uguali(a[i], c[j])) { x.pari.push([i, j]); presi.add(j); break; } };

Object.assign(A, {
  cambia: () => { g().cambiata = 1; carta_(); salva(true); disegna(true); muovi($('.dom'), [{ transform: 'rotateX(90deg)' }, { transform: 'none' }], 280, MOLLA); },
  scrivi: i => { vai(+i === primo() ? 'scrivi1' : 'scrivi2'); }, fatto: i => { const x = g(); document.activeElement?.blur(); x.r[i] = x.r[i].map(t => t.trim()); if (+i === primo()) return vai('cambio'); calcola(x); x.conta = 0; vai('scopri'); },
  unisci: v => { const x = g(), [l, k] = v.split('-').map(Number); if (!x.tocco || x.tocco[0] === l) x.tocco = [l, k]; else { x.pari.push(l ? [x.tocco[1], k] : [k, x.tocco[1]]); x.tocco = null; S_.bene(); salta(0); salta(1); posa('contento', 'contento'); } salva(); disegna(true); if (x.tocco) $(`[data-v="${x.tocco.join('-')}"]`, carta)?.classList.add('scelta'); },
  stessa: () => { g().pari = [[0, 0]]; S_.bene(); salva(); disegna(true); posa('contento', 'contento'); salta(0); salta(1); },
  avanti: () => { const x = g(), p = valore(x); x.tocco = null; duello() ? x.pt[secondo()] += p : x.punti += p; x.cambiata = 0;
    if (x.n + 1 < x.tot) { x.n++; return turno(); }
    const l = L(); if (duello()) x.vinto = x.pt[0] === x.pt[1] ? -1 : x.pt[0] > x.pt[1] ? 0 : 1; else { x.max = x.modo === 'lampo' ? x.tot : x.tot * 8; x.vinto = x.punti >= META[x.modo] ? 2 : -1; if (x.punti > (l.record[x.modo] || 0)) { x.record = !!l.record[x.modo]; l.record = { ...l.record, [x.modo]: x.punti }; salva(true); } }
    if (x.vinto >= 0) vittoria(x.vinto); vai('fine'); }
});
carta.addEventListener('input', e => { if (!e.target.dataset.r) return; const x = g(), i = S.f === 'scrivi1' ? primo() : secondo(); x.r[i] = $$('[data-r]').map(c => c.value); salva(); $('[data-a=fatto]').disabled = x.r[i].filter(t => pulisci(t)).length < n3(); });
carta.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.dataset.r) return; e.preventDefault(); e.stopPropagation(); const n = $('#r' + (+e.target.dataset.r + 1)); if (n) n.focus(); else e.target.blur(); }, true);
carta.addEventListener('submit', e => e.preventDefault());
// con la tastiera aperta la pagina si accorcia: la carta prende tutto lo spazio visibile
visualViewport?.addEventListener('resize', () => { const v = visualViewport, su = innerHeight - v.height > 120; $('#app').style.height = su ? v.height + 'px' : ''; document.body.classList.toggle('tastiera', su); if (su) scrollTo(0, 0); });

const I = (n, cl) => `<img class="${cl}" src="img/${n}.webp" alt="">`;
parti({ ch: 'idem', titoloPrep: 'Due teste, un ramo', via: 'Apriamo il becco', colori: ['#e8402f', '#ffd23f', '#13a39a', '#e2437e', '#1f7fd1'], primo: () => primo(), inizio: 'passa', copri: { scrivi1: 'passa', scrivi2: 'cambio' },
  modi: [['insieme', 'Insieme', 'In squadra: tre risposte a testa, sei domande, 20 punti per vincere.'], ['leggo', 'Ti leggo nel pensiero', 'In sfida: uno scrive, l\'altra persona indovina che cosa ha scritto.'], ['lampo', 'Lampo', 'In squadra: una parola sola per dieci domande veloci.']],
  lib: () => ({ usate: [], record: {} }), nuova, scena,
  regole: [{ fig: `<div class="f1">${I('a_fermo', '')}<b>?</b><b>?</b><b>?</b></div>`, t: 'Scrivi di nascosto', p: 'Esce una domanda, per esempio «Gusti di gelato». Scrivi le tue tre risposte senza farle vedere, poi passa il telefono.' }, { fig: `<div class="f2"><b>Limone</b><em>Idem!</em><b>Limone</b><b>Fragola</b><em></em><b>Pistacchio</b></div>`, t: 'Pensa come l\'altro', p: 'Ogni risposta uguale vale 1 punto. Se è uguale e allo stesso posto, è un Idem e ne vale 2. Metti al primo posto la più ovvia.' }, { fig: `<div class="f3">${I('a_contento', '')}${I('b_contento', '')}</div>`, t: 'Tutte e tre!', p: 'Se le indovinate tutte ci sono 2 punti in più. Se due risposte sono scritte in modo diverso ma dicono la stessa cosa, toccatele e valgono.' }],
  monta: () => { scenaEl.innerHTML = `<div class="ramo" data-m="due">${I('giungla', 'giu')}<div class="pap">${['fermo', 'parla', 'contento'].map(p => I('a_' + p, '')).join('')}</div><div class="pap">${['fermo', 'parla', 'contento'].map(p => I('b_' + p, '')).join('')}</div></div><div class="fum"></div><div class="fum"></div>`; new ResizeObserver(() => { const w = scenaEl.clientWidth, h = scenaEl.clientHeight, s = Math.max(w / 1000, Math.min(w / 760, h / 760)), y = Math.min(0, Math.max(h - 870 * s, 52 - 275 * s)); // se c'è poco spazio si vedono le teste, non il ramo
    $('.ramo').style.transform = `translate(${(w - 1000 * s) / 2}px,${y}px) scale(${s})`; }).observe(scenaEl); },
  segna: f => { const x = g(); return duello() ? punteggio(x.pt[0], x.pt[1], f === 'fine' ? -1 : f === 'passa' || f === 'scrivi1' ? primo() : secondo()) : `<span>Domanda <b>${x.n + 1}</b> di ${x.tot}</span><span><b>${x.punti}</b> ${x.punti === 1 ? 'punto' : 'punti'}</span>`; } });
}
