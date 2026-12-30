{
const g = () => S.g, D = DOMANDE;
const MODI = [
  ['conosci', 'Ci conosciamo?', 'Rispondete di nascosto: se dite la stessa cosa si accende una lucina.', 12],
  ['parla', 'Parlami di te', 'Domande con calma, da leggere a quelle vere.', 8],
  ['sfide', 'Sfide e pegni', 'Riflessi, pollici e prove dal vivo. Chi perde pesca un pegno.', 7],
  ['tele', 'Telepatia', 'Dite una parola insieme, finché non è la stessa.', 5],
  ['idee', 'Ci stai?', 'Un sì o un no a testa, e scoprite cosa volete fare tutti e due.', 8]
];
const TOT = Object.fromEntries(MODI.map(m => [m[0], m[3]]));
const chi = i => esc(nome(i));
let tempi = [], dito = [0, 0], campo = null; // cose del momento: non si salvano
const dopo = (f, ms) => tempi.push(setTimeout(f, ms));
const ferma = () => { tempi.forEach(clearTimeout); tempi = []; cancelAnimationFrame(ferma.r); dito = [0, 0]; Terrazza.lampo(false); };

function pesca(mazzo, k) { // k carte mai uscite, finché ce ne sono
  const l = L(), u = l.usate[mazzo] = l.usate[mazzo] || []; let lib = D[mazzo].filter(x => !u.includes(x));
  if (lib.length < k) { const ora = u.splice(0); lib = D[mazzo].filter(x => !ora.slice(-k).includes(x)); }
  const c = mescola(lib).slice(0, k); u.push(...c); return c;
}
function inizia() {
  nasce = 1;
  const m = L().modo, x = S.g = { m, acc: [], i: 0, passo: 0, r: [null, null], ten: caso(2), storia: [] };
  if (m === 'conosci') { const ordine = ['indovina', 'chi', 'gesti', 'quanto', 'indovina', 'chi', 'indovina', 'gesti', 'quanto', 'chi', 'indovina', 'gesti'], q = {}; for (const k of ordine) q[k] = (q[k] || 0) + 1;
    const mz = Object.fromEntries(Object.entries(q).map(([k, n]) => [k, pesca(k, n)])); x.carte = ordine.map(k => ({ k, t: mz[k].pop() })); }
  if (m === 'parla') x.carte = [...pesca('parla1', 3), ...pesca('parla2', 3), ...pesca('parla3', 2)].map(t => ({ k: 'parla', t }));
  if (m === 'sfide') { x.pt = [0, 0]; const vive = pesca('sfide', 3), tel = mescola(['riflessi', 'fune', 'tempo']); x.carte = [tel[0], 'viva', tel[1], 'viva', tel[2], 'viva', tel[0]].map(k => ({ k, t: k === 'viva' ? vive.pop() : '' })); }
  if (m === 'tele') { x.carte = pesca('telepatia', 5).map(t => ({ k: 'tele', t })); x.prova = 1; }
  if (m === 'idee') { x.carte = pesca('idee', 8).map(t => ({ k: 'idea', t, r: [null, null] })); }
  x.chi = x.ten; salva(true); carta(true);
}
const ora = () => g().carte[g().i];
function carta(prima) { // apre la carta di adesso
  const x = g(), k = ora().k; x.passo = 0; x.r = [null, null]; x.prova = 1; x.fatta = 0;
  if (['indovina', 'chi', 'quanto', 'idea'].includes(k)) { x.chi = x.ten; return vai(prima ? 'passa' : 'rispondi'); }
  if (k === 'gesti' || k === 'parla') return vai('insieme');
  if (k === 'tele') return vai('tele');
  vai(k === 'viva' ? 'viva' : 'pronti');
}
const accendi = (v = 1, i = g().i) => { g().acc[i] = v; const q = g().acc.filter(Boolean).length; [523, 659, 784].forEach((f, k) => nota(f * (1 + q * .02), k * .09, 1.1, .07, 'sine')); };
function prossima() { const x = g(); x.i++; if (x.i >= x.carte.length || (x.pt && Math.max(...x.pt) >= 4)) return fine(); carta(); }
function fine() { const x = g(), l = L(); l.serate++; l.lucine += x.acc.filter(Boolean).length; salva(true); if (x.pt) { x.perde = x.pt[0] > x.pt[1] ? 1 : 0; return vai('pegno'); } vai('fine'); }

/* ---------- risposte segrete ---------- */
function rispondi(v) {
  const x = g(), c = ora(); nota(440, 0, .15, .05);
  if (c.k === 'idea') { c.r[x.chi] = v; if (x.i < 7) { x.i++; return vai('rispondi'); } x.i = 0; if (!x.passo) { x.passo = 1; x.chi = 1 - x.chi; x.ten = x.chi; return vai('passa'); }
    x.si = x.carte.filter(k => k.r[0] && k.r[1]).map(k => k.t); x.si.forEach((_, i) => accendi(1, i)); const f = L().fare; x.si.forEach(t => f.some(q => q.t === t) || f.push({ t, ok: 0 })); return fine(); }
  x.r[x.chi] = v; if (!x.passo) { x.passo = 1; x.chi = x.ten = 1 - x.chi; return vai('passa'); }
  const ok = c.k === 'quanto' ? Math.abs(x.r[0] - x.r[1]) <= 1 : x.r[0] === x.r[1]; x.storia.push({ k: c.k, t: c.t, r: x.r, di: 1 - x.chi, ok }); if (ok) accendi(); else { nota(262, .1, .4, .06); nota(233, .3, .5, .05); } vai('esito');
}
const parti4 = t => t.split(';'), mostra = (c, v) => c.k === 'indovina' ? parti4(c.t)[v + 1] : c.k === 'chi' ? nome(v) : v + ' su 10';

/* ---------- schermate ---------- */
const avanti = (t = 'Avanti') => b('avanti', t);
V.home = () => ({ cl: 'home', t: '<h1>Lucine</h1><p>Un gioco per due che si vogliono bene. Ogni volta che vi trovate, sulla terrazza si accende una luce.</p>', b: S.g ? b('riprendi', 'Riprendi') + b('prep', 'Nuova serata', 'sec') : b('prep', 'Gioca') });
V.passa = () => ({ t: `${telA(g().chi)}<p class="tenue">${chi(1 - g().chi)}, guarda il mare.</p>`, b: b('pronto', 'Apri') });
V.rispondi = () => { const x = g(), c = ora(), indovina = x.passo && c.k !== 'chi', n = 1 - x.chi, T = (s, d) => `<p class="sopra">${s}</p><p class="dom">${d}</p>`;
  if (c.k === 'idea') return { t: T(`${chi(x.chi)}, ti andrebbe?`, esc(c.t)), b: `<div class="due">${b('no', 'No, passo', 'sec')}${b('si', 'Sì')}</div>` };
  if (c.k === 'chi') return { t: T(`${chi(x.chi)}, secondo te chi dei due…`, esc(c.t) + '?'), b: `<div class="due">${[0, 1].map(i => b('voto', chi(i), '', i)).join('')}</div>` };
  if (c.k === 'quanto') { campo = 5; return { t: T(indovina ? `Quanto piace a ${chi(n)}?` : `${chi(x.chi)}, quanto ti piace?`, esc(c.t)), b: `<div class="scala"><p id="val" style="font-size:20px"><b>5</b> su 10</p><input type="range" id="sc" min="1" max="10" value="5" aria-label="Da 1 a 10"><div class="riga"><span>Per niente</span><span>Tantissimo</span></div></div>${b('fissa', 'Ecco')}` }; }
  const q = parti4(c.t); return { t: T(indovina ? `Che cosa ha scelto ${chi(n)}?` : `${chi(x.chi)}, scegli per te`, esc(q[0])), b: `<div class="quattro">${q.slice(1).map((t, i) => b('voto', esc(t), '', i)).join('')}</div>` }; };
V.esito = () => { const x = g(), c = ora(), s = x.storia.at(-1), a = s.di; return { cl: s.ok ? 'accordo' : '', t: `<h2>${s.ok ? (c.k === 'chi' ? 'D\'accordo' : 'Indovinato') : c.k === 'quanto' ? 'Lontani' : c.k === 'chi' ? 'Qui bisogna discuterne' : 'Questa è nuova'}</h2><div class="conf"><div><span>${chi(a)}</span><b>${esc(mostra(c, s.r[a]))}</b></div><div><span>${c.k === 'chi' ? chi(1 - a) : chi(1 - a) + ' diceva'}</span><b>${esc(mostra(c, s.r[1 - a]))}</b></div></div>`, b: avanti() }; };
V.insieme = () => { const x = g(), c = ora(), ge = c.k === 'gesti'; if (x.fatta) return { t: '<h2>Accesa</h2>', b: avanti() };
  return { t: `<p class="sopra">${ge ? 'Tutti e due, adesso' : `Comincia ${chi((x.i + x.ten) % 2)}, poi tocca a ${chi((x.i + x.ten + 1) % 2)}`}</p><p class="dom ${c.t.length < 90 ? 'grande' : ''}">${esc(c.t)}</p>`, b: `<p>${ge ? 'Fatto?' : 'Quando avete risposto,'} ${ge ? 'Un pollice a testa, insieme.' : 'un pollice a testa, insieme.'}</p>${pollici('tieni')}<button class="link" data-a="cambia" style="width:auto;color:var(--su-pav)">${ge ? 'Un altro gesto' : 'Un\'altra domanda'}</button>` }; };
const pollici = m => `<div class="pollici" data-m="${m}">${[0, 1].map(i => `<button class="pol ${i ? 'due2' : ''}" data-pol="${i}"><i class="liv"></i><span>${chi(i)}</span></button>`).join('')}</div>`;
const SP = { riflessi: ['Riflessi', 'Quando le lucine si accendono, tocca prima dell\'altra persona. Chi parte troppo presto perde.'], fune: ['Tiro alla fune', 'Toccate il vostro lato più in fretta che potete.'], tempo: ['Sette secondi', 'Tenete premuto tutti e due. Lasciate quando secondo voi sono passati sette secondi.'] };
V.pronti = () => { const [t, d] = SP[ora().k]; return { t: `<h2>${t}</h2><p>${d}</p>`, b: b('gara', 'Pronti') }; };
V.gara = () => { const k = ora().k; return { t: k === 'riflessi' ? '<h2>Aspettate…</h2>' : k === 'fune' ? '<h2>Tirate!</h2>' : '<h2 id="tt">Premete insieme</h2>', b: (k === 'fune' ? '<div class="corda"><i></i></div>' : '') + pollici(k) }; };
V.punto = () => { const x = g(); return { t: `<h2>${x.ult < 0 ? 'Pari' : 'Punto a ' + chi(x.ult)}</h2>${x.det ? `<p>${esc(x.det)}</p>` : ''}<p class="tenue">${chi(0)} ${x.pt[0]}, ${chi(1)} ${x.pt[1]}. Si arriva a quattro.</p>`, b: avanti(x.ult < 0 ? 'Rifacciamola' : 'Avanti') }; };
V.viva = () => ({ t: `<p class="sopra">Dal vivo</p><p class="dom">${esc(ora().t)}</p>`, b: `<p>Chi ha vinto?</p><div class="due">${[0, 1].map(i => b('vinto', chi(i), '', i)).join('')}</div><button class="link" data-a="cambia" style="width:auto;color:var(--su-pav)">Un'altra sfida</button>` });
V.tele = () => { const x = g(); return { t: `<p class="sopra">${x.prova === 1 ? 'Pensate, senza dirlo, a' : `Tentativo ${x.prova} di 4`}</p><p class="dom ${x.prova === 1 ? 'grande' : ''}">${x.prova === 1 ? esc(ora().t.replace(/^U/, 'u')) : 'Ora cercate una parola a metà strada tra le due che avete detto.'}</p>`, b: b('conta', x.prova === 1 ? 'Pronti, conta' : 'Trovata, conta') }; };
V.conta = () => ({ t: '<p>Ditela insieme</p><div class="num" id="cn">3</div>', b: '<div class="due" style="visibility:hidden">' + b('', '.') + '</div>' });
V.detto = () => ({ t: '<h2>Avete detto la stessa?</h2>', b: `<div class="due">${b('diversa', 'No', 'sec')}${b('uguale', 'Uguale!')}</div>` });
V.teleEsito = () => { const x = g(), s = x.storia.at(-1); return { t: s.ok ? `<h2>${s.n === 1 ? 'Al primo colpo' : `Trovata in ${s.n}`}</h2>` : '<h2>Stavolta niente</h2><p class="tenue">Quattro tentativi e due teste diverse. Succede.</p>', b: avanti() }; };
V.pegno = () => { const x = g(), pr = x.pegno; return pr ? { t: `<p class="sopra">Il pegno di ${chi(x.perde)}</p><p class="dom grande">${esc(pr)}</p>`, b: '<p>L\'ho segnato tra i pegni da pagare.</p>' + b('chiudiPegno', 'Va bene') }
  : { t: `<h2>Vince ${chi(1 - x.perde)}</h2><p>${chi(x.perde)}, pesca il tuo pegno.</p>`, b: `<div class="carte">${[0, 1, 2].map(i => `<button data-a="pesca" data-v="${i}" aria-label="Carta coperta ${i + 1}"><svg viewBox="0 0 24 24"><path d="M12 20C5 15 3 11.500 4 8.500S9 5 12 8.500C15 5 19 5.500 20 8.500S19 15 12 20Z" fill="#fbe3b8"/></svg></button>`).join('')}</div>` }; };
V.fine = () => { const x = g(), q = x.acc.filter(Boolean).length, n = TOT[x.m], r = q / n; let t, d = '';
  if (x.m === 'sfide') t = `Vince ${chi(1 - x.perde)}`, d = `${Math.max(...x.pt)} a ${Math.min(...x.pt)}. Il pegno resta in lista finché non lo pagate.`;
  else if (x.m === 'idee') t = q ? (q === 1 ? 'Una cosa da fare' : `${q} cose da fare`) : 'Nessun sì in comune', d = q ? `${x.si.slice(0, 2).map(esc).join('. ')}${q > 2 ? ', e altro.' : '.'}` : 'Stavolta avete voglie diverse. Riprovate con altre idee.';
  else if (x.m === 'parla') t = 'Terrazza accesa', d = 'Otto domande, otto risposte a testa.';
  else t = r === 1 ? 'Terrazza accesa' : r >= .7 ? 'Quasi giorno' : r >= .4 ? 'Una bella penombra' : 'C\'è da scoprire', d = `${quanti(q, 'lucina accesa', 'lucine accese')} su ${n}.`;
  const altro = x.m === 'conosci' ? b('scoperte', 'Le risposte', 'sec') : x.m === 'sfide' ? b('pegni', 'I pegni', 'sec') : x.m === 'idee' ? b('fare', 'La lista', 'sec') : b('prep', 'Cambia', 'sec');
  return { t: `<h2>${t}</h2><p>${d}</p>`, b: `<div class="due">${altro}${b('prep', 'Ancora')}</div>` }; };

let altezza = 0;
function scena(f) {
  ferma(); const a = base.offsetHeight; if (altezza) Terrazza.scivola(a - altezza); altezza = a; const x = S.g, h = f === 'home';
  if (h) return Terrazza.stato(12, [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1], .85);
  Terrazza.stato(TOT[x.m], x.acc, f === 'fine' ? 1 : undefined);
  if (f === 'conta') { [2, 1].forEach((n, i) => dopo(() => { $('#cn').textContent = n; nota(392, 0, .15); }, 850 * (i + 1))); nota(392, 0, .15); dopo(() => { $('#cn').textContent = 'Ora!'; nota(784, 0, .4); Terrazza.lampo(true); }, 2550); dopo(() => vai('detto'), 4300); }
  if (f === 'gara') gara();
}

/* ---------- pollici: due dita insieme sullo stesso schermo ---------- */
let G = null; // la gara in corso
function gara() {
  const k = ora().k; G = { k, via: 0, giu: [0, 0], su: [0, 0], n: 0, fine: 0 };
  if (k === 'riflessi') dopo(() => { G.via = 1; Terrazza.lampo(true); $('#testo').innerHTML = '<h2>Ora!</h2>'; nota(880, 0, .3, .1); }, 1800 + caso(3600));
}
function punto(i, det = '') { const x = g(); if (G) { if (G.fine) return; G.fine = 1; } x.ult = i; x.det = det; if (i >= 0) { x.pt[i]++; accendi(i + 1, i ? 6 - (x.pt[1] - 1) : x.pt[0] - 1); } salva(); dopo(() => vai('punto'), G ? 350 : 0); }
const secondi = v => v.toFixed(1).replace('.', ',');
function giu(i, el) {
  dito[i] = 1; el.classList.add('giu'); const m = el.parentNode.dataset.m;
  if (m === 'tieni') { if (dito[0] && dito[1]) tieni(); return; }
  if (!G || G.fine) return;
  if (m === 'riflessi') return G.via ? punto(i) : punto(1 - i, `${nome(i)} non ha saputo aspettare.`);
  if (m === 'fune') { G.n += i ? -1 : 1; nota(300 + G.n * 14, 0, .06, .04); $('.corda i').style.width = 50 + G.n * 50 / 14 + '%'; if (Math.abs(G.n) >= 14) punto(G.n > 0 ? 0 : 1); return; }
  if (m === 'tempo' && dito[0] && dito[1] && !G.via) { G.via = performance.now(); $('#tt').textContent = 'Contate a mente…'; nota(523, 0, .2); dopo(() => fineTempo(), 15000); }
}
function su(i, el) {
  dito[i] = 0; el.classList.remove('giu'); const m = el.parentNode?.dataset.m;
  if (m === 'tieni') { cancelAnimationFrame(ferma.r); document.querySelectorAll('.liv').forEach(e => e.style.setProperty('--l', '0%')); }
  if (m === 'tempo' && G?.via && !G.su[i]) { G.su[i] = (performance.now() - G.via) / 1000; nota(440, 0, .15); if (G.su[0] && G.su[1]) fineTempo(); }
}
function fineTempo() { if (G.fine) return; const [a, c] = G.su.map(v => v || 15), da = Math.abs(a - 7), dc = Math.abs(c - 7); punto(Math.abs(da - dc) < .02 ? -1 : da < dc ? 0 : 1, `${nome(0)} ${secondi(a)} secondi, ${nome(1)} ${secondi(c)}.`); }
function tieni() { const t0 = performance.now(), gira = t => { const q = Math.min(1, Math.max(0, t - t0) / 1100); document.querySelectorAll('.liv').forEach(e => e.style.setProperty('--l', q * 100 + '%')); if (q < 1) return ferma.r = requestAnimationFrame(gira); accendi(); g().fatta = 1; vai('insieme'); }; cancelAnimationFrame(ferma.r); ferma.r = requestAnimationFrame(gira); }
const pol = e => e.target.closest?.('[data-pol]');
document.addEventListener('pointerdown', e => { const p = pol(e); if (!p) return; const i = +p.dataset.pol;
  if (e.pointerType === 'mouse') { p.dataset.topo = 1; if (dito[i] && p.parentNode.dataset.m !== 'fune') return su(i, p); giu(i, p); if (p.parentNode.dataset.m === 'fune') su(i, p); return; } // col mouse un clic tiene premuto
  p.dataset.id = e.pointerId; giu(i, p); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, e => { if (e.pointerType === 'mouse') return; document.querySelectorAll('[data-pol]').forEach(p => { if (p.dataset.id == e.pointerId) { delete p.dataset.id; su(+p.dataset.pol, p); } }); });
document.addEventListener('keydown', e => { const p = pol(e); if (!p || e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); const i = +p.dataset.pol; dito[i] && p.parentNode.dataset.m !== 'fune' ? su(i, p) : giu(i, p); });
for (const t of ['touchstart', 'touchmove']) document.addEventListener(t, e => { if (pol(e)) e.preventDefault(); }, { passive: false }); // niente lente o zoom dell'iPhone sotto i pollici
document.addEventListener('contextmenu', e => { if (pol(e)) e.preventDefault(); });
document.addEventListener('input', e => { if (e.target.id === 'sc') { campo = +e.target.value; $('#val').innerHTML = `<b>${campo}</b> su 10`; nota(260 + campo * 30, 0, .08, .04); } });

/* ---------- pagine e fogli ---------- */
const daFare = a => a.filter(p => !p.ok).length;
P.prep = () => { const l = L(), a = daFare(l.pegni), c = daFare(l.fare); return `<div class="scorri"><div><h2>Stasera</h2><section><div class="modi">${MODI.map(([k, t, d]) => `<button data-a="modo" data-v="${k}" ${pr(l.modo === k)}><b>${t}</b>${d}</button>`).join('')}</div></section>${campiNomi()}${l.pegni.length || l.fare.length ? `<section class="links">${l.pegni.length ? `<button class="link" data-a="pegni">Pegni da pagare${a ? ': ' + a : ''}</button>` : ''}${l.fare.length ? `<button class="link" data-a="fare">Cose da fare insieme${c ? ': ' + c : ''}</button>` : ''}</section>` : ''}${l.serate ? `<section><p class="tenue">${quanti(l.serate, 'partita', 'partite')}, ${quanti(l.lucine, 'lucina accesa', 'lucine accese')} finora.</p></section>` : ''}</div></div><div class="piede">${b('via', 'Accendete la prima')}</div>`; };
const SPUNTA = '<i class="sp"><svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></i>';
const lista = (k, a, riga) => a.length ? `<ul class="lista">${a.map((p, i) => `<li class="${p.ok ? 'ok' : ''}"><button class="x" data-a="segna" data-v="${k},${i}" aria-pressed="${!!p.ok}" aria-label="Fatto: ${esc(p.t)}">${SPUNTA}</button><span>${riga(p)}</span><button class="x" data-a="togli" data-v="${k},${i}" aria-label="Togli: ${esc(p.t)}">${X}</button></li>`).reverse().join('')}</ul>` : '<p>Per ora è vuota.</p>';
F.pegni = () => `<h2>Pegni da pagare</h2>${lista('pegni', L().pegni, p => `${esc(p.t)}<small>${chi(p.chi)}</small>`)}${b('chiudi', 'Chiudi')}`;
F.fare = () => `<h2>Da fare insieme</h2>${lista('fare', L().fare, p => esc(p.t))}${b('chiudi', 'Chiudi')}`;
F.scoperte = () => `<h2>Le vostre risposte</h2><ul class="lista">${g().storia.map(s => { const c = s, q = s.k === 'indovina' ? parti4(s.t)[0] : s.k === 'chi' ? 'Chi dei due ' + s.t : s.t; return `<li style="grid-template-columns:1fr">${esc(q)}<small>${chi(s.di)}: ${esc(mostra(c, s.r[s.di]))}. ${chi(1 - s.di)}: ${esc(mostra(c, s.r[1 - s.di]))}.</small></li>`; }).join('')}</ul>${b('chiudi', 'Chiudi')}`;

Object.assign(A, {
  via: inizia, modo: v => imposta(l => l.modo = v), avanti: () => g().ult === -1 && S.f === 'punto' ? carta() : prossima(), pronto: () => vai('rispondi'),
  voto: v => rispondi(+v), si: () => rispondi(1), no: () => rispondi(0), fissa: () => rispondi(campo),
  cambia: () => { const x = g(), c = ora(), m = c.k === 'gesti' ? 'gesti' : c.k === 'viva' ? 'sfide' : x.i < 3 ? 'parla1' : x.i < 6 ? 'parla2' : 'parla3'; c.t = pesca(m, 1)[0]; salva(true); disegna(); },
  gara: () => { ac?.resume?.(); vai('gara'); }, vinto: v => { G = null; punto(+v); },
  conta: () => vai('conta'), uguale: () => { g().storia.push({ ok: 1, n: g().prova }); accendi(); vai('teleEsito'); },
  diversa: () => { const x = g(); if (x.prova < 4) { x.prova++; return vai('tele'); } x.storia.push({ ok: 0 }); vai('teleEsito'); },
  pesca: () => { const x = g(); x.pegno = pesca('pegni', 1)[0]; L().pegni.push({ t: x.pegno, chi: x.perde, ok: 0 }); nota(330, 0, .3); nota(247, .15, .5); salva(true); vai('pegno'); },
  chiudiPegno: () => vai('fine'), pegni: () => apri(F.pegni()), fare: () => apri(F.fare()), scoperte: () => apri(F.scoperte()),
  segna: v => { const [k, i] = v.split(','); L()[k][i].ok = +!L()[k][i].ok; salva(true); apri(F[k]()); }, togli: v => { const [k, i] = v.split(','); L()[k].splice(i, 1); salva(true); apri(F[k]()); if (S.f === 'prep') pagina('prep', true); }
});

parti({ ch: 'lucine', nomi: ['Giocatore 1', 'Giocatore 2'], lib: () => ({ t: 0, nomi: ['', ''], modo: 'conosci', usate: {}, pegni: [], fare: [], serate: 0, lucine: 0 }), primo: (x, f) => f === 'passa' ? undefined : ora().k === 'parla' ? x.ten : null, inizio: 'passa', copri: { rispondi: 'passa', gara: 'pronti', conta: 'tele', detto: 'tele' }, scena,
  monta: () => Terrazza.monta($('#scena')), segna: f => { const x = g(); if (f === 'fine' || f === 'pegno') return ''; if (x.pt) return `${nome(0)} ${x.pt[0]}, ${nome(1)} ${x.pt[1]}`; if (x.m === 'idee') return f === 'rispondi' ? `${x.i + 1} di 8` : ''; return `${quanti(x.acc.filter(Boolean).length, 'lucina', 'lucine')} su ${TOT[x.m]}`; } });
}
