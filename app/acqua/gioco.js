{
const { $, esc, b, seg, vai, salva, suono } = K, DEF = ['I pesci rossi', 'I granchi', 'Le meduse', 'I polpi'];
/* ---------- mare: l'acqua sale col tempo ---------- */
let W = 390, H = 700, s = 1;
const pesce = (c, d) => `<path d="M0 0C14-20 44-22 62 0C44 22 14 20 0 0Z" fill="${c}"/><path d="M6 0L-20-16Q-12 0-20 16Z" fill="${d}"/><path d="M26-15Q36-28 46-13" fill="${d}"/><path d="M40-12Q34 0 40 12" stroke="${d}" stroke-width="2.500" fill="none"/><circle cx="50" cy="-4" r="3.400" fill="#fff"/><circle cx="51" cy="-4" r="1.700" fill="#1d3234"/>`;
const barca = `<g class="barca"><g transform="translate(0 -20) scale(.78)">${K.gatto('su')}</g><path d="M-74-34L-46 6H46L74-34L30-20H-30Z" fill="#fbf5ea"/><path d="M0-20L74-34L46 6H0Z" fill="#d9cfbf"/><path d="M-30-20L0-46L30-20Z" fill="#efe6d6"/><path d="M0-46L30-20H0Z" fill="#cfc4b2"/></g>`;
const cresta = (n, y, a) => { let d = `M-240 ${y}`; for (let i = 0; i < n; i++) d += `q60 ${-a} 120 0t120 0`; return d + `V1600H-240Z`; };
function scena(el) {
  const w = el.clientWidth, h = el.clientHeight; s = Math.max(1, Math.min(w / 390, h / 640)); W = w / s; H = h / s; const n = Math.ceil(W / 240) + 2;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="mare" x2="0" y2="1"><stop stop-color="#5c8d90"/><stop offset=".45" stop-color="#3b676b"/><stop offset="1" stop-color="#24474b"/></linearGradient></defs><rect width="${W}" height="${H}" fill="#ddd4c6"/>
<g id="acqua"><g class="onda b2o"><path d="${cresta(n, -8, 22)}" fill="#7fa9a9"/></g><g transform="translate(${W * (W > 600 ? .76 : .72)} 0)">${barca}</g><g class="onda"><path d="${cresta(n, 0, 18)}" fill="url(#mare)"/></g><g transform="translate(0 110)"><g class="pesce">${pesce('#d98a4a', '#b8652b')}</g></g><g transform="translate(0 210)"><g class="pesce due2">${pesce('#c9b48f', '#a08a63')}</g></g><g transform="translate(0 330)"><g class="pesce" style="animation-delay:-8s">${pesce('#b7604a', '#8f4330')}</g></g>${[60, 150, 290].map((x, i) => `<circle class="bolla" style="animation-delay:${-i * 1.7}s" cx="${x}" cy="420" r="${4 + i}" fill="#a9c9c8"/>`).join('')}</g></svg>`;
  livello();
}
const resta = () => { const g = K.S.g; return g?.fine ? Math.max(0, (g.fine - Date.now()) / 1000) : g?.resta || 0; };
function livello() { const f = K.S?.f, a = $('#acqua'); if (!a) return; const q = f === 'gioca' ? 1 - resta() / K.S.g.tempo : f === 'home' ? (H < 620 ? .4 : .46) : .3; a.setAttribute('transform', `translate(0 ${H * (1 - q) + (f === 'gioca' ? 20 - q * 40 : 0)})`); }
/* ---------- partita ---------- */
const sq = () => K.S.g.nomi[K.S.g.n % K.S.g.nomi.length], val = { g: 1, v: -1, s: 0 }, somma = () => K.S.g.fatte.reduce((a, c) => a + val[c.e], 0);
const V = {
  home: () => K.home('Acqua in bocca', 'Fate indovinare la parola senza dire quelle vietate. Finché l\'acqua non arriva in cima.'),
  prep: () => { const n = K.carte().length; return `<section class="prep"><div class="scorri"><h2>Le squadre</h2><p class="tenue">Almeno due persone per squadra.</p>${K.squadre(DEF)}<section><h3>Tempo per turno</h3>${seg('tempo', [[45, '45 sec'], [60, '60 sec'], [90, '90 sec']])}</section><section><h3>Turni a squadra</h3>${seg('giri', [[2, '2'], [3, '3'], [5, '5']])}</section><section><h3>Quante parole si possono saltare</h3>${seg('salti', [[1, '1'], [3, '3'], [99, 'Quante volete']])}</section><section><h3>Carte</h3>${K.mazzi('Aggiungi carte vostre')}</section></div><div class="base">${b('via', n ? 'Si comincia' : 'Scegli almeno un gruppo', '', '', !n)}</div></section>`; },
  passa: () => { const g = K.S.g, m = g.fine || g.resta; return `<section class="f"><p>${m ? 'Riprende la squadra' : `Turno ${Math.floor(g.n / g.nomi.length) + 1} di ${g.giri}`}</p><h2>${esc(sq())}</h2><p class="tenue" style="margin-top:10px">Telefono a chi fa indovinare, ogni volta una persona diversa. Uno dell'altra squadra guarda la carta e controlla.</p><div class="giu">${b('parti', m ? 'Riprendi' : 'Mostra la prima carta')}</div></section>`; },
  gioca: () => { const g = K.S.g, c = g.c, r = g.salti - g.fatte.filter(x => x.e === 's').length; return `<section class="f"><div class="tempo"><span id="tempo"></span></div><div class="carta"><div class="parola" style="--n:${K.lungo(c[0])}">${esc(c[0])}</div><ul>${c.slice(1).filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="tre"><button class="b ok" data-a="segna" data-v="g">Indovinata</button>${b('segna', 'Vietata', 'no', 'v')}${b('segna', r > 50 ? 'Salta' : r > 0 ? `Salta (${r})` : 'Salti finiti', 'sec', 's', r <= 0)}</div></section>`; },
  esito: () => { const g = K.S.g, p = somma(), t = { g: 'Indovinata, +1', v: 'Vietata, −1', s: 'Saltata' }; return `<section class="prep esito"><div class="scorri"><h2>${esc(sq())}</h2><div class="punti">${p > 0 ? '+' + p : String(p).replace('-', '−')}</div><p class="tenue">Tocca una parola per correggerla.</p><ul class="lista">${g.fatte.map((c, i) => `<li><button data-a="correggi" data-v="${i}"><span>${esc(c.p)}</span><span class="${c.e}">${t[c.e]}</span></button></li>`).join('')}</ul></div><div class="base">${b('avanti', g.n + 1 >= g.giri * g.nomi.length ? 'Vedi chi ha vinto' : 'Avanti, tocca a: ' + esc(g.nomi[(g.n + 1) % g.nomi.length]))}</div></section>`; },
  fine: () => { const g = K.S.g, o = g.nomi.map((n, i) => ({ n, p: g.pt[i] })).sort((x, y) => y.p - x.p), pari = o[0].p === o[1].p; return `<section class="prep fine"><div class="scorri"><p>${pari ? 'Nessuno affonda' : 'Vincono'}</p><h2>${pari ? 'Pareggio' : esc(o[0].n)}</h2><ol class="class">${o.map(x => `<li><span class="nome">${esc(x.n)}</span><span></span><output>${x.p}</output></li>`).join('')}</ol></div><div class="base">${pari ? b('spareggio', 'Un turno di spareggio') : ''}${b('via', 'Un\'altra partita', pari ? 'sec' : '')}${b('prep', 'Cambia squadre o carte', 'sec')}</div></section>`; }
};
let ultimo = 0;
function tic() {
  const g = K.S?.g; if (K.S?.f !== 'gioca' || !g.fine) return; const r = resta(), t = Math.ceil(r); livello(); if ($('#tempo')) $('#tempo').textContent = t;
  if (t !== ultimo && t <= 5 && t > 0) suono.nota(700, 0, .08, .07); ultimo = t;
  if (r <= 0) { g.fine = 0; g.resta = 0; suono.campana(); suono.soffio(500, 0, 1, .16, 1, 1600); try { navigator.vibrate?.([200, 80, 200]); } catch {} g.fatte.push({ p: g.c[0], e: 's', ultima: 1 }); vai('esito'); }
}
const pausa = () => { const g = K.S.g; if (g?.fine) { g.resta = resta(); g.fine = 0; salva(); } };
const turno = () => { const g = K.S.g; g.fatte = []; g.fine = 0; g.resta = 0; vai('passa'); };
const A = {
  via: () => { const l = K.S.lib, n = K.puliti(l.squadre, i => DEF[i]); K.S.g = { nomi: n, pt: n.map(() => 0), n: 0, giri: l.giri, tempo: l.tempo, salti: l.salti }; turno(); },
  parti: () => { const g = K.S.g; if (g.fine) pausa(); if (!g.resta) { g.resta = g.tempo; g.c = K.pesca(); salva(true); } g.fine = Date.now() + g.resta * 1000; vai('gioca'); tic(); },
  segna: e => { const g = K.S.g, v = $('.carta'), q = v.getBoundingClientRect(); g.fatte.push({ p: g.c[0], e }); e === 'g' ? suono.giusto() : e === 'v' ? suono.errore() : suono.tocco(); g.c = K.pesca(); salva(true); K.disegna(true); tic(); $('.carta').classList.add('dopo'); v.classList.add('fuori', e); v.setAttribute('aria-hidden', 'true'); Object.assign(v.style, { left: q.left - $('#pagina').getBoundingClientRect().left + 'px', top: q.top + 'px', width: q.width + 'px' }); $('#pagina').append(v); setTimeout(() => v.remove(), 340); },
  correggi: i => { const c = K.S.g.fatte[i]; c.e = { g: 'v', v: 's', s: 'g' }[c.e]; salva(); K.disegna(true); },
  avanti: () => { const g = K.S.g; g.pt[g.n % g.nomi.length] += somma(); g.n++; if (g.n >= g.giri * g.nomi.length) { vai('fine'); suono.festa(); } else turno(); },
  spareggio: () => { K.S.g.giri++; turno(); }
};
K.avvia({ chiave: 'acqua-in-bocca', lib: { squadre: ['', ''], tempo: 60, giri: 3, salti: 3, mazzi: Object.keys(CARTE) }, mazzi: CARTE, viste: V, azioni: A, tic, pausa, scena, segreti: { gioca: 'passa' }, ogni: livello,
  segna: () => K.S.f === 'gioca' ? '' : K.S.g.nomi.map((n, i) => (n + ' ' + K.S.g.pt[i]).replace(/ /g, '\u00a0')).join(', '),
  regole: '<ol><li>Chi ha il telefono fa indovinare la parola in alto alla sua squadra, parlando.</li><li>Non può dire le cinque parole vietate, né pezzi della parola da indovinare. Uno dell\'altra squadra guarda e controlla.</li><li>Indovinata: 1 punto. Se scappa una parola vietata: 1 punto in meno. Saltare non costa nulla.</li><li>L\'acqua sale: quando arriva in cima, tocca agli altri.</li></ol>',
  mie: { titolo: 'Le vostre carte', testo: 'Una parola da indovinare e quelle che non si possono dire.', campi: ['Parola da indovinare', 'Vietata', 'Vietata', 'Vietata', 'Vietata', 'Vietata'], max: 20, servono: 2, crea: v => v } });
}
