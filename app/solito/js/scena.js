// Il Solito: la scena. Fondali già pronti composti su canvas, persone e oggetti sopra.
(function (G) {
'use strict';
const { D, M, FIG } = G, W = 2080, H = 1170, C = G.C = { v: {}, prova: null }; const $ = (t, c, p, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; if (p) p.appendChild(e); return e; }; G.$ = $;
// sui telefoni la memoria è poca: disegni un po' più piccoli, uno alla volta, e si tiene solo quello che serve
const LEGG = C.leggero = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 900, R = LEGG ? .75 : 1; document.documentElement.classList.toggle('leggero', LEGG);
const calmo = matchMedia('(prefers-reduced-motion: reduce)'); C.calmo = () => calmo.matches;
// ---------- proiezione: la stessa camera usata per disegnare i fondali ----------
const CAM = { banco: { p: [.3, 1.66, -2.75], l: [.3, 1.66, 1], f: 41, vs: .295 }, sala: { p: [4.3, 2.25, 8.5], l: [-1.05, 2.25, -.35], f: 50, vs: .2 }, tavolo: { p: [3.35, 1.42, 7.35], l: [3.35, 1.2074, 8.35], f: 48, vs: .2 } };
const mira = c => { const n = v => { const q = Math.hypot(...v); return v.map(x => x / q); }, f = n(c.l.map((x, i) => x - c.p[i])); c.fw = f; c.rt = n([-f[2], 0, f[0]]); c.up = [c.rt[1] * f[2] - c.rt[2] * f[1], c.rt[2] * f[0] - c.rt[0] * f[2], c.rt[0] * f[1] - c.rt[1] * f[0]]; c.t = Math.tan(c.f * Math.PI / 360); }; for (const k in CAM) mira(CAM[k]);
// ogni locale ha la sua sala: qui la visuale si adatta. C.finta = locale vuoto che si sta visitando
C.finta = null; const SA = C.sala = () => C.finta ? D.SALE[C.finta.sala] : M.sala(); C.sistema = () => { const s = SA(); CAM.sala.p = s.cam.p; CAM.sala.l = s.cam.l; mira(CAM.sala); ultimaLuce = ''; C.gattoPosto = 'terra'; }; const PANO = () => C.finta ? C.finta.pano : M.S.pano || 'mare';
const pr = C.pr = (v, x, y, z) => { const c = CAM[v], d = [x - c.p[0], y - c.p[1], z - c.p[2]], o = a => d[0] * a[0] + d[1] * a[1] + d[2] * a[2], k = o(c.fw), a = o(c.rt) / k / c.t / (W / H), b = o(c.up) / k / c.t; return { x: (a + 1) / 2 * W, y: (1 - b) / 2 * H - c.vs * H, d: k, m: H / 2 / c.t / k }; };
// ---------- immagini ----------
const IMG = {}; const url = k => 'img/' + k + '.webp'; C.url = url;
const FO = G.FOGLI || {};   // disegni piccoli raccolti in fogli
const TENUTI = new Map(), VUOTO = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; let peso = 0;
function tieni(k, i) { const b = i.naturalWidth * i.naturalHeight * 4; TENUTI.set(k, [i, b]); peso += b; for (const [q, [im, n]] of TENUTI) { if (peso < 56e6 || q === k) break; TENUTI.delete(q); peso -= n; delete IMG[q]; im.onload = im.onerror = null; im.src = VUOTO; } }
const riusa = k => { const f = FO[k] ? FO[k][0] : k, t = TENUTI.get(f); if (t) { TENUTI.delete(f); TENUTI.set(f, t); } };
const fdim = {}; const carica = C.carica = k => FO[k] ? carica(FO[k][0]) : IMG[k] || (IMG[k] = new Promise(ok => { if (!G.META[k] && !(G.FDIM && G.FDIM[k])) return ok(null); const i = new Image(); i.onload = () => { if (LEGG) tieni(k, i); ok(i); }; i.onerror = () => { delete IMG[k]; ok(null); }; i.src = url(k); }));
let coda = Promise.resolve(), tela = null;
// telefono: si compone fuori scena un disegno per volta, poi si mostra tutto insieme
async function componi(cv, chiavi, firma) {
  if (cv.dataset.f !== firma) return; let a = 0, b = 0, c = W, d = H; if (cv.stretto) { a = W; b = H; c = d = 0; for (const k of chiavi) { const m = G.META[k]; if (m) { a = Math.min(a, m[0]); b = Math.min(b, m[1]); c = Math.max(c, m[0] + m[2]); d = Math.max(d, m[1] + m[3]); } } if (c <= a) { a = b = 0; c = d = 1; } }
  if (!tela) { tela = document.createElement('canvas'); tela.width = Math.round(W * R); tela.height = Math.round(H * R); } const g = tela.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, tela.width, tela.height); g.setTransform(R, 0, 0, R, -a * R, -b * R); g.imageSmoothingQuality = 'high';
  for (const k of chiavi) { const i = await carica(k), m = G.META[k], q = FO[k]; if (i && i.decode && !i.pronta) { try { await i.decode(); i.pronta = 1; } catch (e) { /* si disegna lo stesso */ } } if (cv.dataset.f !== firma) return; if (!i || !m) continue; riusa(k); if (q) g.drawImage(i, q[1], q[2], m[2], m[3], m[0], m[1], m[2], m[3]); else g.drawImage(i, m[0], m[1]); }
  const w = Math.max(1, Math.round((c - a) * R)), h = Math.max(1, Math.round((d - b) * R)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } if (cv.stretto) cv.style.cssText = `left:${a}px;top:${b}px;width:${c - a}px;height:${d - b}px`; const o = cv.getContext('2d'); o.clearRect(0, 0, w, h); o.drawImage(tela, 0, 0, w, h, 0, 0, w, h); cv.dataset.ok = 1;
}
const libera = n => { for (const c of C.v[n].m.querySelectorAll('canvas')) { c.width = c.height = 1; delete c.dataset.f; delete c.dataset.ok; } };
async function disegna(cv, chiavi, dolce) {
  const firma = chiavi.join('|'); if (cv.dataset.f === firma) return; cv.dataset.f = firma; if (LEGG) return coda = coda.then(() => componi(cv, chiavi, firma)).catch(e => console.error(e)); const im = await Promise.all(chiavi.map(carica)); if (cv.dataset.f !== firma) return;
  if (dolce && cv.dataset.ok && !C.calmo()) { const v = cv.cloneNode(); v.className = 'strato via'; v.getContext('2d').drawImage(cv, 0, 0); v.removeAttribute('data-f'); cv.after(v); v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dolce, easing: 'ease-in-out' }).onfinish = () => v.remove(); }
  let ox = 0, oy = 0; if (cv.stretto) {   // gli strati di tavoli e sedie occupano solo lo spazio che serve
    let a = W, b = H, c = 0, d = 0; im.forEach((i, n) => { if (i) { const m = G.META[chiavi[n]]; a = Math.min(a, m[0]); b = Math.min(b, m[1]); c = Math.max(c, m[0] + m[2]); d = Math.max(d, m[1] + m[3]); } }); if (c <= a) { a = b = 0; c = d = 1; } ox = a; oy = b; cv.width = c - a; cv.height = d - b; cv.style.cssText = `left:${a}px;top:${b}px;width:${c - a}px;height:${d - b}px`;
  }
  const g = cv.getContext('2d'); g.clearRect(0, 0, W, H); im.forEach((i, n) => { if (i) { const m = G.META[chiavi[n]], q = FO[chiavi[n]]; if (q) g.drawImage(i, q[1], q[2], m[2], m[3], m[0] - ox, m[1] - oy, m[2], m[3]); else g.drawImage(i, m[0] - ox, m[1] - oy); } }); cv.dataset.ok = 1;
}
// un singolo disegno come elemento, anche quando sta dentro un foglio
C.stile = (k, w) => { const m = G.META[k], q = FO[k]; if (!m) return ''; const s = w / m[2]; if (!q) return `width:${w}px;height:${m[3] * s}px;background:url(${url(k)}) 0 0/100% 100% no-repeat;`; const d = G.FDIM[q[0]]; return `width:${w}px;height:${m[3] * s}px;background:url(${url(q[0])}) ${-q[1] * s}px ${-q[2] * s}px/${d[0] * s}px ${d[1] * s}px no-repeat;`; };
// come sfondo che si adatta alla larghezza del riquadro
C.sfondo = k => { const m = G.META[k], q = FO[k]; if (!m) return ''; if (!q) return `aspect-ratio:${m[2]}/${m[3]};background:url(${url(k)}) 0 0/100% 100% no-repeat;`; const d = G.FDIM[q[0]], pc = (a, b) => b > 0 ? a / b * 100 : 0; return `aspect-ratio:${m[2]}/${m[3]};background:url(${url(q[0])}) ${pc(q[1], d[0] - m[2])}% ${pc(q[2], d[1] - m[3])}%/${d[0] / m[2] * 100}% ${d[1] / m[3] * 100}% no-repeat;`; };
C.icona = (k, lato) => { const m = G.META[k]; if (!m) return ''; const s = Math.min(lato / m[2], lato / m[3]); return `<i class="sp" style="${C.stile(k, m[2] * s)}"></i>`; };
// ---------- costruzione dei tre punti di vista ----------
const strato = p => { const c = $('canvas', 'strato', p); c.width = LEGG ? 1 : W; c.height = LEGG ? 1 : H; c.setAttribute('aria-hidden', 'true'); return c; };
C.monta = radice => {
  C.radice = radice; for (const n of ['fuori', 'banco', 'sala', 'tavolo']) { const s = $('section', 'vista ' + n, radice), m = $('div', 'mondo', s); s.hidden = true; C.v[n] = { s, m }; }
  let v = C.v.fuori; v.cielo = $('div', 'cielo', v.m); v.stelle = $('div', 'stelle', v.m); v.fondo = strato(v.m); v.sopra = strato(v.m); v.scritta = $('div', 'scritta', v.m); v.pioggia = $('div', 'pioggia fuoriP', v.m); v.porta = $('button', 'porta', v.m); v.porta.setAttribute('aria-label', 'Apri la porta ed entra');
  v = C.v.banco; v.largo = $('div', 'largo', v.m); v.pioggia = $('div', 'pioggia', v.m); v.stanza = strato(v.m); v.addobbi = $('div', 'addobbi', v.m); v.gente = $('div', 'gente', v.m); v.fronte = strato(v.m); v.cassa = $('div', 'schermo', v.m); v.pezzi = $('div', 'pezzi', v.m); v.sopra = $('div', 'gente avanti', v.m); v.punti = $('div', 'punti', v.m);
  v = C.v.sala; v.largo = $('div', 'largo', v.m); v.pioggia = $('div', 'pioggia', v.m); v.stanza = strato(v.m); v.addobbi = $('div', 'addobbi', v.m); v.dietro = $('div', 'gente', v.m); v.fronte = strato(v.m); v.str = {}; for (const k of [1, 2, 3, 4]) { const q = v.str[k] = {}; q.sed = strato(v.m); q.sed.stretto = 1; q.gente = $('div', 'gente', v.m); q.tav = strato(v.m); q.tav.stretto = 1; q.cose = $('div', 'gente cose', v.m); } v.pezzi = $('div', 'pezzi', v.m); v.punti = $('div', 'punti', v.m); C.montaTavolo();
  for (const n in C.v) C.v[n].tinta = $('div', 'tinta', C.v[n].m); posaCassa(); misura(); addEventListener('resize', misura);
};
const CENTRO = { banco: .5, sala: .3, fuori: .5, tavolo: .5 }; let scala = 1; C.limita = n => { const c = CENTRO[M.vista]; return C.pan = Math.max(-c, Math.min(1 - c, n)); };
// sposta solo la vista accesa: costa pochissimo, anche a ogni fotogramma
C.sposta = () => { const v = C.v[M.vista], x = -C.ecc * (CENTRO[M.vista] + C.pan); v.x = x; v.m.style.transform = `translate(${x}px,${v.y}px) scale(${scala})`; };
 C.scala = () => scala; C.pan = 0;
