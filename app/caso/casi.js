/* I casi si creano da soli. Una persona, una stanza e un oggetto per ogni posto: pr[persona] = stanza, or[oggetto] = stanza. */
const GENTE = { contessa: ['la contessa', 'Contessa Perla'], cuoco: ['il cuoco', 'Cuoco Basilio'], maggiordomo: ['il maggiordomo', 'Maggiordomo Ambrogio'], pianista: ['la pianista', 'Nina la pianista'], generale: ['il generale', 'Generale Trombetti'], giardiniera: ['la giardiniera', 'Viola la giardiniera'], postina: ['la postina', 'Gina la postina'], professore: ['il professore', 'Professor Nebbia'] };
const STANZE = { attico: ['in soffitta', 'Soffitta'], serra: ['nella serra', 'Serra'], biblioteca: ['in biblioteca', 'Biblioteca'], salone: ['nel salone', 'Salone'], cucina: ['in cucina', 'Cucina'], cantina: ['in cantina', 'Cantina'] };
const COSE = { chiave: ['la chiave', 'La cassaforte è stata aperta senza un graffio: il ladro aveva la chiave.'], candela: ['la candela', 'Davanti alla cassaforte ci sono gocce di cera: il ladro aveva la candela.'], guanto: ['il guanto', 'Sulla cassaforte non c\'è una sola impronta: il ladro aveva il guanto.'], tazza: ['la tazza', 'Accanto alla cassaforte c\'è una macchia di tè: il ladro aveva la tazza.'], piuma: ['la piuma', 'Per terra c\'è un pezzetto di piuma blu: il ladro aveva la piuma.'], lente: ['la lente', 'Per terra c\'è una scheggia di vetro: il ladro aveva la lente.'] };
const FURTI = ['la stella d\'oro dell\'albero di Natale', 'la ricetta segreta del panettone', 'il gatto di porcellana della direttrice', 'la corona della regina di Svezia', 'il quadro con le tre pere', 'l\'orologio che va all\'indietro', 'il diamante grande come una noce', 'la prima bottiglia della cantina', 'il violino da un milione', 'il registro degli ospiti', 'il trofeo di bocce del 1932', 'la chiave della città'];
const su = t => t[0].toUpperCase() + t.slice(1);
const di = t => t.replace(/^il /, 'del ').replace(/^la /, 'della '), daa = t => t.replace(/^il /, 'dal ').replace(/^la /, 'dalla '), al = t => t.replace(/^il /, 'al ').replace(/^la /, 'alla ');
const riga_ = (i, k) => k === 5 ? (i ? 1 + (i - 1 >> 1) : 0) : i >> 1, lato_ = (i, k) => k === 5 ? (i ? (i - 1) % 2 : -1) : i % 2;
const PERM = {}; const perm = k => PERM[k] ||= (function f(a) { return a.length < 2 ? [a] : a.flatMap((x, i) => f(a.filter((_, j) => j !== i)).map(r => [x, ...r])); })([...Array(k).keys()]);

