// Via le ragnatele: quiz di calcio a risposte rare. Il nome che nessuno ricorda finisce sotto l'incrocio
(() => {
  const { $, $$, esc, b, seg, num, suono } = B, H = () => innerHeight, g = () => B.S.g, L = () => B.S.lib, GOL = DOM.GOL, vv = window.visualViewport;
  let T = 0, cor = false; const opz = () => ({ liv: L().liv, serieA: L().mondo === 'a' });

  /* ---------- la vignetta sta fra la domanda e la tastiera, o il riquadro in basso ---------- */
  function posa(subito) { const su = $('.dom')?.getBoundingClientRect().bottom || (B.S.f === 'home' ? H() * .15 : 70), giu = $('.esito')?.getBoundingClientRect().top || (B.S.f === 'home' ? H() * .5 : vv && document.activeElement?.id === 'risp' ? vv.height : H()); SCENA.area(su, Math.max(su + 130, giu), subito); }
  vv?.addEventListener('resize', () => { if (document.activeElement?.id === 'risp') { scrollTo(0, 0); posa(); } });
  /* ---------- tempo ---------- */
  setInterval(() => {
    const G = g(); if (!cor || !G) return; const ora = performance.now(), dt = Math.min(.5, (ora - T) / 1000); T = ora; if (!$('#velo').hidden || document.hidden) return;
    const p = Math.ceil(G.aria); G.aria -= dt; const q = Math.ceil(G.aria); if (q !== p && q > 0 && q < 6) suono.nota(420, 0, .05, .06, 'square'); disT(); if (G.m === 'torello') SCENA.torello({ resta: Math.max(0, G.aria / G.max) }); if (G.aria <= 0) { cor = false; scaduto(); }
  }, 100);
  const corri = () => { T = performance.now(); cor = true; };
  function disT() { const G = g(), a = $('.tempo'); if (!a || !G) return; $('i', a).style.transform = `scaleX(${Math.max(0, Math.min(1, G.aria / G.max))})`; a.classList.toggle('poca', G.aria < 6); $('b', a).textContent = Math.max(0, Math.ceil(G.aria)); }
  const tempo = () => g().max ? '<div class="tempo" role="timer" aria-label="Tempo rimasto"><u><i></i></u><b></b></div>' : '';

  /* ---------- pagine ---------- */
  const oggiFatto = () => L().oggi?.g === B.giorno() ? L().oggi : null, rec = m => B.st(m).r ? ` Record: ${num(B.st(m).r)}.` : '';
  const viste = {
    home: () => `<section class="v casa" style="--h:${H()}px"><div class="cop"><h1><span>Via le</span><span>ragnatele</span></h1></div><div class="tavola">
      <button class="modo largo" data-a="gioca" data-v="partita"><canvas data-m="partita" aria-hidden="true"></canvas><b>Partita</b><span>Sette domande. Più il nome è dimenticato, più il gol è bello.${rec('partita')}</span></button>
      <button class="modo" data-a="gioca" data-v="giorno"><canvas data-m="giorno" aria-hidden="true"></canvas><b>Quella di oggi</b><span>${oggiFatto() ? `Fatta: ${oggiFatto().p} su 700. Domani un'altra.` : 'Uguale per tutti, una volta sola.'}</span></button>
      <button class="modo" data-a="gioca" data-v="sfonda"><canvas data-m="sfonda" aria-hidden="true"></canvas><b>Sfonda la rete</b><span>Una domanda, tanti nomi, un minuto.${rec('sfonda')}</span></button>
      <button class="modo" data-a="gioca" data-v="torello"><canvas data-m="torello" aria-hidden="true"></canvas><b>Torello</b><span>Da 2 a 8. Un nome a testa, sempre più in fretta.</span></button>
      <button class="modo" data-a="gioca" data-v="rigori"><canvas data-m="rigori" aria-hidden="true"></canvas><b>Ai rigori</b><span>In due. Uno tira, l'altro para con un nome più raro.</span></button>
      <div class="vig opz"><div class="riga"><span>Domande</span>${seg('liv', [['normale', 'Normali'], ['difficile', 'Da malati']], 'Difficoltà')}</div><div class="riga"><span>Campionati</span>${seg('mondo', [['tutto', 'Tutto il mondo'], ['a', 'Solo Italia']], 'Campionati')}</div><div class="riga"><span>Tempo per rispondere</span>${seg('tempo', [[25, '25 s'], [45, '45 s'], [0, 'Con calma']], 'Tempo')}</div></div>
      <div class="scure">${b('regole', 'Come si gioca', 'sec')}</div></div></section>`,
    chi: () => { const r = L().scelta === 'rigori'; return `<section class="v imm finale"><div class="vig opz esito"><h2>${r ? 'Ai rigori' : 'Torello'}</h2><p>${r ? 'Chi tira risponde: più il nome è raro, più il tiro è difficile. Poi l\'altro ha venti secondi per pararlo con un nome ancora più raro, sulla stessa domanda.' : 'Stessa domanda, un nome a testa, senza ripetere. A ogni giro c\'è meno tempo. Chi resta muto perde un cuore.'}</p>${B.campiNomi(2, r ? 2 : 8)}<div class="riga"><span>${r ? 'Rigori a testa' : 'Cuori a testa'}</span>${r ? seg('rigori', [[3, '3'], [5, '5']], 'Rigori') : seg('cuori', [[2, '2'], [3, '3'], [4, '4']], 'Cuori')}</div>${r && storico() ? `<p>${storico()}</p>` : ''}${b('via', 'Fischio d\'inizio')}</div></section>`; },
    gioco: () => PASSI[g().passo]()
  };
  const coppia = () => B.nomi().slice(0, 2).map(B.piatto).sort().join('+'), storico = () => { const s = L().duelli[coppia()]; if (!s) return ''; const N = B.nomi(); return `Finora ${esc(N[0])} ${s[B.piatto(N[0])] || 0}, ${esc(N[1])} ${s[B.piatto(N[1])] || 0}.`; };
  const dopo = {
    home: () => { SCENA.modo('porta'); SCENA.pulisci(); const v = $('.v'); posa(true); v.onscroll = () => { if (!v.isConnected) return; const y = v.scrollTop; SCENA.area(H() * .15 - y, H() * .5 - y, true); }; v.onscroll(); },
    chi: () => { SCENA.modo('porta'); SCENA.pulisci(); posa(); },
    gioco: () => { const G = g(); disT(); if (['scrivi', 'sfonda', 'torello', 'para'].includes(G.passo)) { $('#risp').focus({ preventScroll: true }); scrollTo(0, 0); } if (G.passo !== 'tiro') posa(); }
  };
  const lungo = q => q.length > 52 ? ' class="lungo"' : '', campo = t => `<form class="scr" autocomplete="off"><input id="risp" type="text" enterkeyhint="send" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="40" aria-label="Il nome del calciatore"><button class="b" type="submit">${t}</button></form>`;
  const domBox = (su, t, sotto = '') => `<div class="dom vig"><small id="su">${su}</small><h2${lungo(g().dq.q)}>${esc(g().dq.q)}</h2>${campo(t)}<div class="dopo"><p id="nota" role="status"></p>${sotto}</div>${tempo()}</div>`;
  const CUO = '<svg viewBox="0 0 15 14"><path d="M7.500 13Q1 8 1 4.500a3.300 3.300 0 0 1 6.500-1 3.300 3.300 0 0 1 6.500 1Q14 8 7.500 13Z"/></svg>', cuori = () => { const G = g(); return `<div class="cuori">${B.nomi().map((n, i) => `<span class="${G.vite[i] ? '' : 'fuori'}">${esc(n)}${CUO.repeat(G.vite[i])}</span>`).join('')}</div>`; };
  const tabella = () => { const G = g(), N = B.nomi(); return `<div class="rig">${[0, 1].map(i => `<div><span>${esc(N[i])}</span>${Array.from({ length: Math.max(L().rigori, G.r[i].length) }, (_, k) => `<i class="${G.r[i][k] === 1 ? 'si' : G.r[i][k] === 0 ? 'no2' : ''}"></i>`).join('')}</div>`).join('')}</div>`; };
  const anche = r => { const l = g().ese.filter(v => v.n !== r?.n && !g().usate?.has(v.k)).slice(0, 5); return l.length ? `<div class="anche"><b>Potevi dire anche</b>${l.map(v => `<span>${esc(v.n)} <u>${v.v}</u></span>`).join('')}</div>` : '<div class="anche"></div>'; };
  const PASSI = {
    scrivi: () => { const G = g(); return `<section class="v imm">${domBox(G.m === 'rigori' ? `Tira ${esc(B.nomi()[G.chi])}` : `Domanda ${G.i + 1} di ${G.n}`, 'Tira', '<button class="link" data-a="salta">Non mi viene</button>')}</div></section>`; },
    tiro: () => `<section class="v imm"></section>`,
    esito: () => { const G = g(), r = G.ult; return `<section class="v imm"><div class="giu"><div class="esito vig"><div class="capo"><div><h2>${r.f < 0 ? (r.t ? 'Palla in tribuna' : 'Tempo scaduto') : esc(r.n)}</h2><p>${r.f < 0 ? 'Nessun nome, nessun gol.' : `${GOL[r.f][0]}: ${GOL[r.f][1]}.`}</p></div><strong>${r.v}</strong></div>${anche(r)}${b('avanti', G.i + 1 >= G.n ? 'Fischio finale' : 'Prossima domanda')}</div></div></section>`; },
    sfonda: () => `<section class="v imm">${domBox(`Reti sfondate: ${g().reti}`, 'Dentro', '<button class="link" data-a="cambia">Cambia domanda</button>')}<p class="segna">${g().p}</p></section>`,
    passa: () => { const G = g(), r = G.m === 'rigori', n = esc(B.nomi()[r && G.fase ? 1 - G.chi : G.chi]); return `<section class="v imm finale"><div class="vig passa esito"><p>${r ? (G.fase ? `${esc(B.nomi()[G.chi])} ha tirato con ${esc(G.ult.n)}: vale ${G.ult.v}.` : (G.oltre ? 'Si va a oltranza' : `Rigore numero ${G.r[G.chi].length + 1}`)) : 'Domanda nuova'}</p><h2>${r ? (G.fase ? `${n} in porta` : `${n} sul dischetto`) : `Comincia ${n}`}</h2><p>${r ? (G.fase ? `Per parare serve un nome che valga almeno ${G.ult.v}. Hai venti secondi.` : 'Prendi il telefono: la domanda arriva adesso.') : 'Di\' un nome, scrivilo e passa il telefono.'}</p>${r ? tabella() : cuori()}${b('pronto', r && G.fase ? 'Guantoni pronti' : 'Ci sono')}</div></section>`; },
    para: () => `<section class="v imm">${domBox(`${esc(B.nomi()[1 - g().chi])}, batti ${esc(g().ult.n)} (${g().ult.v})`, 'Para', '<button class="link" data-a="salta">Mi arrendo</button>')}</section>`,
    rigore: () => { const G = g(), e = G.esitoR; return `<section class="v imm"><div class="giu"><div class="esito vig"><h2>${e.gol ? (e.nessuno ? 'Gol di ' + esc(B.nomi()[G.chi]) : 'Gol!') : e.fuori ? 'Alle stelle' : 'Parata di ' + esc(B.nomi()[1 - G.chi])}</h2><p style="margin:5px 0 11px">${e.t}</p>${tabella()}${anche(G.ult)}${b('avanti', G.finita ? 'Fischio finale' : 'Prossimo rigore')}</div></div></section>`; },
    torello: () => `<section class="v imm">${domBox(`Tocca a ${esc(B.nomi()[g().chi])}`, 'Passa', '<button class="link" id="tavolo" data-a="tavolo" hidden>Per noi vale</button>')}</section>`,
    perso: () => { const G = g(), v = G.vite[G.chi], n = esc(B.nomi()[G.chi]); return `<section class="v imm"><div class="giu"><div class="esito vig"><h2>${v ? `Palla persa da ${n}` : `${n} va in mezzo`}</h2><p style="margin:5px 0 9px">${G.usate.size === 1 ? 'Avevate detto un nome.' : `Avevate detto ${G.usate.size} nomi.`}</p>${cuori()}${anche()}${b('avanti', G.vite.filter(Boolean).length < 2 ? 'Fischio finale' : 'Altra domanda')}</div></div></section>`; },
    fine: () => FINI[g().m]()
  };

  /* ---------- partita ---------- */
  function domanda(min) { const G = g(); if (!G.ids[G.i]) G.ids.push(...DOM.scegli(4, { ...opz(), min: min || 9, usate: [...G.ids, ...L().fatte] })); if (!G.ids[G.i]) { L().fatte = []; G.ids.push(...DOM.scegli(4, { ...opz(), min: min || 9, usate: G.ids })); } G.dq = DOM.fa(G.ids[G.i]); G.ese = G.dq.esempi(); if (G.m !== 'giorno') L().fatte = [...L().fatte, G.ids[G.i]].slice(-300); }
  const nota = t => { const n = $('#nota'); if (n) n.textContent = t; };
  // «Volevi dire…?»: si tocca, la parola va nella casella e parte
  const volevi = (f, altro = '') => { g().forse = f; const n = $('#nota'); if (n) n.innerHTML = `<button class="forse" type="button" data-a="volevi">Volevi dire <b>${esc(f)}</b>?</button>${altro}`; };
  document.addEventListener('mousedown', e => { if (e.target.closest('.forse')) e.preventDefault(); }); // la tastiera resta su
  function scrivi() { const G = g(); G.passo = 'scrivi'; G.max = G.m === 'giorno' ? 25 : L().tempo; G.aria = G.max; SCENA.palla(); SCENA.umore('calmo'); if (G.m !== 'rigori') SCENA.campo((G.c0 || 0) + G.i); B.vai('gioco'); G.max ? corri() : cor = false; }
  function nuova(m) {
    B.S.g = { m, n: 7, i: 0, ids: m === 'giorno' ? DOM.scegli(7, { r: B.semi(B.giorno() * 6151 + 5) }) : m === 'partita' ? DOM.scegli(7, { ...opz(), usate: L().fatte }) : [], p: 0, storia: [], max: 0, aria: 0, c0: Math.floor(Math.random() * 5) };
    const G = g(); SCENA.campo(G.c0); SCENA.modo(m === 'torello' ? 'torello' : 'porta'); SCENA.pulisci(m === 'sfonda' ? { senza: 1, senzaPalla: 1 } : {}); SCENA.viaTorello();
    if (m === 'sfonda') { G.reti = 0; G.usate = new Set(); G.nomi = 0; G.max = G.aria = 60; G.somma = 0; domanda(25); G.passo = 'sfonda'; B.vai('gioco'); return corri(); }
    if (m === 'rigori') { while (L().nomi.length > 2) L().nomi.pop(); G.r = [[], []]; G.primo = G.chi = Math.random() < .5 ? 0 : 1; G.fase = 0; G.st = [0, 1].map(() => ({ par: 0, somma: 0 })); domanda(12); G.passo = 'passa'; SCENA.vista({ portiere: 1 - G.chi }); return B.vai('gioco'); }
    if (m === 'torello') { const k = B.nomi().length; G.vite = Array(k).fill(L().cuori); G.via = Array(k).fill(0); G.nv = 0; G.st = Array.from({ length: k }, () => ({ dette: 0, rare: 0, facili: 0, somma: 0 })); G.chi = Math.floor(Math.random() * k); G.usate = new Set(); domanda(35); SCENA.torello({ n: k, vite: G.vite, nomi: B.nomi().map(n => n.slice(0, 9)), chi: G.chi, da: G.chi, resta: 1, ko: -1 }); G.passo = 'passa'; return B.vai('gioco'); }
    domanda(); scrivi();
  }
  const scuoti = i => { i.classList.remove('no'); void i.offsetWidth; i.classList.add('no'); suono.nota(150, 0, .13, .08, 'square'); i.select(); };
  const perche = r => r?.no ? `${r.no}: qui non mi risulta.` : 'Non lo conosco: prova un altro nome.';
  const dillo = r => r?.forse ? volevi(r.forse) : nota(perche(r));
  function invia() {
    const G = g(), i = $('#risp'); if (!i) return; const t = i.value.trim(); if (!t) return; const r = G.dq.prova(t), no = !r || r.no || r.forse;
    if (G.passo === 'scrivi') { if (no) { dillo(r); return scuoti(i); } cor = false; i.blur(); return tira(r); }
    if (G.passo === 'para') { if (no) { dillo(r); return scuoti(i); } if (r.k === G.ult.k) { nota('È lo stesso nome!'); return scuoti(i); } if (r.v < G.ult.v) { nota(`${r.n} vale ${r.v}: non ci arrivi.`); return scuoti(i); } cor = false; i.blur(); return finisciRigore({ para: r }); }
    if (!cor) return; const dop = (!no || r?.forse) && G.usate.has(r.k); if (no || dop) { dop ? nota(`${r.n || r.forse}: già detto!`) : dillo(r); G.dub = !r ? t : ''; const v = $('#tavolo'); if (v) v.hidden = !G.dub; return scuoti(i); }
    G.usate.add(r.k); i.value = ''; i.focus({ preventScroll: true }); if (G.passo === 'sfonda') return dentro(r); passaPalla(r);
  }
  function tira(r) { const G = g(); G.ult = { ...r }; G.passo = 'tiro'; if (G.m === 'rigori') { G.fase = 1; G.passo = 'passa'; return B.vai('gioco'); } G.p += r.v; G.storia.push({ q: G.dq.q, n: r.n, f: r.f, v: r.v }); B.vai('gioco'); SCENA.area(H() * .1, H() * .74); SCENA.tira(r.f, () => { if (g() !== G) return; G.passo = 'esito'; B.vai('gioco'); }); }
  function nulla(t) { const G = g(); G.ult = { n: '', f: -1, v: 0, t }; G.storia.push({ q: G.dq.q, n: '', f: -1, v: 0 }); G.passo = 'tiro'; B.vai('gioco'); SCENA.area(H() * .1, H() * .74); SCENA.tira('fuori', () => { if (g() !== G) return; G.passo = 'esito'; B.vai('gioco'); }); }
  function scaduto(t) { const G = g(); $('#risp')?.blur(); if (G.m === 'sfonda') return fine(); if (G.m === 'torello') return perdi(); if (G.passo === 'para') return finisciRigore({}); if (G.m === 'rigori') return finisciRigore({ fuori: 1 }); nulla(t); }
  /* sfonda la rete */
  const PIENA = 34;
  function dentro(r) { const G = g(), n = Math.max(1, Math.round(r.v / 10)); G.nomi++; G.p += n; G.somma += n; G.best = !G.best || r.v > G.best.v ? r : G.best; SCENA.gonfia(n); suono.nota(400 + n * 60, 0, .1); suono.soffio(700, 0, .15, .15, .8, 200); nota(`${r.n}: ${n === 1 ? 'un pallone' : n + ' palloni'}.`); $('.segna').textContent = G.p; if (G.somma >= PIENA) { G.somma = 0; G.reti++; cor = false; G.aria = Math.min(75, G.aria + 12); setTimeout(() => { if (g() !== G) return; SCENA.scoppia(); setTimeout(() => { if (g() !== G || G.fine) return; nuovaRete(); nota('Rete sfondata: 12 secondi in più!'); }, 1300); }, 350); } }
  function nuovaRete() { const G = g(); G.i++; G.usate = new Set(); domanda(25); SCENA.pulisci({ senza: 1, senzaPalla: 1 }); B.vai('gioco'); G.max = Math.max(60, G.aria); corri(); }
  /* torello */
  const limite = G => Math.max(5, 14 - Math.floor(G.usate.size / G.vite.filter(Boolean).length) * 1.5);
  function giraT() { const G = g(); G.usate = new Set(); G.dub = ''; G.max = G.aria = 16; G.passo = 'torello'; SCENA.torello({ chi: G.chi, vite: [...G.vite], ko: -1, resta: 1 }); B.vai('gioco'); corri(); }
  function passaPalla(r) { const G = g(), s = G.st[G.chi]; s.dette++; s.somma += r.v; if (r.v > 69) s.rare++; if (r.v < 25) s.facili++; suono.nota(300 + r.v * 4, 0, .1); suono.soffio(900, 0, .1, .15, .9, 300); do G.chi = (G.chi + 1) % G.vite.length; while (!G.vite[G.chi]); G.max = G.aria = limite(G); G.dub = ''; $('#tavolo').hidden = true; nota(r.v > 84 ? `${r.n}: che nome!` : ''); $('#su').textContent = 'Tocca a ' + B.nomi()[G.chi]; SCENA.torello({ chi: G.chi, resta: 1 }); disT(); }
  function perdi() { const G = g(); if (!--G.vite[G.chi]) G.via[G.chi] = ++G.nv; suono.nota(880, 0, .35, .09, 'square'); suono.nota(880, .4, .6, .09, 'square'); SCENA.torello({ vite: G.vite.map((v, i) => i === G.chi ? 1 : v), ko: G.chi, resta: 0 }); SCENA.dici('FIIIII!', 66); G.passo = 'tiro'; B.vai('gioco'); SCENA.area(80, H() - 40); setTimeout(() => { if (g() !== G) return; SCENA.torello({ vite: [...G.vite], ko: G.vite[G.chi] ? G.chi : -1 }); G.passo = 'perso'; B.vai('gioco'); }, 1300); }
  /* rigori */
  function finisciRigore({ para, fuori }) {
    const G = g(), N = B.nomi(), gol = !para && !fuori; $('#risp')?.blur(); G.r[G.chi].push(gol ? 1 : 0); if (para) G.st[1 - G.chi].par++; if (!fuori) G.st[G.chi].somma += G.ult.v; else G.ult = null;
    G.esitoR = { gol, fuori, nessuno: 1, t: fuori ? `${esc(N[G.chi])} non ha trovato un nome in tempo.` : gol ? `Con ${esc(G.ult.n)}, da ${G.ult.v}. ${GOL[G.ult.f][0]}.` : `${esc(para.n)} (${para.v}) ferma ${esc(G.ult.n)} (${G.ult.v}).` };
    const [a, c] = G.r, sa = a.reduce((s, v) => s + v, 0), sc = c.reduce((s, v) => s + v, 0), n = L().rigori, pari = a.length === c.length; G.finita = a.length >= n && c.length >= n ? pari && sa !== sc : sa > sc + Math.max(0, n - c.length) || sc > sa + Math.max(0, n - a.length); G.oltre = a.length >= n && c.length >= n && !G.finita;
    G.passo = 'tiro'; B.vai('gioco'); SCENA.palla(); SCENA.vista({ portiere: 1 - G.chi }); SCENA.area(H() * .1, H() * .74); SCENA.tira(fuori ? 'fuori' : para ? 'parata' : G.ult.f, () => { if (g() !== G) return; G.passo = 'rigore'; B.vai('gioco'); });
  }
  function avanti() {
    const G = g(); if (G.m === 'rigori') { if (G.finita) return fine(); G.chi = 1 - G.chi; G.fase = 0; G.i++; domanda(12); G.passo = 'passa'; SCENA.palla(); SCENA.vista({ portiere: 1 - G.chi }); return B.vai('gioco'); }
    if (G.m === 'torello') { if (G.vite.filter(Boolean).length < 2) return fine(); do G.chi = (G.chi + 1) % G.vite.length; while (!G.vite[G.chi]); G.i++; domanda(35); G.passo = 'passa'; SCENA.torello({ chi: G.chi, ko: -1, resta: 1, vite: [...G.vite] }); return B.vai('gioco'); }
    if (G.i + 1 >= G.n) return fine(); G.i++; domanda(); scrivi();
  }

  /* ---------- fine ---------- */
  const TIT = [['Album vivente', 'ha tirato fuori più nomi dimenticati', i => g().st[i].rare / 2], ['Bomber da spiaggia', 'ha detto i nomi che sanno tutti', i => g().st[i].facili / 3], ['Regista', 'ha dato più palloni di tutti', i => g().st[i].dette / 5], ['Cuore intatto', 'non ha mai perso palla', i => g().vite[i] === L().cuori ? 1 : 0]], BASE = [['Raccattapalle scelto', 'sempre al posto giusto'], ['Riserva di lusso', 'entra e cambia poco'], ['Presidente onorario', 'paga lui, forse'], ['Guardalinee miope', 'era in linea, giura'], ['Magazziniere', 'le maglie almeno sono pulite'], ['Tifoso a casa', 'urlava benissimo'], ['Mister mancato', 'aveva capito tutto prima'], ['Quarto uomo', 'con la lavagnetta in mano']];
  function fine() {
    cor = false; const G = g(); G.fine = true; G.passo = 'fine'; if (G.m === 'giorno') { if (!oggiFatto()) { L().oggi = { g: B.giorno(), p: G.p }; B.segna('giorno', G.p); } } else if (G.m === 'partita' || G.m === 'sfonda') G.rec = B.segna(G.m, G.p); else if (G.m === 'torello') { G.tit = B.titoli(B.nomi().length, TIT, BASE); B.salva(true); } else { const [a, c] = G.r.map(r => r.reduce((s, v) => s + v, 0)); G.vince = a > c ? 0 : 1; G.gol = [a, c]; const k = coppia(), n = B.piatto(B.nomi()[G.vince]); (L().duelli[k] ||= {})[n] = (L().duelli[k][n] || 0) + 1; B.salva(true); }
    [523, 659, 784, 1047].forEach((f, i) => suono.nota(f, i * .1, .3)); if (G.m === 'torello') { SCENA.modo('porta'); } SCENA.pulisci({ portiere: G.m === 'rigori' ? G.vince : 0 }); SCENA.umore('festa'); SCENA.coriandoli(); B.vai('gioco');
  }
  const voto = p => p < 120 ? 'Hai segnato solo a porta vuota.' : p < 240 ? 'Gol sporchi, ma contano.' : p < 360 ? 'Una buona partita: la memoria c\'è.' : p < 480 ? 'Da album delle figurine completo.' : p < 580 ? 'Ti ricordi anche i terzi portieri.' : 'Il ragno ha chiesto il trasferimento.';
  const tasti = extra => `<div class="opz">${extra || b('ancora', 'Ancora')}<div class="due">${b('copia', 'Copia', 'sec')}${b('_casa', 'Inizio', 'sec')}</div></div>`;
  const solo = () => { const G = g(); return `<section class="v imm finale"><div class="vig esito"><p class="tot">${G.p}<span>su 700</span></p><p style="margin-top:12px">${G.rec ? 'Nuovo record! ' : ''}${voto(G.p)}</p><ul class="rias">${G.storia.map(s => `<li class="f${s.f}"><span></span><div><b>${s.f < 0 ? 'Niente' : esc(s.n)}</b><small>${esc(s.q)}${s.f < 0 ? '' : '. ' + GOL[s.f][0]}</small></div><strong>${s.v}</strong></li>`).join('')}</ul>${G.m === 'giorno' ? `<div class="due">${b('copia', 'Copia', 'sec')}${b('_casa', 'Inizio')}</div>` : tasti()}</div></section>`; };
  const FINI = {
    partita: solo, giorno: solo,
    sfonda: () => { const G = g(); return `<section class="v imm finale"><div class="vig esito"><p class="tot">${G.p}<span>palloni</span></p><p style="margin:12px 0 14px">${G.rec ? 'Nuovo record! ' : ''}${G.reti ? (G.reti === 1 ? 'Una rete sfondata' : G.reti + ' reti sfondate') : 'La rete ha retto'}, con ${G.nomi === 1 ? 'un nome' : G.nomi + ' nomi'}. ${G.best ? `Il più raro: ${esc(G.best.n)}, ${G.best.v}.` : ''}</p>${anche()}${tasti()}</div></section>`; },
    torello: () => { const G = g(), N = B.nomi(), o = N.map((_, i) => i).sort((a, z) => (G.vite[z] * 100 + G.via[z]) - (G.vite[a] * 100 + G.via[a])); return `<section class="v imm finale"><div class="vig esito"><h2>Vince ${esc(N[o[0]])}</h2><ul class="rias">${o.map((i, k) => `<li><canvas data-t="${i}" data-u="${k ? k === o.length - 1 ? 'ko' : 'pronto' : 'felice'}"></canvas><div><b>${esc(N[i])}</b><small>${G.tit[i][0]}: ${G.tit[i][1]}</small></div><strong>${k + 1}</strong></li>`).join('')}</ul><div class="opz">${b('ancora', 'Rivincita')}<div class="due">${b('penitenza', 'Penitenza', 'sec')}${b('_casa', 'Inizio', 'sec')}</div></div><p style="font-size:16px;margin-top:12px">La penitenza, se vi va, tocca a ${esc(N[o.at(-1)])}.</p></div></section>`; },
    rigori: () => { const G = g(), N = B.nomi(); return `<section class="v imm finale"><div class="vig esito"><h2>Vince ${esc(N[G.vince])}</h2><p class="tot" style="margin:8px 0 10px">${G.gol[0]}–${G.gol[1]}</p>${tabella()}<p style="margin:12px 0">${G.st[G.vince].par ? `${esc(N[G.vince])}: ${G.st[G.vince].par === 1 ? 'una parata' : G.st[G.vince].par + ' parate'}. ` : ''}${storico()}</p><div class="opz">${b('ancora', 'Rivincita')}<div class="due">${b('penitenza', 'Penitenza', 'sec')}${b('_casa', 'Inizio', 'sec')}</div></div></div></section>`; }
  };
  function copia() { const G = g(), t = G.m === 'sfonda' ? `Via le ragnatele, Sfonda la rete: ${G.p} palloni e ${G.reti} reti sfondate` : `Via le ragnatele${G.m === 'giorno' ? ', giorno ' + B.giorno() : ''}: ${G.p} su 700\n` + G.storia.map(s => ['⚽', '🥅', '💥', '🥄', '🕸️'][s.f] || '❌').join(''), no = () => B.apri(`<h2>Il tuo risultato</h2><p style="white-space:pre-line;-webkit-user-select:text;user-select:text">${esc(t)}</p>${b('chiudi', 'Chiudi')}`); try { navigator.clipboard.writeText(t).then(() => B.dico('Copiato: incollalo dove vuoi'), no); } catch { no(); } }
  // i disegnini delle modalità, in cima a ogni tasto
  const MINI = {
    partita: q => { const { x, W, H } = q; x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(-10, H * .2); x.lineTo(W * .8, H * .2); x.lineTo(W * .8, H + 10); x.stroke(); q.tela(W * .8 - 4, H * .2 + 4, 1.25, -1); q.ragnetto(W * .45, H * .72, 1.05, 'teme'); q.pallone(W * .66, H * .34, 17, .5); },
    giorno: q => { const { x, W, H } = q; x.fillStyle = 'rgba(255,255,255,.16)'; x.beginPath(); x.arc(W / 2, H * 1.05, 66, 0, 7); x.fill(); x.fillStyle = '#fff'; q.riq(W / 2 - 27, 15, 54, 54, 11); x.fill(); x.fillStyle = '#ff5a5f'; q.riq(W / 2 - 27, 15, 54, 17, 8); x.fill(); x.fillStyle = '#17214f'; for (const d of [-13, 13]) { q.riq(W / 2 + d - 3, 9, 6, 13, 3); x.fill(); } x.font = '29px "Lilita One",Impact,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(new Date().getDate(), W / 2, 52); q.pallone(W / 2 + 40, 58, 12, .3); },
    sfonda: q => { const { x, W, H } = q; x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 2; for (let i = -1; i < 14; i++) { x.beginPath(); x.moveTo(i * 15, 0); x.quadraticCurveTo(i * 15 + (i * 15 - W / 2) * -.1, H * .6, i * 15, H); x.moveTo(0, i * 15 + 4); x.quadraticCurveTo(W / 2, i * 15 + 22, W, i * 15 + 4); x.stroke(); } [[.26, .72], [.5, .76], [.74, .7], [.38, .38], [.63, .36]].forEach(([a, c], i) => q.pallone(W * a, H * c, 15, i)); },
    torello: q => { const { W, H } = q; q.testa(W * .22, H * .62, 19, 1, 'felice'); q.testa(W * .78, H * .62, 19, 7, 'pronto'); q.testa(W * .5, H * .58, 21, 5, 'urlo'); q.pallone(W * .64, 14, 9, .4); },
    rigori: q => { const { x, W, H } = q; q.testa(W * .24, H * .58, 22, 0, 'pronto'); q.testa(W * .77, H * .58, 22, 4, 'urlo'); x.fillStyle = '#ffc72e'; x.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 10 * Math.PI, r = i % 2 ? 11 : 17; x.lineTo(W / 2 + Math.cos(a) * r, H * .5 + Math.sin(a) * r); } x.fill(); q.pallone(W / 2, H * .5, 10, .2); }
  };
  const minis = () => $$('canvas[data-m]').forEach(c => SCENA.figura(c, MINI[c.dataset.m])), dh = dopo.home; dopo.home = f => { minis(); dh(f); };
  const facce = () => $$('canvas[data-t]').forEach(c => SCENA.figura(c, q => q.testa(q.W / 2, q.H / 2 + 3, q.W * .33, +c.dataset.t, c.dataset.u))), dg = dopo.gioco; dopo.gioco = f => { dg(f); facce(); };
  const azioni = {
    gioca: v => { if (v === 'giorno' && oggiFatto()) return B.dico('Quella di oggi è già fatta. Torna domani.'); L().scelta = v; if (v === 'rigori') { L().nomi = L().nomi.slice(0, 2); } B.prima(() => v === 'torello' || v === 'rigori' ? B.vai('chi') : nuova(v)); },
    via: () => nuova(L().scelta), ancora: () => nuova(g().m), avanti, copia, salta: () => { cor = false; scaduto(1); },
    pronto: () => { const G = g(); if (G.m === 'torello') return giraT(); if (G.fase) { G.passo = 'para'; G.max = G.aria = 20; B.vai('gioco'); return corri(); } scrivi(); if (!G.max) { G.max = G.aria = 45; B.disegna(true); corri(); } },
    cambia: () => { const G = g(); if (!cor || G.aria < 6) return; G.aria -= 5; const s = G.somma; cor = false; nuovaRete(); G.somma = 0; nota('Cinque secondi in meno, e la rete si svuota.'); }, volevi: () => { const i = $('#risp'), f = g()?.forse; if (!i || !f || !$('.forse')) return; g().forse = ''; i.value = f; i.focus({ preventScroll: true }); nota(''); invia(); }, tavolo: () => { const G = g(); if (!cor || !G.dub) return; const k = B.piatto(G.dub); if (G.usate.has(k)) return nota('Già detto!'); G.usate.add(k); const i = $('#risp'); i.value = ''; i.focus({ preventScroll: true }); passaPalla({ n: G.dub, v: 20 }); }
  };
  document.addEventListener('submit', e => { e.preventDefault(); invia(); });
  const FIG = [q => { q.campo(0); q.set({ vista: { portiere: 0 } }); q.posa({}); }, q => { q.campo(2); const G = q.porta(); q.set({ tiro: { tipo: 4, lato: 1, q: 1, fx: q.W / 2 + G.w * .43, fy: G.gy - G.h * .87, T: q.TIRI[4], arr: .5, palo: 0 }, vista: { tele: [1, 0] }, ragno: { u: 'cade', giu: .8, v: 0 } }); q.posa({ f: () => q.set({ scritta: ['CRAAAC!', q.W * .36, q.H * .3, 44] }) }); }, q => { const x = q.x; x.fillStyle = '#4cb944'; x.fillRect(0, 0, q.W, q.H); x.fillStyle = '#5fca50'; for (let i = 0; i < 6; i += 2) x.fillRect(i * q.W / 6, 0, q.W / 6, q.H); [['felice', .2, .34], ['urlo', .5, .6], ['pronto', .8, .36]].forEach(([u, a, c], i) => q.testa(q.W * a, q.H * c, 34, [1, 5, 7][i], u)); q.pallone(q.W * .62, q.H * .26, 17, .4); }];
  B.avvia({
    chiave: 'via-le-ragnatele', lib: { liv: 'normale', mondo: 'tutto', tempo: 25, fatte: [], cuori: 3, rigori: 5, scelta: '', oggi: null, duelli: {} }, viste, dopo, azioni, leggere: ['chi'],
    regole: [['<canvas id="fg"></canvas>', 'Ti chiedo un calciatore', 'Per esempio, uno che ha giocato nel Milan. Basta il cognome, e se sbagli una lettera ti chiedo se volevi dire quello.'], ['<canvas id="fg"></canvas>', 'Il nome raro va all\'incrocio', 'Il più famoso segna a porta vuota e vale pochi punti. Quello che ricordi solo tu finisce sotto le ragnatele e vale fino a 100.'], ['<canvas id="fg"></canvas>', 'Da soli, in due, in tanti', 'Un nome sbagliato non costa niente, finché c\'è tempo. In compagnia il telefono passa di mano.']],
    fonte: 'Cinquemila calciatori, soprattutto dal 1990 a giugno 2026, da raccolte aperte con dati Transfermarkt. Quanto è raro un nome l\'abbiamo stimato noi.',
    figura: i => SCENA.figura($('#fg'), FIG[i]), chiuso: () => { if (cor) T = performance.now(); $('#risp')?.focus({ preventScroll: true }); }, pausa: p => { if (!p) T = performance.now(); if (document.hidden) SCENA.ferma(); else SCENA.riparti(); }, ferma: () => { cor = false; }
  });
  SCENA.monta($('#scena')); document.fonts?.ready.then(() => { SCENA.modo('altro'); SCENA.modo(g()?.m === 'torello' ? 'torello' : 'porta'); });
  document.fonts?.load('40px "Lilita One"').then(() => { SCENA.modo('altro'); SCENA.modo(g()?.m === 'torello' ? 'torello' : 'porta'); minis(); });
})();
