// Motore: atleti che si muovono, tiro a tempo, difensore, schiacciate, camera. Le modalità stanno in modi.js.
const tela = document.getElementById('campo');
const punto = (a, d) => V(Math.sin(a / 57.2958) * d, 0, Math.cos(a / 57.2958) * d);
const versoCanestro = p => Math.atan2(FERRO.x - p.x, FERRO.z - p.z), lontano = p => Math.hypot(p.x - FERRO.x, p.z - FERRO.z);

/* ---------- pose del basket (destro, guarda +Z) ---------- */
const PB = {
  tieni: t => ({ bac: [0, .875 + Math.sin(t * 2.6) * .006, -.02], br: [.16, -.12, 0], pr: [.14, .04, 0], te: [-.2, .06, 0], pS: [.18, 0, .1, 0, .2], pD: [-.17, 0, -.1, 0, -.25], mS: [.12, 1.1, .32], mD: [-.17, 1.06, .27], pl: [-.03, 1.09, .36], gS: [1, -.2, -.6], gD: [-1, -.2, -.7] }),
  carica: { bac: [0, .74, -.08], br: [.34, -.1, 0], pr: [.2, .02, 0], te: [-.42, .04, 0], pS: [.17, 0, .08, 0, .12], pD: [-.16, 0, .0, 0, -.12], mS: [.08, .98, .36], mD: [-.19, .93, .29], pl: [-.06, .97, .37], gS: [1, -.3, -.5], gD: [-1, -.3, -.7] },
  alto: { bac: [0, .96, 0], br: [0, -.06, 0], pr: [-.05, -.04, 0], te: [-.2, .06, 0], pS: [.13, .02, .0, .55, .08], pD: [-.12, .03, .03, .6, -.08], mS: [.015, 1.8, .24], mD: [-.19, 1.72, .12], pl: [-.11, 1.87, .19], gS: [.7, -.3, .7], gD: [-.45, -.2, 1], hD: [0, .25, -1] },
  rilascia: { bac: [0, .97, .02], br: [-.02, -.06, 0], pr: [0, -.1, 0], te: [-.16, .08, 0], pS: [.13, .02, -.02, .7, .08], pD: [-.12, .02, .02, .75, -.08], mS: [.1, 1.75, .28], mD: [-.15, 1.96, .3], pl: [-.12, 2.12, .3], gS: [.7, -.4, .4], gD: [-.4, -.2, .8], hD: [0, -.75, .7] },
  palleggio: (t, f, lato = -1, giu = 0) => { const y = altezzaPalleggio(f, giu); return { bac: [0, .84 - giu * .12, -.06], br: [.24, lato * .25, 0], pr: [.2, -lato * .1, 0], te: [-.3, -lato * .15, 0], pS: [.21, 0, lato < 0 ? .14 : -.12, 0, .25], pD: [-.21, 0, lato < 0 ? -.12 : .14, 0, -.25], mS: lato > 0 ? [.36, Math.max(.56, y + .13), .24] : [.34, .98, .3], mD: lato < 0 ? [-.36, Math.max(.56, y + .13), .24] : [-.34, .98, .3], pl: [lato * .37, y, .27], gS: [1, 0, -.6], gD: [-1, 0, -.6], [lato < 0 ? 'hD' : 'hS']: [0, -.15, 1] }; },
  corsa: (f, v, palla, lato = -1) => { const k = clamp(v / 5), p = (q, m) => { const s = Math.sin(q), c = Math.cos(q); return [m * .1, Math.max(0, c) * .3 * k + .0, s * .46 * k - .02, c > 0 ? .9 * k * c + .2 : -s * .25 * k, 0]; }, b = Math.sin(f), y = palla ? altezzaPalleggio(f / 3.1416, 0) : 0; const o = { bac: [0, .885 + Math.abs(Math.cos(f)) * .035, 0], br: [.16 * k + .05, b * .16, 0], pr: [.16 * k, -b * .36, 0], te: [-.22 * k, b * .16, 0], pS: p(f, 1), pD: p(f + Math.PI, -1), mS: [.27, 1.08 + Math.max(0, -b) * .16, .12 - b * .32], mD: [-.27, 1.08 + Math.max(0, b) * .16, .12 + b * .32], gS: [.4, -.2, -1], gD: [-.4, -.2, -1] }; if (palla) { o.pl = [lato * .34, y, .42]; o[lato < 0 ? 'mD' : 'mS'] = [lato * .33, Math.max(.7, y + .13), .38]; } return o; },
  difesa: (t, w = 0) => ({ bac: [w * .06, .76 + Math.sin(t * 5) * .012, -.08], br: [.3, 0, w * .06], pr: [.12, 0, 0], te: [-.4, 0, 0], pS: [.33 + Math.max(0, w) * .1, Math.abs(w) * Math.max(0, Math.sin(t * 16)) * .08, .03, 0, .45], pD: [-.33 + Math.min(0, w) * .1, Math.abs(w) * Math.max(0, -Math.sin(t * 16)) * .08, .03, 0, -.45], mS: [.55, 1.22 + Math.sin(t * 4) * .04, .28], mD: [-.53, 1.02 + Math.cos(t * 4) * .04, .3], gS: [.6, -1, -.4], gD: [-.6, -1, -.4], hS: [.3, 1, .1], hD: [-.6, .3, .2] }),
  stoppa: { bac: [0, .98, 0], br: [-.04, 0, 0], pr: [-.02, .1, 0], te: [-.3, 0, 0], pS: [.14, .0, -.12, .7, .1], pD: [-.13, .05, -.2, .9, -.1], mS: [.24, 1.86, .2], mD: [-.14, 2.03, .24], gS: [1, 0, .3], gD: [-1, 0, .3], hS: [0, 1, .1], hD: [0, 1, .15] },
  felice: (t, k = 0) => [
    { bac: [0, .93 + Math.abs(Math.sin(t * 8)) * .03, 0], br: [0, 0, 0], pr: [-.12, Math.sin(t * 8) * .1, 0], te: [-.25, 0, 0], pS: [.18, 0, 0, 0, .3], pD: [-.18, 0, 0, 0, -.3], mS: [.42, 1.82, .12], mD: [-.42, 1.82, .12], gS: [1, 0, -.2], gD: [-1, 0, -.2] },
    { bac: [.04, .9, 0], br: [.05, .35, 0], pr: [-.08, .2, 0], te: [-.1, -.3, 0], pS: [.2, 0, .06, 0, .5], pD: [-.16, 0, -.06, 0, -.1], mS: [.34, .98, .0], mD: [-.2, 1.5 + Math.sin(t * 11) * .16, .44], gS: [1, 0, -1], gD: [-1, -.4, 0] },
    { bac: [0, .92, 0], br: [0, 0, 0], pr: [-.05, 0, 0], te: [-.05, Math.sin(t * 5) * .14, 0], pS: [.2, 0, 0, 0, .3], pD: [-.2, 0, 0, 0, -.3], mS: [.44, 1.32, .4], mD: [-.44, 1.32, .4], gS: [.4, -1, -.2], gD: [-.4, -1, -.2], hS: [.8, .1, .5], hD: [-.8, .1, .5] },
    { bac: [0, .94, 0], br: [0, .1, 0], pr: [-.1, 0, 0], te: [-.35, 0, 0], pS: [.13, 0, 0, 0, .2], pD: [-.13, 0, 0, 0, -.2], mS: [.3, .9, .05], mD: [-.16, 2.0, .2], gS: [.6, 0, -1], gD: [-.6, 0, .4], hD: [0, 1, .1] }
  ][k % 4],
  triste: { bac: [0, .9, 0], br: [.12, 0, 0], pr: [.26, 0, 0], te: [.42, 0, 0], pS: [.15, 0, .03, 0, .2], pD: [-.15, 0, -.03, 0, -.2], mS: [.2, .88, .16], mD: [-.2, .88, .16], gS: [1, 0, -.6], gD: [-1, 0, -.6] },
  mani: { bac: [0, .93, 0], br: [0, 0, 0], pr: [-.04, 0, 0], te: [.12, 0, 0], pS: [.16, 0, 0, 0, .25], pD: [-.16, 0, 0, 0, -.25], mS: [.1, 1.76, .02], mD: [-.1, 1.76, .02], gS: [1, .2, .3], gD: [-1, .2, .3] },
  dito: t => ({ bac: [.03, .935 + Math.sin(t * 2) * .006, 0], br: [0, -.12, .02], pr: [-.03, .06, -.03], te: [-.12, -.3, 0], pS: [.17, 0, .06, 0, .4], pD: [-.13, 0, -.02, 0, -.15], mS: [.3, .98, .0], mD: [-.36, 1.52 + Math.sin(t * 2) * .012, .26], pl: [-.36, 1.755 + Math.sin(t * 2) * .012, .26], gS: [1, 0, -1], gD: [-.5, -1, -.2], hD: [0, 1, 0] })
};
const altezzaPalleggio = (f, giu) => { const k = Math.abs(Math.cos(f * Math.PI)), top = mix(.86, .6, giu); return RP + (top - RP) * (1 - (1 - k) ** 2 * .98) * (k > .02 ? 1 : 1); };

