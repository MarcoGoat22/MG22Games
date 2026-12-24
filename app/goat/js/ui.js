// Menu, modalità, tabellone, comandi, salvataggio.
const $ = s => document.querySelector(s), casa = $('#casa'), velo = $('#velo'), sotto = $('#sotto'), grido = $('#grido');
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LIB = () => ({ t: 0, camp: 'cr7', port: 'buffon', riv: 'messi', diff: 1, nomi: ['', ''], rec: {}, coppe: 0, coppa: null, visti: {}, tiro: 'linea', giri: 5 });
let S = { v: 1, lib: LIB() }, G = null, db = null, tdb = 0;
const L = () => S.lib;

/* ---------- salvataggio ---------- */
function salva() { L().t = Date.now(); try { localStorage.setItem('ronaldo-goat', JSON.stringify(S)); } catch {} if (db) { clearTimeout(tdb); tdb = setTimeout(() => db.set(JSON.parse(JSON.stringify(L()))).catch(() => {}), 900); } }
const unisci = r => { const l = { ...LIB(), ...r }; if (!Array.isArray(l.nomi)) l.nomi = ['', '']; return l; };
async function collega() {
  try {
    if (!window.claude?.use) return; const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!d || !u) return;
    const doc = d.doc('data/users/' + await u.id() + '/ronaldo'), snap = await doc.get(); if (snap.metadata?.fromCache) return; db = doc;
    const r = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
    if (r && r.t > L().t) { const rec = { ...r.rec }; for (const k in L().rec) rec[k] = Math.max(rec[k] || 0, L().rec[k]); S.lib = unisci({ ...r, rec }); try { localStorage.setItem('ronaldo-goat', JSON.stringify(S)); } catch {} if (!G) menu(); } else if (L().t) salva();
  } catch {}
}
const record = (k, v) => { const p = L().rec[k] || 0; if (v > p) { L().rec[k] = v; salva(); return true; } return false; };

/* ---------- menu ---------- */
const DIFF = ['Facile', 'Normale', 'Difficile'], bravura = () => [.12, .45, .85][L().diff];
function menu() {
  T = null; G = null; giroModo = null; document.body.dataset.f = 'casa'; chiudi(); luogo = 'tramonto'; tifo = ['#c4122f', '#0d6b3f', '#f4ead8'];
  const r = L().rec, dice = m => m.id === 'punizioni' && r.punizioni ? `Record: ${r.punizioni} punti` : m.id === 'bersagli' && r.bersagli ? `Record: ${r.bersagli} punti` : m.id === 'muro' && r.muro ? `Record: ${r.muro} parate` : m.id === 'coppa' && L().coppa ? `Riprendi: ${TURNI[L().coppa.turno].toLowerCase()}` : m.id === 'coppa' && L().coppe ? `Trofei vinti: ${L().coppe}` : m.dice;
  casa.innerHTML = `<h1>Ronaldo the GOAT</h1><div class="scelte"><button class="chi" data-a="scegli" data-v="camp"><canvas data-r="camp"></canvas><span><small>Tiri con</small><b>${camp(L().camp).corto}</b></span></button><button class="chi" data-a="scegli" data-v="port"><canvas data-r="port"></canvas><span><small>In porta</small><b>${port(L().port).corto}</b></span></button></div>
<div class="modi">${MODI.map((m, i) => `<button class="modo ${i ? '' : 'primo'}" data-a="modo" data-v="${m.id}"><b>${m.nome}</b><span>${dice(m)}</span></button>`).join('')}</div>
<div class="seg" role="group" aria-label="Difficoltà">${DIFF.map((t, i) => `<button data-a="diff" data-v="${i}" aria-pressed="${L().diff === i}">${t}</button>`).join('')}</div>`;
  facce(); if (W) inquadraCasa();
}
function facce() { for (const c of document.querySelectorAll('canvas[data-r]')) { const t = c.dataset.r, v = c.dataset.v; ritratto(c, t === 'port' ? vestiP(port(v || L().port)) : vesti(camp(v || L().camp)), c.clientWidth || 44, c.clientHeight || 46); } }

/* ---------- fogli ---------- */
let prima = null;
function apri(h, largo) { const gia = !velo.hidden, y = velo.firstChild?.scrollTop || 0; if (!gia) prima = document.activeElement; velo.innerHTML = `<div class="foglio ${largo ? 'largo' : ''}" role="dialog" aria-modal="true" tabindex="-1">${h}</div>`; velo.hidden = false; if (gia) { velo.firstChild.style.animation = 'none'; if (G?.fase === 'tira') velo.firstChild.scrollTop = y; } velo.firstChild.focus({ preventScroll: true }); facce(); }
function chiudi() { velo.hidden = true; velo.innerHTML = ''; velo.libero = 0; prima?.isConnected && prima.focus({ preventScroll: true }); }
const bt = (a, t, cl = '', v = '') => `<button class="b ${cl}" data-a="${a}" data-v="${v}">${t}</button>`;
function carte(tipo, sel, az, no) {
  const el = tipo === 'port' ? PORTIERI : CAMPIONI.filter(c => c.id !== no), bar = (n, v) => `<div class="bar">${n}<i style="--v:${Math.round((v - .55) / .45 * 100)}%"></i></div>`;
  return `<div class="carte">${el.map(c => `<button class="carta" style="--c:${tipo === 'port' ? '#93b7a0' : scuro(NAZ[c.naz].maglia[1], .98)}" data-a="${az}" data-v="${c.id}" aria-pressed="${c.id === sel}"><canvas data-r="${tipo}" data-v="${c.id}"></canvas><b>${c.nome}</b>${tipo === 'port' ? bar('Allungo', c.all) + bar('Scatto', c.sca) : bar('Forza', c.pot) + bar('Mira', c.pre) + bar('Effetto', c.eff) + `<small>${COLPI[c.colpo].nome}</small>`}</button>`).join('')}</div>`;
}

