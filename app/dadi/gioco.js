{
/* Dadi bugiardi. S.g: { modo, n:[dadi a testa], dadi:[[],[]], turno, ch:{q,v,chi}|null, sel:{q,v}, poteri, vista, esito } */
const g = () => S.g, altro = i => 1 - i, MODI = { classico: 5, lampo: 3, capitano: 5 }, tot = () => g().n[0] + g().n[1];
const dado = (i, v, cl = '') => `<img class="d ${cl}" src="img/d${i ? 'a' : 'b'}${v}.webp" alt="${v}" data-v="${v}">`;
const tira = n => Array.from({ length: n }, () => 1 + caso(6));
const conta = (v, d = g().dadi.flat()) => d.filter(x => x === v || x === 1).length;
const minimo = v => { const c = g().ch; return c ? c.q + (v > c.v ? 0 : 1) : 1; };
function mano(inizia) { const x = g(); x.dadi = [tira(x.n[0]), tira(x.n[1])]; x.turno = inizia; x.ch = null; x.sel = { q: 1, v: 2 + caso(5) }; x.vista = [null, null]; x.esito = null; x.mani = (x.mani || 0) + 1; vai('tavolo'); }
function nuova(modo) { const n = MODI[modo]; S.g = { modo, n: [n, n], poteri: [0, 1].map(() => ({ sbircia: 1, ritira: 1 })), inizio: Date.now(), smascherate: [0, 0] }; mano(caso(2)); }

/* ---------- tavolo a due lati: il lato di sopra è girato verso chi sta di fronte ---------- */
const dice = c => `${c.q} <img src="img/d${c.chi ? 'a' : 'b'}${c.v}.webp" alt="dadi con il ${c.v}">`;
function lato(i) {
  const x = g(), mio = x.turno === i, e = x.esito, p = x.poteri[i], cap = x.modo === 'capitano';
  const stato = e ? (e.fase < 2 ? `<b>${chi(e.chi)} non ci crede!</b><span class="det">Detto ${dice(x.ch)}</span>` : `<b>${e.vero ? 'Era vero' : 'Era una bugia'}</b><span>${chi(e.perde)} perde un dado</span>`)
    : x.ch ? `<span class="det">${x.ch.chi === i ? 'Hai detto' : `${chi(altro(i))} dice`} ${dice(x.ch)}</span>` : `<b>${mio ? 'Comincia tu' : `Comincia ${chi(altro(i))}`}</b>`;
  let sotto;
  if (e) sotto = e.fase < 2 ? '' : b('avanti', x.n[e.perde] < 1 ? 'Com\'è finita' : 'Si ritira');
  else if (!mio) sotto = `<p class="attesa">Tocca a ${chi(altro(i))}. ${x.ch ? 'Guarda la sua faccia.' : 'Intanto sbircia i tuoi dadi.'}</p>`;
  else { const s = x.sel, puo = minimo(s.v) <= tot(); sotto = `<div class="scegli"><div class="passo"><button data-a="menu" data-v="-1" aria-label="Uno in meno" ${s.q <= minimo(s.v) ? 'disabled' : ''}>−</button><output>${s.q}</output><button data-a="menu" data-v="1" aria-label="Uno in più" ${s.q >= tot() ? 'disabled' : ''}>+</button></div><div class="valori">${[2, 3, 4, 5, 6].map(v => `<button data-a="valore" data-v="${v}" ${pr(s.v === v)} ${minimo(v) > tot() ? 'disabled' : ''} aria-label="Dadi con il ${v}"><img src="img/d${i ? 'a' : 'b'}${v}.webp" alt=""></button>`).join('')}</div></div>
    <div class="${x.ch ? 'due' : ''}">${x.ch ? b('bugia', 'Bugiardo!', 'rosso') : ''}${b('dichiara', x.ch ? 'Rilancio' : 'Dichiaro', '', '', !puo)}</div>`; }
  return `<div class="stato">${stato}</div><div class="banco"><div class="dadi n${x.dadi[i].length}">${x.dadi[i].map(v => dado(i, v)).join('')}</div>${x.vista[i] ? `<div class="spiato">${dado(altro(i), x.vista[i])}<small>tra i suoi</small></div>` : ''}<button class="bicchiere" data-i="${i}" aria-label="Tieni premuto per guardare i tuoi dadi"><img src="img/bicchiere.webp" alt=""></button>
   ${e ? '' : `<p class="aiuto">${x.mani < 3 ? 'Copri con la mano<br>e tieni premuto' : 'Tieni premuto'}</p>`}${cap && !e ? `<div class="poteri"><button data-a="potere" data-v="${i}-sbircia" ${p.sbircia && mio ? '' : 'disabled'}><b>Sbircia</b>un suo dado</button><button data-a="potere" data-v="${i}-ritira" ${p.ritira && mio ? '' : 'disabled'}><b>Ritira</b>i tuoi dadi</button></div>` : ''}</div><div class="comandi">${sotto}</div>`;
}
V.home = () => `<h1>Dadi bugiardi</h1><p>Guardi i tuoi dadi, la spari grossa e speri che ti credano.</p>${tastiHome()}`;
V.tavolo = () => '';
V.fine = () => { const x = g(), v = x.vinto; return `<h2>Vince ${chi(v)}</h2><p>Con ${quanti(x.n[v], 'dado', 'dadi')} ancora sotto il bicchiere, in ${quanti(x.mani, 'mano', 'mani')}. ${x.smascherate[0] === x.smascherate[1] ? `Avete scoperto ${quanti(x.smascherate[0], 'bugia', 'bugie')} a testa.` : `Il fiuto migliore è di ${chi(x.smascherate[0] > x.smascherate[1] ? 0 : 1)}: ${quanti(Math.max(...x.smascherate), 'bugia scoperta', 'bugie scoperte')}.`}</p>${premio()}${tastiFine()}`; };

const lati = () => $$('.lato');
function ridisegna() { lati().forEach((e, k) => { const i = +e.dataset.l; e.innerHTML = lato(i); e.classList.toggle('mio', !g().esito && g().turno === i); }); }
let mossi = 0; const pronti = [];
function rotola(dove, n, ms = 900) { // dadi che rotolano sul tavolo e si fermano
  dove.innerHTML = Array.from({ length: n }, (_, k) => `<img class="rot" alt="" src="img/d${k % 2 ? 'a' : 'b'}7.webp" style="left:${[18, 42, 66, 30, 58][k]}%;top:${[30, 14, 34, 56, 58][k]}%">`).join('');
  $$('img', dove).forEach((e, k) => { const s = e.src, fin = [1, 6, 3, 5, 1][k]; if (FERMO) return e.src = s.replace('7.webp', fin + '.webp'); muovi(e, [{ transform: `translate(${k % 2 ? 260 : -260}px,${-180 - k * 30}px) rotate(${k % 2 ? 500 : -500}deg) scale(1.500)` }, { transform: 'translate(0,0) rotate(0) scale(1)' }], ms + k * 90, 'cubic-bezier(.15,.7,.3,1)'); let f = 7; const t = setInterval(() => { f = f > 11 ? 7 : f + 1; e.src = s.replace('7.webp', f + '.webp'); }, 70); setTimeout(() => { clearInterval(t); e.src = s.replace('7.webp', fin + '.webp'); soffio(0, .05, 1200, .2); }, ms * .72 + k * 90); });
}
async function scena(f, calmo, k) {
  const x = g(), tav = f === 'tavolo'; $('#lati').hidden = !tav; $('.vetrina').hidden = tav; if (calmo && !tav) return;
  if (!tav) { $('.vetrina .tazza').classList.toggle('alta', f === 'fine'); rotola($('.vetrina .sparsi'), 5); if (f === 'fine' && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } return; }
  ridisegna(); if (x.esito) { x.esito.fase = 2; $$('.lato').forEach(e => e.classList.add('scoperto')); segnaDadi(); ridisegna(); return; }
  $$('.lato').forEach(e => e.classList.remove('scoperto'));
  if (!calmo && x.mani !== mossi && !x.ch) { mossi = x.mani; $$('.bicchiere').forEach((e, i) => muovi(e, [0, 1, -1, 1, -1, .6, 0].map((v, j) => ({ transform: `translate(${v * 16}px,${j % 2 ? -10 : 0}px) rotate(${v * 9}deg)` })), 640, 'linear')); [0, .12, .24, .36, .48].forEach(t => soffio(t, .07, 1400 + Math.random() * 600, .25)); setTimeout(() => S_.colpo(), 600); }
}
const segnaDadi = () => { const x = g(); $$('.banco .dadi .d').forEach(e => e.classList.toggle('vale', +e.dataset.v === x.ch.v || e.dataset.v === '1')); };

/* tenere premuto il bicchiere per guardare */
const alza = (e, su) => { const l = e.closest('.lato'); if (!l || g()?.esito) return; l.classList.toggle('guarda', su); if (su) soffio(0, .09, 500, .15); };
scenaEl.addEventListener('pointerdown', e => { const q = e.target.closest('.bicchiere'); if (!q) return; e.preventDefault(); try { q.setPointerCapture(e.pointerId); } catch {} alza(q, true); });
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) scenaEl.addEventListener(t, e => { const q = e.target.closest?.('.bicchiere'); q && alza(q, false); });
scenaEl.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('blur', () => lati().forEach(e => e.classList.remove('guarda')));
scenaEl.addEventListener('keydown', e => { if (e.key === ' ' && e.target.matches('.bicchiere')) { e.preventDefault(); alza(e.target, true); } });
scenaEl.addEventListener('keyup', e => { if (e.key === ' ' && e.target.matches('.bicchiere')) alza(e.target, false); });

