// Base comune dei cinque giochi: salvataggio, suoni, fogli, ricerca dei calciatori, dati. Ogni gioco chiama B.avvia({...}).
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

  /* ---------- dati ---------- */
  const D = window.DATI || {}, n36 = t => parseInt(t, 36);
  const SQ = D.squadre?.map((r, i) => { const [n, m, a, b] = r.split('|'); return { i, n, m, a, b }; }) || [];
  const RUOLI = { GK: ['Portiere', 'POR', 0], RB: ['Terzino destro', 'TD', 1], LB: ['Terzino sinistro', 'TS', 1], CB: ['Difensore centrale', 'DC', 1], DM: ['Mediano', 'MED', 2], CM: ['Centrocampista', 'CC', 2], RM: ['Esterno destro', 'ED', 2], LM: ['Esterno sinistro', 'ES', 2], AM: ['Trequartista', 'TRQ', 2], RW: ['Ala destra', 'AD', 3], LW: ['Ala sinistra', 'AS', 3], SS: ['Seconda punta', 'SP', 3], CF: ['Centravanti', 'ATT', 3] };
  const NZ = Object.fromEntries(Object.entries(D.nazioni || {}).map(([k, v]) => { const [n, c] = v.split('|'); return [k, { k, n, c }]; }));
  const P = (D.giocatori || '').split('\n').filter(Boolean).map((r, i) => {
    const [n, nz, ru, piede, y, u, cl] = r.split('|'), k = piatto(n);
    return { i, n, nz, ru, piede, y: +y, u: n36(u.replace('*', '')), at: u.endsWith('*'), cl: cl ? cl.split('.').map(n36) : [], k, w: k.split(' ') };
  });
  const CA = D.carriere?.split('\n'), SG = D.stagioni?.split('\n'), mem = {};
  // carriera: [{a, b (0 = ancora lì), c squadra, p 0 comprato / 1 prestito / 2 prestito poi suo, e milioni, n presenze, g gol}]
  const carriera = i => CA[i] ? CA[i].split(';').filter(Boolean).map(r => { const [a, b, c, p, e, n] = r.split(','), [x, g] = n ? n.split('/') : []; return { a: +a, b: +b || 0, c: n36(c), p: +p || 0, e: +e || 0, n: +x || 0, g: +g || 0 }; }) : [];
  // stagioni: { squadra: { anno: 0 in rosa / 1 poche / 2 parecchie / 3 tante presenze } }
  const stagioni = i => mem[i] ??= Object.fromEntries((SG?.[i] || '').split(';').filter(Boolean).map(r => { const [c, l] = r.split(':'); return [n36(c), Object.fromEntries(l.split(',').map(x => [n36(x.slice(0, -1)) + 1950, +x.slice(-1)]))]; }));
  // squadre e anni in cui due calciatori hanno giocato insieme davvero: due stagioni, o una da titolari tutti e due
  function insieme(i, j) { const a = stagioni(i), b = stagioni(j), o = []; for (const c in a) if (b[c]) { const y = Object.keys(a[c]).filter(y => a[c][y] > 1 && b[c][y] > 1).map(Number); if (y.length > 1 || (y.length && a[c][y[0]] > 2 && b[c][y[0]] > 2)) o.push({ c: +c, a: y[0], b: y.at(-1) + 1, q: y.length }); } return o; }
  const mai = (i, j) => { const a = stagioni(i), b = stagioni(j); for (const c in a) if (b[c]) for (const y in a[c]) if (b[c][y] !== undefined) return false; return true; };
  const livello = l => l === 'facile' ? [0, 230] : l === 'medio' ? [120, 700] : [450, 1500];
  const diLivello = l => { const [a, b] = livello(l); return P.slice(a, b); };
  const nome = p => p.n.replace(/ \((\d{4})\)$/, '');
  // nome breve: il cognome, ma intero quando da solo non direbbe chi è
  const VAGHI = new Set('carlos jesus junior silva luiz alves costa santos alonso fernandes sandro oliveira ruiz torres martinez garcia sanchez lopez rodriguez hernandez gonzalez fernandez suarez perez cesar alba roberto luis neves mendes alberto pereira gomez ramos navas diaz romero felipe augusto eduardo paulo gabriel moura lima souza melo correa vieira mari felix leao simon jackson williams smith jones brown young cole ferreira neto alvarez castro moreno'.split(' '));
  const corto = p => { const n = nome(p).replace(/ \(.*/, ''), w = n.split(' '); if (w.length < 2 || VAGHI.has(piatto(w.at(-1)))) return n; const k = w.findIndex((x, i) => i && /^(de|di|da|del|dos|la|le|lo|el|van|von|der|den|ter|mac)$/i.test(x)); return w.slice(k > 0 ? k : w.length - 1).join(' '); };
  // la squadra di una vita: quella con più stagioni
  const principale = p => { const s = stagioni(p.i); let m = p.u, v = -1; for (const c in s) { const t = Object.values(s[c]).reduce((a, x) => a + x, 0) * (SQ[c].m ? 1 : .4); if (t > v) { v = t; m = +c; } } return m; };
  const bandiera = k => { const sc = { EN: 'gbeng', SC: 'gbsct', WA: 'gbwls' }[k]; if (sc) return String.fromCodePoint(0x1F3F4, ...[...sc].map(c => 0xE0000 + c.charCodeAt(0)), 0xE007F); return String.fromCodePoint(...[...(k === 'NI' ? 'GB' : k)].map(c => 127397 + c.charCodeAt(0))); };

  /* ---------- maglie: motivo e due colori ---------- */
  const TAGLIO = 'M30 6 12 14 2 34l14 8 6-7v59h56V35l6 7 14-8-10-20-18-8c-4 8-36 8-40 0Z';
  let nm = 0;
  function maglia(m, a, b, num = '', cl = '') {
    a = '#' + (a || 'dfe3e6'); b = '#' + (b || a.slice(1)); const id = 'm' + (++nm); let d = '';
    if (m === 'v') d = [14, 38, 62, 86].map(x => `<path d="M${x - 6} 0h12v100h-12z" fill="${b}"/>`).join('');
    if (m === 'o') d = [18, 42, 66, 90].map(y => `<path d="M0 ${y}h100v12H0z" fill="${b}"/>`).join('');
    if (m === 'h') d = `<path d="M50 0h50v100H50z" fill="${b}"/>`;
    if (m === 'm') d = `<path d="M0 0h22v50H0zM78 0h22v50H78z" fill="${b}"/>`;
    if (m === 'c') d = `<path d="M38 0h24v100H38z" fill="${b}"/>`;
    if (m === 'c1') d = `<path d="M41 0h18v100H41z" fill="${b}"/>`;
    if (m === 'f') d = `<path d="M0 40h100v18H0z" fill="${b}"/>`;
    if (m === 'V') d = `<path d="m16 24 34 34 34-34v18L50 76 16 42z" fill="${b}"/>`;
    if (m === 'd') d = `<path d="M14 8h18l58 78v14H78z" fill="${b}"/>`;
    if (m === 'D') d = `<path d="M100 0v100H0z" fill="${b}"/>`;
    if (m === 'k') d = Array.from({ length: 36 }, (_, i) => (i + (i / 6 | 0)) % 2 ? `<path d="M${i % 6 * 17} ${(i / 6 | 0) * 17}h17v17h-17z" fill="${b}"/>` : '').join('');
    const L = h => { const n = parseInt(h.length < 5 ? h.slice(1).replace(/./g, '$&$&') : h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11; }, chiaro = L(a) > 165, col = (m === 's' || !m) && Math.abs(L(a) - L(b)) > 70 ? b : chiaro ? '#14161c' : '#fff', bordo = chiaro ? 'rgba(20,24,40,.8)' : 'rgba(0,0,0,.55)';
    return `<svg class="maglia ${cl}" viewBox="-2 0 104 100" aria-hidden="true"><clipPath id="${id}"><path d="${TAGLIO}"/></clipPath><g clip-path="url(#${id})"><path d="M0 0h100v100H0z" fill="${a}"/>${d}<path d="M64 0h40v100H72z" fill="#000" opacity=".09"/></g><path d="${TAGLIO}" fill="none" stroke="${bordo}" stroke-width="2.5" stroke-linejoin="round"/><path d="M31 7c5 7 33 7 38 0" fill="none" stroke="${m === 's' && b !== a ? b : bordo}" stroke-width="4"/>${num !== '' ? `<text x="50" y="72" text-anchor="middle" font-size="${String(num).length > 2 ? 26 : 40}" font-weight="800" fill="${col}" stroke="${col === '#fff' ? 'rgba(0,0,0,.55)' : 'rgba(255,255,255,.75)'}" stroke-width="${m && m !== 's' ? 6 : 0}" paint-order="stroke" class="num">${num}</text>` : ''}</svg>`;
  }
  const magliaDi = (c, num, cl) => { const s = SQ[c] || {}; return maglia(s.m || 's', s.a, s.b, num, cl); };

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
  const suono = { nota, soffio, tocco: () => nota(340, 0, .08, .04), bene: () => { nota(587, 0, .16); nota(880, .09, .35); }, male: () => { nota(196, 0, .2, .09); nota(155, .13, .35, .09); }, fischio: () => { for (const t of [0, .22, .44]) nota(2300, t, t > .4 ? .6 : .15, .05, 'square', 2360); }, folla: () => { soffio(700, 0, 2, .16, .5, 1200); soffio(1500, .1, 1.6, .07, .6); [523, 659, 784].forEach((f, i) => nota(f, i * .1, .6, .07)); } };
  const SU = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', GIU = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5m0-5-5 5"/></svg>', X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>', IND = '<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>';
  const tastoAudio = () => { const b = $('#audio'); b.innerHTML = acceso ? SU : GIU; b.setAttribute('aria-pressed', acceso); b.setAttribute('aria-label', acceso ? 'Spegni i suoni' : 'Accendi i suoni'); };

  /* ---------- pagina ---------- */
  let cambio = 0;
  function disegna(fermo) { const p = $('#pagina'), y = $('.v')?.scrollTop || 0; document.body.dataset.f = S.f; p.innerHTML = C.viste[S.f](); if (fermo) { $('.v', p)?.classList.add('fermo'); if ($('.v')) $('.v').scrollTop = y; } $('#esci').hidden = S.f === 'home'; C.dopo?.[S.f]?.(fermo); }
  function vai(f) { S.f = f; cambio = Date.now(); chiudiCerca(); salva(); disegna(); }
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
  function regole(i = 0) { const p = C.regole[i], u = i === C.regole.length - 1; apri(`<div class="fig">${p[0]}</div><h2>${p[1]}</h2><p>${p[2]}</p>${u ? `<p class="fonte">${C.fonte || 'Dati di Transfermarkt da raccolte aperte, aggiornati a giugno 2026.'}</p>` : ''}<div class="pallini" aria-label="Schermata ${i + 1} di ${C.regole.length}">${C.regole.map((_, k) => `<i class="${k === i ? 'qui' : ''}"></i>`).join('')}</div><div class="due">${i ? b('_regole', 'Indietro', 'sec', i - 1) : b('_visto', poi ? 'Salta' : 'Chiudi', 'sec')}${u ? b('_visto', poi ? 'Si gioca' : 'Ho capito') : b('_regole', 'Avanti', '', i + 1)}</div>`); }
  const prima = f => { if (S.lib.visto) return f(); poi = f; regole(0); }; // prima partita: regole, poi si gioca

  /* ---------- ricerca di un calciatore ---------- */
  let cer = null;
  function trova(q, max = 14) {
    const w = piatto(q).split(' ').filter(Boolean); if (!w.length || w.join('').length < 2) return []; const r = [];
    for (const p of P) { let v = 0, ok = true; for (const x of w) { const i = p.w.findIndex(z => z.startsWith(x)); if (i < 0) { if (w.join('').length > 3 && p.k.replace(/ /g, '').includes(w.join(''))) { v += 3000; break; } ok = false; break; } if (p.w[i] !== x) v += 25; if (i === 0 && p.w.length > 1) v += 160; } if (ok) r.push([v + p.i, p]); }
    return r.sort((a, b) => a[0] - b[0]).slice(0, max).map(x => x[1]);
  }
  function cerca(o) { // { titolo, scegli(p), usati:Set, nota }
    chiudiCerca(); cer = o; const d = document.createElement('div'); d.id = 'cerca'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div><div class="testa"><p>${o.titolo}</p><button class="tondo" data-a="_chiudiCerca" aria-label="Chiudi la ricerca">${X}</button></div><input type="text" inputmode="text" enterkeyhint="done" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi il cognome" aria-label="Cerca un calciatore"><ul></ul></div>`;
    document.body.append(d); const i = $('input', d), u = $('ul', d);
    const agg = () => { const l = trova(i.value), q = piatto(i.value); u.innerHTML = l.length ? l.map(p => `<li><button data-a="_scegli" data-v="${p.i}" ${o.usati?.has(p.i) ? 'disabled' : ''}>${esc(nome(p))}<small>${o.usati?.has(p.i) ? 'già detto' : p.y}</small></button></li>`).join('') : `<li class="nota">${q.length > 1 ? 'Nessun calciatore con questo nome. Prova solo con l\'inizio del cognome.' : o.nota || 'Bastano le prime lettere. L\'anno accanto al nome è quello di nascita.'}</li>`; u.scrollTop = 0; };
    i.addEventListener('input', agg); i.addEventListener('keydown', e => { if (e.key === 'Enter') { const k = $('li button:not(:disabled)', u); if (k && trova(i.value).length === 1) k.click(); else i.blur(); } }); agg(); i.focus();
  }
  function chiudiCerca() { cer = null; $('#cerca')?.remove(); }

  /* statistiche per modalità: S.lib.st[m] = { g partite, v vinte, s serie, r record } */
  function segna(m, vinta, punti) { const x = S.lib.st[m] ||= { g: 0, v: 0, s: 0, r: 0 }; x.g++; if (vinta) { x.v++; x.s++; } else x.s = 0; const rec = punti > x.r; if (rec) x.r = punti; salva(true); return rec && x.g > 1; }
  const st = m => S.lib.st[m] || { g: 0, v: 0, s: 0, r: 0 };

  const base = {
    chiudi, regole: () => { poi = null; regole(0); }, _regole: v => regole(+v), _visto: () => { const f = poi; poi = null; if (!S.lib.visto) { S.lib.visto = true; salva(true); } chiudi(); f?.(); },
    _imposta: (v, k) => { S.lib[k] = v; salva(true); suono.tocco(); disegna(true); }, _chiudiCerca: chiudiCerca, _scegli: v => { const f = cer?.scegli; chiudiCerca(); f?.(P[+v]); },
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
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#cerca')) chiudiCerca(); else chiudi(); } });
    tastoAudio(); disegna(); collega();
  }
  return { $, $$, esc, piatto, semi, mischia, uno, giorno, oggi, SQ, P, NZ, RUOLI, carriera, stagioni, insieme, mai, diLivello, livello, nome, corto, principale, bandiera, maglia, magliaDi, suono, avvia, salva, disegna, vai, apri, chiudi, dico, b, seg, livelli, nomi, campiNomi, prima, cerca, trova, chiudiCerca, segna, st, X, get S() { return S; } };
})();
