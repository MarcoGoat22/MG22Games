// Base comune dei tre giochi: salvataggio, suoni, fogli, regole illustrate, giocatori, titoli e penitenza. Ogni gioco chiama B.avvia({...}).
const B = (() => {
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const copia = o => JSON.parse(JSON.stringify(o));
  const piatto = t => String(t).replace(/[ıİ]/g, 'i').replace(/[øØ]/g, 'o').replace(/[łŁ]/g, 'l').replace(/[đĐ]/g, 'd').replace(/ß/g, 'ss').replace(/æ/gi, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mischia = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uno = (a, r = Math.random) => a[Math.floor(r() * a.length)];
  const giorno = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 25)) / 864e5) + 1; };
  const oggi = () => new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  const impronta = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const num = n => Math.round(n).toLocaleString('it-IT');
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  // distanza fra due parole contando anche due lettere scambiate; si ferma oltre il massimo
  function distanza(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return 99; let p2, p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const r = [i]; let m = i; for (let j = 1; j <= b.length; j++) { r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], p2[j - 2] + 1); m = Math.min(m, r[j]); } if (m > max) return 99; p2 = p; p = r; }
    return p[b.length];
  }

  /* ---------- salvataggio: S.lib anche nel proprio account, S.g (partita aperta) solo sul telefono ---------- */
  let C, S, db = null, td = 0;
  function salva(lib) {
    if (lib) S.lib.t = Date.now();
    try { localStorage.setItem(C.chiave, JSON.stringify(S)); } catch {}
    if (lib && db) { clearTimeout(td); td = setTimeout(() => db.set(copia(S.lib)).catch(() => {}), 900); }
  }
  async function collega() {
    try {
      if (!window.claude?.use) return;
      const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!d || !u) return;
      const doc = d.doc('data/users/' + await u.id() + '/' + C.chiave), s = await doc.get(); if (s.metadata?.fromCache) return;
      const r = s.exists ? copia(s.data()) : null; db = doc;
      if (r && r.t > S.lib.t) { S.lib = { ...copia(C.lib), ...r }; salva(); if (S.f === 'home') disegna(true); } else if (S.lib.t) salva(true);
    } catch {}
  }

  /* ---------- suoni, spenti all'avvio ---------- */
  let ac = null, acceso = false, buf = null;
  function nota(f, t = 0, d = .3, v = .08, tipo = 'triangle', f2) { if (!acceso || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), k = ac.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, k); if (f2) o.frequency.exponentialRampToValueAtTime(f2, k + d); g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(v, k + .012); g.gain.exponentialRampToValueAtTime(.0004, k + d); o.connect(g).connect(ac.destination); o.start(k); o.stop(k + d + .05); }
  function soffio(f, t = 0, d = .2, v = .08, q = 1, f2) { if (!acceso || !ac) return; if (!buf) { buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = buf.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), k = ac.currentTime + t; s.buffer = buf; s.loop = true; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, k); if (f2) b.frequency.exponentialRampToValueAtTime(f2, k + d); g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(v, k + .01); g.gain.exponentialRampToValueAtTime(.0004, k + d); s.connect(b).connect(g).connect(ac.destination); s.start(k, Math.random() * .5); s.stop(k + d + .05); }
  const suono = { nota, soffio, tocco: () => nota(340, 0, .08, .04), bene: () => { nota(587, 0, .16); nota(880, .09, .35); }, male: () => { nota(196, 0, .2, .09); nota(155, .13, .35, .09); } };
  const SU = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', GIU = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5m0-5-5 5"/></svg>', X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>', IND = '<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>';
  const tastoAudio = () => { const b = $('#audio'); b.innerHTML = acceso ? SU : GIU; b.setAttribute('aria-pressed', acceso); b.setAttribute('aria-label', acceso ? 'Spegni i suoni' : 'Accendi i suoni'); };

  /* ---------- pagina ---------- */
  let cambio = 0;
  function disegna(fermo) { const p = $('#pagina'), y = $('.v')?.scrollTop || 0; document.body.dataset.f = S.f; p.innerHTML = C.viste[S.f](); if (fermo) { $('.v', p)?.classList.add('fermo'); if ($('.v')) $('.v').scrollTop = y; } $('#esci').hidden = S.f === 'home'; C.dopo?.[S.f]?.(fermo); }
  function vai(f) { S.f = f; cambio = Date.now(); salva(); disegna(); }
  let tv = 0, torna = null;
  function apri(h) { clearTimeout(tv); const v = $('#velo'); if (v.hidden) torna = document.activeElement; v.className = v.hidden ? '' : 'gia'; v.innerHTML = `<div class="foglio" role="dialog" aria-modal="true">${h}</div>`; v.hidden = false; v.querySelector('button')?.focus({ preventScroll: true }); }
  function chiudi() { const v = $('#velo'); if (v.hidden) return; v.className = 'via'; clearTimeout(tv); tv = setTimeout(() => { v.hidden = true; v.innerHTML = ''; }, 170); torna?.isConnected && torna.focus({ preventScroll: true }); C.chiuso?.(); }
  function dico(t) { $('.bolla')?.remove(); const d = document.createElement('div'); d.className = 'bolla'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2400); }
  const b = (a, t, cl = '', v = '', no = false) => `<button class="b ${cl}" data-a="${a}" data-v="${esc(v)}" ${no ? 'disabled' : ''}>${t}</button>`;
  const seg = (k, vv, et) => `<div class="seg" role="group" ${et ? `aria-label="${et}"` : ''}>${vv.map(([v, t]) => `<button data-a="_imposta" data-k="${k}" data-v="${v}" aria-pressed="${String(S.lib[k]) === String(v)}">${t}</button>`).join('')}</div>`;

  /* ---------- giocatori: da 2 a 8 nomi facoltativi, S.lib.nomi ---------- */
  const nomi = () => S.lib.nomi.map((n, i) => n.trim() || 'Giocatore ' + (i + 1));
  const campiNomi = (min = 2, max = 8) => `<div class="nomi">${S.lib.nomi.map((n, i) => `<div><input type="text" data-nome="${i}" value="${esc(n)}" placeholder="Giocatore ${i + 1}" maxlength="14" autocomplete="off" autocapitalize="words" aria-label="Nome del giocatore ${i + 1}">${S.lib.nomi.length > min ? `<button class="tondo" data-a="_togli" data-v="${i}" aria-label="Togli il giocatore ${i + 1}">${X}</button>` : ''}</div>`).join('')}${S.lib.nomi.length < max ? '<button class="link" data-a="_piu">Aggiungi un giocatore</button>' : ''}</div>`;

  /* ---------- fine partita: un titolo buffo per tutti, penitenza facoltativa all'ultimo ---------- */
  const PENE = ['Prepara il caffè, o il tè, per tutti.', 'Fai un complimento sincero a ogni persona al tavolo.', 'Parla in rima fino alla prossima partita.', 'Racconta la tua figuraccia più innocente.', 'Canta il ritornello che scelgono gli altri.', 'Imita un animale finché qualcuno lo indovina.', 'Per dieci minuti chiama tutti «eccellenza».', 'Fai da cameriere per il prossimo giro.', 'Balla venti secondi senza musica.', 'Leggi l\'ultimo messaggio che hai ricevuto con voce da telegiornale.', 'Cammina fino alla porta e ritorno come in passerella.', 'Fai la telecronaca di quello che fa la persona alla tua destra.', 'Tieni un discorso di ringraziamento, come se avessi vinto un premio.', 'Di\' tre cose belle sulla persona che ti ha battuto.', 'Racconta una barzelletta. Se nessuno ride, un\'altra.', 'Fai una dichiarazione d\'amore a un oggetto della stanza.'];
  // regole = [[titolo, perché, valore(i)], ...]: ognuno prende il titolo in cui spicca, senza doppioni
  function titoli(n, regole, base) {
    const c = []; regole.forEach((r, k) => { for (let i = 0; i < n; i++) { const v = r[2](i), altri = Math.max(0, ...Array.from({ length: n }, (_, j) => j === i ? 0 : r[2](j))); if (v > 0) c.push({ i, k, s: v - altri + v * .1 + (regole.length - k) * .001 }); } });
    c.sort((a, b) => b.s - a.s); const t = {}, presi = new Set(); for (const x of c) if (!(x.i in t) && !presi.has(x.k)) { t[x.i] = [regole[x.k][0], regole[x.k][1]]; presi.add(x.k); }
    const g = mischia(base); for (let i = 0; i < n; i++) t[i] ||= g.pop() || base[0]; return t;
  }

  /* ---------- regole in tre schermate, la prima volta si aprono da sole ---------- */
  let poi = null;
  function regole(i = 0) { const p = C.regole[i], u = i === C.regole.length - 1; apri(`<div class="fig">${p[0]}</div><h2>${p[1]}</h2><p>${p[2]}</p>${u && C.fonte ? `<p class="fonte">${C.fonte}</p>` : ''}<div class="pallini" aria-label="Schermata ${i + 1} di ${C.regole.length}">${C.regole.map((_, k) => `<i class="${k === i ? 'qui' : ''}"></i>`).join('')}</div><div class="due">${i ? b('_regole', 'Indietro', 'sec', i - 1) : b('_visto', poi ? 'Salta' : 'Chiudi', 'sec')}${u ? b('_visto', poi ? 'Si gioca' : 'Ho capito') : b('_regole', 'Avanti', '', i + 1)}</div>`); C.figura?.(i); }
  const prima = f => { if (S.lib.visto) return f(); poi = f; regole(0); };

  /* statistiche per modalità: S.lib.st[m] = { g partite, r record, tot } */
  function segna(m, punti) { const x = S.lib.st[m] ||= { g: 0, r: 0, tot: 0 }; x.g++; x.tot += punti; const rec = punti > x.r; if (rec) x.r = punti; salva(true); return rec && x.g > 1; }
  const st = m => S.lib.st[m] || { g: 0, r: 0, tot: 0 };

  const base = {
    chiudi, regole: () => { poi = null; regole(0); }, _regole: v => regole(+v), _visto: () => { const f = poi; poi = null; if (!S.lib.visto) { S.lib.visto = true; salva(true); } chiudi(); f?.(); },
    _imposta: (v, k) => { S.lib[k] = typeof C.lib[k] === 'number' ? +v : v; salva(true); suono.tocco(); disegna(true); },
    _piu: () => { S.lib.nomi.push(''); salva(true); disegna(true); $(`[data-nome="${S.lib.nomi.length - 1}"]`)?.focus(); }, _togli: v => { S.lib.nomi.splice(+v, 1); salva(true); disegna(true); },
    penitenza: () => { apri(`<h2>Penitenza</h2><p class="pena">${uno(PENE)}</p>${b('penitenza', 'Un\'altra', 'sec')}${b('chiudi', 'Va bene')}`); },
    audio: () => { acceso = !acceso; if (acceso) try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume().catch(() => {}); } catch { acceso = false; } tastoAudio(); nota(392, 0, .4); nota(523, .12, .5); C.audio?.(acceso); },
    esci: () => { if (!S.g || S.g.fine || C.leggere?.includes(S.f)) { S.g = null; C.ferma?.(); return vai('home'); } C.pausa?.(true); apri(`<h2>Lasciare la partita?</h2><p>Questa partita va persa.</p>${b('_casa', 'Torna all\'inizio')}${b('chiudi', 'Continua a giocare', 'sec')}`); },
    _casa: () => { C.ferma?.(); S.g = null; const v = $('#velo'); v.hidden = true; v.innerHTML = ''; vai('home'); }
  };
  function avvia(c) {
    C = c; C.lib = { t: 0, visto: false, nomi: ['', ''], st: {}, ...c.lib }; S = { v: 1, lib: copia(C.lib), g: null, f: 'home' };
    try { const x = JSON.parse(localStorage.getItem(C.chiave)); if (x?.v === 1) S.lib = { ...copia(C.lib), ...x.lib }; } catch {}
    document.body.insertAdjacentHTML('afterbegin', `<header id="testa"><button class="tondo" id="esci" data-a="esci" aria-label="Torna indietro">${IND}</button><button class="tondo" id="audio" data-a="audio"></button></header><main id="pagina"></main><div id="velo" hidden></div>`);
    document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (!x) { if (e.target.id === 'velo') chiudi(); return; } if (x.disabled || (x.classList.contains('b') && Date.now() - cambio < 260)) return; const f = C.azioni[x.dataset.a] || base[x.dataset.a]; f?.(x.dataset.v, x.dataset.k, x); });
    document.addEventListener('input', e => { const i = e.target.dataset?.nome; if (i !== undefined) { S.lib.nomi[i] = e.target.value; salva(true); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(); });
    document.addEventListener('visibilitychange', () => C.pausa?.(document.hidden || !$('#velo').hidden));
    tastoAudio(); disegna(); collega();
  }
  return { $, $$, esc, piatto, semi, mischia, uno, giorno, oggi, impronta, num, calmo, distanza, suono, avvia, salva, disegna, vai, apri, chiudi, dico, b, seg, nomi, campiNomi, titoli, prima, segna, st, X, get S() { return S; }, get suoni() { return acceso; } };
})();
