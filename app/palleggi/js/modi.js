// Le cinque modalità. Ognuna: inizia, tocco(R), caduta, muovi, sa(trucco).
const L_ = () => S.lib, fatto = i => !!L_().fatti[i], quanti_ = () => ALBUM.filter((_, i) => fatto(i)).length;
const imparato = id => ALBUM.some((l, i) => l.pr.trucco === id && fatto(i)), sbloccato = id => ['cr7', 'messi', 'baggio', 'io'].includes(id) || ALBUM.some((l, i) => l.pr.campione === id && fatto(i)), postoAperto = id => id === 'cortile' || ALBUM.some((l, i) => l.pr.posto === id && fatto(i));
const VOTO = { pulito: 'Pulito!', bene: 'Bene', sporco: 'Storto' };
// punti: valore del gesto × precisione × varietà
function punteggio() { return { p: 0, var: 0, ult: '', get x() { return 1 + Math.min(8, this.var) * .5; }, conta(R) { const id = R.id; if (id === this.ult) this.var = Math.max(0, this.var - 2); else this.var++; this.ult = id; const b = (R.trucco ? trucco(id).p : PARTI[id].p) + (io.g.forte === R.parte ? 5 : 0), v = Math.round(b * { pulito: 1.5, bene: 1, sporco: .5 }[R.q] * this.x); this.p += v; return v; }, giu() { this.var = 0; this.ult = ''; } }; }
const xx = n => '×' + String(n).replace('.', ',');
function reazione(R, extra = '') { if (R.trucco) return urla(trucco(R.trucco).nome, extra, 'oro'); if (R.mancato) return votino(`Per ${R.mancato.nome} ci voleva ${CON[R.mancato.parte]}`, 'sporco'); if (R.perso) return votino('Tre storti di fila: è scappato', 'sporco'); votino(R.q === 'sporco' ? (R.e > 0 ? 'Storto, un filo presto' : 'Storto, un filo tardi') : VOTO[R.q] + extra, R.q); }
const CON = { piede: 'il piede', ginocchio: 'il ginocchio', petto: 'il petto', testa: 'la testa' };
const lato = i => i ? L_().chi2 : L_().chi;
function schiera(chi, posto) { vaiPosto(posto || L_().posto); entra_(campione(chi)); sottoPiede(); palP.p.set(-.09, RP, .3); mettiPosa(io.o, PC.attesa(0)); vel = 1; tempoV = 1; camGioco(); }

