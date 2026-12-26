{
self.MOTORE_ = { get S() { return S; }, set S(x) { S = x; }, disegna: c => disegna(c) };
const $ = s => document.querySelector(s), pagina = $('#pagina'), velo = $('#velo');
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const cif = t => String(t).split(/(\d+)/).map((x, i) => i % 2 ? `<span class="cif">${x}</span>` : esc(x)).join(''); // le cifre del titolo usano l'altro carattere, più leggibile
const caso = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const mischia = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = caso(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MIE = 'Le nostre', CATEGORIE = Object.keys(PAROLE);
const LIB = Object.fromEntries(CATEGORIE.map(c => [c, PAROLE[c].trim().split('\n').map(r => { const [p, s, i] = r.split(';'); return { p, s, i, c }; })]));

/* ---------- dati salvati ---------- */
// S.lib resta tra una serata e l'altra (anche nel proprio account); S.g è la partita in corso, solo su questo telefono
const CH = 'chi-e-il-gatto';
const base = () => ({ v: 1, lib: { t: 0, nomi: ['', '', '', ''], volti: [0, 1, 2, 3], gatti: 1, procioni: 0, sa: 'nulla', finisce: 'una', agg: 2, cat: [...CATEGORIE], tempo: 180, voto: 'voce', modi: [], mie: [], usate: [] }, punti: {}, g: null, f: 'home' });
// le impostazioni salvate prima dell'aggiornamento (22/12/2026) passano alle nuove regole di partenza
function sistema(l) {
  const r = { ...base().lib, ...l };
  if (l && l.agg !== 2) { r.agg = 2; if (l.sa === 'ignaro') { r.gatti = 0; r.procioni = 1; } r.sa = 'nulla'; r.cat = [...new Set([...(l.cat || []), ...CATEGORIE])].filter(c => c === MIE || LIB[c]); }
  return r;
}
let S = base(), db = null, timerDb = 0, timerDbMax = 0;
try { const x = JSON.parse(localStorage.getItem(CH)); if (x && x.v === 1) S = { ...base(), ...x, lib: sistema(x.lib) }; } catch {}
const suHot = window.claude?.hot;
function salva(lib) {
  if (self.STANZA_?.salvata(lib)) return;
  if (lib) S.lib.t = Date.now();
  try { localStorage.setItem(CH, JSON.stringify(S)); } catch {}
  if (lib && db) { clearTimeout(timerDb); timerDb = setTimeout(() => db.set(JSON.parse(JSON.stringify(S.lib))).catch(() => {}), 900); }
}
async function collega() {
  try {
    if (!window.claude?.use) return;
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!d || !u) return;
    const doc = d.doc('data/users/' + await u.id() + '/gatto'), snap = await doc.get();
    if (snap.metadata?.fromCache) return;
    const r = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
    db = doc;
    if (r && r.t > S.lib.t) { S.lib = sistema(r); salva(); if (S.f === 'prep') disegna(); }
    else if (S.lib.t) salva(true);
  } catch {}
}

/* ---------- suoni (spenti all'avvio) ---------- */
let ac = null, suoni = false;
const ONDE = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/>', SU = ONDE + '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', GIU = ONDE + '<path d="m16 9.500 5 5m0-5-5 5"/></svg>';
function nota(f, t = 0, d = 1, v = .12, tipo = 'sine', f2) {
  if (!suoni || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), k = ac.currentTime + t;
  o.type = tipo; o.frequency.setValueAtTime(f, k); if (f2) o.frequency.exponentialRampToValueAtTime(f2, k + d);
  g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(v, k + .015); g.gain.exponentialRampToValueAtTime(.0004, k + d);
  o.connect(g).connect(ac.destination); o.start(k); o.stop(k + d + .05);
}
const suono = {
  carta: () => nota(520, 0, .12, .05, 'triangle', 760),
  tocco: () => nota(330, 0, .1, .05, 'triangle'),
  campana: () => { for (const t of [0, .7]) { nota(1046, t, 1.6, .12); nota(2637, t, .8, .04); } },
  dubbio: () => { for (let i = 0; i < 4; i++) nota(98, i * .45, .3, .16, 'sine', 80); },
  miao: () => { nota(520, 0, .16, .07, 'triangle', 880); nota(880, .15, .5, .07, 'triangle', 430); },
  persona: () => { nota(294, 0, .5, .09); nota(233, .28, .9, .09); },
  festa: () => [392, 494, 587, 784].forEach((f, i) => nota(f, i * .11, .9, .08))
};
function pulsanteAudio() { const b = $('#audio'); b.innerHTML = suoni ? SU : GIU; b.setAttribute('aria-pressed', suoni); b.setAttribute('aria-label', suoni ? 'Suoni accesi' : 'Suoni spenti'); }

/* ---------- regole ---------- */
const L = () => S.lib, nomi = () => { // nomi puliti, senza vuoti né doppioni
  const visti = {};
  return L().nomi.map((x, i) => { let n = x.trim() || 'Ospite ' + (i + 1); const k = n.toLowerCase(); visti[k] = (visti[k] || 0) + 1; return visti[k] > 1 ? n + ' ' + visti[k] : n; });
};
const maxIntrusi = () => Math.max(1, Math.floor((L().nomi.length - 1) / 2)); // gatti e procioni insieme restano in minoranza
function limita() { const l = L(), m = maxIntrusi(); l.gatti = Math.min(l.gatti, m); l.procioni = Math.min(l.procioni, m - l.gatti); if (!(l.gatti + l.procioni)) l.gatti = 1; }
const paroleScelte = () => L().cat.flatMap(c => c === MIE ? L().mie.map(m => ({ ...m, c: MIE })) : LIB[c] || []);
function nuovaParola() {
  const tutte = paroleScelte();
  let libere = tutte.filter(w => !L().usate.includes(w.p));
  if (!libere.length) { const via = new Set(tutte.map(w => w.p)); L().usate = L().usate.filter(p => !via.has(p)); libere = tutte; }
  // prima si sceglie la categoria, così quelle piccole escono quanto le grandi
  const cat = [...new Set(libere.map(w => w.c))], c = cat[caso(cat.length)], qui = libere.filter(w => w.c === c), w = { ...qui[caso(qui.length)] };
  L().usate.push(w.p);
  const altraMia = !w.s;
  if (!w.s) { const altre = L().mie.filter(m => m.p !== w.p), r = altre.length ? altre[caso(altre.length)].p : LIB[CATEGORIE[caso(CATEGORIE.length)]][0].p; w.s = r; }
  // ogni tanto le due parole si scambiano, così chi le ricorda non capisce da solo di essere il procione
  if (!altraMia && L().procioni && L().sa !== 'indizio' && caso(2)) [w.p, w.s] = [w.s, w.p];
  return w;
}
// modalità in fondo alla preparazione: si possono accendere insieme. [chiave, nome, spiegazione, persone minime]
const MODI = [
  ['sfide', 'Sfide a tavola', 'A ogni giro la parola si dice in un modo buffo: cantando, a gesti, da telecronista.', 3],
  ['tutti', 'Notte dei gatti', 'Ogni tanto, a sorpresa, siete tutti gatti e nessuno lo sa.', 3],
  ['complice', 'Il complice', 'Una persona conosce la parola e sa chi è il gatto, ma tifa per lui.', 5],
  ['cane', 'Il cane da guardia', 'Una persona ha fiuto: sa che un infiltrato è fra due o tre nomi.', 5],
  ['lampo', 'Cena lampo', 'La candela dura 45 secondi. Poi si vota, pronti o no.', 3]
];
const SFIDE = ['Cantando', 'A gesti, senza parlare', 'Sottovoce, come un segreto', 'Con un accento straniero', 'Da telecronista', 'In dialetto', 'Con un verso o un rumore', 'Come se foste arrabbiatissimi', 'Come una pubblicità', 'Sotto forma di domanda', 'Come se steste per piangere', 'Con la voce di un bambino', 'Una cosa che non c\'entra niente', 'Guardando negli occhi chi avete accanto', 'Con aria da grande esperto', 'Come una dichiarazione d\'amore', 'Lentissimi, al rallentatore', 'Da nonna che vi offre da mangiare'];
const modo = k => (L().modi || []).includes(k) && L().nomi.length >= MODI.find(m => m[0] === k)[3];
const sfida = ora => { const altre = SFIDE.filter(x => x !== ora); return altre[caso(altre.length)]; };
function nuovoGiro() {
  limita();
  const n = nomi(), sorte = mischia(n.map((_, i) => i)), l = L();
  let primo = caso(n.length); if (sorte.slice(0, l.gatti).includes(primo)) primo = caso(n.length); // il gatto comincia di rado: per lui è dura
  S.g = { nomi: n, volti: [...L().volti], gatti: sorte.slice(0, l.gatti), procioni: sorte.slice(l.gatti, l.gatti + l.procioni), fuori: [], elim: l.finisce === 'elim', turno: 1, w: nuovaParola(), sa: L().sa, i: 0, visto: false, primo, tempo: L().tempo, resta: L().tempo, fine: 0, voto: L().voto, voti: [], scelti: [], sv: 0, esiti: [], dati: null };
  const g = S.g, veri = sorte.slice(l.gatti + l.procioni);
  if (modo('lampo')) g.tempo = g.resta = 45;
  if (modo('sfide')) g.sfida = sfida();
  if (modo('tutti') && !caso(3)) Object.assign(g, { tutti: true, gatti: sorte, procioni: [], elim: false });
  else {
    if (modo('complice') && l.gatti && veri.length > 2) g.complice = veri.pop();
    if (modo('cane') && veri.length > 1) { g.cane = veri.pop(); const altri = mischia(n.map((_, i) => i).filter(i => i !== g.cane && !intruso(i))); g.fiuto = mischia([intrusi()[caso(intrusi().length)], ...altri.slice(0, n.length > 5 ? 2 : 1)]); }
  }
  salva(true); vai('passa');
}
const eGatto = i => S.g.gatti.includes(i), eProcione = i => S.g.procioni.includes(i), intruso = i => eGatto(i) || eProcione(i);
const intrusi = () => [...S.g.gatti, ...S.g.procioni], tipo = i => eGatto(i) ? 'gatto' : eProcione(i) ? 'procione' : '';
const vivi = () => S.g.nomi.map((_, k) => k).filter(k => !S.g.fuori.includes(k)), daScoprire = () => S.g.elim || S.g.tutti ? 1 : intrusi().length;
function conta() { // punti del giro
  const g = S.g, d = g.nomi.map(() => 0);
  if (g.tutti) { g.dati = d; return; }
  const colpo = g.elim && g.esiti.some(e => e.ok); // a eliminazione, il gatto che indovina chiude la partita
  for (const k of intrusi()) {
    const e = g.esiti.find(x => x.i === k);
    if (!e) d[k] += colpo ? 0 : 2; else if (e.ok) d[k] += 1; else g.nomi.forEach((_, i) => { if (!intruso(i) && i !== g.complice) d[i] += 1; });
  }
  if (g.complice !== undefined && !colpo && g.gatti.some(k => !g.esiti.some(e => e.i === k))) d[g.complice] += 2;
  g.dati = d; g.nomi.forEach((n, i) => S.punti[n] = (S.punti[n] || 0) + d[i]);
}

/* ---------- pezzi di pagina ---------- */
const X = '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>', PIU = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const DITO = '<svg viewBox="0 0 24 24"><path d="M9 12V5.500a1.500 1.500 0 0 1 3 0V11l5 1.200a2 2 0 0 1 1.500 2.300l-.8 3.500a3 3 0 0 1-3 2.500h-2.500a4 4 0 0 1-3.200-1.600L5.500 14a1.400 1.400 0 0 1 2.200-1.700L9 13.500"/><path d="M6.500 7.500a4.500 4.500 0 1 1 8 0"/></svg>';
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const cartaChiusa = () => `<button class="carta" id="carta" aria-label="Tieni premuto per leggere la parola"><span class="dentro" id="dentro"></span><span class="lembo">${DITO}<b>Tieni premuto per leggere</b></span></button>`;
function dentroCarta(i) {
  const g = S.g, w = g.w;
  if (!eGatto(i)) return `<small>La tua parola è</small><span class="parola">${esc(eProcione(i) ? w.s : w.p)}</span><small>${esc(w.c)}</small>${i === g.complice ? `<small class="ruolo"><b>Sei il complice.</b> ${g.gatti.length > 1 ? 'I gatti sono' : 'Il gatto è'} ${esc(elenco(g.gatti))}: aiuta senza farti scoprire.</small>` : i === g.cane ? `<small class="ruolo"><b>Sei il cane da guardia.</b> Fiuti un infiltrato fra ${esc(elenco(g.fiuto))}.</small>` : ''}`;
  return `${D.muso}<span class="parola">Sei il gatto</span><small>${g.sa === 'nulla' ? 'Non sai nulla: ascolta e improvvisa' : 'Si parla di: ' + esc(w.c) + (g.sa === 'indizio' && w.i ? '<br>Indizio: ' + esc(w.i) : '')}</small>`;
}
const SA = [['nulla', 'Niente', 'Sa solo di essere il gatto.'], ['categoria', 'Solo la categoria', 'Per esempio «Animali».'], ['indizio', 'Categoria e un indizio', 'Il più facile per il gatto.']];
const passi = (a, n, giu, su, uno, piu) => `<div class="passi"><button data-a="${a}" data-v="-1" aria-label="${uno} in meno" ${giu ? '' : 'disabled'}>−</button><output>${n}</output><button data-a="${a}" data-v="1" aria-label="${uno} in più" ${su ? '' : 'disabled'}>+</button></div>`;
const elenco = a => { const n = a.map(k => S.g.nomi[k]); return n.length < 2 ? n.join('') : n.slice(0, -1).join(', ') + ' e ' + n.at(-1); };
const premuto = b => `aria-pressed="${!!b}"`;

const V = {
  home: () => `<section class="f home"><h1>Chi è il gatto?</h1><p>Un gatto si è infiltrato a cena. Tutti sanno la parola segreta, tranne lui.</p>
<div class="giu">${S.g ? '<button class="b" data-a="riprendi">Riprendi la partita</button><button class="b sec" data-a="prep">Nuova partita</button>' : '<button class="b" data-a="prep">Gioca</button>'}<button class="b sec" data-a="regole">Come si gioca</button></div></section>`,

  prep: () => {
    const l = L(), m = maxIntrusi(), tot = l.gatti + l.procioni, np = paroleScelte().length;
    return `<section class="prep"><div class="scorri"><h2>Chi c'è a tavola</h2><p class="tenue">Da 3 a 12 persone, nell'ordine in cui siete seduti.</p>
<div id="ospiti">${l.nomi.map((x, i) => `<div class="ospite">${D.busto(l.volti[i])}<input type="text" id="nome${i}" data-n="${i}" value="${esc(x)}" placeholder="Ospite ${i + 1}" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="next" aria-label="Nome della persona ${i + 1}">${l.nomi.length > 3 ? `<button class="x" data-a="togli" data-v="${i}" aria-label="Togli questa persona">${X}</button>` : ''}</div>`).join('')}</div>
${l.nomi.length < 12 ? `<button class="piu" data-a="aggiungi">${PIU}Aggiungi una persona</button>` : ''}
<section class="intrusi"><h3>Chi si è infiltrato</h3><div class="riga">${D.muso}<p><b>Gatti</b><span>Non hanno la parola e lo sanno.</span></p>${passi('gatti', l.gatti, l.gatti && tot > 1 || l.gatti > 1, l.gatti < m, 'Un gatto')}</div><div class="riga">${D.musoP}<p><b>Procioni</b><span>Hanno una parola simile e non lo sanno.</span></p>${passi('procioni', l.procioni, l.procioni && tot > 1, l.procioni < m, 'Un procione')}</div>${tot >= m ? `<p class="tenue nota">In ${l.nomi.length} il massimo è ${m === 1 ? 'un infiltrato' : m + ' infiltrati'}.</p>` : ''}</section>
<section ${l.gatti ? '' : 'hidden'}><h3>Cosa sa il gatto</h3><div class="scelte">${SA.map(([k, t, s]) => `<button data-a="sa" data-v="${k}" ${premuto(l.sa === k)}><i></i><b>${t}</b><span>${s}</span></button>`).join('')}</div></section>
<section><div class="riga"><h3>Parole</h3><button class="link" data-a="tutte">${l.cat.length > CATEGORIE.length - 1 ? 'Togli tutte' : 'Scegli tutte'}</button></div><div class="chips">${CATEGORIE.map(c => `<button data-a="cat" data-v="${c}" ${premuto(l.cat.includes(c))}>${c}</button>`).join('')}${l.mie.length ? `<button data-a="cat" data-v="${MIE}" ${premuto(l.cat.includes(MIE))}>${MIE} (${l.mie.length})</button>` : ''}</div><button class="link" data-a="mie">${l.mie.length ? 'Modifica le vostre parole' : 'Aggiungi parole vostre'}</button></section>
<section><h3>Tempo per discutere</h3><div class="seg">${[[120, '2 min'], [180, '3 min'], [300, '5 min'], [0, 'Libero']].map(([v, t]) => `<button data-a="tempo" data-v="${v}" ${premuto(l.tempo === v)}>${t}</button>`).join('')}</div></section>
<section><h3>Come finisce</h3><div class="seg">${[['una', 'Un solo voto'], ['elim', 'A eliminazione']].map(([v, t]) => `<button data-a="finisce" data-v="${v}" ${premuto(l.finisce === v)}>${t}</button>`).join('')}</div><p class="tenue nota">${l.finisce === 'una' ? 'Discutete una volta, votate e si scopre tutto.' : 'A ogni giro esce una persona. Si va avanti finché gli infiltrati sono fuori, o resta una sola persona vera.'}</p></section>
<section><h3>Come si vota</h3><div class="seg">${[['voce', 'A voce'], ['segreto', 'In segreto']].map(([v, t]) => `<button data-a="voto" data-v="${v}" ${premuto(l.voto === v)}>${t}</button>`).join('')}</div><p class="tenue nota">${l.voto === 'voce' ? 'Al tre indicate tutti qualcuno, poi segnate chi ha più voti.' : 'Il telefono gira e ognuno vota di nascosto.'}</p></section>
<section><h3>Per cambiare un po'</h3><p class="tenue nota" style="margin:-4px 0 6px">Accendete quello che volete, anche più cose insieme.</p><div class="scelte modi">${MODI.map(([k, t, d, min]) => { const poche = l.nomi.length < min; return `<button data-a="modo" data-v="${k}" ${premuto(!poche && l.modi.includes(k))} ${poche ? 'disabled' : ''}><i></i><b>${t}</b><span>${poche ? `Servono almeno ${min} persone.` : d}</span></button>`; }).join('')}</div></section>
</div><div class="base"><button class="b" data-a="via" ${np ? '' : 'disabled'}>${np ? 'Distribuisci la parola' : 'Scegli almeno una categoria'}</button></div></section>`;
  },

  passa: () => { const g = S.g, n = cif(g.nomi[g.i]), poi = g.i + 1 < g.nomi.length;
    return `<section class="f passa"><p class="chi">Passa il telefono a</p><h2>${n}</h2><div class="posto">${cartaChiusa()}</div>
<div class="giu"><p class="tenue" id="nota">${g.visto ? 'Puoi rileggerla, poi passa il telefono.' : 'Controlla che nessuno sbirci.'}</p><button class="b" id="avanti" data-a="visto" ${g.visto ? '' : 'disabled'}>${poi ? 'Ho letto, tocca a ' + esc(g.nomi[g.i + 1]) : 'Ho letto, si comincia'}</button></div></section>`; },

  parla: () => { const g = S.g, giro = g.nomi.map((_, k) => (g.primo + k) % g.nomi.length).filter(k => !g.fuori.includes(k)).map(k => g.nomi[k]);
    return `<section class="f parla"><h2>Inizia ${cif(giro[0])}</h2><p class="giro">${giro.map((n, i) => i ? `<span>${esc(n)}</span>` : '').join('')}</p>
${g.sfida ? `<button class="sfida" data-a="altraSfida" aria-label="Cambia la sfida"><small>Questo giro si parla così</small><b id="sfida">${g.sfida}</b><small>Tocca per cambiare</small></button>` : ''}<p>${g.turno > 1 ? `Giro ${g.turno}: un'altra parola a testa.` : 'A turno, dite una parola legata a quella segreta.'} Poi discutete: ${g.procioni.length ? g.gatti.length ? 'chi è il gatto, e chi il procione?' : 'chi ha la parola diversa?' : 'chi è il gatto?'}</p>
<div class="cand"><svg viewBox="-60 -170 120 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M-44 0Q-46 8 0 9T44 0Z" fill="#8a6b43"/><ellipse rx="44" ry="8" fill="#b08e5c"/><ellipse rx="20" ry="4" fill="#8a6b43"/><g id="cera"><rect id="c1" x="-13" width="26" fill="#efe2cd"/><rect id="c2" x="3" width="10" fill="#cbb79c"/><ellipse id="c3" rx="13" ry="3.500" fill="#faf0de"/><g id="fi"><path d="M0-2V-9" stroke="#4b3930" stroke-width="2"/><path class="fiamma" d="M0-36C11-20 10-6 0-6S-11-20 0-36Z" fill="#f0a653"/><path class="fiamma" d="M0-24C5-16 5-8 0-8S-5-16 0-24Z" fill="#fbe3ae"/></g><g id="fumo"><path class="fumo" d="M0 0C-7-10 7-18 0-30S5-46 0-54" fill="none" stroke="#e6d8c5" stroke-width="2.500" stroke-linecap="round"/></g></g></svg></div>
${g.tempo ? '<div class="tempo" id="tempo" role="timer"></div>' : ''}
<div class="giu" style="margin-top:14px">${g.tempo ? `<div class="due"><button class="b sec" data-a="pausa" id="pausa">${g.fine ? 'Pausa' : 'Riprendi'}</button><button class="b sec" data-a="piu30">+30 secondi</button></div>` : ''}<button class="b" data-a="vota">Si vota</button><button class="link" data-a="rileggi">Qualcuno ha dimenticato la parola?</button></div></section>`; },

  urna: () => { const g = S.g, v = vivi(), j = g.voti.length, i = v[j];
    return `<section class="f voto"><p class="tenue">Voto segreto, telefono a</p><h2>${cif(g.nomi[i])}</h2>${griglia(v.filter(k => k !== i))}<div class="giu"><button class="b" data-a="imbuca" ${g.scelti.length ? '' : 'disabled'}>${j + 1 < v.length ? 'Vota e passa a ' + esc(g.nomi[v[j + 1]]) : 'Vota e conta i voti'}</button></div></section>`; },

  voto: () => { const g = S.g, q = daScoprire(), voti = g.voti.length ? g.nomi.map((_, k) => g.voti.filter(v => v === k).length) : null;
    return `<section class="f voto"><h2>${voti ? 'I voti sono questi' : g.procioni.length ? 'Chi si è infiltrato?' : 'Chi è il gatto?'}</h2><p class="tenue" style="margin-top:8px">${g.pari ? 'C\'è un pareggio: decidete insieme chi cacciare.' : voti ? 'Chi ha più voti viene scoperto.' : q > 1 ? `Al tre indicate tutti qualcuno. Segnate i ${q} più votati.` : 'Al tre indicate tutti qualcuno. Segnate chi ha più voti.'}</p>${griglia(vivi(), voti)}<div class="giu"><button class="b" data-a="scopri" ${g.scelti.length === q ? '' : 'disabled'}>${g.scelti.length === q ? 'Scopriamo ' + esc(q > 2 ? 'loro' : elenco(g.scelti)) : q > 1 ? `Scegline ${q}` : 'Scegli una persona'}</button></div></section>`; },

  svela: () => { const g = S.g, i = g.scelti[g.sv];
    return `<section class="f svela"><div class="figura" id="figura">${D.intera(g.volti[i], '')}</div><div class="testo" id="testo" aria-live="polite"><h2>${cif(g.nomi[i])} è…</h2></div><div class="giu" id="azioni"></div></section>`; },

  fine: () => { const g = S.g, tutti = intrusi(), salvo = tutti.filter(k => !g.esiti.some(e => e.i === k)).length, ind = g.esiti.some(e => e.ok), chi = [g.gatti.length ? (g.gatti.length > 1 ? 'I gatti erano ' : 'Il gatto era ') + elenco(g.gatti) : '', g.procioni.length ? (g.procioni.length > 1 ? 'I procioni erano ' : 'Il procione era ') + elenco(g.procioni) : ''].filter(Boolean);
    if (g.complice !== undefined) chi.push('Il complice era ' + g.nomi[g.complice]); if (g.cane !== undefined) chi.push('Il cane da guardia era ' + g.nomi[g.cane]);
    const soli = tutti.length === 1 && salvo && chi.length === 1;
    if (g.tutti) chi.splice(0, 9, 'Nessuno aveva la parola. Niente punti, solo belle facce toste.');
    const titolo = g.tutti ? 'Eravate tutti gatti' : ind ? 'Scoperto, ma furbo' : !salvo ? (tutti.length > 1 ? 'Tutti scoperti' : g.gatti.length ? 'Gatto scoperto' : 'Procione scoperto') : salvo === tutti.length ? 'L\'hanno fatta franca' : 'Qualcuno è scappato';
    const ord = g.nomi.map((n, i) => ({ n, i, p: S.punti[n] || 0 })).sort((a, b) => b.p - a.p);
    return `<section class="prep fine"><div class="scorri"><div class="fila">${D.fila(g.volti, g.nomi.map((_, i) => tipo(i)))}</div><h2 style="margin-top:12px">${cif(soli ? chi[0] : titolo)}</h2>${soli ? '' : `<p style="margin-top:8px">${chi.map(esc).join('<br>')}</p>`}<div class="segreta"><p class="tenue">La parola era</p><div class="parola">${esc(g.w.p)}</div>${g.procioni.length ? `<p>${g.procioni.length > 1 ? 'I procioni avevano' : 'Il procione aveva'}: ${esc(g.w.s)}</p>` : ''}</div>
<ol class="class">${ord.map(o => `<li>${D.busto(g.volti[o.i], tipo(o.i))}<span class="nome">${esc(o.n)}</span><span class="piup">${g.dati[o.i] ? '+' + g.dati[o.i] : ''}</span><output>${o.p}</output></li>`).join('')}</ol><button class="link" data-a="azzera" style="margin-top:10px">Azzera i punti</button></div>
<div class="base" style="display:grid;gap:10px"><button class="b" data-a="via">Un'altra parola</button><button class="b sec" data-a="prep">Cambia persone o parole</button></div></section>`; }
};
const griglia = (chi, voti) => `<div class="griglia${chi.length > 9 ? ' tanti' : ''}">${chi.map(k => `<button data-a="punta" data-v="${k}" ${premuto(S.g.scelti.includes(k))}>${D.busto(S.g.volti[k])}<span>${esc(S.g.nomi[k])}</span>${voti && voti[k] ? `<em>${voti[k]}</em>` : ''}</button>`).join('')}</div>`;

/* ---------- navigazione ---------- */
let sfondo = '';
// la schermata vecchia svanisce mentre entra la nuova; sta dopo nel documento, così gli id trovano sempre quella nuova
function congeda(e) { e.classList.add('va'); e.inert = true; pagina.append(e); setTimeout(() => e.remove(), 170); }
function disegna(fermo) { disegna_(fermo); self.STANZA_?.disegnato(); }
function disegna_(fermo) {
  clearTimeout(attesa);
  const sc = pagina.querySelector('.scorri')?.scrollTop, stanza = S.f === 'home' ? 'tavolo' : 'muro';
  if (sfondo !== stanza) { sfondo = stanza; D.stanza($('#scena'), stanza === 'tavolo'); }
  const prima = fermo ? null : pagina.firstElementChild;
  pagina.innerHTML = V[S.f]();
  if (prima) congeda(prima);
  document.body.classList.remove('buio');
  if (fermo) { pagina.firstElementChild.classList.add('fermo'); pagina.firstElementChild.style.animation = 'none'; const e = pagina.querySelector('.scorri'); if (e) { e.style.animation = 'none'; e.scrollTop = sc || 0; } }
  $('#esci').hidden = S.f === 'home';
  if (S.f === 'passa') attivaCarta(() => S.g.i, () => { S.g.visto = true; salva(); $('#avanti').disabled = false; });
  if (S.f === 'parla') tic();
  if (S.f === 'svela') scoperta();
}
let cambio = 0; // un doppio tocco per sbaglio non deve saltare una schermata
function vai(f) { if (self.STANZA_?.ferma()) return; S.f = f; cambio = Date.now(); salva(); disegna(); tieniSveglio(); }
// lo schermo non si spegne mentre si gioca (dove il telefono lo permette)
let sveglio = null;
async function tieniSveglio() { try { if (S.g && !['home', 'prep', 'fine'].includes(S.f)) { if (!sveglio && !document.hidden) { sveglio = await navigator.wakeLock.request('screen'); sveglio.addEventListener('release', () => sveglio = null); } } else { await sveglio?.release(); sveglio = null; } } catch {} }
document.addEventListener('visibilitychange', tieniSveglio);

function attivaCarta(chi, fatto) {
  const c = $('#carta'), d = $('#dentro'); let t = 0, svuota = 0;
  const su = e => { e.preventDefault(); if (c.classList.contains('su')) return; clearTimeout(svuota); d.innerHTML = dentroCarta(chi()); c.classList.add('su'); suono.carta(); t = setTimeout(fatto, 450); };
  const giu = () => { if (!c.classList.contains('su')) return; clearTimeout(t); c.classList.remove('su'); svuota = setTimeout(() => d.textContent = '', 340); };
  c.addEventListener('pointerdown', e => { try { c.setPointerCapture(e.pointerId); } catch {} su(e); });
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) c.addEventListener(k, giu);
  c.addEventListener('contextmenu', e => e.preventDefault());
  c.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) su(e); });
  c.addEventListener('keyup', giu);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) $('#carta')?.dispatchEvent(new Event('pointercancel')); });

