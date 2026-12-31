// Giochi semplici in due (30/12/2026): chi inizia, passaggio del telefono, copertina e finale. Va caricato dopo parti.js e prima di gioco.js.
// Il gioco riempie Q (scene: funzione -> html), DOPO (cosa fare appena la scena è pronta) e V (testo e tasti sotto).
const g = () => S?.g, altro = i => 1 - i, Q = {}, DOPO = {};
/* chi inizia: a sorte la prima volta, poi una volta per uno */
function primo() { const l = L(); l.pr = l.pr === 0 || l.pr === 1 ? 1 - l.pr : caso(2); return l.pr; }
/* passa({ i, poi, inizia, nota, tasto, titolo }): copre lo schermo finché la persona giusta non ha il telefono in mano */
function passa(o) { S.g.pas = o; vai('passa'); }
V.passa = () => { const p = g().pas; return `${ICOTEL}<h2>${p.titolo || (p.inizia ? `Comincia ${chi(p.i)}` : `Tocca a ${chi(p.i)}`)}</h2><p class="prendi">Prendi il telefono, ${chi(p.i)}.</p>${p.nota ? `<p>${p.nota}</p>` : ''}${b('apri', p.tasto || 'Apri')}`; };
/* siede({ i, poi, nota, tasto, titolo }): telefono in mezzo a tutti e due */
function siede(o) { S.g.pas = o; vai('siede'); }
V.siede = () => { const p = g().pas; return `<h2>${p.titolo || (p.i == null ? 'Insieme' : `Comincia ${chi(p.i)}`)}</h2><p>${p.nota || 'Mettete il telefono in mezzo.'}</p>${b('apri', p.tasto || 'Via')}`; };
A.apri = () => { const p = g().pas; p.fa ? A[p.fa](p.v) : vai(p.poi); };
/* finale: vinto = 0, 1, 2 (insieme) oppure -1 (nessuno) */
function finisci(vinto, tit, txt = '') { const x = g(); x.vinto = vinto; x.tit = tit || (vinto === 2 ? 'Ce l\'avete fatta!' : vinto < 0 ? 'Pareggio' : `Vince ${chi(vinto)}!`); x.txt = txt; x.festa = 0; if (vinto >= 0) vittoria(vinto); else salva(true); vai('fine'); }
V.fine = () => { const x = g(); return `<h2>${x.tit}</h2>${x.txt ? `<p>${x.txt}</p>` : ''}${C.coda?.(x) || ''}${premio()}${tastiFine()}`; };
V.home = () => `<h1>${C.nome}</h1><p>${C.sotto}</p>${tastiHome()}`;
const eroe = () => C.eroe();
/* pesca senza ripetizioni: ricorda il mazzo fra una partita e l'altra */
function pesca(k, n) { const l = L(); l.coda ||= {}; let c = l.coda[k]; if (!Array.isArray(c) || !c.length || c.some(v => v >= n)) c = l.coda[k] = mescola([...Array(n).keys()]); return c.pop(); }
let orologi = []; const ogni = (f, ms) => { const t = setInterval(f, ms); orologi.push(t); return t; }, fraPoco = (f, ms) => { const t = setTimeout(f, ms); orologi.push(t); return t; };
const vivo = n => n === giro;
function scena(f, calmo, n) {
  orologi.forEach(t => { clearInterval(t); clearTimeout(t); }); orologi = [];
  const s = $('.tutto'); s.className = 'tutto q-' + f; s.innerHTML = (Q[f] || (f === 'fine' && Q.finale) || eroe)(g());
  if (!calmo) $$('.ent', s).forEach((e, i) => muovi(e, [{ opacity: 0, transform: 'translateY(26px) scale(.94)' }, { opacity: 1, transform: 'none' }], 360, MOLLA, i * 45));
  DOPO[f]?.(g(), n, calmo);
  if (f === 'fine' && !g().festa) { g().festa = 1; salva(); if (g().vinto >= 0) { festa(); S_.festa(); } else S_.bene(); }
}
/* gioco(c): come parti(), con le cose comuni già messe */
function gioco(c) {
  c.copri = { ...c.copri }; const lib = c.lib;
  parti({ inizio: 'passa', colori: ['#fff'], segna: f => { const x = g(); return x?.p && f !== 'fine' ? punteggio(x.p[0], x.p[1], c.turno ? c.turno(x) : -1) : ''; }, ...c, lib: () => ({ pr: -1, coda: {}, ...lib?.() }), scena, monta: () => { scenaEl.innerHTML = '<div class="tutto"></div>'; } });
}
const seg2 = (k, tit, vv) => `<section><h3>${tit}</h3>${seg('opz', vv.map(([v, t]) => [k + ':' + v, t]), k + ':' + L()[k])}</section>`;
A.opz = v => { const [k, z] = v.split(':'); imposta(l => l[k] = isNaN(z) ? z : +z); };
/* tempo che scorre: barra in alto alla scena; chiama fine() */
function tempo(sec, fine, el) { const t0 = performance.now(), n = giro; let perso = 0, pausa = 0, ult = -1; (function k(t) { if (!vivo(n)) return; if (!velo.hidden || document.hidden) { pausa ||= t; return requestAnimationFrame(k); } if (pausa) { perso += t - pausa; pausa = 0; } const r = sec - (t - t0 - perso) / 1000; el?.(Math.max(0, r), Math.max(0, r / sec)); const s = Math.ceil(r); if (s !== ult && s <= 3 && s > 0) nota(660, 0, .08, .09); ult = s; if (r <= 0) return fine(); requestAnimationFrame(k); })(t0); }
/* due metà, una di fronte all'altra: ognuno sceglie dalla sua parte, si scopre quando hanno scelto tutti e due */
const lati = f => `<div class="lati">${[1, 0].map(i => `<div class="lato ${i ? 'su' : 'giu'}" data-l="${i}">${f(i)}</div>`).join('')}</div>`;
/* tocchi contemporanei (due dita insieme): [data-t] dentro la scena chiama TOCCO[schermata](valore, lato, elemento) al pointerdown */
const TOCCO = {};
scenaEl.addEventListener('pointerdown', e => { const x = e.target.closest('[data-t]'); if (!x || x.disabled || !velo.hidden) return; const l = x.closest('[data-l]'); TOCCO[S.f]?.(x.dataset.t, l ? +l.dataset.l : -1, x, e); });
/* disegno col dito: tratti = [{c,w,p:[x,y,...]}] in un foglio largo 100. foglio(el, tratti, {c,w,cieco,dopo}) dentro DOPO; dis(tratti) li ridisegna */
const via_ = p => p.length < 4 ? `M${p[0]} ${p[1]}l.1 0` : 'M' + p.slice(0, 2).join(' ') + p.slice(2).reduce((s, v, i) => s + (i % 2 ? ' ' + v : 'L' + v), '');
const dis = tr => tr.map(t => `<path d="${via_(t.p)}" stroke="${t.c}" stroke-width="${t.w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
function foglio(el, tr, o) {
  const s = $('svg.dis', el), r2 = v => Math.round(v * 10) / 10; let ora = null, id = null;
  const xy = e => { const r = s.getBoundingClientRect(); return [r2((e.clientX - r.left) / r.width * 100), r2((e.clientY - r.top) / r.width * 100)]; };
  el.style.touchAction = 'none'; el.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  el.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { el.setPointerCapture(id); } catch {} ora = { c: o.c(), w: o.w(), p: xy(e) }; tr.push(ora); if (!o.cieco) { s.insertAdjacentHTML('beforeend', dis([ora])); } o.giu?.(); });
  el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y] = xy(q), n = ora.p.length; if (Math.hypot(x - ora.p[n - 2], y - ora.p[n - 1]) > .7) ora.p.push(x, y); } if (!o.cieco) s.lastElementChild.setAttribute('d', via_(ora.p)); });
  const su = e => { if (e.pointerId !== id) return; id = null; salva(); o.dopo?.(); }; el.addEventListener('pointerup', su); el.addEventListener('pointercancel', su);
}
/* scelta doppia: uno decide di nascosto e l'altro indovina ('insieme': decidono tutti e due e si confronta). Il gioco dà DUE = { mazzo(n), v0(x), punti(vero, detto), max, vicini(a, b), quota, voti, dopoNota } e disegna V/Q.scelta e Q.ecco */
const DUE = { punti: (a, b) => a === b ? 1 : 0, max: 1, vicini: (a, b) => a === b, quota: .6, voti: ['Sbagliato', 'Esatto!'], cosa: 'scelte' };
function due(modo, n) { const p = primo(); S.g = { modo, n, primo: p, a: p, i: 0, l: DUE.mazzo(n), r: [[], []], ind: [], p: [0, 0], parte: 0, fase: 'decide', v: 0, si: 0 }; S.g.v = DUE.v0(S.g); salva(true); passa({ i: p, poi: 'scelta', inizia: 1, nota: `${chi(altro(p))} non deve guardare.` }); }
A.conf = () => { const x = g(), v = JSON.parse(JSON.stringify(x.v)); if (x.fase === 'indovina') { x.ind[x.i] = v; x.pt = DUE.punti(x.r[x.a][x.i], v, x); x.p[altro(x.a)] += x.pt; x.pt ? S_.bene() : S_.male(); return vai('ecco'); }
  x.r[x.a][x.i] = v; if (++x.i < x.n) { x.v = DUE.v0(x); return vai('scelta'); } x.i = 0; x.v = DUE.v0(x);
  if (x.modo === 'indovina') { x.fase = 'indovina'; return passa({ i: altro(x.a), poi: 'scelta', nota: `${chi(x.a)} ha già scelto. Adesso indovina tu.` }); }
  if (x.a === x.primo) { x.a = altro(x.a); return passa({ i: x.a, poi: 'scelta', nota: 'Stesse domande: scegli senza farti vedere.' }); }
  siede({ i: null, titolo: 'Telefono in mezzo', nota: 'Si scoprono le scelte di tutti e due.', poi: 'ecco', tasto: 'Scopri' }); };
const dueVicini = x => DUE.vicini(x.r[0][x.i], x.r[1][x.i], x);
V.ecco = () => { const x = g(), ult = x.i + 1 >= x.n; if (x.modo === 'indovina') return `<h2>${DUE.voti[Math.min(DUE.voti.length - 1, Math.round(x.pt / DUE.max * (DUE.voti.length - 1)))]}</h2><p>${x.pt ? `${quanti(x.pt, 'punto', 'punti')} a ${chi(altro(x.a))}.` : `Nessun punto a ${chi(altro(x.a))}.`}</p>${b('dopo', !ult ? 'Avanti' : x.parte ? 'Com\'è andata' : `Ora sceglie ${chi(altro(x.a))}`)}`;
  const ok = dueVicini(x); return `<h2>${ok ? DUE.si || 'Stessa idea!' : DUE.no || 'Idee diverse'}</h2><p>${ok ? 'Un punto per la coppia.' : DUE.parlate || 'Difendete la vostra scelta, poi andate avanti.'}</p>${b('dopo', ult ? 'Com\'è andata' : 'Avanti')}`; };
A.dopo = () => { const x = g(); if (x.modo === 'insieme') { if (dueVicini(x)) x.si++; if (++x.i < x.n) return vai('ecco'); const q = Math.ceil(x.n * DUE.quota), ok = x.si >= q; return finisci(ok ? 2 : -1, ok ? 'Due teste, un\'idea' : 'Due mondi diversi', x.n === 1 ? ok ? 'Buona la prima.' : 'Riprovate, magari è solo questa.' : `D'accordo ${quanti(x.si, 'volta', 'volte')} su ${x.n}.${ok ? '' : ` Per vincere insieme ne servono ${q}.`}`); }
  if (++x.i < x.n) { x.v = DUE.v0(x); return vai('scelta'); }
  if (!x.parte) { Object.assign(x, { parte: 1, i: 0, a: altro(x.a), l: DUE.mazzo(x.n), r: [[], []], ind: [], fase: 'decide' }); x.v = DUE.v0(x); return passa({ i: x.a, poi: 'scelta', nota: 'Adesso scegli tu, di nascosto.' }); }
  const [p, q] = x.p; finisci(p === q ? -1 : p > q ? 0 : 1, p === q ? 'Pari e patta' : '', `${chi(0)} ${p}, ${chi(1)} ${q}. Massimo ${x.n * DUE.max}.`); };
