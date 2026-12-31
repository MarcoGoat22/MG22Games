// Base comune dei giochi nuovi: salvataggio, suoni, fogli, regole, statistiche. Ogni gioco chiama B.avvia({...}).
const B = (() => {
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const copia = o => JSON.parse(JSON.stringify(o));
  const piatto = t => String(t).replace(/[ıİ]/g, 'i').replace(/[øØ]/g, 'o').replace(/[łŁ]/g, 'l').replace(/[đĐ]/g, 'd').replace(/ß/g, 'ss').replace(/æ/gi, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/ +/g, ' ').trim();
  // caso normale e caso «del giorno», uguale per tutti nello stesso giorno
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mischia = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uno = (a, r = Math.random) => a[Math.floor(r() * a.length)];
  const giorno = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 24)) / 864e5) + 1; };
  const oggi = () => new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });

  /* ---------- salvataggio: S.lib anche nel proprio account, S.g (partita aperta) solo sul telefono ---------- */
  let C, S, db = null, td = 0;
  function salva(lib) {
    if (self.STANZA_?.salvata(lib)) return;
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
  const suono = { nota, soffio, tocco: () => nota(340, 0, .08, .04), bene: () => { nota(587, 0, .16); nota(880, .09, .35); }, male: () => { nota(196, 0, .2, .09); nota(155, .13, .35, .09); }, fischio: () => { for (const t of [0, .22, .44]) nota(2300, t, t > .4 ? .6 : .15, .05, 'square', 2360); }, folla: () => { soffio(700, 0, 2, .16, .5, 1200); soffio(1500, .1, 1.6, .07, .6); [523, 659, 784].forEach((f, i) => nota(f, i * .1, .6, .07)); } };
  const SU = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', GIU = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5m0-5-5 5"/></svg>', X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>', IND = '<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>';
  const tastoAudio = () => { const b = $('#audio'); b.innerHTML = acceso ? SU : GIU; b.setAttribute('aria-pressed', acceso); b.setAttribute('aria-label', acceso ? 'Spegni i suoni' : 'Accendi i suoni'); };

  /* ---------- pagina ---------- */
  let cambio = 0;
  function disegna(fermo) { const p = $('#pagina'), y = $('.v')?.scrollTop || 0; document.body.dataset.f = S.f; p.innerHTML = C.viste[S.f](); if (fermo) { $('.v', p)?.classList.add('fermo'); if ($('.v')) $('.v').scrollTop = y; } $('#esci').hidden = S.f === 'home'; C.dopo?.[S.f]?.(fermo); self.STANZA_?.disegnato(); }
  function vai(f) { if (self.STANZA_?.ferma()) return; chiudi(); S.f = f; cambio = Date.now(); salva(); disegna(); }
  let tv = 0, torna = null;
  function apri(h) { clearTimeout(tv); const v = $('#velo'); if (v.hidden) torna = document.activeElement; v.className = v.hidden ? '' : 'gia'; v.innerHTML = `<div class="foglio" role="dialog" aria-modal="true">${h}</div>`; v.hidden = false; v.querySelector('button')?.focus({ preventScroll: true }); }
  function chiudi() { const v = $('#velo'); if (v.hidden) return; v.className = 'via'; clearTimeout(tv); tv = setTimeout(() => { v.hidden = true; v.innerHTML = ''; }, 170); torna?.isConnected && torna.focus({ preventScroll: true }); }
  function dico(t) { $('.bolla')?.remove(); const d = document.createElement('div'); d.className = 'bolla'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2400); }
  const b = (a, t, cl = '', v = '', no = false) => `<button class="b ${cl}" data-a="${a}" data-v="${esc(v)}" ${no ? 'disabled' : ''}>${t}</button>`;
  const seg = (k, vv) => `<div class="seg" role="group">${vv.map(([v, t]) => `<button data-a="_imposta" data-k="${k}" data-v="${v}" aria-pressed="${S.lib[k] === v}">${t}</button>`).join('')}</div>`;
  const livelli = () => seg('liv', [['facile', 'Facile'], ['medio', 'Medio'], ['difficile', 'Difficile']]);
  const nomi = () => [0, 1].map(i => S.lib.nomi[i].trim() || 'Giocatore ' + (i + 1));
  const campiNomi = () => `<div class="nomi">${[0, 1].map(i => `<input type="text" data-nome="${i}" value="${esc(S.lib.nomi[i])}" placeholder="Giocatore ${i + 1}" maxlength="14" autocomplete="off" autocapitalize="words" aria-label="Nome del giocatore ${i + 1}">`).join('')}</div>`;

  /* ---------- regole in tre schermate, la prima volta si aprono da sole ---------- */
  let poi = null;
  function regole(i = 0) { const p = C.regole[i], u = i === C.regole.length - 1; apri(`<div class="fig">${p[0]}</div><h2>${p[1]}</h2><p>${p[2]}</p>${u && C.fonte ? `<p class="fonte">${C.fonte}</p>` : ''}<div class="pallini" aria-label="Schermata ${i + 1} di ${C.regole.length}">${C.regole.map((_, k) => `<i class="${k === i ? 'qui' : ''}"></i>`).join('')}</div><div class="due">${i ? b('_regole', 'Indietro', 'sec', i - 1) : b('_visto', poi ? 'Salta' : 'Chiudi', 'sec')}${u ? b('_visto', poi ? 'Si gioca' : 'Ho capito') : b('_regole', 'Avanti', '', i + 1)}</div>`); }
  const prima = f => { if (S.lib.visto) return f(); poi = f; regole(0); }; // prima partita: regole, poi si gioca

  /* statistiche per modalità: S.lib.st[m] = { g partite, v vinte, s serie, r record } */
  function segna(m, vinta, punti) { const x = S.lib.st[m] ||= { g: 0, v: 0, s: 0, r: 0 }; x.g++; if (vinta) { x.v++; x.s++; } else x.s = 0; const rec = punti > x.r; if (rec) x.r = punti; salva(true); return rec && x.g > 1; }
  const st = m => S.lib.st[m] || { g: 0, v: 0, s: 0, r: 0 };

  const base = {
    chiudi, regole: () => { poi = null; regole(0); }, _regole: v => regole(+v), _visto: () => { const f = poi; poi = null; if (!S.lib.visto) { S.lib.visto = true; salva(true); } chiudi(); f?.(); },
    _imposta: (v, k) => { S.lib[k] = v; salva(true); suono.tocco(); disegna(true); }, 
    audio: () => { acceso = !acceso; if (acceso) try { ac = ac || new AudioContext(); ac.resume().catch(() => {}); } catch { acceso = false; } tastoAudio(); nota(392, 0, .4); nota(523, .12, .5); },
    esci: () => { if (!S.g || S.g.fine || ['home', 'scegli', 'prep', 'fine'].includes(S.f)) { S.g = null; C.ferma?.(); return vai('home'); } apri(`<h2>Lasciare la partita?</h2><p>${C.riprende?.(S.g) === false ? 'Questa partita va persa.' : 'Resta salvata: la riprendi dalla prima schermata.'}</p>${b('_casa', 'Torna all\'inizio')}${b('chiudi', 'Continua a giocare', 'sec')}`); },
    _casa: () => { C.ferma?.(); if (C.riprende?.(S.g) === false) S.g = null; else S.g.f = S.f; chiudi(); vai('home'); }, riprendi: () => vai(S.g.f || 'gioca')
  };
  function avvia(c) {
    C = c; C.lib = { t: 0, visto: false, liv: 'facile', nomi: ['', ''], st: {}, ...c.lib }; S = { v: 1, lib: copia(C.lib), g: null, f: 'home' };
    try { const x = JSON.parse(localStorage.getItem(C.chiave)); if (x?.v === 1) { S = x; S.lib = { ...copia(C.lib), ...x.lib }; if (S.g && !S.g.fine && S.f !== 'home') S.g.f = S.f; if (S.g?.fine) S.g = null; } } catch {} S.f = 'home';
    document.body.insertAdjacentHTML('afterbegin', `<header id="testa"><button class="tondo" id="esci" data-a="esci" aria-label="Torna indietro">${IND}</button><button class="tondo" id="audio" data-a="audio"></button></header><main id="pagina"></main><div id="velo" hidden></div>`);
    document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (!x) { if (e.target.id === 'velo') chiudi(); return; } if (x.disabled || (x.classList.contains('b') && Date.now() - cambio < 260)) return; const f = C.azioni[x.dataset.a] || base[x.dataset.a]; f?.(x.dataset.v, x.dataset.k, x); });
    document.addEventListener('input', e => { const i = e.target.dataset?.nome; if (i !== undefined) { S.lib.nomi[i] = e.target.value; salva(true); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { chiudi(); } });
    tastoAudio(); disegna(); collega();
  }
  // vibrazione breve, dove il telefono la permette
  const vibra = n => { try { navigator.vibrate?.(n); } catch {} };
  return { $, $$, esc, piatto, semi, mischia, uno, giorno, oggi, suono, avvia, salva, disegna, vai, apri, chiudi, dico, b, seg, livelli, nomi, campiNomi, prima, segna, st, vibra, X, IND, get S() { return S; }, set S(x) { S = x; }, get C() { return C; }, get acceso() { return acceso; }, get ac() { return ac; } };
})();