/* ---------- atleta ---------- */
const specBasket = g => ({ ...g, tipo: 'basket', nome: g.sulla || (g.id === 'io' ? g.nomeMaglia || 'Tu' : g.corto), font: FONT });
function atleta(g) { const o = omino(specBasket(g)); return { g, o, p: V(0, 0, 5), a: Math.PI, y: 0, vy: 0, st: 'tieni', t: 0, f: 0, lato: -1, festa: 0, posa: null }; }
const At = {}; // atleti già fatti
function prendi(g, chiave = '') { const k = g.id + chiave; let a = At[k]; if (a && a.firma === JSON.stringify(g)) return a; if (a) a.o.G.parent?.remove(a.o.G); a = At[k] = atleta(g); a.firma = JSON.stringify(g); return a; }
const stato = (a, s) => { if (a.st !== s) { a.st = s; a.t = 0; } };
function animaAtleta(a, dt) {
  a.t += dt; const o = a.o; let p, k = 16;
  switch (a.st) {
    case 'tieni': p = PB.tieni(P3.t); break;
    case 'palleggio': a.f += dt * 1.75; p = PB.palleggio(P3.t, a.f, a.lato, a.basso || 0); k = 24; break;
    case 'corsa': a.f += dt * (6 + a.vel * 1.1); p = PB.corsa(a.f, a.vel, a.conPalla, a.lato); k = 22; break;
    case 'scatto': p = PB.palleggio(P3.t, .5 + a.t * 2.4, a.lato, .7); p.br[2] = -a.piega * .22; p.pr[2] = -a.piega * .12; p.pS[0] += .12; p.pD[0] -= .12; k = 20; break;
    case 'carica': { const q = a.q; p = q < .36 ? fondi(PB.tieni(0), PB.carica, liscio(q / .36)) : fondi(PB.carica, PB.alto, liscio((q - .36) / .5)); k = 34; break; }
    case 'finta': { const q = a.t / .46; p = fondi(PB.carica, PB.alto, q < .5 ? liscio(q * 2) * .72 : liscio(2 - q * 2) * .72); k = 26; if (q >= 1) stato(a, a.dopo || 'palleggio'); break; }
    case 'dopo': p = PB.rilascia; k = 26; if (a.y > .02) break; p = fondi(PB.rilascia, PB.tieni(0), rampa(.45, .8, a.t)); p.pS = [.15, 0, .05, 0, .15]; p.pD = [-.15, 0, -.03, 0, -.15]; p.bac = [0, .9 - .12 * Math.max(0, 1 - Math.abs(a.t - .42) * 8), 0]; break;
    case 'difesa': p = PB.difesa(P3.t + a.festa, a.w || 0); break;
    case 'stoppa': p = PB.stoppa; k = 22; if (a.t > .3 && a.y <= 0) stato(a, 'difesa'); break;
    case 'scivola': p = { bac: [0, .42, -.1], br: [-.3, 0, a.piega * .5], pr: [-.2, 0, 0], te: [.2, 0, 0], pS: [.3, .05, .35, -.4, .3], pD: [-.25, 0, .2, 0, -.4], mS: [.5, .35, -.3], mD: [-.5, .35, -.3], gS: [.5, 1, -1], gD: [-.5, 1, -1] }; k = 12; if (a.t > 1) stato(a, 'difesa'); break;
    case 'felice': p = PB.felice(a.t, a.festa); k = 11; if (a.festa === 0 && a.y <= 0 && a.t < 1.4) a.vy = 2.4; break;
    case 'triste': p = a.festa % 2 ? PB.mani : PB.triste; k = 7; break;
    case 'dito': p = PB.dito(P3.t); k = 9; break;
    case 'posa': p = a.posa; k = 40; break;
    default: p = POSE.fermo(P3.t * 2.4); k = 8;
  }
  if (a.vy || a.y > 0) { if (a.st !== 'posa') { a.y += a.vy * dt; a.vy -= 9.8 * dt; if (a.y <= 0) { a.y = 0; a.vy = 0; } } }
  versoPosa(o, p, k, dt); o.G.position.set(a.p.x, a.y, a.p.z); o.G.rotation.y = a.a; o.G.updateMatrixWorld(true);
}
const gira = (a, verso, k, dt) => { let d = (verso - a.a) % 6.28319; if (d > Math.PI) d -= 6.28319; if (d < -Math.PI) d += 6.28319; a.a += d * (1 - Math.exp(-k * dt)); };

