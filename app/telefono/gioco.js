{
const { $, esc, caso, b, seg, vai, salva, suono, mischia } = K;
const COL = ['#38242f', '#a8462f', '#d99a3c', '#5f7f5a', '#4d7391', '#8a5a78'], CARTA = '#fffaf4', SP = [7, 16, 34];
/* ---------- disegni: tratti in un foglio 1000 x 1000, così si rivedono identici su ogni schermo ---------- */
function tratto(x, t, k, da = 0, fin = t.p.length) {
  const p = t.p; x.strokeStyle = x.fillStyle = t.c < 0 ? CARTA : COL[t.c]; x.lineWidth = SP[t.s] * (t.c < 0 ? 2 : 1) * k; x.lineCap = x.lineJoin = 'round'; x.beginPath();
  if (fin <= 2) { x.arc(p[0] * k, p[1] * k, x.lineWidth / 2, 0, 7); return x.fill(); }
  x.moveTo(p[0] * k, p[1] * k); for (let i = 2; i < fin - 2; i += 2) x.quadraticCurveTo(p[i] * k, p[i + 1] * k, (p[i] + p[i + 2]) / 2 * k, (p[i + 1] + p[i + 3]) / 2 * k); x.lineTo(p[fin - 2] * k, p[fin - 1] * k); x.stroke();
}
function prepara(c, lato) { const r = Math.min(3, devicePixelRatio || 1); c.width = c.height = Math.round(lato * r); c.style.width = c.style.height = lato + 'px'; return { x: c.getContext('2d'), k: c.width / 1000 }; }
function dipingi(c, lato, tt) { const { x, k } = prepara(c, lato); x.fillStyle = CARTA; x.fillRect(0, 0, c.width, c.width); for (const t of tt) tratto(x, t, k); return { x, k }; }
let film = 0;
function rifai(c, lato, tt) { // ridisegna i tratti uno dopo l'altro, al massimo in tre secondi
  cancelAnimationFrame(film); const { x, k } = dipingi(c, lato, []), n = tt.reduce((a, t) => a + t.p.length, 0), dur = Math.min(3000, 500 + n * 3), t0 = performance.now() + 380; // prima arriva il foglio
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return tt.forEach(t => tratto(x, t, k));
  let i = 0, base = 0; const giro = o => { const q = Math.max(0, Math.min(n, (o - t0) / dur * n)); while (i < tt.length && base + tt[i].p.length <= q) { tratto(x, tt[i], k); base += tt[i++].p.length; } if (i < tt.length) { const f = Math.floor((q - base) / 2) * 2; if (f > 3) tratto(x, tt[i], k, 0, f); film = requestAnimationFrame(giro); } }; film = requestAnimationFrame(giro);
}
let colore = 0, spess = 1, tela = null;
function lavagna() {
  const box = $('.foglioC'), c = $('#tela'), g = K.S.g, lato = Math.floor(Math.min(box.clientWidth, box.clientHeight - 8)); tela = { c, lato, ...dipingi(c, lato, g.tratti) }; let ora = null;
  const pt = e => { const r = c.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 1000)]; };
  c.onpointerdown = e => { if (ora) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch {} ora = { c: colore, s: spess, p: pt(e), id: e.pointerId }; tratto(tela.x, ora, tela.k); };
  c.onpointermove = e => { if (!ora || e.pointerId !== ora.id) return; const ev = e.getCoalescedEvents?.() || []; for (const q of ev.length ? ev : [e]) { const [a, z] = pt(q), n = ora.p.length; if (Math.hypot(a - ora.p[n - 2], z - ora.p[n - 1]) > 5) ora.p.push(a, z); } const n = ora.p.length; if (n > 3) tratto(tela.x, { ...ora, p: ora.p.slice(-8) }, tela.k); };
  c.onpointerup = c.onpointercancel = e => { if (!ora || e.pointerId !== ora.id) return; delete ora.id; g.tratti.push(ora); ora = null; dipingi(c, lato, g.tratti); salva(); const f = $('#fatto'); if (f) f.disabled = false; };
}
/* ---------- stanza coi barattoli ---------- */
const barattolo = `<path d="M-26-34V34Q0 44 26 34V-34Z" fill="#b9b2ad"/><path d="M8-34V40Q20 38 26 34V-34Z" fill="#8b837e"/><path d="M-26-16H26M-26 16H26" stroke="#8b837e" stroke-width="3"/><path d="M-26-14V14Q0 24 26 14V-14Q0-4-26-14Z" fill="#a8462f"/><path d="M8-9V19Q20 17 26 14V-14Q18-10 8-9Z" fill="#7c2f1f"/><ellipse cy="-34" rx="26" ry="8" fill="#38242f"/><ellipse cy="-34" rx="26" ry="8" fill="none" stroke="#d6d0cb" stroke-width="3.500"/>`;
function scena(el) {
  const w = el.clientWidth, h = el.clientHeight, s = Math.max(1, Math.min(w / 390, h / 640)), W = w / s, H = h / s, y = H * .7, cx = W / 2, a = cx - Math.min(cx - 62, 230), z = cx + Math.min(cx - 78, 230);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#d8c1b9"/><path d="M0 ${H * .3}Q${W * .3} ${H * .22} ${W * .62} ${H * .3}T${W} ${H * .26}V${H}H0Z" fill="#cfb5ac"/><rect y="${y}" width="${W}" height="${H}" fill="#b0918a"/><rect y="${y}" width="${W}" height="8" fill="#c7aaa2"/>
<path class="spago" d="M${a + 34} ${y - 44}C${cx - 40} ${y + 46} ${cx + 30} ${y + 40} ${z - 50} ${y - 64}" fill="none" stroke="#fbf1ea" stroke-width="3.500"/>
<ellipse cx="${a}" cy="${y + 7}" rx="46" ry="6" fill="#38242f" opacity=".25"/><g transform="translate(${a} ${y - 36}) rotate(78)">${barattolo}</g><ellipse cx="${z}" cy="${y + 5}" rx="48" ry="6" fill="#38242f" opacity=".25"/><g transform="translate(${z} ${y + 3}) scale(1.120)">${K.gatto('su')}<g transform="translate(-40 -70) rotate(-82) scale(.62)">${barattolo}</g></g></svg>`;
}
/* ---------- partita ---------- */
const disegna = i => i % 2 === 0, chi = () => K.S.g.nomi[(K.S.g.primo + K.S.g.passi.length) % K.S.g.nomi.length], ultima = () => K.S.g.passi.at(-1), frase = () => K.S.g.passi.length ? ultima().t : K.S.g.frase;
const V = {
  home: () => { const h = K.home('Telefono senza fili', 'Uno disegna, uno indovina, uno ridisegna. Alla fine non torna niente.'); return K.S.g || !K.S.album?.length ? h : h.replace(b('regole', 'Come si gioca', 'sec'), `<div class="due">${b('regole', 'Come si gioca', 'sec')}${b('album', 'I vostri disegni', 'sec')}</div>`); },
  prep: () => { const n = K.carte().length; return `<section class="prep"><div class="scorri"><h2>Chi gioca</h2><p class="tenue">Da 3 persone, meglio se siete di più.</p>${K.persone(12, 3)}<section><h3>La prima frase</h3>${seg('parte', [['caso', 'A sorpresa'], ['scrive', 'La scrivete voi']])}<p class="nota">${K.S.lib.parte === 'caso' ? 'La sceglie il gioco e la vede solo chi comincia.' : 'La scrive chi comincia, e il primo a disegnare è il vicino.'}</p></section><section><h3>Tempo per disegnare</h3>${seg('tempo', [[40, '40 sec'], [80, '80 sec'], [0, 'Libero']])}</section>${K.S.lib.parte === 'caso' ? `<section><h3>Frasi</h3>${K.mazzi('Aggiungi frasi vostre')}</section>` : ''}</div><div class="base">${b('via', n || K.S.lib.parte !== 'caso' ? 'Si comincia' : 'Scegli almeno un gruppo', '', '', !(n || K.S.lib.parte !== 'caso'))}</div></section>`; },
  passa: () => { const g = K.S.g, d = disegna(g.passi.length); return `<section class="f"><p>${g.passi.length || g.inventa ? 'Passa il telefono a' : 'Comincia'}</p><h2>${esc(g.inventa === 1 ? g.nomi[(g.primo - 1 + g.nomi.length) % g.nomi.length] : chi())}</h2><p class="tenue" style="margin-top:10px">${g.inventa === 1 ? 'Scrivi una frase facile da disegnare.' : d ? 'Devi disegnare. Niente lettere né numeri.' : 'Devi scrivere cosa vedi nel disegno.'} Gli altri non guardano.</p><div class="giu">${b('parti', 'Tocca a me')}</div></section>`; },
  inventa: () => `<section class="f"><h2>La prima frase</h2><p class="tenue" style="margin:10px 0 18px">Per esempio «Un orso che fa yoga».</p><input type="text" class="campo" id="testo" maxlength="60" placeholder="Scrivi qui" autocomplete="off" enterkeyhint="done" aria-label="La prima frase"><div class="giu">${b('inventata', 'Pronta')}</div></section>`,
  disegna: () => { const g = K.S.g; return `<section class="f lavoro"><div class="frase">${esc(frase())}</div><div class="foglioC"><canvas id="tela" aria-label="Foglio da disegno"></canvas></div>
<div class="arnesi">${COL.map((c, i) => `<button data-a="colore" data-v="${i}" ${K.premuto(colore === i)} aria-label="Colore ${i + 1}"><i style="background:${c}"></i></button>`).join('')}<button data-a="colore" data-v="-1" ${K.premuto(colore < 0)} aria-label="Gomma"><i style="background:#fffaf4;display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:20px"><path d="m5 14 8-8 6 6-7 7H9ZM9 10l6 6"/></svg></i></button></div>
<div class="arnesi">${SP.map((x, i) => `<button class="sp" data-a="spess" data-v="${i}" ${K.premuto(spess === i)} aria-label="Punta ${['fine', 'media', 'grossa'][i]}"><i style="width:${8 + i * 8}px;height:${8 + i * 8}px"></i></button>`).join('')}<div class="tempo" id="tempo"></div><button data-a="annulla" aria-label="Annulla l'ultimo tratto"><svg viewBox="0 0 24 24"><path d="M9 7 4.500 11.500 9 16M5 11.500h9a5 5 0 0 1 0 10h-2"/></svg></button><button data-a="pulisci" aria-label="Cancella tutto"><svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13M10.500 11v5.500M13.500 11v5.500"/></svg></button></div>
<button class="b" id="fatto" data-a="disegnato" ${g.tratti.length ? '' : 'disabled'}>Finito</button></section>`; },
  scrivi: () => `<section class="f lavoro" style="overflow-y:auto"><div class="frase">Cosa vedi?</div><div class="foglioC"><canvas id="vista" aria-label="Il disegno da indovinare"></canvas></div><input type="text" class="campo" id="testo" maxlength="60" placeholder="Scrivi qui" autocomplete="off" enterkeyhint="done" aria-label="Cosa vedi nel disegno">${b('scritto', 'Fatto')}</section>`,
  rivela: () => { const g = K.S.g, i = g.r, s = g.passi[i - 1]; return `<section class="f lavoro"><div class="passo"><p class="tenue">${i === 0 ? 'All\'inizio era' : `${esc(s.n)} ${s.d ? 'ha disegnato' : 'ha capito'}`}</p>${i === 0 || !s.d ? '' : `<div class="frase">${esc(i > 1 ? g.passi[i - 2].t : g.frase)}</div>`}</div><div class="foglioC">${i && s.d ? '<canvas id="vista"></canvas>' : `<div class="frase scritta" style="font-size:clamp(38px,11vw,56px)">${esc(i ? s.t : g.frase)}</div>`}</div>${b('prossimo', i < g.passi.length ? 'E poi…' : 'Fine')}</section>`; },
  fine: () => { const g = K.S.g, u = g.passi.at(-1), t = u.d ? null : u.t; return `<section class="prep fine"><div class="scorri"><p class="tenue">Si è partiti da</p><div class="frase">${esc(g.frase)}</div>${t ? `<p class="tenue" style="margin-top:14px">e si è arrivati a</p><div class="frase">${esc(t)}</div>` : ''}<ul class="catena">${g.passi.map((s, i) => `<li><p class="tenue">${esc(s.n)} ${s.d ? 'ha disegnato' : 'ha capito'}</p>${s.d ? `<canvas data-i="${i}"></canvas>` : `<div class="frase">${esc(s.t)}</div>`}</li>`).join('')}</ul></div><div class="base">${g.vecchio ? b('album', 'Torna ai disegni') : b('ancora', 'Un\'altra frase') + b('prep', 'Cambia persone o frasi', 'sec')}</div></section>`; },
  album: () => `<section class="prep"><div class="scorri"><h2>I vostri disegni</h2><p class="tenue">Gli ultimi dieci, solo su questo telefono.</p><div class="album">${(K.S.album || []).map((a, i) => `<button data-a="apriAlbum" data-v="${i}"><canvas data-i="${i}"></canvas>${esc(a.frase)}</button>`).join('')}</div></div></section>`
};
const D = {
  disegna: () => { lavagna(); tic(); }, scrivi: () => mostra(false), rivela: () => { const s = K.S.g.passi[K.S.g.r - 1]; if (s?.d) mostra(true, s.d); },
  fine: () => { const l = Math.min(300, $('.scorri').clientWidth - 60); for (const c of document.querySelectorAll('.catena canvas')) dipingi(c, l, K.S.g.passi[c.dataset.i].d); },
  album: () => { for (const c of document.querySelectorAll('.album canvas')) dipingi(c, Math.floor(c.parentElement.clientWidth - 24), K.S.album[c.dataset.i].passi[0].d); }
};
function mostra(anima, d = ultima().d) { const x = $('.foglioC'), l = Math.floor(Math.min(x.clientWidth, x.clientHeight - 8)); (anima ? rifai : dipingi)($('#vista'), l, d); }
const resta = () => { const g = K.S.g; return g.fine ? Math.max(0, Math.ceil((g.fine - Date.now()) / 1000)) : g.resta; };
let prima = 0;
function tic() { const g = K.S?.g; if (K.S?.f !== 'disegna' || !g.tempo) return; const r = resta(), t = $('#tempo'); if (t) t.textContent = r ? K.mmss(r) : 'Tempo'; if (r !== prima && r && r <= 5) suono.nota(620, 0, .08, .06); prima = r;
  if (g.fine && !r) { g.fine = 0; g.resta = 0; suono.campana(); $('#tela').style.pointerEvents = 'none'; $('#fatto').disabled = false; salva(); } }
const pausa = () => { const g = K.S.g; if (g?.fine) { g.resta = resta(); g.fine = 0; salva(); } };
function aggiungi(p) { const g = K.S.g; g.passi.push({ n: chi(), ...p }); g.tratti = []; g.fine = 0; g.resta = g.tempo; if (g.passi.length >= g.quanti) { g.r = 0; const a = K.S.album = K.S.album || []; a.unshift({ frase: g.frase, passi: g.passi }); a.length = Math.min(a.length, 10); salva(); vai('rivela'); } else vai('passa'); }
function nuova() { const l = K.S.lib, n = K.nomi(), sc = l.parte === 'scrive'; const p = caso(n.length); K.S.g = { nomi: n, primo: p, frase: sc ? '' : K.pesca(), inventa: sc ? 1 : 0, quanti: sc ? n.length - 1 : n.length, passi: [], tratti: [], tempo: l.tempo, resta: l.tempo, fine: 0 }; colore = 0; spess = 1; salva(true); vai('passa'); }
const testo = () => { const t = $('#testo').value.trim(); if (!t) $('#testo').focus(); return t; };
const A = {
  via: nuova, ancora: nuova,
  parti: () => { const g = K.S.g; if (g.inventa === 1) return vai('inventa'); if (disegna(g.passi.length)) { if (g.tempo && g.resta) g.fine = Date.now() + g.resta * 1000; vai('disegna'); if (g.tempo && !g.resta) $('#tela').style.pointerEvents = 'none'; } else vai('scrivi'); },
  inventata: () => { const t = testo(); if (!t) return; const g = K.S.g; g.frase = t; g.inventa = 2; vai('passa'); },
  colore: v => { colore = +v; attrezzi(); }, spess: v => { spess = +v; attrezzi(); },
  annulla: () => { const g = K.S.g; g.tratti.pop(); dipingi(tela.c, tela.lato, g.tratti); $('#fatto').disabled = !g.tratti.length; salva(); },
  pulisci: () => { const g = K.S.g; if (g.tratti.length) K.apri(`<h2>Cancellare tutto?</h2>${b('pulisciSi', 'Cancella')}${b('chiudi', 'No, continuo', 'sec')}`); },
  pulisciSi: () => { K.chiudi(); K.S.g.tratti = []; dipingi(tela.c, tela.lato, []); $('#fatto').disabled = true; salva(); },
  disegnato: () => aggiungi({ d: K.S.g.tratti }), scritto: () => { const t = testo(); if (t) aggiungi({ t }); },
  prossimo: () => { const g = K.S.g; if (g.r < g.passi.length) { g.r++; suono.tocco(); vai('rivela'); } else { vai('fine'); suono.festa(); } },
  album: () => { if (K.S.f === 'fine') K.S.g = null; vai('album'); }, apriAlbum: i => { K.S.g = { ...K.S.album[i], vecchio: 1 }; vai('fine'); }
};
const attrezzi = () => { for (const x of document.querySelectorAll('.arnesi [data-a=colore]')) x.setAttribute('aria-pressed', +x.dataset.v === colore); for (const x of document.querySelectorAll('.arnesi [data-a=spess]')) x.setAttribute('aria-pressed', +x.dataset.v === spess); };
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'testo') { e.preventDefault(); e.target.blur(); } });
K.avvia({ chiave: 'telefono-senza-fili', lib: { nomi: ['', '', '', ''], parte: 'caso', tempo: 80, mazzi: Object.keys(FRASI) }, mazzi: FRASI, viste: V, azioni: A, dopo: D, tic, pausa, scena, segreti: { disegna: 'passa', scrivi: 'passa', inventa: 'passa' },
  segna: () => ['passa', 'disegna', 'scrivi'].includes(K.S.f) ? `${Math.min(K.S.g.passi.length + 1, K.S.g.quanti)} di ${K.S.g.quanti}` : '',
  regole: '<ol><li>Chi comincia legge una frase in segreto e la disegna.</li><li>Il telefono passa: il secondo vede solo il disegno e scrive cosa ci vede.</li><li>Il terzo legge solo quello che ha scritto il secondo, e lo disegna. E così via.</li><li>Alla fine riguardate tutta la catena, dall\'inizio.</li></ol><p>Vietato scrivere lettere e numeri nel disegno.</p>',
  mie: { titolo: 'Le vostre frasi', testo: 'Più c\'è da ridere, meglio è.', campi: ['Frase da disegnare'], max: 50 } });
}
