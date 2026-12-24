// Scena a strati: tutte le immagini vivono nello stesso spazio di 1300x1250 punti (misure.js), poi si scala tutto insieme
const Scena = (() => {
  let q, W = 1300, FOTO = 9, apertura = 0, anim = 0;
  const st = m => `left:${m[0]}px;top:${m[1]}px;width:${m[2]}px;height:${m[3]}px`;
  const im = (n, cl = '', m = MISURE[n]) => `<img class="${cl}" src="img/${n}.webp" alt="" style="${st(m)}" data-n="${n}">`;
  function monta(el) {
    el.innerHTML = `<div id="quadro"><div class="fuori">${['monti', 'porto', 'dune', 'bosco'].map(p => `<img src="img/p_${p}.webp" alt="" data-p="${p}">`).join('')}<i class="neve"></i></div>${im('stanza')}<img class="sopra" src="img/stanza.webp" alt=""><div class="uomo">${['neutro', 'sospetto', 'severo', 'contento'].map(f => im('dog_' + f)).join('')}</div>
      <div class="valigia">${Array.from({ length: FOTO }, (_, i) => im('val' + i)).join('')}</div><div class="cane"><img src="img/cane_calmo.webp" alt="" data-c="calmo"><img src="img/cane_ringhia.webp" alt="" data-c="ringhia"></div><div class="cose"></div><div class="nuvola" hidden></div></div>
      <div id="piano" hidden><div class="aperta"><img src="img/alto.webp" alt=""><div class="posti">${'<div></div>'.repeat(4)}</div></div></div><div id="timbro" hidden></div>`;
    q = $('#quadro', el); new ResizeObserver(scala).observe(el); foto(0); uomo('neutro');
  }
  function scala() { const w = scenaEl.clientWidth, h = scenaEl.clientHeight; if (!w || !h) return; let s = Math.max(w / W, Math.min(w / 640, h / 965)), y = h - 945 * s; if (y > 200 * s) { s = h / 1145; y = h - 945 * s; } q.style.transform = `translate(${(w - W * s) / 2}px,${y}px) scale(${s})`; }
  const foto = i => { apertura = i; $$('.valigia img', q).forEach((e, k) => e.style.opacity = +(k === i)); };
  const uomo = f => $$('.uomo img', q).forEach(e => e.style.opacity = +(e.dataset.n === 'dog_' + f));
  const luogo = p => $$('.fuori img', q).forEach(e => e.style.opacity = +(e.dataset.p === p)) || q.classList.toggle('nevica', p === 'monti');
  function apri(su, ms = 420) { cancelAnimationFrame(anim); if (FERMO) return foto(su ? FOTO - 1 : 0), Promise.resolve(); return new Promise(ok => { const t0 = performance.now(), da = apertura, a = su ? FOTO - 1 : 0; (function f(t) { let k = Math.min(1, (t - t0) / ms); k = 1 - (1 - k) ** 3; foto(Math.round(da + (a - da) * k)); k < 1 ? anim = requestAnimationFrame(f) : ok(); })(t0); }); }
  const cane = f => { const c = $('.cane', q); if (!f) { c.classList.remove('su'); return; } $$('img', c).forEach(e => e.style.opacity = +(e.dataset.c === f)); c.classList.add('su'); };
  function cose(lista, vietati = [], subito) { const c = $('.cose', q), n = lista.length; c.innerHTML = lista.map((o, i) => `<div style="left:${650 + (i - (n - 1) / 2) * 172 - 95}px"><img src="img/${o}.webp" alt="">${vietati.includes(o) ? '<b>Vietato</b>' : ''}</div>`).join('');
    if (!subito) [...c.children].forEach((e, i) => { muovi(e, [{ transform: `translate(${(-(i - (n - 1) / 2) * 120)}px,300px) scale(.2)`, opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'none', opacity: 1 }], 520, MOLLA, i * 110); const b = $('b', e); b && muovi(b, [{ transform: 'rotate(-14deg) scale(2.6)', opacity: 0 }, { transform: 'rotate(-14deg) scale(1)', opacity: 1 }], 200, 'cubic-bezier(.5,0,.9,.5)', 620 + i * 110); }); }
  const nuvola = h => { const n = $('.nuvola', q); n.hidden = !h; if (h) { n.innerHTML = h; muovi(n, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], 280, MOLLA); } };
  function timbro(t, cl) { const e = $('#timbro'); e.hidden = !t; if (!t) return; e.className = cl; e.textContent = t; muovi(e, [{ transform: 'translate(-50%,-50%) rotate(-9deg) scale(3)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-9deg) scale(1)', opacity: 1 }], 210, 'cubic-bezier(.6,0,.9,.4)').finished.then(() => { scuoti($('#app'), 5); S_.colpo(); setTimeout(() => e.isConnected && muovi(e, [{ opacity: 1, transform: 'translate(-50%,-50%) rotate(-9deg)' }, { opacity: 0, transform: 'translate(-50%,-70%) rotate(-9deg)' }], 260, SU, 600), 0); }).catch(() => {}); }
  function piano(su, dentro) { $('#piano').hidden = !su; if (su) posti(dentro); }
  function posti(d, nuovo) { $$('.posti div').forEach((e, i) => { const o = d[i]; if (e.dataset.o === (o || '')) return; e.dataset.o = o || ''; e.innerHTML = o ? `<img src="img/${o}.webp" alt="">` : ''; if (o && o === nuovo) muovi(e.firstChild, [{ transform: 'translateY(130%) scale(1.3)' }, { transform: 'translateY(-14%) scale(1.08)', offset: .6 }, { transform: 'none' }], 340); }); }
  const scossa = () => muovi($('.valigia', q), [0, -1, 1, -.9, .8, -.5, .3, 0].map(v => ({ transform: `translate(${v * 26}px,${-Math.abs(v) * 14}px) rotate(${v * 2.4}deg)` })), 620, 'linear');
  const entra = () => muovi($('.valigia', q), [{ transform: 'translateX(-900px)' }, { transform: 'translateX(24px)', offset: .75 }, { transform: 'none' }], 520);
  const esce = () => muovi($('.valigia', q), [{ transform: 'none' }, { transform: 'translateX(1000px)' }], 420, 'cubic-bezier(.5,0,.8,.4)');
  const ferma = () => $$('.valigia,.valigia *', q).concat($('.valigia', q)).forEach(e => e.getAnimations().forEach(a => a.cancel()));
  return { monta, uomo, luogo, apri, foto, cane, cose, nuvola, timbro, piano, posti, scossa, entra, esce, ferma, scala };
})();