/* ---------- stato di gioco ---------- */
let io, lui, M_ = null, palle = [], palla, inMano = null, tempoV = 1, frenata = 0, carica = null, attese = [], ultimo = null, camModo = 'tiro', inVolo = [];
const dopo = (t, f) => { attese.push({ t, f }); }, annulla = () => { attese = []; };
function entra_(a) { if (a.o.G.parent !== scena) scena.add(a.o.G); a.o.G.visible = true; a.y = a.vy = 0; return a; }
function esci_(a) { a && (a.o.G.visible = false); }
function preparaPalle() { for (const p of palle) p.o.parent?.remove(p.o); palle = [creaPalla(), creaPalla(), creaPalla()]; for (const p of palle) { scena.add(p.o); p.o.visible = false; p.st = 'via'; } }
function daiPalla(a, tipo = 'solito') { palla = palle.find(p => p.st === 'via') || palle.filter(p => p !== inMano).sort((x, y) => (y.eta || 0) - (x.eta || 0))[0]; palla.st = 'mano'; palla.o.visible = true; palla.eta = 0; palla.nuova = 1; palla.veste(tipo); inMano = palla; palla.di = a; return palla; }

function posaPalla(p, dt) { // palla in mano: segue la posa
  const a = p.di, pl = a.o.p.pl || a.o.p.mD; const t = nelMondo(a.o, pl); if (p.nuova) { p.p.copy(t); p.nuova = 0; } else if (a.st === 'palleggio' || a.st === 'corsa' || a.st === 'scatto') { p.p.x = smorza(p.p.x, t.x, 40, dt); p.p.z = smorza(p.p.z, t.z, 40, dt); const y0 = p.p.y; p.p.y = t.y; if (y0 > p.p.y) p.giu = 1; else if (p.giu) { p.giu = 0; Suono.di('palleggio'); } } else p.p.lerp(t, 1 - Math.exp(-45 * dt)); p.v.set(0, 0, 0); p.g.set(a.st === 'dito' ? 0 : 1.5, a.st === 'dito' ? 11 : 0, 0);
}

