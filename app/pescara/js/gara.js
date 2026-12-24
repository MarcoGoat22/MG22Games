// La partita: un'azione alla volta. Non disegna nulla: restituisce azioni che la scena mette in campo.
const caso = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const uno = v => v[Math.floor(Math.random() * v.length)];
const tra = (x, a, b) => Math.max(a, Math.min(b, x));
const pesca = (v, peso) => { let t = 0; const w = v.map(x => { const k = Math.max(0, peso(x)); t += k; return k; }); let r = Math.random() * t; for (let i = 0; i < v.length; i++) if ((r -= w[i]) <= 0) return v[i]; return v[v.length - 1]; };

// quanto pesa ogni ruolo nei tre reparti
const PESO_ATT = { POR: 0, DC: .06, TER: .28, MED: .15, CEN: .55, ALA: 1, ATT: 1.25 };
const PESO_CEN = { POR: 0, DC: .15, TER: .35, MED: 1, CEN: 1.1, ALA: .45, ATT: .15 };
const PESO_DIF = { POR: 0, DC: 1.1, TER: .85, MED: .55, CEN: .22, ALA: .1, ATT: .03 };

class Gara {
  // lato: { club, xi:[{id,nome,cognome,ruolo,att:[..],v,en,tratti,face}], pan:[], mod, stile, indole, intesa, umano }
  constructor(casa, fuori, opz = {}) {
    this.l = [casa, fuori]; this.min = 0; this.gol = [0, 0]; this.ev = []; this.tempo = 1; this.rig = null;
    this.neutro = !!opz.neutro; this.tipo = opz.tipo || 'lega'; this.derby = opz.derby || false; this.secca = !!opz.secca;
    this.st = [0, 1].map(() => ({ tiri: 0, porta: 0, poss: 0, xg: 0, angoli: 0, falli: 0 }));
    this.mom = [0, 0]; this.ultimo = -9; this.voti = {}; this.spinta = [0, 0]; this.grida = 3; this.parla = [1, 1]; this.fine = false; this.bal = 0;
    this.recu = [Math.round(caso(1, 3)), Math.round(caso(2, 5))];
    this.l.forEach((l, i) => { l.fMedia = l.xi.reduce((s, p) => s + p.v, 0) / 11; l.i = i; l.cambi = 0; l.usciti = []; l.xi.forEach(p => { p.enm = p.en ?? 96; p.gia = 0; }); l.forza0 = this.forze(i); });
    this.due = !!opz.due; this.maxM = opz.maxM || 3; if (opz.min) { this.min = opz.min; if (opz.min >= 45) this.tempo = 2; } if (opz.gol) this.gol = opz.gol.slice();
  }
  rende(p, l) { // valore effettivo in questa partita
    let k = .84 + .16 * Math.min(1, p.enm / 88); k *= 1 + ((p.mor ?? 65) - 65) * .0007;
    if (p.tratti) { if (p.tratti.includes('derby') && (this.derby || this.grande)) k *= 1.05; if (p.tratti.includes('subentra') && p.entrato) k *= 1.07; }
    return p.v * k;
  }
  forze(i) {
    const l = this.l[i], m = MODULI[l.mod], ind = INDOLE[l.indole] || INDOLE.equilibrio, o = this.l[1 - i];
    const med = (P, on = 0) => { let s = 0, t = 0; l.xi.forEach(p => { const w = P[p.pos]; s += w * this.rende(p, l); t += w; }); return s / (t || 1); };
    const inf = Math.max(0, 11 - l.xi.length), manca = 1 - .055 * inf;
    const int = .965 + .06 * (l.intesa ?? 60) / 100, vant = STILI[l.stile].batte === o.stile ? 1.035 : STILI[o.stile].batte === l.stile ? .975 : 1;
    const casa = i === 0 && !this.neutro ? 1.018 : 1, voce = this.parla ? this.parla[i] : 1, sp = this.spinta && this.spinta[i] > this.min ? this.spintaT[i] : null;
    const por = l.xi.find(p => p.pos === 'POR'), k = int * manca * casa * voce;
    return {
      att: med(PESO_ATT) * k * m.att * vant * (sp === 'su' ? 1.045 : sp === 'calma' ? .98 : 1), ka: ind.att,
      cen: med(PESO_CEN) * k * m.cen * (sp ? 1.015 : 1),
      dif: med(PESO_DIF) * k * m.dif * (sp === 'calma' ? 1.05 : sp === 'su' ? .99 : 1), kd: ind.dif,
      por: por ? this.rende(por, l) * (.5 + .5 * k) : 30
    };
  }
  urla(i, tipo) { if (this.grida <= 0) return false; this.grida--; this.spintaT = this.spintaT || [null, null]; this.spintaT[i] = tipo; this.spinta[i] = this.min + 12; return true; }
  voto(p, d) { if (p && p.id != null) this.voti[p.id] = (this.voti[p.id] || 6) + d; }
  passo() {
    if (this.fine) return null;
    const lim = this.tempo === 1 ? 45 + this.recu[0] : 90 + this.recu[1];
    const dt = caso(1.7, 2.8); this.min += dt; this.bal++;
    if (this.min >= lim) {
      if (this.tempo === 1) { this.min = 45; this.tempo = 2; return { k: 'intervallo', min: 45 }; }
      this.min = 90; this.fine = true; return { k: 'fine', min: 90 };
    }
    this.l.forEach(l => l.xi.forEach(p => { p.enm -= dt * (p.pos === 'POR' ? .06 : .29) * (l.indole === 'attacca' ? 1.12 : 1) * (p.tratti?.includes('motorino') ? .7 : 1) * (p.eta > 32 ? 1.15 : 1); }));
    const F = [this.forze(0), this.forze(1)];
    let pc = .5 + (F[0].cen - F[1].cen) * .011; this.l.forEach((l, i) => { const s = i ? -1 : 1; if (l.stile === 'possesso') pc += .035 * s; if (l.stile === 'ripartenze') pc -= .03 * s; });
    pc = tra(pc, .27, .73); this.st[0].poss += pc; this.st[1].poss += 1 - pc;
    const i = Math.random() < pc ? 0 : 1, A = this.l[i], D = this.l[1 - i], fa = F[i], fd = F[1 - i];
    const base = { k: 'azione', min: Math.max(1, Math.floor(this.min)), i };
    // falli e cartellini
    if (Math.random() < .085) return this.cartellino(1 - i, base);
    if (Math.random() < .007) { const l = this.l[i], p = pesca(l.xi, p => p.pos === 'POR' ? .1 : p.tratti?.includes('cristallo') ? 3.5 : 1 + (100 - p.enm) / 60); if (p) return this.infortunio(i, p, base); }
    const q = Math.exp(.019 * (fa.att - fd.dif)) * fa.ka / fd.kd;
    let pOcc = .315 * q * (A.stile === 'ripartenze' ? .92 : 1); pOcc = tra(pOcc, .06, .8);
    if (Math.random() > pOcc) return { ...base, esito: 'persa', zona: caso(.3, .8), da: this.chi(A, PESO_CEN), su: this.chi(D, PESO_DIF) };
    // un'occasione
    let xg = .045 + .5 * Math.pow(Math.random(), 2.35); if (A.stile === 'ripartenze') xg *= 1.13; xg = tra(xg * Math.pow(q, .25), .03, .62);
    const r = Math.random(), tipi = A.stile === 'fasce' ? ['cross', 'cross', 'cross', 'fuori', 'filtrante', 'angolo'] : A.stile === 'ripartenze' ? ['contropiede', 'contropiede', 'filtrante', 'fuori', 'cross', 'angolo'] : ['filtrante', 'filtrante', 'fuori', 'cross', 'angolo', 'contropiede'];
    let tipo = xg < .1 ? uno(['fuori', 'cross', 'fuori']) : uno(tipi); if (r < .03) { tipo = 'rigore'; xg = .77; } else if (r < .075) { tipo = 'punizione'; xg = caso(.08, .2); }
    if (tipo === 'angolo') this.st[i].angoli++;
    const p = tipo === 'rigore' ? this.batte(A, 'rigorista', A.rig) : tipo === 'punizione' ? this.batte(A, 'piazzati', A.pun) : this.chi(A, PESO_ATT, p => Math.pow(p.at[0] / 60, 2.5));
    const altri = A.xi.filter(x => x !== p && x.pos !== 'POR'), q2 = pesca(altri, x => (PESO_ATT[x.pos] + .15) * Math.pow(x.at[1] / 60, 2)), d = this.chi(D, PESO_DIF);
    const az = { ...base, tipo, xg, p, q: q2, d };
    // momento chiave?
    const lib = this.min - this.ultimo > (this.due ? 6 : 9);
    if (A.umano && lib && this.mom[i] < this.maxM && (xg > (this.due ? .17 : .25) || tipo === 'punizione' || (this.min > 60 && this.mom[i] === 0 && xg > .1))) return this.momento(az, i);
    if (D.umano && !A.umano && lib && this.mom[i] < 2 && xg > .3) return this.momento(az, i);
    return this.tira(az, null);
  }
  chi(l, P, k) { return pesca(l.xi, p => P[p.pos] * (k ? k(p) : 1)); }
  batte(l, t, id) { return l.xi.find(p => id != null && p.id === id) || l.xi.find(p => p.tratti?.includes(t)) || l.xi.slice().sort((a, b) => b.at[0] + b.at[1] - a.at[0] - a.at[1])[0]; }
  momento(az, i) {
    this.mom[i]++; this.ultimo = this.min;
    const att = this.l[i].umano, mappa = { filtrante: 'solo', contropiede: 'due', cross: 'fondo', fuori: 'limite', punizione: 'punizione', angolo: 'angolo', rigore: 'rigore' };
    let s = mappa[az.tipo]; const N = c => c ? c.cognome : '';
    const fr = t => t.replace(/\{p\}/g, N(az.p)).replace(/\{q\}/g, N(az.q)).replace(/\{d\}/g, N(az.d));
    if (att && this.due && s === 'rigore') { az.scelta = { att: true, i, cue: 'Rigore! Sul dischetto va ' + N(az.p) + '.', o: ['Alla sinistra del portiere', 'Forte al centro', 'Alla destra del portiere'].map((t, k) => ({ t, stat: k === 1 ? 'coraggio' : 'precisione', chi: az.p, pr: k === 1 ? .68 : .72, m: 0, fin: 'rigore' })) }; return az; }
    if (att && s === 'rigore') {
      const l = this.l[i], c = l.xi.filter(p => p.pos !== 'POR').sort((a, b) => this.dischetto(b) - this.dischetto(a)).slice(0, 3);
      az.scelta = { att: true, i, cue: 'Rigore per ' + (l.club.nome) + '. Chi lo calcia?', o: c.map(p => ({ t: p.cognome, stat: p.tratti?.includes('rigorista') ? 'rigorista' : 'attacco ' + Math.round(p.at[0]), chi: p, pr: this.dischetto(p), fin: 'rigore' })) };
      return az;
    }
    if (!att && !DIFESE[s]) s = 'fondo';
    const vv = (att ? MOMENTI : DIFESE)[s].v, nuovi = vv.filter(x => !Gara.visti.includes(x.cue)), v = uno(nuovi.length ? nuovi : vv); if (nuovi.length < 2) Gara.visti = Gara.visti.filter(c => !vv.some(x => x.cue === c)); Gara.visti.push(v.cue); az.tipo = (att ? MOMENTI : DIFESE)[s].tipo;
    const F = this.forze(1 - i), Fa = this.forze(i);
    if (att) {
      const nomi = ['attacco', 'tecnica', 'difesa', 'fisico'];
      az.scelta = { att: true, i, cue: fr(v.cue), o: v.o.map(([t, st, m, fin]) => { const ass = fin === 'assist' || fin === 'testa', chi = ass && az.tipo !== 'angolo' ? az.q : az.p, a = ass ? (az.p.at[1] + chi.at[st === 3 ? 3 : 0]) / 2 : az.p.at[st];
        let pr = .275 + (a - (F.dif * .45 + F.por * .55)) * .009 + m; if (az.p.tratti?.includes('freddo')) pr += .06; if (fin === 'punizione' && az.p.tratti?.includes('piazzati')) pr += .1; if (fin === 'punizione') pr -= .06;
        return { t: fr(t), stat: ass && chi !== az.p ? N(az.p) + ' ' + Math.round(az.p.at[1]) + ', ' + N(chi) + ' ' + Math.round(chi.at[st === 3 ? 3 : 0]) : nomi[ass && st === 1 ? 0 : st] + ' ' + Math.round(az.p.at[ass && st === 1 ? 0 : st]), chi, pr: tra(pr, .07, .82), m, fin }; }) };
    } else {
      const b = az.tipo === 'rigore' ? .76 : tra(.44 + (Fa.att - F.dif * .5 - F.por * .5) * .009, .15, .62);
      az.scelta = { att: false, i, cue: fr(v.cue), o: v.o.map(([t, m, g]) => ({ t: fr(t), pr: tra(b - m * 1.15, .05, .9), m, giallo: !!g, fin: az.tipo === 'rigore' ? 'rigore' : 'tiro' })) };
    }
    az.scelta.o.sort(() => Math.random() - .5);
    return az;
  }
  dischetto(p) { return tra(.71 + (p.at[0] - this.forze(1 - this.l.findIndex(l => l.xi.includes(p))).por) * .004 + (p.tratti?.includes('rigorista') ? .13 : 0) + (p.tratti?.includes('freddo') ? .06 : 0), .5, .95); }
  // n = opzione scelta; copre = opzione coperta dall'altro giocatore (solo in due)
  decidi(az, n, copre) {
    const o = az.scelta.o[n]; let pr = o.pr; if (copre != null) pr = tra(copre === n ? pr * .32 : pr * 1.28, .04, .88);
    const best = az.scelta.o.every(x => (az.scelta.att ? x.m : -x.m) <= (az.scelta.att ? o.m : -o.m) + 1e-6) || az.scelta.o.every(x => (az.scelta.att ? x.pr <= o.pr : x.pr >= o.pr)); az.giusta = best; az.presa = o;
    if (o.chi && az.scelta.att) { if (o.fin === 'assist' || (o.fin === 'testa' && o.chi !== az.p)) { az.ass = az.p; az.tir = o.chi; } else { az.tir = o.chi; if (az.tipo === 'rigore') az.p = o.chi; } }
    az.fin = o.fin; if (o.giallo && az.d && Math.random() < .8) az.gialloA = az.d;
    return this.tira(az, pr);
  }
  tira(az, pr) {
    const i = az.i, D = this.l[1 - i], por = D.xi.find(p => p.pos === 'POR'), s = this.st[i], t = az.tir || az.p;
    if (pr == null) {
      const f = this.forze(1 - i).por; pr = az.tipo === 'rigore' ? this.dischetto(t) : tra(az.xg * Math.exp(.013 * (t.at[0] - f)), .01, .8);
      if (!az.ass && !['rigore', 'punizione'].includes(az.tipo) && Math.random() < .72) az.ass = az.q === t ? az.p : az.q;
      az.fin = az.fin || { cross: 'testa', angolo: 'testa', fuori: 'tiro', filtrante: uno(['tiro', 'tiro', 'pallonetto']), contropiede: uno(['tiro', 'assist']), rigore: 'rigore', punizione: 'punizione' }[az.tipo];
      if (az.fin === 'assist' && !az.ass) az.fin = 'tiro';
    }
    az.tir = t; az.por = por; s.tiri++; s.xg += pr; az.pr = pr;
    const r = Math.random();
    if (r < pr) {
      az.esito = 'gol'; s.porta++; this.gol[i]++; this.voto(t, 1.1); this.voto(az.ass, .7); D.xi.forEach(p => PESO_DIF[p.pos] > .5 && this.voto(p, -.25)); this.voto(por, -.4);
      this.ev.push({ k: 'gol', i, min: az.min, chi: t, ass: az.ass || null, rig: az.tipo === 'rigore' });
      // di solito chi segna si copre appena, chi subisce spinge: tiene vive le partite
    } else {
      const x = Math.random(); az.esito = x < .5 ? 'parata' : x < .62 && az.tipo !== 'rigore' ? 'murata' : x < .7 ? 'palo' : 'fuori';
      if (az.esito === 'parata') { s.porta++; this.voto(por, az.xg > .25 || pr > .35 ? .45 : .2); } if (az.esito === 'murata') this.voto(az.d, .25); this.voto(t, az.tipo === 'rigore' ? -.6 : pr > .4 ? -.15 : .05);
    }
    if (az.gialloA) this.ammonisci(1 - i, az.gialloA, az);
    return az;
  }
  ammonisci(i, p, az) {
    if (!this.l[i].xi.includes(p)) return; p.gia++; this.voto(p, -.3);
    const rosso = p.gia > 1; az.cart = { i, p, rosso, secondo: rosso }; this.ev.push({ k: rosso ? 'rosso' : 'giallo', i, min: az.min, chi: p });
    if (rosso) this.espelli(i, p);
  }
  espelli(i, p) { const l = this.l[i]; l.xi = l.xi.filter(x => x !== p); l.usciti.push(p); p.espulso = true; this.voto(p, -1.2); if (p.pos === 'POR') { const r = l.xi.find(x => x.pos === 'ATT') || l.xi[l.xi.length - 1]; const v = l.pan.find(x => x.ruolo === 'POR'); if (v && l.cambi < 5) this.cambio(i, r, v, 'POR'); else { r.pos = 'POR'; r.v = 35; } } }
  cartellino(i, base) {
    const p = pesca(this.l[i].xi, p => p.pos === 'POR' ? .05 : (PESO_DIF[p.pos] + .3) * (p.tratti?.includes('testacalda') ? 2.6 : 1) * (p.gia ? .35 : 1)), v = pesca(this.l[1 - i].xi, p => PESO_CEN[p.pos] + .1);
    this.st[i].falli++; const az = { ...base, esito: 'fallo', p: v, d: p, zona: caso(.3, .75) };
    const r = Math.random(); if (r < .47) this.ammonisci(i, p, az); else if (r < .485) { az.cart = { i, p, rosso: true }; this.ev.push({ k: 'rosso', i, min: az.min, chi: p }); this.espelli(i, p); }
    return az;
  }
  infortunio(i, p, base) {
    const g = Math.max(1, Math.round(Math.pow(Math.random(), 2.2) * 9)); p.inf = g; this.ev.push({ k: 'infortunio', i, min: base.min, chi: p, g });
    const l = this.l[i], az = { ...base, esito: 'infortunio', p, g, da: p, zona: caso(.3, .6) };
    if (!l.umano || l.auto) this.sostAuto(i, p); else az.serveCambio = p;
    return az;
  }
  sostAuto(i, p) { const l = this.l[i], c = l.pan.filter(x => !x.usato && (x.ruolo === 'POR') === (p.pos === 'POR')); if (!c.length || l.cambi >= 5) { l.xi = l.xi.filter(x => x !== p); l.usciti.push(p); return null; } const e = c.sort((a, b) => valoreIn(b, p.pos) - valoreIn(a, p.pos))[0]; return this.cambio(i, p, e); }
  cambio(i, fuori, dentro, pos) {
    const l = this.l[i]; if (l.cambi >= 5 || dentro.usato) return null; const k = l.xi.indexOf(fuori);
    dentro.pos = pos || fuori.pos; dentro.slot = fuori.slot; dentro.v = valoreIn(dentro, dentro.pos); dentro.enm = dentro.en ?? 96; dentro.gia = 0; dentro.entrato = Math.floor(this.min); dentro.usato = true;
    if (k < 0) l.xi.push(dentro); else l.xi[k] = dentro; l.pan = l.pan.filter(x => x !== dentro); l.usciti.push(fuori); fuori.uscito = Math.floor(this.min); l.cambi++; this.ev.push({ k: 'cambio', i, min: Math.floor(this.min), chi: dentro, per: fuori }); return dentro;
  }
  // l'avversario cambia uomini e atteggiamento da solo
  pensaAI(i) {
    const l = this.l[i]; if (l.umano && !l.auto) return null; const d = this.gol[i] - this.gol[1 - i];
    if (this.min > 62) l.indole = d < 0 ? 'attacca' : d > 0 && this.min > 74 ? 'difendi' : l.indole0 || 'equilibrio';
    if (this.min > 55 && l.cambi < 5 && Math.random() < .2) { const p = l.xi.filter(p => p.pos !== 'POR').sort((a, b) => a.enm - b.enm)[0]; if (p && p.enm < 82) { const e = this.sostAuto(i, p); if (e) return { i, dentro: e, fuori: p }; } }
    return null;
  }
  // tutta d'un fiato, senza disegni
  corri() { let a; while ((a = this.passo())) { if (a.k === 'intervallo') continue; if (a.scelta && !a.esito) { const o = a.scelta.o, att = a.scelta.att; const n = Math.random() < .55 ? o.reduce((b, x, j) => (att ? x.pr > o[b].pr : x.pr < o[b].pr) ? j : b, 0) : Math.floor(caso(o.length)); this.decidi(a, n); } if (a.serveCambio) this.sostAuto(a.i, a.serveCambio); this.pensaAI(0); this.pensaAI(1); } if (this.secca && this.gol[0] === this.gol[1]) this.rigori(); return this; }
  rigori() {
    const s = [[], []], ord = [0, 1].map(i => this.l[i].xi.filter(p => p.pos !== 'POR').sort((a, b) => this.dischetto(b) - this.dischetto(a))); const n = i => s[i].filter(x => x.ok).length; let k = 0;
    while (true) { for (const i of [0, 1]) { const p = ord[i][k % ord[i].length]; s[i].push({ p, ok: Math.random() < this.dischetto(p) - .02 }); const rest = j => Math.max(0, 5 - s[j].length); if (k < 5 && (n(0) > n(1) + rest(1) || n(1) > n(0) + rest(0))) return this.rig = { s, r: [n(0), n(1)] }; } k++; if (k >= 5 && n(0) !== n(1)) return this.rig = { s, r: [n(0), n(1)] }; }
  }
  vince() { const [a, b] = this.gol; return a > b ? 0 : b > a ? 1 : this.rig ? (this.rig.r[0] > this.rig.r[1] ? 0 : 1) : -1; }
  pagelle(i) { const g = this.gol[i] - this.gol[1 - i]; const l = this.l[i], tutti = l.xi.concat(l.usciti); return tutti.map(p => ({ p, v: tra((this.voti[p.id] || 6) + tra(g, -2, 2) * .22 + (p._r ??= caso(-.45, .45)) + (p.v - this.l[1 - i].fMedia) * .012, 3.5, 10) })); }
}
Gara.visti = []; // gli indizi non tornano finche' non sono usciti tutti
const valoreGrezzo = (at, r) => RUOLI[r].pesi.reduce((s, w, i) => s + w * at[i], 0);
const valoreIn = (p, r) => valoreGrezzo(p.at, r) * (r === p.ruolo ? 1 : (ADATTO[p.ruolo][r] || (r === 'POR' || p.ruolo === 'POR' ? .4 : .78)));
if (typeof module !== 'undefined') module.exports = { Gara, valoreIn, valoreGrezzo, caso, uno, tra, pesca };