/* ---------- partita ---------- */
const mio = () => ({ ...vesti(camp(L().camp)) }), mioP = () => ({ ...port(L().port), v: vestiP(port(L().port)) });
const altroP = i => { const l = PORTIERI.filter(p => p.id !== L().port && p.id !== 'claude'), p = l[i % l.length]; return { ...p, v: vestiP(p) }; };
function inizia(id, extra = {}) {
  const m = modo(id); G = { id, a: [], b: [], n: 0, carica: 0, memoria: [], ...extra }; document.body.dataset.f = 'gioco'; chiudi(); luogo = m.luogo; giroModo = null;
  tifo = [NAZ[camp(L().camp).naz].maglia[0], NAZ[camp(L().camp).naz].maglia[1], '#f4ead8']; M[id].via?.(); prossimo();
}
const M = {};
function prossimo() { grido.innerHTML = ''; M[G.id].tiro(); tabellone(); comandi(); if (document.activeElement?.closest?.('#casa')) tela.focus({ preventScroll: true }); }
const conta = a => a.filter(x => x === 'g').length;
function decisa(a, b, n = 5) { // vero quando il risultato non può più cambiare
  const ga = conta(a), gb = conta(b); if (a.length >= n && b.length >= n) return a.length === b.length && ga !== gb; return ga > gb + n - b.length || gb > ga + n - a.length;
}
const PAROLE = { gol: ['GOL!', 'RETE!', 'CHE GOL!'], parata: ['PARATA!'], palo: ['PALO!'], fuori: ['FUORI!'], barriera: ['BARRIERA!'] };
function urla(t, s = '', cl = '') { grido.className = cl; grido.innerHTML = `<b>${t}</b>${s ? `<small>${s}</small>` : ''}`; }
function gridaBase(e) {
  const p = PAROLE[e], t = p[Math.random() * p.length | 0]; let s = '';
  if (e === 'gol') s = T.incrocio ? 'Sotto l\'incrocio dei pali' : T.colLegno ? 'Palo e dentro' : T.colpo ? COLPI[T.colpo].nome : '';
  if (e === 'parata') s = T.bloccata ? 'Presa sicura' : T.ioParo ? 'Che riflesso' : T.letto ? 'Ha capito dove tiravi' : '';
  if (e === 'fuori' && T.ioTiro && T.forza > .86) s = 'Troppa forza';
  urla(t, s, (T.ioParo ? e === 'gol' : e !== 'gol') && !T.segreto ? 'no' : '');
}
const comune = () => ({ grida: gridaBase, urlo: t => urla(t, T.incrocio ? 'Sotto l\'incrocio dei pali' : '', 'oro'), memoria: G.memoria, modo: TIRI[L().tiro] ? L().tiro : 'linea' });
function carica(si) { if (si) G.carica = Math.min(3, G.carica + 1); }

// serie di rigori, o rigori e punizioni nel duello
function serie(o) {
  return {
    ...o,
    tiro() {
      const io = G.a.length === G.b.length, i = io ? G.a.length : G.b.length, tipo = o.tipi ? o.tipi[i % o.tipi.length] : 'rigore', av = o.avversario();
      const pos = tipo === 'punizione' ? (G.pos = io ? puntoPunizione(i) : G.pos) : {};
      nuovoTiro({ ...comune(), tipo, ...pos, d: o.d(), ioTiro: io, ioParo: !io, tira: io ? mio() : av.tira(i), porta: io ? av.porta : mioP(), muroV: io ? av.muro : NAZmuro(camp(L().camp).naz), speciale: !io && av.stella && Math.random() < .3,
        fine: e => {
          const g = e === 'gol'; (io ? G.a : G.b).push(g ? 'g' : 'x'); if (io) { G.memoria.push(Math.abs(T.m[0]) < 1.1 ? 0 : segno(T.m[0])); if (T.colpo) G.carica = 0; carica(g); } else carica(e === 'parata');
          tabellone(); decisa(G.a, G.b) ? o.fine(conta(G.a) > conta(G.b)) : prossimo();
        } });
    },
    segna: () => { const av = o.avversario(), n = Math.max(5, G.a.length, G.b.length), pal = (a, ora) => `<span class="pal">${Array.from({ length: n > 5 ? 5 : n }, (_, i) => { const k = n > 5 ? n - 5 + i : i; return `<i class="${a[k] || ''} ${ora && k === a.length ? 'ora' : ''}"></i>`; }).join('')}</span>`, io = G.a.length === G.b.length; return `<div class="tab"><span class="n ${io ? 'turno' : ''}" style="--c:${mio().maglia[0]}">${camp(L().camp).corto}</span>${pal(G.a, io)}<span class="g">${conta(G.a)}</span><span class="n ${io ? '' : 'turno'}" style="--c:${av.col}">${av.nome}</span>${pal(G.b, !io)}<span class="g">${conta(G.b)}</span></div>`; }
  };
}
const NAZmuro = n => ({ ...NAZ[n], n: 4, pelle: '#e0ac82', cap: '#3a271c', taglio: 'corto' });
const PELLI = ['#e8bd98', '#c98f66', '#7d5138', '#f0cbb0', '#a97450'], CAPS = ['#2a1c15', '#6b4327', '#1d1512', '#d9b36a', '#3a271c'], TAGLI = ['corto', 'ricci', 'rasato', 'ciuffo', 'corto'];
const generico = (naz, i) => { const s = i + naz.charCodeAt(0) + naz.charCodeAt(1); return { ...NAZ[naz], naz, n: [9, 10, 7, 11, 8, 14, 21][i % 7], scritta: '', pelle: PELLI[s % 5], cap: CAPS[(s * 3) % 5], taglio: TAGLI[(s * 2) % 5], pot: .85, pre: .85, eff: .8, colpo: 'giro', festa: ['pugno', 'aereo', 'cielo'][s % 3], sx: s % 4 === 0 }; };
const squadra = (naz, iP) => { const st = CAMPIONI.filter(c => c.naz === naz && c.id !== L().camp); return { nome: NAZ[naz].nome, col: NAZ[naz].maglia[0], muro: NAZmuro(naz), porta: altroP(iP), stella: 0, tira: i => st[i] ? vesti(st[i]) : generico(naz, i) }; };
function puntoPunizione(i) { const l = [[0, 19], [5, 20], [-5.5, 19.5], [8, 21], [-8, 20.5], [2, 24], [-3, 23], [10, 19]], p = l[i % l.length]; return { bx: p[0] + rnd(-.8, .8), bz: p[1] + rnd(-.8, .8), uomini: 4, latoMuro: Math.random() < .5 ? 1 : -1 }; }