/* ---------- tiro a tempo ---------- */
// larghezza della zona verde in secondi
function finestra(a, d, x = {}) { const g = a.g, l = clamp((d - 4.4) / 5.6), base = .037 * mix(.78, 1.2, g.tiro) * (1 - l * mix(.6, .24, g.lungo)); return Math.max(.013, base * (x.largo ?? 1) * (x.freddo ? mix(.72, 1, g.freddo) : 1) * (1 - .62 * (x.addosso || 0))); }
function iniziaTiro(a, x = {}) { if (carica || inMano?.di !== a) return; const d = lontano(a.p); carica = { a, x, t: 0, T: mix(.74, .56, a.g.mano) * (x.lampo ? .56 : 1), w: finestra(a, d, x), d, y0: a.y }; a.q = 0; a.a = versoCanestro(a.p); stato(a, 'carica'); a.o.p.pl ||= PB.tieni(0).pl; Suono.di('scarpe'); }
function annullaTiro(finta) { if (!carica) return; const a = carica.a; carica = null; anelloT = .02; a.dopo = a.prima || 'palleggio'; stato(a, finta ? 'finta' : a.dopo); a.y = 0; }
function rilascia() {
  if (!carica) return; const c = carica, a = c.a, e = c.t - c.T, x = e / c.w, m = Math.abs(x), s = Math.sign(e) || 1; carica = null; let lungo = 0, lato = 0, voto;
  if (m <= 1) { voto = 'perfetto'; lungo = s * m * .02; } else if (m < 2.3) { const q = (m - 1) / 1.3; voto = 'quasi'; const ok = Math.random() < mix(.85, .12, q); lungo = s < 0 ? (ok ? caso(-.052, -.03) : caso(-.2, -.09)) : ok ? caso(.13, .185) : caso(.225, .3); lato = ok ? caso(-.075, .075) : caso(-.14, .14); } else { voto = s < 0 ? 'presto' : 'tardi'; lungo = s * mix(.27, .62, clamp((m - 2.3) / 4)); lato = caso(-.16, .16); }
  tira(a, lungo, lato, { voto, e, x, addosso: c.x.addosso, d: c.d, q: c.t / c.T, prova: c.x.prova });
}
// lungo = quanto oltre il centro (m), lato = quanto a destra (m)
function tira(a, lungo, lato, info = {}, alto = 1) {
  const p = inMano; if (!p) return; const d = lontano(a.p) || 1, fx = -a.p.x / d, fz = -a.p.z / d, tx = canestro.position.x, tab = info.prova === 'tabella'; let bx = tx + fx * lungo - fz * lato, bz = fz * lungo + fx * lato;
  if (tab) { const t = mira(a, p); bx = t.x + fx * lungo * .9 - fz * lato; bz = t.z; info.yb = t.y + lungo * .8; }
  const q = parabola(p.p, bx, info.yb || FERRO.y, tab ? TAB.z + RP : bz, alto); p.v.copy(q.v); p.st = 'volo'; p.g.set(-9, 0, 0); p.eta = 0; inMano = null; stato(a, 'dopo'); ultimo = { ...info, a, dentro: false, da: a.p.clone() };
  const E = p.E = { yp: p.p.y, R: ultimo, suFerro: (f, nx, ny, nz) => { Suono.di('ferro', clamp(f / 5)); scossa(.12 + f * .03); canestro.testa.ferro.userData.v = -f * .02; scintille(p.p, 5); }, suTab: f => { Suono.di('tab', clamp(f / 6)); canestro.testa.userData.v = f * .006; }, suTerra: f => Suono.di('palleggio', clamp(f / 7)), suDentro: () => { rete.schiocco(.02); } };
  inVolo.push(p); laScia.via(); laScia.colore(info.voto === 'perfetto' ? '#ffffff' : '#ffd9c4', info.voto === 'perfetto' ? .7 : .3); M_?.partito?.(ultimo);
}
// punto del tabellone su cui la palla rimbalza e cade nel ferro
function mira(a, p) { const zt = TAB.z + RP; let best = null; for (let y = 3.2; y < 3.75; y += .04) for (let x = -.45; x <= .45; x += .03) { const q = parabola(p.p, x, y, zt); const v = q.v, vyi = v.y - 9.8 * q.t; if (v.z >= 0) continue; const P = { p: V(x, y, zt), v: V(v.x * .92, vyi * .96, -v.z * .62) }; let t = 0; while (P.p.y > FERRO.y && t < 1) { P.v.y -= 9.8 * .01; P.p.addScaledVector(P.v, .01); t += .01; } const e = Math.hypot(P.p.x, P.p.z); if (!best || e < best.e) best = { x, y, z: zt, e }; } return best; }
const scintille = (p, n) => polvere.spara(p, n, SCENE[luogo].x.polvere, 2.2, 'polvere');

