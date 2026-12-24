// La Forchetta di Claude: la mappa dell'Abruzzo, con i 305 comuni veri.
(function (G) {
'use strict';
const { D, M, A } = G, { el, ci, re, pa, li, g } = A._; const Ma = {}; G.MAPPA = Ma; let svg, cont, V, vb = { x: 0, y: 0, w: 1000, h: 930 }, scelto = null, suTocco = () => {};
const AB = (G.ABRUZZO || window.ABRUZZO), EV = ['Pescara', 'Montesilvano', 'Sulmona', 'Villalago'], CITTA = ["L'Aquila", 'Teramo', 'Chieti', 'Avezzano', 'Vasto', 'Lanciano', 'Giulianova', 'Ortona', 'Scanno', 'Roccaraso', 'Pescasseroli', 'Atri', 'Popoli Terme', 'Navelli', 'Castelli', 'Guardiagrele'];
const POS = { 'Montesilvano': [-9, -3, 'end'], 'Pescara': [16, 5, 'start'], 'Villalago': [-13, 5, 'end'], 'Sulmona': [13, 5, 'start'], 'Scanno': [-10, 16, 'end'], 'Chieti': [9, 15, 'start'], 'Giulianova': [10, 3, 'start'], 'Vasto': [10, -6, 'start'], 'Ortona': [11, -2, 'start'], 'Roccaraso': [9, 15, 'start'], 'Francavilla al Mare': [10, -5, 'start'], 'San Giovanni Teatino': [-9, 13, 'end'] };
const tinta = c => { const f = M.fascia(c[1]), r = M.seme(c[0])(); return f === 'costa' ? A.mix('#F2D79B', '#EBC987', r) : f === 'montagna' ? A.mix('#B3B184', '#A2A679', r) : A.mix('#D3CB8C', '#C5C07F', r); };
const monte = (x, y, k, n) => g(pa('M-46,14 L-20,-18 L-8,-6 L10,-34 L30,-4 L38,-12 L56,14Z', '#7F8F87') + pa('M10,-34 L56,14 L20,14 L14,-10Z', '#6C7D77') + pa('M10,-34 L0,-18 L7,-20 L12,-14 L17,-21 L22,-17Z M-20,-18 L-27,-9 L-20,-11 L-14,-8Z', '#FBF5E6') + (n ? `<text x="6" y="29" class="m-monte">${n}</text>` : ''), `translate(${x},${y}) scale(${k})`, 'class="m-m"');
Ma.monta = (c, f) => {
  cont = c; suTocco = f; const L = AB.luoghi;
  c.innerHTML = `<svg id="carta" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Mappa dell’Abruzzo"><defs><linearGradient id="mare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9CCBC5"/><stop offset="1" stop-color="#5E9FA1"/></linearGradient></defs>
  <rect x="-1500" y="-1500" width="4000" height="4000" fill="#E4D4B0"/>
  <path d="M${AB.costa} L1130,700 L1400,860 L2500,1100 L2500,-1500 L300,-1500 L440,-260 L470,-80Z" fill="url(#mare)"/><path d="M470,-80 L${AB.costa} L1130,700 L1400,860" fill="none" stroke="#C9E3DA" stroke-width="9" opacity=".7"/>
  <g class="m-onde">${[[700, 90], [840, 210], [930, 340], [780, 250], [900, 110], [1060, 460], [1010, 240], [640, 30], [1150, 330], [1120, 600], [1240, 480]].map(([x, y]) => li(`M${x},${y} q9,-7 18,0 t18,0`, '#D8ECE4', 3.500)).join('')}</g>
  <text class="m-mare" transform="translate(850,190) rotate(48)">Mare Adriatico</text>${[['Marche', 330, 40], ['Lazio', 20, 650], ['Molise', 800, 850]].map(([n, x, y]) => `<text class="m-reg" x="${x}" y="${y}">${n}</text>`).join('')}
  <path d="M${AB.contorno}Z" fill="#8C7B52" opacity=".35" transform="translate(5,8)"/>
  <g id="m-com">${AB.comuni.map((c, i) => `<path d="${c[6]}" fill="${tinta(c)}" data-i="${i}"/>`).join('')}</g><path d="M${AB.contorno}Z" fill="none" stroke="#FFF8E8" stroke-width="3" stroke-linejoin="round" pointer-events="none"/>
  <g pointer-events="none">${monte(L.gransasso[0], L.gransasso[1], 1.05, 'Gran Sasso')}${monte(L.maiella[0], L.maiella[1], .95, 'Maiella')}${monte(L.sirente[0], L.sirente[1] - 6, .7, 'Sirente')}${monte(L.velino[0] + 4, L.velino[1] - 4, .75, 'Velino')}${monte(400, 850, .62, 'Monti Marsicani')}
  ${el(L.campotosto[0], L.campotosto[1], 13, 6, '#6FA9AE')}${pa(`M${L.scanno[0] - 9},${L.scanno[1] + 1} q-3,-9 5,-8 q4,1 4,4 q1,-4 5,-4 q8,0 5,8 l-10,9Z`, '#5E9FA9')}</g><path id="m-sel" fill="none" stroke="#8A3B4A" stroke-width="4" stroke-linejoin="round" pointer-events="none"/><g id="m-nomi" pointer-events="none"></g><g id="m-miei"></g></svg>`;
  svg = c.firstChild; V = { nomi: svg.querySelector('#m-nomi'), miei: svg.querySelector('#m-miei'), sel: svg.querySelector('#m-sel') };
  new ResizeObserver(() => adatta(false)).observe(c); adatta(true); gesti();
};
const asp = () => { const r = cont.getBoundingClientRect(); return r.width / Math.max(1, r.height) || 1; };
function adatta(tutto) { const a = asp(); if (!isFinite(a) || !cont.clientWidth) return; if (tutto) { let h = 1010, w = h * a; if (w < 1060) { w = 1060; h = w / a; } vb = { x: 500 - w / 2 + (a > 1.2 ? 60 : 0), y: 465 - h / 2, w, h }; } else { const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2; vb.h = vb.w / a; if (vb.h > 1900) { vb.h = 1900; vb.w = vb.h * a; } vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; } mostra(); }
Ma.tutto = () => anima({ ...intero() }); const intero = () => { const a = asp(); let h = 1010, w = h * a; if (w < 1060) { w = 1060; h = w / a; } return { x: 500 - w / 2, y: 465 - h / 2, w, h }; };
let ulk = 0;
function mostra() { if (!cont.clientWidth) return; svg.setAttribute('viewBox', [vb.x, vb.y, vb.w, vb.h].map(n => n.toFixed(1)).join(' ')); const px = cont.clientWidth / vb.w, k = Math.round(Math.log2(Math.max(.2, px)) * 3); if (k !== ulk) { ulk = k; nomi(px); } }
function nomi(px = cont.clientWidth / vb.w) {
  if (!px) return;
  const s = 1 / px; svg.style.setProperty('--s', s); const lista = AB.comuni.filter(c => EV.includes(c[1]) || (px > .62 ? CITTA.includes(c[1]) : ["L'Aquila", 'Teramo', 'Chieti', 'Vasto', 'Avezzano'].includes(c[1])) || (px > 1.5 && c[3] > 6000) || px > 2.6 || c[1] === scelto);
  V.nomi.innerHTML = lista.map(c => { const e = EV.includes(c[1]), p = POS[c[1]] || [0, -9, 'middle'], sc = e ? 17 : px > 2.6 && c[3] < 3000 ? 13 : 14; return `<g transform="translate(${c[4]},${c[5]}) scale(${s})">${ci(0, 0, e ? 6.500 : 3.500, e ? '#8A3B4A' : '#5B4636', 'stroke="#FFF8E8" stroke-width="2"')}<text x="${p[0]}" y="${p[1]}" text-anchor="${p[2]}" class="m-nome${e ? ' m-ev' : ''}" font-size="${sc}">${c[1]}</text></g>`; }).join('');
  Ma.miei();
}
Ma.miei = () => { if (!svg || !M.S) return; const s = +svg.style.getPropertyValue('--s') || 1, C = M.comuni(), per = {}; for (const l of M.S.locali) (per[l.comune] = per[l.comune] || []).push(l);
  V.miei.innerHTML = Object.entries(per).map(([n, ll]) => { const c = C[n]; return `<g class="m-pin" data-n="${n.replace(/"/g, '')}" transform="translate(${c.x},${c.y - 3 * s}) scale(${s})"><g class="m-salta">${el(0, 2, 11, 4, '#3B1B24', 'opacity=".25"')}${pa('M0,0 C-9,-13 -21,-22 -21,-36 A21,21 0 1 1 21,-36 C21,-22 9,-13 0,0Z', D.TIPI[ll[0].tipi[0]].colore, 'stroke="#FFF8E8" stroke-width="3"')}${ci(0, -36, 14, '#FFF8E8')}${li('M-4,-44 v5 q0,4 4,4 t4,-4 v-5 M0,-44 v17', '#5B2430', 2.600)}${ll.length > 1 ? ci(17, -52, 9.500, '#E3A02C', 'stroke="#FFF8E8" stroke-width="2"') + `<text x="17" y="-47.500" text-anchor="middle" font-size="13" font-weight="800" fill="#3B1B24">${ll.length}</text>` : ''}</g></g>`; }).join(''); };
Ma.scegli = (n, vola = true) => { scelto = n; if (!n) { V.sel.setAttribute('d', ''); return; } const c = M.comuni()[n]; V.sel.setAttribute('d', c.d); if (vola) { const a = asp(), w = Math.min(vb.w, Math.max(330, 330 * a)); const h = w / a; anima({ x: c.x - w / 2, y: c.y - h * (cont.clientWidth < 760 ? .3 : .5), w, h }); } nomi(); };
let anim; function anima(a) { cancelAnimationFrame(anim); const da = { ...vb }, t0 = performance.now(), d = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 650; const f = t => { const u = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - u, 3); for (const k in vb) vb[k] = da[k] + (a[k] - da[k]) * e; mostra(); if (u < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f); }
Ma.zoom = (k, cx, cy) => { const r = cont.getBoundingClientRect(), px = cx === undefined ? .5 : (cx - r.left) / r.width, py = cy === undefined ? .5 : (cy - r.top) / r.height, w = Math.max(130, Math.min(1900, vb.w / k)), h = w * vb.h / vb.w; const n = { x: vb.x + (vb.w - w) * px, y: vb.y + (vb.h - h) * py, w, h }; if (cx === undefined) anima(n); else { cancelAnimationFrame(anim); vb = n; limita(); mostra(); } };
const limita = () => { vb.x = Math.max(-vb.w * .6, Math.min(1050 - vb.w * .35, vb.x)); vb.y = Math.max(-vb.h * .6, Math.min(980 - vb.h * .35, vb.y)); };
function gesti() {
  const P = new Map(); let mosso = 0, d0 = 0;
  svg.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) mosso = 0; cancelAnimationFrame(anim); if (P.size === 2) { const [a, b] = [...P.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; mosso += Math.abs(dx) + Math.abs(dy); P.set(e.pointerId, [e.clientX, e.clientY]);
    if (P.size === 1 && mosso > 6) { const k = vb.w / cont.clientWidth; vb.x -= dx * k; vb.y -= dy * k; limita(); mostra(); } else if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) Ma.zoom(d / d0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); d0 = d; } });
  const fine = e => { P.delete(e.pointerId); d0 = 0; }; addEventListener('pointerup', fine); addEventListener('pointercancel', fine);
  svg.addEventListener('click', e => { if (mosso > 8) return; const pin = e.target.closest('.m-pin'), c = e.target.closest('[data-i]'); if (pin) suTocco(Object.keys(M.comuni()).find(n => n.replace(/"/g, '') === pin.dataset.n)); else if (c) suTocco(AB.comuni[+c.dataset.i][1]); });
  svg.addEventListener('wheel', e => { e.preventDefault(); Ma.zoom(Math.exp(-e.deltaY * .0016), e.clientX, e.clientY); }, { passive: false });
}
})(globalThis);
