{
/* Matrioske. S.g: { modo, n:lato, t:[pile {c,s}], ris:[[pile di misure],[...]], di, sel, pt, giro, primo, vinto, linea, mosse, coda, fatte } */
const g = () => S?.g, altro = i => 1 - i, squadra = () => g()?.modo === 'vetrina', COL = ['r', 'b', 'g'], NOMI = ['rossa', 'blu', 'gialla'], META = 15, TEMPO = 8;
const MIS = { 3: [.5, .74, 1], 4: [.46, .64, .82, 1] }, cima = i => g().t[i].at(-1);
const linee = n => { const a = [], r = [...Array(n).keys()]; for (const i of r) { a.push(r.map(k => i * n + k)); a.push(r.map(k => k * n + i)); } a.push(r.map(k => k * n + k)); a.push(r.map(k => k * n + n - 1 - k)); return a; };
const fila = c => linee(g().n).find(l => l.every(i => cima(i)?.c === c));
function nuova(modo) { S.g = { modo, pt: [0, 0], giro: 0, primo: caso(2), fatte: 0 }; turno(); }
const sacco = () => mescola([0, 1, 2].flatMap(c => [0, 1, 2].map(s => ({ c, s }))));
function turno() { const x = g(), n = x.modo === 'quattro' ? 4 : 3; Object.assign(x, { n, t: Array.from({ length: n * n }, () => []), ris: [0, 1].map(() => n === 4 ? [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3]] : [[2], [2], [1], [1], [0], [0]]), di: (x.primo + x.giro) % 2, sel: null, vinto: null, linea: null, mosse: 0 }); if (squadra()) x.coda = [...sacco(), ...sacco()]; vai('gioco'); }
/* mosse permesse */
const tre = i => { const x = g(), a = altro(x.di); return linee(x.n).some(l => l.includes(i) && l.filter(k => cima(k)?.c === a).length >= x.n - 1); };
function puo(i) { const x = g(), z = x.sel; if (squadra()) { const b = x.coda[0], c = cima(i); return !c || c.s < b.s; } if (!z) return false; const s = z.da === 'r' ? x.ris[x.di][z.k].at(-1) : cima(z.k).s, c = cima(i); if (z.da === 't' && z.k === i) return false; if (!c) return true; if (c.s >= s) return false; return x.n === 3 || z.da === 't' || (c.c !== x.di && tre(i)); }

/* ---------- schermate ---------- */
V.home = () => `<h1>Matrioske</h1><p>Mettile in fila. Ma la grande nasconde la piccola, e bisogna ricordarsi chi c'è sotto.</p>${tastiHome()}`;
V.gioco = () => { const x = g(); if (squadra()) return `<div class="grossa">Decide ${chi(x.di)}</div><p>${x.fatte ? `Vendute ${x.fatte} file su ${META}. ` : ''}Tre dello stesso colore in fila e se ne vanno.</p>`;
  const b = x.sel ? 'Ora tocca dove metterla.' : x.mosse < 2 ? `Hai le ${['rosse', 'blu'][x.di]}. Tocca una bambola, poi il posto: va bene anche sopra una più piccola.` : `Una dalla riserva, oppure spostane una già sul vassoio.`; return `<div class="grossa">Tocca a ${chi(x.di)}</div>${x.modo === 'lampo' ? '<div class="barra"><i></i></div>' : ''}<p>${b}</p>`; };
