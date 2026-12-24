// Il Solito: il vostro tavolo in prima persona. Di fronte c'è chi ti fa compagnia, sul tavolo il gatto e quello che vi portano:
// due cose a colazione, due a pranzo e due a cena. Il resto del tempo si beve a piccoli sorsi e si sta insieme.
(function (G) {
'use strict';
const { D, M, FIG, C, $ } = G, caso = l => l[Math.floor(Math.random() * l.length)], tra = (a, b) => a + Math.random() * (b - a);
const FACCE = { base: { ridi: 0 }, chiusi: { ridi: 0, chiusi: 1 }, ride: { ridi: 1 }, parla: { ridi: 0, parla: 1 }, giu: { ridi: 0, giu: 1 } }, POSE = ['riposo', 'mento', 'beve', 'telefono', 'libro', 'scrive'], FA = ['telefono', 'libro', 'scrive'], svg = s => URL.createObjectURL(new Blob([s.svg], { type: 'image/svg+xml' }));
let v, chi = null, el = {}, faccia = '', posa = 'riposo', fa = 'insieme', faT = 30, faPrima = '', batte = 3, chiudi = 0, bevi = 0, mentoT = 8, domT = 70, gatto = null, gattoSu = 0, gattoT = 40, luceE = '';
C.montaTavolo = () => {
  v = C.v.tavolo; v.largo = $('div', 'largo', v.m); v.pano = C.strato(v.m); v.pioggia = $('div', 'pioggia', v.m); v.stanza = C.strato(v.m); v.sed = C.strato(v.m); v.sed.stretto = 1; v.gente = $('div', 'gente', v.m); v.tav = C.strato(v.m); v.tav.stretto = 1; v.davanti = $('div', 'gente', v.m); v.cose = $('div', 'gente cose', v.m); v.micio = $('div', 'gente', v.m); v.serve = $('div', 'gente', v.m);
};
C.giraTavolo = (da, a) => (da === 'sala' && a === 'tavolo') || (da === 'tavolo' && a === 'sala');
C.aggiornaTavolo = (lu, pan, dolce) => {
  const p = 'D-' + lu + '-', w = M.sala().d + '-' + lu + '-', a = C.arr; C.panorama('tavolo', pan, dolce); C.disegna(v.stanza, [w + 'pareti-' + a('pareti'), w + 'pavimento-' + a('pavimento'), w + 'quadri-' + a('quadri'), w + 'piante-' + a('piante')], dolce); C.disegna(v.sed, [p + 'sedD-' + a('sedie')], dolce); C.disegna(v.tav, [p + 'tavD-' + a('tavoli'), p + 'Q-vaso'], dolce);
  if (luceE !== lu) { luceE = lu; for (const k in posti) if (posti[k]) mostra(k); }
};
// ---------- chi hai di fronte ----------
function persona() {
  chi = M.accanto(); v.gente.innerHTML = v.davanti.innerHTML = ''; const o = Object.assign({}, FIG.CAST[chi], { tavolo: 1 }), q = C.pr('tavolo', 3.35, -.38, 8.95), h = q.m * 1.72, w = h * .42 / 1.034, css = `left:${q.x - w / 2}px;top:${q.y - h}px;width:${w}px;height:${h}px`; el = {};
  const metti = (padre, k, s) => { const d = $('div', 'fronte accanto', padre); d.style.cssText = css; const i = el[k] = $('img', '', $('div', 'corpo', d)); i.src = svg(s); i.alt = ''; i.draggable = false; };
  const base = $('div', 'fronte accanto', v.gente), c = $('div', 'corpo', base); base.style.cssText = css; for (const f in FACCE) { const i = el[f] = $('img', '', c); i.src = svg(FIG.persona(Object.assign({}, o, FACCE[f]))); i.alt = ''; i.draggable = false; } for (const p of POSE) metti(v.davanti, p, FIG.braccia(o, p));
  faccia = ''; mettiPosa('riposo'); C.vicinoTesta = { x: q.x, y: q.y - h * .93, h }; mettiFaccia('base');
}
function mettiFaccia(f) { if (f === faccia) return; faccia = f; for (const k in FACCE) el[k].classList.toggle('su', k === f); }
function mettiPosa(p) { if (p === posa && el[p].classList.contains('su')) return; posa = p; for (const k of POSE) el[k].classList.toggle('su', k === p); if (posti.lb && posti.lb.el) posti.lb.el.classList.toggle('via', p === 'beve'); }
// ---------- le cose sul tavolo ----------
const posti = { mb: null, mp: null, lb: null, lp: null, c: null }, TAZZA = { caffe: 1, cappuccino: 1 }, coda = []; let prossimo = 7, occupato = false;
const nome = (k, x) => k === 'c' ? x.k : k[0] + (x.vuoto ? (k[1] === 'p' ? 'piatto' : TAZZA[x.k] ? 'vuota' : 'bicchiere') : x.k);
function mostra(k) { const x = posti[k]; if (!x.el) { x.el = $('div', 'cosa', v.cose); x.el.style.zIndex = { lb: 1, lp: 1, c: 2, mb: 3, mp: 3 }[k]; x.cv = C.strato(x.el); x.cv.stretto = 1; if (k[0] !== 'l') x.el.addEventListener('click', () => assaggia(k)); } return C.disegna(x.cv, ['D-' + (C.lu || 'giorno') + '-Q-' + nome(k, x)], 0); }
// i pasti: [prima cosa per tutti e due], [seconda cosa]
const PASTO = {
  colazione: () => [{ mb: 'caffe', lb: 'cappuccino' }, { mp: 'cornetto', lp: caso(['cornetto', 'fetta']) }],
  pranzo: () => [{ mp: 'tramezzino', lp: 'fetta' }, { mb: 'caffe', lb: M.S.attr.spremi ? 'spremuta' : 'cappuccino' }],
  cena: () => [M.S.attr.aper ? { mb: 'spritz', lb: 'spritz' } : { mb: 'spremuta', lb: 'spremuta' }, { c: 'stuzzichini' }],
};
const pastoOra = () => { const h = M.S.ora / 60; return Object.keys(D.PASTI).find(k => h >= D.PASTI[k][0] && h < D.PASTI[k][1]) || null; };
// quanto dura: il caffè a piccoli sorsi, il cibo a morsi. t = secondi al prossimo sorso
const SORSI = { caffe: 7, cappuccino: 8, spremuta: 7, spritz: 9 }, nuovo = (k, q) => ({ k: q, sorsi: 0, vuoto: 0, t: k[1] === 'b' ? tra(16, 30) : tra(10, 20) }), tanti = (k, x) => k === 'c' ? 9 : k[1] === 'b' ? SORSI[x.k] || 7 : 4;
const ricorda = () => { const o = {}; for (const k in posti) if (posti[k]) o[k] = [posti[k].k, posti[k].sorsi, posti[k].vuoto]; M.S.tavola.cose = o; };
function finito(k) { const x = posti[k]; if (!x || x.vuoto) return; x.vuoto = 1; if (k === 'c') { x.el.style.opacity = ''; } else mostra(k); ricorda(); }
function sorso(k) {   // un sorso o un morso, tuo (m) o suo (l)
  const x = posti[k]; if (!x || x.vuoto || x.arriva) return; x.sorsi++; x.t = k[1] === 'b' ? tra(38, 75) : tra(18, 34); const basta = x.sorsi >= tanti(k, x); if (k[0] === 'l') { if (k === 'lb') { if (x.k === 'cappuccino' || x.k === 'caffe') { bevi = 3.2; x.fin = basta; mettiPosa('beve'); } else if (basta) finito(k); } else if (basta) finito(k); ricorda(); return; }
  M.di('assaggio', x.k); if (C.calmo()) { if (basta) finito(k); return ricorda(); } x.el.animate([{ transform: 'none' }, { transform: 'translateY(-64px) scale(1.04)', offset: .4 }, { transform: 'translateY(-64px) scale(1.04)', offset: .6 }, { transform: 'none' }], { duration: 1300, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { if (basta && posti[k] === x) finito(k); }; ricorda();
}
function assaggia(k) { M.tocco(); const x = posti[k]; if (x && x.k !== 'torta') sorso(k); }
// un braccio entra da destra, appoggia o porta via, e se ne va
async function servizio(a) {
  const l = a.via ? Object.keys(posti).filter(k => posti[k] && posti[k].k !== 'torta') : Object.keys(a.l).filter(k => !posti[k]); if (!l.length) return; occupato = true; const porta = !a.via; if (porta) for (const k of l) { posti[k] = nuovo(k, a.l[k]); posti[k].arriva = 1; const pr = mostra(k); posti[k].el.style.opacity = 0; await pr; }
  const xs = l.map(k => posti[k]), k0 = l[0], m = G.META['D-giorno-Q-' + nome(k0, posti[k0])] || [1000, 600, 100, 100], s = 1.5, i = $('img', 'porge', v.serve); i.src = C.porge || (C.porge = svg(FIG.porge())); i.alt = ''; const px = m[0] + m[2] - 20, py = m[1] + m[3] * .5; i.style.cssText = `left:${px - 20 * s}px;top:${py - 140 * s}px;width:${900 * s}px;height:${300 * s}px`; C.braccioDove = { x: Math.min(1720, px + 420), y: py - 120, h: 0 }; M.di('servizio', { porta, k: xs[0].k });
  const lontano = `translate(${2150 - px}px,90px)`, qui = 'none', vai = (da, aa, ms, e) => i.animate([{ transform: da }, { transform: aa }], { duration: C.calmo() ? 1 : ms, easing: e, fill: 'forwards' }).finished.catch(() => 0), insieme = (da, aa, ms, e) => Promise.all(xs.map(x => { const n = x.el.animate([{ transform: da }, { transform: aa }], { duration: C.calmo() ? 1 : ms, easing: e, fill: 'forwards' }); return n.finished.catch(() => 0).then(() => n); })), piano = 'cubic-bezier(.16,.7,.3,1)', via = 'cubic-bezier(.5,0,.8,.4)';
  if (porta) { for (const x of xs) x.el.style.opacity = ''; const [n] = await Promise.all([insieme(lontano, qui, 1100, piano), vai(lontano, qui, 1100, piano)]); n.forEach(q => q.cancel()); M.di('posato', xs[0].k); xs.forEach(x => { x.arriva = 0; }); await new Promise(r => setTimeout(r, 260)); await vai(qui, lontano, 720, via); }
  else { await vai(lontano, qui, 900, piano); M.di('posato', xs[0].k); await new Promise(r => setTimeout(r, 220)); await Promise.all([insieme(qui, lontano, 760, via), vai(qui, lontano, 760, via)]); l.forEach(k => { posti[k].el.remove(); posti[k] = null; }); }
  ricorda(); i.remove(); C.braccioDove = null; occupato = false;
}
C.sparecchia = () => { for (const k in posti) { if (posti[k] && posti[k].el) posti[k].el.remove(); posti[k] = null; } coda.length = 0; prossimo = 5; };
let giorno = null, via = 0;
// quello che c'era sul tavolo prima di chiudere la pagina
function ritrova() { const o = M.S.tavola && M.S.tavola.cose || {}; for (const k in o) if (k in posti && !posti[k]) { posti[k] = nuovo(k, o[k][0]); posti[k].sorsi = o[k][1]; posti[k].vuoto = o[k][2]; mostra(k); } const f = M.festa(); if (f && f.loro && !posti.c) { posti.c = nuovo('c', 'torta'); mostra('c'); } }
C.fa = () => fa; C.cambiaFa = f => { fa = f || caso(['insieme', ...FA].filter(x => x !== fa && x !== faPrima)); faPrima = fa; faT = fa === 'insieme' ? tra(45, 100) : tra(80, 170); mettiPosa(fa === 'insieme' ? 'riposo' : fa); };
C.alTavolo = (dt, ora) => {
  const S = M.S; if (!S.tavola) S.tavola = {}; if (chi !== M.accanto()) persona(); if (giorno !== S.id + S.giorno + S.qui) { giorno = S.id + S.giorno + S.qui; if (!occupato) { C.sparecchia(); ritrova(); } }
  const d = dt * Math.min(3, M.velocita), parla = ora < (C.parlaFino || 0) && ora > (C.ride || 0);
  // il gatto dorme sul tavolo, ogni tanto si tira su
  gattoT -= dt; if (gattoT <= 0) { gattoSu = gattoSu ? 0 : 1; gattoT = gattoSu ? tra(14, 26) : tra(45, 90); if (gatto) { gatto.remove(); gatto = null; } } if (!gatto) gatto = C.figura(v.micio, 'gatto'); C.posa(gatto, 'tavolo', 3.66, .755 - .01, 8.36, gattoSu ? .27 : .25, C.foto('gatto', { s: gattoSu }), 1, 0, 420 / 380); C.gattoTesta = gatto.testa; C.gattoEl = gatto;
  // cosa fa: sta con te, legge, studia, guarda il telefono
  faT -= dt; if (faT <= 0 && !parla && bevi <= 0) C.cambiaFa(); const giu = FA.includes(fa) && bevi <= 0;
  if (bevi > 0) { bevi -= dt; if (bevi <= 0) { mettiPosa(fa === 'insieme' ? 'riposo' : fa); if (posti.lb && posti.lb.fin) finito('lb'); } } else if (fa === 'insieme') { mentoT -= dt; if (mentoT <= 0) { mettiPosa(posa === 'mento' ? 'riposo' : 'mento'); mentoT = tra(8, 16); } }
  batte -= dt; if (batte <= 0) { chiudi = .13; batte = tra(2.4, 5.5); } chiudi -= dt; mettiFaccia(parla ? (Math.floor(ora / 170) % 3 ? 'parla' : 'base') : C.ride > ora ? 'ride' : chiudi > 0 || (bevi > .5 && bevi < 2.4) ? 'chiusi' : giu ? 'giu' : 'base');
  // sorsi e morsi, senza fretta
  for (const k in posti) { const x = posti[k]; if (!x || x.arriva || x.vuoto || x.k === 'torta' || occupato) continue; x.t -= d; if (x.t <= 0 && !(k === 'lb' && (parla || bevi > 0))) sorso(k); }
  // il servizio: due volte per pasto, poi basta. Alla fine si sparecchia una volta sola
  if (S.fase !== 'aperto' || occupato) return; const p = pastoOra(), pieni = Object.values(posti).filter(x => x && x.k !== 'torta'); prossimo -= d;
  if (p && (S.tavola[p] || 0) < 2 && prossimo <= 0) { const n = S.tavola[p] || 0; if (n === 0 && pieni.length) { servizio({ via: 1 }).catch(guasto); prossimo = 4; return; } const giro = (S.tavola.menu && S.tavola.menu[p]) || PASTO[p](); S.tavola.menu = Object.assign({}, S.tavola.menu, { [p]: giro }); S.tavola[p] = n + 1; prossimo = tra(45, 80); servizio({ l: giro[n] }).catch(guasto); return; }
  if (pieni.length && pieni.every(x => x.vuoto) && !(p && S.tavola[p] < 2)) { via += d; if (via > 25) { via = 0; servizio({ via: 1 }).catch(guasto); } } else via = 0;
  // una domanda ogni tanto
  domT -= dt; if (domT <= 0 && !parla) { domT = tra(150, 280); M.di('domanda'); }
};
const guasto = e => { console.error(e); occupato = false; };
})(window.IS = window.IS || {});
