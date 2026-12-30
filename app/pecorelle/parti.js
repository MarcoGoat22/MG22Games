// Parti uguali nei giochi in due dal 25/12 (nomi vuoti: li scrive chi gioca). Il gioco definisce V (schermate: scena + carta), P (pagine), F (fogli), A (comandi) e chiama parti().
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const carta = $('#carta'), prep = $('#prep'), velo = $('#velo'), scenaEl = $('#scena');
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const caso = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const mescola = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = caso(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quanti = (n, s, p) => n + ' ' + (n === 1 ? s : p), attesa = ms => new Promise(r => setTimeout(r, ms));
const FERMO = matchMedia('(prefers-reduced-motion:reduce)').matches, SU = 'cubic-bezier(.2,.8,.3,1)', MOLLA = 'cubic-bezier(.3,1.5,.5,1)';
const muovi = (e, k, ms = 300, ease = SU, delay = 0) => e.animate(k, { duration: FERMO ? 1 : ms, easing: ease, delay: FERMO ? 0 : delay, fill: 'both' });
const V = {}, P = {}, F = {}, A = {};
let C, S, db = null, timerDb = 0;
const L = () => S.lib;

/* ---------- dati: S.lib resta (anche nel proprio account), S.g è la partita in corso, solo su questo telefono ---------- */
function salva(lib) {
  if (lib) S.lib.t = Date.now();
  try { localStorage.setItem(C.ch, JSON.stringify(S)); } catch {}
  if (lib && db) { clearTimeout(timerDb); timerDb = setTimeout(() => db.set(JSON.parse(JSON.stringify(S.lib))).catch(() => {}), 900); }
}
async function collega() {
  try {
    if (!window.claude?.use) return;
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!d || !u) return;
    const doc = d.doc('data/users/' + await u.id() + '/' + C.ch), snap = await doc.get();
    if (snap.metadata?.fromCache) return;
    const r = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
    db = doc;
    if (r && r.t > S.lib.t) { S.lib = { ...base(), ...r }; salva(); if (P[S.f]) pagina(S.f, true); else if (S.f === 'home') disegna(true); }
    else if (S.lib.t) salva(true);
  } catch {}
}
const PREMI = ['Colazione a letto', 'Sceglie il film di stasera', 'Dieci minuti di massaggio', 'Una cena cucinata apposta', 'Un gelato offerto', 'Niente piatti per un giorno', 'Un\'uscita a sorpresa', 'Un piccolo desiderio'];
const base = () => ({ t: 0, nomi: ['', ''], modo: C.modi[0][0], vinte: [0, 0, 0], ogni: 3, premi: [...PREMI], presi: [], visto: 0, ...C.lib?.() });
const nome = i => { const D = ['Giocatore 1', 'Giocatore 2'], n = L().nomi.map((x, k) => x.trim() || D[k]); return n[i] + (i && n[0].toLowerCase() === n[1].toLowerCase() ? ' 2' : ''); };
const chi = i => esc(nome(i));

