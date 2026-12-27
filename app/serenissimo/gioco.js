(() => {
  const { $, $$, esc, suono } = B, D = DOGE, V = VOLTI, M = MOSAICO, DPR = Math.min(2, window.devicePixelRatio || 1);
  const lib = () => { const l = B.S.lib; if (!l.L) l.L = D.inizio(); return l.L; }, r = () => lib().m.r;

  /* ---------- i quattro equilibri: icone di tessere che si riempiono dal basso ---------- */
  const IC = {
    a: ['...........', '..11....11.', '.1111..1111', '11.111111.1', '1...1111...', '...........', '..11....11.', '.1111..1111', '11111111111', '11111111111', '11111111111'],
    p: ['....111....', '...11111...', '...11111...', '...11111...', '....111....', '...........', '..1111111..', '.111111111.', '11111111111', '11111111111', '11111111111'],
    z: ['...11111...', '..1111111..', '.111...111.', '111.111.111', '111.1111111', '111.1111111', '111.1111111', '111.111.111', '.111...111.', '..1111111..', '...11111...'],
    c: ['.....111...', '...111111..', '..1111111..', '.11111111..', '.11111111..', '.111111111.', '11111111111', '...........', '11111111111', '1.1.1.1.1.1', '11111111111']
  };
  function icona(cv, k, v) {
    const n = 11, w = 38 * DPR, s = w / n, c = cv.getContext('2d'), rc = M.caso(k.charCodeAt(0)), T = [], notte = document.body.dataset.luce === 'notte'; if (cv.width !== w) cv.width = cv.height = w; c.clearRect(0, 0, w, w);
    for (let y = n - 1; y >= 0; y--) for (let x = 0; x < n; x++) if (IC[k][y][x] === '1') T.push([x, y]);
    const pieni = Math.round(v / 100 * T.length), rosso = v < 19 || v > 81;
    T.forEach(([x, y], i) => { const g = .85 + rc() * .3, on = i < pieni; c.globalAlpha = on ? 1 : .26; const q = !on ? (notte ? [230, 240, 235] : [61, 16, 39]) : rosso ? [196, 34, 40] : notte ? [219, 164, 44] : [77, 21, 48]; c.fillStyle = `rgb(${q.map(z => Math.min(255, z * g) | 0)})`; c.fillRect(x * s + s * .06, y * s + s * .06, s * .86, s * .86); }); c.globalAlpha = 1;
  }
  const assi = () => `<div class="assi">${D.ASSI.map(([k, n]) => `<div data-k="${k}"><u></u><canvas role="img"></canvas>${n}</div>`).join('')}</div>`;
  const vedi = (v, d = document) => D.ASSI.forEach(([k, n]) => { const c = $(`.assi [data-k="${k}"] canvas`, d); if (c) { icona(c, k, v[k]); c.setAttribute('aria-label', `${n}: ${Math.round(v[k])} su 100`); } });

  /* ---------- volti ---------- */
  const tela = (k, i = '') => `<canvas data-volto="${k}" data-i="${i}" role="img" aria-label="${esc(k === 'doge' ? 'Ritratto del doge' : k === 'citta' ? 'La città di Salmastra' : V.nome(k))}"></canvas>`;
  const scheda = () => { const x = r(); return { ...x, sec: lib().m.n }; };
  const diChi = c => c.dataset.i === 'io' ? scheda() : c.dataset.i === 'fan' ? ultimo() : c.dataset.i !== '' ? lib().muro[+c.dataset.i] : undefined;
  const ultimo = () => lib().muro.at(-1) || { seme: 3, tipo: 'm', sec: 1 };
  const metti = c => { if (c.dataset.ok) return; c.dataset.ok = 1; const t = V.tess(c.dataset.volto, diChi(c)); M.posa(c, t, Math.max(60, Math.round((c.clientWidth || 120) * DPR))); };
  const pigro = 'IntersectionObserver' in window ? new IntersectionObserver(ee => { for (const e of ee) if (e.isIntersecting) { pigro.unobserve(e.target); requestAnimationFrame(() => metti(e.target)); } }, { rootMargin: '150px' }) : null;
  const tele = (d = document) => $$('canvas[data-volto]', d).forEach(c => pigro ? pigro.observe(c) : metti(c));

  /* ---------- incarichi del cancelliere: tre per volta ---------- */
  const st = (L, k) => (L.storie[k] || []).length, nst = L => Object.values(L.storie).filter(x => x.length).length;
  const INC = [
    ['Resta doge per tre anni', L => L.m.r.t >= 12], ['Ascolta quindici persone diverse', L => Object.keys(L.volti).length >= 15], ['Porta una storia fino in fondo', L => nst(L) >= 1],
    ['Scopri che cosa vuole il mare', L => 'patto' in L.m.f], ['Conquista una reliquia', L => L.rel.length >= 1], ['Fai entrare un gatto in Consiglio', L => 'gatto' in L.m.f],
    ['Resta doge per sette anni', L => L.m.r.t >= 28], ['Parla con un leone', L => 'leone' in L.m.f], ['Metti cinque dogi sulla parete', L => L.muro.length >= 5],
    ['Dopo due anni, tieni tutto tra 30 e 70', L => L.m.r.t >= 8 && D.ASSI.every(([k]) => L.m.r.v[k] > 30 && L.m.r.v[k] < 70)], ['Trova la firma nell\'archivio', L => st(L, 'calli') >= 1], ['Balla a Carnevale', L => 'ballo' in L.m.f || st(L, 'carnevale') >= 1],
    ['Finisci cinque storie', L => nst(L) >= 5], ['Trova la sistemazione giusta a Clementina', L => st(L, 'rino') >= 1], ['Supera la peste', L => st(L, 'peste') >= 1], ['Scopri il segreto del cancelliere', L => 'confess' in L.m.f || 'patto' in L.storie],
    ['Resta doge per dodici anni', L => L.m.r.t >= 48], ['Raccogli quattro reliquie', L => L.rel.length >= 4], ['Fai pace con Petrosa', L => st(L, 'petrosa') >= 1], ['Vedi sei modi diversi di finire', L => Object.keys(L.morti).length >= 6],
    ['Tieni in mano l\'anello', L => 'anello' in L.m.f || 'patto' in L.storie], ['Arriva a un finale', L => Object.keys(L.sec).length >= 1], ['Ascolta tutti i personaggi', L => V.VIVI.every(k => L.volti[k])], ['Finisci quindici storie', L => nst(L) >= 15],
    ['Sbanca il Ridotto', L => st(L, 'ridotto') >= 1], ['Muori di vecchiaia', L => !!L.morti['vecchiaia.0']], ['Raccogli tutte le reliquie', L => L.rel.length >= 8], ['Finisci tutte le storie', L => nst(L) >= 26], ['Vedi tutti e cinque i finali', L => Object.keys(L.sec).length >= 5]
  ];
  const attivi = L => INC.map((_, i) => i).filter(i => !L.inc.includes(i)).slice(0, 3);
  const GRADI = ['Doge per sbaglio', 'Doge in prova', 'Doge a mezza gamba', 'Doge discreto', 'Doge rispettabile', 'Doge illustre', 'Doge serenissimo'];
  const grado = L => GRADI[Math.min(6, Math.floor(L.inc.length / INC.length * 6 + .001))];

  /* ---------- la carta ---------- */
  let car = null, occ = false, tr = null, da = 0, avvisi = [];
  const NOTTE = k => k[0] === 'l' && k[1] === '_' || ['leo', 'fan', 'spo'].includes(k);
  const carta = () => D.K[r().carta];
  const mascherato = () => { const c = carta(), L = lib(); return 'carnevale' in L.m.st8 && V.UMANI.includes(c.w) && !L.rel.includes('cannocchiale') && (c.t.length + L.m.t) % 5 < 3 && !c.st; };
  const luce = () => { const L = lib(), b = document.body, c = B.S.f === 'gioca' && r() && carta(); b.dataset.luce = !c ? '' : NOTTE(c.w) || /^n\d/.test(c.id) ? 'notte' : 'carnevale' in L.m.st8 ? 'festa' : 'peste' in L.m.st8 ? 'morbo' : ''; };
  function cenni(e) { const d = e ? D.asse(e) : {}, oc = lib().rel.includes('occhio'); $$('.gioco .assi [data-k]').forEach(x => { const v = d[x.dataset.k] || 0; x.querySelector('u').className = !v ? '' : (Math.abs(v) > 13 ? 'g' : 'p') + (oc ? v > 0 ? ' su' : ' giu' : ''); }); }
  function piega(x) { if (!car) return; car.style.transform = `translateX(${x * 60}%) rotate(${x * 11}deg)`; const l = $('.luci', car); l.style.opacity = Math.min(1, .18 + Math.abs(x) * 1.7); const o = $('.sc', car), c = carta(), d = x > 0; if (Math.abs(x) > .05) { if (o.dataset.l !== '' + d) { o.dataset.l = '' + d; o.className = 'sc' + (d ? ' d' : ''); o.textContent = d ? c.b : c.a; cenni(d ? c.eb : c.ea); suono.nota(d ? 420 : 360, 0, .04, .03); } o.style.opacity = Math.min(1, (Math.abs(x) - .05) * 7); } else { o.style.opacity = 0; if (o.dataset.l) { o.dataset.l = ''; cenni(); } } }
  function molla() { if (!car) return; const c = car; c.classList.add('torna'); piega(0); setTimeout(() => c.classList.remove('torna'), 290); }
  function trascina(e) { let x0 = 0, x = 0, on = false; e.addEventListener('pointerdown', v => { if (occ) return; on = true; x0 = v.clientX; x = 0; try { e.setPointerCapture(v.pointerId); } catch {} e.classList.remove('arriva', 'torna'); }); e.addEventListener('pointermove', v => { if (!on || occ) return; x = Math.max(-1, Math.min(1, (v.clientX - x0) / (e.offsetWidth * .95))); piega(x); }); const giu = () => { if (!on) return; on = false; Math.abs(x) > .27 ? decidi(x > 0) : molla(); }; e.addEventListener('pointerup', giu); e.addEventListener('pointercancel', () => { if (on) { on = false; molla(); } }); }
  function decidi(d) {
    if (occ || !r() || r().fine || !car) return; occ = true; const L = lib(), pre = { ...r().v }, o = D.scegli(L, d), c = car; c.classList.remove('torna', 'arriva'); c.classList.add('via'); c.style.transform = `translate(${d ? 165 : -165}%,10%) rotate(${d ? 30 : -30}deg)`; suono.soffio(900, 0, .18, .09, .8, 350); [0, .05, .09].forEach((t, i) => suono.nota(1500 + i * 340, t, .05, .02, 'square')); B.vibra(10);
    const v = r().v; vedi(v); cenni(); for (const [k] of D.ASSI) { const x = $(`.gioco .assi [data-k="${k}"]`); x.classList.remove('sale', 'scende'); if (Math.abs(v[k] - pre[k]) > 1) { void x.offsetWidth; x.classList.add(v[k] > pre[k] ? 'sale' : 'scende'); } }
    if (o.stato) avvisi.push(D.STATI[o.stato][0] + '. ' + D.STATI[o.stato][1]); if (o.storia?.[2]) avvisi.push('Storia finita: ' + o.storia[1]); if (o.salvo) avvisi.push(D.RELIQUIE[o.salvo][0] + ': per questa volta ti ha salvato'); 
    if (!o.fine && !o.secolo) for (const i of attivi(L)) if (INC[i][1](L)) { L.inc.push(i); avvisi.push('Incarico compiuto: ' + INC[i][0][0].toLowerCase() + INC[i][0].slice(1)); }
    B.salva(true);
    setTimeout(() => { occ = false; if (B.S.f !== 'gioca') return; if (o.secolo) { suono.bene(); return B.vai('secolo'); } if (o.fine) { suono.male(); return B.vai('fine'); } nuova(); if (o.rel) reliquia(o.rel); else parla(); }, 300);
  }
  function parla() { clearTimeout(tr); if (!avvisi.length) return; const t = avvisi.shift(); B.dico(t); if (/^Storia|^Inc/.test(t)) suono.bene(); tr = setTimeout(parla, 2500); }
  function reliquia(k) { const [n, d, o] = D.RELIQUIE[k]; suono.folla(); B.apri(`<h2>${n}</h2><p>${d}</p><p class="fonte">${o}. Resta a tutti i dogi che verranno.</p>${B.b('presa', 'La tengo')}`); }
  function nuova() {
    const c = carta(), L = lib(), q = r(), m = $('.mazzo'); if (!m) return; luce(); vedi(q.v); const masc = mascherato(), t = D.testo(L), dom = $('.dom'); dom.className = 'dom' + (t.length > 135 ? ' lunga' : ''); dom.innerHTML = `<span class="n">${esc(t)}</span>`;
    $('.chi').textContent = masc ? 'Una maschera' : c.w === 'fan' ? 'Il fantasma di ' + ultimo().nome : V.nome(c.w);
    m.innerHTML = `<div class="retro"></div><div class="carta orlo arriva"><div class="dentro"><canvas></canvas><canvas class="luci"></canvas><div class="sc"></div></div></div>`; car = $('.carta'); const T = V.tess(c.w, c.w === 'fan' ? ultimo() : undefined, masc), w = Math.round(car.clientWidth * DPR), [a, b] = $$('canvas', car); M.posa(a, T, w); M.luci(b, T, w);
    $('[data-lato="0"]').textContent = c.a; $('[data-lato="1"]').textContent = c.b; piede(); suono.soffio(1500, 0, .09, .04, 1, 900); if (c.w === 'gat') { suono.nota(700, .1, .3, .05, 'sine', 460); } if (c.w === 'gab') { suono.nota(1300, .05, .14, .04, 'sawtooth', 800); suono.nota(1250, .22, .16, .04, 'sawtooth', 760); } if (c.w === 'spo') suono.soffio(500, 0, 1.2, .1, .5, 200); const e = car; setTimeout(() => e.classList.remove('arriva'), 380); trascina(car);
  }
  function piede() { const L = lib(), q = r(), s = Object.keys(L.m.st8); $('.piede').innerHTML = `<button class="io" data-a="palazzo" aria-label="Il tuo regno: incarichi, stati e reliquie">${tela('doge', 'io')}<span><b>${esc(q.nome)}</b>${s.length ? `<span class="stati">${s.map(k => `<i>${D.STATI[k][0]}</i>`).join('')}</span>` : `${D.STAGN[L.m.st]} ${L.m.anno}`}</span></button>${q.prima && L.rel.includes('merletto') ? `<button class="tondo" data-a="indietro" aria-label="Torna indietro di una scelta"><svg viewBox="0 0 24 24"><path d="M9 7 4 12l5 5M4.500 12H15a5 5 0 0 1 0 10h-2"/></svg></button>` : ''}`; metti($('.piede canvas')); }

  /* ---------- schermate ---------- */
  const an = x => x.da === x.a ? `anno ${x.a}` : `${x.da}\u2013${x.a}`;
  const nomeF = x => `${esc(x.nome)}`;
  const viste = {
    home: () => { const L = lib(), q = r(), vivo = q && !q.fine; return `<div class="v home"><div class="citta"><canvas id="cit" role="img" aria-label="La città di Salmastra a mosaico, col doge in gondola e un gatto"></canvas><canvas class="luci" id="citl" aria-hidden="true"></canvas></div><h1 class="solo">Serenissimo</h1><div class="menu">${B.b('gioca', vivo ? `Riprendi il regno<small>${esc(q.nome)}, ${D.STAGN[L.m.st].toLowerCase()} ${L.m.anno}</small>` : L.muro.length ? 'Eleggi un nuovo doge' : 'Diventa doge')}<div class="tre">${[['muro', 'Parete'], ['storie', 'Storie'], ['raccolta', 'Raccolta'], ['regole', 'Regole']].map(([a, t]) => `<button data-a="${a}">${t}</button>`).join('')}</div></div></div>`; },
    gioca: () => `<div class="v gioco">${assi()}<div class="dom" aria-live="polite"></div><div class="mazzo"></div><div class="chi"></div><div class="scel">${B.b('lato', '', '', 0).replace('<button', '<button data-lato="0"')}${B.b('lato', '', '', 1).replace('<button', '<button data-lato="1"')}</div><div class="piede"></div></div>`,
    fine: () => { const L = lib(), x = L.muro.at(-1), [k, n] = x.f.split('.'), m = D.MORTI[k]?.[n] || ['', '']; const s = r()?.st || []; return `<div class="v fine"><div class="orlo"><canvas id="posa" role="img" aria-label="Il ritratto a mosaico di ${esc(x.nome)}"></canvas></div><div><h2>${nomeF(x)}</h2><p class="sop">${esc(x.sop)}</p></div><p>${m[1]}</p><p class="fatti">Doge per ${D.durata(x.t)}${s.length ? '. ' + s.map(esc).join(', ') : ''}</p><div class="giu">${B.b('avanti', 'Avanti il prossimo')}${B.b('muro', 'Guarda la parete', 'sec')}</div></div>`; },
    secolo: () => { const L = lib(), s = L.m.finito || Object.keys(L.sec).at(-1), x = D.SECOLI[s]; return `<div class="v fine secolo"><div class="orlo">${tela({ repubblica: 'pu2', pace: 'can', sposo: 'spo', padrone: 'doge', sommersa: 'gab' }[s], s === 'padrone' ? L.muro.length - 1 : '')}</div><h2>${x[0]}</h2><p>${x[1]}</p><p class="fatti">Finali visti: ${Object.keys(L.sec).length} su 5, in ${L.muro.length} dogi</p><div class="giu">${B.b('avanti', 'Ricomincia in un\'altra Salmastra<small>Le storie ripartono da capo. Restano reliquie, parete e raccolta</small>')}${B.b('casa', 'Torna all\'inizio', 'sec')}</div></div>`; },
    muro: () => { const L = lib(); return `<div class="v"><h2>La parete dei dogi</h2>${L.muro.length ? `<div class="parete">${L.muro.map((x, i) => [x, i]).reverse().map(([x, i]) => `<button data-a="dogio" data-v="${i}">${tela('doge', i)}<span><b>${nomeF(x)}</b>${esc(x.sop)}</span></button>`).join('')}</div>` : '<p style="margin-top:12px">Ancora vuota. Il primo ritratto lo fa Vera Tessera quando finisce il tuo primo regno.</p>'}</div>`; },
    storie: () => { const L = lib(); return `<div class="v"><h2>Storie finite: ${nst(L)} su 26</h2><ul class="lista">${Object.entries(D.STORIE).map(([k, [n, t]]) => { const e = L.storie[k] || []; return `<li class="${e.length ? '' : 'manca'}"><h3>${n}</h3><div class="es" aria-label="${e.length} esiti su ${t}">${e.map(x => `<span>${esc(x)}</span>`).join('')}${'<i></i>'.repeat(Math.max(0, t - e.length))}</div></li>`; }).join('')}</ul></div>`; },
    raccolta: () => { const L = lib(), t = B.S.lib.scheda || 'volti', nv = Object.keys(L.volti).filter(k => V.VIVI.includes(k)).length; return `<div class="v"><h2>${grado(L)}</h2><p>${L.inc.length} incarichi su ${INC.length}</p>${B.seg('scheda', [['volti', 'Volti'], ['reliquie', 'Reliquie'], ['fini', 'Fini']])}${t === 'volti' ? `<div class="parete">${V.VIVI.map(k => L.volti[k] ? `<div>${tela(k, k === 'fan' ? 'fan' : '')}<span>${V.nome(k)}</span></div>` : '<div><div class="no0">?</div></div>').join('')}</div>` : t === 'reliquie' ? `<ul class="lista">${Object.entries(D.RELIQUIE).map(([k, [n, d, o]]) => L.rel.includes(k) ? `<li><h3>${n}</h3><p>${d}</p></li>` : `<li class="manca"><h3>Ancora da trovare</h3><p>${o}</p></li>`).join('')}</ul>` : `<ul class="lista">${Object.entries(D.SECOLI).map(([k, [n]]) => `<li class="${L.sec[k] ? '' : 'manca'}"><h3>${L.sec[k] ? n : 'Un finale del secolo'}</h3></li>`).join('')}${Object.entries(D.MORTI).flatMap(([k, a]) => a.map((m, i) => L.morti[k + '.' + i] ? `<li><h3>${m[0]}</h3><p>${m[1]}</p></li>` : '')).join('')}<li class="manca"><p>Modi di finire un regno: ${Object.keys(L.morti).length} su ${D.totMorti}</p></li></ul>`}</div>`; }
  };
  let cit = 0;
  async function disegnaCitta() { const n = ++cit; try { await Promise.race([document.fonts.load('26px Metamorphous', 'SERNIMO'), new Promise(f => setTimeout(f, 1500))]); } catch {} const c = $('#cit'); if (!c || n !== cit) return; const t = V.tess('citta'), box = c.parentElement, h = Math.min(box.clientHeight, box.clientWidth * t.H / t.L), w = h * t.L / t.H; for (const x of [c, $('#citl')]) { x.style.height = h + 'px'; x.style.width = w + 'px'; } M.posa(c, t, Math.round(w * DPR)); M.luci($('#citl'), t, Math.round(w * DPR)); }
  // il ritratto si compone una tessera alla volta
  function componi() { const c = $('#posa'), L = lib(), t = V.tess('doge', L.muro.at(-1)), w = Math.round(c.clientWidth * DPR), n = t.T.length, calmo = matchMedia('(prefers-reduced-motion:reduce)').matches; const f = M.caso(9), o = t.T.map((x, i) => [i, Math.hypot(x[0] - 50, x[1] - 120) + f() * 34]).sort((a, b) => a[1] - b[1]).map(x => x[0]); if (calmo) return void M.posa(c, t, w); M.posa(c, t, w, 0, 1, o); let i = 1; const t0 = performance.now(); const giro = k => { if (!c.isConnected) return; const j = Math.min(n, Math.ceil(n * Math.min(1, (k - t0) / 1500))); if (j > i) { M.posa(c, t, w, i, j, o); i = j; if (Math.random() < .5) suono.nota(1200 + Math.random() * 900, 0, .04, .02, 'square'); } if (i < n) requestAnimationFrame(giro); }; requestAnimationFrame(giro); }

  const azioni = {
    gioca: () => B.prima(() => { const L = lib(); if (L.m.finito) D.prossimo(L); else if (!r()) D.eleggi(L); else if (r().fine) D.prossimo(L); B.salva(true); B.vai('gioca'); }),
    avanti: () => { D.prossimo(lib()); B.salva(true); B.vai('gioca'); }, casa: () => B.vai('home'), esci: () => { avvisi = []; B.vai('home'); }, muro: () => B.vai('muro'), storie: () => B.vai('storie'), raccolta: () => B.vai('raccolta'),
    lato: v => decidi(v === '1'), presa: () => { B.chiudi(); parla(); }, indietro: () => { if (occ) return; if (D.indietro(lib())) { avvisi = []; B.salva(true); nuova(); B.dico('Un punto disfatto. Scegli di nuovo.'); } },
    dogio: v => { const x = lib().muro[+v]; B.apri(`<div class="orlo grande">${tela('doge', v)}</div><h2>${nomeF(x)}, ${esc(x.sop)}</h2><p>Doge per ${D.durata(x.t)}, ${an(x)}. Fine del regno: ${D.causa(x)}.</p>${B.b('chiudi', 'Chiudi', 'sec')}`); metti($('.foglio canvas')); },
    palazzo: () => { const L = lib(), s = Object.keys(L.m.st8), a = attivi(L); B.apri(`<h2>${esc(r().nome)}</h2><p>In carica da ${D.durata(r().t)}. ${['D\'inverno l\'acqua sale', 'In primavera l\'acqua cala', 'D\'estate l\'acqua cala', 'D\'autunno l\'acqua sale'][L.m.st]}.</p>${s.length ? `<ul>${s.map(k => `<li><b>${D.STATI[k][0]}</b>${D.STATI[k][1]}</li>`).join('')}</ul>` : ''}<h3>Incarichi del cancelliere</h3><ul>${a.length ? a.map(i => `<li>${INC[i][0]}</li>`).join('') : '<li>Tutti compiuti. Ormesino è commosso, ma non lo dirà.</li>'}</ul>${L.rel.length ? `<h3>Reliquie</h3><ul>${L.rel.map(k => `<li${r().usa[k] ? ' class="fat"' : ''}><b>${D.RELIQUIE[k][0]}</b>${D.RELIQUIE[k][1]}</li>`).join('')}</ul>` : ''}${B.b('chiudi', 'Torna alla carta')}`); }
  };
  const dopo = { home: () => { luce(); disegnaCitta(); }, gioca: () => { if (!r() || r().fine) return B.vai('home'); nuova(); }, fine: () => { luce(); componi(); }, secolo: () => { luce(); tele(); }, muro: () => { luce(); tele(); }, storie: luce, raccolta: () => { luce(); tele(); } };
  const regole = [
    [`<div class="orlo">${tela('pes')}</div><div class="orlo dx">${tela('gat')}</div>`, 'Trascina la carta', 'Arriva qualcuno e ti chiede qualcosa. A sinistra una risposta, a destra l\'altra. Puoi anche toccare i due tasti sotto.'],
    [assi(), 'Tieni tutto a metà', 'Acqua, popolo, zecca, Consiglio. Se uno si svuota o trabocca, il regno finisce. Il segno sopra dice che cosa si muove, e se tanto o poco. D\'autunno e d\'inverno l\'acqua sale da sola, poi cala.'],
    [`<div class="orlo">${tela('spo')}</div><div class="orlo dx">${tela('pul')}</div>`, 'La città si ricorda', 'Finito un doge se ne elegge un altro, ma le storie vanno avanti: chi hai aiutato torna, chi era bambina cresce. E il mare aspetta qualcosa da settecento anni.']
  ];
  new MutationObserver(() => { const f = $('.foglio .fig'); if (f && !f.dataset.ok) { f.dataset.ok = 1; $$('canvas[data-volto]', f).forEach(metti); if ($('.assi', f)) { vedi({ a: 72, p: 50, z: 24, c: 88 }, f); $('[data-k=a] u', f).className = 'p'; $('[data-k=c] u', f).className = 'g'; } } }).observe(document.documentElement, { childList: true, subtree: true });
  // tastiera: una freccia mostra, la stessa freccia di nuovo sceglie
  let pr = 0; document.addEventListener('keydown', e => { if (B.S.f !== 'gioca' || !$('#velo').hidden || occ) return; const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); if (pr === d) { pr = 0; decidi(d > 0); } else { pr = d; car.classList.remove('arriva'); car.classList.add('torna'); piega(d * .24); } } });
  let tw = 0; addEventListener('resize', () => { clearTimeout(tw); tw = setTimeout(() => { if (B.S.f === 'home') disegnaCitta(); else if (B.S.f === 'gioca' && car && !occ) nuova(); }, 200); });
  B.avvia({ chiave: 'serenissimo', lib: { L: null, scheda: 'volti' }, viste, azioni, dopo, regole, fonte: 'Salmastra e i suoi abitanti sono inventati.' });
})();
