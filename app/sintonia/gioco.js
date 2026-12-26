{
self.MOTORE_ = { get S() { return S; }, set S(x) { S = x; }, disegna: c => disegna(c) };
const $ = s => document.querySelector(s), testo = $('#testo'), base = $('#base'), prep = $('#prep'), velo = $('#velo');
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const caso = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const MIE = 'Le nostre', PACCHI = Object.keys(CARTE);
const LIB = Object.fromEntries(PACCHI.map(k => [k, CARTE[k].trim().split('\n').map(r => r.split(';'))]));

/* ---------- dati salvati ---------- */
// S.lib resta tra una serata e l'altra (anche nel proprio account); S.g è la partita in corso, solo su questo telefono
const CH = 'sintonia';
const vuoto = () => ({ v: 1, lib: { t: 0, modo: 'insieme', nomi: ['', ''], squadre: ['', ''], giri: 8, meta: 10, pacchi: [...PACCHI], mie: [], usate: [], record: {} }, g: null, f: 'home' });
let S = vuoto(), db = null, timerDb = 0;
try { const x = JSON.parse(localStorage.getItem(CH)); if (x && x.v === 1) S = { ...vuoto(), ...x, lib: { ...vuoto().lib, ...x.lib } }; } catch {}
const L = () => S.lib;
function salva(lib) {
  if (self.STANZA_?.salvata(lib)) return;
  if (lib) S.lib.t = Date.now();
  try { localStorage.setItem(CH, JSON.stringify(S)); } catch {}
  if (lib && db) { clearTimeout(timerDb); timerDb = setTimeout(() => db.set(JSON.parse(JSON.stringify(S.lib))).catch(() => {}), 900); }
}
async function collega() {
  try {
    if (!window.claude?.use) return;
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!d || !u) return;
    const doc = d.doc('data/users/' + await u.id() + '/sintonia'), snap = await doc.get();
    if (snap.metadata?.fromCache) return;
    const r = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
    db = doc;
    if (r && r.t > S.lib.t) { S.lib = { ...vuoto().lib, ...r }; salva(); if (S.f === 'prep') pagina('prep', true); }
    else if (S.lib.t) salva(true);
  } catch {}
}

/* ---------- suoni: spenti all'avvio. Il fruscio segue l'ago, mai la zona nascosta ---------- */
let ac = null, suoni = false, frus = null;
const ONDE = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/>', SU = ONDE + '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', GIU = ONDE + '<path d="m16 9.500 5 5m0-5-5 5"/></svg>';
function accendi() {
  ac = ac || new AudioContext(); ac.resume();
  if (frus) return;
  const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), og = ac.createGain();
  s.buffer = b; s.loop = true; f.type = 'bandpass'; f.Q.value = .9; g.gain.value = 0; o.type = 'sine'; og.gain.value = 0;
  s.connect(f).connect(g).connect(ac.destination); o.connect(og).connect(ac.destination); s.start(); o.start(); frus = { f, g, o, og };
}
function fruscia(v, d) {
  if (!suoni || !frus) return; const t = ac.currentTime, k = Math.min(1, Math.abs(d) / 2 + .25);
  frus.f.frequency.setTargetAtTime(700 + v * 22, t, .03);
  frus.g.gain.cancelScheduledValues(t); frus.g.gain.setTargetAtTime(.07 * k, t, .02); frus.g.gain.setTargetAtTime(0, t + .12, .16);
  frus.o.frequency.setTargetAtTime(420 + 260 * Math.abs(Math.sin(v * .42)), t, .03);
  frus.og.gain.cancelScheduledValues(t); frus.og.gain.setTargetAtTime(.012 * k, t, .02); frus.og.gain.setTargetAtTime(0, t + .1, .1);
}
function nota(f, t = 0, d = 1, v = .09, tipo = 'triangle') {
  if (!suoni || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), k = ac.currentTime + t;
  o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(v, k + .02); g.gain.exponentialRampToValueAtTime(.0004, k + d);
  o.connect(g).connect(ac.destination); o.start(k); o.stop(k + d + .05);
}
const suono = {
  ante: () => { nota(150, 0, .16, .08); nota(110, .12, .2, .06); },
  esito: p => (p === 4 ? [262, 330, 392, 494, 659] : p === 3 ? [262, 330, 392, 523] : p === 2 ? [262, 330, 392] : [220, 208]).forEach((f, i) => nota(f, .5 + i * (p ? .1 : .28), p ? 1.4 : .7))
};
function tastoAudio() { const b = $('#audio'); b.innerHTML = suoni ? SU : GIU; b.setAttribute('aria-pressed', suoni); b.setAttribute('aria-label', suoni ? 'Suoni accesi' : 'Suoni spenti'); }