Object.assign(A, {
  menu: v => { const x = g(); x.sel.q = Math.max(minimo(x.sel.v), Math.min(tot(), x.sel.q + +v)); salva(); ridisegna(); nota(300 + x.sel.q * 30, 0, .1, .06); },
  valore: v => { const x = g(); x.sel.v = +v; x.sel.q = Math.max(x.sel.q, minimo(+v)); salva(); ridisegna(); },
  dichiara: () => { const x = g(); x.ch = { q: x.sel.q, v: x.sel.v, chi: x.turno }; x.turno = altro(x.turno); let v = x.sel.v, q = x.ch.q + 1; if (q > tot()) { v = [3, 4, 5, 6].find(n => n > x.ch.v) || v; q = Math.min(tot(), minimo(v)); } x.sel = { q, v }; salva(); S_.colpo(); ridisegna(); $$('.stato').forEach(e => muovi(e, [{ transform: 'scale(1.350)' }, { transform: 'none' }], 260, MOLLA)); },
  potere: v => { const [i, p] = v.split('-'), x = g(), q = +i; if (x.turno !== q || !x.poteri[q][p]) return; x.poteri[q][p] = 0; if (p === 'sbircia') { const d = x.dadi[altro(q)]; x.vista[q] = d[caso(d.length)]; } else { x.dadi[q] = tira(x.n[q]); x.vista[altro(q)] = null; } salva(); ridisegna(); const c = $(`.lato[data-l="${q}"] .bicchiere`); muovi(c, [0, 1, -1, .6, 0].map(v => ({ transform: `translate(${v * 14}px) rotate(${v * 8}deg)` })), 420, 'linear'); soffio(0, .3, 1500, .25); },
  bugia: async () => { const x = g(), n = conta(x.ch.v), vero = n >= x.ch.q; x.esito = { chi: x.turno, vero, n, perde: vero ? x.turno : x.ch.chi, fase: 0 }; if (!vero) x.smascherate[x.turno]++; x.n[x.esito.perde]--; salva(); const k = ++giro; ridisegna(); scuoti($('#app'), 6); S_.colpo();
    await attesa(500); if (k !== giro) return; $$('.lato').forEach(e => e.classList.add('scoperto')); soffio(0, .3, 600, .25); await attesa(430);
    const buoni = $$('.banco .dadi .d').filter(e => +e.dataset.v === x.ch.v || e.dataset.v === '1'), c = $('#conta'); c.hidden = false; c.textContent = '0';
    for (let i = 0; i < buoni.length; i++) { if (k !== giro) return c.hidden = true; buoni[i].classList.add('vale'); muovi(buoni[i], [{ transform: 'scale(1.500)' }, { transform: 'scale(1.120)' }], 220, MOLLA); c.textContent = i + 1; muovi(c, [{ transform: 'translate(-50%,-50%) scale(1.400)' }, { transform: 'translate(-50%,-50%)' }], 180); nota(330 + i * 55, 0, .25, .1); await attesa(Math.max(150, 330 - i * 20)); }
    await attesa(350); if (k !== giro) return c.hidden = true; x.esito.fase = 2; salva(); const ap = $$('.lato'); ridisegna(); segnaDadi(); vero ? S_.male() : S_.bene();
    c.hidden = true; const mie = $$(`.lato[data-l="${x.esito.perde}"] .dadi .d`), u = mie.at(-1); u && muovi(u, [{ transform: 'none', opacity: 1 }, { transform: 'translate(40px,-60px) rotate(200deg)', opacity: 1, offset: .4 }, { transform: 'translate(120px,240px) rotate(620deg)', opacity: 0 }], 800, 'ease-in', 300); },
  avanti: () => { const x = g(), p = x.esito.perde; if (x.n[p] < 1) { x.vinto = altro(p); vittoria(x.vinto); return vai('fine'); } mano(p); }
});

