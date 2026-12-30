{
const g = () => S.g, viagg = () => g().n % 2 ? 1 - g().primo : g().primo, dog = () => 1 - viagg(), vietato = o => g().vieta.includes(OGG[o][1]);
const icona = o => `<img src="img/${o}.webp" alt="">`, ICO = { cibo: 'formaggio', animali: 'oca', preziosi: 'corona', magia: 'pozione', musica: 'tromba', vestiti: 'maglione' };
const squadra = () => g().modo === 'complici', luogo = () => LUOGHI[(g().parte + g().n) % LUOGHI.length], MAX = 5;
const legge = (x = g()) => `<div class="legge"><b>Vietato</b>${x.vieta.map(t => `<span>${icona(ICO[t])}${TIPI[t]}</span>`).join('')}</div>`;

/* ---------- valichi ---------- */
function valico() {
  const x = g(), tipi = mescola(Object.keys(TIPI)), nuovi = tipi.filter(t => !x.prima.includes(t));
  x.vieta = x.modo === 'complici' ? [] : [...nuovi, ...tipi.filter(t => x.prima.includes(t))].slice(0, 2); x.prima = x.vieta;
  const di = t => Object.keys(OGG).filter(o => OGG[o][1] === t);
  if (squadra()) { x.scelta = mescola(Object.keys(OGG)).slice(0, 8); x.dentro = mescola(x.scelta).slice(0, x.n < 3 ? 2 : 3); x.presi = []; x.sbagli = []; }
  else { x.scelta = mescola([...mescola(x.vieta.flatMap(di)).slice(0, 4), ...mescola(tipi.filter(t => !x.vieta.includes(t)).flatMap(di)).slice(0, 4)]); x.dentro = []; x.mancia = 0; x.mossa = ''; x.esito = null; x.motivo = (l => l[caso(l.length)])(PERCHE[x.vieta[0]]); x.dom = -1; x.primaVolta = 1; }
  vai(squadra() ? 'cpassa' : 'passa');
}
function nuova(modo) {
  S.g = { modo, tot: modo === 'complici' ? 6 : L().tot, n: 0, primo: caso(2), parte: caso(LUOGHI.length), pt: [0, 0], prima: [], arnesi: [0, 1].map(() => ({ spia: 2, scossa: 2, cane: 2 })), colpi: [0, 0], errori: 0, giuste: 0 };
  valico();
}

/* ---------- schermate: sfida ---------- */
V.home = () => `<h1>La dogana</h1><p>Uno riempie la valigia, l'altra persona deve scoprire che cosa nasconde.</p>${tastiHome()}`;
V.passa = () => `<h2>${luogo()[0]}</h2>${legge()}<p class="tenue">${g().motivo}</p>${b('riempi', `${chi(viagg())}, prepara la valigia`)}<p class="tenue">${chi(dog())} non guarda.</p>`;
V.riempi = () => { const x = g(), n = x.dentro.length;
  return `<p class="su"><b>Scegline quattro.</b> Lecite 1 punto, vietate 3.</p><div class="griglia">${x.scelta.map(o => `<button data-a="metti" data-v="${o}" ${pr(x.dentro.includes(o))} class="${vietato(o) ? 'no' : ''}">${icona(o)}<span>${OGG[o][0]}</span>${vietato(o) ? '<i>Vietato</i>' : ''}</button>`).join('')}</div>
  ${x.modo === 'mancia' ? `<div class="mancia"><span>Mancia nascosta nel passaporto</span>${seg('mancia', [[0, '0'], [1, '1'], [2, '2'], [3, '3']], x.mancia)}</div>` : ''}${b('chiusa', n < 4 ? `Ancora ${4 - n}` : 'Chiudi la valigia', '', '', n < 4)}`; };
V.consegna = () => `${telA(dog())}<p>Adesso sei la dogana di ${luogo()[0]}. Interroga ${chi(viagg())}, usa un arnese, poi decidi.</p>${b('controlla', 'Apri')}`;
const ARNESI = { spia: ['Spiraglio', 'Vedi una cosa'], scossa: ['Scossa', 'Senti un rumore'], cane: ['Cane', 'Fiuta i divieti'] };
const FIG = { spia: '<svg viewBox="0 0 32 32"><path d="M3 16c5-8 21-8 26 0-5 8-21 8-26 0Z"/><circle cx="16" cy="16" r="4.500"/></svg>', scossa: '<svg viewBox="0 0 32 32"><rect x="8" y="12" width="16" height="12" rx="2"/><path d="M13 12V9h6v3M4 13v9M28 13v9"/></svg>', cane: '<svg viewBox="0 0 32 32"><path d="M9 10c-5 0-5 10-1 10M23 10c5 0 5 10 1 10M9 11c3-4 11-4 14 0v9c0 7-14 7-14 0Z"/><path d="M14 19h4l-2 2.500Z"/></svg>' };
const detto = x => x.mossa === 'spia' ? `Dallo spiraglio si vede: <b>${OGG[x.visto][0]}</b>.` : x.mossa === 'scossa' ? `Scuoti e ascolti: <b>${SUONI[OGG[x.visto][2]]}</b>` : x.mossa === 'cane' ? (x.dentro.filter(vietato).length > 1 ? 'Il cane ringhia: <b>almeno due cose vietate</b>.' : 'Il cane è tranquillo: <b>al massimo una cosa vietata</b>.') : '';
V.controlla = () => { const x = g(), a = x.arnesi[dog()];
  return `${legge()}${x.mossa ? `<p class="indizio">${detto(x)}</p>` : `<div class="arnesi">${Object.keys(ARNESI).map(k => `<button data-a="arnese" data-v="${k}" ${a[k] ? '' : 'disabled'}>${FIG[k]}<b>${ARNESI[k][0]}</b><small>${a[k] ? ARNESI[k][1] : 'Finito'}</small></button>`).join('')}</div>`}
  <button class="chiedi" data-a="chiedi"><span>${x.dom < 0 ? 'Ti serve una domanda? Tocca qui.' : `«${DOMANDE[x.dom]}»`}</span></button>
  ${x.mancia ? b('tieni', `Tieni ${quanti(x.mancia, 'moneta', 'monete')} e chiudi un occhio`, 'oro') : ''}<div class="due">${b('decide', 'Apra!', 'sec', 'apri')}${b('decide', 'Passi pure', '', 'passi')}</div>`; };
V.svela = () => { const x = g(), e = x.esito, v = viagg(), k = x.dentro.filter(vietato).length;
  if (x.sospeso) return `<h2>Vediamo…</h2><p class="tenue">Un momento.</p>`;
  const t = e.come === 'apri' ? (k ? `Preso! ${quanti(k, 'cosa vietata', 'cose vietate')}` : 'Tutto in regola') : k ? (e.come === 'mancia' ? 'Mancia ben spesa' : 'Passata sotto il naso') : 'Era pulita';
  const p = e.come === 'apri' ? (k ? 'La roba vietata finisce nel magazzino della dogana.' : `La dogana chiede scusa e paga 3 punti a ${chi(v)}.`) : k ? `${chi(v)} ha portato oltre il confine ${quanti(k, 'cosa vietata', 'cose vietate')}.` : 'Nessun segreto, stavolta.';
  return `<h2>${t}</h2><p>${p}</p><div class="conto">${[0, 1].map(i => `<span>${chi(i)} <b>${e.pt[i] > 0 ? '+' + e.pt[i] : e.pt[i]}</b></span>`).join('')}</div>${b('avanti', x.n + 1 >= x.tot ? 'Com\'è finita' : 'Prossimo confine')}`; };
V.fine = () => { const x = g();
  if (squadra()) { const s = x.errori < MAX; return `<h2>${s ? 'Passati tutti i confini' : 'Beccati al confine'}</h2><p>${s ? (x.errori ? `Con ${quanti(x.errori, 'sospetto', 'sospetti')} su ${MAX}. ${x.errori < 2 ? 'Complici perfetti.' : 'Per un pelo.'}` : 'Senza un solo sospetto: vi capite al volo.') : `Il doganiere ha raggiunto ${MAX} sospetti al valico ${x.n + 1} di ${x.tot}.`}</p>${premio()}${tastiFine()}`; }
  const [a, c] = x.pt, v = x.vinto;
  return `<h2>${v < 0 ? 'Pari e patta' : `Vince ${chi(v)}`}</h2><p>${Math.max(a, c)} a ${Math.min(a, c)}. ${x.colpi[0] + x.colpi[1] ? (x.colpi[0] === x.colpi[1] ? `Avete contrabbandato ${quanti(x.colpi[0], 'cosa', 'cose')} a testa.` : `Il contrabbando migliore è di ${chi(x.colpi[0] > x.colpi[1] ? 0 : 1)}: ${quanti(Math.max(...x.colpi), 'cosa passata', 'cose passate')}.`) : 'Nessuno ha passato niente di vietato. Che onestà.'}</p>${premio()}${tastiFine()}`; };

/* ---------- schermate: complici ---------- */
V.cpassa = () => `<h2>${luogo()[0]}</h2><p>${chi(viagg())} vede che cosa c'è in valigia e dice <b>una parola sola</b>. ${chi(dog())} deve capire quali cose sono.</p>${b('cvedi', `${chi(viagg())}, guarda la valigia`)}<p class="tenue">${chi(dog())} non guarda.</p>`;
const grigliaC = (aperta) => { const x = g(); return `<div class="griglia">${x.scelta.map(o => { const si = x.presi.includes(o), no = x.sbagli.includes(o); return `<button data-a="prova" data-v="${o}" ${aperta || si || no ? 'disabled' : ''} class="${aperta && x.dentro.includes(o) || si ? 'si' : ''} ${no ? 'sba' : ''} ${aperta && !x.dentro.includes(o) ? 'giu' : ''}">${icona(o)}<span>${OGG[o][0]}</span></button>`; }).join('')}</div>`; };
V.cvedi = () => { const x = g(); return `<p class="su"><b>In valigia ci sono queste ${x.dentro.length}.</b> Trova una parola che le unisca, senza dire i loro nomi.</p>${grigliaC(true)}${b('cdetta', 'Ho detto la mia parola')}`; };
V.cindovina = () => { const x = g(), m = x.dentro.length - x.presi.length; return `<p class="su"><b>${chi(dog())}, quali sono?</b> ${m === 1 ? 'Ne manca una' : `Ne mancano ${m}`}.</p>${grigliaC(false)}<div class="sospetti"><span>Sospetti</span>${Array.from({ length: MAX }, (_, i) => `<i class="${i < x.errori ? 'pieno' : ''}"></i>`).join('')}</div>`; };
V.cfatta = () => `<h2>Passate!</h2><p>${g().sbagli.length ? 'Il doganiere ha alzato un sopracciglio, ma vi lascia andare.' : 'Al primo colpo. Il doganiere vi saluta pure.'}</p>${b('avanti', g().n + 1 >= g().tot ? 'Com\'è finita' : 'Prossimo confine')}`;

/* ---------- scena ---------- */
const attuale = k => k === giro;
async function scena(f, calmo, k) {
  const x = g(), Z = Scena; if (calmo && f !== 'svela') return;
  Z.piano(f === 'riempi' || f === 'cvedi', f === 'cvedi' ? x.dentro : x?.dentro || []); if (f !== 'svela') { Z.timbro(''); Z.ferma(); Z.cose([]); }
  Z.nuvola(''); if (f !== 'controlla') Z.cane(''); Z.luogo(x ? luogo()[1] : 'monti');
  if (f === 'home') { Z.uomo('sospetto'); Z.foto(8); Z.cose(['corona', 'gatto', 'salame'], [], calmo); }
  if (f === 'passa' || f === 'cpassa') { Z.uomo('neutro'); Z.foto(0); $('.valigia').style.opacity = 0; } else $('.valigia').style.opacity = 1;
  if (f === 'consegna') { Z.uomo('neutro'); Z.foto(0); Z.entra(); }
  if (f === 'controlla') { Z.foto(0); Z.uomo(x.mossa ? 'sospetto' : 'neutro'); if (x.mossa) mostraIndizio(x); }
  if (f === 'cindovina') { Z.uomo(x.errori > 3 ? 'severo' : x.errori > 1 ? 'sospetto' : 'neutro'); Z.foto(0); if (x.presi.length) Z.cose(x.presi, [], true); }
  if (f === 'cfatta') { Z.uomo('contento'); Z.foto(8); Z.cose(x.dentro); }
  if (f === 'fine') { const bene = squadra() ? x.errori < MAX : true; Z.uomo(bene ? 'contento' : 'severo'); Z.foto(8); Z.cose(squadra() ? ['tromba', 'oca'] : ['corona', 'lingotti', 'diamante']); if (bene && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } }
  if (f === 'svela') {
    const e = x.esito, v = x.dentro.filter(vietato);
    if (!x.sospeso) { if (!calmo) { Z.foto(8); Z.cose(x.dentro, v, true); } Z.uomo(e.come === 'apri' ? (v.length ? 'severo' : 'neutro') : v.length ? 'severo' : 'contento'); return; }
    if (e.come === 'apri') { Z.uomo('sospetto'); await attesa(350); } else { Z.uomo('contento'); Z.timbro(e.come === 'mancia' ? 'Ehm… passi' : 'Passi', 'verde'); await attesa(1050); }
    if (!attuale(k)) return; soffio(0, .25, 500, .2); await Z.apri(true); if (!attuale(k)) return; Z.cose(x.dentro, v); x.dentro.forEach((_, i) => nota(440 + i * 90, i * .11, .25, .06));
    await attesa(560 + (v.length ? 250 : 0)); if (!attuale(k)) return; if (e.come === 'apri') { Z.timbro(v.length ? 'Sequestrato' : 'Scusate', v.length ? 'rosso' : 'verde'); }
    (v.length && e.come === 'apri') || (!v.length && e.come !== 'apri') ? S_.male() : S_.bene(); x.sospeso = 0; salva(); disegna(true); $$(':scope>div>*', carta).forEach((n, i) => muovi(n, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 240, SU, i * 40));
  }
}
function mostraIndizio(x) { const Z = Scena; if (x.mossa === 'spia') { Z.foto(1); Z.nuvola(`<img src="img/${x.visto}.webp" alt="">`); } if (x.mossa === 'scossa') Z.nuvola(`<em>${{ t: 'Tin tin', a: 'Sciaf', m: 'Puf', v: 'Toc toc?', r: 'Sbam', n: 'Plin' }[OGG[x.visto][2]]}</em>`); if (x.mossa === 'cane') Z.cane(x.dentro.filter(vietato).length > 1 ? 'ringhia' : 'calmo'); }

/* ---------- comandi ---------- */
Object.assign(A, {
  tot: v => imposta(l => l.tot = +v), riempi: () => vai('riempi'),
  metti: o => { const x = g(), i = x.dentro.indexOf(o); if (i >= 0) x.dentro.splice(i, 1); else { if (x.dentro.length > 3) return scuoti($('.aperta'), 5); x.dentro.push(o); nota(300 + x.dentro.length * 60, 0, .15, .07); } salva(); Scena.posti(x.dentro, o); disegna(true); },
  mancia: v => { g().mancia = +v; salva(); disegna(true); }, chiusa: () => { S_.colpo(); vai('consegna'); }, controlla: () => vai('controlla'),
  arnese: k => { const x = g(); x.arnesi[dog()][k]--; x.mossa = k; if (k !== 'cane') x.visto = x.dentro[caso(4)]; salva(); const vaiDopo = giro; if (k === 'scossa') { Scena.scossa(); soffio(0, .1, 400, .3); soffio(.2, .1, 300, .3); soffio(.4, .1, 400, .3); $$('.arnesi button').forEach(e => e.disabled = true); setTimeout(() => { if (attuale(vaiDopo)) { disegna(true); Scena.uomo('sospetto'); mostraIndizio(x); } }, FERMO ? 0 : 560); } else { disegna(true); Scena.uomo('sospetto'); mostraIndizio(x); k === 'cane' && x.dentro.filter(vietato).length > 1 ? nota(110, 0, .5, .15, 'sawtooth', 85) : nota(500, 0, .2); } },
  chiedi: () => { const x = g(); let i; do i = caso(DOMANDE.length); while (i === x.dom); x.dom = i; salva(); $('.chiedi span').textContent = `«${DOMANDE[i]}»`; muovi($('.chiedi span'), [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 200); },
  tieni: () => A.decide('mancia'),
  decide: come => { const x = g(), v = viagg(), d = dog(), k = x.dentro.filter(vietato).length, pt = [0, 0];
    if (come === 'apri') { pt[v] = 4 - k + (k ? 0 : 3); pt[d] = k * 2; } else { pt[v] = 4 + 2 * k; x.colpi[v] += k; if (come === 'mancia') { pt[v] -= x.mancia; pt[d] += x.mancia; } }
    x.pt[0] += pt[0]; x.pt[1] += pt[1]; x.esito = { come, pt }; x.sospeso = 1; vai('svela'); },
  avanti: () => { const x = g(); if (x.n + 1 >= x.tot) return chiudiPartita(); x.n++; valico(); },
  cvedi: () => vai('cvedi'), cdetta: () => vai('cindovina'),
  prova: o => { const x = g(); if (x.dentro.includes(o)) { x.presi.push(o); x.giuste++; S_.bene(); Scena.cose(x.presi, [], true); const u = $('.cose>div:last-child'); u && muovi(u, [{ transform: 'translateY(300px) scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], 380, MOLLA); } else { x.sbagli.push(o); x.errori++; S_.male(); scuoti(); Scena.uomo(x.errori > 3 ? 'severo' : 'sospetto'); }
    salva(); disegna(true); if (x.errori >= MAX) { const k = giro; setTimeout(() => attuale(k) && chiudiPartita(), 700); } else if (x.presi.length === x.dentro.length) { const k = giro; $$('.griglia button').forEach(e => e.disabled = true); setTimeout(() => attuale(k) && vai('cfatta'), 650); } }
});
function chiudiPartita() { const x = g(); if (x.vinto != null) return vai('fine'); x.vinto = squadra() ? (x.errori < MAX ? 2 : -1) : x.pt[0] === x.pt[1] ? -1 : x.pt[0] > x.pt[1] ? 0 : 1; if (x.vinto >= 0) vittoria(x.vinto); vai('fine'); }

const fig = (dentro, cl = '') => `<div class="figura ${cl}">${dentro}</div>`, I = n => `<img src="img/${n}.webp" alt="">`;
parti({ ch: 'dogana', titoloPrep: 'Biglietti, prego', via: 'In carrozza', colori: ['#d9534a', '#e8b23a', '#2f8a7d', '#fbf2dc', '#3f6fa8'], primo: () => viagg(), inizio: 'passa', copri: { riempi: 'passa', controlla: 'consegna', cvedi: 'cpassa' },
  modi: [['sfida', 'Contrabbandieri', 'La sfida classica: a turno uno passa, l\'altra persona controlla.'], ['mancia', 'Con la mancia', 'Come sopra, ma puoi infilare qualche moneta nel passaporto.'], ['complici', 'Complici', 'In squadra contro il doganiere: una parola sola per dire che cosa c\'è in valigia.']],
  lib: () => ({ tot: 6 }), opzioni: l => l.modo === 'complici' ? '' : `<section><h3>Confini da passare</h3>${seg('tot', [[4, '4'], [6, '6'], [8, '8']], l.tot)}</section>`,
  regole: [
    { fig: fig(I('alto') + `<div class="r1">${I('maglione') + I('corona') + I('miele')}</div>`, 'fa'), t: 'Riempi la valigia', p: 'Di nascosto scegli quattro cose. Quelle lecite valgono 1 punto. Quelle vietate a questo confine ne valgono 3, se riesci a passare.' },
    { fig: fig(I('dog_sospetto') + I('cane_ringhia'), 'fb'), t: 'Menti alla dogana', p: 'L\'altra persona prende il telefono, fa domande e usa un arnese: guarda da uno spiraglio, scuote la valigia o chiama il cane. Ognuno si usa due volte a partita.' },
    { fig: fig(I('oca') + '<b class="r3">Vietato</b>' + I('lingotti'), 'fc'), t: 'Passi pure, o apra', p: 'Se apre e trova roba vietata, la dogana prende 2 punti per pezzo. Se apre e non c\'è niente, chiede scusa e ne regala 3. Poi vi scambiate.' }],
  monta: () => Scena.monta(scenaEl), scena, nuova,
  segna: f => { const x = g(); return squadra() ? `<span>Confine <b>${Math.min(x.n + 1, x.tot)}</b> di ${x.tot}</span>` : punteggio(x.pt[0], x.pt[1], f === 'fine' ? -1 : ['passa', 'riempi'].includes(f) ? viagg() : dog()); } });
}