/* tempo: conta l'orologio vero, quindi resta giusto anche se il telefono si blocca */
const resta = () => S.g.fine ? Math.max(0, Math.ceil((S.g.fine - Date.now()) / 1000)) : S.g.resta;
let suonata = false;
function tic() {
  const g = S.g; if (!g || S.f !== 'parla') return;
  const r = resta(), q = g.tempo ? Math.min(1, r / g.tempo) : 1, h = 14 + 112 * q, el = $('#tempo');
  if (el) { el.textContent = r ? mmss(r) : 'Tempo'; }
  for (const k of ['#c1', '#c2']) { $(k).setAttribute('y', -h); $(k).setAttribute('height', h); }
  $('#c3').setAttribute('cy', -h); $('#fi').setAttribute('transform', `translate(0 ${-h})`); $('#fumo').setAttribute('transform', `translate(0 ${-h - 10})`); $('#fi').style.opacity = r || !g.tempo ? 1 : 0;
  if (g.tempo && !r && g.fine) { g.fine = 0; g.resta = 0; salva(); suono.campana(); $('.cand')?.classList.add('spenta'); try { navigator.vibrate?.([200, 100, 200]); } catch {} $('#pausa').disabled = true; }
  if (g.tempo && !r) $('#pausa').disabled = true;
}
setInterval(tic, 250);