/* ---------- partita ---------- */
const puliti = (a, def) => { const v = {}; return a.map((x, i) => { const n = x.trim() || def(i), k = n.toLowerCase(); v[k] = (v[k] || 0) + 1; return v[k] > 1 ? n + ' ' + v[k] : n; }); };
const scelte = () => L().pacchi.flatMap(k => k === MIE ? L().mie : LIB[k] || []);
function pesca() {
  const tutte = scelte(), ch = c => c.join('|');
  let lib = tutte.filter(c => !L().usate.includes(ch(c)));
  if (!lib.length) { const via = new Set(tutte.map(ch)); L().usate = L().usate.filter(k => !via.has(k)); lib = tutte; }
  const c = lib[caso(lib.length)]; L().usate.push(ch(c));
  return caso(2) ? [...c] : [c[1], c[0]];
}
function giro() { const g = S.g; g.c = pesca(); g.z = 6 + caso(881) / 10; g.v = 50; g.lato = ''; g.p = null; salva(true); vai('passa'); }
function inizia() {
  const l = L(), sq = l.modo === 'squadre';
  S.g = { sq, nomi: sq ? puliti(l.squadre, i => ['I gatti', 'Le civette'][i]) : puliti(l.nomi, i => 'Persona ' + (i + 1)), n: 0, tot: l.giri, meta: l.meta, pt: [0, 0], storia: [], c: null };
  giro();
}
const chi = () => S.g.nomi[S.g.n % S.g.nomi.length], altra = () => S.g.nomi[(S.g.n + 1) % 2];
const finita = () => { const g = S.g; return g.sq ? g.n % 2 === 0 && Math.max(...g.pt) >= g.meta && g.pt[0] !== g.pt[1] : g.n >= g.tot; };
const somma = () => S.g.storia.reduce((a, s) => a + s.p, 0);
const quanti = (n, s, p) => n + ' ' + (n === 1 ? s : p);

