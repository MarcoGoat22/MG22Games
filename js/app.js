// Il Cassetto: disegna il mobile (o tutti gli scomparti in vista), apre i cassetti e le app.
// L'elenco sta in catalogo.js, i disegni in icone.js e pomelli.js; cerca, pesca e serata in strumenti.js.
const CASSETTO = (() => {
  const $ = i => document.getElementById(i), app = new Map(CATALOGO.flatMap(g => g.app.map(a => [a.id, Object.assign(a, { gruppo: g })])));
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const leggi = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
  const scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const CURVA = 'cubic-bezier(.3,.7,.2,1)', VIA = 'cubic-bezier(.5,0,.8,.4)';

  // ---------- che cosa c'è: nuovi arrivi, preferiti, gruppi ----------
  const visti = new Set(leggi('cassetto-visti', [])), OGGI = Date.now();
  const nuovo = a => !!a.dal && !visti.has(a.id) && OGGI - Date.parse(a.dal) < 21 * 864e5;
  const freschi = new Set([...app.values()].filter(nuovo).map(a => a.id)), prima = l => [...l.filter(a => freschi.has(a.id)), ...l.filter(a => !freschi.has(a.id))]; // i nuovi davanti; l'ordine non cambia finché la pagina è aperta
  let cari = leggi('cassetto-preferiti', []).filter(id => app.has(id));
  const gruppi = () => [...(cari.length ? [{ id: 'preferiti', nome: 'Preferiti', app: cari.map(id => app.get(id)) }] : []), ...CATALOGO.filter(g => g.app.length).map(g => ({ ...g, app: prima(g.app) }))];
  const quanti = g => { const n = g.app.length, s = ['utili', 'relax', 'preferiti'].includes(g.id); return n + (n === 1 ? (s ? ' app' : ' gioco') : s ? ' app' : ' giochi'); };
  const disegno = id => `<svg viewBox="0 0 120 120" aria-hidden="true">${ICONE[id] || ICONE._nuova}</svg>`;
  const icona = a => `<a class="icona" href="${a.url}" data-id="${a.id}" title="${a.dice}">${disegno(a.id)}<span>${a.corto || a.nome}${a.come ? ` <small>(${a.come})</small>` : ''}</span>${nuovo(a) ? '<b class="nuovo">nuovo</b>' : ''}</a>`;

  // ---------- la casa: mobile coi cassetti chiusi, oppure tutto in vista ----------
  let vista = leggi('cassetto-vista-scelta', '') === 'mobile' ? 'mobile' : 'aperti'; // si parte da tutto in vista
  const nuoviIn = g => g.id === 'preferiti' ? 0 : g.app.filter(nuovo).length;
  const fronte = g => { const n = nuoviIn(g); return `<span class="cartellino">${g.nome}</span>${POMELLI(g.id)}${n ? `<b class="nuovo">${n === 1 ? '1 nuovo' : n + ' nuovi'}</b>` : ''}`; };
  function disegna() {
    const l = gruppi(); document.body.dataset.vista = vista;
    document.querySelectorAll('#viste button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === vista)));
    if (vista === 'mobile') { $('vani').innerHTML = l.map((g, i) => `<div class="buco" style="--s:${i < l.length - l.length % 4 ? 3 : 12 / (l.length % 4)}"><button class="cass" data-c="${g.id}" aria-label="Apri il cassetto ${g.nome}, ${quanti(g)}" style="--p:${i * 137 % 320}px;--q:${i * 53 % 110}px;--l:${[0, .05, -.04, .03, -.06, .06, -.02][i % 7]}">${fronte(g)}</button></div>`).join(''); return; }
    $('vani').innerHTML = l.map(g => `<section class="vano${g.app.length > 3 ? ' largo' : ''}"><h2>${g.nome}</h2><div class="icone">${g.app.map(icona).join('')}</div></section>`).join(''); // più di tre app: tutta la larghezza
    const corti = [...document.querySelectorAll('.vano:not(.largo)')]; if (corti.length % 2) corti.at(-1).classList.add('largo'); // l'ultimo spaiato si allarga, così non resta un buco
  }
  const recenti = () => { $('recenti').innerHTML = leggi('cassetto-recenti', []).filter(id => app.has(id)).slice(0, 4).map(id => icona(app.get(id))).join(''); };
  disegna(); recenti();
  $('viste').onclick = ev => {
    const v = ev.target.closest('button')?.dataset.v; if (!v || v === vista) return; vista = v; scrivi('cassetto-vista-scelta', v); scrollTo(0, 0); disegna(); if (calmo) return;
    [...$('vani').children].slice(0, 14).forEach((e, i) => e.animate([{ transform: v === 'mobile' ? 'translateY(-14px)' : 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: i * 22, easing: CURVA, fill: 'backwards' }));
  };

  // ---------- il gatto dorme sul ripiano; quando si muove qualcosa apre gli occhi ----------
  const muso = /<g transform="translate\(60 66\)[^>]*>([\s\S]*)<\/g>$/.exec(ICONE._nuova.trim())[1];
  $('micio').innerHTML = `<svg viewBox="0 0 156 74" aria-hidden="true"><path class="coda" d="M124 62C152 66 150 42 132 46" fill="none" stroke="#e58f42" stroke-width="11" stroke-linecap="round"/><path d="M30 72C26 40 58 22 92 26C124 30 136 50 132 72Z" fill="#e58f42"/><path d="M96 26C124 31 136 50 132 72H100C116 60 114 38 96 26Z" fill="#bf6a28" opacity=".4"/><path d="M78 26 81 38M92 26 94 39M106 30 105 42" stroke="#bf6a28" stroke-width="4" stroke-linecap="round"/><path d="M56 72C58 62 76 62 78 72Z" fill="#f8e2c8"/><g transform="translate(40 49)"><g class="testa">${muso}<g class="occhi"><path d="M-20-7H-6V4H-20ZM6-7H20V4H6Z" fill="#e58f42"/><circle cx="-13" cy="-2" r="4.300" fill="#2b1a12"/><circle cx="13" cy="-2" r="4.300" fill="#2b1a12"/><circle cx="-14.300" cy="-3.500" r="1.500" fill="#fff"/><circle cx="11.700" cy="-3.500" r="1.500" fill="#fff"/></g></g></g></svg>`;
  let sonno = 0; const sveglia = (ms = 1500) => { $('micio').classList.add('sveglio'); clearTimeout(sonno); sonno = setTimeout(() => $('micio').classList.remove('sveglio'), ms); };

  // Se la pagina è in secondo piano i movimenti si fermano: non aspettarli mai oltre la loro durata.
  const muovi = (el, passi, o) => { if (calmo || document.hidden || !el?.animate) return Promise.resolve(); const m = el.animate(passi, o); return Promise.race([m.finished.catch(() => {}), new Promise(f => setTimeout(() => { if (m.playState === 'running') m.finish(); f(); }, (o.duration || 0) + (o.delay || 0) + 90))]); };

  // ---------- un cassetto che si apre: il frontale viene avanti e scende, dietro si vede il fondo coi giochi ----------
  const tiretto = $('tiretto'), fodera = tiretto.querySelector('.fodera'), frontale = tiretto.querySelector('.frontale'), velo = tiretto.querySelector('.velo');
  let aperto = null, giro = 0;
  const bottone = id => document.querySelector(`.cass[data-c="${id}"]`);
  // nei cassetti pieni le linguette tengono in vista solo i giochi che servono
  const LINGUETTE = [['', 'Tutti'], ['ridere', 'Da ridere'], ['pensare', 'Da pensare'], ['sfida', 'Di sfida'], ['bluff', 'Di bluff'], ['parlare', 'Per parlare']], tenute = {};
  function riempi(g) {
    const v = tenute[g.id] || '', l = v ? g.app.filter(a => a.voglia.includes(v)) : g.app;
    const ling = g.app.length < 16 || ['utili', 'preferiti'].includes(g.id) ? '' : `<div class="linguette" role="group" aria-label="Mostra solo">${LINGUETTE.filter(([k]) => !k || g.app.some(a => a.voglia.includes(k))).map(([k, t]) => `<button data-l="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;
    fodera.innerHTML = `${ling}<div class="icone">${l.map(icona).join('')}</div>`; frontale.innerHTML = `<span class="chiude">Chiudi</span><span class="cartellino">${g.nome}</span><span class="quanti">${quanti({ ...g, app: l })}</span>${POMELLI(g.id)}`; frontale.setAttribute('aria-label', `Chiudi il cassetto ${g.nome}`);
  }
  fodera.addEventListener('click', ev => {
    const b = ev.target.closest('[data-l]'); if (!b || !aperto) return; const g = gruppi().find(x => x.id === aperto), giu = fodera.querySelector('.linguette').scrollLeft;
    tenute[aperto] = b.dataset.l; fodera.style.height = fodera.offsetHeight + 'px'; riempi(g); fodera.scrollTop = 0; // il cassetto non cambia misura
    fodera.querySelector('.linguette').scrollLeft = giu; const n = fodera.querySelector(`[data-l="${tenute[aperto]}"]`); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    [...fodera.querySelectorAll('.icona')].slice(0, 28).forEach((e, i) => muovi(e, [{ transform: 'translateY(-10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200, delay: Math.min(120, Math.floor(i / 4) * 25), easing: 'ease-out', fill: 'backwards' }));
  });
  const da2 = (r, e) => `translate(${r.left - e.left}px,${r.top - e.top}px) scale(${r.width / e.width},${r.height / e.height})`;
  const posa = r => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); // misure vere: così il cartellino non si deforma
  async function tira(id) {
    const g = gruppi().find(x => x.id === id); if (!g || aperto === id) return; const mio = ++giro;
    if (aperto) bottone(aperto)?.classList.remove('fuori'); aperto = id; fumetto(); delete tenute[id]; fodera.style.height = ''; riempi(g); tiretto.hidden = false; fodera.scrollTop = 0; document.body.classList.add('tirato'); sveglia();
    tiretto.getAnimations({ subtree: true }).forEach(a => a.cancel());
    const b = bottone(id), r = b?.getBoundingClientRect(); b?.classList.add('fuori'); frontale.focus({ preventScroll: true });
    if (!r || calmo) return;
    const f = frontale.getBoundingClientRect(), d = fodera.getBoundingClientRect(), t = 480;
    muovi(velo, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    muovi(frontale, [{ ...posa(r), easing: 'cubic-bezier(.4,0,.6,1)' }, { ...posa({ left: r.left - r.width * .025, top: r.top + 7, width: r.width * 1.05, height: r.height * 1.05 }), offset: .2, easing: 'cubic-bezier(.25,.6,.2,1)' }, posa(f)], { duration: t });
    frontale.querySelectorAll('.chiude,.quanti').forEach(e => muovi(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 340, fill: 'backwards' }));
    muovi(fodera, [{ transform: da2({ left: r.left, top: r.top + 4, width: r.width, height: 8 }, d), easing: 'cubic-bezier(.4,0,.6,1)' }, { transform: da2({ left: r.left, top: r.top - 2, width: r.width, height: 18 }, d), offset: .2, easing: 'cubic-bezier(.25,.6,.2,1)' }, { transform: 'none' }], { duration: t });
    // i giochi scivolano in avanti quando il cassetto si ferma, come le cose vere
    [...fodera.querySelectorAll('.icona')].slice(0, 28).forEach((e, i) => muovi(e, [{ transform: 'translateY(-34px)', opacity: 0 }, { transform: 'translateY(6px)', opacity: 1, offset: .62 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: 210 + Math.min(180, Math.floor(i / 4) * 30 + i % 4 * 12), easing: 'ease-out', fill: 'backwards' }));
    await new Promise(k => setTimeout(k, t)); return mio === giro;
  }
  async function rimetti() {
    if (!aperto) return; const id = aperto, b = bottone(id), mio = ++giro; aperto = null;
    if (b && !calmo && !document.hidden && !tiretto.hidden) {
      b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(), f = frontale.getBoundingClientRect(), d = fodera.getBoundingClientRect(), o = { duration: 320, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' };
      fodera.querySelectorAll('.icona').forEach(e => muovi(e, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(16px)' }], { duration: 150, easing: 'ease-in', fill: 'forwards' }));
      muovi(velo, [{ opacity: 1 }, { opacity: 0 }], o); muovi(fodera, [{ transform: 'none' }, { transform: da2({ left: r.left, top: r.top, width: r.width, height: 8 }, d) }], o); frontale.querySelectorAll('.chiude,.quanti').forEach(e => muovi(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 90, fill: 'forwards' })); await muovi(frontale, [posa(f), posa(r)], o);
    }
    if (mio !== giro) return;
    tiretto.hidden = true; document.body.classList.remove('tirato'); document.querySelectorAll('.cass.fuori').forEach(x => x.classList.remove('fuori'));
    if (b) { muovi(b, [{ transform: 'scale(1)' }, { transform: 'scale(.975)', offset: .4 }, { transform: 'scale(1)' }], { duration: 170, easing: 'ease-out' }); b.focus({ preventScroll: true }); }
  }
  const casaMia = () => { history.replaceState(null, '', '#casa'); segui(); };
  frontale.onclick = velo.onclick = casaMia;
  $('vani').addEventListener('click', ev => { const b = ev.target.closest('.cass'); if (b) location.hash = 'c-' + b.dataset.c; });

  // ---------- le app si aprono qui dentro quando il visore lo permette; altrimenti l'icona resta un normale collegamento ----------
  let embed = null, ora = null, dentro = null, da = null, timer = 0;
  const pronto = (async () => { try { embed = await FINESTRA('embed'); } catch {} })();
  const segna = id => { scrivi('cassetto-recenti', [id, ...leggi('cassetto-recenti', []).filter(x => x !== id)].slice(0, 4)); if (app.get(id).dal) { visti.add(id); scrivi('cassetto-visti', [...visti]); } };
  const anima = (el, r, avanti) => { // dall'icona a tutto schermo, e ritorno
    if (!r?.width) return Promise.resolve();
    const piccolo = { transform: `translate(${r.left}px,${r.top}px) scale(${r.width / innerWidth},${r.height / innerHeight})`, borderRadius: '90px', opacity: .5 }, pieno = { transform: 'none', borderRadius: '0', opacity: 1 };
    return muovi(el, avanti ? [piccolo, pieno] : [pieno, piccolo], { duration: avanti ? 380 : 260, easing: avanti ? CURVA : VIA, fill: avanti ? 'none' : 'forwards' });
  };
  const ripiego = a => { $('vai').hidden = false; $('vai').href = a.url; $('vai').textContent = 'Apri ' + a.nome; };
  let quota = 0, dentroQuota = 0; // dove era arrivato lo scorrimento della casa e del cassetto
  const attesa = $('attesa');
  const casa = si => { if (!si) { quota = scrollY; dentroQuota = fodera.scrollTop; } $('casa').hidden = !si; $('aperta').hidden = si; tiretto.hidden = !si || !aperto; document.body.classList.toggle('dentro', !si); if (si) { scrollTo(0, quota); fodera.scrollTop = dentroQuota; } };
  const trova = id => [...document.querySelectorAll(`#tiretto [data-id="${id}"],#vani [data-id="${id}"],#recenti [data-id="${id}"]`)].find(e => e.offsetParent || e.getClientRects().length);
  const stellina = id => { const si = cari.includes(id); $('stella').setAttribute('aria-pressed', String(si)); $('stella').setAttribute('aria-label', si ? 'Togli dai preferiti' : 'Tieni tra i preferiti'); };
  $('stella').onclick = () => { if (!ora) return; cari = cari.includes(ora) ? cari.filter(x => x !== ora) : [...cari, ora]; scrivi('cassetto-preferiti', cari); stellina(ora); muovi($('stella').firstElementChild, [{ transform: 'scale(.6) rotate(-30deg)' }, { transform: 'scale(1.25)', offset: .55 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); };

  async function apri(id) {
    const a = app.get(id); if (!a || ora === id) return;
    if (ora) stacca(); ora = id; clearTimeout(timer); fumetto(); document.querySelectorAll('dialog.foglio[open]').forEach(d => d.close());
    attesa.getAnimations?.().forEach(x => x.cancel());
    attesa.style.setProperty('--tinta', a.tinta || '#4a3125'); attesa.className = /^#[b-f]/i.test(a.tinta || '') ? 'chiara' : '';
    $('titolo').textContent = a.nome; $('dove').textContent = aperto ? gruppi().find(g => g.id === aperto)?.nome || 'Cassetto' : 'Cassetto'; $('fuori').href = a.url; $('grande').innerHTML = disegno(id); $('dice').textContent = a.dice; $('vai').hidden = true; stellina(id);
    const r = (da || trova(id)?.querySelector('svg'))?.getBoundingClientRect(); attesa.hidden = false; segna(id);
    timer = setTimeout(() => { if (ora === id) ripiego(a); }, 9000); // se tarda, c'è sempre l'altra strada
    await anima(attesa, r, true);
    if (ora !== id) return;
    casa(false); attesa.classList.add('ferma'); $('chiudi').focus({ preventScroll: true });
    await pronto; if (ora !== id) return;
    if (!embed?.render) return ripiego(a);
    const p = document.createElement('div'); p.style.height = '100%'; p.title = a.nome; $('posto').replaceChildren(p);
    const stato = s => { if (ora !== id) return; if (s === 'live') { clearTimeout(timer); attesa.hidden = true; } else if (s === 'fallback' || s === 'blocked') { clearTimeout(timer); attesa.hidden = false; ripiego(a); } };
    try {
      const e = await embed.render(p, { server: 'Artifacts', tool: 'render_artifact', input: { slug: a.url } });
      if (ora !== id) return e.remove();
      dentro = e; e.onStatus?.(x => stato(x?.status ?? x)); stato(e.status);
    } catch { ripiego(a); }
  }
  const stacca = () => { clearTimeout(timer); try { dentro?.remove(); } catch {} dentro = null; $('posto').replaceChildren(); };
  async function chiudi() {
    if (!ora) return; const id = ora; ora = null; da = null; stacca(); disegna(); recenti();
    if (aperto) { const g = gruppi().find(x => x.id === aperto); if (g) { riempi(g); bottone(aperto)?.classList.add('fuori'); } else { aperto = null; giro++; document.body.classList.remove('tirato'); history.replaceState(null, '', '#casa'); } }
    attesa.classList.remove('ferma'); attesa.hidden = false; $('vai').hidden = true; casa(true);
    const meta = trova(id) || bottone(app.get(id).gruppo.id); CASSETTO.tornato?.(id);
    await anima(attesa, (meta?.querySelector('svg') || meta)?.getBoundingClientRect(), false);
    if (ora) return; attesa.hidden = true; attesa.getAnimations?.().forEach(x => x.cancel()); if (!document.querySelector('dialog[open]')) meta?.focus({ preventScroll: true });
  }

  // l'app e il cassetto aperti stanno nell'indirizzo (#sintonia, #c-due), così anche il tasto indietro li chiude
  function segui() {
    const h = location.hash.slice(1); if (app.has(h)) return apri(h);
    const c = h.startsWith('c-') ? h.slice(2) : null; if (ora) { if (c !== aperto) { if (aperto) { aperto = null; giro++; document.body.classList.remove('tirato'); } } chiudi(); }
    if (c && gruppi().some(g => g.id === c)) tira(c); else rimetti();
  }
  addEventListener('hashchange', segui);
  document.addEventListener('click', ev => {
    const i = ev.target.closest('.icona'); if (!i || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    if (!embed?.render) return segna(i.dataset.id); // niente finestra interna: si apre per conto suo
    ev.preventDefault(); da = i.querySelector('svg'); location.hash = i.dataset.id;
  });
  const torna = () => { history.replaceState(null, '', aperto ? '#c-' + aperto : '#casa'); segui(); };
  $('chiudi').onclick = torna;
  addEventListener('keydown', ev => { if (ev.key !== 'Escape' || document.querySelector('dialog[open]')) return; if (ora) torna(); else if (aperto) casaMia(); });

  // ---------- il consiglio del gatto: un gioco al giorno, uguale per tutti ----------
  function fumetto(a) { const f = $('fumetto'); if (!a) { f.hidden = true; return; } f.innerHTML = `<p>Oggi giocherei a</p><a class="icona" href="${a.url}" data-id="${a.id}">${disegno(a.id)}<span>${a.nome}<small>${a.dice}</small></span></a>`; f.hidden = false; sveglia(4000); muovi(f, [{ transform: 'scale(.7)', opacity: 0 }, { transform: 'scale(1.03)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
  const delGiorno = () => { const l = CATALOGO.filter(g => !['utili', 'relax'].includes(g.id)).flatMap(g => g.app), d = new Date(); if (d.getMonth() === 11 && [24, 25, 26].includes(d.getDate()) && app.has('panettone')) return app.get('panettone'); const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); return l[n * 31 % l.length]; };
  $('micio').onclick = ev => { ev.stopPropagation(); $('fumetto').hidden ? fumetto(delGiorno()) : fumetto(); };
  document.addEventListener('click', ev => { if (!$('fumetto').hidden && !ev.target.closest('#fumetto')) fumetto(); });

  return { app, icona, disegno, leggi, scrivi, muovi, sveglia, calmo, segui, tornato: null };
})();
