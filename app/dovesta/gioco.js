// Dove sta?: esce una città e si mette lo spillo sulla carta muta. Più si va vicino, più punti si prendono.
{
const { bollo, timbro, pesca } = QUIZ, { $, esc, b } = K;
const versoX = g => g * 100, versoY = l => -Math.log(Math.tan(Math.PI / 4 + l * Math.PI / 360)) * 18000 / Math.PI, versoLat = y => (Math.atan(Math.exp(-y * Math.PI / 18000)) - Math.PI / 4) * 360 / Math.PI;
// ovest, est, sud, nord; km che contano ancora come centro; quanto in fretta calano i punti; quanto si può ingrandire
const ZONE = { I: { box: [6.2, 19, 35.2, 47.4], centro: 8, scala: 110, max: 7 }, E: { box: [-25, 46, 33.5, 71.6], centro: 30, scala: 420, max: 12 }, M: { box: [-172, 180, -57, 77], centro: 80, scala: 1400, max: 22, riempi: true } };
const COL = ['#d9472f', '#5a4691', '#1e7a50', '#e0861a', '#c23b7f', '#2756c4', '#7a4a2b', '#1b2440'];
const km = (a, c) => { const r = Math.PI / 180, h = Math.sin((c[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(c[0] * r) * Math.sin((c[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const dist = (q, v) => km([q.lat, q.lng], v), num = d => d < 10 ? '<10' : Math.round(d).toLocaleString('it-IT'), conKm = d => d < 10 ? 'meno di 10 km' : num(d) + ' km';
const P2 = {}; const path = (k, h) => P2[k + h] ||= new Path2D(MAPPA[k][h]);
let vista = null, spillo = null, turno = '', tela, cx, W = 0, H = 0, dita = new Map(), presa = null, giro = 0, anima = 0;
const Z = () => ZONE[QUIZ.g.modo];
const limiti = () => { const [o, e, s, n] = Z().box, x0 = versoX(o), x1 = versoX(e), y0 = versoY(n), y1 = versoY(s), kx = W / (x1 - x0), ky = H / (y1 - y0); return { x0, x1, y0, y1, min: Z().riempi ? Math.max(kx, ky) : Math.min(kx, ky) }; };
function ferma(v) { const l = limiti(); v.k = Math.min(l.min * Z().max, Math.max(l.min, v.k)); const mx = W / 2 / v.k, my = H / 2 / v.k;
  v.x = l.x1 - l.x0 <= mx * 2 ? (l.x0 + l.x1) / 2 : Math.min(l.x1 - mx, Math.max(l.x0 + mx, v.x)); v.y = l.y1 - l.y0 <= my * 2 ? (l.y0 + l.y1) / 2 : Math.min(l.y1 - my, Math.max(l.y0 + my, v.y)); return v; }
const inizio = () => { const l = limiti(); return ferma({ x: QUIZ.g.modo === 'M' ? 1200 : (l.x0 + l.x1) / 2, y: QUIZ.g.modo === 'M' ? -1200 : (l.y0 + l.y1) / 2, k: l.min }); };
const px = (la, lo) => [(versoX(lo) - vista.x) * vista.k + W / 2, (versoY(la) - vista.y) * vista.k + H / 2], terra = (x, y) => [versoLat((y - H / 2) / vista.k + vista.y), (x - W / 2) / vista.k / 100 + vista.x / 100];
const chiama = () => { if (!giro) giro = requestAnimationFrame(() => { giro = 0; dipingi(); }); };
function puntina(x, y, c, t) { cx.fillStyle = 'rgba(20,24,48,.25)'; cx.beginPath(); cx.ellipse(x, y, 7, 3, 0, 0, 7); cx.fill(); cx.fillStyle = c; cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y); cx.bezierCurveTo(x - 4, y - 11, x - 13, y - 15, x - 13, y - 25); cx.arc(x, y - 25, 13, Math.PI, 0); cx.bezierCurveTo(x + 13, y - 15, x + 4, y - 11, x, y); cx.fill(); cx.stroke();
  if (t) { cx.fillStyle = '#fff'; cx.font = '800 15px Archivo,Arial,sans-serif'; cx.textAlign = 'center'; cx.fillText(t, x, y - 19.5); } else { cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y - 25, 4.5, 0, 7); cx.fill(); } }
function dipingi() {
  if (!tela?.isConnected || !W || !vista) return; const d = Math.min(3, devicePixelRatio || 1), x = QUIZ.g, r = x.r, it = x.modo === 'I';
  cx.setTransform(d, 0, 0, d, 0, 0); cx.fillStyle = '#a9d5e3'; cx.fillRect(0, 0, W, H);
  const m = u => cx.setTransform(d * vista.k / u, 0, 0, d * vista.k / u, d * (W / 2 - vista.x * vista.k), d * (H / 2 - vista.y * vista.k)), linea = (c, s, u) => { cx.strokeStyle = c; cx.lineWidth = s * u / vista.k; cx.stroke(u === 1 ? path('mondo', 'c') : path('italia', 'c')); };
  cx.lineJoin = 'round'; m(1); cx.fillStyle = it ? '#d3e2d6' : '#f8df9a'; cx.fill(path('mondo', 't'));
  if (it) { m(10); cx.fillStyle = '#f8df9a'; cx.fill(path('italia', 't')); cx.strokeStyle = '#1b2440'; cx.lineWidth = 11 / vista.k; cx.stroke(path('italia', 't')); linea('rgba(27,36,64,.5)', 1, 10); }
  else { cx.strokeStyle = 'rgba(27,36,64,.6)'; cx.lineWidth = .9 / vista.k; cx.stroke(path('mondo', 't')); linea('rgba(27,36,64,.38)', .8, 1); }
  cx.setTransform(d, 0, 0, d, 0, 0);
  if (r) { const [a, c] = px(x.q.lat, x.q.lng); cx.setLineDash([2, 7]); cx.lineCap = 'round'; cx.lineWidth = 3;
    r.v.forEach((v, i) => { const [e, f] = px(...v); cx.strokeStyle = COL[i]; cx.beginPath(); cx.moveTo(e, f); cx.lineTo(a, c); cx.stroke(); }); cx.setLineDash([]);
    r.v.forEach((v, i) => puntina(...px(...v), COL[i], r.v.length > 1 ? [...x.chi[i]][0].toUpperCase() : ''));
    cx.lineWidth = 3; cx.strokeStyle = '#1b2440'; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(a, c, 9, 0, 7); cx.fill(); cx.stroke(); cx.fillStyle = '#17744b'; cx.beginPath(); cx.arc(a, c, 4.5, 0, 7); cx.fill();
    cx.font = '800 18px Archivo,Arial,sans-serif'; const w = cx.measureText(x.q.nome).width / 2 + 4; cx.textAlign = 'center'; cx.lineWidth = 5; cx.strokeStyle = '#fff'; cx.lineJoin = 'round'; const tx = Math.min(W - w, Math.max(w, a)), ty = c > H - 34 ? c - 18 : c + 28; cx.strokeText(x.q.nome, tx, ty); cx.fillStyle = '#1b2440'; cx.fillText(x.q.nome, tx, ty);
  } else if (spillo) puntina(...px(...spillo), COL[x.ora]);
}
function vola(v, ms = 520) { cancelAnimationFrame(anima); const da = { ...vista }, t0 = performance.now(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { vista = v; return chiama(); }
  const passo = t => { const p = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - (1 - p) ** 3, k = da.k * (v.k / da.k) ** e; vista = { k, x: da.x + (v.x - da.x) * e, y: da.y + (v.y - da.y) * e }; dipingi(); if (p < 1) anima = requestAnimationFrame(passo); }; anima = requestAnimationFrame(passo); }
// a risposta data la carta inquadra la città e tutti gli spilli
function inquadra(q, r) { const p = [[q.lat, q.lng], ...r.v], X = p.map(v => versoX(v[1])), Y = p.map(v => versoY(v[0])), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), l = limiti(); return ferma({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 - 12 / l.min, k: Math.min((W - 90) / Math.max(1, x1 - x0), (H - 150) / Math.max(1, y1 - y0), l.min * Z().max * .4) }); }
function ingrandisci(f, x = W / 2, y = H / 2) { const ux = (x - W / 2) / vista.k + vista.x, uy = (y - H / 2) / vista.k + vista.y, l = limiti(), k = Math.min(l.min * Z().max, Math.max(l.min, vista.k * f)); return ferma({ k, x: ux - (x - W / 2) / k, y: uy - (y - H / 2) / k }); }
function metti(v) { spillo = v; const t = $('[data-a=conferma]'); if (t) t.disabled = false; K.suono.tocco(); chiama(); }
function monta(q, r, x, fermo) {
  tela = $('canvas'); if (!tela) return; cx = tela.getContext('2d'); const k = x.n + '-' + x.ora + x.modo, nuovo = k !== turno; if (nuovo) { turno = k; if (!r) spillo = null; } dita.clear(); presa = null; cancelAnimationFrame(anima);
  if (spillo && !r) $('[data-a=conferma]').disabled = false;
  const misura = () => { const R = tela.getBoundingClientRect(), w = tela.clientWidth, h = tela.clientHeight; if (!w || (w === W && h === H && tela.width > 300)) return R; W = w; H = h; const d = Math.min(3, devicePixelRatio || 1); tela.width = w * d; tela.height = h * d; return R; };
  W = 0; misura(); vista = nuovo || !vista ? inizio() : ferma(vista); dipingi(); if (r) { const v = inquadra(q, r); if (fermo && !x.batte) { vista = v; dipingi(); } else vola(v, 650); }
  new ResizeObserver(() => { if (!tela.isConnected) return; const w = W; misura(); if (w !== W || !vista) vista = ferma(vista || inizio()); dipingi(); }).observe(tela); document.fonts?.ready.then(chiama);
  const pos = e => { const R = tela.getBoundingClientRect(); return [(e.clientX - R.left) * tela.clientWidth / R.width, (e.clientY - R.top) * tela.clientHeight / R.height]; };
  tela.addEventListener('pointerdown', e => { cancelAnimationFrame(anima); tela.setPointerCapture(e.pointerId); dita.set(e.pointerId, pos(e)); presa = dita.size === 1 ? { da: pos(e), mosso: false } : { mosso: true }; });
  tela.addEventListener('pointermove', e => { const a = dita.get(e.pointerId); if (!a) return; const p = pos(e);
    if (dita.size === 1) { if (!presa.mosso && Math.hypot(p[0] - presa.da[0], p[1] - presa.da[1]) < 9) return; presa.mosso = true; tela.classList.add('muove'); vista = ferma({ ...vista, x: vista.x - (p[0] - a[0]) / vista.k, y: vista.y - (p[1] - a[1]) / vista.k }); }
    else if (dita.size === 2) { const o = [...dita].find(([i]) => i !== e.pointerId)[1], f = Math.hypot(p[0] - o[0], p[1] - o[1]) / Math.max(12, Math.hypot(a[0] - o[0], a[1] - o[1])), m = [(a[0] + o[0]) / 2, (a[1] + o[1]) / 2], n = [(p[0] + o[0]) / 2, (p[1] + o[1]) / 2]; vista = ingrandisci(f, ...m); vista = ferma({ ...vista, x: vista.x - (n[0] - m[0]) / vista.k, y: vista.y - (n[1] - m[1]) / vista.k }); }
    dita.set(e.pointerId, p); chiama(); });
  const su = e => { if (!dita.delete(e.pointerId)) return; tela.classList.remove('muove'); if (e.type === 'pointerup' && presa && !presa.mosso && !QUIZ.g.r) metti(terra(...pos(e))); if (!dita.size) presa = null; else presa = { mosso: true, da: [0, 0] }; };
  tela.addEventListener('pointerup', su); tela.addEventListener('pointercancel', su);
  tela.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(anima); vista = ingrandisci(Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0022)), ...pos(e)); chiama(); }, { passive: false });
  // con la tastiera: frecce per spostare, Spazio per mettere lo spillo al centro
  tela.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); vista = ferma({ ...vista, x: vista.x + m[0] * 40 / vista.k, y: vista.y + m[1] * 40 / vista.k }); chiama(); } else if (e.key === ' ' && !QUIZ.g.r) { e.preventDefault(); metti(terra(W / 2, H / 2)); } });
}
const cartolina = (box, col) => { const [o, e, s, n] = box, it = o > 5; return `<svg viewBox="${versoX(o) * (it ? 10 : 1)} ${versoY(n) * (it ? 10 : 1)} ${(versoX(e) - versoX(o)) * (it ? 10 : 1)} ${(versoY(s) - versoY(n)) * (it ? 10 : 1)}" preserveAspectRatio="xMidYMid slice" style="background:${col[0]}"><path d="${MAPPA[it ? 'italia' : 'mondo'].t}" fill="${col[1]}"/></svg>`; };
QUIZ.avvia({
  chiave: 'dove-sta', nome: 'Dove sta?', turni: false, memoria: 45,
  testo: 'Esce una città, e tu metti lo spillo sulla carta. Senza nomi, senza aiuti.',
  vetrina: () => bollo(QUIZ.arte(cartolina([-82, -34, -56, 13], ['#f6b8a4', '#7c2f4e'])), 'v1') + bollo(QUIZ.arte(cartolina([-19, 52, -36, 38], ['#f4cf66', '#1e7a50'])), 'v2') + bollo(QUIZ.arte(cartolina([6.2, 19, 36, 47.4], ['#a9d5e3', '#fff'])) + timbro('0 km'), 'v3'),
  modiTitolo: 'Dove si gioca', modi: [['I', 'Italia', 'Dalle grandi città ai capoluoghi difficili.'], ['E', 'Europa', 'Le capitali e le città da vacanza.'], ['M', 'Mondo', 'Tutti i continenti.']],
  livelli: [['crescente', 'Crescente'], ['facile', 'Facile'], ['difficile', 'Difficile']],
  passi: [['img/r1.webp', 'Leggi la città', 'In alto c\'è il nome. La carta è muta: ci sono solo coste e confini.'], ['img/r2.webp', 'Metti lo spillo', 'Tocca il punto giusto. Con due dita ingrandisci, con uno ti sposti. Finché non confermi puoi cambiare idea.'], ['img/r3.webp', 'Vince chi è più vicino', 'Il centro vale cento punti, poi si scende con la distanza. In compagnia ognuno mette il suo spillo di nascosto e si scoprono insieme.']],
  domanda: x => { const t = x.n / x.giri, u = x.livello === 'facile' ? [1, 2] : x.livello === 'difficile' ? [2, 3] : t < .35 ? [1] : t < .7 ? [1, 2] : [2, 3], c = LUOGHI.filter(l => l[0][0] === x.modo && u.includes(+l[0][1])), l = pesca(c, l => l[1], x); return { id: l[1], nome: l[1], st: x.modo === 'I' ? '' : STATI[l[2]], lat: l[3], lng: l[4] }; },
  vista: (q, r, x) => `<h2 class="citta">${esc(q.nome)}${q.st ? `<small>${esc(q.st)}</small>` : ''}</h2>${bollo(`<div class="arte"><canvas tabindex="0" aria-label="Carta muta: tocca dove sta ${esc(q.nome)}"></canvas></div>${r ? '' : `<div class="lente"><button class="tondo" data-a="zoom" data-v="1.8" aria-label="Ingrandisci"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button><button class="tondo" data-a="zoom" data-v="0.55" aria-label="Rimpicciolisci"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button></div>`}`, 'carta colpo')}`,
  tasti: () => b('conferma', 'Lo spillo è qui', '', '', true),
  dopo: monta, azioni: { zoom: v => vola(ingrandisci(+v), 260) },
  leggi: () => spillo && [Math.round(spillo[0] * 1000) / 1000, Math.round(spillo[1] * 1000) / 1000],
  punti: (q, v) => { const z = Z(), d = Math.max(0, dist(q, v) - z.centro); return Math.round(100 * Math.exp(-d / z.scala)); },
  dice: (q, r, x) => { if (x.chi.length > 1) { const o = r.v.map((v, i) => ({ i, d: dist(q, v), p: r.pt[i] })).sort((a, c) => a.d - c.d); return ['', `<ol class="arrivi">${o.map(y => `<li><i style="background:${COL[y.i]}"></i><span class="nome">${esc(x.chi[y.i])}</span><b>${num(y.d)} km</b><b>+${y.p}</b></li>`).join('')}</ol>`]; }
    const d = dist(q, r.v[0]), p = r.pt[0]; return [`+${p} ${p === 1 ? 'punto' : 'punti'}`, p === 100 ? 'In pieno!' : `A ${conKm(d)} dal punto giusto.`]; },
  riga: (q) => [q.st ? `${q.nome}, ${q.st}` : q.nome, QUIZ.g.r ? conKm(Math.min(...QUIZ.g.r.v.map(v => dist(q, v)))) : '']
});
}