V.conto = () => { const x = g(), v = x.vinto; return `<h2>${v < 0 ? 'Patta' : `Fila di ${chi(v)}!`}</h2><p>${v < 0 ? 'Girate in tondo da un po\': si ricomincia.' : x.regalo ? `${chi(altro(v))} ha alzato la bambola sbagliata.` : 'Tutte in riga come soldatini.'} Siete ${x.pt[0]} a ${x.pt[1]}.</p>${b('avanti', x.finito ? 'Com\'è finita' : 'Un altro vassoio')}`; };
V.fine = () => { const x = g(); if (squadra()) return `<h2>${x.vinto === 2 ? 'Vetrina svuotata!' : 'Non ci stanno più'}</h2><p>${x.vinto === 2 ? `${META} file vendute: a fine giornata non resta neanche una bambola.` : `Avete venduto ${quanti(x.fatte, 'fila', 'file')} su ${META}.`} ${x.record ? '<b>È il vostro record.</b>' : `Il vostro record è ${L().record}.`}</p>${premio()}${tastiFine()}`;
  return `<h2>Vince ${chi(x.vinto)}!</h2><p>${x.pt[x.vinto]} a ${x.pt[altro(x.vinto)]}. ${chi(altro(x.vinto))} rimette le bambole una dentro l'altra.</p>${premio()}${tastiFine()}`; };

/* ---------- scena ---------- */
const bam = (c, s, k = '') => `<div class="bam ${k}" style="--s:${s}"><img src="img/${COL[c]}.webp" alt=""></div>`;
const cas = (i, p, k = '') => `<button class="cas ${k}" data-i="${i}" aria-label="Casella ${i + 1}${p ? `, bambola ${NOMI[p.c]}` : ''}">${p ? bam(p.c, MIS[g()?.n || 3][p.s]) : ''}</button>`;
function banco() { const x = g(), q = $('.tav');
  if (!x || fScena() === 'home') { q.className = 'tav uno'; const D = [[0, 2], null, [1, 1], [2, 0], [0, 1], null, [1, 2], [0, 0], [2, 2]]; q.innerHTML = `<div class="piano" style="--n:3">${D.map((d, i) => `<div class="cas">${d ? bam(d[0], MIS[3][d[1]]) : ''}</div>`).join('')}</div>`; return; }
  const M = MIS[x.n], og = S.f === 'gioco'; q.className = 'tav ' + (squadra() ? 'uno' : '');
  const p = `<div class="piano" style="--n:${x.n}">${x.t.map((t, i) => cas(i, t.at(-1), `${og && !x.fermo && puo(i) ? 'si' : ''} ${x.linea?.includes(i) ? 'vinta' : ''} ${x.sel?.da === 't' && x.sel.k === i ? 'scelta' : ''}`)).join('')}</div>`;
  const r = i => `<div class="ris ${og && x.di === i ? 'ora' : ''}" data-r="${i}"><span class="et"><i style="background:${['#d2232a', '#2f73dd'][i]}"></i>${chi(i)}</span>${x.ris[i].map((l, k) => l.length ? `<button class="pila ${x.sel?.da === 'r' && x.sel.k === k && x.di === i ? 'scelta' : ''}" data-k="${k}" style="--s:${M[l.at(-1)]}" aria-label="Bambola di riserva, misura ${l.at(-1) + 1}">${bam(i, M[l.at(-1)])}${l.length > 1 ? `<em>${l.length}</em>` : ''}</button>` : '<span class="pila vuota"></span>').join('')}</div>`;
  q.innerHTML = squadra() ? `<div class="ris"><span class="et">Ora</span><span class="pila adesso" style="--s:1">${bam(x.coda[0].c, M[x.coda[0].s])}</span><span class="et">Poi</span><span class="pila pros" style="--s:1">${bam(x.coda[1].c, M[x.coda[1].s])}</span></div>${p}` : r(0) + p + r(1); }
let tmr = 0;
function orologio() { clearTimeout(tmr); const x = g(); if (!x || x.modo !== 'lampo' || S.f !== 'gioco') return; const e = $('.barra i'); if (e) muovi(e, [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], TEMPO * 1000, 'linear'); const m = x.mosse, d = x.di; tmr = setTimeout(() => { if (g() !== x || S.f !== 'gioco' || x.mosse !== m || x.di !== d || occ) return; x.sel = null; x.di = altro(d); S_.male(); vai('gioco'); }, TEMPO * 1000); }
function scena(f, calmo) { const x = g(); banco(); if (f === 'gioco' && !(x.sel)) orologio(); if (calmo) return;
  if (f === 'home') $$('.bam').forEach((e, i) => muovi(e, [{ transform: 'translateY(-60px) scale(.7)', opacity: 0 }, { transform: 'scale(1.08,.9)', opacity: 1, offset: .7 }, { transform: 'none' }], 380, 'ease-out', i * 60));
  if (f === 'conto' && x.linea) x.linea.forEach((i, k) => { const e = $(`.cas[data-i="${i}"] .bam`); if (e) muovi(e, [{ transform: 'none' }, { transform: 'translateY(-26%)' }, { transform: 'scale(1.08,.9)' }, { transform: 'none' }], 520, 'ease-out', k * 90); });
  if (f === 'fine' && !x.festa) { x.festa = 1; salva(); if (x.vinto >= 0) { festa(); S_.festa(); } } }

