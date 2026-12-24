// Partita: chi gioca, turni, modalità, dispetti, classifica finale con i titoli.
const COLORI = [['#ff6f61', 'corallo'], ['#3fb6c8', 'mare'], ['#ffb021', 'sole'], ['#8f6fe0', 'viola'], ['#2f9f84', 'pino'], ['#ff8fc0', 'rosa']], VMAX = 7.4, MAXC = 8;
const MODI = [{ id: 'classico', nome: 'Il giro', dice: 'Meno colpi di tutti' }, { id: 'dispetti', nome: 'Dispetti', dice: 'Una carta a testa per rovinare il tiro degli altri', due: 1 }, { id: 'unapalla', nome: 'Una pallina sola', dice: 'Alleati: un colpo a testa, la stessa pallina', due: 1 }, { id: 'vicino', nome: 'Un colpo solo', dice: 'Un tiro a testa, conta chi va più vicino', due: 1 }];
const CARTE = {
  piombo: { nome: 'Palla di piombo', dice: 'Il tiro vale poco più della metà', fa: q => q.k = .58 }, sapone: { nome: 'Sapone', dice: 'La pallina scivola e non si ferma più', fa: q => q.mu = .3 },
  vento: { nome: 'Maestrale', dice: 'Il vento spinge di lato', fa: q => q.vento = Math.random() < .5 ? -1.5 : 1.5 }, specchio: { nome: 'Specchio', dice: 'Destra e sinistra si scambiano', fa: q => q.specchio = 1 },
  buio: { nome: 'Bendato', dice: 'Niente puntini di mira', fa: q => q.cieco = 1 }, gigante: { nome: 'Pallone', dice: 'Pallina gigante: in questo colpo non entra', fa: q => q.r = .19 }
};
const TITOLI = [['acqua', 'Bagnino', 'di acqua ne ha vista parecchia'], ['uno', 'Cecchino', 'buca in un colpo solo'], ['sponde', 'Flipper umano', 'più sponde di tutti'], ['subiti', 'Bersaglio', 'più dispetti ricevuti'], ['forte', 'Fabbro', 'il tiro più forte'], ['piano', 'Mano di piuma', 'i tiri più leggeri'], ['tanti', 'Escursionista', 'la pallina ha camminato più di tutte']];
const PENITENZE = ['Racconta la buca peggiore come un telecronista.', 'Fai la voce del vincitore per un minuto.', 'Offri il prossimo caffè.', 'Fai un applauso in piedi a ogni avversario.', 'Imita la capra finché qualcuno ride.', 'Porti tu l\'acqua a tutti.', 'Canta un ritornello scelto dal vincitore.', 'Per dieci minuti chiama tutti "campione".', 'Fai un complimento serio a ciascuno.', 'La prossima partita la prepari tu.'];
let G = null, M_ = null, SUL_ = null; const giocatori = () => S.lib.gioc, nm = i => esc(giocatori()[i]?.nome || `Giocatore ${i + 1}`), col = i => COLORI[giocatori()[i]?.c ?? i % 6][0];
const dirPar = n => n === 0 ? 'Par' : n === -1 ? 'Birdie' : n === -2 ? 'Eagle' : n === 1 ? 'Uno sopra' : n < -2 ? 'Fenomeno' : `${n} sopra`;