function misura() {
  const vw = innerWidth, vh = innerHeight, stretto = vw / vh < 1.15; const s = stretto ? Math.max(vw / W, vh * .56 / H) : Math.max(vw / W, vh / H); scala = s; document.documentElement.classList.toggle('stretto', stretto); C.stretto = stretto; document.documentElement.style.setProperty('--scena', Math.round(H * s) + 58 + 'px'); const ex = Math.max(0, W * s - vw); C.ecc = ex;
  for (const n in C.v) { const al = { banco: vh < 480 ? .5 : .86, sala: .7, fuori: .62, tavolo: .4 }[n], ey = H * s - vh, y = stretto ? 58 : -ey * al, c = CENTRO[n]; const x = -ex * Math.max(0, Math.min(1, c + C.pan)); C.v[n].m.style.transform = `translate(${x}px,${y}px) scale(${s})`; C.v[n].x = x; C.v[n].y = y; } di();
} C.misura = misura;
const di = () => M.di('misura');
C.aSchermo = (n, x, y) => ({ x: C.v[n].x + x * scala, y: C.v[n].y + y * scala });
// ---------- luce e colori dell'ora ----------
let ultimaLuce = ''; const VELI = { alba: 'rgba(255,150,80,.07)', giorno: '', tramonto: 'rgba(230,110,90,.06)', notte: 'rgba(60,40,110,.07)', pioggia: 'rgba(70,90,120,.13)' }, TINTE = { alba: 'rgb(255,232,212)', giorno: 'rgb(255,255,255)', tramonto: 'rgb(255,238,228)', notte: 'rgb(236,228,240)', pioggia: 'rgb(214,220,228)' }, CIELI = { alba: 'linear-gradient(#9fbdd6,#f3cdb2 70%)', giorno: 'linear-gradient(#6db4e0,#d3ecf3 70%)', tramonto: 'linear-gradient(#6a74ab,#e6aaa2 75%)', notte: 'linear-gradient(#131a34,#3a4269 80%)', pioggia: 'linear-gradient(#8a98a4,#bfc8ca 70%)' };
const arr = k => C.finta ? C.finta.arr[k] || 0 : C.prova && C.prova.s === k ? C.prova.v : M.S.arr[k], att = k => C.finta ? 0 : C.prova && C.prova.a === k ? C.prova.v : M.S.attr[k]; // quello che si vede fuori: panorami larghi con l'orizzonte all'altezza degli occhi
// il colore con cui finisce in basso ogni panorama: continua sotto, dietro le ringhiere
const TERRA = { mare: { alba: '#ceb8a4', giorno: '#dccdb7', tramonto: '#a88f83', notte: '#4a4552', pioggia: '#a59c8f' }, citta: { alba: '#dcbf9f', giorno: '#d8ccb7', tramonto: '#b99188', notte: '#49485d', pioggia: '#abaa9f' }, colle: { alba: '#d8ba8f', giorno: '#dacaa9', tramonto: '#b68e79', notte: '#484552', pioggia: '#aeaa95' }, porto: { alba: '#cca982', giorno: '#c7b396', tramonto: '#ab806e', notte: '#443e4a', pioggia: '#9e9682' } };
const panorama = C.panorama = (n, pan, dolce) => {
  const v = C.v[n], lu = PANO(), sg = SA(), k = { banco: 'a', sala: 'v', tavolo: 'd' }[n];
  const f = 'P-' + lu + '-' + pan; if (v.largo.dataset.f === f + sg.v) return; v.largo.dataset.f = f + sg.v; const c = CAM[n], o = pr(n, c.p[0] + c.fw[0] * 500, c.p[1], c.p[2] + c.fw[2] * 500).y, w = { banco: 2700, sala: 2500, tavolo: 2900 }[n], h = w / 3, x = -(w - W) * { banco: .5, sala: .3, tavolo: .8 }[n]; v.largo.style.cssText = `left:${x}px;top:${o - h * 560 / 1024}px;width:${w}px;height:${h}px;background-image:url(${url(f)});box-shadow:0 ${Math.round(h * .7)}px ${TERRA[lu][pan]}`; v.s.style.setProperty('--sopra', PCOL[pan][0]); v.s.style.setProperty('--sotto', PCOL[pan][1]);
}; const PCOL = { alba: ['#8fb4d6', '#b9a68c'], giorno: ['#3f9fdd', '#c9b28c'], tramonto: ['#5f6fa8', '#8a7468'], notte: ['#141c38', '#2f2d3c'], pioggia: ['#8c9aa6', '#93897a'] };
C.aggiorna = (dolce = 900, qui = M.vista) => {
  const S = M.S; if (!S) return; const l = M.luce(), piove = S.meteo === 'pioggia', lu = l === 'tramonto' || l === 'notte' ? 'sera' : 'giorno', pan = piove && (l === 'giorno' || l === 'alba') ? 'pioggia' : l, tin = piove && lu === 'giorno' ? 'pioggia' : l; C.lu = lu; document.documentElement.dataset.luce = lu;
  for (const n in C.v) { C.v[n].tinta.style.backgroundColor = LEGG ? VELI[tin] : TINTE[tin]; C.v[n].tinta.hidden = tin === 'giorno'; C.v[n].pioggia.hidden = !piove; } if (l + piove !== ultimaLuce) { ultimaLuce = l + piove; dolce = Math.max(dolce, 1600); }
  const n = qui, v = C.v[n];
  if (n === 'fuori') { v.cielo.style.background = CIELI[tin === 'pioggia' ? 'pioggia' : l]; v.stelle.hidden = l !== 'notte' || piove; const p = 'C-' + lu + '-'; disegna(v.fondo, [p + 'facciata-' + arr('facciata')], dolce); disegna(v.sopra, [p + 'tenda-' + arr('tenda'), p + 'insegna-' + arr('insegna')], dolce); C.insegna(); v.scritta.dataset.t = arr('insegna'); v.m.dataset.luogo = PANO(); }
  if (n === 'banco') { const p = SA().a + '-' + lu + '-'; panorama(n, pan, dolce); C.addobbi(n); disegna(v.stanza, [p + 'pareti-' + arr('pareti'), p + 'pavimento-' + arr('pavimento'), p + 'sedL-' + arr('sedie'), p + 'tavL-' + arr('tavoli'), p + 'sedV-' + arr('sedie'), p + 'tavV-' + arr('tavoli'), p + 'piante-' + arr('piante'), p + 'lampade-' + arr('lampade')], dolce); C.bancone(dolce); }
  if (n === 'sala') { const p = SA().v + '-' + lu + '-'; panorama(n, pan, dolce); C.addobbi(n); disegna(v.stanza, [p + 'pareti-' + arr('pareti'), p + 'pavimento-' + arr('pavimento'), p + 'quadri-' + arr('quadri'), p + 'piante-' + arr('piante'), p + 'lampade-' + arr('lampade')], dolce);
    const mc = att('macchina'); disegna(v.fronte, [p + 'bancone-' + arr('bancone'), p + 'macchina-' + mc, ...(mc < 2 ? [p + 'macinino'] : []), ...(att('spremi') ? [p + 'spremi-1'] : []), ...(att('aper') ? [p + 'aper-1'] : []), p + 'sgabelli'], dolce); C.tavoli(dolce); }
  if (n === 'tavolo') C.aggiornaTavolo(lu, pan, dolce);
};
// sui tavoli c'è quello che le persone hanno preso davvero, e dopo le tazze vuote
const SULT = { t: ['A', 'P-caffe-0', .082], cappuccino: ['A', 'P-cappuccino-0', .088], d: ['D', 'Q-mcornetto', .075], torta: ['D', 'Q-mfetta', .1], v: ['D', 'Q-mtramezzino', .09], b: ['A', 'P-spremuta-0', .15], s: ['A', 'P-spritz-0', .19], analcolico: ['A', 'P-analcolico-0', .19], coca: ['A', 'P-coca-0', .23], pepsi: ['A', 'P-pepsi-0', .23], acqua: ['A', 'P-acqua-0', .24], frizz: ['A', 'P-frizz-0', .24], chinotto: ['A', 'P-chinotto-0', .21], limone: ['A', 'P-limone-0', .21], vt: ['D', 'Q-mvuota', .075], vd: ['D', 'Q-mpiatto', .072], vb: ['D', 'Q-mbicchiere', .13] };
C.tavoli = dolce => {
  const v = C.v.sala, p = SA().v + '-' + C.lu + '-'; for (const k of [1, 2, 3, 4]) { const q = k === 3 ? 'V' : k; disegna(v.str[k].sed, [p + 'sed' + q + '-' + arr('sedie')], dolce); disegna(v.str[k].tav, [p + 'tav' + q + '-' + arr('tavoli')], dolce); } C.cose();
};
C.cose = () => {
  if (C.finta) { for (const k of [1, 2, 3, 4]) { C.v.sala.str[k].cose.innerHTML = ''; C.v.sala.str[k].cose.k = ''; } return; } const h = { 1: '', 2: '', 3: '', 4: '' }; M.tavoli.forEach((t, i) => { const [x, z, st, ve] = M.TAVOLI[i], per = [0, 0], l = []; for (const c of t.cose) { const a = c.s ? -1 : 1, n = t.cose.filter(y => y.s === c.s).length, q = (per[c.s]++ - (n - 1) / 2) * .2, X = ve === 'z' ? x + q : x - a * .19, Z = ve === 'z' ? z + a * .17 : z + q; const ki = M.COSA[c.p], r = SULT[c.v ? ki === 't' ? 'vt' : ki === 'd' || ki === 'v' ? 'vd' : 'vb' : SULT[c.p] ? c.p : ki], w = pr('sala', X, .757, Z), key = r[0] + '-' + C.lu + '-' + r[1], m = G.META[key]; if (!m) continue; const hp = r[2] * w.m * 1.4, wp = hp * m[2] / m[3]; l.push([w.d, `<i class="sp" style="${C.stile(key, wp)}left:${(w.x - wp / 2).toFixed(1)}px;top:${(w.y - hp + hp * .12).toFixed(1)}px"></i>`]); } h[st] += l.sort((a, b) => b[0] - a[0]).map(x => x[1]).join(''); });
  for (const k of [1, 2, 3, 4]) { const e = C.v.sala.str[k].cose; if (e.k !== h[k]) { e.k = h[k]; e.innerHTML = h[k]; } }
};
C.insegna = () => { const S = M.S, e = C.v.fuori.scritta, t = (S.logo ? '1' + S.logo : '') + S.nome; if (e.dataset.k === t) return; e.dataset.k = t; e.textContent = ''; if (S.logo) { const l = $('span', 'marchio', e, C.logo(S.logo)); l.setAttribute('aria-hidden', 'true'); } $('span', '', e).textContent = S.nome; e.style.fontSize = Math.min(78, 1500 / (S.nome.length + (S.logo ? 3 : 0))) + 'px'; };
C.logo = i => i ? `<svg viewBox="0 0 64 64" class="logo">${D.LOGHI[i - 1][1]}</svg>` : '';
// addobbi delle feste: bandierine e lucine appese alle pareti
C.quale = () => { const S = M.S, f = M.festa(), d = M.data(); if (d.m === 11 && d.g >= 8 || d.m === 0 && d.g <= 6) return 'natale'; if (!f) return null; return f.loro ? 'festa' : { 'Carnevale': 'carnevale', 'San Valentino': 'amore', 'Pasqua': 'pasqua', 'Pasquetta': 'pasqua', 'Festa della Liberazione': 'tricolore', 'Festa della Repubblica': 'tricolore', 'Ferragosto': 'mare' }[f.nome] || null; };
C.addobbi = n => {
  const v = C.v[n], q = C.finta ? null : C.quale(), s = SA(), k = q + s.v + n + (C.lu || ''); if (v.addobbi.dataset.k === k) return; v.addobbi.dataset.k = k; v.addobbi.innerHTML = ''; if (!q) return; const col = D.ADDOBBI[q], luci = q === 'natale', o = [], y = s.h - .12, tratti = n === 'sala' ? [[[s.xl + .1, y, -2.12], [s.xr - .1, y, -2.12], 5], ...(s.aperto ? [] : [[[s.xl + .08, y, -2], [s.xl + .08, y, s.z - 2.4], 4]])] : [[[-4.9, 3.02, 5.9], [5.1, 3.02, 5.9], 5]];
  for (const [a, b, c] of tratti) for (let i = 0; i < c; i++) { let pt = []; const N = 9; for (let j = 0; j <= N; j++) { const t = (i + j / N) / c, u = j / N, sag = .15 * 4 * u * (1 - u), w = pr(n, a[0] + (b[0] - a[0]) * t, a[1] - sag, a[2] + (b[2] - a[2]) * t); if (w.d < 1.2) continue; pt.push(w); } if (pt.length < 2) continue; o.push(`<path d="M${pt.map(w => w.x.toFixed(1) + ' ' + w.y.toFixed(1)).join('L')}" fill="none" stroke="#6b4a35" stroke-width="2"/>`); pt.slice(0, -1).forEach((w, j) => { const z = pt[j + 1], cx = (w.x + z.x) / 2, cy = (w.y + z.y) / 2, m = w.m, cc = col[(i * N + j) % col.length]; o.push(luci ? `<circle class="lucina" style="animation-delay:${-(j * .37 % 2.6)}s" cx="${cx}" cy="${cy + m * .035}" r="${m * .03}" fill="${cc}" stroke="#4a2c26" stroke-width="1"/>` : `<path d="M${w.x + (z.x - w.x) * .12} ${w.y + (z.y - w.y) * .12}L${w.x + (z.x - w.x) * .88} ${w.y + (z.y - w.y) * .88}L${cx} ${cy + m * .17}Z" fill="${cc}" stroke="#4a2c26" stroke-width="1.6" stroke-linejoin="round"/>`); }); }
  v.addobbi.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${o.join('')}</svg>`;
};
C.bancone = dolce => {
  const v = C.v.banco, p = 'A-' + C.lu + '-', S = M.S, l = [p + 'bancone-' + arr('bancone')], mc = att('macchina'); if (att('spremi')) l.push(p + 'spremi-1'); if (att('aper')) l.push(p + 'aper-1'); l.push(p + 'macchina-' + mc); if (mc < 2) l.push(p + 'macinino'); l.push(p + 'bricco');
  for (const q of ['tramezzino', 'cornetto', 'bombolone', 'acqua', 'coca', 'pepsi', 'frizz', 'chinotto', 'limone']) { const n = S.vet[q] || 0, cap = D.PROD[q].cap; for (let i = cap - 1; i >= 0; i--) if (i < n) l.push(p + 'P-' + q + '-' + i); } if (S.vet.torta > 0) l.push(p + 'P-' + M.dolce() + '-0'); if ((S.scorte.coca || 0) > 1) l.push(p + 'P-lattina-0'); disegna(v.fronte, l, dolce);
};
// riquadro di un prodotto o attrezzo sul fondale
C.riquadro = nomi => { let a = 1e9, b = 1e9, c = -1, d = -1; for (const n of nomi) { const m = G.META['A-giorno-' + n]; if (!m) continue; const q = m.length > 4 ? m.slice(4) : m; a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0] + q[2]); d = Math.max(d, q[1] + q[3]); } return { x: a, y: b, w: c - a, h: d - b }; };
C.pezzo = (nome, padre, dx = 0, dy = 0) => { const k = 'A-' + (C.lu || 'giorno') + '-' + nome, m = G.META[k]; if (!m) return $('i', '', padre); const i = $('div', 'pezzo', padre); i.style.cssText = C.stile(k, m[2]) + `left:${m[0] + dx}px;top:${m[1] + dy}px`; return i; };
// ---------- lo schermo della cassa segue la prospettiva ----------
function posaCassa() {
  const ry = .1, rx = .32, g = (x, y) => { let q = [x, y, -.0098]; q = [q[0], q[1] * Math.cos(rx) - q[2] * Math.sin(rx), q[1] * Math.sin(rx) + q[2] * Math.cos(rx)]; q[1] += .27; q[2] += .03; q = [q[0] * Math.cos(ry) + q[2] * Math.sin(ry), q[1], -q[0] * Math.sin(ry) + q[2] * Math.cos(ry)]; return pr('banco', q[0] + .46, q[1] + .94, q[2] + .02); };
  const w = 320, h = 200, P = [g(.1675, .105), g(-.1675, .105), g(-.1675, -.105), g(.1675, -.105)], [p0, p1, p2, p3] = P, dx1 = p1.x - p2.x, dx2 = p3.x - p2.x, sx = p0.x - p1.x + p2.x - p3.x, dy1 = p1.y - p2.y, dy2 = p3.y - p2.y, sy = p0.y - p1.y + p2.y - p3.y, de = dx1 * dy2 - dx2 * dy1, gg = (sx * dy2 - dx2 * sy) / de, hh = (dx1 * sy - sx * dy1) / de, a = p1.x - p0.x + gg * p1.x, b = p3.x - p0.x + hh * p3.x, d = p1.y - p0.y + gg * p1.y, e = p3.y - p0.y + hh * p3.y; C.v.banco.cassa.style.cssText = `width:${w}px;height:${h}px;transform:matrix3d(${[a / w, d / w, 0, gg / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, p0.x, p0.y, 0, 1].join()})`; C.cassaBox = { x: Math.min(p0.x, p3.x), y: p0.y, w: p1.x - p0.x, h: p3.y - p0.y };
}
// ---------- persone ----------
const SVG = {}, foto = (tipo, o) => { const k = tipo + JSON.stringify(o); return SVG[k] || (SVG[k] = (() => { const s = tipo === 'seduto' ? FIG.seduto(o) : tipo === 'gatto' ? FIG.gatto(o.s) : FIG.persona(tipo === 'dietro' ? Object.assign({}, o, { dietro: 1 }) : o); return URL.createObjectURL(new Blob([s.svg], { type: 'image/svg+xml' })); })()); }; C.foto = foto;
C.ritratto = o => foto('persona', o);
const facile = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, vivi = { banco: new Map(), sala: new Map() };
// chi parla al tavolo si muove appena, come quando si racconta qualcosa
M.su('parla', ({ c, ms }) => { if (M.vista !== 'sala' || c.st !== 'seduto' || C.calmo()) return; const e = C.v.sala && C.v.sala.s.querySelector(`.persona[data-id="${c.id}"] .corpo img`); if (!e) return; e.style.transformOrigin = '50% 90%'; const g = c.sedia % 2 ? -1 : 1; e.animate([{ rotate: '0deg' }, { rotate: 1.3 * g + 'deg' }, { rotate: .3 * g + 'deg' }, { rotate: 1 * g + 'deg' }, { rotate: '0deg' }], { duration: Math.min(ms || 3200, 3200), easing: 'ease-in-out' }); });
function figura(padre, cls) { const e = $('div', 'persona ' + (cls || ''), padre); e.im = $('img', '', $('div', 'corpo', e)); e.im.alt = ''; e.im.draggable = false; return e; }
function posa(e, n, x, y, z, h, src, flip, passo, rap = .42 / 1.034) {
  const p = pr(n, x, y, z), hp = p.m * h; if (e.src !== src) { e.src = src; e.im.src = src; } const base = e.h0 || (e.h0 = Math.min(1500, hp)); if (!e.w) { e.w = 1; e.style.width = base * rap + 'px'; e.style.height = base + 'px'; } const bob = passo ? Math.abs(Math.sin(passo * 6)) * -.012 * hp : 0, inc = passo ? Math.sin(passo * 6) * .9 : 0;
  e.style.transform = `translate(${(p.x - base * rap / 2).toFixed(1)}px,${(p.y - base + bob).toFixed(1)}px) rotate(${inc.toFixed(2)}deg) scale(${(hp / base * (flip || 1)).toFixed(4)},${(hp / base).toFixed(4)})`; e.style.zIndex = Math.round(2000 - p.d * 100); e.testa = { x: p.x, y: p.y - hp * .93, h: hp }; return p;
}
C.testa = (id, n = M.vista) => { const e = vivi[n] && vivi[n].get(id); return e && e.testa; }; C.elem = (id, n = M.vista) => vivi[n] && vivi[n].get(id);
const accantoAsp = (ridi, sed) => { const a = M.accanto(), b = sed && a === 'emma' ? FIG.EMMA_S : FIG.CAST[a]; return Object.assign({}, b, { ridi: ridi ? 1 : 0 }); }; C.accantoAsp = accantoAsp;
const MUSICO = { tavolo: 1, chitarra: 1, stile: 'corto', capelli: ['#5a3a28', '#3f281c'], pelle: ['#efc4a2', '#d99f7c'], maglia: '#7d9785', maglia2: '#5f7a69', pant: '#54607e', cinta: '#4a352b', scarpe: '#5a3c2c', giu: 1 }; let musicoE = null, gattoE = {}, baristaE = null, aiutoE = null, battito = 0;
C.gattoPosto = 'terra'; const POSTI_G = { terra: { n: ['sala'], h: .46, s: 1 }, vetrina: { n: ['banco', 'sala'], p: [1.3, 1.287, .0], h: .34, s: 1 }, sgabello: { n: ['sala'], p: [-1.4, .8, 1.0], h: .36, s: 1 }, davanzale: { n: ['sala'], h: .36, s: 1 } }, doveG = k => k === 'terra' ? [SA().gatto[0], 0, SA().gatto[1]] : k === 'davanzale' ? SA().v === 'E' ? [-3.36, .58, .35] : [-4.86, .88, 1.72] : POSTI_G[k].p; C.POSTI_G = POSTI_G;
C.cambiaGatto = () => { const l = Object.keys(POSTI_G).filter(k => k !== C.gattoPosto && (k !== 'davanzale' || 'BE'.includes(SA().v))); C.gattoPosto = M.vista === 'banco' && Math.random() < .4 ? 'vetrina' : l[Math.floor(Math.random() * l.length)]; };
const stratoDi = (x, z) => { const d = pr('sala', x, 0, z).d; const q = SA().soglie; return d > q[0] ? 1 : d > q[1] ? 2 : d > q[2] ? 3 : 4; };
// chi parla deve stare dentro lo schermo, non oltre il bordo
M.inquadra = c => { const t = C.testa(c.id, 'sala'); if (!t) return false; const q = C.aSchermo('sala', t.x, t.y); return q.x > 30 && q.x < innerWidth - 30 && q.y > 70; };
C.fotogramma = (dt, t) => {
  const n = M.vista, v = C.v[n]; if (n === 'fuori' || !M.S) return; if (n === 'tavolo') return C.alTavolo(dt, t); const mia = vivi[n]; battito += dt;
  const visti = new Set(); if (C.finta) { if (musicoE) { musicoE.remove(); musicoE = null; } for (const [id, e] of mia) { e.remove(); mia.delete(id); } if (baristaE) { baristaE.remove(); baristaE = null; } if (gattoE[n]) { gattoE[n].remove(); gattoE[n] = null; } return; }
  for (const c of n === 'sala' ? [...M.clienti, ...M.camerieri] : M.clienti) {
    if (c.t < 0) continue; const banco = n === 'banco', sed = c.st === 'seduto', s = sed && (banco ? M.sedieB(c.sedia) : M.SEDIE[c.sedia]); if (sed && !s) continue; visti.add(c.id); let e = mia.get(c.id); if (!e) { e = figura(banco ? v.gente : v.str[1].gente); mia.set(c.id, e); e.dataset.id = c.id; if (c.st !== 'entra') e.classList.add('gia'); }
    let x, z; if (sed) { x = s[0]; z = s[1]; if (e.sed && e.ferma === c.sedia) continue; e.ferma = c.sedia; if (!e.sed) { e.sed = 1; e.h0 = 0; e.w = 0; } posa(e, n, x, 0, z, 1.72, foto('seduto', c.asp), banco ? -s[2] : s[2], 0, .44 / 1.034); e.style.opacity = ''; }
    else {
      if (e.sed) { e.ferma = null; e.sed = 0; e.h0 = 0; e.w = 0; } const w = M.dove(c, banco), f = CAM[n].fw; x = w.x; z = banco ? Math.min(6, w.z) : w.z; let via; if (w.ferma) via = ['entra', 'attesa', 'paga'].includes(c.st) ? !banco : c.st === 'aspetta' ? !banco && c.id % 2 : c.st === 'opera' ? c.id % 2 : false; else { const l = Math.hypot(w.dx, w.dz) || 1; via = (w.dx * f[0] + w.dz * f[2]) / l > .12; }
      const as = c.porta && c.porta.length ? (c.aspP && c.aspP.k === c.porta.join('') ? c.aspP : c.aspP = Object.assign({}, c.asp, { reggi: c.porta.join(''), k: c.porta.join('') })) : c.asp; posa(e, n, x, 0, z, c.h, foto(via ? 'dietro' : 'persona', as), 1, w.ferma ? 0 : c.t); const op = c.st === 'esce' ? Math.min(1, (c.dur - c.t) / .5) : c.st === 'entra' || c.ospite ? Math.min(1, c.t / .5) : 1; e.style.opacity = op < 1 ? op : '';
    }
    if (!banco) { const st = sed ? M.TAVOLI[M.SEDIE[c.sedia][3]][2] : stratoDi(x, z), q = v.str[st].gente; if (e.parentNode !== q) q.appendChild(e); }
  }
  for (const [id, e] of mia) if (!visti.has(id)) { e.remove(); mia.delete(id); }
  if (n === 'sala') { const b = M.alBanco(); if (!baristaE || baristaE.chi !== b.id) { baristaE && baristaE.remove(); baristaE = figura(v.dietro, 'barista'); baristaE.chi = b.id; } posa(baristaE, n, .2 + Math.sin(battito * .16) * .28, 0, -.72, b.h, foto('persona', b.asp)); }
  // la chitarra nell'angolo, nelle sere con la musica
  if (n === 'sala') { const S = M.S, ci = S.serata === 'musica' && S.ora >= 1080 && S.fase !== 'chiuso', d = SA().musica; if (ci) { const st = stratoDi(d[0], d[1]); if (!musicoE || !musicoE.isConnected) { musicoE = figura(v.str[st].gente, 'musico'); musicoE.im.style.transformOrigin = '50% 98%'; if (!C.calmo()) musicoE.im.animate([{ rotate: '-.7deg' }, { rotate: '.8deg' }], { duration: 1500, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' }); } posa(musicoE, n, d[0], 0, d[1], 1.75, foto('persona', MUSICO)); } else if (musicoE) { musicoE.remove(); musicoE = null; } }
  if (n === 'banco') { if (M.aiuto) { if (!aiutoE || aiutoE.chi !== M.accanto()) { aiutoE && aiutoE.remove(); aiutoE = figura(v.sopra, 'aiuto'); aiutoE.chi = M.accanto(); requestAnimationFrame(() => aiutoE && aiutoE.classList.add('qui')); } posa(aiutoE, n, 1.52, 0, -.72, 1.7, foto('persona', accantoAsp(1))); C.aiutoTesta = aiutoE.testa; } else if (aiutoE) { const e = aiutoE; aiutoE = null; e.classList.remove('qui'); setTimeout(() => e.remove(), 700); } }
  const g = POSTI_G[C.gattoPosto]; let ge = gattoE[n]; if (g.n.includes(n)) { const gp = doveG(C.gattoPosto), dove = n === 'banco' ? v.sopra : C.gattoPosto === 'davanzale' ? v.dietro : v.str[C.gattoPosto === 'terra' ? stratoDi(gp[0], gp[2]) : 1].gente; if (!ge || ge.dove !== C.gattoPosto) { ge && ge.remove(); ge = gattoE[n] = figura(dove, 'gatto'); ge.dove = C.gattoPosto; } posa(ge, n, gp[0], gp[1] - g.h * 14 / 380, gp[2], g.h, foto('gatto', { s: g.s }), 1, 0, 420 / 380); C.gattoTesta = ge.testa; } else { if (ge) { ge.remove(); gattoE[n] = null; } C.gattoTesta = null; } C.gattoEl = gattoE[n];
};
C.pulisci = () => { for (const n of ['banco', 'sala']) { for (const e of vivi[n].values()) e.remove(); vivi[n].clear(); } if (aiutoE) { aiutoE.remove(); aiutoE = null; } if (baristaE) { baristaE.remove(); baristaE = null; } for (const n in gattoE) if (gattoE[n]) { gattoE[n].remove(); gattoE[n] = null; } };
// ---------- passaggio da una vista all'altra ----------
// telefono: mentre si è di qua si prepara di nascosto l'altra vista, così il passaggio è immediato
let scalda = 0;
C.vai = async (n, subito) => {
  clearTimeout(scalda); if (LEGG && n !== 'fuori') scalda = setTimeout(() => { const o = n === 'banco' ? 'sala' : 'banco'; if (M.vista === n && !C.finta && M.S.fase !== 'chiuso') C.aggiorna(0, o); }, 2200);
  const da = M.vista, a = C.v[n]; M.vista = n; C.pan = 0; misura(); a.s.hidden = false; a.s.style.visibility = da === n ? '' : 'hidden'; C.aggiorna(0); C.fotogramma(0, performance.now()); for (const k in C.v) C.v[k].s.classList.toggle('attiva', k === n);
  const att = [...a.m.querySelectorAll(':scope > canvas')].filter(c => c.dataset.f && !c.dataset.ok), lim = Date.now() + 9000; while (att.some(c => !c.dataset.ok) && Date.now() < lim) await new Promise(r => setTimeout(r, 30)); a.s.style.visibility = ''; if (M.vista !== n) return; try { localStorage.setItem('il-solito-vista', n); } catch (e) { /* pazienza */ }
  if (subito || da === n || C.calmo()) { for (const k in C.v) if (k !== n) C.v[k].s.hidden = true; if (LEGG && n !== 'fuori') libera('fuori'); return; }
  if (C.giraTavolo(da, n)) {   // ci si gira sulla sedia: la vista scorre di lato
    const b = C.v[da], k = n === 'tavolo' ? 1 : -1, o = { duration: 900, easing: 'cubic-bezier(.45,.05,.2,1)' }; a.s.style.zIndex = b.s.style.zIndex = ''; b.s.animate([{ transform: 'none' }, { transform: `translateX(${-100 * k}%)` }], o); await a.s.animate([{ transform: `translateX(${100 * k}%)` }, { transform: 'none' }], o).finished.catch(() => 0); spegni(); return;
  }
  const b = C.v[da]; a.s.style.zIndex = 2; b.s.style.zIndex = 1; const e = 'cubic-bezier(.4,0,.2,1)', entra = da === 'fuori'; a.s.animate([{ opacity: 0, transform: entra ? 'scale(.94)' : n === 'sala' ? 'scale(1.05)' : 'scale(.965)' }, { opacity: 1, transform: 'none' }], { duration: 720, easing: e }); await b.s.animate([{ transform: 'none' }, { transform: entra ? 'scale(1.5)' : n === 'sala' ? 'scale(.97)' : 'scale(1.05)' }], { duration: 720, easing: e }).finished.catch(() => 0); if (M.vista === n) a.s.style.zIndex = b.s.style.zIndex = ''; spegni();
};
// anche se si cambia idea a metà strada, resta accesa solo la vista giusta
const spegni = () => { for (const k in C.v) if (k !== M.vista) C.v[k].s.hidden = true; if (LEGG && M.vista !== 'fuori') libera('fuori'); };
C.disegna = disegna; C.strato = strato; C.arr = arr; C.figura = figura; C.posa = posa;
const presi = new Set(); let fila = Promise.resolve(); // telefono: si scarica soltanto, senza occupare memoria
const scarica = k => { const f = FO[k] ? FO[k][0] : k; if (presi.has(f) || !(G.META[f] || G.FDIM && G.FDIM[f])) return; presi.add(f); fila = fila.then(() => fetch(url(f)).then(r => r.blob()).catch(() => 0)); };
C.anticipa = () => { const S = M.S; if (!S) return; const sg = M.sala(), carica = LEGG ? scarica : C.carica; for (const lu of LEGG ? [C.lu || 'giorno'] : ['giorno', 'sera']) for (const [v, l] of [[sg.a, ['pareti', 'pavimento', 'sedL', 'tavL', 'sedV', 'tavV', 'piante', 'lampade', 'bancone']], [sg.d, ['pareti', 'pavimento', 'quadri', 'piante', 'sedD', 'tavD']], [sg.v, ['pareti', 'pavimento', 'quadri', 'piante', 'sed1', 'tav1', 'sed2', 'tav2', 'sedV', 'tavV', 'sed4', 'tav4', 'lampade', 'bancone']]]) for (const k of l) carica(`${v}-${lu}-${k}-${S.arr[/^sed/.test(k) ? 'sedie' : /^tav/.test(k) ? 'tavoli' : k]}`); };
})(window.IS = window.IS || {});
