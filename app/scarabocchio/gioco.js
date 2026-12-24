{
const { $, esc, b, seg, vai, salva, suono } = K, DEF = ['I pennelli', 'Le gomme', 'I pastelli', 'Le matite'];
const COL = ['#1e2a40', '#b0402c', '#dca03c', '#5c8258', '#3f78a3', '#8d6148'], CARTA = '#fdfaf2', SP = [9, 26];
// sfide: valgono un punto in più. La chiave dice alla lavagna come comportarsi
const SFIDE = {
  mancina: ['Con l\'altra mano', 'Chi disegna con la destra usa la sinistra, e viceversa.'], tratto: ['Un tratto solo', 'Quando alzi il dito il disegno è finito.'], specchio: ['Allo specchio', 'Destra e sinistra sono scambiate.'],
  sparisce: ['Inchiostro che sparisce', 'Ogni tratto dura tre secondi.'], dritte: ['Solo linee dritte', 'Niente curve: ogni tratto diventa una riga.'], occhi: ['Occhi chiusi', 'Guarda la parola, chiudi gli occhi e disegna.'], muto: ['Dito grosso', 'Solo la punta più grossa che c\'è.']
};
/* ---------- lavagna: tratti in un foglio largo 1000 ---------- */
function tratto(x, t, k, da = 0) {
  const p = t.p, n = p.length; x.strokeStyle = x.fillStyle = t.c < 0 ? CARTA : COL[t.c]; x.lineWidth = t.w * (t.c < 0 ? 2.2 : 1) * k; x.lineCap = x.lineJoin = 'round'; x.beginPath();
  if (n <= 2) { x.arc(p[0] * k, p[1] * k, x.lineWidth / 2, 0, 7); return x.fill(); }
  x.moveTo(p[da] * k, p[da + 1] * k); for (let i = da + 2; i < n - 2; i += 2) x.quadraticCurveTo(p[i] * k, p[i + 1] * k, (p[i] + p[i + 2]) / 2 * k, (p[i + 1] + p[i + 3]) / 2 * k); x.lineTo(p[n - 2] * k, p[n - 1] * k); x.stroke();
}
function foglio(c, w, h, tt) { const r = Math.min(3, devicePixelRatio || 1); c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px'; const x = c.getContext('2d'); pulito(x, tt); return x; }
function pulito(x, tt) { x.fillStyle = CARTA; x.fillRect(0, 0, x.canvas.width, x.canvas.height); for (const t of tt) tratto(x, t, x.canvas.width / 1000); }
let colore = 0, spess = 0, tela = null, ora = null;
function lavagna() {
  const box = $('.foglioC'), c = $('#tela'), g = K.S.g, w = Math.floor(box.clientWidth), h = Math.floor(box.clientHeight - 8); g.alto = h / w; ora = null; tela = foglio(c, w, h, g.tratti); const k = () => c.width / 1000, sf = g.sfida;
  const pt = e => { const r = c.getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * 1000); return [sf === 'specchio' ? 1000 - x : x, Math.round((e.clientY - r.top) / r.width * 1000)]; };
  c.onpointerdown = e => { if (ora || (sf === 'tratto' && g.tratti.length)) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch {} ora = { c: colore, w: sf === 'muto' ? 90 : SP[spess], p: pt(e), id: e.pointerId }; tratto(tela, ora, k()); };
  c.onpointermove = e => { if (!ora || e.pointerId !== ora.id) return; const ev = e.getCoalescedEvents?.() || [];
    if (sf === 'dritte') { const [x, y] = pt(e); ora.p = [ora.p[0], ora.p[1], x, y]; pulito(tela, [...g.tratti, ora]); return; }
    for (const q of ev.length ? ev : [e]) { const [a, z] = pt(q), n = ora.p.length; if (Math.hypot(a - ora.p[n - 2], z - ora.p[n - 1]) > 5) ora.p.push(a, z); } if (ora.p.length > 3) tratto(tela, ora, k(), Math.max(0, ora.p.length - 8)); };
  c.onpointerup = c.onpointercancel = e => { if (!ora || e.pointerId !== ora.id) return; const t = { c: ora.c, w: ora.w, p: ora.p }; ora = null; g.tratti.push(t); pulito(tela, g.tratti); salva(); if (sf === 'sparisce') setTimeout(() => { if (K.S.f !== 'disegna') return; g.via = g.via || []; g.tratti = g.tratti.filter(q => q !== t); g.via.push(t); pulito(tela, ora ? [...g.tratti, ora] : g.tratti); }, 3000); };
}
/* ---------- gatto col matitone ---------- */
function scena(el) {
  const w = el.clientWidth, h = el.clientHeight, s = Math.max(1, Math.min(w / 390, h / 640)), W = w / s, H = h / s, y = H * .73, cx = W > 600 ? W / 2 + 60 : W * .3;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#bcc8d1"/><rect y="${y}" width="${W}" height="${H}" fill="#7f94a4"/><rect y="${y}" width="${W}" height="8" fill="#97aab7"/>
<path d="M${cx + 24} ${y + 14}H${cx + 262}L${cx + 290} ${y + 44}H${cx - 6}Z" fill="#fdfaf2"/><path class="riga" d="M${cx + 104} ${y + 28}c14-14 26-10 24 0s-22 10-14 0 34-12 36-2-18 10-12 2 30-12 36-4-10 12-8 4 26-14 54-2" fill="none" stroke="#b0402c" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="${cx}" cy="${y + 6}" rx="50" ry="6" fill="#1e2a40" opacity=".22"/><g transform="translate(${cx} ${y + 4}) scale(1.200)">${K.gatto('su')}</g>
<g transform="translate(${cx + 104} ${y + 28})"><g class="matita"><g transform="rotate(28)"><path d="M0 0L-13-30H13Z" fill="#ead2ad"/><path d="M0 0L-5-11H5Z" fill="#1e2a40"/><path d="M-13-30L-6.500-34 0-30 6.500-34 13-30V-150H-13Z" fill="#dca03c"/><path d="M4-31L6.500-34 13-30V-150H4Z" fill="#b57f26"/><rect x="-13" y="-164" width="26" height="15" fill="#aab4ba"/><path d="M-13-164V-174Q-13-184 0-184T13-174V-164Z" fill="#b0402c"/></g></g></g><ellipse cx="${cx + 40}" cy="${y - 42}" rx="13" ry="9" transform="rotate(-18 ${cx + 40} ${y - 42})" fill="#e58f42"/><path d="M${cx + 14} ${y - 44}Q${cx + 26} ${y - 34} ${cx + 42} ${y - 42}" stroke="#e58f42" stroke-width="14" stroke-linecap="round" fill="none"/></svg>`;
}
/* ---------- partita ---------- */
const sq = () => K.S.g.come === 'squadre', chi = (d = 0) => K.S.g.nomi[(K.S.g.n + d) % K.S.g.nomi.length], resta = () => { const g = K.S.g; return g?.fine ? Math.max(0, (g.fine - Date.now()) / 1000) : g?.resta || 0; }, vale = () => K.S.g.sfida ? 2 : 1;
const V = {
  home: () => K.home('Scarabocchio', 'Uno disegna col dito, gli altri indovinano. Prima che finisca il tempo.'),
  prep: () => { const l = K.S.lib, n = K.carte().length, s = l.come === 'squadre', ok = n && (s || l.nomi.length > 2); return `<section class="prep"><div class="scorri"><h2>Come giocate</h2><div style="margin-top:14px">${seg('come', [['squadre', 'A squadre'], ['tutti', 'Tutti contro tutti']])}</div><p class="nota">${s ? 'Almeno due persone per squadra.' : 'Da 3 persone. Prende punti chi indovina, e anche chi ha disegnato.'}</p><section>${s ? K.squadre(DEF) : K.persone(12, 3)}</section><section><h3>Tempo per disegnare</h3>${seg('tempo', [[45, '45 sec'], [60, '60 sec'], [90, '90 sec']])}</section><section><h3>${s ? 'Disegni a squadra' : 'Disegni a testa'}</h3>${seg('giri', [[2, '2'], [3, '3'], [5, '5']])}</section><section><h3>Sfide buffe</h3>${seg('sfide', [['no', 'No'], ['ogni', 'Ogni tanto'], ['sempre', 'Sempre']])}<p class="nota">Con l'altra mano, a occhi chiusi, con l'inchiostro che sparisce. Valgono 2 punti.</p></section><section><h3>Parole</h3>${K.mazzi('Aggiungi parole vostre')}</section></div><div class="base">${b('via', ok ? 'Si comincia' : n ? 'Servono almeno 3 persone' : 'Scegli almeno un gruppo', '', '', !ok)}</div></section>`; },
  passa: () => { const g = K.S.g; return `<section class="f"><p>${g.resta ? 'Riprende' : 'Passa il telefono a'}</p><h2>${esc(chi())}</h2><p class="tenue" style="margin-top:10px">${sq() ? 'Uno della squadra disegna, ogni volta una persona diversa. I compagni indovinano.' : 'Tu disegni, tutti gli altri indovinano.'} La parola la vedi solo tu.</p><div class="giu">${b('guarda', 'Guarda la parola')}</div></section>`; },
  parola: () => { const g = K.S.g, f = SFIDE[g.sfida]; return `<section class="f"><p class="tenue">Devi disegnare</p><div class="segreta" style="--n:${K.lungo(g.p)}">${esc(g.p)}</div><div class="giu" style="margin-top:0">${f ? `<div class="sfida"><b>${f[0]}</b>${f[1]} Vale 2\u00a0punti.</div>` : ''}${b('parti', g.resta ? 'Riprendi il disegno' : 'Pronto, disegno')}${g.cambi || g.resta ? '' : b('cambia', 'Cambia parola', 'sec')}</div></section>`; },
  disegna: () => { const g = K.S.g, f = SFIDE[g.sfida]; return `<section class="f lavoro"><div class="tempo" id="tempo"></div>${f ? `<p class="promemoria">${f[0]}</p>` : ''}<div class="foglioC"><canvas id="tela" aria-label="Foglio da disegno"></canvas></div>
<div class="arnesi">${COL.map((c, i) => `<button data-a="colore" data-v="${i}" ${K.premuto(colore === i)} aria-label="Colore ${i + 1}"><i style="background:${c}"></i></button>`).join('')}<button class="g" data-a="colore" data-v="-1" ${K.premuto(colore < 0)} aria-label="Gomma"><i><svg viewBox="0 0 24 24"><path d="m5 14 8-8 6 6-7 7H9ZM9 10l6 6"/></svg></i></button><button data-a="spess" aria-label="Cambia punta"><svg viewBox="0 0 24 24"><path id="punta" d="M4 15q4-9 8-3t8-3" stroke-width="${spess ? 5 : 1.8}"/></svg></button><button data-a="annulla" aria-label="Annulla l'ultimo tratto"><svg viewBox="0 0 24 24"><path d="M9 7 4.500 11.500 9 16M5 11.500h9a5 5 0 0 1 0 10h-2"/></svg></button></div>
<div class="sotto">${b('presa', 'Indovinata')}${b('resa', 'Mi arrendo', 'sec')}</div></section>`; },
  chi: () => `<section class="prep"><div class="scorri"><h2>Chi ha indovinato?</h2><p class="tenue">${esc(K.S.g.p)}</p><div class="nomi">${K.S.g.nomi.map((n, i) => i === K.S.g.n % K.S.g.nomi.length ? '' : b('indovina', esc(n), 'sec', i)).join('')}</div></div></section>`,
  esito: () => { const g = K.S.g, u = g.n + 1 >= g.giri * g.nomi.length, v = vale() > 1 ? '2 punti' : '1 punto'; return `<section class="prep esito"><div class="scorri"><p>${g.ok ? 'Indovinata' : 'Era'}</p><h2>${esc(g.p)}</h2><p class="tenue" style="margin-top:6px">${g.ok ? sq() ? `${v} per ${esc(chi())}` : `${v} per ${esc(g.nomi[g.chi])} e per ${esc(chi())}` : 'Nessun punto, ma che artista.'}</p><canvas id="quadro"></canvas></div><div class="base">${b('avanti', u ? 'Vedi chi ha vinto' : 'Avanti, tocca a: ' + esc(chi(1)))}</div></section>`; },
  fine: () => { const g = K.S.g, o = g.nomi.map((n, i) => ({ n, p: g.pt[i] })).sort((x, y) => y.p - x.p), pr = o.filter(x => x.p === o[0].p); return `<section class="prep fine"><div class="scorri"><p>${pr.length > 1 ? 'Finisce in pari' : sq() ? 'Vincono' : 'Vince'}</p><h2>${pr.map(x => esc(x.n)).join(', ')}</h2><ol class="class">${o.map(x => `<li><span class="nome">${esc(x.n)}</span><span></span><output>${x.p}</output></li>`).join('')}</ol></div><div class="base">${b('via', 'Un\'altra partita')}${b('prep', 'Cambia squadre o parole', 'sec')}</div></section>`; }
};
let ultimo = 0;
function tic() { const g = K.S?.g; if (K.S?.f !== 'disegna' || !g.fine) return; const r = resta(), t = Math.ceil(r); if ($('#tempo')) $('#tempo').textContent = t; if (t !== ultimo && t <= 5 && t > 0) suono.nota(700, 0, .08, .07); ultimo = t; if (r <= 0) { suono.campana(); try { navigator.vibrate?.([200, 80, 200]); } catch {} finito(false); } }
const pausa = () => { const g = K.S.g; if (g?.fine) { g.resta = resta(); g.fine = 0; salva(); } };
function finito(ok) { const g = K.S.g; if (ora) { g.tratti.push({ c: ora.c, w: ora.w, p: ora.p }); ora = null; } g.tratti = [...(g.via || []), ...g.tratti]; g.via = []; g.fine = 0; g.resta = 0; g.ok = ok; if (ok && !sq()) return vai('chi'); if (ok) { g.pt[g.n % g.nomi.length] += vale(); suono.giusto(); } vai('esito'); }
function turno() { const g = K.S.g, l = K.S.lib.sfide, kk = Object.keys(SFIDE).filter(k => k !== g.sfida); Object.assign(g, { p: K.pesca(), tratti: [], via: [], fine: 0, resta: 0, cambi: 0, ok: false, sfida: l === 'sempre' || (l === 'ogni' && K.caso(3) === 0) ? kk[K.caso(kk.length)] : '' }); colore = 0; spess = 0; salva(true); vai('passa'); }
const A = {
  via: () => { const l = K.S.lib, n = l.come === 'squadre' ? K.puliti(l.squadre, i => DEF[i]) : K.nomi(); K.S.g = { nomi: n, pt: n.map(() => 0), n: 0, giri: l.giri, tempo: l.tempo, come: l.come }; turno(); },
  guarda: () => vai('parola'), cambia: () => { const g = K.S.g; g.cambi = 1; g.p = K.pesca(); salva(true); K.disegna(); },
  parti: () => { const g = K.S.g; g.fine = Date.now() + (g.resta || g.tempo) * 1000; vai('disegna'); tic(); },
  colore: v => { colore = +v; for (const x of document.querySelectorAll('[data-a=colore]')) x.setAttribute('aria-pressed', +x.dataset.v === colore); }, spess: () => { spess = 1 - spess; $('#punta').setAttribute('stroke-width', spess ? 5 : 1.8); },
  annulla: () => { const g = K.S.g; g.tratti.pop(); pulito(tela, g.tratti); salva(); }, presa: () => finito(true), resa: () => finito(false),
  indovina: i => { const g = K.S.g; g.chi = +i; g.pt[i] += vale(); g.pt[g.n % g.nomi.length] += vale(); suono.giusto(); vai('esito'); },
  avanti: () => { const g = K.S.g; g.n++; if (g.n < g.giri * g.nomi.length) return turno(); vai('fine'); suono.festa(); }
};
K.avvia({ chiave: 'scarabocchio', lib: { squadre: ['', ''], nomi: ['', '', ''], come: 'squadre', tempo: 60, giri: 3, sfide: 'ogni', mazzi: Object.keys(PAROLE) }, mazzi: PAROLE, viste: V, azioni: A, tic, pausa, scena, segreti: { parola: 'passa', disegna: 'passa' },
  dopo: { disegna: lavagna, esito: () => { const g = K.S.g, s = $('.scorri'), w = Math.min(s.clientWidth - 60, (s.clientHeight - 170) / g.alto, 420); w > 40 ? foglio($('#quadro'), Math.round(w), Math.round(w * g.alto), g.tratti) : $('#quadro').remove(); } },
  segna: () => K.S.f === 'disegna' ? '' : sq() ? K.S.g.nomi.map((n, i) => (n + ' ' + K.S.g.pt[i]).replace(/ /g, '\u00a0')).join(', ') : `Disegno ${K.S.g.n + 1} di ${K.S.g.giri * K.S.g.nomi.length}`,
  regole: '<ol><li>Chi ha il telefono guarda la parola di nascosto, poi lo appoggia al centro e disegna col dito.</li><li>Gli altri dicono ad alta voce cosa vedono. Chi disegna non parla e non scrive lettere né numeri.</li><li>Indovinata in tempo: un punto. A squadre va alla squadra, altrimenti va a chi indovina e a chi disegna.</li><li>Ogni tanto arriva una sfida buffa, che vale il doppio.</li></ol>',
  mie: { titolo: 'Le vostre parole', testo: 'Cose, persone o posti che conoscete tutti.', campi: ['Parola da disegnare'], max: 28 } });
}