M.rigori = serie({ via() { const o = Object.keys(NAZ).filter(n => n !== camp(L().camp).naz); G.riv = o[Math.random() * o.length | 0]; }, avversario: () => squadra(G.riv, G.riv.charCodeAt(0)), d: bravura, fine: v => finale(v, 'rigori') });
M.duello = serie({ tipi: ['rigore', 'punizione', 'rigore', 'punizione', 'rigore'], avversario: () => { const c = camp(L().riv); return { nome: c.corto, col: NAZ[c.naz].maglia[0], porta: altroP(c.n), stella: 1, muro: NAZmuro(c.naz), tira: () => vesti(c) }; }, d: () => Math.min(1, bravura() + .08), fine: v => finale(v, 'duello') });
M.coppa = serie({ avversario: () => squadra(L().coppa.avv[L().coppa.turno], L().coppa.turno + 1), d: () => clamp(bravura() - .12 + L().coppa.turno * .13, 0, 1), fine: v => {
  const c = L().coppa, p = `${conta(G.a)} a ${conta(G.b)}`;
  if (!v) { L().coppa = null; salva(); Suono.di('fischio'); return apri(`<h2>Fuori ai rigori</h2><p>${NAZ[c.avv[c.turno]].nome} passa ${conta(G.b)} a ${conta(G.a)}. La coppa ricomincia dagli ottavi.</p>${bt('modo', 'Nuova coppa', '', 'coppa')}${bt('menu', 'Menu', 'sec')}`); }
  c.turno++; if (c.turno < 4) { salva(); return tabCoppa(`Vinta ${p}`); }
  L().coppa = null; L().coppe++; salva(); urla('CAMPIONI!', '', 'oro'); trofeo(p);
} });
function trofeo(p) { apri(`<canvas id="tro" style="width:100%;height:190px;display:block"></canvas><h2>La coppa è tua</h2><p>Finale vinta ${p}. ${L().coppe === 1 ? 'È il tuo primo trofeo.' : `Ora in bacheca ne hai ${L().coppe}.`}</p>${bt('modo', 'Difendi il titolo', '', 'coppa')}${bt('menu', 'Menu', 'sec')}`); const c = $('#tro'), w = c.clientWidth, g = c.getContext('2d'); c.width = w * 2; c.height = 380; g.scale(2, 2); g.translate(w / 2, 0); g.lineJoin = 'round'; const f = (d, c) => { const p = new Path2D(d); g.lineWidth = 6; g.strokeStyle = CONT; g.stroke(p); g.fillStyle = c; g.fill(p); }; f('M-44 30C-84 26-82 84-30 86L-32 76C-66 74-64 42-42 42ZM44 30C84 26 82 84 30 86L32 76C66 74 64 42 42 42Z', '#d99a2e'); f('M-48 14H48C48 70 30 100 9 108V136H30V152H-30V136H-9V108C-30 100-48 70-48 14Z', '#f0b84a'); f('M-42 152H42V180H-42Z', '#0d6b3f'); g.fillStyle = 'rgba(255,255,255,.45)'; g.fill(new Path2D('M-36 20H-22C-22 60-16 84-8 98C-26 86-36 60-36 20Z')); g.fillStyle = '#c4122f'; g.font = '800 46px "Saira Extra Condensed",sans-serif'; g.textAlign = 'center'; g.fillText('7', 6, 70); g.fillStyle = '#fff4e2'; g.font = '700 19px "Saira Extra Condensed",sans-serif'; g.fillText('THE GOAT', 0, 173); }
function nuovaCoppa() { const o = Object.keys(NAZ).filter(n => n !== camp(L().camp).naz); const avv = []; while (avv.length < 4) avv.push(o.splice(Math.random() * o.length | 0, 1)[0]); L().coppa = { turno: 0, avv }; salva(); }
function tabCoppa(tit) { const c = L().coppa; apri(`<h2>${tit || 'Verso la coppa'}</h2><p>Quattro partite ai rigori, avversari sempre più bravi. Se esci a metà la ritrovi qui.</p><ol class="via">${TURNI.map((t, i) => `<li class="${i === c.turno ? 'ora' : i < c.turno ? 'fatta' : ''}"><span>${t}</span><span>${i < c.turno ? 'Superato: ' + NAZ[c.avv[i]].nome : i === c.turno ? NAZ[c.avv[i]].nome : 'Da scoprire'}</span></li>`).join('')}</ol>${bt('giocaCoppa', `Gioca ${['gli ottavi', 'i quarti', 'la semifinale', 'la finale'][c.turno]}`)}${bt('menu', 'Menu', 'sec')}`); }
function finale(v, id) {
  const k = id + 'V'; if (v) { L().rec[k] = (L().rec[k] || 0) + 1; salva(); } const av = M[id].avversario();
  apri(`<h2>${v ? 'Hai vinto' : 'Vince ' + esc(av.nome)}</h2><div class="numeri"><div><b>${conta(G.a)}</b>${camp(L().camp).corto}</div><div><b>${conta(G.b)}</b>${esc(av.nome)}</div><div><b>${L().rec[k] || 0}</b>Vittorie in tutto</div></div>${bt('ancora', 'Rivincita')}${id === 'duello' ? bt('modo', 'Cambia avversario', 'sec', 'duello') : ''}${bt('menu', 'Menu', 'sec')}`);
}

