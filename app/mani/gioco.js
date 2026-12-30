{
/* Giù le mani!. Telefono in mezzo: metà bassa = primo giocatore, metà alta (capovolta) = secondo.
   S.g = { modo, pt:[a,b], giro, punti, tempo } ; il resto (piatti, fase) vive solo in T, perché dopo una pausa si riparte da un piatto nuovo. */
const g = () => S.g, mod = m => g()?.modo === m, quota = () => L().quota || 7, TEMPO = 60, SOGLIA = 12;
const CIBI = [['anguria', 'l\'anguria'], ['ape', 'l\'ape'], ['avocado', 'l\'avocado'], ['banana', 'la banana'], ['broccolo', 'il broccolo'], ['caffe', 'il caffè'], ['carota', 'la carota'], ['ciambella', 'la ciambella'], ['ciliegie', 'le ciliegie'], ['cocco', 'il cocco'], ['formaggio', 'il formaggio'], ['fragola', 'la fragola'], ['fungo', 'il fungo'], ['gelato', 'il gelato'], ['ghiacciolo', 'il ghiacciolo'], ['limone', 'il limone'], ['melanzana', 'la melanzana'], ['pane', 'il pane'], ['panino', 'il panino'], ['pasticcino', 'il pasticcino'], ['peperoncino', 'il peperoncino'], ['pesce', 'il pesce'], ['pizza', 'la pizza'], ['pomodoro', 'il pomodoro'], ['pretzel', 'il pretzel'], ['sushi', 'il sushi'], ['torta', 'la torta'], ['uovo', 'l\'uovo'], ['uva', 'l\'uva'], ['vino', 'il vino'], ['wurstel', 'il panino col würstel']];
/* 31 piatti da 6 cibi: due piatti qualsiasi hanno sempre un solo cibo uguale (insieme di differenze modulo 31) */
const PIATTI = Array.from({ length: 31 }, (_, i) => [0, 1, 3, 8, 12, 18].map(d => (i + d) % 31));
const T = { fase: '', piatti: [[], []], giusto: -1, pronto: [0, 0], fermo: [0, 0], fatto: [0, 0], fine: 0 };
const r1 = (a, z) => a + Math.random() * (z - a);
function posti(ids) { const n = ids.length, c = n > 8 ? 2 : 1, r = n - c, a0 = r1(0, 360), q = n > 7 ? 22 : n > 6 ? 24 : 27; return ids.map((id, k) => { const nel = k < c, a = (a0 + (k - c) * 360 / r) * Math.PI / 180, R = nel ? (c > 1 ? 10.5 : 0) : n > 7 ? 33 : 31, a2 = a0 * Math.PI / 180 + k * Math.PI; return { id, x: 50 + R * Math.cos(nel ? a2 : a), y: 50 + R * Math.sin(nel ? a2 : a), s: q * r1(.86, 1.16), g: r1(-40, 40) }; }); }
const cibo = p => `<img class="cibo" data-id="${p.id}" src="img/${CIBI[p.id][0]}.webp" alt="" style="left:${p.x}%;top:${p.y}%;width:${p.s}%;rotate:${p.g}deg">`;
const piatto = (pp, cl = '') => `<div class="piatto ${cl}">${pp.map(cibo).join('')}</div>`;

function nuova(modo) { S.g = { modo, pt: [0, 0], giro: 0, punti: 0, tempo: TEMPO }; vai('gioca'); }

/* ---------- schermate ---------- */
V.home = () => `<h1>Giù le mani!</h1><p>Telefono in mezzo al tavolo, uno di fronte all'altro. Vince la mano più svelta.</p>${tastiHome()}`;
V.gioca = () => '';
V.fine = () => { const x = g(), v = x.vinto; if (mod('insieme')) return `<h2>${v === 2 ? 'Che appetito!' : 'Avete ancora fame'}</h2><p>${quanti(x.punti, 'piatto', 'piatti')} in un minuto. ${v < 0 ? `Per vincere ne servono ${SOGLIA}.` : x.record ? '<b>È il vostro record.</b>' : 'La squadra vince.'}</p>${premio()}${tastiFine()}`; return `<h2>Vince ${chi(v)}!</h2><p>${x.pt[v]} a ${x.pt[1 - v]}. ${x.pt[1 - v] >= quota() - 1 ? 'Per un soffio.' : x.pt[1 - v] < 2 ? 'Mani da prestigiatore.' : 'Chiedete la rivincita.'}</p>${premio()}${tastiFine()}`; };

/* ---------- partita ---------- */
const meta = i => $(`.meta[data-p="${i}"]`), scrivi = (i, t) => { $('.detto', meta(i)).innerHTML = t; }, vivo = k => k === giro && S.f === 'gioca';
function punteggi() { const x = g(); [0, 1].forEach(i => { $('.nome', meta(i)).textContent = nome(i); $('.pt', meta(i)).textContent = mod('insieme') ? x.punti : x.pt[i]; }); }
function mostra(pp) { [0, 1].forEach(i => { $('.tavola', meta(i)).innerHTML = piatto(pp[i]); }); }
const spunta = () => $$('.piatto').forEach(e => { muovi(e, [{ transform: 'scale(.86) rotate(-14deg)' }, { transform: 'none' }], 260, MOLLA); });
function coppia() { let a = caso(31), c; do c = caso(31); while (c === a); T.giusto = PIATTI[a].find(x => PIATTI[c].includes(x)); const m = T.mappa; return [a, c].map(k => posti(mescola(PIATTI[k]).map(z => m[z]))); }
async function turno(k) {
  const x = g(); x.giro++; T.fermo = [0, 0]; T.fatto = [0, 0]; T.fase = 'mostra'; if (mod('campana')) return campana(k);
  const pp = coppia(); T.giusto = T.mappa[T.giusto]; mostra(pp); spunta(); soffio(0, .08, 900, .2); [0, 1].forEach(i => scrivi(i, x.giro < 3 ? (mod('insieme') ? 'Toccate tutti e due il cibo uguale' : 'Tocca il cibo che c\'è anche di là') : '')); T.fase = 'via';
}
async function campana(k) {
  const x = g(), n = Math.min(9, 4 + x.giro), s = mescola(CIBI.map((_, i) => i)), v = posti(s.slice(0, n)); mostra([v, v]); spunta(); [0, 1].forEach(i => scrivi(i, 'Guarda bene il piatto')); await attesa(2200 + n * 260); if (!vivo(k)) return;
  const cc = [0, 1].map(i => { const e = document.createElement('img'); e.className = 'campana'; e.src = 'img/campana.webp'; e.alt = ''; $('.tavola', meta(i)).append(e); return e; }); cc.forEach(e => muovi(e, [{ transform: 'translateY(-45%)', opacity: 0 }, { opacity: 1, offset: .4 }, { transform: 'none', opacity: 1 }], 330, 'cubic-bezier(.5,0,.9,.6)')); await attesa(330); if (!vivo(k)) return; S_.colpo(); [0, 1].forEach(i => scrivi(i, 'Che cosa c\'è di nuovo?'));
  const q = caso(n), w = v.map((p, i) => i === q ? { ...p, id: s[n] } : { ...p, g: p.g }); T.giusto = s[n]; await attesa(520); if (!vivo(k)) return; [0, 1].forEach(i => { $('.piatto', meta(i)).innerHTML = w.map(cibo).join(''); }); cc.forEach(e => muovi(e, [{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .5 }, { transform: 'translateY(-50%) rotate(-12deg)', opacity: 0 }], 300, 'ease-in')); T.fase = 'via'; soffio(0, .2, 1300, .2);
}
async function via(k) {
  T.fase = 'conto'; T.mappa = mescola(CIBI.map((_, i) => i)); for (const n of ['3', '2', '1']) { $$('.conto').forEach(e => { e.textContent = n; muovi(e, [{ transform: 'scale(1.5)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .3 }, { transform: 'none', opacity: 1, offset: .75 }, { transform: 'scale(.8)', opacity: 0 }], 560); }); nota(440, 0, .2); await attesa(560); if (!vivo(k)) return; } $$('.conto').forEach(e => e.textContent = ''); nota(880, 0, .35); if (mod('insieme')) T.fine = Date.now() + g().tempo * 1000; turno(k);
}
async function preso(i, k) {
  const x = g(); T.fase = 'preso'; const due = mod('insieme'); if (due) x.punti++; else x.pt[i]++; salva(); punteggi(); S_.bene(); $$(`.cibo[data-id="${T.giusto}"]`).forEach(e => { e.classList.add('trovato'); muovi(e, [{ transform: 'none' }, { transform: 'scale(1.6)', offset: .5 }, { transform: 'scale(1.35)' }], 340, MOLLA); }); [0, 1].forEach(p => { if (due || p === i) { meta(p).classList.add('bravo'); muovi($('.pt', meta(p)), [{ transform: 'scale(1.7)' }, { transform: 'none' }], 380, MOLLA); } scrivi(p, due ? 'Presi!' : p === i ? 'Preso!' : `Era ${CIBI[T.giusto][1]}`); });
  await attesa(due ? 520 : 1150); if (!vivo(k)) return; $$('.meta').forEach(e => e.classList.remove('bravo')); if (!due && x.pt[i] >= quota()) { x.vinto = i; vittoria(i); return vai('fine'); } turno(k);
}
async function errore(i, k) { T.fermo[i] = 1; const t = T.giusto, m = meta(i), e = $('.piatto', m); S_.male(); m.classList.add('fermo'); scuoti(e, 9); scrivi(i, 'No! Aspetta'); if (mod('insieme')) { T.fine -= 2000; } await attesa(1300); if (!vivo(k) || t !== T.giusto || T.fase !== 'via') { m.classList.remove('fermo'); return; } T.fermo[i] = 0; m.classList.remove('fermo'); scrivi(i, 'Riprova'); }
function tocco(ev) { // si usa pointerdown: conta il primo dito che arriva, anche con due mani insieme
  const m = ev.target.closest('.meta'); if (!m || S.f !== 'gioca' || !velo.hidden) return; ev.preventDefault(); const i = +m.dataset.p, k = giro;
  if (T.fase === 'pronti') { if (T.pronto[i]) return; T.pronto[i] = 1; m.classList.add('pronto'); scrivi(i, 'Aspettiamo l\'altra mano'); S_.tocco(); muovi($('.piatto', m), [{ transform: 'scale(.93)' }, { transform: 'none' }], 240, MOLLA); if (T.pronto[0] && T.pronto[1]) { $$('.meta').forEach(e => e.classList.remove('pronto')); [0, 1].forEach(p => scrivi(p, '')); via(k); } return; }
  if (T.fase !== 'via' || T.fermo[i] || T.fatto[i]) return; let best = null; $$('.cibo', m).forEach(e => { const q = e.getBoundingClientRect(), d = Math.hypot(ev.clientX - q.left - q.width / 2, ev.clientY - q.top - q.height / 2) / Math.max(q.width, q.height); if (d < .72 && (!best || d < best.d)) best = { e, d }; }); if (!best) return;
  if (+best.e.dataset.id !== T.giusto) return errore(i, k); if (mod('insieme')) { T.fatto[i] = 1; best.e.classList.add('trovato'); S_.tocco(); if (!T.fatto[1 - i]) return scrivi(i, 'Giusto! Aiuta di là'); return preso(i, k); } preso(i, k);
}
async function scena(f, calmo, k) {
  const x = g(); scenaEl.dataset.v = f; $('#app').dataset.gioco = f === 'gioca' ? 1 : 0; $('.vassoio').hidden = f === 'gioca'; if (f !== 'gioca') $('.tempo').hidden = true; $$('.meta').forEach(e => { e.classList.remove('bravo', 'fermo', 'pronto'); });
  if (f !== 'gioca') { const s = mescola(CIBI.map((_, i) => i)); $('.vassoio').innerHTML = piatto(posti(s.slice(0, 6))); if (!calmo) muovi($('.vassoio .piatto'), [{ transform: 'rotate(-40deg) scale(.8)' }, { transform: 'none' }], 520, MOLLA); if (f === 'fine') { if (x.vinto >= 0 && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } else if (x.vinto < 0) S_.male(); } return; }
  T.fase = 'pronti'; T.pronto = [0, 0]; T.fine = 0; mostra([[], []]); punteggi(); $$('.conto').forEach(e => e.textContent = ''); [0, 1].forEach(i => scrivi(i, 'Tocca il piatto per cominciare')); $('.tempo').hidden = !mod('insieme'); $('.tempo i').style.transform = `scaleX(${x.tempo / TEMPO})`;
  while (vivo(k)) { await attesa(200); if (!vivo(k)) return; if (mod('insieme') && T.fine) { if (!velo.hidden || document.hidden) { T.fine += 200; continue; } x.tempo = Math.max(0, (T.fine - Date.now()) / 1000); $('.tempo i').style.transform = `scaleX(${x.tempo / TEMPO})`; if (x.tempo <= 0) { T.fase = 'finito'; x.vinto = x.punti >= SOGLIA ? 2 : -1; const l = L(); if (x.punti > l.record) { x.record = l.record > 0; l.record = x.punti; salva(true); } if (x.vinto === 2) vittoria(2); return vai('fine'); } } }
}
A.quota = v => imposta(l => l.quota = +v);
const fg = (ids, cl) => { let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; return `<div class="piatto ${cl || ''}">${ids.map((id, k) => { const a = k * 2 * Math.PI / (ids.length - 1); return cibo({ id, x: k ? 50 + 31 * Math.cos(a) : 50, y: k ? 50 + 31 * Math.sin(a) : 50, s: 28, g: R() * 50 - 25 }); }).join('')}</div>`; };
parti({ ch: 'giulemani', titoloPrep: 'Tutti a tavola', via: 'Apparecchiate', colori: ['#e5352b', '#ffffff', '#2f7dd1', '#ffc93c', '#4fae4a'], primo: () => null, inizio: 'gioca', copri: {},
  modi: [['uguale', 'Quello uguale', 'In sfida: su ogni piatto ci sono sei cibi, uno solo è in tutti e due. Chi lo tocca prima fa punto.'], ['campana', 'Sotto la campana', 'In sfida: guardate il piatto, la campana scende e un cibo cambia. Chi trova quello nuovo?'], ['insieme', 'Cena a due', 'In squadra: un minuto per trovare più cibi uguali possibile, ma dovete toccarli tutti e due.']],
  opzioni: l => l.modo === 'insieme' ? '' : `<section><h3>Si vince a</h3>${seg('quota', [[5, '5 punti'], [7, '7 punti'], [10, '10 punti']], l.quota || 7)}</section>`,
  lib: () => ({ record: 0, quota: 7 }), nuova, scena,
  regole: [{ fig: `<div class="r1">${fg([22, 3, 11, 25, 8, 13])}${fg([7, 27, 22, 15, 4, 21], 'b2')}</div>`, t: 'Quello uguale', p: 'Mettete il telefono in mezzo, uno per lato. Fra il tuo piatto e l\'altro c\'è sempre un solo cibo uguale, qui la pizza. Tocca il tuo prima dell\'altro. Se sbagli aspetti un attimo.' }, { fig: `<div class="r2">${fg([18, 28, 23, 14, 6, 10])}<img src="img/campana.webp" alt=""></div>`, t: 'Sotto la campana', p: 'Guardate bene il piatto. Poi la campana scende, e quando si alza un cibo è cambiato. Chi tocca per primo quello nuovo fa punto. I cibi aumentano ogni volta.' }, { fig: `<div class="r3">${fg([26, 0, 17, 5, 20, 24])}<b>60″</b></div>`, t: 'Cena a due', p: 'In squadra contro il tempo: il cibo uguale va toccato da tutti e due, ognuno sul suo piatto. Aiutatevi a voce. Un errore costa due secondi, dodici piatti e si vince.' }],
  monta: () => { scenaEl.innerHTML = `${[1, 0].map(p => `<div class="meta" data-p="${p}"><div class="riga_"><span class="nome"></span><span class="detto"></span><span class="pt"></span></div><div class="tavola"></div><div class="conto"></div></div>`).join('')}<div class="tempo" hidden><i></i></div><div class="vassoio"></div>`; scenaEl.addEventListener('pointerdown', tocco); scenaEl.addEventListener('touchstart', e => S.f === 'gioca' && e.preventDefault(), { passive: false }); },
  segna: () => '' });
}
