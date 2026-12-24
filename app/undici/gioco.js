(() => {
  const { $, $$, esc, piatto, maglia, suono, b, vai, apri, chiudi, dico, disegna, salva } = B, F = DATI.formazioni;
  F.forEach((f, i) => { f.i = i; f.u = f.v.split(';').map(r => { const [n, x, y, nome, w] = r.split(','); return { n, x: +x, y: +y, nome, w }; }); f.k = f.d + f.s; });
  const GR = [['azzurri', 'Azzurri'], ['coppe', 'Coppe'], ['seriea', 'Serie A'], ['mondo', 'Mondiali ed Europei'], ['estero', 'Estero']], PROVE = 6;
  const S = () => B.S, G = () => B.S.g, mag = (f, n = '') => { const [m, a, c] = f.m.split('|'); return maglia(m, a, c, n); };
  const anno = f => f.d.slice(0, 4), quando = f => new Date(f.d + 'T12:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  const delGiorno = () => B.mischia(F.filter(f => f.l < 3), B.semi(11))[(B.giorno() % 95 + 95) % 95];
  const fatto = f => S().lib.fatte[f.k];

  /* il campo visto dalla tribuna: in fondo si stringe */
  const px = (x, y) => 50 + (x - 50) * (.74 + .24 * y / 100), sc = y => .82 + .2 * y / 100;
  const linee = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff" stroke-opacity=".62" vector-effect="non-scaling-stroke">${['M14 2H86L98 98H2Z', 'M8 50H92', 'M31 2 29.500 15H70.500L69 2', 'M41 2 40.500 7H59.500L59 2', 'M25 98 27.500 82H72.500L75 98', 'M37 98 38 92H62L63 98'].map(d => `<path d="${d}" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join('')}<ellipse cx="50" cy="50" rx="15" ry="9.500" stroke-width="2" vector-effect="non-scaling-stroke"/></g></svg>`;
  const uomo = (f, g, k) => { const u = f.u[k], e = g.e[k], c = e?.s === 1 ? (g.m === 'due' ? 'p' + e.p : 'si') : e?.s === 2 ? 'no2' : '', t = e?.s ? u.w : u.w.length > 9 ? u.w.length + ' lettere' : '•'.repeat(u.w.replace(/[^A-Z]/g, '').length);
    return `<button class="uomo ${c} ${g.ult === k ? 'nuovo' : ''}" style="left:${px(u.x, u.y)}%;top:${u.y * .93 + 3}%;--s:${sc(u.y)}" data-a="apri" data-v="${k}" aria-label="${e?.s ? esc(u.nome) : 'Maglia ' + (u.n || k + 1) + ', ' + u.w.length + ' lettere'}">${mag(f, u.n)}<span class="${e?.s ? '' : g.m === 'memoria' ? 'trat' : 'trat'}">${e?.s ? titolo(u.w) : g.m === 'memoria' ? '?' : t}</span></button>`; };
  const titolo = w => w.toLowerCase().replace(/(^|[ '-])([a-z])/g, (_, a, c) => a + c.toUpperCase()).replace(/^Mc([a-z])/, (_, c) => 'Mc' + c.toUpperCase());
  const scritta = f => `<div class="scritta"><b>${mag(f)}<span style="all:unset;flex:1">${f.h} ${f.x}-${f.y} ${f.a}</span></b><span><strong>L'undici ${dellUndici(f.s)}.</strong> ${f.t}, ${quando(f)}${f.n ? '. ' + f.n[0].toUpperCase() + f.n.slice(1) : ''}</span></div>`;
  const dellUndici = s => ({ Italia: "dell'Italia", Inghilterra: "dell'Inghilterra", Argentina: "dell'Argentina", Olanda: "dell'Olanda", Inter: "dell'Inter", Arsenal: "dell'Arsenal", Atalanta: "dell'Atalanta", Udinese: "dell'Udinese", Everton: "dell'Everton", Ajax: "dell'Ajax", 'Atlético Madrid': "dell'Atlético Madrid", Spagna: 'della Spagna', Francia: 'della Francia', Croazia: 'della Croazia', Germania: 'della Germania', 'Germania Ovest': 'della Germania Ovest', Juventus: 'della Juventus', Roma: 'della Roma', Fiorentina: 'della Fiorentina', Sampdoria: 'della Sampdoria', Stoccarda: 'dello Stoccarda' })[s] || 'del ' + s;

  /* ---------- viste ---------- */
  const viste = {
    home: () => { const dg = delGiorno(), g = S().g, n = Object.values(S().lib.fatte).filter(x => x === 11).length, fatt = S().lib.oggi?.g === B.giorno(); return `<div class="v casa"><div class="campetto campo">${linee}${F.find(f => f.d === '2006-07-09' && f.s === 'Italia').u.map((u, k) => `<div class="uomo" style="left:${px(u.x, u.y)}%;top:${u.y}%;--s:${sc(u.y) * .72}" aria-hidden="true">${maglia('s', '1f5fc4', 'fff', u.n)}</div>`).join('')}</div>
      <h1>Ne mancano undici</h1><p>La partita la ricordi. Ma chi c'era in campo?</p>
      <div class="modi">${g && !g.fine ? `<button class="oggi" data-a="riprendi"><b>Riprendi la partita</b><span>${F[g.f_].s} ${anno(F[g.f_])}, trovati ${g.e.filter(e => e.s === 1).length} su 11</span></button>` : ''}
      <button class="${g && !g.fine ? '' : 'oggi'}" data-a="giorno"><b>L'undici del giorno</b><span>${B.oggi()}</span>${fatt ? `<i>${S().lib.oggi.p} su 11</i>` : ''}</button>
      <button data-a="scegli" data-v="lettere"><b>Lettera per lettera</b><span>Sei tentativi per ogni cognome</span>${n ? `<i>${n} complet${n > 1 ? 'e' : 'a'}</i>` : ''}</button>
      <button data-a="scegli" data-v="memoria"><b>A memoria</b><span>Tre minuti per dirli tutti</span></button>
      <button data-a="scegli" data-v="due"><b>In due</b><span>Un nome a testa sullo stesso campo</span></button></div>
      <button class="link" data-a="regole">Come si gioca</button></div>`; },
    scegli: () => { const l = S().lib, gr = l.gruppo; return `<div class="v scelta"><div class="capo"><h2>${{ lettere: 'Lettera per lettera', memoria: 'A memoria', due: 'In due' }[l.modo]}</h2>${l.modo === 'due' ? B.campiNomi() : ''}${b('caso', 'Una a caso')}<div class="gruppi">${GR.map(([k, t]) => `<button data-a="gruppo" data-v="${k}" aria-pressed="${gr === k}">${t}</button>`).join('')}</div></div>
      <ol class="lista">${F.filter(f => f.g === gr).map(f => { const x = fatto(f); return `<li><button data-a="gioca" data-v="${f.i}">${mag(f)}<b>${f.s} ${anno(f)}</b><span>${f.t}${f.h === f.s ? ' contro ' + f.a : ' contro ' + f.h}</span>${x !== undefined ? `<i class="${x === 11 ? 'tutti' : ''}">${x === 11 ? 'Tutti' : x + ' su 11'}</i>` : ''}</button></li>`; }).join('')}</ol></div>`; },
    gioca: () => { const g = G(), f = F[g.f_], n = g.e.filter(e => e.s === 1).length; return `<div class="v gara ${g.m === 'memoria' ? 'stretto' : ''}">${scritta(f)}${g.m === 'memoria' && !g.fine ? `<form class="scrivi"><input type="text" id="mem" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Scrivi un cognome" aria-label="Scrivi un cognome"><time>${tempo(g.t)}</time></form>` : ''}
      <div class="campo">${linee}${f.u.map((_, k) => uomo(f, g, k)).join('')}</div>
      <div class="piede">${g.m === 'due' && !g.fine ? `<p class="turno t${g.q}">Tocca a ${esc(B.nomi()[g.q])}</p><p style="text-align:right">${g.pt[0]} a ${g.pt[1]}</p>` : `<p>${n} su 11</p>`}${g.fine ? b('esito', 'Vedi il risultato') : g.m === 'due' ? '' : b('arrenditi', 'Svela gli altri', 'sec')}</div></div>`; }
  };
  const tempo = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  /* ---------- lettera per lettera ---------- */
  let q = null; // { k, t: testo che si sta scrivendo }
  const soloLettere = w => w.replace(/[^A-Z]/g, '');
  function esame(prova, w) { const a = [...prova], c = [...w], r = a.map((x, i) => x === c[i] ? 'g' : 'x'), resto = c.filter((x, i) => r[i] !== 'g'); a.forEach((x, i) => { if (r[i] === 'g') return; const j = resto.indexOf(x); if (j >= 0) { r[i] = 'y'; resto.splice(j, 1); } }); return r; }
  function foglioLettere(svela = -1) {
    const g = G(), f = F[g.f_], u = f.u[q.k], e = g.e[q.k], w = soloLettere(u.w), n = [...u.w].reduce((a, c) => a + (/[A-Z]/.test(c) ? 1 : .5), 0), W = Math.min(38, Math.floor((Math.min(innerWidth, 560) - 26 - u.w.length * 3) / n)), st = {}, max = g.m === 'due' ? 5 : PROVE;
    e.t.forEach(p => esame(p, w).forEach((c, i) => { const z = st[p[i]]; if (z !== 'g' && !(z === 'y' && c === 'x')) st[p[i]] = c; }));
    const riga = (t, c, cl) => { let i = 0; return `<div class="r ${cl || ''}">${[...u.w].map(x => { if (!/[A-Z]/.test(x)) return `<i class="sp">${x === ' ' ? '' : x}</i>`; const k = i++; return `<i style="--k:${k}" class="${c ? c[k] : t[k] ? 'pieno' : ''}">${t[k] || (e.a?.includes(k) && !c ? `<span style="opacity:.4">${w[k]}</span>` : '')}</i>`; }).join('')}</div>`; };
    const vuote = Math.max(0, max - e.t.length - 1), fatti = e.t.length > 3 && innerHeight < 720 ? e.t.slice(-3) : e.t;
    apri(`<div class="chi">${mag(f, u.n)}<p><b>${u.nome === u.w ? '' : ''}${ruolo(u)}</b>${e.t.length ? `Tentativo ${e.t.length + 1} di ${max}` : `${w.length} lettere, ${max} tentativi`}</p><button class="tondo" data-a="chiudi" aria-label="Torna al campo">${B.X}</button></div>
      <div class="righe" style="--w:${W}px">${fatti.map((p, i) => riga(p, esame(p, w), svela >= 0 && i === fatti.length - 1 ? 'svela' : '')).join('')}${riga(q.t)}${innerHeight > 720 ? Array(vuote).fill(riga('')).join('') : ''}</div>
      <div class="tasti">${['QWERTYUIOP', 'ASDFGHJKL', '-ZXCVBNM<'].map(r => `<div>${[...r].map(c => c === '-' ? `<button class="largo" data-a="aiuto" aria-label="Scopri una lettera">Aiuto</button>` : c === '<' ? `<button class="largo" data-a="cancella" aria-label="Cancella">Canc</button>` : `<button data-a="lettera" data-v="${c}" class="${st[c] || ''}">${c}</button>`).join('')}</div>`).join('')}</div>${b('prova', 'Prova', '', '', q.t.length < w.length)}`);
    $('.foglio').classList.add('lettere');
  }
  const ruolo = u => u.y > 85 ? 'Il portiere' : u.y > 66 ? (u.x < 25 ? 'Il terzino sinistro' : u.x > 75 ? 'Il terzino destro' : 'Un difensore centrale') : u.y > 40 ? (u.x < 25 ? 'L\'esterno sinistro' : u.x > 75 ? 'L\'esterno destro' : 'Un centrocampista') : u.y > 30 ? 'Il trequartista' : u.x < 25 ? 'L\'attaccante di sinistra' : u.x > 75 ? 'L\'attaccante di destra' : 'Un attaccante';
  function aggiorna() { // mentre si scrive non si ridisegna tutto il foglio
    const g = G(), e = g.e[q.k], w = soloLettere(F[g.f_].u[q.k].w), r = $$('.righe .r')[Math.min(e.t.length, innerHeight < 720 && e.t.length > 3 ? 3 : 99)]; if (!r) return;
    $$('i:not(.sp)', r).forEach((i, k) => { i.className = q.t[k] ? 'pieno' : ''; i.innerHTML = q.t[k] || (e.a?.includes(k) ? `<span style="opacity:.4">${w[k]}</span>` : ''); }); $('[data-a=prova]').disabled = q.t.length < w.length;
  }
  function lettera(c) { const w = soloLettere(F[G().f_].u[q.k].w); if (q.t.length < w.length) { q.t += c; suono.tocco(); aggiorna(); } }
  function prova() {
    const g = G(), u = F[g.f_].u[q.k], e = g.e[q.k], w = soloLettere(u.w), max = g.m === 'due' ? 5 : PROVE; if (q.t.length < w.length) return;
    e.t.push(q.t); const ok = q.t === w; q.t = '';
    if (!ok && e.t.length < max) { salva(); suono.male(); return foglioLettere(1); }
    foglioLettere(1); const k = q.k; e.s = ok ? 1 : 2; if (ok) suono.bene(); else suono.male();
    if (g.m === 'due') { if (ok) { e.p = g.q; g.pt[g.q]++; } g.q = 1 - g.q; }
    g.ult = k; salva(); setTimeout(() => { if (G() !== g) return; chiudi(); if (!ok) dico('Era ' + u.nome); controlla(); disegna(true); $$('.uomo')[k]?.classList.add('nuovo'); g.ult = -1; }, 420 + w.length * 35);
  }
  /* ---------- a memoria ---------- */
  let orol = 0;
  function dimmi(t, invio) {
    const g = G(), f = F[g.f_], z = piatto(t); if (z.length < 2) return false; let k = -1;
    const buoni = u => { const w = piatto(u.w), l = piatto(u.nome); return [w, w.replace(/ /g, ''), l, l.split(' ').at(-1), l.split(' ').length > 1 ? l.split(' ').slice(1).join(' ') : l]; };
    f.u.forEach((u, i) => { if (k < 0 && !g.e[i].s && buoni(u).includes(z)) k = i; });
    if (k >= 0 && !invio && f.u.some((u, i) => i !== k && !g.e[i].s && buoni(u).some(x => x !== z && x.startsWith(z)))) k = -1;
    if (k < 0 && invio && z.length > 4) f.u.forEach((u, i) => { if (k < 0 && !g.e[i].s && buoni(u).some(x => dist(x, z) <= (z.length > 7 ? 2 : 1))) k = i; });
    if (k < 0) { if (invio) { const gia = f.u.some((u, i) => g.e[i].s === 1 && buoni(u).includes(z)); dico(gia ? 'Questo l\'hai già detto' : 'Non era in campo dall\'inizio'); suono.male(); } return false; }
    g.e[k].s = 1; suono.bene(); salva(); const o = $$('.uomo')[k]; g.ult = k; o.outerHTML = uomo(f, g, k); g.ult = -1; $('.piede p').textContent = g.e.filter(e => e.s === 1).length + ' su 11'; if (g.e.every(e => e.s)) { controlla(); disegna(true); } return true;
  }
  const dist = (a, c) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= c.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= c.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== c[j - 1])); return d[a.length][c.length]; };
  const ferma = () => { clearInterval(orol); orol = 0; };
  function batti() { const g = G(); if (!g || g.m !== 'memoria' || g.fine || S().f !== 'gioca') return ferma(); if (document.hidden || !$('#velo').hidden) return; g.t--; const t = $('.scrivi time'); if (t) { t.textContent = tempo(g.t); t.classList.toggle('poco', g.t < 21); } if (g.t % 10 === 0) salva(); if (g.t <= 0) { g.e.forEach(e => e.s ||= 2); suono.fischio(); controlla(); disegna(true); } }

  function controlla() { // partita finita?
    const g = G(); if (g.fine || !g.e.every(e => e.s)) return salva(); const f = F[g.f_], n = g.e.filter(e => e.s === 1).length, l = S().lib; g.fine = true; ferma();
    if (g.m !== 'due') { l.fatte[f.k] = Math.max(l.fatte[f.k] || 0, n); if (g.g) l.oggi = { g: B.giorno(), p: n }; B.segna(g.m, n === 11, n); } salva(true);
    if (n > 7 || g.m === 'due') suono.folla(); setTimeout(esito, 900);
  }
  function esito() { const g = G(); if (!g?.fine) return; const f = F[g.f_], n = g.e.filter(e => e.s === 1).length, [a, c] = B.nomi(), pr = g.e.reduce((s, e) => s + e.t.length, 0);
    apri(`<div class="esito" style="display:grid;gap:12px">${g.m === 'due' ? `<h2>${g.pt[0] === g.pt[1] ? 'Pari' : 'Vince ' + esc(g.pt[0] > g.pt[1] ? a : c)}</h2><div class="perle">${g.e.map(e => `<i class="${e.s === 1 ? 'p' + e.p : ''}"></i>`).join('')}</div><p>${esc(a)} ${g.pt[0]}, ${esc(c)} ${g.pt[1]}.</p>` : `<h2>${n === 11 ? 'Undici su undici' : n > 7 ? n + ' su 11, da vero tifoso' : n > 4 ? n + ' su 11, si può fare di meglio' : n + ' su 11: questa era dura'}</h2><div class="perle">${g.e.map(e => `<i class="${e.s === 1 ? 's' : ''}"></i>`).join('')}</div><p>${f.s} ${anno(f)}. ${f.t}.${g.m === 'lettere' ? ` Tentativi usati: ${pr}.` : g.t > 0 ? ` Restavano ${tempo(g.t)}.` : ''}</p>`}${b('ancora', g.g ? 'Un\'altra partita' : 'Un\'altra a caso')}<div class="due">${b('chiudi', 'Rivedi il campo', 'sec')}${b('_fine', 'Torna all\'inizio', 'sec')}</div></div>`); }

  function comincia(i, m, g) { B.prima(() => { S().g = { m, f_: i, g: !!g, e: F[i].u.map(() => ({ t: [] })), t: 180, q: 0, pt: [0, 0], ult: -1, f: 'gioca' }; suono.fischio(); vai('gioca'); }); }
  const aCaso = () => { const l = S().lib, tutte = F.filter(f => f.g === l.gruppo), nuove = tutte.filter(f => l.fatte[f.k] === undefined); return B.uno(nuove.length ? nuove : tutte).i; };

  const fig = (k, h) => `<svg viewBox="0 0 320 168"><rect width="320" height="168" rx="8" fill="#2f8a4c"/><path d="M0 42h320v42H0zM0 126h320v42H0z" fill="#287d43"/>${h}</svg>`, mm = (x, y, s, n) => `<g transform="translate(${x} ${y}) scale(${s})">${maglia('s', 'c8102e', 'fff', n).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, cas = (x, y, c, t) => `<rect x="${x}" y="${y}" width="32" height="38" rx="4" fill="${c}"/><text x="${x + 16}" y="${y + 28}" text-anchor="middle" font-size="25" font-weight="800" fill="#fff">${t}</text>`;
  B.avvia({
    chiave: 'undici', fonte: 'Formazioni da StatsBomb Open Data, Fjelstul World Cup Database, Transfermarkt e cronache delle partite.', lib: { fatte: {}, gruppo: 'azzurri', modo: 'lettere', oggi: null }, viste, ferma,
    dopo: { gioca: fermo => { const g = G(); if (!g) return vai('home'); if (g.m === 'memoria' && !g.fine && !orol) { orol = setInterval(batti, 1000); } const f = $('.scrivi'); if (f) { f.addEventListener('submit', e => { e.preventDefault(); const i = $('#mem'); if (dimmi(i.value, true)) i.value = ''; else i.select(); }); $('#mem').addEventListener('input', e => { if (dimmi(e.target.value)) e.target.value = ''; }); } if (g.fine && !fermo) esito(); }, scegli: () => ferma() },
    regole: [
      [fig(0, `<path d="M70 12h180l30 144H40z" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>${mm(138, 96, .44, 1)}${mm(66, 62, .42, 3)}${mm(212, 62, .42, 2)}${mm(138, 24, .4, 9)}<g font-size="22" font-weight="800" fill="#fff" text-anchor="middle"><text x="160" y="160">?</text><text x="87" y="124">?</text><text x="234" y="124">?</text></g>`), 'Undici maglie, nessun nome', 'In alto c\'è la partita. In campo ci sono i titolari, ognuno al suo posto con il suo numero. Tocca una maglia.'],
      [fig(1, cas(62, 40, '#1f9d55', 'P') + cas(98, 40, '#1f9d55', 'I') + cas(134, 40, '#f4b400', 'O') + cas(170, 40, '#1f9d55', 'L') + cas(206, 40, '#8d86a3', 'A') + cas(62, 88, '#1f9d55', 'P') + cas(98, 88, '#1f9d55', 'I') + cas(134, 88, '#1f9d55', 'R') + cas(170, 88, '#1f9d55', 'L') + cas(206, 88, '#1f9d55', 'O')), 'I colori ti aiutano', 'Scrivi un cognome. Verde: lettera giusta al posto giusto. Giallo: la lettera c\'è, ma altrove. Grigio: non c\'è. Hai sei tentativi.'],
      [fig(2, `${mm(60, 34, .8, 10)}<circle cx="224" cy="78" r="46" fill="#fff"/><path d="M224 48v30l20 14" fill="none" stroke="#33206b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M214 22h20v12h-20z" fill="#ffd62e"/>`), 'Anche a memoria o in due', 'A memoria hai tre minuti e scrivi i cognomi che ricordi, senza toccare le maglie. In due si passa il telefono: un nome a testa, un punto a chi lo trova.']
    ],
    azioni: {
      giorno: () => comincia(delGiorno().i, 'lettere', true), scegli: v => { S().lib.modo = v; salva(true); vai('scegli'); }, gruppo: v => { S().lib.gruppo = v; salva(true); disegna(true); $('.scelta').scrollTop = 0; }, caso: () => comincia(aCaso(), S().lib.modo), gioca: v => comincia(+v, S().lib.modo),
      apri: v => { const g = G(), k = +v, u = F[g.f_].u[k]; if (g.e[k].s || g.fine) return dico(u.nome); if (g.m === 'memoria') return $('#mem').focus(); q = { k, t: '' }; foglioLettere(); },
      lettera, cancella: () => { q.t = q.t.slice(0, -1); aggiorna(); }, prova,
      aiuto: () => { const g = G(), e = g.e[q.k], w = soloLettere(F[g.f_].u[q.k].w), max = g.m === 'due' ? 5 : PROVE; if (e.t.length >= max - 1) return dico('È l\'ultimo tentativo: niente aiuti'); e.a ||= []; const l = [...w].map((_, i) => i).filter(i => !e.a.includes(i)); if (e.a.length > 1 || l.length < 3) return dico('Due lettere bastano'); e.a.push(e.a.length ? B.uno(l) : 0); salva(); foglioLettere(); dico(e.a.length > 1 ? 'Seconda e ultima lettera scoperta' : 'Ecco una lettera'); },
      arrenditi: () => apri(`<h2>Svelare gli altri nomi?</h2><p>La partita finisce qui, con quelli che hai trovato.</p>${b('_svela', 'Svela')}${b('chiudi', 'Continuo a provare', 'sec')}`), _svela: () => { G().e.forEach(e => e.s ||= 2); chiudi(); controlla(); disegna(true); },
      esito, ancora: () => { chiudi(); const m = G().m, g = G().g; if (g) { S().g = null; return vai('home'); } comincia(aCaso(), m); }, _fine: () => { chiudi(); S().g = null; vai('home'); }
    }
  });
  document.addEventListener('keydown', e => { if (!q || $('#velo').hidden || !$('.lettere')) return; const c = piatto(e.key).toUpperCase(); if (e.key === 'Backspace') { q.t = q.t.slice(0, -1); aggiorna(); } else if (e.key === 'Enter') { e.preventDefault(); prova(); } else if (/^[A-Z]$/.test(c)) lettera(c); });
})();
