// I preferiti: si tiene premuta un'icona e prende (o perde) la stellina. La pagina si apre dalla stella in basso, con sotto i giochi già giocati.
{
  const { app, icona, leggi, muovi, foglio } = CASSETTO, STELLA = 'M12 3 14.700 8.800 21 9.500 16.300 13.800 17.600 20 12 16.800 6.400 20 7.700 13.800 3 9.500 9.300 8.800Z';
  let pagina = null, avviso = null;
  const riempi = () => {
    const p = CASSETTO.cari(), d = leggi('cassetto-diario', null)?.app || {}, giocati = [...new Set([...leggi('cassetto-recenti', []), ...Object.keys(d).sort((a, b) => d[b][3].localeCompare(d[a][3]) || d[b][0] - d[a][0]), ...leggi('cassetto-visti', []).toReversed()])].filter(id => app.has(id) && !p.includes(id));
    pagina.querySelector('.corpo').innerHTML = `${p.length ? `<div class="icone">${p.map(id => icona(app.get(id))).join('')}</div>` : `<div class="senza"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STELLA}"/></svg><p>Qui stanno i giochi con la stellina. Per metterla, tieni premuta l’icona di un gioco.</p></div>`}
${giocati.length ? `<h3>Già giocati</h3><p>${p.length ? 'Tieni premuta un’icona per mettere o togliere la stellina.' : 'Puoi cominciare da questi.'}</p><div class="icone">${giocati.map(id => icona(app.get(id))).join('')}</div>` : p.length ? '<p class="nota">Tieni premuta un’icona per mettere o togliere la stellina.</p>' : ''}`;
  };
  document.getElementById('preferiti').onclick = () => { pagina = foglio('preferiti', 'Preferiti', ''); pagina.addEventListener('close', () => { pagina = null; }); riempi(); };

  // ---------- tenere premuto ----------
  let timer = 0, tenuta = null, da = null, mangia = false;
  const lascia = () => { clearTimeout(timer); tenuta?.classList.remove('tenuta'); tenuta = null; };
  function scatta() {
    const i = tenuta, id = i.dataset.id; let r = i.querySelector('svg').getBoundingClientRect(); lascia(); mangia = true; try { navigator.vibrate?.(12); } catch {}
    const si = CASSETTO.stella(id, i); if (pagina) { const c = pagina.querySelector('.corpo'), y = c.scrollTop; riempi(); c.scrollTop = y; if (si) r = pagina.querySelector(`[data-id="${id}"] svg`).getBoundingClientRect(); }
    const casa = pagina || document.body, e = document.createElement('i'); e.className = 'stellona' + (si ? '' : ' via-stella'); e.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STELLA}"/></svg>`; const s = 58, qui = pagina?.getBoundingClientRect() || { left: 0, top: 0 }; e.style.left = r.left + r.width / 2 - s / 2 - qui.left + 'px'; e.style.top = r.top + r.height / 2 - s / 2 - qui.top + 'px'; casa.append(e);
    (si ? muovi(e, [{ transform: 'scale(.3) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1.2) rotate(6deg)', opacity: 1, offset: .35 }, { transform: 'scale(1)', opacity: 1, offset: .55 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { transform: 'scale(.8)', opacity: 0 }], { duration: 850, easing: 'ease-out' }) : muovi(e, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'translateY(34px) rotate(50deg) scale(.6)', opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.5,0,.8,.4)' })).then(() => e.remove());
    avviso?.remove(); avviso = document.createElement('div'); const a = avviso; a.className = 'avvisino'; a.setAttribute('role', 'status'); casa.append(a); a.textContent = si ? `${app.get(id).nome}: stellina messa` : `${app.get(id).nome}: stellina tolta`; muovi(a, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' }); setTimeout(() => a.remove(), 2200);
    if (si) muovi(document.querySelector('#preferiti svg'), [{ transform: 'none' }, { transform: 'scale(1.35) rotate(12deg)', offset: .4 }, { transform: 'none' }], { duration: 360, delay: 250, easing: 'ease-out' });
  }
  document.addEventListener('pointerdown', ev => { lascia(); mangia = false; const i = ev.target.closest('.icona[data-id]'); if (!i || !ev.isPrimary || ev.button) return; tenuta = i; da = [ev.clientX, ev.clientY]; i.classList.add('tenuta'); timer = setTimeout(scatta, 480); });
  document.addEventListener('pointermove', ev => { if (tenuta && Math.hypot(ev.clientX - da[0], ev.clientY - da[1]) > 9) lascia(); });
  ['pointerup', 'pointercancel', 'scroll'].forEach(t => document.addEventListener(t, lascia, true));
  document.addEventListener('contextmenu', ev => { if (ev.target.closest('.icona[data-id]') && (tenuta || mangia)) ev.preventDefault(); }); // niente menu del telefono sopra la stellina
  document.addEventListener('dragstart', ev => { if (ev.target.closest?.('.icona')) ev.preventDefault(); });
  document.addEventListener('click', ev => { if (mangia) { ev.preventDefault(); ev.stopImmediatePropagation(); } mangia = false; }, true); // il dito che si alza non apre il gioco
}
