{
const { $, esc, caso, b, seg, vai, salva, suono } = K;
/* ---------- cucina ---------- */
const moka = `<g class="fuoco">${[-44, -29, -14, 0, 14, 29, 44].map((x, i) => `<path d="M${x} 12C${x - 9} 4 ${x - 6}-8 ${x}-${15 + i % 2 * 4}C${x + 6}-8 ${x + 9} 4 ${x} 12Z" fill="${i % 2 ? '#6f93b5' : '#5179a3'}"/>`).join('')}</g>
<g class="moka"><path d="M50-176C96-182 100-150 88-120C84-108 78-102 74-98" fill="none" stroke="#241c1a" stroke-width="15" stroke-linecap="round"/><path d="M52-176C92-180 94-152 84-126" fill="none" stroke="#54453f" stroke-width="3" stroke-linecap="round"/>
<path d="M-66 0L-50-92H50L66 0Q0 9-66 0Z" fill="#a9a39d"/><path d="M-66 0L-50-92H-22L-29 5Q-50 4-66 0Z" fill="#c7c2bc"/><path d="M-29 5L-22-92H18L25 5Q0 7-29 5Z" fill="#e2ddd6"/><path d="M50-92L66 0Q58 3 44 4L36-92Z" fill="#7f7872"/><circle cx="-40" cy="-46" r="6" fill="#8c857f"/><circle cx="-40" cy="-46" r="2.800" fill="#5e5752"/>
<rect x="-55" y="-106" width="110" height="16" rx="4" fill="#8d8680"/><rect x="-55" y="-106" width="70" height="16" rx="4" fill="#b7b1aa"/>
<path d="M-42-106L-62-186L-84-198L-60-202H60L42-106Z" fill="#a9a39d"/><path d="M-42-106L-62-186L-84-198L-60-202H-26L-17-106Z" fill="#c7c2bc"/><path d="M-17-106L-26-202H20L14-106Z" fill="#e2ddd6"/><path d="M42-106L60-202H44L31-106Z" fill="#7f7872"/>
<g class="coperchio"><path d="M-62-202L-34-226H34L62-202Z" fill="#b7b1aa"/><path d="M-26-202L-15-226H12L20-202Z" fill="#ebe6e0"/><path d="M44-202L25-226H34L62-202Z" fill="#7f7872"/><path d="M-9-226V-234Q-13-248 0-249Q13-248 9-234V-226Z" fill="#241c1a"/></g></g>
<g fill="#fffaf3">${['M-86-206c-14-10-4-22-12-32c16 4 24 20 12 32Z', 'M-72-214c-12-14 4-22-2-36c18 8 18 26 2 36Z', 'M-94-204c-18-4-14-18-26-24c18-2 32 10 26 24Z'].map((d, i) => `<path class="vap v${i + 1}" d="${d}"/>`).join('')}</g>`;
function scena(el) {
  const w = el.clientWidth, h = el.clientHeight, s = Math.max(w / 1000, Math.min(w / 390, h / 720)), W = w / s, H = h / s, cx = W / 2, y = H * .7, T = 58; let m = '';
  for (let r = 0; r * T < y; r++) for (let k = -1; k * T < W + T; k++) { const c = (k * 7 + r * 13) % 11; if (c === 0 || c === 4) m += `<rect x="${k * T + 1.5}" y="${y - (r + 1) * T + 1.5}" width="${T - 3}" height="${T - 3}" fill="${c ? '#c4b8ac' : '#d8cfc6'}"/>`; }
  const righe = Array.from({ length: Math.ceil(y / T) }, (_, r) => `M0 ${y - (r + 1) * T}H${W}`).join('') + Array.from({ length: Math.ceil(W / T) + 1 }, (_, k) => `M${k * T} 0V${y}`).join('');
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#cfc5bb"/>${m}<path d="${righe}" stroke="#bdb0a4" stroke-width="2.500"/>
<path d="M${W} 0L${W * .3} ${y}H${W}Z" fill="#fff6e6" opacity=".16"/><rect y="${y}" width="${W}" height="${H}" fill="#544239"/><rect y="${y}" width="${W}" height="9" fill="#7a6355"/><rect y="${y + 9}" width="${W}" height="7" fill="#3c2e27"/>
<g transform="translate(${cx + (W > 600 ? 210 : 132)} ${y + 3}) scale(${W > 600 ? 1 : .82})" id="micio">${K.gatto('su')}</g>
<g transform="translate(${cx - 34} ${y - 13}) scale(.84)"><path d="M-112 16H112" stroke="#241c1a" stroke-width="8" stroke-linecap="round"/><path d="M-88 16V4M88 16V4M-52 16V6M52 16V6" stroke="#241c1a" stroke-width="7" stroke-linecap="round"/><g id="moka" class="sale0" transform="translate(0 -6)">${moka}</g></g></svg>`;
}
/* ---------- partita ---------- */
const DUR = { corta: [9, 26], media: [16, 48], lunga: [30, 80] };
const nuovoGiro = () => { const g = K.S.g; g.tema = K.pesca(); g.fine = 0; g.dopo = null; salva(true); vai('pronti'); };
const V = {
  home: () => K.home('La moka', 'Dite una cosa e passate il telefono, prima che esca il caffè.'),
  prep: () => { const n = K.carte().length; return `<section class="prep"><div class="scorri"><h2>Chi gioca</h2><p class="tenue">Nell'ordine in cui siete seduti. Il telefono gira così.</p>${K.persone(12, 2)}
<section><h3>Quanto ci mette il caffè</h3>${seg('durata', [['corta', 'Poco'], ['media', 'Il giusto'], ['lunga', 'Tanto']])}<p class="nota">Il momento preciso non lo sa nessuno.</p></section>
<section><h3>Si finisce a</h3>${seg('max', [[2, '2 macchie'], [3, '3 macchie'], [5, '5 macchie']])}</section>
<section><h3>Temi</h3>${K.mazzi('Aggiungi temi vostri')}</section></div><div class="base">${b('via', n ? 'Metti su la moka' : 'Scegli almeno un gruppo', '', '', !n)}</div></section>`; },
  pronti: () => { const g = K.S.g; return `<section class="f"><p>Comincia</p><h2>${esc(g.nomi[g.i])}</h2><p class="tenue" style="margin-top:10px">Accendi, leggi il tema ad alta voce, di' una cosa e passa il telefono. Non si ripete.</p><div class="giu">${b('accendi', 'Accendi il fuoco')}</div></section>`; },
  gira: () => { const g = K.S.g; return `<section class="f gira"><button class="tocca" data-a="passa" aria-hidden="true" tabindex="-1"></button><div class="tema">${esc(g.tema)}</div><div class="chi">Tocca a<b id="ora">${esc(g.nomi[g.i])}</b></div>${b('passa', `Detto, passa a <span id="poi">${esc(g.nomi[(g.i + 1) % g.nomi.length])}</span>`)}</section>`; },
  boom: () => { const g = K.S.g; return `<section class="f boom"><div id="caffe"></div><h2>È uscito il caffè</h2><svg class="macchia" viewBox="-100 -90 200 180" aria-hidden="true"><path d="M-10-66C22-78 58-58 62-26C84-22 88 8 66 18C68 48 30 68 4 56C-22 74-62 58-60 26C-88 16-82-22-56-26C-58-50-34-68-10-66Z" fill="#7a4a30"/><path d="M-4-50C22-58 44-42 46-18C62-12 62 6 48 14C44 36 18 48-2 40C-26 50-46 34-44 14C-60 2-54-16-40-20C-40-38-22-50-4-50Z" fill="#5a3422"/><g class="gocce" fill="#7a4a30"><circle cx="78" cy="-52" r="9"/><circle cx="-80" cy="50" r="7"/><circle cx="58" cy="70" r="5"/><circle cx="-72" cy="-62" r="4"/></g><g transform="translate(0 4) scale(1.150)">${K.testa('su')}</g></svg>
<p>Si macchia</p><h2>${esc(g.nomi[g.i])}</h2><div class="giu"><p class="tenue">Il telefono ce l'aveva un'altra persona?</p><div class="chips">${g.nomi.map((n, i) => `<button data-a="colpa" data-v="${i}" ${K.premuto(i === g.i)}>${esc(n)}</button>`).join('')}</div>${b('macchia', 'Avanti')}</div></section>`; },
  fine: () => { const g = K.S.g, fin = Math.max(...g.m) >= g.max, o = g.nomi.map((n, i) => ({ n, m: g.m[i], ora: i === g.dopo })).sort((x, y) => x.m - y.m), puliti = o.filter(x => x.m === o[0].m);
    return `<section class="prep fine"><div class="scorri"><h2>${fin ? (puliti.length === 1 ? esc(o[0].n) + ' resta in piedi' : 'Chi è rimasto pulito') : 'Le macchie'}</h2><p class="tenue" style="margin-top:8px">${fin ? 'Lava le tazzine: ' + esc(o.at(-1).n) + '.' : `Si finisce a ${g.max}.`}</p><ol class="class">${o.map(x => `<li><span class="nome">${esc(x.n)}</span><span></span><span class="mac" aria-label="${x.m} macchie">${Array.from({ length: g.max }, (_, k) => `<i class="${k < x.m ? x.ora && k === x.m - 1 ? 'ora' : '' : 'no'}"></i>`).join('')}</span></li>`).join('')}</ol></div><div class="base">${fin ? b('via', 'Un\'altra partita') + b('prep', 'Cambia persone o temi', 'sec') : b('ancora', 'Un\'altra moka')}</div></section>`; }
};
let liv = 0, prossimo = 0, bolle = 0;
function livello(n) { liv = n; const m = $('#moka'); if (m) m.setAttribute('class', 'sale' + n); }
function tic() {
  const g = K.S?.g; if (K.S?.f !== 'gira' || !g?.fine) return; const t = Date.now();
  if (t >= g.fine) { g.fine = 0; livello(3); suono.soffio(1800, 0, 1.3, .22, 2, 4200); suono.nota(1500, .05, 1.2, .1, 'sine', 2300); suono.nota(70, 0, .5, .25, 'sine', 40); try { navigator.vibrate?.(400); } catch {} return vai('boom'); }
  // l'agitazione sale col tempo ma con sbalzi a caso: non si capisce mai quanto manca
  if (t > prossimo) { const q = (t - g.inizio) / (g.fine - g.inizio); livello(Math.max(0, Math.min(3, Math.floor(q * 2.2 + caso(170) / 100)))); prossimo = t + 1200 + caso(2600); }
  if (t > bolle) { suono.nota(180 + caso(160), 0, .09, .05 + liv * .012, 'sine', 420 + caso(200)); if (liv > 1) suono.soffio(2600, 0, .14, .02 * liv, 3); bolle = t + [620, 420, 260, 150][liv] + caso(120); }
}
const A = {
  via: () => { const n = K.nomi(), l = K.S.lib; K.S.g = { nomi: n, m: n.map(() => 0), max: l.max, durata: l.durata, i: caso(n.length) }; nuovoGiro(); },
  accendi: () => { const g = K.S.g, [a, z] = DUR[g.durata]; g.inizio = Date.now(); g.fine = g.inizio + a * 1000 + caso((z - a) * 1000); prossimo = g.inizio + 2500; suono.soffio(900, 0, .4, .12, 1, 300); vai('gira'); },
  passa: () => { const g = K.S.g; if (!g.fine) return; g.i = (g.i + 1) % g.nomi.length; salva(); suono.tocco(); const o = $('#ora'); o.textContent = g.nomi[g.i]; $('#poi').textContent = g.nomi[(g.i + 1) % g.nomi.length]; o.classList.remove('nuovo'); void o.offsetWidth; o.classList.add('nuovo'); },
  colpa: v => { K.S.g.i = +v; salva(); K.disegna(true); }, macchia: () => { const g = K.S.g; g.m[g.i]++; g.dopo = g.i; vai('fine'); if (Math.max(...g.m) >= g.max) suono.festa(); },
  ancora: nuovoGiro
};
K.avvia({ chiave: 'la-moka', festa: () => Math.max(...K.S.g.m) >= K.S.g.max, lib: { nomi: ['', '', ''], durata: 'media', max: 3, mazzi: Object.keys(TEMI) }, mazzi: TEMI, viste: V, azioni: A, tic, scena, segreti: { gira: 'pronti' },
  ogni: f => { if (f !== 'gira' && f !== 'boom') livello(0); const m = $('#micio'); if (m) m.style.display = f === 'gira' && innerHeight < 620 ? 'none' : ''; },
  regole: '<ol><li>Esce un tema, per esempio «Cose che si trovano in frigo».</li><li>Chi ha il telefono dice una cosa adatta, preme il tasto e lo passa al vicino. Non si può ripetere.</li><li>La moka brontola sempre di più, ma nessuno sa quando esce il caffè.</li><li>Chi ha il telefono in mano in quel momento prende una macchia. Vince chi ne ha di meno.</li></ol><p>Con i suoni accesi, dal tasto in alto a destra, è più divertente.</p>',
  mie: { titolo: 'I vostri temi', testo: 'Per esempio «Cose che dice la zia».', campi: ['Tema'], max: 48 } });
}
