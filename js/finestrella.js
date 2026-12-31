// La finestrella: toccando un gioco si allunga dalla sua icona, dice che tipo di gioco è e poi si gioca. Le app utili si aprono subito.
// Il testo sta nel catalogo (campo testo); preferiti.js si carica prima, così tenere premuto non la apre.
{
  const { app, disegno, muovi, calmo } = CASSETTO, d = document.createElement('dialog'), LARGA = 348, BORDO = 14, ORLO = 16;
  d.className = 'finestrella'; d.setAttribute('aria-labelledby', 'fin-nome'); d.tabIndex = -1; document.body.append(d);
  let da = null, via = false;
  const taglio = (r, c, k) => `inset(${r.top - c.top}px ${c.right - r.right}px ${c.bottom - r.bottom}px ${r.left - c.left}px round ${k}px)`;
  const TUTTA = 'inset(-40px -40px -40px -40px round 22px)'; // col margine per l'ombra
  const libera = () => { if (da) da.style.visibility = ''; da = null; };
  function apri(i) {
    const a = app.get(i.dataset.id), da0 = i.querySelector('svg'), r = da0.getBoundingClientRect(), W = innerWidth, H = innerHeight, sport = a.gruppo.id === 'sport';
    libera(); da = da0; via = false; d.classList.remove('esce'); d.getAnimations({ subtree: true }).forEach(x => x.cancel());
    const destra = r.left + r.width / 2 > W / 2 + 1; d.dataset.lato = destra ? 'destra' : 'sinistra';
    d.innerHTML = `<div class="capo">${disegno(a.id)}<div><h2 id="fin-nome">${a.nome}</h2>${a.come ? `<p class="come">${sport ? '' : 'Tipo '}${a.come}</p>` : ''}</div></div><p class="testo">${a.testo || a.dice + '.'}</p><div class="tasti"><a class="gioca" href="${a.url}" data-id="${a.id}">${a.gruppo.id === 'relax' ? 'Apri' : 'Gioca'}</a><button type="button" class="chiude-fin">Chiudi</button></div>`;
    d.style.width = Math.min(LARGA, W - BORDO * 2) + 'px'; d.style.left = d.style.top = '0'; d.showModal();
    // l'icona della finestrella si posa su quella toccata, finché lo schermo lo permette
    const w = d.offsetWidth, h = d.offsetHeight, s = d.querySelector('svg'), largo = s.offsetWidth || s.getBoundingClientRect().width, scarto = (largo - r.width) / 2, stretto = (v, m) => Math.max(BORDO, Math.min(v, m - BORDO));
    const x = stretto(destra ? r.right + scarto + ORLO - w : r.left - scarto - ORLO, W - w), y = stretto(r.top - scarto - ORLO, H - h);
    d.style.left = x + 'px'; d.style.top = y + 'px'; d.scrollTop = 0;
    d.focus({ preventScroll: true }); da.style.visibility = 'hidden';
    if (calmo) return;
    const c = d.getBoundingClientRect(), t = s.getBoundingClientRect(), t0 = 420;
    // prima si allunga di lato, all'altezza dell'icona, poi scende
    const riga = { left: c.left, right: c.right, top: t.top - ORLO, bottom: t.bottom + ORLO };
    muovi(d, [{ clipPath: taglio(r, c, r.width * .23), easing: 'cubic-bezier(.3,0,.3,1)' }, { clipPath: taglio(riga, c, 22), offset: .48, easing: 'cubic-bezier(.2,.7,.2,1)' }, { clipPath: TUTTA }], { duration: t0 });
    muovi(s, [{ transformOrigin: '0 0', transform: `translate(${r.left - t.left}px,${r.top - t.top}px) scale(${r.width / t.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3,0,.2,1)' });
    [...d.querySelectorAll('.capo div,.testo,.tasti')].forEach((e, k) => muovi(e, [{ opacity: 0, transform: k ? 'translateY(-10px)' : `translateX(${destra ? 14 : -14}px)` }, { opacity: 1, transform: 'none' }], { duration: 220, delay: 110 + k * 70, easing: 'ease-out', fill: 'backwards' }));
  }
  async function chiudi() {
    if (!d.open || via) return; via = true; d.classList.add('esce'); const mio = da;
    if (!calmo && mio?.isConnected) {
      const r = mio.getBoundingClientRect(), c = d.getBoundingClientRect(), s = d.querySelector('svg'), t = s.getBoundingClientRect(), o = { duration: 230, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'forwards' };
      d.querySelectorAll('.capo div,.testo,.tasti').forEach(e => muovi(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 100, fill: 'forwards' }));
      muovi(s, [{ transformOrigin: '0 0', transform: 'none' }, { transformOrigin: '0 0', transform: `translate(${r.left - t.left}px,${r.top - t.top}px) scale(${r.width / t.width})` }], o);
      await muovi(d, [{ clipPath: 'inset(0px 0px 0px 0px round 22px)' }, { clipPath: taglio(r, c, r.width * .23) }], o);
    }
    if (d.open && da === mio) d.close();
  }
  d.addEventListener('close', () => { if (!d.open) libera(); });
  d.addEventListener('cancel', ev => { ev.preventDefault(); chiudi(); });
  d.addEventListener('click', ev => { if (ev.target === d || ev.target.closest('.chiude-fin')) chiudi(); else if (ev.target.closest('.gioca')) setTimeout(() => { if (d.open) d.close(); }, 500); }); // di solito la chiude app.js, che prima misura l'icona
  addEventListener('hashchange', () => { if (d.open) d.close(); });
  let largo0 = innerWidth; addEventListener('resize', () => { if (innerWidth !== largo0) { largo0 = innerWidth; if (d.open) d.close(); } });
  document.addEventListener('click', ev => {
    const i = ev.target.closest('.icona[data-id]:not(.grosso)'); if (!i || ev.metaKey || ev.ctrlKey || ev.shiftKey || app.get(i.dataset.id)?.gruppo.id === 'utili') return;
    ev.preventDefault(); ev.stopPropagation(); apri(i);
  }, true);
}