/* ---------- schermate con la radio ---------- */
const b = (a, t, cl = '', v = '') => `<button class="b ${cl}" data-a="${a}" data-v="${v}">${t}</button>`;
const V = {
  home: () => ({ t: '<h1>Sintonia</h1><p>Uno sa dove si nasconde la stazione. Con un solo indizio deve portarci gli altri.</p>', cl: 'home',
    b: S.g ? b('riprendi', 'Riprendi la partita') + b('prep', 'Nuova partita', 'sec') : b('prep', 'Gioca') + b('regole', 'Come si gioca', 'sec') }),
  passa: () => ({ t: S.g.sq ? `<p>Gioca la squadra</p><h2>${esc(chi())}</h2><p class="tenue">Telefono a chi dà l'indizio. Gli altri non guardano.</p>` : `<p>Passa il telefono a</p><h2>${esc(chi())}</h2><p class="tenue">Gli altri non guardano.</p>`, b: b('apri', 'Apri la radio') }),
  segreto: () => ({ t: `<h2>La stazione è qui</h2><p>Pensa a una cosa che stia proprio in quel punto tra «${esc(S.g.c[0])}» e «${esc(S.g.c[1])}», e dilla ad alta voce.</p>`, b: b('chiudiAnte', 'Ho dato l\'indizio, chiudi') + b('cambia', 'Cambia carta', 'sec') }),
  cerca: () => ({ t: `<h2>Cercate la stazione</h2><p>${S.g.sq ? `${esc(chi())}: girate` : 'Girate'} la manopola fin dove vi porta l'indizio. ${S.g.sq ? 'Chi l\'ha dato' : esc(chi())} resta in silenzio.</p>`, b: b('fissa', 'Fissa qui') }),
  contro: () => ({ t: `<p>Tocca a</p><h2>${esc(altra())}</h2><p>Secondo voi la stazione è più a sinistra o più a destra dell'ago? Se indovinate, 1 punto.</p>`, b: `<div class="due">${b('lato', 'Più a sinistra', '', 'sx')}${b('lato', 'Più a destra', '', 'dx')}</div>` }),
  esito: () => { const g = S.g, s = g.storia.at(-1), fr = { 4: 'In pieno', 3: 'Quasi perfetto', 2: 'Segnale debole', 0: 'Solo fruscio' }[s.p];
    return { t: `<h2>${fr}</h2><div class="grande">${s.p ? '+' + s.p : '0'}</div>${g.sq ? `<p>${s.bonus ? `${esc(g.nomi[s.bonus - 1])} indovina il lato: 1 punto.` : `Il lato non era quello: niente punto per ${esc(g.nomi[(s.i + 1) % 2])}.`}</p>` : ''}`, b: b('avanti', finita() ? 'Vedi com\'è andata' : 'Avanti, tocca a ' + esc(chi())) }; }
};
function segna() {
  const g = S.g, e = $('#segna'); if (!g || S.f === 'home' || S.f === 'prep' || S.f === 'fine') return e.textContent = '';
  e.textContent = g.sq ? `${g.nomi[0]} ${g.pt[0]}, ${g.nomi[1]} ${g.pt[1]}` : `Giro ${Math.min(g.tot, S.f === 'esito' ? g.n : g.n + 1)} di ${g.tot}, ${quanti(somma(), 'punto', 'punti')}`;
}
function disegna(calmo) { if (calmo && S.f === 'cerca') R.metti(S.g.v, true); else disegna_(); self.STANZA_?.disegnato(); }
function disegna_() {
  const f = S.f, g = S.g; $('#esci').hidden = f === 'home'; clearTimeout(poi); if (f === 'esito') poi = setTimeout(scopri, 850); else segna(); // il risultato arriva dopo che le ante si sono aperte
  const piena = f === 'prep' || f === 'fine'; clearTimeout(viaPrep); prep.classList.remove('va');
  if (piena) prep.hidden = false; else if (!prep.hidden) { prep.classList.add('va'); viaPrep = setTimeout(() => { prep.hidden = true; prep.innerHTML = ''; prep.classList.remove('va'); }, 230); } $('#palco').inert = piena;
  if (piena) return pagina(f);
  const v = V[f](); testo.className = v.cl || (f === 'esito' ? 'attende' : ''); testo.innerHTML = v.t; void testo.offsetWidth; testo.classList.add('entra'); base.innerHTML = v.b;
  const aperta = f === 'segreto' || f === 'esito', gioco = f !== 'home';
  R.libera(f === 'cerca' || f === 'home');
  R.carta(gioco && f !== 'passa' ? g.c[0] : '', gioco && f !== 'passa' ? g.c[1] : '');
  if (f === 'home') { R.zona(null); R.ante(true); R.metti(34, true); }
  else {
    // la zona entra nel disegno solo quando si può vedere
    if (aperta) R.zona(g.z); else { clearTimeout(nasc); nasc = setTimeout(() => { if (S.f !== 'segreto' && S.f !== 'esito') R.zona(null); }, 640); }
    R.ante(aperta); R.metti(g.v, true);
    $('#ago').style.opacity = f === 'passa' || f === 'segreto' ? 0 : 1;
  }
  if (f === 'home') $('#ago').style.opacity = 1;
  R.gatto(false);
}
let nasc = 0, poi = 0, viaPrep = 0;
function scopri() { segna(); if (S.f === 'esito') R.gatto(S.g.storia.at(-1).p >= 3); }
let cambio = 0; // un doppio tocco per sbaglio non deve saltare una schermata
function vai(f) { if (self.STANZA_?.ferma()) return; S.f = f; cambio = Date.now(); salva(); disegna(); tieniSveglio(); }
// lo schermo non si spegne mentre si gioca (dove il telefono lo permette)
let sveglio = null;
async function tieniSveglio() { try { if (S.g && !['home', 'prep', 'fine'].includes(S.f)) { if (!sveglio && !document.hidden) { sveglio = await navigator.wakeLock.request('screen'); sveglio.addEventListener('release', () => sveglio = null); } } else { await sveglio?.release(); sveglio = null; } } catch {} }
document.addEventListener('visibilitychange', tieniSveglio);