/* svelamento */
let attesa = 0;
function scoperta() {
  const g = S.g, i = g.scelti[g.sv], fatto = g.esiti.find(e => e.i === i), nome = cif(g.nomi[i]);
  const mostra = nuovo => {
    document.body.classList.remove('buio');
    const si = intruso(i), restano = intrusi().filter(k => k !== i && !g.fuori.includes(k)), altri = g.sv + 1 < g.scelti.length;
    const resta = () => { const a = restano.filter(eGatto).length, b = restano.filter(eProcione).length; return [a && (a > 1 ? a + ' gatti' : 'un gatto'), b && (b > 1 ? b + ' procioni' : 'un procione')].filter(Boolean).join(' e '); };
    $('#figura').innerHTML = D.intera(g.volti[i], tipo(i), nuovo && si ? 'pop' : '');
    if (g.tutti) {
      $('#testo').innerHTML = `<h2>${nome} è il gatto</h2><p class="tenue" style="margin-top:8px">Però c'è un problema: non è l'unico.</p>`;
      $('#azioni').innerHTML = '<button class="b" data-a="esito" data-v="0">Guardatevi in faccia</button>';
    } else if (eProcione(i)) {
      $('#testo').innerHTML = `<h2>${nome} è il procione</h2><p class="tenue" style="margin-top:8px">Aveva una parola simile, e non lo sapeva.${g.elim && restano.length ? ` A tavola c'è ancora ${resta()}.` : ''}</p>`;
      $('#azioni').innerHTML = `<button class="b" data-a="esito" data-v="0">${altri || g.elim && restano.length ? 'Avanti' : 'Vediamo com\'è andata'}</button>`;
    } else if (si) {
      $('#testo').innerHTML = `<h2>${nome} è il gatto</h2><p class="tenue" style="margin-top:8px">Può ancora graffiare: dica ad alta voce qual è la parola segreta.</p>`;
      $('#azioni').innerHTML = '<div class="due"><button class="b sec" data-a="esito" data-v="0">Ha sbagliato</button><button class="b" data-a="esito" data-v="1">Ha indovinato</button></div>';
    } else {
      $('#testo').innerHTML = `<h2>${nome} ${i === g.complice ? 'è il complice' : i === g.cane ? 'è il cane da guardia' : 'è innocente'}</h2><p class="tenue" style="margin-top:8px">${i === g.complice ? `Sapeva tutto e ha coperto il gatto.${g.elim ? ` A tavola c'è ancora ${resta()}.` : ' Che però è ancora lì.'}` : g.elim ? `Esce una persona innocente. A tavola c'è ancora ${resta()}.` : 'Avete accusato una persona innocente.'}</p>`;
      $('#azioni').innerHTML = `<button class="b" data-a="esito" data-v="0">${altri || g.elim ? 'Avanti' : 'Vediamo chi era'}</button>`;
    }
    if (nuovo) eGatto(i) ? suono.miao() : suono.persona();
  };
  $('#figura').firstElementChild.classList.add('dubbio'); suono.dubbio(); document.body.classList.add('buio');
  attesa = setTimeout(() => mostra(true), 1900);
}