/* ---------- mosse ---------- */
let occ = false;
function aggiorna() { carta.firstElementChild && disegna(true); }
function scegli(da, k) { const x = g(); if (occ || squadra() || S.f !== 'gioco') return; const u = x.sel; x.sel = u && u.da === da && u.k === k ? null : { da, k }; S_.tocco(); banco(); const p = $('#carta p'); if (p) p.textContent = x.sel ? 'Ora tocca dove metterla.' : 'Tocca una tua bambola, poi il posto.'; }
async function gioca(i, daDito) { const x = g(); if (occ || S.f !== 'gioco') return; if (!puo(i)) { if (x.sel || squadra()) { S_.male(); scuoti($('.piano'), 4); } return; }
  occ = true; clearTimeout(tmr); const M = MIS[x.n], z = x.sel; let p, da; if (squadra()) { p = x.coda.shift(); if (x.coda.length < 9) x.coda.push(...sacco()); da = $('.adesso .bam'); } else if (z.da === 'r') { da = $(`.ris[data-r="${x.di}"] .pila[data-k="${z.k}"] .bam`); p = { c: x.di, s: x.ris[x.di][z.k].pop() }; } else { da = $(`.cas[data-i="${z.k}"] .bam`); p = x.t[z.k].pop(); }
  const R0 = daDito || da.getBoundingClientRect(), sotto = cima(i); x.t[i].push(p); x.sel = null; x.mosse++; const mosso = x.di; x.fermo = 1; salva(); banco(); const e = $(`.cas[data-i="${i}"] .bam`), R1 = e.getBoundingClientRect(), dx = R0.left + R0.width / 2 - R1.left - R1.width / 2, dy = R0.bottom - R1.bottom, k = R0.height / R1.height; $(`.cas[data-i="${i}"]`).style.zIndex = 9;
  if (sotto) { e.insertAdjacentHTML('beforebegin', bam(sotto.c, M[sotto.s])); const im = `<img class="giu" src="img/${COL[p.c]}.webp" alt=""><img class="su" src="img/${COL[p.c]}.webp" alt="">`; e.innerHTML = im; const [giu, su] = e.children; muovi(giu, [{ transform: `translate(${dx}px,${dy}px) scale(${k})` }, { transform: 'translate(0,-8px)', offset: .8 }, { transform: 'none' }], 380, 'ease-in-out'); await muovi(su, [{ transform: `translate(${dx}px,${dy}px) scale(${k})` }, { transform: 'translateY(-58%) rotate(-6deg)', offset: .6 }, { transform: 'translateY(-46%)', offset: .75 }, { transform: 'none' }], 620, 'ease-in').finished; }
  else await muovi(e, [{ transform: `translate(${dx}px,${dy}px) scale(${k})` }, { transform: 'translateY(-14%)', offset: .7 }, { transform: 'scale(1.07,.92)', offset: .88 }, { transform: 'none' }], 340, 'ease-out').finished;
  S_.colpo(); nota(240 + p.s * -40 + 200, 0, .2, .06); x.fermo = 0; if (g() !== x) { occ = false; return; }
  if (squadra()) { await vendi(); occ = false; if (g() !== x) return; if (x.fatte >= META) { x.vinto = 2; return chiudiBottega(); } x.di = altro(x.di); if (!x.t.some((_, k) => puo(k))) { x.vinto = -1; await attesa(500); return chiudiBottega(); } return vai('gioco'); }
  occ = false; const suo = fila(altro(mosso)), mio = fila(mosso); if (suo || mio) { x.vinto = suo ? altro(mosso) : mosso; x.linea = suo || mio; x.regalo = !!suo; x.pt[x.vinto]++; x.finito = x.pt[x.vinto] >= L().quota; x.finito || S_.bene(); return vai('conto'); }
  const id = JSON.stringify([x.t.map(t => t.map(b => [b.c, b.s])), mosso]); x.visti = x.mosse === 1 ? {} : x.visti || {}; x.visti[id] = (x.visti[id] || 0) + 1; if (x.visti[id] >= 3) { x.vinto = -1; x.finito = false; return vai('conto'); }
  x.di = altro(mosso); vai('gioco'); }