/* ---------- preparazione e finale ---------- */
const X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>', PIU = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const pr = q => `aria-pressed="${!!q}"`;
const seg = (a, vv, att) => `<div class="seg">${vv.map(([v, t]) => `<button data-a="${a}" data-v="${v}" ${pr(att === v)}>${t}</button>`).join('')}</div>`;
const P = {
  prep: () => { const l = L(), sq = l.modo === 'squadre', n = scelte().length;
    return `<div class="scorri"><div><h2>Come giocate</h2><div class="modi"><button data-a="modo" data-v="insieme" ${pr(!sq)}><b>Tutti insieme</b>Da 2 persone. Si fanno punti di gruppo.</button><button data-a="modo" data-v="squadre" ${pr(sq)}><b>Due squadre</b>Da 4 persone. Una contro l'altra.</button></div>
${sq ? `<section><h3>Nomi delle squadre</h3>${l.squadre.map((x, i) => `<div class="persona"><input type="text" id="s${i}" data-s="${i}" value="${esc(x)}" placeholder="${['I gatti', 'Le civette'][i]}" maxlength="16" autocomplete="off" aria-label="Nome della squadra ${i + 1}"></div>`).join('')}</section><section><h3>Punti per vincere</h3>${seg('meta', [[7, '7'], [10, '10'], [15, '15']], l.meta)}</section>`
: `<section><h3>Chi gioca</h3>${l.nomi.map((x, i) => `<div class="persona"><input type="text" id="n${i}" data-n="${i}" value="${esc(x)}" placeholder="Persona ${i + 1}" maxlength="14" autocomplete="off" autocapitalize="words" aria-label="Nome della persona ${i + 1}">${l.nomi.length > 2 ? `<button class="x" data-a="togli" data-v="${i}" aria-label="Togli questa persona">${X}</button>` : ''}</div>`).join('')}${l.nomi.length < 12 ? `<button class="piu" data-a="aggiungi">${PIU}Aggiungi una persona</button>` : ''}</section><section><h3>Quanti giri</h3>${seg('giri', [[4, '4'], [8, '8'], [12, '12']], l.giri)}</section>`}
<section><h3>Carte</h3><div class="chips">${PACCHI.map(k => `<button data-a="pacco" data-v="${k}" ${pr(l.pacchi.includes(k))}>${k}</button>`).join('')}${l.mie.length ? `<button data-a="pacco" data-v="${MIE}" ${pr(l.pacchi.includes(MIE))}>${MIE} (${l.mie.length})</button>` : ''}</div><button class="link" data-a="mie">${l.mie.length ? 'Modifica le vostre carte' : 'Aggiungi carte vostre'}</button></section></div></div>
<div class="piede"><button class="b" data-a="via" ${n ? '' : 'disabled'}>${n ? 'Accendi la radio' : 'Scegli almeno un mazzo'}</button></div>`; },
  fine: () => { const g = S.g; let testa;
    if (g.sq) { const k = g.pt[0] > g.pt[1] ? 0 : 1; testa = `<h2>${esc(g.nomi[k])}: vittoria</h2><div class="grande">${g.pt[k]} a ${g.pt[1 - k]}</div>`; }
    else { const s = somma(), r = s / (g.tot * 4); testa = `<h2>${r >= .75 ? 'Stessa lunghezza d\'onda' : r >= .55 ? 'Segnale forte' : r >= .35 ? 'Qualche fruscio' : 'Vi serve un\'antenna'}</h2><div class="grande">${s}</div><p>punti su ${g.tot * 4}${g.nuovo ? '. È il vostro record.' : L().record[g.tot] > s ? `. Il record è ${L().record[g.tot]}.` : '.'}</p>`; }
    return `<div class="scorri"><div class="finale">${testa}<ol class="giri" style="text-align:left">${g.storia.map(s => `<li><span>${esc(s.c[0])} / ${esc(s.c[1])}<br><span class="tenue">${esc(g.nomi[s.i])}</span></span><output>${s.p}</output><span class="barra"><i style="left:${Math.max(0, s.z - 8.5)}%;width:${Math.min(100, s.z + 8.5) - Math.max(0, s.z - 8.5)}%"></i><u style="left:${s.v}%"></u></span></li>`).join('')}</ol></div></div><div class="piede"><button class="b" data-a="via">Un'altra partita</button><button class="b sec" data-a="prep">Cambia persone o carte</button></div>`; }
};
function pagina(f, fermo) { const y = prep.querySelector('.scorri')?.scrollTop || 0; prep.classList.toggle('fermoo', !!fermo); prep.innerHTML = P[f](); if (fermo) prep.querySelector('.scorri').scrollTop = y; }