/* ---------- fogli in basso ---------- */
let tornaA = null, chiude = 0;
function apri(html) { clearTimeout(chiude); if (velo.hidden) tornaA = document.activeElement; velo.classList.toggle('gia', !velo.hidden && !velo.classList.contains('chiude')); velo.classList.remove('chiude'); velo.innerHTML = `<div class="foglio" role="dialog" aria-modal="true">${html}</div>`; velo.hidden = false; velo.querySelector('button,input')?.focus({ preventScroll: true }); }
function chiudi() { velo.classList.remove('gia'); velo.classList.add('chiude'); clearTimeout(chiude); chiude = setTimeout(() => { velo.hidden = true; velo.innerHTML = ''; velo.classList.remove('chiude'); }, 190); tornaA?.isConnected && tornaA.focus({ preventScroll: true }); }
velo.addEventListener('click', e => { if (e.target === velo) chiudi(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !velo.hidden) chiudi(); });
const FOGLI = {
  regole: () => `<h2>Come si gioca</h2><ol><li>Il telefono gira. Ognuno tiene premuta la carta e legge la parola, senza farla vedere.</li><li>Uno di voi è il gatto: lui la parola non la sa.</li><li>Se c'è il procione, ha una parola simile e crede sia quella giusta. Quindi nessuno è sicuro di essere dalla parte giusta: ascoltate se gli altri parlano della vostra stessa cosa.</li><li>A turno dite una sola parola legata a quella segreta. Troppo chiara e aiutate il gatto, troppo vaga e sembrate voi il gatto.</li><li>Discutete finché la candela brucia, poi votate. Con un solo voto si scopre subito tutto; a eliminazione esce una persona a giro.</li><li>Se scoprite il gatto, gli resta un'ultima possibilità: indovinare la parola.</li></ol>
<div><h3>Punti</h3><p>Gatto o procione scoperto: 1 punto a tutte le persone vere.</p><p>Gatto scoperto che indovina la parola: 1 punto solo a lui. A eliminazione, la partita finisce lì.</p><p>Chi la fa franca: 2 punti. Se un gatto si salva, 2 punti anche al complice.</p></div><button class="b" data-a="chiudi">Ho capito</button>`,
  mie: () => `<h2>Le vostre parole</h2><p class="tenue">Amici, posti, battute che capite solo voi. L'indizio serve al gatto, la parola simile al procione: si possono lasciare vuoti.</p><form class="aggiungi" id="nuovaMia"><input type="text" id="miaP" placeholder="Parola" maxlength="26" autocomplete="off" aria-label="Parola"><input type="text" id="miaI" placeholder="Indizio per il gatto" maxlength="26" autocomplete="off" aria-label="Indizio per il gatto"><input type="text" id="miaS" placeholder="Parola simile per il procione" maxlength="26" autocomplete="off" aria-label="Parola simile per il procione"><button class="b sec">Aggiungi</button></form><ol class="mie">${L().mie.map((m, i) => `<li><span>${esc(m.p)}${m.i ? ` <span class="tenue">(${esc(m.i)})</span>` : ''}${m.s ? ` <span class="tenue">simile: ${esc(m.s)}</span>` : ''}</span><button class="x" data-a="viaMia" data-v="${i}" aria-label="Togli ${esc(m.p)}">${X}</button></li>`).reverse().join('')}</ol><button class="b" data-a="chiudi">Fatto</button>`,
  rileggi: () => `<h2>Chi vuole rileggere?</h2><p class="tenue">Il tempo è in pausa.</p><div class="chips">${S.g.nomi.map((n, i) => `<button data-a="chiRilegge" data-v="${i}">${esc(n)}</button>`).join('')}</div><button class="b" data-a="chiudi">Chiudi</button>`,
  esci: () => `<h2>Tornare all'inizio?</h2><p>La partita resta salvata: la ritrovi con «Riprendi la partita».</p><button class="b" data-a="aCasa">Torna all'inizio</button><button class="b sec" data-a="chiudi">Resta qui</button>`,
  azzera: () => `<h2>Azzerare i punti?</h2><p>La classifica riparte da zero per tutti.</p><button class="b" data-a="azzeraSi">Azzera</button><button class="b sec" data-a="chiudi">Lascia i punti</button>`
};
document.addEventListener('submit', e => {
  e.preventDefault();
  const p = $('#miaP').value.trim(), i = $('#miaI').value.trim(), s = $('#miaS').value.trim();
  if (!p) return $('#miaP').focus();
  if (!L().mie.some(m => m.p.toLowerCase() === p.toLowerCase())) { L().mie.push({ p, i, s }); if (!L().cat.includes(MIE)) L().cat.push(MIE); salva(true); disegna(true); }
  apri(FOGLI.mie()); $('#miaP').focus();
});

