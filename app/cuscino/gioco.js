(() => {
  const { $, $$, esc, suono } = B, { STOFFE, tappeto, gatto, pila } = DIS;
  const CASE = ['Cesta', 'Poltrona', 'Divano', 'Salotto', 'Villa', 'Castello'];
  const LIV = QUADRI.giardino.flatMap((g, k) => g.q.map((q, i) => ({ id: k + '-' + i, k, i, n: g.n, q })));
  const IC = { indietro: '<svg viewBox="0 0 24 24"><path d="M9 7 4.500 11.500 9 16M5 11.500h9a5 5 0 0 1 0 10h-3"/></svg>', gomma: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10.500 11v5M13.500 11v5"/></svg>', luce: '<svg viewBox="0 0 24 24"><path d="M9 17.500c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8ZM10 21h4"/></svg>' };
  const GOM = v => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="${v ? '#ee6a56' : '#0d4445'}"/><path d="M8 15q12 2 18 18M7 22q9 1 13 12M14 7q14 3 20 19M20 5q12 4 14 13M28 9Q12 12 6 24M33 15Q20 16 12 32" stroke="${v ? '#fbb3a8' : '#1b6463'}" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  const tempo = s => (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0');
  const NOMI = ['riga', 'colonna'], nomeL = (l, c) => l.t === 'cuscino' ? `il cuscino ${STOFFE[c[l.k]][0]}` : `la ${l.t} ${l.k + 1}`;
  let q = null, spiego = null, orologio = 0, gesto = null, vinto = false;

  const colori = seme => B.mischia([...Array(10).keys()], B.semi(seme * 977 + 5));
  function apriQuadro(modo, testo, altro = {}) { const g = B.S.g = { modo, q: testo, m: [], st: [], t: 0, aiuti: 0, liti: 0, c: colori(testo.charCodeAt(3) * 31 + testo.charCodeAt(9) * 7 + testo.length + (altro.i || 0)), ...altro }; q = LOG.leggi(testo); g.m = Array(q.n * q.n).fill(0); spiego = null; vinto = false; }
  const litigi = g => { const gt = g.m.flatMap((x, i) => x === 2 ? [i] : []), s = new Set(); for (const a of gt) for (const b of gt) if (LOG.tocca(q, a, b)) { s.add(a); s.add(b); } return s; };
  const esclusa = (g, i) => B.S.lib.auto && g.m.some((x, j) => x === 2 && LOG.tocca(q, j, i));

  /* ---------- schermate ---------- */
  const viste = {
    home() { const l = B.S.lib, g = B.S.g, pr = prossimo(), og = l.giorni[B.giorno()];
      return `<div class="v home"><h1>Un gatto per cuscino</h1>${pila()}<div class="menu giu">${g && !g.fine ? B.b('riprendi', 'Riprendi il quadro') : ''}${B.b('casa', `I quadri<small>${Object.keys(l.fatti).length} risolti su ${LIV.length}</small>`, g && !g.fine ? 'sec' : '')}<div class="due">${B.b('giorno', `Del giorno<small>${og ? 'risolto in ' + tempo(og) : B.oggi().split(' ').slice(1).join(' ')}</small>`, 'sec')}${B.b('corsa', `Cinque minuti<small>${B.st('corsa').r ? 'record: ' + B.st('corsa').r : 'quanti ne fai?'}</small>`, 'sec')}</div>${B.b('prepdue', 'In due, un gatto a testa', 'sec')}<button class="link" data-a="regole">Come si gioca</button></div></div>`; },
    casa() { const l = B.S.lib, pr = prossimo(); return `<div class="v casa"><h1 style="font-size:34px">I quadri</h1><p>Si comincia dalla cesta e si finisce al castello. Puoi saltare dove vuoi.</p>${QUADRI.giardino.map((z, k) => { const li = LIV.filter(x => x.k === k), f = li.filter(x => l.fatti[x.id]).length; return `<h2>${CASE[k]} <small>${z.n} gatti, ${f} su ${li.length}</small></h2><div class="quadri">${li.map(x => { const d = l.fatti[x.id]; return `<button data-a="quadro" data-v="${x.id}" class="${d ? 'fatto' : ''} ${pr === x ? 'ora' : ''}" style="--c:${STOFFE[(x.i * 3 + k) % 10][1]}" aria-label="${CASE[k]}, quadro ${x.i + 1}${d ? ', risolto' : ''}">${d ? gatto((x.i + k) % 10, d > 2 ? 'aperti' : 'chiusi') : ''}<span>${x.i + 1}</span></button>`; }).join('')}</div>`; }).join('')}</div>`; },
    prep() { return `<div class="v"><h1 style="font-size:34px">In due</h1><p style="margin:12px 0">Telefono in mezzo, tre quadri. A turno mettete un gatto: se è al posto giusto vale 2 punti e continuate, se sbagliate ne perdete 1 e tocca all'altro. Attenti a non dare indizi gratis.</p>${B.campiNomi()}<div style="max-width:230px;margin:auto;width:100%" class="vuoto"></div><div class="giu">${B.b('viaDue', 'Si comincia')}</div></div>`; },
    gioca() { const g = B.S.g; q = q || LOG.leggi(g.q); const n = q.n, tit = g.modo === 'casa' ? `${CASE[+g.id.split('-')[0]]} ${+g.id.split('-')[1] + 1}` : g.modo === 'giorno' ? 'Del giorno' : g.modo === 'corsa' ? `Risolti: ${g.k}` : `Quadro ${g.k + 1} di 3`;
      return `<div class="v gioco"><div class="barra">${tit}${g.modo === 'due' ? '' : `<span id="tempo">${tempo(g.modo === 'corsa' ? Math.max(0, 300 - g.t) : g.t)}</span>`}</div>${g.modo === 'due' ? punteggi(g) : ''}<div class="griglia" id="griglia">${tappeto(q, g.c)}<div class="celle" role="grid" style="grid-template:repeat(${n},1fr)/repeat(${n},1fr)">${g.m.map((_, i) => `<button data-i="${i}"></button>`).join('')}</div></div><div class="conta" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i>${gatto(g.c[i], 'chiusi')}</i>`).join('')}</div><div id="sotto" style="display:contents"></div></div>`; },
    fine() { const g = B.S.g, no = B.nomi(); if (g.modo === 'corsa') return `<div class="v home"><h1>${g.k === 1 ? 'Un quadro' : g.k + ' quadri'}</h1>${pila()}<p style="text-align:center;font-weight:700;font-size:19px">${g.rec ? 'È il tuo nuovo record.' : `In cinque minuti. Il tuo record è ${B.st('corsa').r}.`}</p><div class="menu giu">${B.b('corsa', 'Riprova')}${B.b('_casa', 'Torna all\'inizio', 'sec')}</div></div>`;
      const [a, b] = g.p, w = a === b ? -1 : a > b ? 0 : 1; return `<div class="v home"><h1>${w < 0 ? 'Pari' : `Vince ${esc(no[w])}`}</h1>${pila()}<div class="punti">${[0, 1].map(i => `<div class="${i === w ? 'tocca' : ''}"><span>${esc(no[i])}</span><b>${g.p[i]}</b></div>`).join('')}</div><p style="text-align:center;font-weight:700">${w < 0 ? 'Si dividono il cuscino più grande.' : `Penitenza: ${esc(no[1 - w])} fa le fusa per dieci secondi.`}</p><div class="menu giu">${B.b('viaDue', 'Rivincita')}${B.b('_casa', 'Torna all\'inizio', 'sec')}</div></div>`; }
  };
  const punteggi = g => `<div class="punti">${B.nomi().map((x, i) => `<div class="${g.chi === i ? 'tocca' : ''}"><span>${esc(x)}</span><b>${g.p[i]}</b></div>`).join('')}</div>`;
  const prossimo = () => LIV.find(x => !B.S.lib.fatti[x.id]);

  /* ---------- la griglia si aggiorna casella per casella, senza ridisegnare ---------- */
  function mostra(fermo) { const g = B.S.g; if (!g || B.S.f !== 'gioca') return; const li = litigi(g), cel = $$('.celle button'), gat = g.m.filter(x => x === 2).length;
    cel.forEach((c, i) => { const m = g.m[i], s = m === 2 ? 'g' + (vinto ? 'v' : li.has(i) ? 'l' : 'o') : m === 1 ? 'x' : m === 3 ? 'x' : esclusa(g, i) ? 'a' : '', nota = (spiego?.via?.includes(i) ? ' qui' : '') + (spiego?.luce?.includes(i) ? ' indizio' : ''); const k = s + nota; if (c.dataset.s === k) return; const era = c.dataset.s?.[0]; c.dataset.s = k;
      if (s[0] === 'g') { const o = vinto ? 'aperti' : li.has(i) ? 'arrabbiato' : 'chiusi'; c.innerHTML = `<span class="ic" style="--i:${i / q.n | 0}">${gatto(g.c[q.r[i]], o)}</span>`; if (era === 'g' && !vinto && !li.has(i)) c.querySelector('.gatto').style.animation = 'none'; } else c.innerHTML = s === 'x' ? '<span class="x"><svg viewBox="0 0 20 20"><path d="M4 4 16 16M16 4 4 16"/></svg></span>' : s === 'a' ? '<span class="x auto"></span>' : '';
      c.className = (li.has(i) ? 'male' : '') + nota; const r = i / q.n | 0, x = i % q.n; c.setAttribute('aria-label', `Riga ${r + 1}, colonna ${x + 1}, cuscino ${STOFFE[g.c[q.r[i]]][0]}${m === 2 ? ', gatto' : m ? ', croce' : ''}`); });
    $('#griglia').classList.toggle('vinta', vinto); $$('.conta i').forEach((e, i) => e.classList.toggle('si', i < gat));
    $('.conta').hidden = !!spiego || vinto; const so = $('#sotto'); if (vinto) return; if (spiego) so.innerHTML = `<div class="spiega"><p>${spiego.t}</p>${B.b('segui', spiego.b)}</div>`;
    else so.innerHTML = g.modo === 'due' ? '<p class="giu" style="text-align:center;font-weight:700">Tocca la casella dove dorme un gatto.</p>' : `<div class="strumenti"><button data-a="annulla" ${g.st.length ? '' : 'disabled'}>${IC.indietro}Annulla</button><button data-a="pulisci" ${g.m.some(Boolean) ? '' : 'disabled'}>${IC.gomma}Svuota</button><button data-a="aiuto">${IC.luce}Aiuto</button></div>`; }
  function metti(i, v, ins) { const g = B.S.g; if (g.m[i] === v) return; if (ins) ins.push([i, g.m[i]]); else g.st.push([[i, g.m[i]]]); if (g.st.length > 200) g.st.shift(); g.m[i] = v; }
  function dopoMossa(i) { const g = B.S.g; if (g.m[i] === 2) { const l = litigi(g).has(i); if (l) { g.liti++; soffia(); B.vibra([20, 40, 20]); } else { suono.nota(330 + g.m.filter(x => x === 2).length * 45, 0, .22, .07); B.vibra(12); } } else suono.nota(260, 0, .05, .03); B.salva(); mostra(); controlla(); }
  const soffia = () => suono.soffio(3200, 0, .35, .1, .8, 2200);
  const miao = (t = 0, f = 620) => { suono.nota(f, t, .16, .05, 'sawtooth', f * 1.5); suono.nota(f * 1.5, t + .15, .28, .05, 'sawtooth', f * .8); };
  function tocca(i) { const g = B.S.g; if (vinto || spiego) return; if (g.modo === 'due') return turno(i);
    const m = g.m[i], au = m === 0 && esclusa(g, i); metti(i, m === 0 ? (au ? 2 : 1) : m === 1 ? 2 : 0); dopoMossa(i); }
  function controlla() { const g = B.S.g; if (!q.s.every((x, y) => g.m[y * q.n + x] === 2) || g.m.filter(x => x === 2).length !== q.n) return; vinta(); }
  function vinta() { const g = B.S.g, l = B.S.lib; vinto = true; clearInterval(orologio); mostra(); B.vibra([15, 60, 15, 60, 30]); [523, 659, 784, 1047].forEach((f, i) => suono.nota(f, .1 + i * .09, .4, .07)); miao(.55); miao(.85, 780);
    if (g.modo === 'corsa') { g.k++; B.salva(); $('.barra').firstChild.textContent = 'Risolti: ' + g.k; return setTimeout(() => { if (B.S.g !== g || g.fine) return; const t = g.t, k = g.k; nuovoCorsa(k, t); B.disegna(true); }, 1000); }
    if (g.modo === 'due') { g.k++; B.salva(); $('#sotto').innerHTML = `<div class="finale"><h2>${g.k < 3 ? 'Dormono tutti' : 'Finito'}</h2>${B.b('oltre', g.k < 3 ? 'Prossimo quadro' : 'Vediamo chi ha vinto')}</div>`; return; }
    const pr = g.aiuti ? g.aiuti < 3 ? 2 : 1 : 3; g.fine = true; let nota = '';
    if (g.modo === 'casa') { l.fatti[g.id] = Math.max(pr, l.fatti[g.id] || 0); } else { nota = l.giorni[B.giorno()] ? '' : 'Domani ce n\'è un altro.'; l.giorni[B.giorno()] ||= Math.max(1, g.t); }
    B.segna(g.modo, true, 0); B.salva(true); const nx = g.modo === 'casa' && (LIV[LIV.findIndex(x => x.id === g.id) + 1]);
    $('#sotto').innerHTML = `<div class="finale"><div class="premi" role="img" aria-label="${pr} gomitoli su 3">${[1, 2, 3].map(i => GOM(i <= pr)).join('')}</div><h2>${B.uno(['Dormivano così bene', 'Ognuno al suo posto', 'Fusa generali', 'Nessuno ha graffiato'])}</h2><p>${tempo(g.t)}${g.aiuti ? `, con ${g.aiuti} ${g.aiuti > 1 ? 'aiuti' : 'aiuto'}` : ', senza aiuti'}. ${nota}</p>${nx ? B.b('quadro', 'Prossimo quadro', '', nx.id) : B.b('_casa', 'Torna all\'inizio')}</div>`; }

  /* ---------- aiuto ragionato ---------- */
  function aiuto() { const g = B.S.g, n = q.n; if (spiego || vinto) return; const sb = g.m.findIndex((x, i) => x === 2 && q.s[i / n | 0] !== i % n), cr = g.m.findIndex((x, i) => x === 1 && q.s[i / n | 0] === i % n); g.aiuti++; suono.tocco();
    if (sb >= 0) spiego = { t: 'Questo gatto non dorme qui. Conviene spostarlo prima di andare avanti.', luce: [sb], b: 'Toglilo', fa: () => metti(sb, 0) };
    else if (cr >= 0) spiego = { t: 'Questa croce è di troppo: la casella può ancora servire.', luce: [cr], b: 'Toglila', fa: () => metti(cr, 0) };
    else { const m = g.m.map(x => x), L = LOG.linee(q); let p; for (let k = 0; k < 30; k++) { p = LOG.passo(q, m, L); if (!p || p.liv) break; LOG.applica(q, m, p); } if (!p) return;
      const lib = l => l.c.filter(i => m[i] === 0), c = g.c, T = s => s[0].toUpperCase() + s.slice(1), croci = p.via?.length > 1 ? 'quelle tratteggiate si possono escludere' : 'quella tratteggiata si può escludere';
      if (p.tipo === 'gatto') spiego = { t: `${T(nomeL(p.l, c))} ha una sola casella libera: il gatto dorme lì.`, luce: [p.i], b: 'Metti il gatto', fa: () => metti(p.i, 2) };
      else { const w = p.perche, segna = () => { const s = []; for (const i of p.via) metti(i, 1, s); g.st.push(s); };
        if (w.c === 'dentro') spiego = { t: `${T(nomeL(w.l, c))} può avere il gatto solo ${w.o.t === 'cuscino' ? 'nel' : 'nella'} ${nomeL(w.o, c).replace(/^(il|la) /, '')}. Le altre caselle, ${croci}.`, luce: lib(w.l), via: p.via, b: 'Segna le croci', fa: segna };
        if (w.c === 'soffoca') spiego = { t: `Se un gatto dormisse ${p.via.length > 1 ? 'in una di queste caselle' : 'in questa casella'}, ${nomeL(w.l, c)} resterebbe senza: ${croci}.`, luce: lib(w.l), via: p.via, b: 'Segna le croci', fa: segna };
        if (w.c === 'gruppo') spiego = { t: `I cuscini ${w.cuscini.map(l => STOFFE[c[l.k]][0]).join(', ').replace(/, ([^,]*)$/, ' e $1')} stanno tutti dentro ${w.linee.length} ${w.t === 'riga' ? 'righe' : 'colonne'}: se le prendono loro, e ${croci}.`, luce: w.cuscini.flatMap(lib), via: p.via, b: 'Segna le croci', fa: segna }; } }
    mostra(); }

  /* ---------- in due ---------- */
  function turno(i) { const g = B.S.g; if (g.m[i] || g.ferma) return; const ok = q.s[i / q.n | 0] === i % q.n;
    if (ok) { g.m[i] = 2; g.p[g.chi] += 2; suono.bene(); B.vibra(12); } else { g.m[i] = 2; g.ferma = true; g.p[g.chi] -= 1; soffia(); B.vibra([20, 40, 20]); const c = $$('.celle button')[i]; c.innerHTML = `<span class="ic">${gatto(g.c[q.r[i]], 'arrabbiato')}</span>`; c.className = 'male'; c.dataset.s = 'g'; g.m[i] = 1; g.chi = 1 - g.chi; $('.punti').outerHTML = punteggi(g); setTimeout(() => { g.ferma = false; if (B.S.g === g) mostra(); }, 650); B.salva(); return; }
    $('.punti').outerHTML = punteggi(g); B.salva(); mostra(); controlla(); }
  function quadroDue(k, p, chi) { apriQuadro('due', B.uno(QUADRI.due), { k, p, chi, i: k }); }
  function nuovoCorsa(k, t) { const n = k < 4 ? 5 : k < 10 ? 6 : 7; apriQuadro('corsa', B.uno(QUADRI.corsa[n]), { k, i: k }); B.S.g.t = t; }

  function batti() { clearInterval(orologio); const g = B.S.g; if (g.modo === 'due' || vinto) return; orologio = setInterval(() => { if (B.S.f !== 'gioca' || B.S.g !== g) return clearInterval(orologio); if (document.hidden || !$('#velo').hidden) return; g.t++; const e = $('#tempo'); if (e) e.textContent = tempo(g.modo === 'corsa' ? Math.max(0, 300 - g.t) : g.t); if (g.t % 5 === 0) B.salva(); if (g.modo === 'corsa' && g.t >= 300) { clearInterval(orologio); g.fine = true; g.rec = B.segna('corsa', g.k > 0, g.k); suono.fischio(); B.vai('fine'); } }, 1000); }
  function dopoGioca(fermo) { const g = B.S.g; q = LOG.leggi(g.q); vinto = false; mostra(); batti();
    const gr = $('#griglia'), dove = e => { const r = gr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * q.n | 0, y = (e.clientY - r.top) / r.height * q.n | 0; return x < 0 || y < 0 || x >= q.n || y >= q.n || e.clientX < r.left || e.clientY < r.top ? -1 : y * q.n + x; };
    gr.onpointerdown = e => { if (e.button) return; const i = dove(e); if (i < 0) return; gesto = { i, giro: null }; try { gr.setPointerCapture(e.pointerId); } catch {} };
    gr.onpointermove = e => { if (!gesto || g.modo === 'due' || vinto || spiego) return; const i = dove(e); if (i < 0 || (i === gesto.i && !gesto.giro)) return; if (!gesto.giro) { if (B.S.g.m[gesto.i] === 2) { gesto = null; return; } gesto.giro = []; gesto.v = B.S.g.m[gesto.i] === 1 ? 0 : 1; if (true) metti(gesto.i, gesto.v, gesto.giro); } if (B.S.g.m[i] !== 2 && B.S.g.m[i] !== gesto.v) { metti(i, gesto.v, gesto.giro); suono.nota(260, 0, .04, .02); } mostra(); };
    gr.onpointerup = () => { const x = gesto; gesto = null; if (!x) return; if (x.giro) { B.S.g.st.push(x.giro); B.salva(); mostra(); } else tocca(x.i); }; gr.onpointercancel = () => { if (gesto?.giro) B.S.g.st.push(gesto.giro); gesto = null; };
    gr.onclick = e => { if (e.detail === 0) { const i = e.target.closest('[data-i]'); if (i) tocca(+i.dataset.i); } }; }

  const mini = (r, m, luce = []) => { const z = { n: Math.sqrt(r.length), r: [...r].map(Number) }; return `<div style="position:relative">${tappeto(z, [0, 1, 2, 6, 4])}<div class="celle" style="grid-template:repeat(${z.n},1fr)/repeat(${z.n},1fr);pointer-events:none">${[...m].map((c, i) => `<button tabindex="-1" class="${luce.includes(i) ? 'indizio' : ''}">${c === 'g' ? `<span class="ic">${gatto(i % 10)}</span>` : c === 'l' ? `<span class="ic">${gatto(i % 10, 'arrabbiato')}</span>` : c === 'x' ? '<span class="x"><svg viewBox="0 0 20 20"><path d="M4 4 16 16M16 4 4 16"/></svg></span>' : ''}</button>`).join('')}</div></div>`; };
  B.avvia({
    chiave: 'gatto-cuscino', lib: { fatti: {}, giorni: {}, auto: true }, viste, dopo: { gioca: dopoGioca }, ferma: () => { clearInterval(orologio); spiego = null; }, riprende: g => g?.modo !== 'corsa',
    regole: [[mini('0011000122332233', '.g.....gg.....g.'), 'Ognuno dorme da solo', 'In ogni riga, in ogni colonna e su ogni cuscino colorato c\'è un gatto. Uno solo.'], [mini('001122122', 'l...l....', []), 'Mai vicini', 'Due gatti non si toccano mai, nemmeno in diagonale. Altrimenti soffiano.'], [mini('001122122', 'xxxxgxxxx', []), 'Una croce, poi il gatto', 'Un tocco segna una croce, due mettono il gatto, tre svuotano. Trascina il dito per segnare tante croci insieme. Non serve mai tirare a indovinare.']],
    azioni: {
      casa: () => B.prima(() => { B.vai('casa'); const o = $('.ora'); if (o) $('.v').scrollTop = Math.max(0, o.offsetTop - 260); }), quadro: v => { const x = LIV.find(x => x.id === v); apriQuadro('casa', x.q, { id: v, i: x.i }); B.vai('gioca'); },
      giorno: () => B.prima(() => { const n = B.giorno(); apriQuadro('giorno', QUADRI.giorno[((n * 67) % 180 + 180) % 180], { i: n }); B.vai('gioca'); }), corsa: () => B.prima(() => { nuovoCorsa(0, 0); B.vai('gioca'); }), prepdue: () => B.prima(() => B.vai('prep')),
      viaDue: () => { quadroDue(0, [0, 0], Math.random() < .5 ? 0 : 1); B.vai('gioca'); }, oltre: () => { const g = B.S.g; if (g.k < 3) { quadroDue(g.k, g.p, 1 - g.chi); B.vai('gioca'); } else { g.fine = true; B.segna('due', true, 0); B.vai('fine'); } },
      annulla: () => { const g = B.S.g, m = g.st.pop(); if (!m || vinto) return; for (const [i, v] of m.reverse()) g.m[i] = v; suono.tocco(); B.salva(); mostra(); }, pulisci: () => { const g = B.S.g, s = []; if (vinto) return; g.m.forEach((x, i) => x && metti(i, 0, s)); g.st.push(s); suono.soffio(900, 0, .2, .05); B.salva(); mostra(); },
      aiuto, segui: () => { const p = spiego; spiego = null; p.fa(); B.salva(); mostra(); controlla(); suono.tocco(); }
    }
  });
})();