/* ---------- fogli ---------- */
let tornaA = null, chiude = 0;
function apri(h) { clearTimeout(chiude); if (velo.hidden) tornaA = document.activeElement; velo.classList.toggle('gia', !velo.hidden && !velo.classList.contains('chiude')); velo.classList.remove('chiude'); velo.innerHTML = `<div class="foglio" role="dialog" aria-modal="true">${h}</div>`; velo.hidden = false; velo.querySelector('button,input')?.focus({ preventScroll: true }); }
function chiudi() { velo.classList.remove('gia'); velo.classList.add('chiude'); clearTimeout(chiude); chiude = setTimeout(() => { velo.hidden = true; velo.innerHTML = ''; velo.classList.remove('chiude'); }, 190); tornaA?.isConnected && tornaA.focus({ preventScroll: true }); }
velo.addEventListener('click', e => { if (e.target === velo) chiudi(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !velo.hidden) chiudi(); });
const F = {
  regole: () => `<h2>Come si gioca</h2><ol><li>Uno prende il telefono e apre la radio: vede due opposti, per esempio freddo e caldo, e il punto dove si nasconde la stazione.</li><li>Dice una cosa sola che stia proprio lì. Stazione quasi al centro, un po' verso il caldo? «Un caffè dimenticato sul tavolo».</li><li>Chiude le ante e lascia il telefono al gruppo, che gira la manopola fin dove crede.</li><li>Fissate l'ago, le ante si aprono e si contano i punti.</li></ol><div><h3>Punti</h3><div class="punti" aria-label="2, 3, 4, 3, 2 punti"><i>2</i><i>3</i><i>4</i><i>3</i><i>2</i></div></div><p>A squadre, chi aspetta prova a dire se la stazione è più a sinistra o più a destra dell'ago: se indovina prende 1 punto.</p>${`<button class="b" data-a="chiudi">Ho capito</button>`}`,
  mie: () => `<h2>Le vostre carte</h2><p>Due opposti per carta, per esempio «Lo fa il nonno» e «Lo fa la nonna».</p><form class="aggiungi"><input type="text" id="ma" placeholder="Da una parte" maxlength="28" autocomplete="off" aria-label="Da una parte"><input type="text" id="mb" placeholder="Dall'altra" maxlength="28" autocomplete="off" aria-label="Dall'altra parte"><button class="b sec">Aggiungi</button></form><ol class="mie">${L().mie.map((m, i) => `<li><span>${esc(m[0])} / ${esc(m[1])}</span><button class="x" data-a="viaMia" data-v="${i}" aria-label="Togli questa carta">${X}</button></li>`).reverse().join('')}</ol><button class="b" data-a="chiudi">Fatto</button>`,
  esci: () => '<h2>Tornare all\'inizio?</h2><p>La partita resta salvata: la ritrovi con «Riprendi la partita».</p><button class="b" data-a="aCasa">Torna all\'inizio</button><button class="b sec" data-a="chiudi">Resta qui</button>'
};
document.addEventListener('submit', e => { e.preventDefault(); const a = $('#ma').value.trim(), z = $('#mb').value.trim(); if (!a) return $('#ma').focus(); if (!z) return $('#mb').focus();
  L().mie.push([a, z]); if (!L().pacchi.includes(MIE)) L().pacchi.push(MIE); salva(true); pagina('prep', true); apri(F.mie()); $('#ma').focus(); });