function muoviPalle(dt) {
  for (const p of palle) {
    if (p.st === 'mano') { posaPalla(p, dt); } else if (p.st === 'volo' || p.st === 'morta') {
      p.eta += dt; const n = Math.max(1, Math.ceil(dt * 240)), E = p.E; for (let i = 0; i < n; i++) fisica(p, dt / n, E, canestro.position.x, canestro.position.y);
      if (p.st === 'volo') { if (E.dentro && p.p.y < FERRO.y - .3) { p.st = 'morta'; esito(p, true); } else if (!E.dentro && (p.p.y < FERRO.y - .35 && p.v.y < 0 || p.eta > 4) && p.eta > .3) { p.st = 'morta'; esito(p, false); } laScia.passo(p.p, RP * .8); }
      const R = Math.hypot(p.p.x, p.p.z - 5); if (R > 16) p.v.multiplyScalar(.98); if (p.st === 'morta' && p.eta > 5) { p.st = 'via'; p.o.visible = false; }
    } else if (p.st === 'guida') { p.v.set(0, 0, 0); }
    p.o.position.copy(p.p); p.o.rotation.x += p.g.x * dt; p.o.rotation.y += p.g.y * dt;
  }
}
function esito(p, dentro) { const R = p.E.R; inVolo = inVolo.filter(q => q !== p); Object.assign(R, { dentro, ferro: !!p.E.ferro, tab: !!p.E.tab }); R.rete = dentro && !R.ferro && !R.tab; if (dentro) { Suono.di('rete', R.rete ? 1 : .6); rete.schiocco(R.rete ? .05 : .025); P3.festa = 1; if (canestro.testa.luce) { canestro.testa.luce.material.color.set('#ff3b2f'); dopo(.7, () => canestro.testa.luce.material.color.set('#3a0d0d')); } } M_?.suTiro?.(R); }