function indizio(c) { // un indizio a caso: testo, prova e tipo; può essere vero o falso
  const k = c.st.length, p = caso(k), q = (p + 1 + caso(k - 1)) % k, o = caso(k), r = caso(k), s = (r + 1 + caso(k - 1)) % k;
  const P = GENTE[c.ge[p]][0], Q = GENTE[c.ge[q]][0], O = COSE[c.co[o]][0], R = STANZE[c.st[r]][0], T = STANZE[c.st[s]][0], ri = i => riga_(i, k), la = i => lato_(i, k), fem = O.startsWith('la') ? 'a' : 'o';
  const tipi = [
    ['o', 3, `${su(P)} era ${R} oppure ${T}.`, (a, b) => a[p] === r || a[p] === s], ['oo', 3, `${su(O)} era ${R} oppure ${T}.`, (a, b) => b[o] === r || b[o] === s],
    ['no', 2, `${su(P)} non è mai entrat${P.startsWith('la') ? 'a' : 'o'} ${R}.`, a => a[p] !== r], ['noo', 2, `Nessuno ha visto ${O} ${R}.`, (a, b) => b[o] !== r], ['non', 3, `${su(P)} non aveva ${O}.`, (a, b) => a[p] !== b[o]],
    ['piano', 3, `${su(P)} e ${Q} erano sullo stesso piano.`, a => ri(a[p]) === ri(a[q])], ['diversi', 2, `${su(P)} e ${Q} erano su due piani diversi.`, a => ri(a[p]) !== ri(a[q])],
    ['alto', 4, `${su(P)} sentiva i passi ${di(Q)} al piano di sotto, o ancora più giù.`, a => ri(a[p]) < ri(a[q])], ['altoo', 4, `${su(P)} era più in alto di chi aveva ${O}.`, (a, b) => ri(a[p]) < ri(b[o])], ['bassoo', 4, `${su(P)} era più in basso di chi aveva ${O}.`, (a, b) => ri(a[p]) > ri(b[o])],
    ['accanto', 4, `${su(P)} era nella stanza accanto a chi aveva ${O}.`, (a, b) => a[p] !== b[o] && ri(a[p]) === ri(b[o])],
    ['sicuro', 1, `${su(P)} era ${R}, senza dubbio.`, a => a[p] === r], ['sicuroo', 1, `${su(O)} è stat${fem} vist${fem} ${R}.`, (a, b) => b[o] === r]];
  if (o !== c.reo) tipi.push(['aveva', 1, `${su(P)} aveva ${O}.`, (a, b) => a[p] === b[o]]);
  if (k !== 5) tipi.push(['lato', 2, `${su(P)} era in una stanza ${r % 2 ? 'a destra' : 'a sinistra'}.`, a => la(a[p]) === r % 2], ['latoo', 2, `${su(O)} era in una stanza ${r % 2 ? 'a destra' : 'a sinistra'}.`, (a, b) => la(b[o]) === r % 2]);
  let n = caso(tipi.reduce((t, x) => t + x[1], 0)), x = tipi.find(x => (n -= x[1]) < 0); return { tipo: x[0], t: x[2], f: x[3], v: x[3](c.pr, c.or), chi: p + '-' + (/o$/.test(x[0]) ? 'o' + o : q) };
}
const colpa = (a, b, reo) => a.indexOf(b[reo]) * 10 + b[reo];
function creaCaso(k, bugia, quanti_) { // quanti_: solo n indizi veri, senza cercare una soluzione unica
  const n = k, st = { 4: ['biblioteca', 'salone', 'cucina', 'cantina'], 5: ['attico', 'biblioteca', 'salone', 'cucina', 'cantina'], 6: ['attico', 'serra', 'biblioteca', 'salone', 'cucina', 'cantina'] }[k];
  const alti = st.filter(x => x === 'attico'), bassi = st.filter(x => x === 'cantina'), c = { st: [...alti, ...mescola(st.filter(x => x !== 'attico' && x !== 'cantina')), ...bassi], ge: mescola(Object.keys(GENTE)).slice(0, n), co: mescola(Object.keys(COSE)).slice(0, n), pr: mescola([...Array(n).keys()]), or: mescola([...Array(n).keys()]), reo: caso(n), furto: FURTI[caso(FURTI.length)] };
  const visti = new Set(), conta = {}, buono = (x, v) => x.v === v && !visti.has(x.t) && (conta[x.tipo] || 0) < (/sicuro|aveva/.test(x.tipo) ? 1 : 2) && !(x.tipo.startsWith('sicuro') && (k === 4 || c.pr[+x.chi[0]] === c.or[c.reo] || x.chi.endsWith('o' + c.reo)));
  const pesca = v => { let x, g = 0; do x = indizio(c); while (!buono(x, v) && ++g < 400); return x; }, prendi = x => { visti.add(x.t); conta[x.tipo] = (conta[x.tipo] || 0) + 1; };
  if (quanti_) { const r = []; while (r.length < quanti_) { const x = pesca(true); prendi(x); r.push(x.t); } return { ...c, ind: [r, []], falso: '' }; }
  const PM = perm(k), N = PM.length; let vive = null, err = null; const scelti = [], tetto = bugia ? 1 : 0;
  const filtra = (x, v, e, crea) => { const V2 = crea ? [] : 0, E2 = []; let tot = 0; const m = v ? v.length : N * N; for (let i = 0; i < m; i++) { const h = v ? v[i] : i, z = (e ? e[i] : 0) + (x.f(PM[h / N | 0], PM[h % N]) ? 0 : 1); if (z <= tetto) { tot++; if (crea) { V2.push(h); E2.push(z); } } } return crea ? [V2, E2] : tot; };
  const unico = () => { const s = new Set(); let z = 0; for (let i = 0; i < vive.length; i++) if (err[i] === tetto) { s.add(colpa(PM[vive[i] / N | 0], PM[vive[i] % N], c.reo)); z++; if (s.size > 1) return false; } return s.size === 1 && (bugia ? z <= 3 : z === 1); };
  const aggiungi = x => { prendi(x); scelti.push(x); [vive, err] = filtra(x, vive, err, true); };
  if (bugia) { let x; do x = pesca(false); while (/^(o|oo|lato|latoo)$/.test(x.tipo) && caso(2)); aggiungi(x); c.falso = x.t; }
  while (scelti.length < 40 && !(vive && unico())) { if (!vive || vive.length > 40000) aggiungi(pesca(true)); else { let m = null, best = 1e9; for (let i = 0; i < 5; i++) { const x = pesca(true), n = filtra(x, vive, err); if (n < best) best = n, m = x; } if (best >= vive.length) { if (++c.giri > 30) break; c.giri = (c.giri || 0); continue; } aggiungi(m); } }
  let r = scelti; // via gli indizi superflui
  const prova = l => { const e = l.length; vive = null; err = null; for (const x of l) [vive, err] = filtra(x, vive, err, true); return unico(); };
  if (k < 6 || !bugia) for (const x of mescola(scelti)) { if (x.t === c.falso) continue; const l = r.filter(y => y !== x); if (l.length >= k && prova(l)) r = l; }
  if (!prova(r)) return creaCaso(k, bugia);
  let meglio = null, bv = -1; // divisi a metà in modo che da soli non bastino
  for (let i = 0; i < (k === 6 ? 6 : 14); i++) { const m = mescola(r), h = m.length + caso(2) >> 1, due = [m.slice(0, h), m.slice(h)]; const val = Math.min(...due.map(l => { let v = null, e = null; for (const x of l) [v, e] = filtra(x, v, e, true); const s = new Set(); for (let j = 0; j < v.length; j += Math.ceil(v.length / 3000)) s.add(colpa(PM[v[j] / N | 0], PM[v[j] % N], c.reo)); return s.size; })); if (val > bv) bv = val, meglio = due; }
  if (bv < 3) return creaCaso(k, bugia);
  delete c.giri; return { ...c, ind: meglio.map(l => l.map(x => x.t)), falso: c.falso || '' };
}