M.punizioni = {
  via() { G.vite = 3; G.punti = 0; G.fila = 0; },
  tiro() {
    const n = G.n++, lon = Math.min(5, n * .35), l = [[1.5, 18.5], [-5, 19], [6, 19.5], [-8.5, 19], [0, 22], [9.5, 20], [-3.5, 23], [4, 23]][n % 8], naz = ['fra', 'spa', 'ger', 'ing', 'ola', 'bra', 'cro', 'arg'][n % 8];
    nuovoTiro({ ...comune(), tipo: 'punizione', bx: l[0] + rnd(-1, 1), bz: l[1] + lon + rnd(-.5, .5), uomini: l[1] + lon > 23 ? 3 : 4 + (n > 5), latoMuro: n % 2 ? 1 : -1, d: clamp(bravura() - .1 + n * .035, 0, 1), ioTiro: true, tira: mio(), porta: altroP(n), muroV: NAZmuro(naz === camp(L().camp).naz ? 'ola' : naz),
      grida: e => { gridaBase(e); if (e === 'gol') { G.fila++; const p = 100 + (T.incrocio ? 100 : 0) + Math.round(Math.max(0, DIST() - 18) * 10) + (G.fila - 1) * 25; G.punti += p; urla('GOL!', `+${p}${T.incrocio ? ', sotto l\'incrocio' : G.fila > 1 ? `, ${G.fila} di fila` : ''}`); } else { G.fila = 0; G.vite--; } tabellone(); },
      urlo: t => urla(t, grido.querySelector('small')?.textContent, 'oro'),
      fine: e => { if (T.colpo) G.carica = 0; carica(e === 'gol'); if (G.vite > 0) return prossimo(); const r = record('punizioni', G.punti); apri(`<h2>${r ? 'Nuovo record' : 'Fine delle punizioni'}</h2><div class="numeri"><div><b>${G.punti}</b>Punti</div><div><b>${G.n - 3}</b>Gol</div><div><b>${L().rec.punizioni || 0}</b>Record</div></div>${bt('ancora', 'Riprova')}${bt('menu', 'Menu', 'sec')}`); } });
  },
  segna: () => sem([['Punti', G.punti], ['Errori rimasti', G.vite]])
};
const sem = l => `<div class="sem">${l.map(([t, v]) => `<div>${v}<small>${t}</small></div>`).join('')}</div>`;

M.muro = {
  via() { G.vite = 3; G.parate = 0; },
  tiro() {
    const n = G.n++, pun = n % 5 === 4, l = CAMPIONI.filter(c => c.id !== L().camp), c = l[(n * 5 + 3) % l.length];
    nuovoTiro({ ...comune(), tipo: pun ? 'punizione' : 'rigore', ...(pun ? puntoPunizione(n) : {}), d: clamp(bravura() - .15 + n * .05, 0, 1.35), ioParo: true, tira: vesti(c), porta: mioP(), muroV: NAZmuro(camp(L().camp).naz), speciale: n > 2 && Math.random() < .3,
      grida: e => { gridaBase(e); if (e === 'gol') G.vite--; else if (e === 'parata') G.parate++; tabellone(); },
      fine: () => { if (G.vite > 0) return prossimo(); const r = record('muro', G.parate); apri(`<h2>${r ? 'Nuovo record' : 'Saracinesca abbassata'}</h2><div class="numeri"><div><b>${G.parate}</b>Parate</div><div><b>${L().rec.muro || 0}</b>Record</div></div><p>L'ultimo a batterti è stato ${T.tira.corto}.</p>${bt('ancora', 'Riprova')}${bt('menu', 'Menu', 'sec')}`); } });
  },
  segna: () => sem([['Parate', G.parate], ['Gol concessi', 3 - G.vite + ' su 3']])
};