/* ---------- comandi ---------- */
const imposta = f => { f(L()); salva(true); pagina('prep', true); };
function chiudiGiro() { // assegna i punti del giro
  const g = S.g, i = g.sq ? g.n % 2 : g.n % g.nomi.length, p = R.punti(g.v, g.z); let bonus = 0;
  if (g.sq) { g.pt[i] += p; const giusto = g.lato === 'sx' ? g.z < g.v : g.z > g.v; if (giusto && p < 4) { bonus = 2 - i; g.pt[1 - i]++; } }
  g.storia.push({ c: g.c, i, p, v: +g.v.toFixed(1), z: g.z, bonus }); g.n++; vai('esito'); suono.ante(); suono.esito(p);
}
const A = {
  prep: () => { if (S.f === 'fine') S.g = null; vai('prep'); }, regole: () => apri(F.regole()), mie: () => apri(F.mie()), chiudi, via: inizia,
  riprendi: () => vai(S.g.f),
  esci: () => { if (S.f === 'prep') return vai('home'); if (S.f === 'fine') { S.g = null; return vai('home'); } apri(F.esci()); },
  aCasa: () => { S.g.f = S.f === 'segreto' ? 'passa' : S.f; chiudi(); vai('home'); },
  audio: () => { suoni = !suoni; if (suoni) try { accendi(); } catch { suoni = false; } tastoAudio(); [392, 523].forEach((f, i) => nota(f, i * .12, .6)); },
  modo: v => imposta(l => l.modo = v), giri: v => imposta(l => l.giri = +v), meta: v => imposta(l => l.meta = +v),
  pacco: v => imposta(l => l.pacchi = l.pacchi.includes(v) ? l.pacchi.filter(x => x !== v) : [...l.pacchi, v]),
  aggiungi: () => { imposta(l => l.nomi.push('')); $('#n' + (L().nomi.length - 1)).focus(); },
  togli: v => imposta(l => l.nomi.splice(v, 1)),
  viaMia: v => { imposta(l => { l.mie.splice(v, 1); if (!l.mie.length) l.pacchi = l.pacchi.filter(x => x !== MIE); }); apri(F.mie()); },
  apri: () => { vai('segreto'); suono.ante(); },
  cambia: () => { const g = S.g; g.c = pesca(); salva(true); vai('segreto'); },
  chiudiAnte: () => { vai('cerca'); suono.ante(); },
  fissa: () => { S.g.v = R.v; S.g.sq ? vai('contro') : chiudiGiro(); },
  lato: v => { S.g.lato = v; chiudiGiro(); },
  avanti: () => { const g = S.g; if (!finita()) return giro(); if (!g.sq) { const s = somma(); g.nuovo = s > (L().record[g.tot] || 0); if (g.nuovo) L().record[g.tot] = s; } salva(true); vai('fine'); }
};
document.addEventListener('focusout', () => setTimeout(() => { if (!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) scrollTo(0, 0); }, 60)); // chiusa la tastiera, la pagina torna al suo posto
document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (x && !x.disabled && !(x.classList.contains('b') && Date.now() - cambio < 320)) A[x.dataset.a](x.dataset.v); });
document.addEventListener('input', e => { const d = e.target.dataset; if (d.n) L().nomi[d.n] = e.target.value; else if (d.s) L().squadre[d.s] = e.target.value; else return; salva(true); });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || !(e.target.dataset?.n || e.target.dataset?.s)) return; const i = e.target.id, p = $('#' + i[0] + (+i.slice(1) + 1)); p ? p.focus() : e.target.blur(); });

function avvia(d) {
  if (d && d.v === 1) S = d;
  if (S.f === 'segreto') S.f = 'passa'; // mai riaprire la pagina con la zona in vista
  if (!(V[S.f] || P[S.f]) || (S.f !== 'home' && S.f !== 'prep' && !S.g)) S.f = 'home';
  R.monta($('#radio'), (v, dd) => { if (S.f === 'cerca') { S.g.v = v; } fruscia(v, dd); });
  tastoAudio(); disegna(); collega();
}
addEventListener('pointerup', () => { if (S.f === 'cerca') salva(); });
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(avvia) : avvia(hot?.data);
}