const Gioco = {
  inizia(id, giro, extra = {}) { annulla(); const g = GIRI.find(q => q.id === giro) || GIRI[0], n = giocatori().length; G = { id, giro: g.id, buche: extra.buche || Array.from({ length: g.n }, (_, i) => g.da + i), k: 0, n, colpi: Array.from({ length: n }, () => []), punti: Array(n).fill(0), st: Array.from({ length: n }, () => ({ acqua: 0, sponde: 0, uno: 0, subiti: 0, forte: 0, somma: 0, tiri: 0, tanti: 0 })), primo: 0, sola: id === 'unapalla' }; M_ = this; SUL = (q, t, v) => this.evento(q, t, v); document.body.dataset.f = 'gioco'; this.buca(); },
  buca() {
    chiudi(); annulla(); const i = G.buche[G.k]; costruisci(i); const N = G.sola ? 1 : G.n; G.P = Array.from({ length: N }, (_, j) => { const q = pallina(G.sola ? '#ff6f61' : col(j), j); q.col = 0; q.colpi = 0; q.fine = false; return q; }); G.turno = G.sola ? (G.k + G.primo) % G.n : -1; G.carte = Array.from({ length: G.n }, () => scegli(Object.keys(CARTE))); G.dist = []; G.fase = 'mostra'; G.usata = null; segnaBuca(); cartello(Bu); Suono.di('vento');
    // volo dalla buca alla partenza
    const hb = V(Bu.b[0], Bu.h(...Bu.b), Bu.b[1]), o = hb.clone().addScaledVector(CAM.D, P3.occhio.distanceTo(P3.guarda) * .55); const fo = P3.vai.occhio.clone(), fg = P3.vai.guarda.clone(); if (!P3.calmo) { taglia(o, hb, FOV, 3); dopo(.75, () => inquadra(fo, fg, FOV, 2.6)); } dopo(P3.calmo ? .2 : 1.5, () => this.prossimo());
  },
  vivi() { return G.P.filter(q => !q.fine); },
  prossimo() {
    if (!G) return; if (G.sola) { const q = G.P[0]; if (q.fine) return this.fineBuca(); if (q.st === 'fuori_') alTee(q); else G.turno = (G.turno + 1) % G.n; return this.pronto(q); }
    if (!this.vivi().length) return this.fineBuca(); do G.turno = (G.turno + 1 + (G.turno < 0 ? (G.k % G.n) : 0)) % G.n; while (G.P[G.turno].fine); const q = G.P[G.turno]; if (q.st === 'fuori_') alTee(q); this.pronto(q);
  },
  pronto(q) { $('#cartello').className = ''; G.q = q; G.fase = 'mira'; G.usata = null; q.k = 1; q.mu = 1; q.vento = 0; q.specchio = q.cieco = 0; q.r = R_; freccia_.a.visible = true; freccia_.a.material.color.set(G.sola ? '#fff' : col(G.turno)); segnaBuca(); turno_(); suggerisci(!S.lib.tirato ? 'Trascina indietro e lascia' : ''); },
  // forza 0-1, direzione sul prato
  tira(dx, dz, f) { if (G?.fase !== 'mira' || f < .04) return; const q = G.q, v = .5 + f * (VMAX - .5), s = G.st[G.turno]; q.colpi++; s.tiri++; s.somma += f; s.forte = Math.max(s.forte, f); q.da = [q.x, q.z]; q.sp0 = 0; tira(q, dx * v * q.k, dz * v * q.k); G.fase = 'corre'; S.lib.tirato = 1; freccia_.a.visible = false; viaMira(); Suono.di('calcio', .3 + f * .6); polvere.spara(V(q.x, q.y + .05, q.z), 5, [Bu.C.sponda, Bu.C.prato], 1.6); segnaBuca(); turno_(); suggerisci(''); },
  evento(q, t, v) {
    if (!G) return; const io = G.sola ? G.turno : q.id, s = G.st[io]; if (t === 'sponda' || t === 'bolla') { s.sponde++; Suono.di('tab', clamp(v / 5, .15, .7)); if (t === 'bolla') polvere.spara(V(q.x, q.y + .2, q.z), 6, ['#ff8fb0', '#fff', '#8fd8f0', '#ffd76b'], 2.4); } else if (t === 'toc') Suono.di('testa');
    else if (t === 'acqua' || t === 'fuori') { s.acqua++; q.colpi++; if (t === 'acqua') { polvere.spara(V(q.x, q.y + .1, q.z), 16, ['#ffffff', '#c9f2fb', '#8fdcf0'], 3); Suono.di('vento'); } else Suono.di('no'); urla(t === 'acqua' ? 'Splash' : 'Fuori', 'Un colpo in più, si ritira da lì', 'no'); dopo(.9, () => { if (!G) return; Object.assign(q, { x: q.px, z: q.pz, vx: 0, vz: 0, vy: 0, st: 'ferma', y: Bu.h(q.px, q.pz) }); q.m.visible = true; this.fermo(); }); }
    else if (t === 'buca') { Suono.di('si'); q.colpi_ = q.colpi; dopo(.35, () => { if (!G) return; q.fine = true; P3.festa = 1; polvere.spara(V(Bu.b[0], Bu.h(...Bu.b) + .2, Bu.b[1]), 40, COLORI.map(c => c[0]).concat('#fff'), 5); if (q.colpi === 1) { G.st[io].uno++; urla('Buca in uno!', '', 'oro'); Suono.di('bene'); } else if (G.id !== 'vicino') urla(dirPar(q.colpi - Bu.par), `${q.colpi} colpi`, q.colpi <= Bu.par ? 'oro' : ''); else urla('In buca!', '', 'oro'); dopo(.8, () => this.fermo()); }); } else if (t === 'ferma') dopo(.05, () => this.fermo()); else if (t === 'tunnel') Suono.di('vento'); else if (t === 'esce') Suono.di('tab', .3);
  },
  fermo() { if (!G || G.fase !== 'corre') return; if (palline.some(q => q.st === 'rotola' || q.st === 'tunnel' || ((q.st === 'acqua' || q.st === 'fuori')) || (q.st === 'buca' && !q.fine))) return; for (const q of G.P) { q.r = R_; } const q = G.q, s = G.st[G.turno]; s.tanti += q.cam || 0; q.cam = 0; G.fase = 'attesa';
    if (G.id === 'vicino') { q.fine = true; G.dist[q.id] = q.st === 'buca' ? 0 : Math.hypot(q.x - Bu.b[0], q.z - Bu.b[1]) + (Bu.due && Bu.h(q.x, q.z) < Bu.h(...Bu.b) - .3 ? 5 : 0); if (q.st !== 'buca') votino(`${metri(G.dist[q.id])} dalla buca`); return dopo(.7, () => this.prossimo()); }
    if (!q.fine && q.colpi >= MAXC) { q.fine = true; q.st = 'fuori_'; urla('Si passa', `${MAXC} colpi bastano`, 'no'); return dopo(1, () => this.prossimo()); } dopo(.18, () => this.prossimo()); },
  dispetto(da) { if (G?.fase !== 'mira' || G.usata || da === G.turno || !G.carte[da]) return; const c = CARTE[G.carte[da]], q = G.q; c.fa(q); G.usata = G.carte[da]; G.carte[da] = null; G.st[G.turno].subiti++; Suono.di('ohh'); Suono.di('no'); urla(c.nome, `${nm(da)} contro ${nm(G.turno)}`, 'viola'); turno_(); },
  fineBuca() {
    G.fase = 'fine'; const i = G.buche[G.k]; if (G.id === 'vicino') { const o = G.P.map(q => q.id).sort((a, b) => G.dist[a] - G.dist[b]); G.ult = o.map((p, k) => { const v = Math.max(0, (G.n > 3 ? 4 : G.n) - k - (G.n > 2 ? 0 : 0) - (k ? 0 : 0)) - (G.n <= 2 && k ? 1 : 0) + (G.dist[p] === 0 ? 1 : 0); G.punti[p] += v; return [p, v]; }); }
    else if (G.sola) { const c = G.P[0].colpi; for (let p = 0; p < G.n; p++) G.colpi[p].push(c); } else G.P.forEach(q => G.colpi[q.id].push(q.colpi));
    G.k++; if (G.k >= G.buche.length) return this.finale(); tabellone();
  },
  totale(p) { return G.id === 'vicino' ? -G.punti[p] : G.colpi[p].reduce((a, b) => a + b, 0); }, par() { return G.buche.slice(0, Math.max(G.colpi[0].length, 0)).reduce((a, i) => a + BUCHE[i].par, 0); },
  finale() {
    const o = Array.from({ length: G.n }, (_, i) => i).sort((a, b) => this.totale(a) - this.totale(b)), v = o[0], pari = G.n > 1 && !G.sola && this.totale(o[0]) === this.totale(o[1]); Suono.di('bene'); P3.festa = 1; const t = this.totale(0), par = this.par(); let rec = false;
    if (G.sola || G.n === 1) { const k = (G.sola ? 'insieme_' : '') + G.giro; if (!S.lib.rec[k] || t < S.lib.rec[k]) { rec = true; S.lib.rec[k] = t; } } else if (!pari) { const n = giocatori()[v].nome; if (n) S.lib.vinte[n] = (S.lib.vinte[n] || 0) + 1; } salva(); G.ordine = o; G.pari = pari; G.rec = rec; G.tit = titoli(); fineGiro(t, par);
  }
};
const metri = d => d < 1 ? `${Math.round(d * 100)} cm` : `${d.toFixed(1).replace('.', ',')} m`;
const mescola = a => { for (let i = a.length; i--;) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
function titoli() { const T = {}, S_ = G.st.map(s => ({ ...s, piano: s.tiri ? 1 - s.somma / s.tiri : 0, forte: s.tiri ? s.forte + s.somma / s.tiri / 10 : 0 })), presi = new Set(); for (const [k, n, d] of TITOLI) { let b = -1; S_.forEach((s, i) => { if (!T[i] && s[k] > 0 && (b < 0 || s[k] > S_[b][k])) b = i; }); if (b >= 0 && !presi.has(k)) { const m = Math.max(...S_.map(s => s[k])); if (S_[b][k] === m) { T[b] = [n, d]; presi.add(k); } } } const altri = mescola([['Turista', 'qui per il panorama'], ['Ospite d\'onore', 'qui per il buffet'], ['Fotografo', 'tanti scatti, pochi colpi di genio'], ['Filosofo', 'conta il viaggio, non la buca'], ['Mistero', 'nessuno sa come abbia fatto'], ['Tifoso', 'il migliore a fare il tifo']]); for (let i = 0; i < G.n; i++) T[i] ||= altri.pop(); return T; }