const nuovoB = () => { const an = Math.random() < .5, s = Math.random() < .5 ? -1 : 1; return { x: an ? s * rnd(2.6, 3.15) : rnd(-2.1, 2.1), y: an ? (Math.random() < .5 ? rnd(1.75, 1.95) : .48) : rnd(.6, 1.8), r: an ? .33 : .46, p: an ? 100 : 50, nato: orologio, f: rnd(0, 6) }; };
function riempi() { G.bers = G.bers.filter(b => !b.preso || orologio - b.preso < .7); let k = 0; while (G.bers.filter(b => !b.preso).length < 4 && k++ < 60) { const b = nuovoB(); if (G.bers.every(o => Math.hypot(o.x - b.x, o.y - b.y) > o.r + b.r + .25)) G.bers.push(b); } }
M.bersagli = {
  via() { G.punti = 0; G.tempo = 45; G.fila = 0; G.bers = []; giroModo = dt => { if (!T || !velo.hidden) return; if (G.partito) G.tempo -= dt; for (const b of G.bers) if (!b.preso && G.tempo < 28) { b.x0 ??= b.x; b.x = b.x0 + Math.sin(orologio * 1.6 + b.f) * .28; } const s = Math.max(0, Math.ceil(G.tempo)); if (s !== G.vs) { G.vs = s; tabellone(); } if (G.tempo <= 0 && !G.chiuso && T.fase === 'attesa') { G.chiuso = 1; T.bloccato = 1; Suono.di('fischio'); const r = record('bersagli', G.punti); apri(`<h2>${r ? 'Nuovo record' : 'Tempo scaduto'}</h2><div class="numeri"><div><b>${G.punti}</b>Punti</div><div><b>${L().rec.bersagli || 0}</b>Record</div></div>${bt('ancora', 'Riprova')}${bt('menu', 'Menu', 'sec')}`); } }; },
  tiro() {
    riempi(); const old = sfondo && G.n++ > 0;
    nuovoTiro({ ...comune(), tipo: 'bersaglio', vuota: 1, d: 0, ioTiro: true, tira: mio(), bersagli: G.bers, porta: mioP(),
      grida: e => { const b = T.centrato; if (b) { b.preso = orologio; G.fila++; const p = b.p + (G.fila - 1) * 10; b.p = p; G.punti += p; Suono.di('bersaglio'); } else G.fila = 0; tabellone(); },
      fine: prossimo });
  },
  segna: () => sem([['Punti', G.punti], ['Secondi', Math.max(0, Math.ceil(G.tempo))]])
};