/* ---------- difensore ---------- */
// sta tra l'attaccante e il canestro; liv 1-3 (anche frazioni): quanto è rapido e quanto abbocca
function difendi(D, A, dt, x = {}) {
  const L = D.liv, d = lontano(A.p), fx = -A.p.x / d, fz = -A.p.z / d; D.mem ||= []; D.mem.push({ t: P3.g, x: A.p.x, z: A.p.z }); while (D.mem.length > 2 && D.mem[1].t < P3.g - mix(.36, .13, L / 3)) D.mem.shift(); const m = D.mem[0];
  if (D.st === 'scivola') return; const st = x.stacco ?? mix(1.75, 1.02, L / 3); const tx = m.x + fx * st, tz = m.z + fz * st; let dx = tx - D.p.x, dz = tz - D.p.z; const l = Math.hypot(dx, dz), v = mix(2.2, 4.6, L / 3) * (D.y > 0 ? .25 : 1), passo = Math.min(l, v * dt); if (l > .02) { D.p.x += dx / l * passo; D.p.z += dz / l * passo; }
  // non attraversa l'attaccante
  const ax = D.p.x - A.p.x, az = D.p.z - A.p.z, q = Math.hypot(ax, az); if (q < .62) { D.p.x = A.p.x + ax / (q || 1) * .62; D.p.z = A.p.z + az / (q || 1) * .62; }
  D.w = smorza(D.w || 0, l > .08 ? clamp((dx * Math.cos(D.a) - dz * Math.sin(D.a)) / l, -1, 1) : 0, 10, dt); gira(D, Math.atan2(A.p.x - D.p.x, A.p.z - D.p.z), 12, dt);
  if (D.salto > 0) { D.salto -= dt; if (D.salto <= 0) salta(D); }
}
function salta(D, f = 1) { if (D.y > 0 || D.st === 'scivola') return; stato(D, 'stoppa'); D.vy = 3.15 * f; D.sal = P3.g; Suono.di('scarpe'); }
// quanto il difensore disturba il tiro, 0-1
function disturbo(D, A) { if (!D || D.st === 'scivola') return 0; const dx = D.p.x - A.p.x, dz = D.p.z - A.p.z, q = Math.hypot(dx, dz), d = lontano(A.p) || 1, davanti = (dx * -A.p.x + dz * -A.p.z) / (q * d || 1); return clamp((2.05 - q) / 1.2) * rampa(-.1, .75, davanti) * (D.st === 'stoppa' && D.vy < -.8 ? .25 : 1); }
const stoppata = (D, A) => D && D.y > .16 && D.st === 'stoppa' && disturbo(D, A) > .55 && Math.abs(D.y - (A.y + .1)) < .42;

/* ---------- camera ---------- */
const verticale = () => P3.w / P3.h < .8;
function camTiro(a, k = 5, x = {}) { if (a.scat) k = 9; const p = a.p, d = lontano(p) || 1, fx = -p.x / d, fz = -p.z / d, v = verticale(), in_ = x.dietro ?? (v ? 3.7 : 3.9), su = x.su ?? (v ? 2.5 : 2.2), l = x.lato ?? (v ? .55 : 1.1); const o = V(clamp(p.x - fx * in_ - fz * l, -9.3, 9.3), su, clamp(p.z - fz * in_ + fx * l, -3.2, 15)); inquadra(o, V(mix(p.x, 0, .55), v ? 2.0 : 1.95, mix(p.z, 0, .55)), v ? (d < 5.5 ? 62 : 56) : 44, k); }
function camVolo(a, R) { const p = R.da, d = lontano(p) || 1, fx = -p.x / d, fz = -p.z / d, v = verticale(), q = Math.max(3.3, d * .55), l = v ? .5 : 1.2; inquadra(V(-fx * q - fz * l, 2.55, -fz * q + fx * l), V(0, 2.85, 0), v ? 56 : 42, 3.4); }

