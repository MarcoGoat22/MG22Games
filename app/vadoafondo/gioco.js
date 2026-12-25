// Vado a fondo: più la risposta è rara, più il gatto scende
(() => {
  const { $, $$, esc, b, seg, num, suono, uno, mischia } = B, H = () => innerHeight, FO = MARE.FONDO, A0 = 85;
  const I = d => `<svg class="fas" viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
  // un disegno per ogni profondità
  const FAS = [
    ['Boa', 'la dicono tutti', I('<path d="M24 7v7M14 34l4-20h12l4 20M10 34h28M16 24h16"/><path d="M4 41q5-4 10 0t10 0 10 0 10 0"/>')],
    ['Sardina', 'la dicono in tanti', I('<path d="M6 24q14-13 28 0q-14 13-28 0ZM34 24l9-7v14Z"/><circle cx="13" cy="22" r="1.500" fill="#0e3440"/><path d="M20 19v10M25 20v8"/>')],
    ['Tonno', 'non viene in mente a tutti', I('<path d="M4 25Q18 9 36 23Q20 39 4 25ZM36 23l8-11q-3 12 0 23ZM20 16l5-8 2 9M20 33l4 7 2-8"/><circle cx="11" cy="23" r="1.600" fill="#0e3440"/>')],
    ['Calamaro', 'la dicono in pochi', I('<path d="M24 3q10 9 7 21H17Q14 12 24 3ZM17 24q-6 9-1 20M21 25q-3 9 0 19M27 25q3 9 0 19M31 24q6 9 1 20M16 13l-7 5M32 13l7 5"/><circle cx="21" cy="19" r="1.500" fill="#0e3440"/><circle cx="27" cy="19" r="1.500" fill="#0e3440"/>')],
    ['Abisso', 'quasi nessuno ci arriva', I('<path d="M8 28q3-14 19-13 13 1 14 11 0 12-15 12-13 0-18-10ZM24 15q-1-10-9-9"/><circle cx="14" cy="7" r="3" fill="#f6bf62"/><circle cx="17" cy="23" r="2" fill="#0e3440"/><path d="M8 28l4 1 1 4 4-3 2 5 4-4 3 5"/>')],
    ['Perla nera', 'la più rara di tutte', I('<path d="M5 28q19-24 38 0-19 7-38 0ZM5 28q2 13 19 13t19-13"/><circle cx="24" cy="26" r="6.500" fill="#0e3440"/><path d="M21.500 23.500l1.500-1.500" stroke="#fff"/>')]
  ];
  const MET = DOM.METRI, LIV = { facile: 'Facile', misto: 'Misto', difficile: 'Difficile' };
  let T = 0, cor = false, vv = window.visualViewport;
  const g = () => B.S.g, L = () => B.S.lib;

  /* ---------- posizione del gatto rispetto a carte e tastiera ---------- */
  function posa() {
    const top = $('.dom')?.getBoundingClientRect().bottom || 90, giu = $('.esito')?.getBoundingClientRect().top || (vv && document.activeElement?.id === 'risp' ? vv.height : H());
    MARE.alto(Math.min(.86, Math.max(.16, ((top + giu) / 2 + 12) / H())));
  }
  vv?.addEventListener('resize', () => { if (document.activeElement?.id === 'risp') { scrollTo(0, 0); posa(); } });
  setInterval(() => { document.documentElement.style.setProperty('--penna', MARE.penna); }, 120);
  /* ---------- aria: il tempo scorre solo mentre si scrive ---------- */
  setInterval(() => {
    const G = g(); if (!cor || !G) return; const ora = performance.now(), dt = Math.min(.5, (ora - T) / 1000); T = ora; if (!$('#velo').hidden || document.hidden) return;
    const p = Math.ceil(G.aria); G.aria -= dt; const q = Math.ceil(G.aria); if (q !== p && q > 0 && q < 6) suono.nota(700 - q * 40, 0, .07, .05);
    if (G.m === 'palla') return palla(dt); disAria(); if (G.aria <= 0) { cor = false; scaduto(); }
  }, 100);
  const corri = () => { T = performance.now(); cor = true; };
  function disAria() { const G = g(), a = $('.aria'); if (!a) return; const n = Math.ceil(Math.max(0, G.aria) / G.max * 10); $$('i', a).forEach((x, i) => x.classList.toggle('via', i >= n)); a.classList.toggle('poca', G.aria < 6); $('b', a).textContent = Math.max(0, Math.ceil(G.aria)); }
  const aria = () => g().max ? `<div class="aria" role="timer" aria-label="Aria rimasta">${'<i></i>'.repeat(10)}<b></b></div>` : '';

  /* ---------- inizio ---------- */
  const MODI = [
    ['sette', 'Immersione', 'Sette domande, venticinque secondi l\'una. Quanto scendi?', '<path d="M30 6v22M22 21l8 9 8-9"/><path d="M8 38q5.500-5 11 0t11 0 11 0 11 0M8 47q5.500-5 11 0t11 0 11 0 11 0"/>'],
    ['giorno', 'Quella di oggi', '', '<rect x="10" y="12" width="40" height="38" rx="3"/><path d="M10 23h40M20 7v9M40 7v9"/><path d="M22 36q8-9 16 0-8 9-16 0ZM38 36l5-4v8Z"/>'],
    ['fondo', 'Senza fondo', 'Una bombola sola: le risposte rare danno aria. Tocchi il fondo a 10.935 metri?', '<rect x="20" y="16" width="20" height="36" rx="9"/><path d="M26 16v-6h8v6M22 10h16M20 28h20"/>'],
    ['insieme', 'Tutti giù', 'Da 2 a 8. Stessa domanda per tutti, poi ci si tuffa insieme.', '<circle cx="17" cy="20" r="8"/><circle cx="43" cy="20" r="8"/><circle cx="30" cy="36" r="8"/><path d="M17 28v18M43 28v18M30 44v10"/>'],
    ['palla', 'Pesce palla', 'Da 2 a 8. Rispondi e passa il telefono, prima che scoppi.', '<circle cx="31" cy="31" r="16"/><path d="M31 9v6M31 47v6M9 31h6M47 31h6M15.500 15.500l4 4M42.500 42.500l4 4M46.500 15.500l-4 4M15.500 46.500l4-4"/><circle cx="25" cy="28" r="2"/><circle cx="37" cy="28" r="2"/><path d="M28 36q3 3 6 0"/>']
  ];
  const oggiFatto = () => L().oggi?.g === B.giorno() ? L().oggi : null;
  function dettoModo(m) { const s = B.st(m); return m === 'giorno' ? (oggiFatto() ? `Fatta: ${num(oggiFatto().p)} metri. Domani ce n'è un'altra.` : 'Le stesse sette domande per tutti, solo per oggi.') : MODI.find(x => x[0] === m)[2] + (s.r ? ` <i>Record: ${num(s.r)} m</i>` : ''); }
  const viste = {
    home: () => `<section class="v casa" style="--h:${H()}px"><div class="cielo"><h1>Vado<br>a fondo</h1><p>Dai la risposta a cui non pensa nessuno.</p></div><div class="sotto">
      ${MODI.map(([m, n, , d], i) => `${i === 3 ? '<p class="quota">In compagnia, con un telefono solo</p>' : ''}<button class="modo carta ${i ? '' : 'primo'}" data-a="gioca" data-v="${m}"><svg viewBox="0 0 60 60" aria-hidden="true">${d}</svg><div><b>${n}</b><span>${dettoModo(m)}</span></div></button>`).join('')}
      <div class="carta opz"><div class="riga"><span>Domande</span>${seg('liv', Object.entries(LIV), 'Difficoltà')}</div><div class="riga"><span>Tempo per rispondere</span>${seg('tempo', [[25, '25 s'], [45, '45 s'], [0, 'Con calma']], 'Tempo')}</div>${b('argomenti', L().senza.length ? `Argomenti: ${Object.keys(DOM.GRUPPI).length - L().senza.length} su ${Object.keys(DOM.GRUPPI).length}` : 'Argomenti: tutti', 'sec')}</div>
      <div class="scure">${b('diario', `Diario ${L().visti.length}/${CREATURE.length}`, 'sec')}${b('regole', 'Come si gioca', 'sec')}</div></div></section>`,
    chi: () => { const G = L().scelta, p = G === 'palla'; return `<section class="v imm finale" style="--h:${H()}px"><div class="carta opz"><h2>${p ? 'Pesce palla' : 'Tutti giù'}</h2><p>${p ? 'Si risponde a turno alla stessa domanda, senza ripetere. Chi ha in mano il pesce quando scoppia perde una vita.' : 'Uno alla volta scrive in segreto, poi si scende tutti insieme. Due risposte uguali valgono la metà.'}</p>${B.campiNomi(2, 8)}<div class="riga"><span>${p ? 'Vite a testa' : 'Quante domande'}</span>${p ? seg('vite', [[2, '2'], [3, '3'], [4, '4']], 'Vite') : seg('giri', [[3, '3'], [5, '5'], [7, '7']], 'Domande')}</div>${b('via', 'Si parte')}</div></section>`; },
    gioco: () => PASSI[g().passo](),
    diario: () => `<section class="v diario"><h1>Diario</h1><p>${L().visti.length ? `Hai incontrato ${L().visti.length} abitanti del mare su ${CREATURE.length}. Toccane uno.` : 'Scendendo incontri gli abitanti del mare, ognuno alla sua profondità vera. Finiscono qui.'}</p><div class="specie">${[...CREATURE].sort((a, z) => a.da - z.da).map(c => { const s = L().visti.includes(c.id); return `<button data-a="creatura" data-v="${c.id}">${s ? `<canvas data-c="${c.id}"></canvas>` : '<div class="ignota">?</div>'}<div>${s ? c.nome : 'Ancora da vedere'}<br><small>${num(Math.max(1, c.da))}–${num(c.a)} m</small></div></button>`; }).join('')}</div></section>`
  };
  const dopo = {
    home: fermo => { MARE.sopra = null; MARE.scala = false; MARE.solo = true; MARE.incontri(null); MARE.gruppo = [{ x: .5, m: 60, k: Math.min(1.1, H() / 640 + .25), v: 0 }]; MARE.alto(.42); const v = $('.v'), su = () => MARE.vai(v.scrollTop / MARE.PPM); v.addEventListener('scroll', su, { passive: true }); su(); },
    chi: () => { MARE.gruppo = null; MARE.solo = false; MARE.alto(.42); MARE.vai(420); },
    diario: () => { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); MARE.ritratto(e.target, CREATURE.find(c => c.id === e.target.dataset.c)); } })); $$('[data-c]').forEach(c => o.observe(c)); },
    gioco: () => { const G = g(); disAria(); if (G.passo === 'scrivi') { const i = $('#risp'); i.focus({ preventScroll: true }); scrollTo(0, 0); } if (G.passo !== 'scende') posa(); }
  };

  /* ---------- schermate della partita ---------- */
  const lungo = q => q.length > 62 ? ' class="lungo"' : '';
  const foglia = () => { const G = g(), q = G.dq.q; return `<h2${lungo(q)}>${esc(q)}</h2>`; };
  const conta = () => { const G = g(); return G.m === 'fondo' ? `Domanda ${G.i + 1}, sei a ${num(G.prof)} m` : G.m === 'insieme' ? `${esc(B.nomi()[G.chi])}, domanda ${G.i + 1} di ${G.n}` : G.m === 'palla' ? '' : `Domanda ${G.i + 1} di ${G.n}`; };
  const campo = t => `<form class="scr" id="modulo" autocomplete="off"><input id="risp" type="text" enterkeyhint="send" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="60" aria-label="La tua risposta"><button class="b" type="submit">${t}</button></form>`;
  const viteHtml = () => { const G = g(), N = B.nomi(); return `<div class="vite">${N.map((n, i) => `<span class="${i === G.chi && G.vite[i] ? 'ora' : ''} ${G.vite[i] ? '' : 'fuori'}">${esc(n)} ${'<svg viewBox="0 0 13 17"><path d="M6.500 1Q12 8 12 11.500a5.500 5 0 0 1-11 0Q1 8 6.500 1Z"/></svg>'.repeat(G.vite[i])}</span>`).join('')}</div>`; };
  const PASSI = {
    passa: () => { const G = g(), n = esc(B.nomi()[G.chi]); return `<section class="v imm finale"><div class="carta passa"><p>${G.m === 'palla' ? 'Si riparte con una domanda nuova' : `Domanda ${G.i + 1} di ${G.n}`}</p><h2>Il telefono a ${n}</h2><p>${G.m === 'palla' ? 'Comincia tu. Appena rispondi, passalo a chi viene dopo.' : 'Gli altri guardano altrove: qui si scrive in segreto.'}</p>${G.m === 'palla' ? viteHtml() : ''}${b('pronto', 'Ce l\'ho io')}</div></section>`; },
    scrivi: () => { const G = g(); return `<section class="v imm"><div class="dom carta"><small>${conta()}</small>${foglia()}${campo('Giù')}<div class="dopo"><p id="nota" role="status"></p><button class="link" data-a="salta">Non mi viene</button></div>${aria()}</div></section>`; },
    scende: () => `<section class="v imm"><p class="metri">${num(g().da || 0)}<span>m</span></p></section>`,
    esito: () => { const G = g(), r = G.ult, u = G.i + 1 >= G.n; return `<section class="v imm"><p class="metri">${num(G.prof)}<span>m</span></p><div class="giu"><div class="esito carta"><div class="capo">${r.f < 0 ? I('<path d="M10 14q6-5 14 0t14 0M10 24q6-5 14 0t14 0M10 34q6-5 14 0t14 0"/>') : FAS[r.f][2]}<div><h2>${r.f < 0 ? (r.t ? 'Passata' : 'Aria finita') : esc(r.n)}</h2><p>${r.f < 0 ? 'Resti dove sei.' : `${FAS[r.f][0]}, ${FAS[r.f][1]}. <b>+${num(MET[r.f])} m</b>${G.m === 'fondo' ? ` e <b>+${r.a} s</b> d'aria` : ''}`}</p></div></div>${anche(r)}${b('avanti', G.m === 'fondo' ? (G.prof >= FO ? 'Sei sul fondo' : G.aria > 0 ? 'Ancora più giù' : 'Risali') : u ? 'Vedi fin dove sei arrivato' : 'Prossima domanda')}</div></div></section>`; },
    vota: () => { const G = g(), N = B.nomi(); return `<section class="v imm finale"><div class="carta"><h2>Vale?</h2><p style="margin-top:6px">${esc(G.dq.q)}. Queste non sono nella mia lista: decidete voi.</p><div class="voto">${G.risp.map((r, i) => r.dub ? `<div><span><b>${esc(r.n)}</b><br>di ${esc(N[i])}</span><button data-a="vale" data-v="${i}" aria-pressed="${!!r.si}">${r.si ? 'Vale' : 'Non vale'}</button></div>` : '').join('')}</div>${b('tuffo', 'Tutti giù')}</div></section>`; },
    tuffo: () => '<section class="v imm"></section>',
    visto: () => { const G = g(), N = B.nomi(), o = N.map((_, i) => i).sort((a, z) => G.risp[z].p - G.risp[a].p); return `<section class="v imm finale"><div class="esito carta"><p style="font-weight:700">${esc(G.dq.q)}</p><ul class="rias">${o.map(i => { const r = G.risp[i]; return `<li>${r.f < 0 ? '<span></span>' : FAS[r.f][2]}<div><b>${esc(N[i])}</b><small>${r.f < 0 ? (r.n ? `${esc(r.n)}: non vale` : 'niente') : esc(r.n) + (r.meta ? ', detta in due: metà' : '')}</small></div><strong>+${num(r.p)}</strong></li>`; }).join('')}</ul>${anche({ n: '' })}${b('avanti', G.i + 1 >= G.n ? 'Vedi la classifica' : 'Prossima domanda')}</div></div></section>`; },
    palla: () => { const G = g(); return `<section class="v imm"><div class="dom carta"><small id="turno">Tocca a ${esc(B.nomi()[G.chi])}</small>${foglia()}${campo('Passa')}<div class="dopo"><p id="nota" role="status"></p><button class="link" id="tavolo" data-a="tavolo" hidden>Per noi vale</button></div><div id="vite">${viteHtml()}</div></div></section>`; },
    scoppio: () => { const G = g(), N = B.nomi(), v = G.vite[G.chi], fine = G.vite.filter(Boolean).length < 2; return `<section class="v imm finale"><div class="esito carta"><h2>Scoppiato in mano a ${esc(N[G.chi])}</h2><p style="margin:6px 0 10px">${v ? (v === 1 ? 'Gli resta una vita sola.' : `Restano ${v} vite.`) : 'Vite finite: si guarda dalla barca.'} ${G.usate.size ? `Ne avevate dette ${G.usate.size}.` : ''}</p>${viteHtml()}${anche({ n: '' })}${b('avanti', fine ? 'Vedi chi ha vinto' : 'Altra domanda')}</div></section>`; },
    fine: () => FINI[g().m]()
  };
  const anche = r => { const G = g(), l = G.ese.filter(v => v.n !== r.n && !G.usate?.has?.(v.al[0])).slice(0, 5); return l.length ? `<div class="anche"><b>Si poteva dire anche</b>${l.map(v => `<span>${esc(v.n)} <u>${num(MET[v.f])}</u></span>`).join('')}</div>` : '<div class="anche"></div>'; };

  /* ---------- domanda, risposta, discesa ---------- */
  function domanda() { const G = g(); if (!G.ids[G.i]) G.ids.push(...DOM.scegli(8, { liv: G.i > 14 ? 'difficile' : L().liv, senza: L().senza, usate: [...G.ids, ...L().fatte] })); let giri = 0; do { if (giri) G.ids[G.i] = DOM.scegli(1, { liv: L().liv, senza: L().senza, usate: [...G.ids, ...L().fatte] })[0]; G.dq = DOM.fa(G.ids[G.i]); G.ese = G.dq.esempi(); } while (G.m === 'palla' && (G.dq.parola ? G.dq.l > 2 : G.dq.quante < 70) && ++giri < 40); if (G.m !== 'giorno') { L().fatte = [...L().fatte, G.ids[G.i]].slice(-160); } }
  function scrivi() { const G = g(); G.passo = 'scrivi'; if (G.m !== 'fondo') { G.aria = G.max; } B.vai('gioco'); if (G.max) corri(); else cor = false; }
  function nuova(m) {
    const n = m === 'sette' || m === 'giorno' ? 7 : m === 'insieme' ? L().giri : 999;
    B.S.g = { m, n, i: 0, ids: m === 'giorno' ? DOM.scegli(7, { r: B.semi(B.giorno() * 7919 + 13) }) : [], prof: 0, storia: [], max: m === 'fondo' ? 75 : L().tempo, aria: 0, nuovi: [] };
    const G = g(); MARE.gruppo = null; MARE.solo = m !== 'palla' && m !== 'insieme'; MARE.scala = true; MARE.triste = false; MARE.semina(m === 'giorno' ? B.giorno() : Math.random() * 1e9 | 0); MARE.vai(m === 'palla' ? 520 : A0);
    MARE.incontri(MARE.solo ? new Set(L().visti) : null, incontro);
    if (m === 'giorno') G.max = 25; if (m === 'fondo') G.aria = 75;
    if (m === 'insieme') { const k = B.nomi().length; G.tot = Array(k).fill(0); G.st = Array.from({ length: k }, () => ({ perle: 0, boe: 0, uguali: 0, vuote: 0, max: 0 })); G.primo = Math.floor(Math.random() * k); domanda(); return giro(); }
    if (m === 'palla') { const k = B.nomi().length; G.vite = Array(k).fill(L().vite); G.via = Array(k).fill(0); G.nvia = 0; G.st = Array.from({ length: k }, () => ({ dette: 0, rare: 0, fuori: 0, dub: 0 })); G.chi = Math.floor(Math.random() * k); domanda(); G.passo = 'passa'; return B.vai('gioco'); }
    domanda(); scrivi();
  }
  let ti = 0;
  function incontro(c) { L().visti = [...new Set([...L().visti, c.id])]; B.salva(true); const G = g(); G?.nuovi.push(c.nome); clearTimeout(ti); $('.incontro')?.remove(); if (B.S.f !== 'gioco' || !['scende'].includes(G?.passo)) return; const d = document.createElement('div'); d.className = 'incontro carta'; d.innerHTML = `<small>Primo incontro</small>${c.nome}`; $('.v').append(d); suono.nota(988, 0, .18, .05); suono.nota(1319, .1, .3, .05); ti = setTimeout(() => d.remove(), 2200); }
  const nota = t => { const n = $('#nota'); if (n) n.textContent = t; };
  // «Volevi dire…?»: si tocca, la parola va nella casella e parte
  const volevi = (f, altro = '') => { g().forse = f; const n = $('#nota'); if (n) n.innerHTML = `<button class="forse" type="button" data-a="volevi">Volevi dire <b>${esc(f)}</b>?</button>${altro}`; };
  document.addEventListener('mousedown', e => { if (e.target.closest('.forse')) e.preventDefault(); }); // la tastiera resta su
  function invia() {
    const G = g(), i = $('#risp'), t = i.value.trim(); if (!t) return; if (G.passo === 'palla') return inPalla(t, i);
    const r = G.dq.prova(t), no = !r || r.no || r.forse; if (G.m === 'insieme' && no && !r?.no && G.dub === t) return risposto({ n: t, al: [B.piatto(t)], k: B.piatto(t), f: 2, dub: 1 });
    if (no) { G.dub = t; i.classList.remove('no'); void i.offsetWidth; i.classList.add('no'); suono.nota(180, 0, .12, .07); r?.forse ? volevi(r.forse, G.m === 'insieme' ? '<span>Se no ripremi: deciderà il tavolo.</span>' : '') : nota(r?.no ? r.no + ': prova ancora.' : G.m === 'insieme' ? 'Non è nella mia lista. Ripremi se vuoi tenerla: deciderà il tavolo.' : 'Non ce l\'ho: prova con un\'altra.'); if (r?.no || G.m !== 'insieme') i.select(); return; }
    risposto(r);
  }
  function risposto(r) { cor = false; const G = g(); $('#risp')?.blur(); G.dub = ''; if (G.m === 'insieme') { G.risp[G.chi] = r; suono.soffio(500, 0, .3, .08, 1, 180); return dopoUno(); } scendi(r); }
  function scaduto() { const G = g(); $('#risp')?.blur(); suono.male(); if (G.m === 'insieme') { G.risp[G.chi] = { n: '', al: [], k: '', f: -1 }; return dopoUno(); } if (G.m === 'fondo') G.aria = 0; ferma0(0); }
  function ferma0(t) { const G = g(); G.ult = { n: '', f: -1, t }; G.storia.push({ q: G.dq.q, n: '', f: -1, p: 0 }); G.passo = 'esito'; MARE.triste = true; B.vai('gioco'); }
  function scendi(r) {
    const G = g(), p = MET[r.f]; G.ult = { n: r.n, f: r.f }; G.storia.push({ q: G.dq.q, n: r.n, f: r.f, p }); G.da = G.prof; G.prof = Math.min(FO, G.prof + p); MARE.triste = false;
    if (G.m === 'fondo') { G.ult.a = Math.max(3, Math.round([4, 9, 15, 21, 27, 40][r.f] * Math.pow(.975, G.i))); G.aria = Math.min(99, G.aria + G.ult.a); G.max = Math.max(G.max, G.aria); }
    G.passo = 'scende'; B.vai('gioco'); MARE.alto(.46); suono.soffio(900, .2, .5 + r.f * .12, .12, .7, 160);
    const m = $('.metri'), da = MARE.y, d0 = G.da, meta = A0 + G.prof * (FO - A0) / FO, em = document.createElement('em'); let i = -1; m?.append(em);
    MARE.tuffa(meta, 1.15 + p * .0021, r.f > 1, y => { const q = Math.min(1, Math.max(0, (y - da) / Math.max(1, meta - da))); if (m) m.firstChild.data = num(d0 + (G.prof - d0) * q);
      while (i < r.f && q * p >= MET[i + 1] - 1) { i++; if (i < r.f && q * p >= MET[i + 1] - 1) continue; suono.nota([523, 440, 370, 311, 262, 196][i], 0, .4, .06, 'sine'); em.textContent = FAS[i][0]; em.className = ''; void em.offsetWidth; em.className = 'su'; if (i === r.f) { MARE.arrivo(r.f); m?.classList.add('fatto'); if (i > 3) navigator.vibrate?.(i === 5 ? [30, 60, 90] : 30); if (i === 5) { suono.nota(784, .1, .5); suono.nota(1175, .22, .7); suono.nota(1568, .36, .8); } } } // ogni fascia attraversata si legge e suona: più si va giù più si spera
    }, () => { if (g() !== G || G.passo !== 'scende') return; const via = () => { if (g() !== G || G.passo !== 'scende') return; G.passo = 'esito'; B.vai('gioco'); }; r.f === 5 && !B.calmo() ? setTimeout(via, 550) : via(); });
  }
  function avanti() {
    const G = g(); if (G.m === 'fondo') { if (G.prof >= FO || G.aria <= 0) return fine(); } else if (G.m === 'palla') { if (G.vite.filter(Boolean).length < 2) return fine(); do G.chi = (G.chi + 1) % G.vite.length; while (!G.vite[G.chi]); G.i++; domanda(); G.passo = 'passa'; MARE.sopra = null; return B.vai('gioco'); }
    if (G.i + 1 >= G.n) return fine(); G.i++; MARE.triste = false; domanda(); if (G.m === 'insieme') { G.primo = (G.primo + 1) % G.tot.length; return giro(); } scrivi();
  }

  /* ---------- tutti giù ---------- */
  function giro() { const G = g(); G.risp = Array(G.tot.length); G.fatti = 0; G.chi = G.primo; G.passo = 'passa'; MARE.gruppo = null; MARE.solo = false; MARE.alto(.4); MARE.vai(60 + G.i * 40); B.vai('gioco'); }
  function dopoUno() { const G = g(); G.fatti++; if (G.fatti < G.tot.length) { G.chi = (G.chi + 1) % G.tot.length; G.passo = 'passa'; return B.vai('gioco'); } if (G.risp.some(r => r.dub)) { G.passo = 'vota'; return B.vai('gioco'); } tuffo(); }
  function tuffo() {
    const G = g(), k = G.tot.length, da = 70; G.risp.forEach(r => { if (r.dub && !r.si) r.f = -1; });
    G.risp.forEach((r, i) => { r.meta = r.f >= 0 && G.risp.some((s, j) => j !== i && s.f >= 0 && s.k === r.k); r.p = r.f < 0 ? 0 : MET[r.f] / (r.meta ? 2 : 1); G.tot[i] += r.p; const s = G.st[i]; if (r.f === 5) s.perle++; if (r.f === 0) s.boe++; if (r.meta) s.uguali++; if (r.f < 0) s.vuote++; s.max = Math.max(s.max, r.p); });
    G.passo = 'tuffo'; B.vai('gioco'); const N = B.nomi(), top = Math.max(...G.risp.map(r => r.p)), q = Math.min(.92, innerWidth / k / 78); MARE.alto(.4); MARE.vai(da); MARE.gruppo = G.risp.map((r, i) => ({ x: (i + .5) / k, m: da, fin: da + r.p, k: q, nome: k > 5 ? N[i].slice(0, 6) : N[i].slice(0, 11), v: 0 })); suono.soffio(900, .2, .8, .12, .7, 160);
    setTimeout(() => { if (g() !== G) return; MARE.scendi(da + top, 1 + top * .0032, y => MARE.gruppo?.forEach((o, i) => { const era = o.m; o.m = Math.min(o.fin, y); o.v = o.m < o.fin ? 300 : 0; o.triste = !G.risp[i].p; if (era < o.fin && o.m >= o.fin) { suono.nota(300 + i * 60, 0, .2, .07); MARE.sbuffo(o.x, o.m); } }), () => setTimeout(() => { if (g() !== G) return; G.passo = 'visto'; B.vai('gioco'); }, 500)); if (!top) { G.passo = 'visto'; B.vai('gioco'); } }, 700);
  }

  /* ---------- pesce palla ---------- */
  let gonfio = 0, bum = 0, occhi = 0;
  function viaPalla() { const G = g(); G.usate = new Set(); G.passo = 'palla'; G.tot = 32 + Math.random() * 26; G.aria = G.tot; G.dura = G.tot; G.dub = ''; gonfio = 0; bum = 0; MARE.sopra = pesce; B.vai('gioco'); corri(); }
  function palla(dt) { const G = g(); gonfio = 1 - Math.max(0, G.aria) / G.dura; if (G.aria > 0) return; cor = false; $('#risp')?.blur(); bum = .001; if (!--G.vite[G.chi]) G.via[G.chi] = ++G.nvia; G.st[G.chi].fuori++; suono.soffio(260, 0, .5, .3, .6, 60); suono.nota(110, 0, .4, .12, 'sawtooth', 40); navigator.vibrate?.(200); $('.dom')?.classList.add('no'); const D = G; setTimeout(() => { if (g() !== D) return; D.passo = 'scoppio'; B.vai('gioco'); }, 900); }
  function inPalla(t, i) {
    const G = g(); if (!cor) return; const r = G.dq.prova(t), no = !r || r.no || r.forse, dop = (!no || r?.forse) && G.usate.has(r.k);
    if (no || dop) { i.classList.remove('no'); void i.offsetWidth; i.classList.add('no'); suono.nota(180, 0, .12, .07); !dop && r?.forse ? volevi(r.forse) : nota(dop ? `${r.n || r.forse}: già detta!` : r?.no ? r.no + '.' : 'Non ce l\'ho.'); G.dub = r?.no || dop ? '' : t; $('#tavolo').hidden = !G.dub; i.select(); return; }
    passato(r.k, r.f, r.n);
  }
  function passato(k, f, n) { const G = g(), i = $('#risp'); G.usate.add(k); G.st[G.chi].dette++; if (f > 2) G.st[G.chi].rare++; const p = [0, 1, 2, 4, 5, 8][f]; G.aria = Math.min(G.dura, G.aria + p); suono.nota(500 + f * 80, 0, .12); suono.soffio(1400, 0, .15, .05); occhi = .3; do G.chi = (G.chi + 1) % G.vite.length; while (!G.vite[G.chi]); i.value = ''; i.focus({ preventScroll: true }); G.dub = ''; $('#tavolo').hidden = true; nota(p > 2 ? `${n}: rara, il pesce si sgonfia un po'!` : ''); $('#turno').textContent = 'Tocca a ' + B.nomi()[G.chi]; $('#vite').innerHTML = viteHtml(); }
  function pesce(x, W, H, GY, t, dt) {
    const tr = gonfio * gonfio, R = Math.min(W * .32, (H * .42)) * (.34 + gonfio * .66), cx = W / 2 + Math.sin(t * (6 + tr * 40)) * tr * 5, cy = GY + Math.sin(t * 1.6) * 6; occhi = Math.max(0, occhi - dt); x.lineJoin = x.lineCap = 'round';
    if (bum) { bum += dt; const q = Math.min(1, bum / .8); x.globalAlpha = 1 - q; for (let i = 0; i < 26; i++) { const a = i * 2.4, d = R * (.5 + 2.4 * (1 - Math.pow(1 - q, 3)) * (.5 + (i % 5) / 6)); x.fillStyle = i % 3 ? '#ffb35c' : '#fff6e4'; x.strokeStyle = '#0e3440'; x.lineWidth = 2; x.save(); x.translate(cx + Math.cos(a) * d, cy + Math.sin(a) * d + q * q * 60); x.rotate(a + q * 6); x.beginPath(); x.moveTo(-9, 6); x.lineTo(0, -12); x.lineTo(9, 6); x.closePath(); x.fill(); x.stroke(); x.restore(); } x.globalAlpha = 1; return; }
    const col = `rgb(255,${Math.round(196 - tr * 100)},${Math.round(104 - tr * 40)})`; x.strokeStyle = '#0e3440'; x.lineWidth = 2.6;
    const co = Math.sin(t * 7) * 6; x.fillStyle = '#ff9a52'; x.beginPath(); x.moveTo(cx + R * .9, cy); x.quadraticCurveTo(cx + R + 26, cy - 24 + co, cx + R + 34, cy - 20 + co); x.quadraticCurveTo(cx + R + 24, cy, cx + R + 34, cy + 20 + co); x.quadraticCurveTo(cx + R + 26, cy + 22 + co, cx + R * .9, cy + 4); x.fill(); x.stroke();
    const n = 18; x.fillStyle = '#fff6e4'; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .1, l = 5 + gonfio * 20; x.beginPath(); x.moveTo(cx + Math.cos(a - .09) * R, cy + Math.sin(a - .09) * R * .96); x.lineTo(cx + Math.cos(a) * (R + l), cy + Math.sin(a) * (R * .96 + l)); x.lineTo(cx + Math.cos(a + .09) * R, cy + Math.sin(a + .09) * R * .96); x.fill(); x.stroke(); }
    x.beginPath(); x.ellipse(cx, cy, R, R * .96, 0, 0, 7); x.fillStyle = col; x.fill(); x.save(); x.clip(); x.fillStyle = '#fff1d6'; x.beginPath(); x.ellipse(cx, cy + R * .75, R * 1.1, R * .62, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(160,70,20,.35)'; for (const [a, c, r] of [[-.5, -.62, .13], [.1, -.75, .1], [.55, -.5, .14], [.75, -.1, .08], [-.8, -.3, .08]]) { x.beginPath(); x.arc(cx + a * R, cy + c * R, r * R, 0, 7); x.fill(); } x.restore(); x.beginPath(); x.ellipse(cx, cy, R, R * .96, 0, 0, 7); x.stroke();
    for (const s of [-1, 1]) { const ex = cx + s * R * .36, ey = cy - R * .14, r = R * (.15 + tr * .06) + 3; x.beginPath(); x.arc(ex, ey, r, 0, 7); x.fillStyle = '#fff'; x.fill(); x.stroke(); x.beginPath(); if (occhi) { x.moveTo(ex - r * .6, ey); x.lineTo(ex + r * .6, ey); x.stroke(); } else { x.arc(ex + Math.sin(t) * r * .25, ey, r * (.5 - tr * .2), 0, 7); x.fillStyle = '#0e3440'; x.fill(); } x.beginPath(); x.moveTo(ex - r, ey - r * 1.35 - tr * 4 * 1); x.lineTo(ex + r, ey - r * 1.35 - s * tr * 5 * -1); x.stroke(); }
    x.beginPath(); x.ellipse(cx, cy + R * .3, R * .1 + 2, (R * .06 + 1.5) * (1 + tr * 1.4), 0, 0, 7); x.fillStyle = '#a8391a'; x.fill(); x.stroke();
    x.save(); x.translate(cx - R * .8, cy + R * .15); x.rotate(Math.sin(t * 11) * .4 + .4); x.beginPath(); x.ellipse(-9, 0, 14 + R * .05, 8, 0, 0, 7); x.fillStyle = '#ff9a52'; x.fill(); x.stroke(); x.restore();
  }

  /* ---------- fine ---------- */
  const TIT = [['Re del corallo', 'ha trovato più perle nere', i => g().st[i].perle], ['Capo dei bagnini', 'è rimasto più spesso attaccato alla boa', i => g().st[i].boe / 1.5], ['Telepatico suo malgrado', 'ha dato risposte uguali agli altri', i => g().st[i].uguali], ['Pesce muto', 'ha lasciato più caselle vuote', i => g().st[i].vuote * .9], ['Sommergibile', 'ha fatto il tuffo più profondo', i => g().st[i].max / 1000]],
    TITP = [['Mano di velluto', 'non gli è mai scoppiato in mano', i => g().st[i].fuori ? 0 : 1], ['Calamita per pesci', 'gli è scoppiato in mano più volte', i => g().st[i].fuori / 2], ['Enciclopedia bagnata', 'ha dato più risposte rare', i => g().st[i].rare / 3], ['Mitraglietta', 'ha dato più risposte di tutti', i => g().st[i].dette / 6]],
    BASE = [['Ammiraglio in pantofole', 'comanda la flotta dal divano'], ['Addetto agli stuzzichini', 'fondamentale a bordo'], ['Acciuga d\'onore', 'piccola ma saporita'], ['Mozzo con ambizioni', 'un giorno il timone sarà suo'], ['Ispettore delle onde', 'le ha contate tutte'], ['Cugino del polpo', 'otto idee, due mani'], ['Boa di riserva', 'sempre a galla'], ['Capitan Ciabatta', 'temuto in piscina']];
  function fine() {
    cor = false; const G = g(); G.fine = true; G.passo = 'fine'; MARE.sopra = null;
    if (G.m === 'insieme' || G.m === 'palla') { const k = B.nomi().length; G.tit = B.titoli(k, G.m === 'insieme' ? TIT : TITP, BASE); L().st[G.m] = { g: (L().st[G.m]?.g || 0) + 1, r: 0, tot: 0 }; B.salva(true); if (G.m === 'palla') { MARE.solo = true; MARE.scala = false; } else { MARE.gruppo = null; MARE.solo = true; } }
    else if (G.m === 'giorno') { if (!oggiFatto()) { L().oggi = { g: B.giorno(), p: G.prof }; B.segna('giorno', G.prof); } } else G.rec = B.segna(G.m, G.prof);
    suono.bene(); B.vai('gioco');
  }
  const punto = p => { const l = MARE.POSTI.filter(x => x[0] <= p).at(-1); return p >= FO ? 'Hai toccato il fondo del mare. Più giù non si va.' : l ? `Hai superato i ${num(l[0])} metri: ${l[1][0].toLowerCase() + l[1].slice(1)}.` : p > 200 ? 'Sei arrivato dove il sole comincia a sparire.' : 'Hai bagnato le zampe. È un inizio.'; };
  const storia = () => `<ul class="rias">${g().storia.slice(-24).map(s => `<li>${s.f < 0 ? '<span></span>' : FAS[s.f][2]}<div><b>${s.f < 0 ? 'Niente' : esc(s.n)}</b><small>${esc(s.q)}</small></div><strong>${s.p ? '+' + num(s.p) : '0'}</strong></li>`).join('')}</ul>`;
  const solo = () => { const G = g(); return `<section class="v imm finale"><div class="carta"><p class="tot">${num(G.prof)}<span>m</span></p><p style="font-weight:700;margin-top:8px">${G.rec ? 'Nuovo record! ' : ''}${punto(G.prof)}${G.nuovi.length ? ` Hai incontrato per la prima volta: ${G.nuovi.slice(0, 6).join(', ')}${G.nuovi.length > 6 ? ' e altri' : ''}.` : ''}</p>${storia()}<div class="opz">${G.m === 'giorno' ? '' : b('ancora', 'Ancora')}<div class="due">${b('copia', 'Copia il risultato', 'sec')}${b('_casa', 'Inizio', 'sec')}</div></div></div></section>`; };
  const gara = (val, ord) => { const G = g(), N = B.nomi(), o = N.map((_, i) => i).sort((a, z) => ord(z) - ord(a)); return `<section class="v imm finale"><div class="carta"><h2>Vince ${esc(N[o[0]])}</h2><ul class="rias">${o.map((i, k) => `<li><strong>${k + 1}</strong><div><b>${esc(N[i])}</b><small>${G.tit[i][0]}: ${G.tit[i][1]}</small></div><strong>${val(i)}</strong></li>`).join('')}</ul><div class="opz">${b('ancora', 'Rivincita')}<div class="due">${b('penitenza', 'Penitenza', 'sec')}${b('_casa', 'Inizio', 'sec')}</div></div><p style="font-size:15px;margin-top:10px">La penitenza, se vi va, tocca a ${esc(N[o.at(-1)])}.</p></div></section>`; };
  const FINI = { sette: solo, giorno: solo, fondo: solo, insieme: () => gara(i => num(g().tot[i]) + ' m', i => g().tot[i]), palla: () => gara(i => g().vite[i] ? 'in gioco' : 'fuori', i => g().vite[i] * 1000 + g().via[i]) };
  function copia() { const G = g(), t = `Vado a fondo${G.m === 'giorno' ? ', immersione ' + B.giorno() : ''}: ${num(G.prof)} metri\n` + G.storia.map(s => ['⚪', '🟢', '🔵', '🟣', '🟠', '⚫'][s.f] || '❌').join(''); const no = () => { B.apri(`<h2>Il tuo risultato</h2><p style="white-space:pre-line;-webkit-user-select:text;user-select:text">${esc(t)}</p>${b('chiudi', 'Chiudi')}`); }; try { navigator.clipboard.writeText(t).then(() => B.dico('Copiato: incollalo dove vuoi'), no); } catch { no(); } }

  /* ---------- argomenti e creature ---------- */
  function argomenti() { B.apri(`<h2>Argomenti</h2><p>Togli quelli che non ti piacciono.</p><div class="arg">${Object.entries(DOM.GRUPPI).map(([k, n]) => `<button data-a="togliArg" data-v="${k}" aria-pressed="${!L().senza.includes(k)}">${n}<span>${L().senza.includes(k) ? 'No' : 'Sì'}</span></button>`).join('')}</div>${b('chiudi', 'Fatto')}`); }
  const azioni = {
    gioca: v => { if (v === 'giorno' && oggiFatto()) return B.dico('Quella di oggi è già fatta. Torna domani.'); L().scelta = v; if (v === 'insieme' || v === 'palla') return B.prima(() => B.vai('chi')); B.prima(() => nuova(v)); },
    via: () => nuova(L().scelta), ancora: () => nuova(g().m), avanti, pronto: () => g().m === 'palla' ? viaPalla() : scrivi(), tuffo, copia, argomenti,
    salta: () => { const G = g(); cor = false; $('#risp')?.blur(); if (G.m === 'insieme') { G.risp[G.chi] = { n: '', al: [], k: '', f: -1 }; return dopoUno(); } if (G.m === 'fondo') { G.aria -= 6; if (G.aria <= 0) G.aria = 0; } ferma0(1); },
    vale: v => { const r = g().risp[+v]; r.si = !r.si; B.disegna(true); }, volevi: () => { const i = $('#risp'), f = g()?.forse; if (!i || !f || !$('.forse')) return; g().forse = ''; i.value = f; i.focus({ preventScroll: true }); nota(''); invia(); }, tavolo: () => { const G = g(); if (!cor || !G.dub) return; const k = B.piatto(G.dub); if (G.usate.has(k)) return nota('Già detta!'); G.st[G.chi].dub++; passato(k, 0, G.dub); },
    togliArg: v => { const s = L().senza; if (s.includes(v)) L().senza = s.filter(x => x !== v); else if (s.length < Object.keys(DOM.GRUPPI).length - 2) L().senza = [...s, v]; else return B.dico('Tienine almeno due.'); B.salva(true); argomenti(); if (B.S.f === 'home') B.disegna(true); },
    diario: () => { MARE.ferma(); B.vai('diario'); }, creatura: v => { const c = CREATURE.find(x => x.id === v), s = L().visti.includes(v); B.apri(s ? `<canvas id="ritr"></canvas><h2>${c.nome}</h2><p>${c.fatto}</p><p><b>Vive fra ${num(Math.max(1, c.da))} e ${num(c.a)} metri.</b></p>${b('chiudi', 'Chiudi')}` : `<h2>Ancora da vedere</h2><p>Si incontra fra ${num(Math.max(1, c.da))} e ${num(c.a)} metri di profondità.</p>${b('chiudi', 'Chiudi')}`); if (s) MARE.ritratto($('#ritr'), c); }
  };
  document.addEventListener('submit', e => { e.preventDefault(); invia(); });
  $('#mare').addEventListener('pointerdown', () => MARE.salta());

  /* ---------- regole ---------- */
  const FIG = [
    (x, w, h, d) => { d.sfondo(30, 700); x.save(); d.penna.off = [0, 0, 1, 1]; x.translate(w * .78, h * .3); x.scale(.55, .55); d.crea('tartaruga')(d.penna, 1); x.restore(); d.gatto(w * .3, h * .56, 1.05, { v: 0 }); fum(x, w * .46, h * .3, 'Cane', 'Boa: +100 m', '#fff6e4', w); fum(x, w * .46, h * .72, 'Ornitorinco', 'Tonno: +450 m', '#ff7d4f', w); },
    (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fcfd2'); g.addColorStop(.5, '#1c5a83'); g.addColorStop(1, '#0a0a24'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fff6e4'; const r = h / 6; FAS.forEach((f, i) => { x.fillStyle = i < 1 ? '#0e3440' : '#fff6e4'; x.font = '800 17px Piazzolla,serif'; x.textAlign = 'left'; x.fillText(f[0], 20 + i * w * .035, r * i + r * .66); x.textAlign = 'right'; x.fillText('+' + num(MET[i]) + ' m', w - 18, r * i + r * .66); }); },
    (x, w, h, d) => { d.sfondo(300, 1400); [.2, .5, .8].forEach((q, i) => d.gatto(w * q, h * [.34, .66, .48][i], .72, { v: 0, triste: !i })); }
  ];
  function fum(x, a, c, t, s, col, w) { x.font = '800 20px Piazzolla,serif'; x.textAlign = 'left'; x.fillStyle = col; x.strokeStyle = '#0e3440'; x.lineWidth = 1.5; x.beginPath(); x.rect(a, c - 24, w - a - 14, 48); x.fill(); x.stroke(); x.fillStyle = '#0e3440'; x.fillText(t, a + 12, c - 3); x.font = '600 15px Piazzolla,serif'; x.fillText(s, a + 12, c + 15); }
  B.avvia({
    chiave: 'vado-a-fondo', lib: { liv: 'misto', tempo: 25, senza: [], visti: [], fatte: [], giri: 5, vite: 3, scelta: '', oggi: null }, viste, dopo, azioni, leggere: ['diario', 'chi'],
    regole: [['<canvas id="fg"></canvas>', 'Ogni risposta è un tuffo', 'Ti chiedo, per esempio, un animale. Qualsiasi risposta giusta ti fa scendere, ma quelle a cui non pensa nessuno ti portano molto più giù.'], ['<canvas id="fg"></canvas>', 'Più è rara, più scendi', 'Dalla boa, che dicono tutti, alla perla nera. Se non è nella mia lista non perdi niente: riprova finché hai aria. Se sbagli una lettera ti chiedo cosa volevi dire.'], ['<canvas id="fg"></canvas>', 'Da soli o tutti insieme', 'In compagnia il telefono passa di mano. In Tutti giù le risposte uguali valgono la metà; in Pesce palla si risponde in fretta e senza ripetere.']],
    fonte: 'Quanto è rara una risposta l\'abbiamo stimato noi, dalle parole più usate in italiano e da elenchi curati a mano.',
    figura: i => MARE.figura($('#fg'), FIG[i]), chiuso: () => { if (cor) T = performance.now(); if (g()?.passo === 'scrivi' || g()?.passo === 'palla') $('#risp')?.focus({ preventScroll: true }); }, pausa: p => { if (!p) T = performance.now(); if (document.hidden) MARE.ferma(); else if (B.S.f !== 'diario') MARE.riparti(); },
    ferma: () => { cor = false; MARE.sopra = null; MARE.riparti(); }
  });
  MARE.monta($('#mare')); addEventListener('resize', () => { if (B.S.f === 'home') $('.casa')?.style.setProperty('--h', H() + 'px'); });
  document.fonts?.ready.then(() => { if ($('#fg')) return; });
  setTimeout(DOM.apri, 600);
})();