// duello in due: aree a punti, una frase vera o falsa, carte segrete. Poi si guarda insieme.
const nomeDi = i => { const n = L().nomi.map((x, k) => (x || '').trim() || ['Primo', 'Secondo'][k]); return esc(n[i] + (i && n[0].toLowerCase() === n[1].toLowerCase() ? ' 2' : '')); };
const K = z => z[0] + ',' + z[1], dove = k => { const [c, r] = k.split(',').map(Number); return `${r ? 'in alto' : 'in basso'} ${c < 0 ? 'a sinistra' : c ? 'a destra' : 'al centro'}`; };
const punti = n => n + (n === 1 ? ' punto' : ' punti');
M.due = {
  via() { G.pt = [0, 0]; G.giro = 1; G.chi = 0; G.giri = L().giri; G.mazzo = [0, 1].map(() => ({ tira: Object.keys(CARTE.tira), para: Object.keys(CARTE.para) })); G.oro = this.nuovoOro(); },
  nuovoOro: () => K(ZONE[Math.random() * 6 | 0]),
  tiro() {
    const io = G.chi, c = io ? vesti(camp(L().riv)) : mio(); Object.assign(G, { fase: 'tira', zt: '', detto: '', ct: '', cp: '' });
    nuovoTiro({ ...comune(), tipo: 'rigore', d: 0, segreto: {}, guida: 'tira', scelte: [], tira: c, porta: mioP(), grida: () => this.conta(), urlo: t => urla(t, grido.querySelector('small')?.innerHTML, 'oro'),
      fine: () => { G.chi = 1 - G.chi; if (!G.chi) { if (G.giro >= G.giri && G.pt[0] !== G.pt[1]) return this.fine(); G.giro++; G.oro = this.nuovoOro(); } prossimo(); } });
  },
  zona(z) {
    const k = K(z);
    if (G.fase === 'tira') { G.zt = k; T.scelte = [k]; return this.frase(); }
    if (G.fase !== 'para' || (T.spie || []).includes(k)) return;
    const n = G.cp === 'terzo' ? 3 : 2, i = T.scelte.indexOf(k); i >= 0 ? T.scelte.splice(i, 1) : (T.scelte.push(k), T.scelte.length > n && T.scelte.shift()); comandi();
  },
  frase() {
    const m = G.mazzo[G.chi].tira;
    apri(`<h2>Cosa dici a ${nomeDi(1 - G.chi)}?</h2><p>Tiri <b>${dove(G.zt)}</b>. Ora dichiara un'area: se è vera e segni, prendi 1 punto in più.</p><div class="porta">${ZONE.map(z => `<button data-a="dico" data-v="${K(z)}" aria-pressed="${G.detto === K(z)}">${dove(K(z)).replace('in ', '').replace(/^./, x => x.toUpperCase())}</button>`).join('')}</div>
${m.length ? `<p class="et">Vuoi giocare una carta?</p><div class="mazzo">${m.map(c => `<button data-a="cartaT" data-v="${c}" aria-pressed="${G.ct === c}"><b>${CARTE.tira[c][0]}</b>${CARTE.tira[c][1]}</button>`).join('')}</div>` : ''}<button class="b" data-a="passaTel" ${G.detto ? '' : 'disabled'}>${G.detto ? 'Fatto, passo il telefono' : 'Scegli cosa dire'}</button>${bt('ripensa', 'Cambio tiro', 'sec')}`);
  },
  passa() { G.fase = 'passa'; T.guida = ''; T.scelte = []; comandi(); apri(`<h2>Passa il telefono a ${nomeDi(1 - G.chi)}</h2><p>${nomeDi(G.chi)} ha scelto. Tocca il tasto solo quando il telefono è nelle mani giuste.</p>${bt('duePara', `Sono ${nomeDi(1 - G.chi)}`)}`); },
  svela() {
    G.fase = 'guarda'; const m = G.mazzo; if (G.ct) m[G.chi].tira = m[G.chi].tira.filter(c => c !== G.ct); if (G.cp) m[1 - G.chi].para = m[1 - G.chi].para.filter(c => c !== G.cp);
    if (G.ct === 'bomba') { T.persi = T.scelte.splice(Math.random() * T.scelte.length | 0, 1); }
    const [c, r] = G.zt.split(',').map(Number), w = PL * 2 / 3, para = T.scelte.includes(G.zt), px = [c * w + rnd(-.25, .25) + c * .3, r ? rnd(1.75, 2.05) : rnd(.3, .65)];
    const lon = T.scelte.map(k => k.split(',').map(Number)).sort((a, b) => Math.abs(b[0] - c) - Math.abs(a[0] - c))[0] || [c ? -c : 1, 0];
    T.segreto = { m: px, para, tf: .62, gx: para ? px[0] : lon[0] * 2.4, gy: para ? px[1] : lon[1] ? 1.75 : .5 }; T.guida = 'svela'; comandi(); Suono.di('fischio'); rincorsa();
  },
  conta() { // punti e racconto di com'è andata
    const gol = T.esito === 'gol', io = G.chi, s = []; let p;
    if (gol) { p = valeZona(G.zt.split(',').map(Number)); if (G.oro === G.zt) s.push('casella d\'oro'); if (G.ct === 'doppio') { p *= 2; s.push('punti doppi'); } if (G.detto === G.zt) { p++; s.push('aveva detto la verità'); } else s.push('era una bugia'); G.pt[io] += p; }
    else { p = G.ct === 'doppio' || G.cp === 'oro' ? 3 : 1; if (G.cp === 'oro') s.push('guanti d\'oro'); if (G.ct === 'doppio') s.push('tutto o niente'); s.push(G.detto === G.zt ? 'era la verità' : 'bugia scoperta'); G.pt[1 - io] += p; }
    if (G.ct === 'bomba') s.push('un guanto sfondato'); urla(gol ? 'GOL!' : 'PARATA!', `${nomeDi(gol ? io : 1 - io)} +${p}<br>${s.join(', ').replace(/^./, x => x.toUpperCase())}`); T.durEsito = 3.1; tabellone();
  },
  fine() { const v = G.pt[0] > G.pt[1] ? 0 : 1; apri(`<h2>Vince ${nomeDi(v)}</h2><div class="numeri">${[0, 1].map(i => `<div><b>${G.pt[i]}</b>${nomeDi(i)}</div>`).join('')}</div>${bt('ancora', 'Rivincita')}${bt('menu', 'Menu', 'sec')}`); },
  segna: () => `<div class="tab due">${[0, 1].map(i => `<span class="n ${G.chi === i ? 'turno' : ''}" style="--c:${(i ? vesti(camp(L().riv)) : mio()).maglia[0]}">${nomeDi(i)}</span><span class="g">${G.pt[i]}</span>`).join('')}<small>${G.giro > G.giri ? 'Spareggio' : `Giro ${G.giro} di ${G.giri}`}</small></div>`
};
function piedeDue() {
  if (G.fase === 'tira') return `<div id="aiuto"><b>${nomeDi(G.chi)}</b>, tocca dove vuoi tirare. I numeri sono i punti, la casella d'oro ne vale 2 in più.</div>`;
  if (G.fase !== 'para') return '<div id="aiuto"></div>';
  const neb = G.ct === 'nebbia', n = G.cp === 'terzo' ? 3 : 2, ch = nomeDi(G.chi), m = neb ? [] : G.mazzo[1 - G.chi].para;
  return `<div id="aiuto">${neb ? `C'è nebbia: non sai cosa ha detto ${ch} e non puoi usare carte.` : `${ch} dice: <b>«Tiro ${dove(G.detto)}»</b>. Ci credi?${G.ct ? ' Ha giocato una carta.' : ''}`}</div>${m.length ? `<div class="mazzo giu">${m.map(c => `<button data-a="cartaP" data-v="${c}" aria-pressed="${G.cp === c}" ${G.cp === 'spia' && c !== 'spia' ? 'disabled' : ''}><b>${CARTE.para[c][0]}</b>${CARTE.para[c][1]}</button>`).join('')}</div>` : ''}<button class="b" data-a="pronti" ${T.scelte.length === n ? '' : 'disabled'}>${T.scelte.length === n ? 'Pronto a parare' : `Metti ${n - T.scelte.length === 1 ? 'un guanto' : (n - T.scelte.length === 2 ? 'due' : 'tre') + ' guanti'}`}</button>`;
}

/* ---------- tabellone e comandi in basso ---------- */
function tabellone() { if (G) $('#segna').innerHTML = M[G.id].segna(); }
function comandi() {
  if (!T) return; let h = ''; const v = L().visti, tocco = matchMedia('(pointer:coarse)').matches; $('#sotto').style.visibility = '';
  if (T.segreto) h = piedeDue();
  else if (T.ioTiro) {
    const k = T.tipo, sp = G.carica >= 3 && k !== 'bersaglio', nuovo = (v[T.modo] || 0) < 3; if (G.carica >= 3 && k !== 'bersaglio') h += `<button class="colpo" data-a="colpo" aria-pressed="${!!T.colpo}">${T.colpo ? 'Attivo: ' : 'Usa '}${COLPI[T.tira.colpo].nome}</button>`;
    h += `<div id="aiuto">${T.avviso || (nuovo && !sp ? TIRI[T.modo].aiuto : '')}</div>`;
    if (k === 'punizione' && T.modo !== 'linea') h += `<label class="effetto" style="margin:0">Effetto<input type="range" id="eff" min="-1" max="1" step=".05" value="${T.effetto}" aria-label="Effetto del pallone, da sinistra a destra"></label>`;
    if (T.modo === 'forza') h += '<div id="forza"><s></s><u></u></div>';
    h += `<div class="seg tiri" role="group" aria-label="Come tiri">${Object.keys(TIRI).map(t => `<button data-a="tiro" data-v="${t}" aria-pressed="${t === T.modo}">${TIRI[t].nome}</button>`).join('')}</div>`;
  } else h = `<div id="aiuto">${(v.para || 0) < 3 ? 'Ora pari tu. Appena parte il tiro porta i guanti sulla palla. Occhio a dove guarda chi tira.' : `${T.tira.corto || 'Tira il numero ' + T.tira.n}, tocca a te parare`}</div>`;
  sotto.innerHTML = h;
}
function aggiornaForza() { const u = $('#forza u'); if (u) u.style.width = (T.fase === 'attesa' && !T.premuto ? 0 : T.forza * 100) + '%'; }

