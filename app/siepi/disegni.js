// Il giardino: un disegno solo che resta in pagina; il gioco muove gatti e siepi.
const Giardino = (() => {
  const T = 44, G = 11, PASSO = T + G, M = 12; // pietra, erba tra le pietre, bordo
  let n = 7, el, tocco = () => {};
  const c0 = i => M + i * PASSO, cc = i => c0(i) + T / 2; // inizio e centro di una pietra
  const gatto = k => { const [pelo, scuro, muso, occhi] = k ? ['#37353d', '#5b5863', '#8b8791', '#e4cf74'] : ['#df8b40', '#b4652a', '#f7dfc4', '#2b1a12'];
    return `<ellipse cx="0" cy="19" rx="15" ry="4" fill="#26301f" opacity=".32"/><path d="M11 15C20 16 20 6 16 3" fill="none" stroke="${pelo}" stroke-width="4.500" stroke-linecap="round"/><path d="M-12 18C-13 6-7-1 0-1S13 6 12 18Q0 21-12 18Z" fill="${pelo}"/><path d="M-5 18.500V11M5 18.500V11" stroke="${scuro}" stroke-width="1.300" stroke-linecap="round"/><path d="M-5 5Q0 9 5 5Q4 14 0 15-4 14-5 5Z" fill="${muso}"/>
<g class="gt"><path d="M-14-11-14.500-22Q-9-20-5-17ZM14-11 14.500-22Q9-20 5-17Z" fill="${pelo}"/><path d="M-12.500-16-12.500-19Q-10-18-8-16.500ZM12.500-16 12.500-19Q10-18 8-16.500Z" fill="#a8604a"/><ellipse cx="0" cy="-8" rx="15" ry="11.500" fill="${pelo}"/><path d="M-3-18.500-2.500-15M0-19V-14.500M3-18.500 2.500-15" stroke="${scuro}" stroke-width="1.500" stroke-linecap="round"/><path d="M0-7Q5-6 5-3 3 1 0 1T-5-3Q-5-6 0-7Z" fill="${muso}"/><path d="M-1.600-6H1.600L0-4.200Z" fill="#6b3429"/><path d="M-2-2.500Q-1-1.500 0-3 1-1.500 2-2.500" stroke="#6b3429" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="-7.500" cy="-9" r="2.500" fill="${occhi}"/><circle cx="7.500" cy="-9" r="2.500" fill="${occhi}"/>${k ? '<ellipse cx="-7.500" cy="-9" rx=".9" ry="2" fill="#1c1a20"/><ellipse cx="7.500" cy="-9" rx=".9" ry="2" fill="#1c1a20"/>' : '<circle cx="-8.200" cy="-9.800" r=".8" fill="#fff"/><circle cx="6.800" cy="-9.800" r=".8" fill="#fff"/>'}</g>`; };
  // una siepe disegnata in orizzontale, centrata in 0,0; i fiori dicono chi l'ha piantata
  function siepe(k) {
    const l = T * 2 + G, x0 = -l / 2, pp = Array.from({ length: 10 }, (_, i) => x0 + 6 + i * (l - 12) / 9);
    const fiore = k ? '#f1ece4' : '#e2855a';
    return `<rect x="${x0}" y="-3" width="${l}" height="13" rx="6.500" fill="#222c1c" opacity=".35"/><rect x="${x0}" y="-9" width="${l}" height="17" rx="8" fill="#3f5a3c"/>${pp.map((x, i) => `<circle cx="${x}" cy="${i % 2 ? -5.500 : -4}" r="5.600" fill="#587552"/>`).join('')}${pp.map((x, i) => `<path d="M${x - 2.500} ${i % 2 ? -7 : -5.500}q2.500-2.500 5 0" stroke="#7d9a70" stroke-width="1.300" fill="none" stroke-linecap="round"/>`).join('')}${(k < 0 ? [] : [1, 4, 7]).map(i => `<g transform="translate(${pp[i] + 3} ${i === 4 ? 2 : -2})"><circle r="2.900" fill="${fiore}"/><circle r="1" fill="#f3cf6b"/></g>`).join('')}`;
  }
  const dove = w => { const x = c0(w.c) + T + G / 2, y = c0(w.r) + T + G / 2; return `translate(${x}px,${y}px) rotate(${w.o === 'v' ? 90 : 0}deg)`; };
  function monta(e, f) { el = e; tocco = f; let giu = false; // il dito dice pietra e incrocio più vicini
    const punto = ev => { const s = el.querySelector('svg'), q = s.getBoundingClientRect(), L = lato(), x = (ev.clientX - q.left) / q.width * L, y = (ev.clientY - q.top) / q.height * L, lim = (v, m) => Math.max(0, Math.min(m, v));
      return { r: lim(Math.floor((y - M + G / 2) / PASSO), n - 1), c: lim(Math.floor((x - M + G / 2) / PASSO), n - 1), wr: lim(Math.round((y - M - T - G / 2) / PASSO), n - 2), wc: lim(Math.round((x - M - T - G / 2) / PASSO), n - 2) }; };
    el.addEventListener('pointerdown', ev => { if (!ev.isPrimary) return; giu = true; try { el.setPointerCapture(ev.pointerId); } catch {} tocco('giu', punto(ev)); });
    el.addEventListener('pointermove', ev => giu && ev.isPrimary && tocco('muovi', punto(ev)));
    el.addEventListener('pointerup', ev => { if (giu) tocco('su', punto(ev)); giu = false; });
    el.addEventListener('pointercancel', () => giu = false);
  }
  const lato = () => M * 2 + n * T + (n - 1) * G;
  function campo(k) { n = k; const L = lato(); let p = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const v = (r * 7 + c * 5) % 4; p += `<rect x="${c0(c)}" y="${c0(r) + 2}" width="${T}" height="${T}" rx="7" fill="#5d6b4c" opacity=".5"/><rect class="pietra" id="p${r}-${c}" x="${c0(c)}" y="${c0(r)}" width="${T}" height="${T}" rx="7" fill="${r === 0 ? '#e9c7a2' : r === n - 1 ? '#bdb9c4' : ['#dfd9c9', '#dad3c2', '#e3ddce', '#d7d1c1'][v]}"/>`; }
    const ciuffi = Array.from({ length: 26 }, (_, i) => { const a = (i * 5 + 2) % (n - 1), b = (i * 3 + 1) % n, x = c0(a) + T + G / 2, y = c0(b) + 8 + (i * 13) % 28; return i % 2 ? `M${x - 2} ${y}l1 4 1-5 1 5 1-3` : `M${y - 2} ${x}l1 3 1-5 1 5 1-3`; }).join('');
    el.innerHTML = `<svg viewBox="0 0 ${L} ${L}" role="group" aria-label="Giardino"><rect width="${L}" height="${L}" rx="16" fill="#8f9f76"/><rect x="3" y="3" width="${L - 6}" height="${L - 6}" rx="14" fill="none" stroke="#a9b78e" stroke-width="2"/>${p}<path d="${ciuffi}" stroke="#6f8058" stroke-width="1.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g id="passi"></g><g id="siepi"></g><g id="prova"></g><g id="g1" class="gatto">${gatto(1)}</g><g id="g0" class="gatto">${gatto(0)}</g></svg>`; }
  const metti = (i, [r, c]) => el.querySelector('#g' + i).style.transform = `translate(${cc(c)}px,${cc(r) + 1}px)`;
  function siepi(w) { // ogni siepe ha il suo numero: quelle nuove crescono, quelle tolte svaniscono
    const box = el.querySelector('#siepi'), ci = new Set(w.map(s => 'w' + s.id));
    for (const e of [...box.children]) if (!ci.has(e.id) && !e.classList.contains('via')) { e.classList.add('via'); e.removeAttribute('id'); setTimeout(() => e.remove(), 520); }
    for (const s of w) { let e = box.querySelector('#w' + s.id); if (!e) { box.insertAdjacentHTML('beforeend', `<g id="w${s.id}" style="transform:${dove(s)}"><g class="cresce">${siepe(s.i)}</g></g>`); e = box.lastChild; } e.classList.toggle('secca', s.v != null && s.v <= 2); } }
  function passi(a, k) { el.querySelector('#passi').innerHTML = a.map(([r, c]) => `<g data-p="${r}-${c}"><rect x="${c0(c) + 1.500}" y="${c0(r) + 1.500}" width="${T - 3}" height="${T - 3}" rx="6" fill="#fffaf0" stroke="${k ? '#37353d' : '#c8702c'}" stroke-width="3"/><circle cx="${cc(c)}" cy="${cc(r)}" r="5" fill="${k ? '#37353d' : '#c8702c'}"/></g>`).join(''); }
  function prova(w, ok, i) { const p = el.querySelector('#prova'); if (!w) return p.innerHTML = ''; if (!p.firstChild || p.dataset.i != i) { p.innerHTML = `<g class="ombra"><rect class="no" x="-53" y="-13" width="106" height="26" rx="11"/>${siepe(i)}</g>`; p.dataset.i = i; } const g = p.firstChild; g.style.transform = dove(w); g.classList.toggle('vietata', !ok); }
  function petali(k) { // festa: petali che scendono sul giardino
    const L = lato(), col = k ? ['#f1ece4', '#d8d2df', '#bdb5cc'] : ['#e2855a', '#f3cf6b', '#f6d9bf'];
    el.querySelector('svg').insertAdjacentHTML('beforeend', `<g class="petali">${Array.from({ length: 26 }, (_, i) => `<g style="--x:${(i * 137) % L}px;--g:${(i * 53) % 60 - 30}px;--r:${(i * 97) % 360 + 200}deg;--h:${L + 20}px;animation-delay:${(i * 71) % 900}ms"><path d="M0-6C5-3 5 4 0 7-5 4-5-3 0-6Z" fill="${col[i % 3]}"/></g>`).join('')}</g>`);
    setTimeout(() => el.querySelector('.petali')?.remove(), 4200); }
  const icona = k => `<svg viewBox="-20 -25 41 47" aria-hidden="true">${gatto(k)}</svg>`;
  return { monta, campo, metti, siepi, passi, prova, petali, icona, get n() { return n; } };
})();