const MOD = {
  /* ---------- album ---------- */
  album: {
    strisce: true, sa: id => imparato(id) || M_.l.impara === id || !!M_.l.ob.trucchi?.[id],
    inizia(due, n) { this.n = n; const l = this.l = ALBUM[n]; vel = l.v; schiera(L_().chi); vel = l.v; Object.assign(this, { t: 0, parti: {}, trucchi: {}, seq: 0, fila: 0, alt: 0, ult: '', pt: punteggio(), sporchi: 0, fine: 0 }); mazzo(Object.keys(l.ob.trucchi || {})); this.segna(); suggerisci('Tocca per alzare il pallone'); },
    via() { suggerisci(this.l.impara ? 'Striscia mentre sale, poi tocca' : this.l.dice); },
    tocco(R) {
      if (this.fine) return; const o = this.l.ob; this.t++; this.parti[R.parte] = (this.parti[R.parte] || 0) + 1; if (R.trucco) this.trucchi[R.trucco] = (this.trucchi[R.trucco] || 0) + 1; if (R.q === 'sporco') this.sporchi++; this.fila = R.q === 'pulito' ? this.fila + 1 : 0; this.alt = R.id === this.ult ? 1 : this.alt + 1; this.ult = R.id; const v = this.pt.conta(R);
      if (o.seq) { const n = o.seq.length, i = this.seq % n; if (o.seq[i] === R.parte) this.seq++; else { this.seq -= i; if (o.seq[0] === R.parte) this.seq++; } } if (this.l.sale) vel += this.l.sale;
      reazione(R, o.punti ? ` +${v}` : ''); this.segna(); if (!R.perso && this.ok()) { this.fine = 1; const r = R.trucco ? trucco(R.trucco).dur / vel + .25 : .35; dopo(r, () => { if (B_.st !== 'terra') this.vinto(); }); }
    },
    prove() { const o = this.l.ob, r = []; if (o.tocchi) r.push(['Tocchi', this.t, o.tocchi]); for (const k in o.parti || {}) r.push([icona(k), this.parti[k] || 0, o.parti[k]]); for (const k in o.trucchi || {}) r.push([trucco(k).nome, this.trucchi[k] || 0, o.trucchi[k]]); if (o.puliti) r.push(['Puliti di fila', this.fila, o.puliti]); if (o.punti) r.push(['Punti', this.pt.p, o.punti]); if (o.alterna) r.push(['Senza ripeterti', this.alt, o.alterna]); if (o.seq) r.push(['seq', this.seq, o.seq.length * o.giri]); return r; },
    ok() { return this.prove().every(r => r[1] >= r[2]); },
    segna() { const P = this.prove(), o = this.l.ob, tanti = P.length > 4; if (tanti) { const f = P.filter(r => r[1] >= r[2]).length; for (const e of $('#mazzo').children) e.classList.toggle('fatto', (this.trucchi[e.dataset.t] || 0) > 0); return segna(`<div class="ob"><span>Trucchi<b>${f}/${P.length}</b></span></div>`); } segna(`<div class="ob">${P.map(([t, v, n]) => t === 'seq' ? `<span class="seq">${o.seq.map((k, i) => `<i class="${v >= n || i < v % o.seq.length ? 'si' : i === v % o.seq.length ? 'ora_' : ''}">${icona(k)}</i>`).join('')}<b>${Math.min(o.giri, v / o.seq.length | 0)}/${o.giri}</b></span>` : `<span class="${v >= n ? 'si' : ''}">${t}<b>${Math.min(v, n)}/${n}</b></span>`).join('')}</div>`); },
    vinto() { fine_(); mazzo([]); suggerisci(''); const l = this.l, prima_ = L_().fatti[this.n] || 0, lucida = this.sporchi ? 1 : 2; L_().fatti[this.n] = Math.max(prima_, lucida); salva(); urla('Celo!', '', 'oro'); dopo(1, () => { Suono.di('bene'); const pr = l.pr, su = this.n + 1 < ALBUM.length; foglio(`<div class="premio"><div class="fig grande ${lucida > 1 ? 'lucida' : ''} attacca"><img src="fig/${this.n}.jpg" alt=""><b>${nomeFig(this.n)}</b></div><div><h2>${prima_ ? 'Ce l\'avevi già' : 'Figurina attaccata'}</h2><p>${!prima_ && pr.campione ? `Ora puoi giocare con ${esc(campione(pr.campione).nome)}.` : !prima_ && pr.trucco ? `${trucco(pr.trucco).nome} è tuo in tutte le modalità.` : !prima_ && pr.posto ? `Si gioca anche qui: ${POSTI.find(q => q.id === pr.posto).nome}.` : `${quanti_()} su ${ALBUM.length} nell'album.`}</p><p class="nota">${lucida > 1 ? 'Lucida: nemmeno un tocco storto.' : prima_ > 1 ? 'La tua resta lucida.' : 'Rifalla senza tocchi storti e diventa lucida.'}</p></div></div><div class="piede">${bt('album', 'Album')}${su ? bt('av', 'La prossima', 'forte') : bt('esci', 'Menu', 'forte')}</div>`, { av: () => { chiudi(); provaFig(this.n + 1); }, album: () => { menu(); album(); } }, 'basso'); }); },
    caduta() { mazzo([]); suggerisci(''); if (this.fine) this.fine = 0; urla('Manca', '', 'no'); dopo(1.15, () => { const p = this.prove(); foglio(`<h2>${p.filter(r => r[1] < r[2]).length === 1 && p.every(r => r[1] / r[2] > .7) ? 'C\'eri quasi' : 'Pallone per terra'}</h2><p>${B_.sporchi > 2 ? 'Tre tocchi storti di fila e il pallone scappa. Aspetta che il cerchio sia stretto.' : this.l.impara ? this.dritta() : 'Tocca quando il cerchio si stringe sul pallone.'}</p><div class="piede">${bt('album', 'Album')}${bt('ripeti', 'Riprova', 'forte')}</div>`, { album: () => { menu(); album(); }, ripeti: () => parti('album', 0, this.n) }, 'basso'); }); },
    dritta() { const t = trucco(this.l.impara); return `${t.nome}: ${[...t.cod].map(freccina).join('')} mentre il pallone sale, poi tocca con ${CON[t.parte]}.`; }
  },
  /* ---------- senza fine ---------- */
  infinito: {
    strisce: true, sa: imparato,
    inizia() { schiera(L_().chi); vel = .9; this.pt = punteggio(); this.n = 0; mazzo(TRUCCHI.filter(t => imparato(t.id)).map(t => t.id)); this.segna(); suggerisci('Tocca per alzare il pallone'); }, via() { suggerisci('Cambia parte: il moltiplicatore cresce'); },
    segna() { segna(`<div class="pun"><b>${this.pt.p}</b><i>${xx(this.pt.x)}</i><span>${this.n} tocchi</span></div>`); },
    tocco(R) { this.n++; const v = this.pt.conta(R); vel = Math.min(1.75, vel + (R.trucco ? .009 : .006)); reazione(R, ` +${v}`); this.segna(); if (this.n % 25 === 0) dopo(.5, () => B_.st !== 'terra' && urla(this.n + ' tocchi')); },
    caduta() { suggerisci(''); mazzo([]); urla('Per terra', '', 'no'); const v = this.pt.p, r = record('infinito', v); if (this.n > (L_().rec.tocchi || 0)) { L_().rec.tocchi = this.n; salva(); } dopo(1.15, () => finale(r ? 'Nuovo record' : v > L_().rec.infinito * .8 ? 'A un passo dal record' : 'Bella serie', `<p class="num">${v}</p><p>${this.n} tocchi senza farlo cadere. Il tuo record è ${L_().rec.infinito} punti e ${L_().rec.tocchi} tocchi.</p>`, r)); }
  },
  /* ---------- un minuto ---------- */
  minuto: {
    strisce: true, sa: id => M_.due || imparato(id),
    inizia(due) { this.due = due; this.tot = [0, 0]; this.turno = 0; this.giro(); },
    giro() { schiera(lato(this.turno)); vel = 1; this.t = 60; this.va = false; this.pt = punteggio(); mazzo(TRUCCHI.filter(t => this.sa(t.id)).map(t => t.id)); this.segna(); this.due && urla(nome(this.turno), 'Tocca a te'); suggerisci('Il minuto parte quando tocchi'); }, via() { this.va = true; suggerisci(''); },
    segna() { const s = Math.ceil(this.t); segna(`<div class="pun"><em class="${s < 11 ? 'poco' : ''}">${s}</em><b>${this.pt.p}</b><i>${xx(this.pt.x)}</i></div>`); },
    muovi(dt) { if (!this.va) return; const s = Math.ceil(this.t); this.t -= dt; if (Math.ceil(this.t) !== s) { if (s < 7) Suono.di('tic'); this.segna(); } if (this.t <= 0) { this.t = 0; this.va = false; Suono.di('fischio'); this.chiude(); } },
    tocco(R) { if (!this.va) return; const v = this.pt.conta(R); vel = Math.min(1.35, vel + .004); reazione(R, ` +${v}`); this.segna(); },
    caduta() { if (!this.va) return; this.pt.giu(); this.segna(); urla('Per terra', 'Si riparte', 'no'); dopo(1, () => { if (!this.va) return; sottoPiede(); dopo(.35, () => this.va && B_.st === 'piede' && tocca()); }); },
    chiude() { fine_(); mazzo([]); suggerisci(''); annulla(); const v = this.pt.p; this.tot[this.turno] = v; urla('Tempo!', '', 'oro'); dopo(1.2, () => { if (this.due) { if (!this.turno) return passa(1, `${nome(0)} ha fatto ${v} punti.`, () => { this.turno = 1; this.giro(); }); const [a, b] = this.tot; return finale(a === b ? 'Pari' : `Vince ${nome(a > b ? 0 : 1)}`, classifica([0, 1].map(i => ({ nome: nome(i), p: this.tot[i], io: this.tot[i] === Math.max(a, b) }))), true); } const r = record('minuto', v); finale(r ? 'Nuovo record' : 'Tempo scaduto', `<p class="num">${v}</p><p>${r ? 'Il minuto migliore finora.' : `Il tuo record è ${L_().rec.minuto}.`}</p>`, r); }); }
  },
  /* ---------- fai come lui ---------- */
  specchio: {
    strisce: false, sa: () => false,
    inizia() { schiera(L_().chi); this.seq = [this.pesca(), this.pesca()]; this.cuori = 3; this.fase = 'attesa'; this.i = 0; this.auto = 0; mazzo([]); this.segna(); suggerisci('Tocca e guarda: poi li rifai tu'); },
    pesca() { const u = this.seq || []; let x; do x = scegli(ORDINE); while (u.length > 1 && u.at(-1) === x && u.at(-2) === x); return x; },
    via() { suggerisci(''); this.mostra(); }, mostra() { this.fase = 'guarda'; this.auto = 1; this.lista = [...this.seq]; vel = 1.1; urla('Guarda', `${this.seq.length} tocchi`); this.i = 0; this.segna(); },
    muovi() { if (this.fase === 'guarda' && B_.st === 'volo') pilota(this.lista); },
    segna(ic) { const g = this.fase === 'guarda'; segna(`<div class="spe"><span class="cuori">${[0, 1, 2].map(i => `<i class="${i < this.cuori ? 'si' : ''}"></i>`).join('')}</span><span class="seq">${this.seq.map((k, i) => `<i class="${i < this.i ? 'si' : i === this.i && !g ? 'ora_' : ''}">${i < this.i ? icona(k) : ''}</i>`).join('')}</span></div>`); if (ic) grande(ic); },
    tocco(R) {
      if (this.fase === 'guarda') { this.i++; this.segna(R.parte); if (this.i >= this.seq.length) { this.fase = 'tu'; this.i = 0; this.auto = 0; vel = Math.min(1.15, .85 + this.seq.length * .02); B_.cima = 3.3; dopo(.3, () => { this.segna(); urla('Tocca a te', '', 'oro'); }); } return; }
      if (this.fase !== 'tu') return; if (R.parte !== this.seq[this.i]) { this.sbaglia(`Ci voleva ${CON[this.seq[this.i]]}`); return; }
      this.i++; this.segna(); votino(VOTO[R.q], R.q); if (R.perso) return; if (this.i >= this.seq.length) { this.fase = 'ponte'; Suono.di('si'); const n = this.seq.length; record('specchio', n); dopo(.25, () => { urla(n + ' su ' + n, '', 'oro'); }); this.seq.push(this.pesca()); B_.cima = 3.3; this.auto = 1; this.lista = ['testa']; dopo(.01, () => { this.fase = 'guarda_'; }); dopo(1.05, () => this.fase === 'guarda_' && this.mostra()); }
    },
    sbaglia(t) { if (this.fase === 'fine') return; this.cuori--; votino(t, 'sporco'); Suono.di('no'); this.fase = 'ponte'; this.segna(); if (this.cuori <= 0) { this.fase = 'fine'; dopo(.05, () => { if (B_.st !== 'terra') perso(); }); return this.chiude(); } this.auto = 1; B_.cima = 3.3; dopo(1.05, () => this.fase === 'ponte' && B_.st !== 'terra' && this.mostra()); },
    caduta() { if (this.fase === 'fine') return; this.cuori--; this.fase = 'ponte'; this.segna(); if (this.cuori <= 0) { this.fase = 'fine'; return this.chiude(); } urla('Per terra', '', 'no'); dopo(1.1, () => { sottoPiede(); this.auto = 0; suggerisci('Tocca per rivederli'); }); },
    chiude() { const n = this.seq.length - 1, r = L_().rec.specchio || 0; urla('Fine', '', 'no'); dopo(1.2, () => finale(n >= r && n > 1 ? 'Memoria da campione' : 'Ti sei perso', `<p class="num">${Math.max(0, n)}</p><p>${n > 1 ? 'tocchi ripetuti in ordine.' : 'Si parte da due: riprova.'} Il tuo record è ${r}.</p>`, n >= r && n > 1)); }
  },
  /* ---------- aggiungi un tocco ---------- */
  catena: {
    strisce: true, due: true, sa: () => true,
    inizia() { this.pt = [0, 0]; this.turno = Math.random() < .5 ? 0 : 1; this.seq = []; this.prende(); },
    prende() { schiera(lato(this.turno)); vel = .92; this.i = 0; this.fase = 'gioca'; mazzo(TRUCCHI.map(t => t.id)); this.segna(); urla(nome(this.turno), this.seq.length ? `Rifai ${this.seq.length === 1 ? 'il tocco' : `i ${this.seq.length} tocchi`} e aggiungine uno` : 'Comincia tu: un tocco o un trucco'); suggerisci('Tocca per alzare il pallone'); },
    via() { suggerisci(this.seq.length ? '' : 'Un tocco solo, quello che vuoi'); },
    segna() { segna(`<div class="duo">${[0, 1].map(i => `<span class="${i === this.turno ? 'ora_' : ''}">${nome(i)}</span>`).join(`<b>${this.pt[0]}</b><b>${this.pt[1]}</b>`)}</div><div class="spe piccolo"><span class="seq">${[...this.seq, '+'].map((k, i) => `<i class="${i < this.i ? 'si' : i === this.i ? 'ora_' : ''}">${i < this.i ? figuretta(k) : k === '+' ? '+' : ''}</i>`).join('')}</span></div>`); },
    tocco(R) { if (this.fase !== 'gioca') return; const d = R.trucco ? trucco(R.trucco).dur / vel : 0; if (this.i < this.seq.length) { if (R.id !== this.seq[this.i]) { this.fase = 'no'; votino(`Ci voleva: ${nomeGesto(this.seq[this.i])}`, 'sporco'); Suono.di('no'); return this.cade(1); } this.i++; this.segna(); reazione(R); return; }
      this.seq.push(R.id); this.i++; this.fase = 'ok'; this.segna(); reazione(R); if (R.perso) return; dopo(d + .3, () => { if (B_.st === 'terra') return; fine_(); io.st = 'esulta'; dopo(.9, () => { this.turno = 1 - this.turno; passa(this.turno, `${nome(1 - this.turno)} ha aggiunto un tocco. Ora sono ${this.seq.length}.`, () => this.prende()); }); }); },
    caduta() { if (this.fase === 'no') return; this.fase = 'no'; urla('Per terra', '', 'no'); this.cade(0); },
    cade() { mazzo([]); suggerisci(''); const v = 1 - this.turno; this.pt[v]++; this.segna(); dopo(1.4, () => { if (this.pt[v] >= 3) return finale(`Vince ${nome(v)}`, `<p class="num">${this.pt[0]} a ${this.pt[1]}</p><p>La catena più lunga era di ${this.seq.length} tocchi.</p>`, true); const s = this.seq; this.seq = []; this.turno = v; foglio(`<h2>Punto a ${nome(v)}</h2><p>La catena era:</p><p class="seq lunga">${s.map(k => `<i class="si">${figuretta(k)}</i>`).join('') || 'ancora vuota'}</p><div class="piede">${bt('via', `Ricomincia ${nome(v)}`, 'forte')}</div>`, { via: () => { chiudi(); this.prende(); } }, 'basso'); }); }
  },
  /* ---------- dimostrazioni e menu ---------- */
  mostra: { auto: 1, strisce: false, sa: () => true, inizia(due, L) { this.base = L; this.lista = []; }, muovi() { if (B_.st === 'piede') tocca(); if (!this.lista.length) this.lista = typeof this.base === 'function' ? this.base() : [...this.base]; pilota(this.lista); }, scatta(c) { this.su?.(c); }, tocco() { }, caduta() { sottoPiede(); }, via() { } }
};