/* ---------- dita, mouse, tastiera ---------- */
const punto = e => { const su = e.pointerType === 'mouse' ? 0 : 58; return suPorta(e.clientX, e.clientY - su); };
const limita = ([x, y]) => [clamp(x, -PL - .7, PL + .7), clamp(y, .14, TR + .7)];
const traccia = e => { T.tratto.push({ x: e.clientX, y: e.clientY, t: e.timeStamp }); leggiLinea(); };
function premi(p, e) { if (!T || T.bloccato || !velo.hidden) return; if (T.ioParo) { T.dito = p; return; } if (T.ioTiro && T.fase === 'attesa' && !T.premuto) { T.premuto = 1; T.tp = 0; T.forza = T.modo === 'forza' ? .22 : .76; if (T.modo === 'linea') { T.tratto = []; traccia(e); } else T.mira = limita(p); if (G.id === 'bersagli') G.partito = 1; } }
function lascia() { if (!T?.premuto || T.fase !== 'attesa') return; T.premuto = 0; const k = T.tipo; if (T.modo === 'linea' && !T.mira) { T.avviso = 'Traccia una linea più lunga, verso la porta.'; return comandi(); } L().visti[T.modo] = (L().visti[T.modo] || 0) + 1; salva(); T.effetto = +($('#eff')?.value || 0); if (k !== 'bersaglio') Suono.di('fischio'); if (k !== 'bersaglio') sotto.style.visibility = 'hidden'; rincorsa(); }
tela.addEventListener('pointerdown', e => { if (!T) { casaT.t = .3; casaT.boom = 0; return; } if (e.button) return; try { tela.setPointerCapture(e.pointerId); } catch {} T.pid = e.pointerId; if (T.segreto) { const z = T.guida && zonaDi(...suPorta(e.clientX, e.clientY)); if (z) M.due.zona(z); return; } premi(punto(e), e); });
tela.addEventListener('pointermove', e => { if (!T) return; const p = punto(e); if (T.ioParo) { if (e.pointerType === 'mouse' || e.buttons) T.dito = p; } else if (T.premuto && T.modo === 'linea') { if (e.pointerId === T.pid) for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) T.tratto.push({ x: c.clientX, y: c.clientY, t: c.timeStamp || e.timeStamp }); leggiLinea(); } else if (T.premuto && e.pointerId === T.pid) T.mira = limita(p); else if (T.ioTiro && T.fase === 'attesa' && e.pointerType === 'mouse' && !T.premuto && T.modo !== 'linea') T.mira = limita(p); });
for (const n of ['pointerup', 'pointercancel']) tela.addEventListener(n, e => { if (T && e.pointerId === T.pid) n === 'pointerup' ? lascia() : T.premuto && (T.premuto = 0, T.forza = 0, T.tratto = null); });
tela.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('input', e => { if (e.target.id === 'eff' && T) { T.effetto = +e.target.value; T.mira ||= [segno(-T.muro[0]?.x || 1) * 2.7, 1.9]; } if (e.target.dataset.n) { L().nomi[e.target.dataset.n] = e.target.value; salva(); } });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !velo.hidden && velo.libero) return chiudi(); if (!T || !velo.hidden || /INPUT/.test(e.target.tagName)) return;
  const d = { ArrowLeft: [-.3, 0], ArrowRight: [.3, 0], ArrowUp: [0, .22], ArrowDown: [0, -.22] }[e.key];
  if (T.segreto) return; if (d) { e.preventDefault(); if (T.ioParo) { const m = { ArrowLeft: [-3, .9], ArrowRight: [3, .9], ArrowUp: [P.mx, 2.1], ArrowDown: [P.mx, .4] }[e.key]; T.dito = m; } else if (T.ioTiro && !(T.premuto && T.modo === 'linea')) T.mira = limita([(T.mira?.[0] || 0) + d[0], (T.mira?.[1] || 1.2) + d[1]]); }
  if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat && T.ioTiro && T.modo === 'linea') { T.modo = 'mira'; } if (!e.repeat && T.ioTiro) premi(T.mira || [2.6, 1]); }
});
addEventListener('keyup', e => { if (e.key === ' ' && T?.premuto) lascia(); });

