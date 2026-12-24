"use strict";
/* La finestra "Dentro": mette in scena la stanza, chi e' in casa adesso, la luce dell'ora e il fuoco. */
{
  const { W, H, PV, K, STANZE, M, TINTA } = INTERNI, SC = 1.5, NOTTE = () => E.ora < 6.3 || E.ora > 22.6;
  const D = INTERNI; let Q = null, tl = null, lu = null;
  const NOMI = { tenda: 'Nella tenda', tendone: 'Nella tenda grande' };
  D.puo = k => !!STANZE[k];
  const aperto = (k, o) => k === 'faro' || k === 'castello' ? true : k === 'stazione' ? o >= 5 : k === 'terme' ? o >= 8 && o < 23 : k === 'scuola' ? o >= 8 && o < 17 : k === 'cinema' ? o >= 16 || o < .5 : ['fabbrica', 'uffici', 'negozi'].includes(k) ? o >= 7.5 && o < 19.5 : k === 'bar' ? o >= 6.5 && o < 23.5 : o >= 6.3 && o < 21;
  /* prepara la stanza e chi c'e' */
  D.apri = (lotto, s, gf) => {
    const seme = s.j.s + lotto.i * 7, k = s.j.k; tl = tela(W * SC, H * SC); const g = tl.getContext('2d'); g.scale(SC, SC); lu = tela(W / 4, H / 4);
    Q = { g, r: caso(seme), k, gf, lotto, posti: [], letti: [], luci: [], vetri: [], dietro: [], vivi: [], gente: [], colpo: 0, t: 0, frase: '', entrata: null, gatti: null,
      posto(x, y, posa, fa, dir = 1, chi) { this.posti.push({ x, y, posa, fa, dir, chi, i: this.posti.length }); }, letto(x, y, dir = 1, c) { this.letti.push({ x, y, dir, c }); }, luce(x, y, r, c, t) { this.luci.push([x, y, r, c, t]); }, vivo(f, y = 0) { this.vivi.push([y, f]); }, gatto(x, y, dorme, d = 1) { this.gatti = [x, y, dorme, d]; },
      davanti(x, y, w, h, Y) { this.vivi.push([Y, g => g.drawImage(tl, x * SC, y * SC, w * SC, h * SC, x, y, w, h)]); },
      banco(x, y) { this.vivi.push([y - 1, g => M.tavolo(g, x, y, 84, 56, '#a5744a', 10)]); }, scrivania(x, y) { this.vivi.push([y - 1, g => { M.tavolo(g, x, y, 150, 60, '#e6dcc8', 12); M.ret(g, x - 30, y - 104, 60, 38, '#33363a', 3); M.ret(g, x - 4, y - 68, 8, 6, '#33363a'); }]); },
      poltrona(x, y) { this.vivi.push([y + 8, g => { M.ret(g, x - 33, y - 62, 66, 78, '#8a2a36', 14); M.ret(g, x - 27, y - 56, 54, 60, '#a53a46', 11); }]); } };
    STANZE[k](Q); D.addobba(Q); Q.entrata = Q.entrata || [W - 60, 430];
    /* il gatto oggi e' in una casa sola tra tante, sempre la stessa per tutto il giorno; un cane nelle case con piu' gente */
    const case_ = SCENA.lotti.filter(q => q.s.p >= 1 && STANZE[q.s.j.k]).map(q => q.l.i), n = case_.length, h = floor(h1(floor(gf) * 1.7 + SEME) * n), v = floor(h1(floor(gf) * 2.9 + 5) * n); Q.conGatto = case_[h] === lotto.i || case_[v] === lotto.i;
    /* chi ci vive, o chi ci lavora */
    const ag = p => VITA.ag.get(p.id), tutti = VITA.lista.map(a => a.p), suoi = tutti.filter(p => FAM[p.fam].casa === lotto.i), pub = !TIPI[k]?.q; Q.pub = pub; Q.aperta = !pub || aperto(k, E.ora); Q.suoi = suoi;
    let L = []; if (!pub) L = suoi; else if (Q.aperta) { const r = caso(seme + floor(gf) * 13 + floor(E.ora)), mesc = l => l.map(p => [h1(p.id * 3.1 + floor(gf)), p]).sort((a, b) => a[0] - b[0]).map(q => q[1]), sc = p => eta(p, gf) > 4; if (Q.scuola) L = [...mesc(tutti.filter(p => eta(p, gf) >= 5 && eta(p, gf) < 14)).slice(0, 8), ...mesc(tutti.filter(p => /Insegna/.test(mestiere(p, gf)))).slice(0, 1)]; else if (Q.pubblico) L = mesc(tutti.filter(sc)).slice(0, 15); else { const a = mesc(tutti.filter(p => eta(p, gf) >= ETA_ADULTO && Q.chi?.test(mestiere(p, gf)))); L = a.slice(0, Q.posti.length - 1); if (L.length < 2) L = [...L, ...mesc(tutti.filter(p => eta(p, gf) >= ETA_ADULTO && !L.includes(p))).slice(0, 2)]; } }
    if (Q.ospiti && Q.aperta && !NOTTE() && aperto(k, E.ora)) L = [...L, ...tutti.filter(p => eta(p, gf) >= 18 && !suoi.includes(p)).map(p => [h1(p.id * 1.7 + floor(gf) + floor(E.ora)), p]).sort((a, b) => a[0] - b[0]).slice(0, Q.ospiti).map(q => q[1])];
    Q.elenco = L; for (const p of L) if (pub || !suoi.includes(p) || !ag(p) || ag(p).dentro) entra(p, true); Q.vuota = !pub && !suoi.length; return Q;
  };
  /* sistemare qualcuno: a letto se e' notte, in braccio se e' piccolissimo, se no al primo posto adatto */
  const libero = (p, an) => { const pr = Q.posti.filter(q => !Q.gente.some(a => a.q === q) && (!q.chi || (q.chi === 'p') === an < 13)), m = pr.filter(q => q.chi), l = Q.pubblico || Q.scuola ? pr : an < 13 && m.length ? m : pr; return l.length ? l[floor(h1(p.id * 7.7 + Q.gente.length + floor(Q.t / 20)) * min(l.length, 4))] : null; };
  /* finiti i posti buoni: l'angolo piu' vuoto della stanza */
  const angolo = () => { let m = [480, 470], mv = -1; for (let i = 0; i < 40; i++) { const x = 90 + (i % 10) * 86, y = 450 + floor(i / 10) * 40, v = min(...Q.gente.filter(a => a.q).map(a => hypot(a.q.x - x, (a.q.y - y) * 1.6)), 300) + h1(i) * 20; if (v > mv) { mv = v; m = [x, y]; } } return m; };
  const entra = (p, subito) => {
    if (Q.gente.some(a => a.p === p)) return; const an = eta(p, Q.gf), a = { p, an, x: Q.entrata[0], y: Q.entrata[1], cambia: 14 + h1(p.id + 3) * 40, fase: 0, dir: -1 }; if (Q.lotto && !Q.pub && NOTTE() && !(Q.ospiti && !Q.suoi.includes(p))) { const l = Q.letti.find(l => !Q.gente.some(b => b.l === l)) ; if (an < 2) { const m = Q.gente.find(b => b.l && !b.nl && (b.p.id === p.ma || b.p.id === p.pa)); if (m) { m.nl = p; a.con = m; Q.gente.push(a); return; } } if (l) { a.l = l; Q.gente.push(a); return; } const c = Q.gente.find(b => b.l && !b.due); if (c) { c.due = 1; a.l = c.l; a.secondo = 1; Q.gente.push(a); return; } }
    if (an < 2) { const m = Q.gente.find(b => !b.l && b.an > 12 && !b.neonato && (b.p.id === p.ma || b.p.id === p.pa)) || Q.gente.find(b => !b.l && b.an > 12 && !b.neonato); if (m) { m.neonato = p; a.con = m; Q.gente.push(a); return; } }
    a.q = libero(p, an); if (!a.q) { const c = angolo(); a.q = { x: c[0], y: c[1], posa: 'piedi', fa: ['', 'racconta', 'mangia'][p.m % 3], dir: p.m % 2 ? 1 : -1, i: -1 }; } if (subito) { a.x = a.q.x; a.y = a.q.y; } Q.gente.push(a);
  };
  D.chiama = () => { const m = Q.elenco.filter(p => !Q.gente.some(a => a.p === p)); m.sort((a, b) => eta(b, Q.gf) - eta(a, Q.gf)).forEach((p, i) => { setTimeout(() => { if (!Q) return; const a = VITA.ag.get(p.id); if (a) { a.path = null; a.ruolo = null; a.att = 'casa'; a.dentro = true; a.fino = 90; a.dur = 90; [a.x, a.y] = a.porta(); } entra(p); }, i * 700); }); return m.length; };
  D.chiudi = () => { Q = null; if (tl) tl.width = lu.width = 0; tl = null; }; D.ora = () => Q; D.presente = p => Q?.gente.some(a => a.p === p); D.tocca = (x, y) => { let m = null, md = 60; for (const a of Q.gente) { if (a.con) continue; const X = a.l ? a.l.x : a.x, Y = a.l ? a.l.y - 14 : a.y - (a.q?.posa === 'terra' ? 50 : 80) * crescita(a.an), d = hypot(X - x, (Y - y) * .7); if (d < md) { md = d; m = a; } } if (m) m.saluta = 2; return m?.p; };
  D.cosa = p => { const a = Q?.gente.find(a => a.p === p); if (!a) return ''; if (a.con) return a.con.l ? 'dorme' : 'in braccio'; if (a.l) return 'dorme'; const A = p.f ? 'a' : 'o'; return { mescola: 'è al lavoro', mangia: 'mangia', cuce: 'cuce', legge: 'legge', telefono: 'guarda il telefono', batte: 'è al lavoro', suona: 'suona', chitarra: 'suona', racconta: 'racconta', balla: 'balla', dipinge: 'è al lavoro', gioca: 'gioca', scalda: 'si scalda', fila: 'fila la lana', indica: 'spiega', saluta: 'saluta' }[a.fa || a.q.fa] || (a.q.posa === 'piedi' ? 'si guarda intorno' : `sedut${A} con gli altri`); };
  /* un fotogramma */
  D.disegna = (tela_, dt) => {
    if (!Q) return; Q.t += dt; const g = tela_.getContext('2d'), t = Q.t, k = tela_.width / W, not = NOTTE() && !Q.pub; g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.fillStyle = '#1b1614'; g.fillRect(0, 0, W, H);
    for (const f of Q.dietro) f(g, t); g.drawImage(tl, 0, 0, W, H);
    const L = [...Q.vivi]; if (Q.conGatto && Q.gatti) { const [x, y, d, v] = Q.gatti; L.push([max(y, 1) + 2, g => M.gatto(g, x, y, t, d || not, v)]); }
    for (const a of Q.gente) {
      if (a.con) continue; if (a.saluta > 0) a.saluta -= dt;
      if (a.l) { const l = a.l, y = l.y - (a.secondo ? 13 : 0); L.push([y - 40 + (a.secondo ? -1 : 0) + 41, g => { dormiente(g, a.p, { x: l.x + (a.secondo ? 6 * l.dir : 0), y, k: 1.35, gf: Q.gf, t, dir: l.dir, coperta: l.c }); if (a.nl) dormiente(g, a.nl, { x: l.x - 30 * l.dir, y: y + 7, k: 1.25, gf: Q.gf, t, dir: l.dir, coperta: '#f0e4cc' }); }]); continue; }
      const q = a.q, dx = q.x - a.x, dy = q.y - a.y, d = hypot(dx, dy), v = 120 * dt * (a.an > 70 ? .6 : 1); let cam = d > 4;
      if (cam) { a.x += dx / d * min(v, d); a.y += dy / d * min(v, d); a.fase += dt * 9; if (abs(dx) > 3) a.dir = dx > 0 ? 1 : -1; } else { a.x = q.x; a.y = q.y; a.dir = q.dir; a.cambia -= dt; if (a.cambia < 0) { a.cambia = 26 + Math.random() * 40; if (!Q.scuola && !Q.pubblico) { const n = libero(a.p, a.an); if (n && Math.random() < .7) a.q = n; } } }
      const s = crescita(a.an), siede = !cam && q.posa === 'siede', su = siede ? max(0, 43.5 - 29 * s * K) : 0, fa = a.saluta > 0 ? 'saluta' : a.neonato ? 'culla' : cam ? '' : q.fa;
      L.push([a.y, g => figura(g, a.p, { x: a.x, y: a.y - su, k: K, gf: Q.gf, t, posa: cam ? 'piedi' : q.posa, fa, dir: a.dir, cam, fase: a.fase, neonato: a.neonato, parla: q.fa === 'racconta' && !cam, retro: Q.schiena && siede && !(a.saluta > 0), senzaOmbra: su > 0 })]);
    }
    L.sort((a, b) => a[0] - b[0]); for (const [, f] of L) f(g, t);
    /* luce: un velo scuro bucato da finestre, fuochi e lampade */
    const x = lu.getContext('2d'), n = max(E.notte, Q.buio || 0), giorno = 1 - E.notte; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.fillStyle = css(misto(Q.buio ? '#8a7a80' : '#d8ccc4', not ? '#565f8c' : '#68607a', n)); x.fillRect(0, 0, lu.width, lu.height); x.globalCompositeOperation = 'lighter'; x.scale(.25, .25);
    const viva = [], acc = not || !Q.aperta ? 0 : 1; for (const [X, Y, r, c, tipo] of Q.luci) { const a = tipo === 'fuoco' ? (.62 + .06 * sin(t * 8 + X) + .05 * sin(t * 13.7)) * (.45 + .55 * n) * (not ? .8 : 1) : tipo === 'sempre' ? .8 : acc * liscia(.25, .7, n) * .72; if (a > .01) { lucina(x, X, Y, r, c, a); if (tipo !== 'sempre') viva.push([X, Y, r, c, a]); } }
    if (giorno > .05 && !Q.buio) for (const [X, Y, w, h] of Q.vetri) { lucina(x, X + w / 2, Y + h / 2, max(w, h) * 2.4, '#fff6e2', .42 * giorno * (E.meteo === 'sereno' ? 1 : .7)); x.fillStyle = css(misto(E.amb, '#fff2d6', .5), .16 * giorno * (E.meteo === 'sereno' ? 1 : .3)); x.beginPath(); x.moveTo(X, Y + h); x.lineTo(X + w, Y + h); x.lineTo(X + w * 1.5 + 60, 560); x.lineTo(X + 40, 560); x.fill(); }
    g.save(); g.globalCompositeOperation = 'multiply'; g.imageSmoothingQuality = 'high'; g.drawImage(lu, 0, 0, W, H); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; for (const [X, Y, r, c, a] of viva) lucina(g, X, Y, r * .5, c, a * .2); g.restore();
  };
}
