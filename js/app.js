// Il Cassetto: disegna gli scomparti e apre le app qui dentro. L'elenco sta in catalogo.js, i disegni in icone.js.
{
  const $ = i => document.getElementById(i), app = new Map(CATALOGO.flatMap(g => g.app.map(a => [a.id, a])));
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const leggi = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
  const scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const disegno = id => `<svg viewBox="0 0 120 120" aria-hidden="true">${ICONE[id] || ICONE._nuova}</svg>`;
  const icona = a => `<a class="icona" href="${a.url}" data-id="${a.id}" title="${a.dice}">${disegno(a.id)}<span>${a.corto || a.nome}${a.come ? ` <small>(${a.come})</small>` : ""}</span></a>`;

  // gli scomparti: quelli con più di tre app prendono tutta la larghezza
  $('vani').innerHTML = CATALOGO.filter(g => g.app.length).map(g => `<section class="vano${g.app.length > 3 ? ' largo' : ''}"><h2>${g.nome}</h2><div class="icone">${g.app.map(icona).join('')}</div></section>`).join('');
  const corti = [...document.querySelectorAll('.vano:not(.largo)')]; // l'ultimo spaiato si allarga, così non resta un buco
  if (corti.length % 2) corti.at(-1).classList.add('largo');
  $('micio').innerHTML = `<path d="M124 62C152 66 150 42 132 46" fill="none" stroke="#e58f42" stroke-width="11" stroke-linecap="round"/><path d="M30 72C26 40 58 22 92 26C124 30 136 50 132 72Z" fill="#e58f42"/><path d="M96 26C124 31 136 50 132 72H100C116 60 114 38 96 26Z" fill="#bf6a28" opacity=".4"/><path d="M78 26 81 38M92 26 94 39M106 30 105 42" stroke="#bf6a28" stroke-width="4" stroke-linecap="round"/><path d="M56 72C58 62 76 62 78 72Z" fill="#f8e2c8"/><g transform="translate(40 49)">${/<g transform="translate\(60 66\)[^>]*>([\s\S]*)<\/g>$/.exec(ICONE._nuova.trim())[1]}</g>`;

  const recenti = () => { $('recenti').innerHTML = leggi('cassetto-recenti', []).filter(id => app.has(id)).slice(0, 4).map(id => icona(app.get(id))).join(''); };
  recenti();

  // Le app si aprono qui dentro quando il visore lo permette; altrimenti l'icona resta un normale collegamento.
  let embed = null, ora = null, dentro = null, da = null, timer = 0;
  const pronto = (async () => { try { embed = await FINESTRA('embed'); } catch {} })();
  const segna = id => { scrivi('cassetto-recenti', [id, ...leggi('cassetto-recenti', []).filter(x => x !== id)].slice(0, 4)); };

  const anima = (el, r, avanti) => { // dall'icona a tutto schermo, e ritorno
    if (calmo || document.hidden || !r || !el.animate) return Promise.resolve();
    const piccolo = { transform: `translate(${r.left}px,${r.top}px) scale(${r.width / innerWidth},${r.height / innerHeight})`, borderRadius: '90px', opacity: .5 }, pieno = { transform: 'none', borderRadius: '0', opacity: 1 };
    const moto = el.animate(avanti ? [piccolo, pieno] : [pieno, piccolo], { duration: avanti ? 380 : 260, easing: avanti ? 'cubic-bezier(.3,.7,.2,1)' : 'cubic-bezier(.5,0,.8,.4)', fill: avanti ? 'none' : 'forwards' });
    return Promise.race([moto.finished.catch(() => {}), new Promise(f => setTimeout(() => { if (moto.playState === 'running') moto.finish(); f(); }, 480))]); // se la pagina è in secondo piano il movimento si ferma: non aspettarlo
  };
  const ripiego = a => { $('vai').hidden = false; $('vai').href = a.url; $('vai').textContent = 'Apri ' + a.nome; };

  let quota = 0; // dove era arrivato lo scorrimento della casa
  const attesa = $('attesa');
  const casa = si => { if (!si) quota = scrollY; $('casa').hidden = !si; $('aperta').hidden = si; document.body.classList.toggle('dentro', !si); if (si) scrollTo(0, quota); };

  async function apri(id) {
    const a = app.get(id); if (!a || ora === id) return;
    if (ora) stacca(); ora = id; clearTimeout(timer);
    attesa.getAnimations?.().forEach(x => x.cancel());
    attesa.style.setProperty('--tinta', a.tinta || '#4a3125'); attesa.className = /^#[b-f]/i.test(a.tinta || '') ? 'chiara' : '';
    $('titolo').textContent = a.nome; $('fuori').href = a.url; $('grande').innerHTML = disegno(id); $('dice').textContent = a.dice; $('vai').hidden = true;
    da ||= document.querySelector(`#vani [data-id="${id}"] svg`);
    const r = da?.getBoundingClientRect(); attesa.hidden = false; segna(id);
    timer = setTimeout(() => { if (ora === id) ripiego(a); }, 9000); // se tarda, c'è sempre l'altra strada
    await anima(attesa, r?.width ? r : null, true);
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
    if (!ora) return; const id = ora; ora = null; stacca();
    attesa.classList.remove('ferma'); attesa.hidden = false; $('vai').hidden = true; casa(true); recenti();
    const meta = document.querySelector(`#vani [data-id="${id}"]`); da = null;
    await anima(attesa, meta?.querySelector('svg').getBoundingClientRect(), false);
    if (ora) return; attesa.hidden = true; attesa.getAnimations?.().forEach(x => x.cancel()); meta?.focus({ preventScroll: true });
  }

  // l'app aperta sta nell'indirizzo (#sintonia), così anche il tasto indietro la chiude
  const segui = () => { const id = location.hash.slice(1); app.has(id) ? apri(id) : chiudi(); };
  addEventListener('hashchange', segui);
  $('casa').addEventListener('click', ev => {
    const i = ev.target.closest('.icona'); if (!i || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    if (!embed?.render) return segna(i.dataset.id); // niente finestra interna: si apre per conto suo
    ev.preventDefault(); da = i.querySelector('svg'); location.hash = i.dataset.id;
  });
  const torna = () => { history.replaceState(null, '', '#casa'); chiudi(); };
  $('chiudi').onclick = torna;
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && ora) torna(); });
  segui();

}