/* ---------- comandi ---------- */
const TONI = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/>';
function tastoAudio() { const a = Suono.acceso, b = $('#audio'); b.innerHTML = TONI + (a ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>' : '<path d="m16 9.500 5 5m0-5-5 5"/></svg>'); b.setAttribute('aria-pressed', a); b.setAttribute('aria-label', a ? 'Suoni accesi' : 'Suoni spenti'); }
const A = {
  audio() { Suono.cambia(); tastoAudio(); }, menu, chiudi,
  esci() { if (!velo.hidden) return menu(); G.fermo = 1; fermo = true; apri(`<h2>Lasciare il campo?</h2><p>${G.id === 'coppa' ? 'La coppa resta salvata: questa partita ricomincia da capo.' : 'Questa partita si chiude qui.'}</p>${bt('resta', 'Continua a giocare')}${bt('menuDa', 'Torna al menu', 'sec')}`); },
  resta() { fermo = false; chiudi(); }, menuDa() { fermo = false; menu(); },
  diff(v) { L().diff = +v; salva(); for (const b of casa.querySelectorAll('.seg button')) b.setAttribute('aria-pressed', b.dataset.v === v); },
  scegli(t) { apri(`<h2>${t === 'port' ? 'Chi va in porta' : 'Chi tira'}</h2>${t === 'camp' ? '<p>Il colpo speciale si carica con tre gol o parate.</p>' : ''}${carte(t, L()[t], t)}${bt('chiudi', 'Torna al menu', 'sec')}`, 1); velo.libero = 1; },
  camp(v) { L().camp = v; if (L().riv === v) L().riv = v === 'messi' ? 'cr7' : 'messi'; if (L().coppa && L().coppa.avv.slice(L().coppa.turno).includes(camp(v).naz)) L().coppa = null; salva(); menu(); }, port(v) { L().port = v; salva(); menu(); },
  modo(v) {
    if (v === 'duello') { apri(`<h2>Contro chi giochi</h2><p>Tre rigori e due punizioni a testa.</p>${carte('camp', L().riv, 'sfida', L().camp)}${bt('menu', 'Torna al menu', 'sec')}`, 1); velo.libero = document.body.dataset.f === 'casa'; return; }
    if (v === 'coppa') { if (!L().coppa) nuovaCoppa(); return tabCoppa(); }
    if (v === 'due') { apri(`<h2>Duello in due</h2><ol class="regole"><li>Chi tira tocca in segreto un'area della porta. Più è difficile, più punti vale.</li><li>Poi dice all'altro dove tirerà: può essere la verità o una bugia.</li><li>Chi para mette due guanti su due aree. Se prende quella giusta, para e fa un punto.</li><li>Tre carte segrete per chi tira e tre per chi para: ognuna si usa una volta sola.</li></ol>${[0, 1].map(i => `<label>${i ? 'Secondo' : 'Primo'} giocatore<input type="text" id="n${i}" data-n="${i}" maxlength="12" autocomplete="off" value="${esc(L().nomi[i])}" placeholder="Nome"></label>`).join('')}<div class="seg" role="group" aria-label="Quanti tiri a testa">${[3, 5, 7].map(n => `<button data-a="giri" data-v="${n}" aria-pressed="${L().giri === n}">${n} tiri a testa</button>`).join('')}</div>${bt('via', 'Gioca', '', 'due')}${bt('menu', 'Torna al menu', 'sec')}`); velo.libero = 1; return; }
    inizia(v);
  },
  via: v => inizia(v), sfida(v) { L().riv = v; salva(); inizia('duello'); }, giocaCoppa: () => inizia('coppa'), ancora: () => inizia(G.id),
  duePara() { G.fase = 'para'; T.guida = 'para'; T.scelte = []; chiudi(); comandi(); },
  dico(v) { G.detto = v; M.due.frase(); }, cartaT(v) { G.ct = G.ct === v ? '' : v; M.due.frase(); }, passaTel() { M.due.passa(); }, ripensa() { G.zt = G.detto = G.ct = ''; T.scelte = []; chiudi(); },
  cartaP(v) { if (G.cp === 'spia') return; G.cp = G.cp === v ? '' : v; if (G.cp === 'spia') { const o = ZONE.map(K).filter(k => k !== G.zt); T.spie = [0, 1].map(() => o.splice(Math.random() * o.length | 0, 1)[0]); T.scelte = T.scelte.filter(k => !T.spie.includes(k)); } T.scelte = T.scelte.slice(0, G.cp === 'terzo' ? 3 : 2); comandi(); },
  pronti() { M.due.svela(); }, giri(v) { L().giri = +v; salva(); for (const b of velo.querySelectorAll('[data-a=giri]')) b.setAttribute('aria-pressed', b.dataset.v === v); },
  tiro(v) { L().tiro = v; salva(); if (!T?.ioTiro || T.fase !== 'attesa') return; T.modo = v; T.tratto = null; T.avviso = ''; T.arco = 0; T.mira = T.tipo === 'punizione' && v !== 'linea' ? [segno(-P.base) * 2.6, 1.85] : null; comandi(); },
  colpo() { T.colpo = T.colpo ? '' : T.tira.colpo; comandi(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.v); if (e.target === velo && velo.libero) chiudi(); });

/* ---------- avvio ---------- */
try { const x = JSON.parse(localStorage.getItem('ronaldo-goat')); if (x?.v === 1) S = { v: 1, lib: unisci(x.lib) }; } catch {}
tastoAudio(); menu(); misura(); requestAnimationFrame(quadro); collega();
document.fonts?.load('800 40px "Saira Extra Condensed"').then(() => { facce(); T ? inquadra() : inquadraCasa(); }).catch(() => {});
// una versione nuova della pagina non fa perdere la serie in corso
{ const h = window.claude?.hot, st = () => G && !G.fermo && /rigori|duello|coppa|due|punizioni|muro/.test(G.id) ? { G: JSON.parse(JSON.stringify(G)) } : null; h?.snapshot?.(st); const r = d => { if (d?.G && M[d.G.id] && (d.G.id !== 'coppa' || L().coppa)) { G = d.G; document.body.dataset.f = 'gioco'; luogo = modo(G.id).luogo; if (/punizioni|muro/.test(G.id)) G.n--; prossimo(); } }; h?.ready ? h.ready(r) : r(h?.data); }