parti({ ch: 'dadi', titoloPrep: 'Fuori i dadi', via: 'Tira', colori: ['#e2b04a', '#b5342c', '#f6ead0', '#3f7f8c'], primo: x => x.turno, inizio: 'tavolo', copri: {},
  modi: [['classico', 'Classico', 'Cinque dadi a testa. Chi resta senza dadi ha perso.'], ['capitano', 'Trucchi del capitano', 'In più, una volta a partita: sbircia un dado dell\'altro o ritira i tuoi.'], ['lampo', 'Lampo', 'Tre dadi a testa: finisce in cinque minuti.']], nuova, scena,
  regole: [{ fig: `<div class="g1"><img src="img/bicchiere.webp" alt="">${dado(0, 5)}${dado(0, 1)}${dado(0, 3)}</div>`, t: 'Guarda i tuoi dadi', p: 'Mettete il telefono in mezzo, uno di fronte all\'altro. Tieni premuto il tuo bicchiere e copri con la mano: vedi i dadi solo tu.' }, { fig: `<div class="g2"><b>4</b>${dado(1, 5)}<i>poi</i><b>5</b>${dado(0, 3)}</div>`, t: 'Sparala più grossa', p: 'Di\' quanti dadi uguali ci sono in tutto, contando anche quelli dell\'altro. A turno si rilancia: più dadi, oppure gli stessi con un numero più alto.' }, { fig: `<div class="g3">${dado(1, 1)}<b>vale<br>sempre</b></div>`, t: 'Bugiardo!', p: 'Non ci credi? Tocca «Bugiardo!» e si alzano i bicchieri. L\'uno d\'oro è un jolly e conta come ogni numero. Chi ha torto perde un dado.' }],
  monta: () => { for (let v = 7; v < 13; v++) for (const c of 'ab') { const i = new Image(); i.src = `img/d${c}${v}.webp`; pronti.push(i); } scenaEl.innerHTML = `<img class="legno" src="img/tavolo.webp" alt=""><div class="vetrina"><img class="tazza" src="img/bicchiere.webp" alt=""><div class="sparsi"></div></div><div id="lati" hidden><section class="lato sopra" data-l="1"></section><section class="lato" data-l="0"></section><output id="conta" hidden></output></div>`; },
  segna: () => '' });
}