/* ---------- comandi ---------- */
const ferma = () => { const g = S.g; if (g && g.fine) { g.resta = resta(); g.fine = 0; salva(); const p = $('#pausa'); if (p) p.textContent = 'Riprendi'; } };
function intrusi2(a, b, d) { // cambia un numero; se si supera il massimo, cede l'altro
  const l = L(), m = maxIntrusi(); l[a] = Math.max(0, Math.min(m, l[a] + d)); l[b] = Math.min(l[b], m - l[a]); if (!(l.gatti + l.procioni)) l[b] = 1; salva(true); disegna(true);
}
const A = {
  prep: () => { if (S.f === 'fine') S.g = null; vai('prep'); }, regole: () => apri(FOGLI.regole()), chiudi, mie: () => apri(FOGLI.mie()), azzera: () => apri(FOGLI.azzera()),
  riprendi: () => vai(S.g.f), via: nuovoGiro,
  esci: () => { if (S.f === 'prep') return vai('home'); if (S.f === 'fine') { S.g = null; return vai('home'); } ferma(); apri(FOGLI.esci()); },
  aCasa: () => { S.g.f = S.f; chiudi(); vai('home'); },
  azzeraSi: () => { S.punti = {}; chiudi(); S.g.dati = S.g.dati.map(() => 0); salva(); disegna(true); },
  audio: () => { suoni = !suoni; if (suoni) { try { ac = ac || new AudioContext(); ac.resume(); } catch { suoni = false; } } pulsanteAudio(); suono.festa(); },
  aggiungi: () => { const l = L(), lib = [...Array(12).keys()].find(v => !l.volti.includes(v)) ?? 0; l.nomi.push(''); l.volti.push(lib); salva(true); disegna(true); $('#nome' + (l.nomi.length - 1)).focus(); },
  togli: v => { const l = L(); l.nomi.splice(v, 1); l.volti.splice(v, 1); limita(); salva(true); disegna(true); },
  gatti: v => intrusi2('gatti', 'procioni', +v), procioni: v => intrusi2('procioni', 'gatti', +v),
  finisce: v => { L().finisce = v; salva(true); disegna(true); },
  sa: v => { L().sa = v; salva(true); disegna(true); },
  tempo: v => { L().tempo = +v; salva(true); disegna(true); },
  voto: v => { L().voto = v; salva(true); disegna(true); },
  cat: v => { const c = L().cat; L().cat = c.includes(v) ? c.filter(x => x !== v) : [...c, v]; salva(true); disegna(true); },
  tutte: () => { L().cat = L().cat.length > CATEGORIE.length - 1 ? [] : [...CATEGORIE, ...(L().mie.length ? [MIE] : [])]; salva(true); disegna(true); },
  viaMia: v => { L().mie.splice(v, 1); if (!L().mie.length) L().cat = L().cat.filter(c => c !== MIE); salva(true); disegna(true); apri(FOGLI.mie()); },
  visto: () => { const g = S.g; if (!g.visto) return; g.visto = false; if (++g.i < g.nomi.length) return vai('passa'); if (g.tempo) g.fine = Date.now() + g.tempo * 1000; vai('parla'); },
  pausa: () => { const g = S.g; if (g.fine) return ferma(); if (g.resta) { g.fine = Date.now() + g.resta * 1000; salva(); $('#pausa').textContent = 'Pausa'; } },
  piu30: () => { const g = S.g; if (g.fine) g.fine += 30000; else if (g.resta) g.resta += 30; else g.fine = Date.now() + 30000; salva(); $('#pausa').disabled = false; $('#pausa').textContent = g.fine ? 'Pausa' : 'Riprendi'; tic(); },
  modo: v => { const m = L().modi; L().modi = m.includes(v) ? m.filter(x => x !== v) : [...m, v]; salva(true); disegna(true); },
  altraSfida: () => { const g = S.g; g.sfida = sfida(g.sfida); salva(); suono.tocco(); const e = $('#sfida'); e.textContent = g.sfida; e.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.3,0,.1,1)' }); },
  rileggi: () => { ferma(); apri(FOGLI.rileggi()); },
  chiRilegge: v => { apri(`<h2>${esc(S.g.nomi[v])}</h2><p class="tenue">Prendi il telefono e controlla che nessuno sbirci.</p>${cartaChiusa()}<button class="b" data-a="chiudi">Fatto</button>`); attivaCarta(() => +v, () => {}); },
  vota: () => { ferma(); const g = S.g; g.voti = []; g.scelti = []; g.pari = false; vai(g.voto === 'segreto' ? 'urna' : 'voto'); },
  punta: v => { v = +v; const g = S.g, q = S.f === 'urna' ? 1 : daScoprire(); g.scelti = g.scelti.includes(v) ? g.scelti.filter(x => x !== v) : [...g.scelti, v].slice(-q); suono.tocco(); salva(); disegna(true); },
  imbuca: () => { const g = S.g; g.voti.push(g.scelti[0]); g.scelti = []; if (g.voti.length < vivi().length) return vai('urna');
    const q = daScoprire(), c = vivi().map(k => ({ k, n: g.voti.filter(v => v === k).length })).sort((a, b) => b.n - a.n);
    g.pari = c[q - 1].n === c[q].n || !c[q - 1].n; g.scelti = g.pari ? c.filter(x => x.n > c[q - 1].n).map(x => x.k) : c.slice(0, q).map(x => x.k); vai('voto'); },
  scopri: () => { const g = S.g; g.sv = 0; if (!g.elim) g.esiti = []; vai('svela'); },
  esito: v => { const g = S.g; g.esiti.push({ i: g.scelti[g.sv], ok: v === '1' }); if (g.elim) {
    g.fuori.push(g.scelti[0]);
    const r = vivi(), nemici = r.filter(intruso).length;
    if (v !== '1' && nemici && r.length - nemici > 1) { // si continua: un altro giro di parole
      g.turno++; if (g.sfida) g.sfida = sfida(g.sfida); g.voti = []; g.scelti = []; g.pari = false; do g.primo = (g.primo + 1) % g.nomi.length; while (g.fuori.includes(g.primo));
      g.resta = g.tempo; g.fine = g.tempo ? Date.now() + g.tempo * 1000 : 0; return vai('parla');
    }
  } else if (++g.sv < g.scelti.length) return vai('svela'); conta(); vai('fine'); suono.festa(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && !(b.classList.contains('b') && Date.now() - cambio < 320)) A[b.dataset.a](b.dataset.v); });