/* ---------- suoni: spenti all'avvio ---------- */
let ac = null, suoni = false;
const ONDE = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/>';
function nota(f, t = 0, d = 1, v = .09, tipo = 'triangle', f2) {
  if (!suoni || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), k = ac.currentTime + t;
  o.type = tipo; o.frequency.setValueAtTime(f, k); if (f2) o.frequency.exponentialRampToValueAtTime(f2, k + d * .7);
  g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(v, k + .012); g.gain.exponentialRampToValueAtTime(.0004, k + d);
  o.connect(g).connect(ac.destination); o.start(k); o.stop(k + d + .05);
}
function soffio(t = 0, d = .2, f = 900, v = .12, q = 1) { // rumore: colpi, fruscii
  if (!suoni || !ac) return;
  const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; g.gain.value = v; s.connect(l).connect(g).connect(ac.destination); s.start(ac.currentTime + t);
}
const S_ = { tocco: () => soffio(0, .06, 1800, .12), colpo: () => { soffio(0, .18, 220, .5, .7); nota(90, 0, .2, .2, 'sine', 50); }, bene: () => [523, 659, 784].forEach((f, i) => nota(f, i * .08, .6)), male: () => [330, 262].forEach((f, i) => nota(f, i * .14, .5)), festa: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .11, .7)) };
function tastoAudio() { const b = $('#audio'); b.innerHTML = ONDE + (suoni ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>' : '<path d="m16 9.500 5 5m0-5-5 5"/></svg>'); b.setAttribute('aria-pressed', suoni); b.setAttribute('aria-label', suoni ? 'Suoni accesi' : 'Suoni spenti'); }
A.audio = () => { suoni = !suoni; if (suoni) try { ac = ac || new AudioContext(); ac.resume(); } catch { suoni = false; } tastoAudio(); S_.bene(); };

/* ---------- pezzi ---------- */
const b = (a, t, cl = '', v = '', no) => `<button class="b ${cl}" data-a="${a}" data-v="${v}" ${no ? 'disabled' : ''}>${t}</button>`;
const link = (a, t, v = '') => `<button class="link" data-a="${a}" data-v="${v}">${t}</button>`;
const pr = q => `aria-pressed="${!!q}"`;
const seg = (a, vv, att) => `<div class="seg">${vv.map(([v, t]) => `<button data-a="${a}" data-v="${v}" ${pr(att === v)}>${t}</button>`).join('')}</div>`;
const X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>', OK = '<svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>';

/* ---------- chi comincia e a chi va il telefono (chiesto il 30/12) ----------
   telA(i): icona e titolo da mettere in una schermata «passa il telefono»; alla prima della partita dice «Comincia…». Il tasto accanto si chiama sempre «Apri».
   passaA({ i, poi, nota, segreto }): mostra in qualunque momento la schermata «Prendi il telefono, …», poi col tasto Apri va a «poi». i: null = tutti e due, telefono in mezzo. segreto: l'altra persona non deve guardare.
   C.primo(S.g, schermata) dice chi comincia (0, 1, null oppure { i, nota, segreto }): la schermata compare da sola prima della prima. Se dà undefined, la prima schermata usa già telA(). */
const ICOTEL = '<svg class="telef" viewBox="0 0 48 48" aria-hidden="true"><g><rect x="15" y="7" width="18" height="34" rx="4.500"/><path d="M22 36.500h4"/></g><path d="M8 17q-3 7 0 14M40 17q3 7 0 14"/></svg>';
const telA = i => ICOTEL + (S.g?.ini ? `<h2>Comincia ${chi(i)}</h2><p class="tele">Prendi il telefono, ${chi(i)}.</p>` : `<h2>Prendi il telefono, ${chi(i)}</h2>`);
const fScena = () => S.f === 'apri' ? 'home' : S.f; // mentre si passa il telefono la scena è quella iniziale: usare questa e non S.f nei disegni
let nasce = 0; // vero dal tasto che avvia la partita fino alla prima schermata
const passaA = p => { S.g.apre = p; vai('apri'); };
V.apri = () => { const p = S.g.apre; return (p.i == null ? `${ICOTEL}<h2>Si comincia insieme</h2><p>${p.nota || 'Mettete il telefono in mezzo a voi.'}</p>` : `${telA(p.i)}${p.nota || p.segreto ? `<p>${p.nota || `${chi(1 - p.i)} non deve guardare.`}</p>` : ''}`) + b('apriTel', 'Apri'); };
A.apriTel = () => vai(S.g.apre.poi);
function primaDi(f) { // la schermata da mostrare al posto di f
  if (!S.g || !V[f] || f === 'home') return f;
  if (nasce) { nasce = 0; S.g.ini = f; const p = C.primo?.(S.g, f); if (p === undefined) return f; S.g.apre = { poi: f, ...(p === null || typeof p === 'number' ? { i: p } : p) }; return S.g.ini = 'apri'; }
  if (S.g.ini && (f !== S.g.ini || S.f === f)) S.g.ini = 0;
  return f;
}

let giro = 0; // cambia a ogni schermata: le animazioni lunghe controllano se sono ancora attuali
function disegna(calmo) {
  const f = S.f, piena = !!P[f]; giro++;
  $('#esci').hidden = f === 'home'; prep.hidden = !piena; $('#app').dataset.f = f === 'apri' ? 'home' : f; carta.inert = scenaEl.inert = piena; segna();
  if (piena) return pagina(f);
  const prima = carta.offsetHeight, h = V[f]();
  carta.innerHTML = `<div>${h}</div>`; carta.scrollTop = 0;
  if (!calmo) { const ora = carta.offsetHeight; if (prima && Math.abs(prima - ora) > 4) carta.animate([{ marginTop: (ora - prima) + 'px', transform: `translateY(${Math.max(0, ora - prima)}px)` }, { marginTop: 0, transform: 'none' }], { duration: FERMO ? 1 : 260, easing: SU }); $$(':scope>div>*', carta).forEach((e, i) => muovi(e, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 240, SU, 30 + i * 35)); }
  C.scena(f === 'apri' ? 'home' : f, calmo, giro);
}
const segna = () => { $('#segna').innerHTML = S.g && V[S.f] && S.f !== 'home' && S.f !== 'apri' ? C.segna(S.f) : ''; };
const punteggio = (a, b, tocca) => [a, b].map((p, i) => `<span class="${tocca === i ? 'tocca' : ''}">${chi(i)} <b>${p}</b></span>`).join('');
function pagina(f, fermo) { $('#festa')?.remove(); const y = $('.scorri', prep)?.scrollTop || 0; prep.innerHTML = P[f](); if (fermo) $('.scorri', prep).scrollTop = y; else muovi($('.scorri>div', prep), [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], 260); }
function vai(f, calmo) { S.f = f = primaDi(f); salva(); disegna(calmo); }
const imposta = f => { f(L()); salva(true); pagina(S.f, true); };

/* ---------- pagine comuni ---------- */
P.prep = () => { const l = L(), m = C.modi.find(x => x[0] === l.modo) || C.modi[0];
  return `<div class="scorri"><div><h2>${C.titoloPrep || 'Nuova partita'}</h2><section><h3>Chi gioca</h3><div class="due">${[0, 1].map(i => `<input type="text" id="n${i}" data-n="${i}" value="${esc(l.nomi[i])}" placeholder="${['Primo nome', 'Secondo nome'][i]}" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Nome della persona ${i + 1}">`).join('')}</div></section>
  <section><h3>Modalità</h3><div class="modi">${C.modi.map(([v, t, d]) => `<button data-a="modo" data-v="${v}" ${pr(m[0] === v)}><b>${t}</b><small>${d}</small></button>`).join('')}</div></section>${C.opzioni?.(l) || ''}
  <section><h3>Vittorie</h3><p>${chi(0)} ${l.vinte[0]}, ${chi(1)} ${l.vinte[1]}${l.vinte[2] ? `, in squadra ${l.vinte[2]}` : ''}</p><div class="links" style="justify-content:flex-start">${link('regole', 'Come si gioca')}${link('premi', 'Premi in palio')}</div></section></div></div><div class="piede">${b('via', C.via || 'Si comincia')}</div>`; };
P.premi = () => { const l = L();
  return `<div class="scorri"><div><h2>Premi in palio</h2><p class="nota">Chi arriva al numero giusto di vittorie pesca un premio a caso dalla vostra lista.</p>
  <section><h3>Un premio ogni</h3>${seg('ogni', [[2, '2 vittorie'], [3, '3 vittorie'], [5, '5 vittorie']], l.ogni)}</section>
  ${l.presi.length ? `<section><h3>Premi vinti</h3><div class="presi">${l.presi.map((p, i) => `<button data-a="riscuoti" data-v="${i}" ${pr(p.fatto)}><i>${p.fatto ? OK : ''}</i><span>${esc(p.x)}<small>${p.chi === 2 ? 'Per tutti e due' : 'Per ' + chi(p.chi)}${p.fatto ? ', riscosso' : ''}</small></span></button>`).reverse().join('')}</div></section>` : ''}
  <section><h3>La vostra lista</h3>${l.premi.map((x, i) => `<div class="riga"><input type="text" data-p="${i}" id="p${i}" value="${esc(x)}" maxlength="60" autocomplete="off" enterkeyhint="done" aria-label="Premio ${i + 1}" placeholder="Scrivi un premio"><button class="x" data-a="togliPremio" data-v="${i}" aria-label="Togli questo premio">${X}</button></div>`).join('')}${b('altroPremio', 'Aggiungi un premio', 'sec')}</section></div></div>`; };
Object.assign(A, {
  modo: v => imposta(l => l.modo = v), ogni: v => imposta(l => l.ogni = +v), riscuoti: v => imposta(l => l.presi[v].fatto = l.presi[v].fatto ? 0 : 1),
  togliPremio: v => imposta(l => l.premi.splice(v, 1)), altroPremio: () => { imposta(l => l.premi.push('')); const e = $$('[data-p]').at(-1); e.focus(); e.scrollIntoView({ block: 'center' }); },
  premi: () => { S.da = S.f; vai('premi'); }
});
/* una vittoria: i = 0, 1 oppure 2 (squadra). Ritorna subito; il premio compare nella schermata finale con premio() */
function vittoria(i) { const l = L(); l.vinte[i]++; if (l.vinte[i] % l.ogni === 0 && l.premi.some(x => x.trim())) S.g.premio = { chi: i, x: '' }; salva(true); }
function premio() { const p = S.g?.premio; if (!p) { const g = S.g?.vinto; if (g == null || g < 0) return ''; const m = L().ogni - L().vinte[g] % L().ogni; return `<p class="tenue">${m === 1 ? 'Ancora una vittoria' : `Ancora ${m} vittorie`} e ${g === 2 ? 'pescate' : chi(g) + ' pesca'} un premio.</p>`; }
  return p.x ? `<div class="premio"><span>${p.chi === 2 ? 'Il vostro premio' : `Il premio di ${chi(p.chi)}`}</span><b>${esc(p.x)}</b></div>` : `<div class="premio"><span>${p.chi === 2 ? 'Avete' : chi(p.chi) + ' ha'} sbloccato un premio</span>${b('pesca', 'Pesca il premio')}</div>`; }
A.pesca = () => { const p = S.g.premio, l = L(), rec = l.presi.slice(-3).map(x => x.x); let v = l.premi.filter(x => x.trim() && !rec.includes(x)); if (!v.length) v = l.premi.filter(x => x.trim()); p.x = v[caso(v.length)]; l.presi.push({ chi: p.chi, x: p.x, t: Date.now(), fatto: 0 }); salva(true); disegna(true); muovi($('.premio'), [{ transform: 'rotateX(90deg) scale(.8)' }, { transform: 'none' }], 520, MOLLA); festa(); S_.festa(); };

/* ---------- fogli ---------- */
let tornaA = null;
function apri(h, cl = '') { const nuovo = velo.hidden; if (nuovo) tornaA = document.activeElement; velo.innerHTML = `<div class="foglio ${cl}" role="dialog" aria-modal="true" tabindex="-1">${h}</div>`; velo.hidden = false; velo.firstChild.focus({ preventScroll: true }); if (nuovo) { muovi(velo, [{ opacity: 0 }, { opacity: 1 }], 160); muovi(velo.firstChild, [{ transform: 'translateY(90px)' }, { transform: 'none' }], 300); } }
let dopo = null;
function chiudi() { velo.hidden = true; velo.innerHTML = ''; tornaA?.isConnected && tornaA.focus({ preventScroll: true }); const d = dopo; dopo = null; d?.(); }
velo.addEventListener('click', e => { if (e.target === velo) chiudi(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !velo.hidden) chiudi(); });
F.esci = () => `<h2>Tornare all'inizio?</h2><p>La partita resta salvata: la ritrovate con «Riprendi».</p>${b('aCasa', 'Torna all\'inizio')}${b('chiudi', 'Resta qui', 'sec')}`;
function regola(i, verso = 0) { const r = C.regole[i], n = C.regole.length; apri(`<div class="fig">${r.fig}</div><h2>${r.t}</h2><p>${r.p}</p><div class="punti">${C.regole.map((_, k) => `<i class="${k === i ? 'ora' : ''}"></i>`).join('')}</div><div class="${i ? 'due' : ''}">${i ? b('regola', 'Indietro', 'sec', i - 1) : ''}${i < n - 1 ? b('regola', 'Avanti', '', i + 1) : b('chiudi', 'Tutto chiaro')}</div>`, 'reg'); if (verso) $$('.fig,h2,p', velo).forEach(e => muovi(e, [{ opacity: 0, transform: `translateX(${verso * 40}px)` }, { opacity: 1, transform: 'none' }], 240)); velo.dataset.reg = i; }

/* ---------- festa: coriandoli brevi ---------- */
function festa(colori = C.colori) {
  if (FERMO) return; let c = $('#festa'); c?.remove(); c = document.createElement('canvas'); c.id = 'festa'; $('#app').append(c); const w = c.width = c.offsetWidth, h = c.height = c.offsetHeight, x = c.getContext('2d');
  const pz = Array.from({ length: 110 }, (_, i) => ({ x: w * (i % 2), y: h * .45, vx: (i % 2 ? -1 : 1) * (2 + Math.random() * 7), vy: -5 - Math.random() * 10, r: Math.random() * 6, vr: Math.random() * .3 - .15, d: 5 + Math.random() * 7, c: colori[i % colori.length] })), t0 = performance.now(); let pt = t0;
  requestAnimationFrame(function f(t) { const k = Math.min(3, (t - pt) / 16.7); pt = t; if (!c.isConnected || t - t0 > 3200) return c.remove(); x.clearRect(0, 0, w, h); x.globalAlpha = Math.min(1, (3200 - (t - t0)) / 600);
    for (const p of pz) { p.vy += .26 * k; p.vx *= .985; p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.d / 2, -p.d * .3 * Math.abs(Math.cos(p.r * 2)), p.d, p.d * .6 * Math.abs(Math.cos(p.r * 2)) + 1); x.restore(); } requestAnimationFrame(f); });
}
const scuoti = (e = scenaEl, k = 6) => muovi(e, [0, 1, -.8, .55, -.3, .1, 0].map((v, i) => ({ transform: `translate(${v * k}px,${v * k * (i % 2 ? .5 : -.4)}px)` })), 320, 'linear');

/* ---------- comandi comuni ---------- */
const finita = () => S.f === 'fine';
Object.assign(A, {
  chiudi, regole: () => regola(0), regola: v => regola(+v, +v > +velo.dataset.reg ? 1 : -1),
  prep: () => { if (finita()) S.g = null; vai('prep'); }, riprendi: () => vai(S.g.f || C.inizio),
  via: () => { const go = () => { L().visto = 1; S.g = null; salva(true); nasce = 1; C.nuova(L().modo); }; if (L().visto) go(); else { regola(0); dopo = go; } },
  esci: () => { if (S.f === 'premi') return vai(S.da === 'fine' && S.g ? 'fine' : S.da === 'prep' ? 'prep' : 'home'); if (S.f === 'prep') return vai('home'); if (finita()) { S.g = null; return vai('home'); } apri(F.esci()); },
  aCasa: () => { S.g.aperto = 0; S.g.f = C.copri[S.f] || S.f; dopo = null; chiudi(); vai('home'); }
});
const tastiHome = () => (S.g ? b('riprendi', 'Riprendi') + b('prep', 'Nuova partita', 'sec') : b('prep', 'Gioca')) + `<div class="links">${link('regole', 'Come si gioca')}${link('premi', 'Premi')}</div>`;
const tastiFine = () => `<div class="due">${b('prep', 'Cambia', 'sec')}${b('via', 'Ancora')}</div>`;
document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (x && !x.disabled && x.dataset.a) { S_.tocco(); A[x.dataset.a](x.dataset.v, x); } });
document.addEventListener('input', e => { const d = e.target.dataset; if (d.n) { L().nomi[d.n] = e.target.value; salva(true); } if (d.p) { L().premi[d.p] = e.target.value; salva(true); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.target.blur(); });
document.addEventListener('focusout', () => setTimeout(() => { if (!/INPUT/.test(document.activeElement?.tagName)) scrollTo(0, 0); }, 60)); // l'iPhone a volte lascia la pagina spostata dopo la tastiera

/* C: { ch, modi:[[id,nome,cosa]], lib(), opzioni(l), regole:[{fig,t,p}]x3, colori, segna(f), scena(f,calmo,giro), monta(), nuova(modo), inizio, copri:{schermata segreta: dove tornare} } */
function parti(c) {
  C = c; C.copri ||= {}; const vuoto = () => ({ v: 1, lib: base(), g: null, f: 'home' }), unisci = x => ({ ...vuoto(), ...x, lib: { ...base(), ...x.lib } });
  S = vuoto();
  try { const x = JSON.parse(localStorage.getItem(C.ch)); if (x && x.v === 1) S = unisci(x); } catch {}
  const avvia = d => {
    if (d && d.v === 1) S = unisci(d);
    if (S.g && C.copri[S.f]) S.f = C.copri[S.f]; // mai riaprire la pagina con un segreto in vista
    if (!(V[S.f] || P[S.f]) || (!['home', 'prep', 'premi'].includes(S.f) && !S.g)) S.f = 'home';
    C.monta?.(); tastoAudio(); disegna(); collega();
  };
  const hot = window.claude?.hot; hot?.snapshot?.(() => S); hot?.ready ? hot.ready(avvia) : avvia(hot?.data);
}
