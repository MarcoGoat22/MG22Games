// Parti uguali nei tre giochi in due. Il gioco definisce V (schermate con la scena), P (pagine), F (fogli), A (comandi) e chiama parti().
const $ = s => document.querySelector(s), testo = $('#testo'), base = $('#base'), prep = $('#prep'), velo = $('#velo');
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const caso = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const mescola = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = caso(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const quanti = (n, s, p) => n + ' ' + (n === 1 ? s : p);
const V = {}, P = {}, F = {}, A = {};
let C, S, db = null, timerDb = 0;
const L = () => S.lib;

/* ---------- dati salvati ----------
   S.lib resta (anche nel proprio account); S.g è la partita in corso, solo su questo telefono */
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
    if (r && r.t > S.lib.t) { S.lib = { ...C.lib(), ...r }; salva(); if (S.f === 'prep') pagina('prep', true); else if (S.f === 'home') disegna(); }
    else if (S.lib.t) salva(true);
  } catch {}
}
const nome = i => { const n = L().nomi.map((x, k) => x.trim() || C.nomi[k]); return n[i] + (i && n[0].toLowerCase() === n[1].toLowerCase() ? ' 2' : ''); };

/* ---------- suoni: spenti all'avvio ---------- */
let ac = null, suoni = false;
const ONDE = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/>';
function nota(f, t = 0, d = 1, v = .09, tipo = 'triangle', f2) {
  if (!suoni || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), k = ac.currentTime + t;
  o.type = tipo; o.frequency.setValueAtTime(f, k); if (f2) o.frequency.exponentialRampToValueAtTime(f2, k + d * .7);
  g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(v, k + .015); g.gain.exponentialRampToValueAtTime(.0004, k + d);
  o.connect(g).connect(ac.destination); o.start(k); o.stop(k + d + .05);
}
function tastoAudio() { const b = $('#audio'); b.innerHTML = ONDE + (suoni ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>' : '<path d="m16 9.500 5 5m0-5-5 5"/></svg>'); b.setAttribute('aria-pressed', suoni); b.setAttribute('aria-label', suoni ? 'Suoni accesi' : 'Suoni spenti'); }
A.audio = () => { suoni = !suoni; if (suoni) try { ac = ac || new AudioContext(); ac.resume(); } catch { suoni = false; } tastoAudio(); nota(392, 0, .6); nota(523, .12, .7); };

/* ---------- pezzi di pagina ---------- */
const b = (a, t, cl = '', v = '', no) => `<button class="b ${cl}" data-a="${a}" data-v="${v}" ${no ? 'disabled' : ''}>${t}</button>`;
const pr = q => `aria-pressed="${!!q}"`;
const seg = (a, vv, att) => `<div class="seg">${vv.map(([v, t]) => `<button data-a="${a}" data-v="${v}" ${pr(att === v)}>${t}</button>`).join('')}</div>`;
const campiNomi = () => `<section><h3>Chi gioca</h3>${[0, 1].map(i => `<div class="persona"><input type="text" id="n${i}" data-n="${i}" value="${esc(L().nomi[i])}" placeholder="${C.nomi[i]}" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Nome della persona ${i + 1}"></div>`).join('')}</section>`;
const X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>';

/* ---------- chi comincia e a chi va il telefono (chiesto il 30/12) ----------
   telA(i): icona e titolo da mettere in una schermata «passa il telefono»; alla prima della partita dice «Comincia…». Il tasto accanto si chiama sempre «Apri».
   passaA({ i, poi, nota, segreto }): mostra in qualunque momento la schermata «Prendi il telefono, …», poi col tasto Apri va a «poi». i: null = tutti e due, telefono in mezzo. segreto: l'altra persona non deve guardare.
   C.primo(S.g, schermata) dice chi comincia (0, 1, null oppure { i, nota, segreto }): la schermata compare da sola prima della prima. Se dà undefined, la prima schermata usa già telA(). */
const ICOTEL = '<svg class="telef" viewBox="0 0 48 48" aria-hidden="true"><g><rect x="15" y="7" width="18" height="34" rx="4.500"/><path d="M22 36.500h4"/></g><path d="M8 17q-3 7 0 14M40 17q3 7 0 14"/></svg>';
const telA = i => ICOTEL + (S.g?.ini ? `<h2>Comincia ${esc(nome(i))}</h2><p class="tele">Prendi il telefono, ${esc(nome(i))}.</p>` : `<h2>Prendi il telefono, ${esc(nome(i))}</h2>`);
const fScena = () => S.f === 'apri' ? 'home' : S.f; // mentre si passa il telefono la scena è quella iniziale: usare questa e non S.f nei disegni
let nasce = 0; // vero dal tasto che avvia la partita fino alla prima schermata
const passaA = p => { S.g.apre = p; vai('apri'); };
V.apri = () => { const p = S.g.apre; return { t: p.i == null ? `${ICOTEL}<h2>Si comincia insieme</h2><p>${p.nota || 'Mettete il telefono in mezzo a voi.'}</p>` : `${telA(p.i)}${p.nota || p.segreto ? `<p>${p.nota || `${esc(nome(1 - p.i))} non deve guardare.`}</p>` : ''}`, b: b('apriTel', 'Apri') }; };
A.apriTel = () => vai(S.g.apre.poi);
function primaDi(f) { // la schermata da mostrare al posto di f
  if (!S.g || !V[f] || f === 'home') return f;
  if (nasce) { nasce = 0; S.g.ini = f; const p = C.primo?.(S.g, f); if (p === undefined) return f; S.g.apre = { poi: f, ...(p === null || typeof p === 'number' ? { i: p } : p) }; return S.g.ini = 'apri'; }
  if (S.g.ini && (f !== S.g.ini || S.f === f)) S.g.ini = 0;
  return f;
}

function disegna(calmo) {
  const f = S.f, piena = !!P[f];
  $('#esci').hidden = f === 'home'; $('#segna').textContent = S.g && V[f] && f !== 'home' && f !== 'apri' ? C.segna(f) : '';
  prep.hidden = !piena; $('#palco').inert = piena; document.body.dataset.f = f === 'apri' ? 'home' : f;
  if (piena) return pagina(f);
  const v = V[f]();
  testo.className = v.cl || ''; testo.innerHTML = v.t; if (!calmo) { void testo.offsetWidth; testo.classList.add('entra'); }
  base.innerHTML = v.b; C.scena(f === 'apri' ? 'home' : f, calmo);
}
function pagina(f, fermo) { const y = prep.querySelector('.scorri')?.scrollTop || 0; prep.classList.toggle('fermo', !!fermo); prep.innerHTML = P[f](); if (fermo) prep.querySelector('.scorri').scrollTop = y; }
function vai(f, calmo) { S.f = f = primaDi(f); salva(); disegna(calmo); }
const imposta = f => { f(L()); salva(true); pagina('prep', true); };

/* ---------- fogli ---------- */
let tornaA = null;
function apri(h) { if (velo.hidden) tornaA = document.activeElement; velo.innerHTML = `<div class="foglio" role="dialog" aria-modal="true" tabindex="-1">${h}</div>`; velo.hidden = false; velo.firstChild.focus({ preventScroll: true }); velo.firstChild.style.outline = 'none'; }
function chiudi() { velo.hidden = true; velo.innerHTML = ''; tornaA?.isConnected && tornaA.focus({ preventScroll: true }); }
velo.addEventListener('click', e => { if (e.target === velo) chiudi(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !velo.hidden) chiudi(); });
F.esci = () => `<h2>Tornare all'inizio?</h2><p>La partita resta salvata: la ritrovate con «Riprendi».</p>${b('aCasa', 'Torna all\'inizio')}${b('chiudi', 'Resta qui', 'sec')}`;

const finita = () => S.f === 'fine' || S.f === 'vince';
/* ---------- comandi comuni ---------- */
Object.assign(A, {
  chiudi, regole: () => apri(F.regole()),
  prep: () => { if (finita()) S.g = null; vai('prep'); },
  riprendi: () => vai(S.g.f || C.inizio),
  esci: () => { if (S.f === 'prep') return vai('home'); if (finita()) { S.g = null; return vai('home'); } apri(F.esci()); },
  aCasa: () => { S.g.f = C.copri[S.f] || S.f; chiudi(); vai('home'); }
});
document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (x && !x.disabled) A[x.dataset.a](x.dataset.v, x); });
document.addEventListener('input', e => { const d = e.target.dataset; if (d.n) { L().nomi[d.n] = e.target.value; salva(true); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset?.n) e.target.blur(); });
// l'iPhone a volte lascia la pagina spostata dopo la tastiera
document.addEventListener('focusout', () => setTimeout(() => { if (!/INPUT/.test(document.activeElement?.tagName)) scrollTo(0, 0); }, 60));

/* C: { ch, nomi, lib(), segna(f), scena(f, calmo), monta(), inizio, copri: {schermata segreta: dove tornare} } */
function parti(c) {
  C = c; const vuoto = () => ({ v: 1, lib: C.lib(), g: null, f: 'home' }), unisci = x => ({ ...vuoto(), ...x, lib: { ...C.lib(), ...x.lib } });
  S = vuoto();
  try { const x = JSON.parse(localStorage.getItem(C.ch)); if (x && x.v === 1) S = unisci(x); } catch {}
  const avvia = d => {
    if (d && d.v === 1) S = unisci(d);
    if (S.g && C.copri[S.f]) S.f = C.copri[S.f]; // mai riaprire la pagina con un segreto in vista
    if (!(V[S.f] || P[S.f]) || (S.f !== 'home' && S.f !== 'prep' && !S.g)) S.f = 'home';
    C.monta?.(); tastoAudio(); disegna(); collega();
  };
  const hot = window.claude?.hot; hot?.snapshot?.(() => S); hot?.ready ? hot.ready(avvia) : avvia(hot?.data);
}
