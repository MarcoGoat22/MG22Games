{
/* Dire, fare, baciare. S.g: { modo, box:[{c:categoria, v:-1|0|1 chi l'ha mangiato}], di, sel, t:testo, no:passi, punti:[a,b] } */
const g = () => S?.g, ins = () => g()?.modo === 'insieme', oro = () => g()?.modo === 'sorpresa', altro = i => 1 - i;
const CAT = { dire: 'Dire', fare: 'Fare', baciare: 'Baciare', lettera: 'Lettera', testamento: 'Testamento' }, K = Object.keys(CAT), MAXNO = 3;
const LISTE = Object.fromEntries(Object.entries(CARTE).map(([k, t]) => [k, t.split('\n').filter(Boolean)]));
function nuova(modo) { const n = modo === 'assaggio' || modo === 'insieme' ? 9 : 15, l = []; while (l.length < n) l.push(...mescola([...K])); const p = S.g?.modo === modo && S.g.vinto >= 0 && S.g.vinto < 2 ? altro(S.g.vinto) : caso(2); S.g = { modo, box: mescola(l.slice(0, n)).map(c => ({ c, v: -1 })), di: p, sel: -1, t: '', no: 0, punti: [0, 0] }; vai('gioco'); }
function pesca(k) { const l = L(); l.viste ||= {}; const v = l.viste[k] ||= []; let r = LISTE[k].map((_, i) => i).filter(i => !v.includes(i)); if (!r.length) { v.length = 0; r = LISTE[k].map((_, i) => i); } const i = r[caso(r.length)]; v.push(i); return LISTE[k][i]; }
const testo = () => { const x = g(); return x.t.replaceAll('{A}', chi(altro(x.di))); };

/* ---------- schermate ---------- */
V.home = () => `<h1>Dire, fare, baciare</h1><p>Il gioco del cortile, in una scatola di cioccolatini. Chi pesca fa la prova, e si tiene il cioccolatino.</p>${tastiHome()}`;
V.gioco = () => { const x = g(); return `<h2>Tocca a ${chi(x.di)}</h2><p>${oro() ? 'Scegli un cioccolatino: che cosa c\'è sotto la carta dorata?' : x.corre ? `${chi(altro(x.di))} fa scorrere, ${chi(x.di)} guarda altrove e dice "stop".` : `${chi(x.di)}, chiudi gli occhi. ${chi(altro(x.di))} fa scorrere la scatola, tu di' "stop" quando vuoi.`}</p>${oro() ? '' : x.corre ? b('stop', 'Stop!') : b('scorri', 'Fai scorrere')}`; };
V.prova = () => { const x = g(); return `<h2 class="cat">${ins() ? "Insieme" : CAT[x.box[x.sel].c]}</h2><p class="testo">${testo()}</p><div class="due">${b('passo', 'Passo', 'sec')}${b('fatto', 'Fatto!')}</div>`; };
V.fine = () => { const x = g(); return ins() ? `<h2>${x.vinto === 2 ? 'Scatola finita!' : 'Troppi passi'}</h2><p>${x.vinto === 2 ? `Nove prove insieme${x.no ? `, con ${quanti(x.no, 'passo', 'passi')}` : ', senza mai passare'}. Ora i cioccolatini veri.` : 'Tre passi e la scatola si chiude. Se ne apre subito un\'altra.'}</p>${x.vinto === 2 ? premio() : ''}${tastiFine()}` : `<h2>${x.vinto === -2 ? 'Scatola divisa a metà' : `Vince ${chi(x.vinto)}!`}</h2>${punteggio(...x.punti)}<p>Le promesse del testamento valgono anche a gioco finito.</p>${premio()}${tastiFine()}`; };

/* ---------- scena ---------- */
const cio = (o, i, ac) => `<button class="ci ${o.v >= 0 ? 'vu p' + o.v : ''} ${ac ? 'ac' : ''}" data-i="${i}" ${o.v >= 0 ? 'disabled' : ''} aria-label="${o.v >= 0 ? 'vuoto' : oro() ? 'cioccolatino incartato' : CAT[o.c]}">${o.v >= 0 ? `<i>${o.v === 2 ? '' : chi(o.v)[0]}</i>` : `<img src="img/${oro() && S.f !== 'home' ? 'carta_oro' : o.c}.webp" alt="">`}</button>`;
function tavolo() { const x = g(), f = S.f, casa = !x || f === 'home'; scenaEl.classList.toggle('casa', casa); const l = casa ? ['baciare', 'dire', 'testamento', 'fare', 'baciare', 'lettera', 'dire', 'lettera', 'baciare'].map(c => ({ c, v: -1 })) : x.box; $('.tt').innerHTML = f === 'prova' ? `<div class="pre"><img src="img/${x.box[x.sel].c}.webp" alt=""></div>` : `<div class="sc" style="--r:${l.length / 3}">${l.map((o, i) => cio(o, i, false)).join('')}</div>`; }
function scena(f, calmo) { const x = g(); if (x && f !== 'gioco') x.corre = 0; if (x && f === 'gioco' && !calmo) x.corre = 0; tavolo(); if (calmo) return; if (f === 'home') $$('.ci img').forEach((e, i) => muovi(e, [{ transform: 'translateY(-30px) scale(.5)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .7 }, { transform: 'none' }], 300, 'ease-out', i * 45)); if (f === 'prova') muovi($('.pre img'), [{ transform: 'scale(.3) rotate(-30deg)' }, { transform: 'scale(1.08) rotate(3deg)', offset: .7 }, { transform: 'none' }], 380, 'ease-out'); if (f === 'fine' && !x.festa) { x.festa = 1; salva(); if (x.vinto >= 0) { festa(); S_.festa(); } else S_.male(); } }

/* ---------- mosse ---------- */
let occ = false, giroN = 0;
async function scegli(i) { const x = g(); occ = true; $$('.ci').forEach(e => e.classList.toggle('ac', +e.dataset.i === i)); S_.bene(); await attesa(FERMO ? 40 : 480); occ = false; if (g() !== x || S.f !== 'gioco') return; x.corre = 0; x.sel = i; x.t = pesca(ins() ? 'insieme' : x.box[i].c); vai('prova'); }
scenaEl.addEventListener('click', e => { const t = e.target.closest('.ci'), x = g(); if (!t || t.disabled || !x || S.f !== 'gioco' || occ) return; if (oro()) scegli(+t.dataset.i); });
function mangia(c) { const x = g(), o = x.box[x.sel]; o.v = ins() ? 2 : c; if (!ins()) x.punti[c]++; x.sel = -1; x.di = altro(x.di); if (ins() && x.no >= MAXNO) { x.vinto = -1; salva(true); return vai('fine'); } if (x.box.every(k => k.v >= 0)) { const [a, d] = x.punti; x.vinto = ins() ? 2 : a === d ? -2 : +(d > a); if (x.vinto >= 0) vittoria(x.vinto); else salva(true); return vai('fine'); } vai('gioco'); }
Object.assign(A, {
  scorri: async () => { const x = g(), n = ++giroN; x.corre = 1; carta.innerHTML = `<div>${V.gioco()}</div>`; const lib = mescola(x.box.map((_, i) => i).filter(i => x.box[i].v < 0)); let k = 0; while (n === giroN && g() === x && S.f === 'gioco' && x.corre) { const i = lib[k++ % lib.length]; x.qui = i; $$('.ci').forEach(e => e.classList.toggle('ac', +e.dataset.i === i)); nota(500 + (k % 5) * 70, 0, .04, .07); await attesa(150); } },
  stop: () => { const x = g(); if (occ || !x.corre) return; giroN++; x.corre = 0; scegli(x.qui ?? x.box.findIndex(o => o.v < 0)); },
  fatto: () => { S_.bene(); mangia(g().di); }, passo: () => { S_.male(); const x = g(); x.no++; mangia(altro(x.di)); } });

const F_ = h => `<div class="f">${h}</div>`, im = n => `<img src="img/${n}.webp" alt="">`;
parti({ ch: 'direfare', titoloPrep: 'Si apre la scatola', via: 'Togli il fiocco', colori: ['#b02a43', '#d9b25f', '#f4c6cd', '#4a2314'], inizio: 'gioco', copri: {},
  modi: [['classica', 'Come in cortile', 'In sfida: occhi chiusi e "stop!". Quindici cioccolatini.'], ['sorpresa', 'Carta dorata', 'In sfida: scegli tu, ma non sai che cosa c\'è dentro.'], ['assaggio', 'Un assaggio', 'In sfida: nove cioccolatini, un quarto d\'ora.'], ['insieme', 'Tutto insieme', 'In squadra: nove prove da fare in due, al massimo due passi.']],
  lib: () => ({ record: 0, modo: 'classica', viste: {} }), nuova, scena, opzioni: () => '',
  regole: [{ fig: F_(im('dire') + im('fare') + im('baciare')), t: 'Dire, fare, baciare…', p: 'Uno chiude gli occhi, l\'altro fa scorrere la scatola. Allo "stop!" esce un cioccolatino, e con lui la prova.' }, { fig: F_(im('lettera') + im('testamento')), t: '…lettera e testamento', p: 'Dire è una cosa da raccontare, fare una piccola prova, lettera si scrive o si detta, testamento è una promessa o un regalo.' }, { fig: F_(im('baciare') + im('carta_oro') + im('fare')), t: 'Fatto o passo?', p: 'Se fai la prova il cioccolatino è tuo. Se passi, va all\'altra persona. Vince chi ne ha di più a scatola vuota.' }],
  monta: () => { scenaEl.innerHTML = '<div class="tt"></div>'; if (S.g) S.g.corre = 0; }, segna: f => { const x = g(); return !x ? '' : ins() ? `<span>Passi <b>${x.no}</b></span>` : [0, 1].map(i => `<span class="${f !== 'fine' && x.di === i ? 'tocca' : ''}">${chi(i)}<b>${x.punti[i]}</b></span>`).join(''); } });
self.STANZA_GESTI = { get occ() { return occ; }, set occ(x) { occ = x; } };
}