document.addEventListener('input', e => { const n = e.target.dataset?.n; if (n !== undefined) { L().nomi[n] = e.target.value; salva(true); } });
document.addEventListener('keydown', e => { const n = e.target.dataset?.n; if (n !== undefined && e.key === 'Enter') { const p = $('#nome' + (+n + 1)); p ? p.focus() : e.target.blur(); } });
document.addEventListener('focusout', () => setTimeout(() => { if (!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) scrollTo(0, 0); }, 60)); // chiusa la tastiera, la pagina torna al suo posto
let lr = 0; addEventListener('resize', () => { clearTimeout(lr); lr = setTimeout(() => D.stanza($('#scena'), sfondo === 'tavolo'), 120); });

function avvia(d) {
  if (d && d.v === 1) S = d;
  if (S.g && !S.g.procioni) { // partita iniziata con una versione precedente: si finisce con le regole di prima
    Object.assign(S.g, { procioni: [], fuori: [], elim: false, turno: 1 }); if (S.g.sa === 'ignaro') { S.g.procioni = S.g.gatti; S.g.gatti = []; }
  }
  S.lib = sistema(S.lib);
  if (!V[S.f] || (S.f !== 'home' && S.f !== 'prep' && !S.g)) S.f = 'home';
  // alla riapertura si parte dalla copertina, tranne se la pagina si è solo ricaricata durante una partita
  pulsanteAudio(); disegna(); collega();
}
suHot?.snapshot?.(() => S);
suHot?.ready ? suHot.ready(avvia) : avvia(suHot?.data);
}