/* ---------- ciclo ---------- */
let accMs = 0; P3.g = 0;
function avanza(dt) {
  P3.t += dt; const reale = dt; if (frenata > 0) { frenata -= dt; dt *= .05; } dt *= tempoV; P3.g += dt; P3.festa = Math.max(0, (P3.festa || 0) - reale * .55);
  for (let i = attese.length; i--;) { const a = attese[i]; a.t -= reale; if (a.t <= 0) { attese.splice(i, 1); a.f(); } }
  if (carica) { const c = carica, a = c.a; c.t += dt; a.q = c.t / c.T; const q = (a.q - .42) / .58; a.y = q > 0 ? .4 * (1 - (1 - q) ** 2) : 0; a.vy = 0; if (q > 0) a.vy = .8 * (1 - q) / (.58 * c.T); if (c.t > c.T * 1.34) M_?.lascia ? M_.lascia() : rilascia(); }
  M_?.passo?.(dt, reale); for (const a of [io, lui]) if (a && a.o.G.visible && a.o.G.parent === scena) animaAtleta(a, dt); M_?.altri?.(dt);
  muoviPalle(dt);
  // rete e molle del canestro
  const vicina = palle.find(p => p.o.visible && Math.hypot(p.p.x - canestro.position.x, p.p.z) < .42 && p.p.y < FERRO.y + .2 && p.p.y > FERRO.y - .75), n = Math.max(1, Math.round(dt * 120)); for (let i = 0; i < Math.min(n, 4); i++) rete.passo(1 / 120, vicina && { x: vicina.p.x - canestro.position.x, y: vicina.p.y - FERRO.y - canestro.position.y, z: vicina.p.z }); 
  const T = canestro.testa, F = T.ferro; F.userData.v = (F.userData.v || 0) + (-F.rotation.x * 420 - (F.userData.v || 0) * 9) * dt; F.rotation.x = clamp(F.rotation.x - 0 + F.userData.v * dt * 6, -.12, .3); T.userData.v = (T.userData.v || 0) + (-T.rotation.x * 300 - (T.userData.v || 0) * 6) * dt; T.rotation.x = clamp(T.rotation.x + T.userData.v * dt * 4, -.05, .09);
  polvere.muovi(reale); for (const f of animati) f(); const fuoco = io?.p || V(); seguiSole(lucePr, mix(fuoco.x, 0, .45), mix(fuoco.z, 0, .45)); muoviCam(reale); mostraAnello();
}
function disegna() { rete.disegna(); P3.r.render(scena, P3.cam); }
let prec = 0, fermo_ = false, lente = 0; function giro(t) { requestAnimationFrame(giro); if (document.hidden || fermo_) { prec = t; return; } const dt = Math.min(.05, (t - prec) / 1000 || .016); prec = t; avanza(dt); disegna(); lente = lente * .97 + dt * .03; if (lente > .027 && P3.dpr > 1.1 && P3.t > 3) { P3.dpr = Math.max(1, P3.dpr - .25); P3.r.setPixelRatio(P3.dpr); P3.misura(); lente = .016; } }

/* ---------- anello del tempo ---------- */
const anello = document.getElementById('anello'), arco = anello.querySelector('.pieno'), verde = anello.querySelector('.verde'), giallo = anello.querySelector('.giallo'), GIRO_ = 2 * Math.PI * 40; let anelloT = 0;
function mostraAnello() {
  const c = carica && carica.a === (M_?.chiTira?.() || io) && !M_?.muto ? carica : null; if (!c) { if (anelloT > 0) { anelloT -= .016; if (anelloT <= 0) anello.classList.remove('su'); } return; }
  const s = aSchermo(nelMondo(c.a.o, [.62, 1.35, 0])), q = c.t / c.T / 1.34, w = c.w / c.T / 1.34, u = 1 / 1.34; anello.classList.add('su'); anello.dataset.v = ''; anelloT = .55; anello.style.transform = `translate(${clamp(s.x, 62, P3.w - 62)}px,${clamp(s.y, 90, P3.h - 90)}px)`; arco.style.strokeDasharray = `${q * GIRO_} ${GIRO_}`; const z = (e, a, b) => { e.style.strokeDasharray = `${(b - a) * GIRO_} ${GIRO_}`; e.style.strokeDashoffset = -a * GIRO_; }; z(verde, u - w, u + w); z(giallo, u - w * 2.3, Math.min(1, u + w * 2.3));
}