async function vendi() { const x = g(); for (let giro = 0; giro < 6; giro++) { const L_ = [0, 1, 2].map(c => fila(c)).filter(Boolean); if (!L_.length) return; const ii = [...new Set(L_.flat())]; x.fatte += L_.length; x.linea = ii; banco(); S_.bene(); await attesa(220); await Promise.all(ii.map((i, k) => muovi($(`.cas[data-i="${i}"] .bam`), [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.1,.88)', offset: .25 }, { transform: 'translateY(-130%) scale(.9)', opacity: 0 }], 460, 'ease-in', (k % 3) * 70).finished)); if (g() !== x) return; ii.forEach(i => x.t[i].pop()); x.linea = null; salva(); banco(); await attesa(160); } }
function chiudiBottega() { const x = g(), l = L(); if (x.fatte > l.record) { x.record = l.record > 0; l.record = x.fatte; salva(true); } if (x.vinto === 2) vittoria(2); vai('fine'); }
A.avanti = () => { const x = g(); if (x.finito) { vittoria(x.vinto); return vai('fine'); } x.giro++; turno(); };
A.quota = v => imposta(l => l.quota = +v);

/* dito: tocca e tocca, oppure trascina */
let giu = null;
const bersaglio = e => { const x = g(); if (!x || S.f !== 'gioco' || occ) return null; const p = e.target.closest?.('.pila[data-k]'), c = e.target.closest?.('.cas[data-i]'); if (p && +p.closest('.ris').dataset.r === x.di) return ['r', +p.dataset.k, p]; if (c) return ['t', +c.dataset.i, c]; if (squadra() && e.target.closest?.('.ris')) return ['q', 0, $('.adesso')]; return null; };
const mia = i => !squadra() && cima(i)?.c === g().di;
scenaEl.addEventListener('pointerdown', e => { const b = bersaglio(e); if (!b) return; const x = g(); giu = { b, x: e.clientX, y: e.clientY, id: e.pointerId }; });
addEventListener('pointermove', e => { if (!giu || e.pointerId !== giu.id) return; if (!giu.f) { if (Math.hypot(e.clientX - giu.x, e.clientY - giu.y) < 9) return; const [da, k, el] = giu.b, x = g(); if (da === 't' && !mia(k)) return; if (da !== 'q') { if (!(x.sel && x.sel.da === da && x.sel.k === k)) scegli(da, k); } const o = (da === 'q' ? $('.adesso') : da === 'r' ? $(`.ris[data-r="${x.di}"] .pila[data-k="${k}"]`) : $(`.cas[data-i="${k}"]`)).querySelector('.bam'), r = o.getBoundingClientRect(); giu.f = document.createElement('div'); giu.f.className = 'bam vola'; giu.f.style.width = r.width + 'px'; giu.f.style.height = r.height + 'px'; giu.f.innerHTML = o.innerHTML; giu.o = o; o.style.opacity = .25; document.body.append(giu.f); giu.w = r.width; giu.h = r.height; } giu.f.style.transform = `translate(${e.clientX - giu.w / 2}px,${e.clientY - giu.h * .8}px)`; });
function su(e) { if (!giu || e.pointerId !== giu.id) return; const d = giu; giu = null; if (d.f) { const r = d.f.getBoundingClientRect(); d.f.remove(); d.o.style.opacity = ''; const c = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.cas[data-i]'); if (c && e.type === 'pointerup' && !(d.b[0] === 't' && +c.dataset.i === d.b[1])) { if (puo(+c.dataset.i)) gioca(+c.dataset.i, r); else { S_.male(); g().sel = null; banco(); } } else if (g()) { g().sel = null; banco(); } return; }
  if (e.type !== 'pointerup') return; tocca(d.b); }
function tocca([da, k]) { const x = g(); if (da === 'r') return scegli('r', k); if (da === 'q') return; if (squadra()) return gioca(k); if (x.sel && puo(k)) return gioca(k); if (mia(k)) return scegli('t', k); if (x.sel) gioca(k); }
addEventListener('pointerup', su); addEventListener('pointercancel', su);
scenaEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const b = bersaglio(e); if (b) { e.preventDefault(); tocca(b); } } });

const fig = (D, v = []) => `<div class="f"><div class="piano" style="--n:3">${D.map((d, i) => `<div class="cas ${v.includes(i) ? 'vinta' : ''}">${d ? bam(d[0], MIS[3][d[1]]) : ''}</div>`).join('')}</div></div>`;
parti({ ch: 'matrioske', titoloPrep: 'Aprite la scatola', via: 'Bambole in tavola', copri: {}, colori: ['#f3c04b', '#d8262c', '#fff0d2', '#2f73dd', '#1d6b3c'], primo: x => x.di, inizio: 'gioco',
  modi: [['tris', 'Tris', 'In sfida: tre in fila, sei bambole a testa. Partite da un minuto.'], ['quattro', 'Quattro in fila', 'In sfida: vassoio grande e dodici bambole. Qui serve memoria.'], ['lampo', 'Lampo', `In sfida: come il tris, ma con ${TEMPO} secondi a mossa.`], ['vetrina', 'La vetrina', 'In squadra: le bambole arrivano da sole, vendetele a file di tre.']],
  lib: () => ({ quota: 3, record: 0 }), nuova, scena,
  opzioni: l => l.modo === 'vetrina' ? '' : `<section><h3>Vince chi arriva a</h3>${seg('quota', [[1, '1 vassoio'], [3, '3 vassoi'], [5, '5 vassoi']], l.quota)}</section>`,
  regole: [{ fig: fig([[0, 1], [1, 0], null, null, [0, 2], [1, 1], null, null, [0, 0]], [0, 4, 8]), t: 'Una fila tutta tua', p: 'A turno metti una bambola della riserva, oppure ne sposti una che hai già sul vassoio. Vince chi ne allinea tre del suo colore: in riga, in colonna o in diagonale.' }, { fig: `<div class="f"><div class="fila">${[.4, .62, .86, 1].map((s, i) => `<div class="bam" style="--s:1;--h:${s * 134}px"><img src="img/${COL[i % 2]}.webp" alt=""></div>`).join('')}</div></div>`, t: 'La grande copre la piccola', p: 'Una bambola può coprirne una più piccola di qualsiasi colore. Chi sta sotto resta lì, nascosta, finché quella sopra non si sposta.' }, { fig: fig([[1, 0], null, [0, 1], [1, 2], [0, 2], null, [1, 1], null, [0, 0]], [0, 3, 6]), t: 'Attenti ad alzare', p: 'Se sposti una bambola e scopri una fila dell\'altra persona, vince lei. Nel vassoio grande, dalla riserva puoi coprire solo chi ha già tre bambole in fila.' }],
  monta: () => { scenaEl.innerHTML = '<div class="tav"></div>'; if (S.g) { S.g.sel = null; S.g.fermo = 0; } },
  segna: () => { const x = g(); return squadra() ? `<span><b>${x.fatte}</b> file su ${META}</span>` : punteggio(x.pt[0], x.pt[1], S.f === 'gioco' ? x.di : -1); } });
self.STANZA_GESTI = { get occ() { return occ; }, set occ(x) { occ = x; } };
}
