// Mattoni dell'interfaccia: icone, finestre, sipario, avvisi, la sede del club e il giro della settimana.
const $ = s => document.querySelector(s), esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const U = { v: 'titolo', pan: null, tab: { squadra: 'campo', mercato: 'cerca', societa: 'strutture', classifiche: 'lega' }, sel: null, filtro: 'tutti', ordine: 'v', coda: [] };
const AZ = {}; // tutte le azioni dei pulsanti: data-a="nome" data-v="valore"
const ICO = {
  squadra: '<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-1 2-7 2-8 0Z"/>', mercato: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>', societa: '<path d="M4 21V9l8-6 8 6v12M9 21v-6h6v6"/>', classifiche: '<path d="M5 21v-7M12 21V4M19 21V11"/>',
  mus: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>', amb: '<path d="M2 8c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 14c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 20c3-3 5 0 7 0s4-3 7 0 4 1 6 0"/>',
  x: '<path d="M5 5l14 14M19 5 5 19"/>', ind: '<path d="M15 5l-7 7 7 7"/>', av: '<path d="M9 5l7 7-7 7"/>', su: '<path d="M12 20V5M6 11l6-6 6 6"/>', giu: '<path d="M12 4v15M6 13l6 6 6-6"/>', luna: '<path d="M19 14A8 8 0 1 1 10 4a7 7 0 0 0 9 10Z"/>', palla: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4.500 3.300-1.700 5.300H9.200L7.500 10.300Z"/>', scatto: '<path d="M13 2 5 13h6l-1 9 8-12h-6Z"/>', lavagna: '<path d="M3 4h18v12H3zM8 21l4-5 4 5M7 12l3-4 3 3 4-4"/>', seme: '<path d="M12 21V11M12 13c-5 0-7-3-7-7 5 0 7 3 7 7ZM12 11c0-4 2-6 7-6 0 4-2 6-7 6Z"/>',
  cartello: '<path d="M4 4h16v10H4zM12 14v7"/>', stella: '<path d="m12 3 2.800 5.800 6.200.8-4.500 4.400 1.100 6.300L12 17.300l-5.600 3 1.100-6.300L3 9.600l6.200-.8Z"/>', fascia: '<path d="M5 8c4 2 10 2 14 0v7c-4 2-10 2-14 0Z"/>', cambio: '<path d="M7 20V5M3 9l4-4 4 4M17 4v15M13 15l4 4 4-4"/>', pausa: '<path d="M8 5v14M16 5v14"/>', opz: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', matita: '<path d="m4 20 1-5L16 4l4 4L9 19Z"/>', coppa: '<path d="M7 4h10v6a5 5 0 0 1-10 0ZM7 6H4c0 4 1 5 3 5M17 6h3c0 4-1 5-3 5M12 15v5M8 20h8"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', ferito: '<path d="M12 5v14M5 12h14"/>', ok: '<path d="m5 13 4 4L19 7"/>'
};
const ico = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ''}</svg>`;
const ord = n => n + 'º', nomeP = p => esc(p.nome[0] + '. ' + p.cognome), forza = p => Math.round(p.v && p.club ? p.v : M.v(p));
const liv = n => n >= 78 ? 5 : n >= 70 ? 4 : n >= 62 ? 3 : n >= 54 ? 2 : 1, voto = n => `<b class="fz l${liv(n)}">${Math.round(n)}</b>`;
const stelline = n => { let h = ''; for (let i = 1; i <= 5; i++) h += `<i class="${n >= i ? 'p' : n >= i - .5 ? 'm' : ''}"></i>`; return `<span class="stl" role="img" aria-label="${String(n).replace('.', ',')} stelle su 5">${h}</span>`; };
const barra = (v, t, c = '') => `<span class="bar ${c} ${v < 35 ? 'basso' : v < 60 ? 'medio' : ''}" role="img" aria-label="${esc(t)} ${Math.round(v)} su 100"><i style="width:${tra(v, 3, 100)}%"></i></span>`;
const umore = m => m > 80 ? 'Felice' : m > 60 ? 'Sereno' : m > 42 ? 'Così così' : m > 25 ? 'Scontento' : 'Vuole andare via';
const RUO = { POR: 'Por', DC: 'Dif', TER: 'Ter', MED: 'Med', CEN: 'Cen', ALA: 'Ala', ATT: 'Att' };
const ruo = r => `<span class="ruo r${RUOLI[r].rep}">${RUO[r]}</span>`;
const seg = (a, v, l) => `<div class="seg" role="group">${l.map(([k, t]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${String(v) === String(k)}">${t}</button>`).join('')}</div>`;
const menoMoto = matchMedia('(prefers-reduced-motion: reduce)').matches; V.menoMoto = menoMoto;

// ---------- finestre ----------
let prima = null;
function apri(h, cl = '') { const gia = !$('#velo').hidden; if (!gia) prima = document.activeElement; const y = gia && U._cl === cl ? $('#velo').firstChild?.scrollTop : 0; $('#velo').innerHTML = `<div class="foglio ${cl} ${gia ? 'gia' : ''}" role="dialog" aria-modal="true" tabindex="-1">${h}</div>`; U._cl = cl; $('#velo').hidden = false; const f = $('#velo').firstChild; f.focus({ preventScroll: true }); if (y) f.scrollTop = y; }
function chiudi() { if ($('#velo').hidden) return; $('#velo').hidden = true; $('#velo').innerHTML = ''; if (prima?.isConnected) prima.focus({ preventScroll: true }); }
const scorriA = () => { if (innerWidth > 899) return; const q = $('#velo .tattica') || $('#pan .tattica'), c = $('#velo .foglio') || $('#pan .corpo'); if (q && c) c.scrollTop += q.getBoundingClientRect().top - c.getBoundingClientRect().top - 14; };
const chiudiX = `<button class="chiudi" data-a="chiudi" aria-label="Chiudi">${ico('x')}</button>`;
AZ.chiudi = () => { chiudi(); U.dopo ? (() => { const f = U.dopo; U.dopo = null; f(); })() : null; };
let tAvv; function avvisa(t, k = '') { const a = $('#avviso'); a.className = 'su ' + k; a.innerHTML = esc(t); clearTimeout(tAvv); tAvv = setTimeout(() => a.className = '', 2600); }
// il sipario a righe biancazzurre: copre, cambia scena, scopre
let sip = 0; function sipario(f) { const s = $('#sipario'); if (menoMoto || window.PROVA) { f(); return; } clearTimeout(sip); if (!s.firstChild) s.innerHTML = '<i></i>'.repeat(9); s.className = 'copre'; sip = setTimeout(() => { f(); requestAnimationFrame(() => requestAnimationFrame(() => { s.className = 'scopre'; sip = setTimeout(() => s.className = '', 520); })); }, 400); }

// ---------- la sede ----------
const mese = () => S && S.cal ? M.data().getMonth() + 1 : 9;
function mondoSede() { // il club sul mare, come sta adesso
  T.esci(); V.vai = null; const c = S && !S.finto, o = c ? ['tramonto', 'giorno', 'tramonto', 'giorno', 'notte'][(S.i || 0) % 5] : 'tramonto'; V.ora(o); V.piove(false); V.costruisci('A' + (c ? S.str.stadio : 1), { piena: 0, c1: '#0f8fd6', c2: '#ffffff' }); V.intorno('pescara', mese()); V._cc = null; V.ombre(false); A_.luogo('mare'); U.scena = 'sede';
}
const LUOGHI = [['stadio', 'Stadio', 0, 24, 0, 'societa', 'strutture'], ['centro', 'Centro sportivo', -178, 10, 0, 'squadra', 'lavoro'], ['vivaio', 'Vivaio', 178, 10, 0, 'squadra', 'giovani'], ['scout', 'Sede', 78, 16, 104, 'mercato', 'cerca']];
function etichette() { const e = $('#etichette'); if (U.v !== 'sede' || U.pan) { e.hidden = true; return; } e.hidden = false; if (!e.firstChild) e.innerHTML = LUOGHI.map(l => `<button data-a="luogo" data-v="${l[0]}"><span></span></button>`).join(''); LUOGHI.forEach((l, i) => { const b = e.children[i], [x, y, z] = V.sch(l[2], l[3], l[4]); const t = S.cant?.k === l[0] ? l[1] + ', lavori: ' + S.cant.w + ' sett.' : l[1]; if (b.firstChild.textContent !== t) b.firstChild.textContent = t; const w = innerWidth, hw = 62; b.style.transform = `translate(${tra(x, hw, w - hw)}px,${y}px) translate(-50%,-100%)`; b.style.visibility = z > 1 || y < 90 || (w > 899 ? x < 480 || x > w : x < 0 || x > w) ? 'hidden' : ''; }); }
AZ.luogo = k => { const l = LUOGHI.find(x => x[0] === k); U.tab[l[5]] = l[6]; pannello(l[5]); };

function alto() {
  const a = $('#alto'); if (!S || S.finto || U.v === 'gara' || U.v === 'titolo') { a.innerHTML = ''; return; }
  const pos = M.posto(), g = S.tab[S.lega].pescara.g, st = (k, t, v) => `<button class="stato" data-a="${k}" title="${t}"><span>${t}</span>${barra(v, t)}</button>`;
  a.innerHTML = `<button class="club" data-a="menu" aria-label="Menu">${stemma('pescara')}<span><b>${g ? ord(pos) + ' in ' : ''}${LEGHE[S.lega].nome}</b><small>${M.dataTesto()} ${M.data().getFullYear()}</small></span></button><div class="stati"><button class="stato cassa ${S.cassa < 0 ? 'rosso' : ''}" data-a="conti"><span>Cassa</span><b>${milioni(S.cassa)}</b></button>${st('obiettivo', 'Società', S.fid)}${st('obiettivo', 'Tifosi', S.tif)}</div>`;
}
const VOCI = [['squadra', 'Squadra'], ['mercato', 'Mercato'], ['societa', 'Società'], ['classifiche', 'Classifiche']];
function barraVoci() { const b = $('#barra'); if (!S || S.finto || !['sede'].includes(U.v)) { b.innerHTML = ''; return; } const n = { mercato: S.off.length, squadra: (S.giov || []).length + (S.rosa.length < 16 ? 1 : 0) }; b.innerHTML = VOCI.map(([k, t]) => `<button data-a="pan" data-v="${k}" ${U.pan === k ? 'aria-current="page"' : ''}>${ico(k)}<span>${t}</span>${n[k] ? `<em>${n[k]}</em>` : ''}</button>`).join(''); }
AZ.pan = k => U.pan === k ? AZ.indietro() : pannello(k);
AZ.conti = () => { U.tab.societa = 'conti'; pannello('societa'); };
AZ.indietro = () => { U.pan = null; U.sel = null; $('#pan').hidden = true; document.body.dataset.pan = ''; aggiorna(); };
function pannello(k) { const cambia = U.pan !== k; U.pan = k; if (cambia) U.sel = null; const p = $('#pan'), y = p.querySelector('.corpo')?.scrollTop || 0; p.innerHTML = PAN[k](); p.hidden = false; document.body.dataset.pan = k; if (cambia) { p.classList.remove('entra'); void p.offsetWidth; p.classList.add('entra'); p.focus({ preventScroll: true }); } else { const c = p.querySelector('.corpo'); if (c) c.scrollTop = y; } alto(); barraVoci(); $('#vista').inert = true; }
const testa = (t, tabs, k) => `<div class="testa"><h2>${t}</h2><button class="chiudi" data-a="indietro" aria-label="Chiudi">${ico('x')}</button>${tabs ? `<div class="tabs" role="tablist">${tabs.map(([v, n, q]) => `<button role="tab" data-a="tab" data-v="${v}" aria-selected="${U.tab[k] === v}">${n}${q ? `<em>${q}</em>` : ''}</button>`).join('')}</div>` : ''}</div>`;
AZ.tab = v => { U.tab[U.pan] = v; U.sel = null; pannello(U.pan); $('#pan .corpo').scrollTop = 0; };

function aggiorna() { document.body.dataset.v = U.v; $('#vista').inert = false; alto(); barraVoci(); if (U.v === 'sede') $('#vista').innerHTML = cartaProssima(); if (U.pan) pannello(U.pan); }
const ultime = (id, l) => { const s = S.tab[l]?.[id]?.s || ''; return s ? `<span class="forma" aria-label="Ultime partite: ${s.split('').join(' ')}">${s.split('').map(c => `<i class="${c}">${c}</i>`).join('')}</span>` : ''; };
function cartaProssima() {
  const pr = M.prossima(), cons = consiglio();
  let h; if (S.finita) h = `<h1>Stagione finita</h1><p>È ora di pensare alla prossima.</p><div class="due"><button class="pri" data-a="finestagione">Vai al bilancio</button></div>`;
  else if (!pr) { const c = S.cal[S.i]; h = `<h1>Settimana senza partita</h1><p>${c?.t === 'coppa' ? 'Si gioca la Coppa Italia, ma senza di noi.' : 'Giocano gli altri.'} La squadra recupera un po’ di energie.</p><div class="due"><button class="pri" data-a="avanti">Vai avanti</button></div>`; }
  else { const io = pr.a[0] === 'pescara' ? 0 : 1, av = pr.a[1 - io], l = S.l[av], x = l && l !== 'D' ? S.tab[l][av] : null, d = DERBY[av]; const dove = pr.neutro ? 'Campo neutro' : io ? 'In trasferta, ' + CLUB[av].stadio : 'In casa, Stadio Adriatico';
    h = `<h1>${d ? 'Aria di derby' : 'Prossima partita'}</h1><p class="che">${esc(pr.nome)}</p><div class="sfida">${pr.a.map((id, i) => `<div>${stemma(id)}<b>${esc(CLUB[id].nome)}</b>${id !== 'pescara' && x && x.g ? `<small>${ord(M.posto(id, l))} in ${l[0] === 'C' ? 'Serie C' : LEGHE[l].nome}</small>` : id !== 'pescara' && !x ? `<small>${CLUB[id].lega0 === 'EU' ? 'Europa' : 'Serie D'}</small>` : `<small>${S.tab[S.lega].pescara.g ? ord(M.posto()) : 'Si parte'}</small>`}${ultime(id, l)}</div>`).join('<span>contro</span>')}</div><p class="dove">${esc(dove)}</p><div class="due"><button class="pri" data-a="gioca">Gioca</button><button class="sec" data-a="salta">Salta</button></div>`; }
  return `<section class="carta ${pr && DERBY[pr.a.find(x => x !== 'pescara')] ? 'derby' : ''}">${h}</section>${cons ? `<button class="vice" data-a="consiglio">${RIT.svg(VICE, 'pescara')}<span><b>${esc(cons.t)}</b><small>${esc(cons.x)}</small></span>${ico('av')}</button>` : ''}`;
}
const VICE = { nome: 'Gino', cognome: 'Santavenere', face: [1, 4711], eta: 58, ruolo: 'CEN' };
// il vice guarda tutto e dice una cosa sola: la piu' utile adesso
function consiglio() {
  const vai = (p, t, s) => () => { if (t) U.tab[p] = t; pannello(p); if (s) AZ.scheda(s); }, L = [], f = M.finestra(), g = S.tab[S.lega].pescara.g;
  if (!S.spon) L.push({ t: 'Manca lo sponsor', x: 'Tre aziende aspettano una risposta.', f: vai('societa', 'conti') }); if ((S.giov || []).length) L.push({ t: 'I ragazzi del vivaio aspettano', x: S.giov.length + ' giovani vogliono un posto in prima squadra.', f: vai('squadra', 'giovani') }); if (S.off.length && f) { const p = M.g(S.off[0].p); L.push({ t: 'Offerta per ' + p.cognome, x: CLUB[S.off[0].c].nome + ' offre ' + milioni(S.off[0].e) + '.', f: vai('mercato', 'offerte') }); }
  const st = S.xi.map(M.g).filter(p => p && p.en < 72).sort((a, b) => a.en - b.en); if (st.length) L.push({ t: st.length > 2 ? st.length + ' titolari sono stanchi' : st[0].cognome + ' è stanco', x: 'Un po’ di turnover farebbe bene.', f: vai('squadra', 'campo') });
  const sc = S.rosa.filter(p => p.anni === 1 && !p.prest && M.v(p) > M.forzaMia() - 4 && p.eta < 34).sort((a, b) => M.v(b) - M.v(a))[0]; if (sc && g > 12) L.push({ t: 'Contratto di ' + sc.cognome, x: 'Scade a giugno: se non rinnova va via gratis.', f: vai('squadra', 'rosa', sc.id) });
  const tr = S.rosa.filter(p => p.mor < 34)[0]; if (tr) L.push({ t: tr.cognome + ' è scontento', x: 'Fallo giocare, oppure ascolta qualche offerta.', f: vai('squadra', 'rosa', tr.id) });
  if (!S.cant) { const k = ['centro', 'vivaio', 'scout', 'stadio'].filter(k => S.str[k] < 5 && STRUTTURE[k].costi[S.str[k]] < S.cassa * .6).sort((a, b) => S.str[a] - S.str[b])[0]; if (k) L.push({ t: 'Possiamo far crescere il club', x: STRUTTURE[k].nome + ': ' + STRUTTURE[k].liv[S.str[k]][0].toLowerCase() + ', ' + milioni(STRUTTURE[k].costi[S.str[k]]) + '.', f: vai('societa', 'strutture') }); }
  if (f && g < 4) { const d = [['POR', 1], ['DC', 2], ['TER', 2], ['MED', 1], ['CEN', 2], ['ALA', 2], ['ATT', 1]].map(([r, n]) => { const v = S.rosa.filter(p => p.ruolo === r).map(M.v).sort((a, b) => b - a).slice(0, n); return [r, v.reduce((a, b) => a + b, 0) / (v.length || 1)]; }).sort((a, b) => a[1] - b[1])[0]; L.push({ t: 'Il mercato è aperto', x: 'Il reparto più debole: ' + RUOLI[d[0]].nome.toLowerCase() + '.', f: () => { U.filtro = d[0]; vai('mercato', 'cerca')(); } }); }
  const it = M.intesa(); if (it < 45 && S.all !== 'tattica') L.push({ t: 'Ci conosciamo poco', x: 'Un po’ di allenamento tattico alza l’intesa.', f: vai('squadra', 'lavoro') }); U.cons = L[0]; return L[0];
}
AZ.consiglio = () => U.cons?.f();

function sede(cambia = true) { const fai = () => { U.v = 'sede'; U.pan = null; $('#pan').hidden = true; document.body.dataset.pan = ''; chiudi(); if (U.scena !== 'sede' || cambia) mondoSede(); aggiorna(); setTimeout(attese, window.PROVA ? 0 : 500); }; cambia ? sipario(fai) : fai(); }
// cose che aspettano una risposta: una alla volta
function attese() {
  if (U.v !== 'sede' || !$('#velo').hidden || U.pan) return; if (S.finita) return AZ.finestagione();
  if (!S.spon && S.sponO) return sceltaSponsor(); if (S.promO && !S.prom && S.spon) return sceltaPromessa(); if (S.sognoOk && M.sogniLiberi().length) return sceltaSogno(); if (S.ev && EV.trova(S.ev.id)) return finestraEvento();
}
function sceltaSponsor() { U.dopo = attese; apri(`<h2>Chi mettiamo sulla maglia?</h2><p>Lo sponsor vale per tutta la stagione. Obiettivo della società: ${minuscola(S.ob[0])}.</p><div class="sponsor">${S.sponO.map((s, i) => `<button data-a="sponsor" data-v="${i}"><b>${esc(s.n)}</b><span class="maglia"><i>${esc(s.n)}</i></span><strong>${milioni(s.fisso)}</strong><small>${s.v ? 'più ' + milioni(s.v) + ' a vittoria' : s.ob ? 'più ' + milioni(s.ob) + ' con l’obiettivo' : 'garantiti'}</small><em>${s.d}</em></button>`).join('')}</div>`, 'largo'); }
AZ.sponsor = i => { S.spon = S.sponO[+i]; SV.carriera(); A_.suona('soldi'); avvisa(S.spon.n + ' è il nuovo sponsor'); AZ.chiudi(); aggiorna(); };
function sceltaPromessa() { U.dopo = attese; const F = fasciaLega(S.lega); apri(`<h2>Cosa prometti ai tifosi?</h2><p>Una promessa sola per tutta la stagione. Se la mantieni, la città ti vuole più bene e arrivano ${milioni(PREMIO_P[F])}.</p><div class="opzioni">${S.promO.map(k => `<button data-a="prometti" data-v="${k}"><b>${PROMESSE[k].t}</b><small>${maiu(PROMESSE[k].x(PROMESSE[k].n[F]))}.</small></button>`).join('')}</div>`); }
AZ.prometti = k => { S.prom = k; SV.carriera(); avvisa('Promessa fatta'); AZ.chiudi(); aggiorna(); };
function sceltaSogno() { U.dopo = attese; apri(`<h2>E adesso, che si sogna?</h2><p>${SOGNI[S.sogno].t}: fatto. Scegli il prossimo.</p><div class="opzioni">${M.sogniLiberi().map(k => `<button data-a="sognoNuovo" data-v="${k}"><b>${SOGNI[k].t}</b><small>${SOGNI[k].x}</small></button>`).join('')}</div>`); }
AZ.sognoNuovo = k => { (S.sogni = S.sogni || []).push([S.sogno, S.anno]); S.sogno = k; S.sognoOk = false; SV.carriera(); AZ.chiudi(); };
function finestraEvento() { const e = EV.trova(S.ev.id), x = EV.testo(e, S.ev), gatto = e.id.startsWith('gatto'); if (gatto) A_.suona('gatto'); apri(`<div class="evento">${gatto ? GATTO : x.p && /\{p\}/.test(e.t + e.x) ? RIT.svg(x.p, 'pescara', { mor: x.p.mor }) : RIT.svg(VICE, 'pescara')}<div><h2>${esc(x.t)}</h2><p>${esc(x.x)}</p></div></div><div class="opzioni">${x.o.map((o, i) => `<button data-a="evento" data-v="${i}">${esc(o)}</button>`).join('')}</div>`); }
AZ.evento = i => { const r = EV.scegli(+i); SV.carriera(); U.dopo = attese; apri(`<h2>${esc(r.txt)}</h2>${r.eff.length ? `<ul class="effetti">${r.eff.map(([t, v]) => `<li class="${v > 0 ? 'bene' : 'male'}">${ico(v > 0 ? 'su' : 'giu')}${esc(t[0].toUpperCase() + t.slice(1))}</li>`).join('')}</ul>` : ''}<button class="pri" data-a="chiudi">Va bene</button>`); aggiorna(); };
const GATTO = `<svg viewBox="0 0 120 120" class="rit" aria-hidden="true"><path d="M20 118c0-26 16-38 40-38s40 12 40 38Z" fill="#e8883a"/><path d="M50 118c0-16 4-22 10-22s10 6 10 22Z" fill="#fff3e2"/><path d="M28 50 26 18l22 14q12-4 24 0l22-14-2 32c3 26-12 40-32 40S25 76 28 50Z" fill="#e8883a"/><path d="M32 28l2 14 10-8ZM88 28l-2 14-10-8Z" fill="#f7b9a0"/><path d="M54 30l2 12M60 28v13M66 30l-2 12M29 60l9 2M29 68l9-1M91 60l-9 2M91 68l-9-1" stroke="#b85f1e" stroke-width="3.500" stroke-linecap="round"/><path d="M60 66c10 0 17 5 17 12s-8 11-17 11-17-4-17-11 7-12 17-12Z" fill="#fff3e2"/><ellipse cx="46" cy="58" rx="5" ry="6" fill="#23262d"/><ellipse cx="74" cy="58" rx="5" ry="6" fill="#23262d"/><circle cx="48" cy="56" r="1.600" fill="#fff"/><circle cx="76" cy="56" r="1.600" fill="#fff"/><path d="M56 68h8l-4 5ZM60 73v4M60 77q-5 5-9 1M60 77q5 5 9 1" fill="#c8553d" stroke="#6b3a24" stroke-width="1.800" stroke-linecap="round"/><path d="M32 86q28 14 56 0l2 8q-30 14-60 0Z" fill="#0f8fd6"/><path d="M44 91l2 8M58 93.500v8M72 92l-1 8" stroke="#fff" stroke-width="5"/></svg>`;

// ---------- avanti di una settimana ----------
AZ.avanti = () => { const R = M.chiudi(null, null); SV.carriera(); R.fineStagione ? sede(false) : aggiorna(); notizie(R); };
function notizie(R) { const n = R.news.filter(x => x.k !== 'sq'); if (n.length && !R.fineStagione) { U.dopo = attese; apri(`<h2>In settimana</h2>${listaNews(n)}<button class="pri" data-a="chiudi">Va bene</button>`); } else setTimeout(attese, 60); }
const listaNews = n => `<ul class="news">${n.map(x => `<li class="${x.k}">${ico({ inf: 'ferito', sq: 'cartello', mer: 'mercato', lav: 'societa', viv: 'seme', no: 'x' }[x.k] || 'ok')}<span>${esc(x.t)}</span></li>`).join('')}</ul>`;
AZ.salta = () => { const pr = M.prossima(); if (!pr) return; const g = garaCarriera(pr); g.corri(); finePartita(g, pr, false); };
AZ.gioca = () => { const pr = M.prossima(); if (pr) vigilia(pr); };
function garaCarriera(pr) { const io = pr.a[0] === 'pescara' ? 0 : 1, av = pr.a[1 - io], mio = M.latoMio(true), suo = M.latoAI(av, { contro: M.forzaMia() }); const g = new Gara(io ? suo : mio, io ? mio : suo, { neutro: pr.neutro, tipo: pr.t, derby: !!DERBY[av], secca: pr.secca }); g.grande = M.f(av) > M.forzaMia() + 5; return g; }

// ---------- clic, tasti, orologio ----------
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (e.target.id === 'velo' && $('#velo .chiudi')) return AZ.chiudi(); if (!b || b.disabled) return; const a = b.dataset.a; if (a !== 'suono') A_.suona('tasto'); AZ[a]?.(b.dataset.v, b); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#velo').hidden) { if ($('#velo .chiudi')) AZ.chiudi(); } else if (U.pan) AZ.indietro(); return; } if (e.key === 'Tab' && !$('#velo').hidden) { const f = [...$('#velo').querySelectorAll('button:not(:disabled),input,select')]; if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } });
function tastiSuono() { for (const b of document.querySelectorAll('#suoni button')) { const k = b.dataset.v, on = A_[k]; b.setAttribute('aria-pressed', on); b.innerHTML = ico(k); b.title = (k === 'mus' ? 'Musica' : 'Mare e stadio') + (on ? ' accesa' : ' spenta').replace(k === 'amb' ? /a$/ : /$^/, 'i'); } }
AZ.suono = k => { A_.cambia(k); tastiSuono(); avvisa((k === 'mus' ? 'Musica' : 'Suoni di mare e stadio') + (A_[k] ? (k === 'mus' ? ' accesa' : ' accesi') : (k === 'mus' ? ' spenta' : ' spenti'))); };
let tP = 0, fr = 0;
function passo(dt) { if (U.v === 'gara' && T.on) { V.passo(dt); T.passo(dt); V.disegna(); CAMPO.aggiorna?.(dt); } else { V.passo(dt); if (V.vaiSu) V.vaiSu(dt); else V.camCasa(dt); const of = V.stretto && !V.vai ? .16 : 0; if (of) V.cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * of, innerWidth, innerHeight); else V.cam.clearViewOffset(); V.disegna(); etichette(); } }
function giro(t) { requestAnimationFrame(giro); const dt = Math.min(.05, (t - tP) / 1000 || .016); tP = t; fr++; if (document.hidden) return; const coperto = U.pan && innerWidth < 900; if (coperto) return; if (U.v !== 'gara' && fr % 2) { U.res = (U.res || 0) + dt; return; } if (U.v === 'gara') V.adatta(dt); passo(dt + (U.res || 0)); U.res = 0; }