/* gruppi di contenuti: chips con scelta multipla (l.gruppi) e pesca senza ripetizioni dai testi (l.visti) */
A.gruppo = v => imposta(l => { v = +v; l.gruppi = v < 0 ? [] : l.gruppi.includes(v) ? l.gruppi.filter(q => q !== v) : [...l.gruppi, v]; });
const chips = (tit, gr, nota = '') => `<section><h3>${tit}</h3><div class="chips"><button data-a="gruppo" data-v="-1" ${pr(!L().gruppi.length)}>Tutto</button>${gr.map((t, i) => `<button data-a="gruppo" data-v="${i}" ${pr(L().gruppi.includes(i))}>${t}</button>`).join('')}</div>${nota ? `<p class="nota">${nota}</p>` : ''}</section>`;
function nuovi(tutti, n, k = 'visti', id = t => typeof t === 'string' ? t : t.k || t[0]) { const l = L(); l[k] ||= []; const v = new Set(l[k]); let f = tutti.filter(t => !v.has(id(t))); if (f.length < n) { const m = new Set(tutti.map(id)); l[k] = l[k].filter(t => !m.has(t)); f = tutti; } f = mescola([...f]).slice(0, n); l[k].push(...f.map(id)); return f; }
/* categorie condivise: legge CAT (testo con # gruppo, Titolo|frase|voci) */
const leggiCat = t => { const gr = []; const o = []; t.trim().split('\n').forEach(r => { if (r[0] === '#') gr.push(r.slice(2)); else if (r.trim()) { const [k, c, v] = r.split('|'); o.push({ k, c, v: v.split(','), g: gr.length - 1 }); } }); o.gr = gr; return o; };
/* parole scritte: norm toglie accenti, articoli e segni; simili(a,b) accetta singolare e plurale e un errore di battitura nelle parole lunghe */
const nudo = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, '\''), norm = s => nudo(s).replace(/\([^)]*\)/g, '').replace(/^\s*(il|lo|la|i|gli|le|un|uno|una|l'|un')(?=\s|(?<='))\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
function lev(a, c, m = 2) { if (Math.abs(a.length - c.length) > m) return m + 1; let r = [...Array(c.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= c.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] !== c[j - 1])); r = n; } return r[c.length]; }
const rad = s => s.split(' ').map(p => p.length > 3 ? p.replace(/(he|hi|gh|ie|io|ii|[aeiou])$/, '') : p).join(' ');
const simili = (a, c) => { a = norm(a); c = norm(c); return !!a && (a === c || rad(a) === rad(c) || (Math.min(a.length, c.length) > 5 && lev(a, c, 1) <= 1)); };
const campo = (id, ph, az, v = '', altroAttr = '') => `<input type="text" class="scrivo" id="${id}" value="${esc(v)}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" data-ok="${az}" ${altroAttr}>`;
document.addEventListener('keydown', e => { const i = e.target; if (e.key === 'Enter' && i.dataset?.ok) { e.preventDefault(); A[i.dataset.ok]?.(); } });
