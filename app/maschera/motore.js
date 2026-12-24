/* Regole pure di "Sotto la maschera" (nessun disegno): x cambia fase con i comandi di K. mente(x, i) è la testa degli avversari guidati dal telefono.
   x: { chi, mani:[[ruoli],[ruoli]], perse:[[],[]], oro:[a,b], mazzo, nuova:[0,0], fase, m:{i,a,bl,sf,perde,poi}, detto:[eventi], mem:[{},{}], vince } */
const RUOLI = ['doge', 'arlecchino', 'medico', 'gatto', 'dama'], COSTO = { medico: 3, smaschera: 7 }, BLOCCA = { regalo: ['doge'], arlecchino: ['arlecchino', 'gatto'], medico: ['dama'] };
const K = {
  inizio(x, n, primo, caso, mescola) { const m = mescola([...RUOLI, ...RUOLI, ...RUOLI]); x.mani = n.map(k => m.splice(0, k)); x.mazzo = m; x.perse = [[], []]; x.oro = [2, 2]; x.oro[primo] = 1; x.nuova = [0, 0]; x.chi = primo; x.mem = [{}, {}]; x.detto = []; x.m = null; x.vince = null; x.fase = 'turno'; x.giri = 0; },
  mosse(x) { const o = x.oro[x.chi], altri = x.oro[1 - x.chi]; if (o >= 10) return ['smaschera']; return ['elemosina', 'regalo', 'doge', ...(altri ? ['arlecchino'] : []), 'gatto', ...(o >= 3 ? ['medico'] : []), ...(o >= 7 ? ['smaschera'] : [])]; },
  mossa(x, a) { const i = x.chi; x.detto = []; x.m = { i, a }; x.giri++; x.oro[i] -= COSTO[a] || 0; if (a === 'elemosina') { x.oro[i]++; x.detto.push(['elemosina', i]); return K.passa(x); } if (a === 'smaschera') { x.detto.push(['smaschera', i]); return K.perdi(x, 1 - i, 'passa'); } if (RUOLI.includes(a)) K.dice(x, i, a); x.fase = 'risposta'; },
  dice(x, i, r) { x.mem[i][r] = (x.mem[i][r] || 0) + 1; },
  credo(x) { if (x.fase === 'blocco') { x.detto = [['fermato', x.m.i, x.m.a, x.m.bl.r]]; return K.passa(x); } x.detto = []; K.applica(x); },
  dubito(x) { const m = x.m, c = x.fase === 'blocco' ? m.bl.j : m.i, r = x.fase === 'blocco' ? m.bl.r : m.a; m.sf = { c, r, d: 1 - c, vero: x.mani[c].includes(r) }; x.fase = 'sfida'; },
  blocco(x, r) { const j = 1 - x.m.i; x.m.bl = { j, r }; K.dice(x, j, r); x.fase = 'blocco'; },
  dopoSfida(x, caso) { const m = x.m, s = m.sf, delBlocco = !!m.bl; x.detto = [];
    if (s.vero) { x.mani[s.c].splice(x.mani[s.c].indexOf(s.r), 1); x.mazzo.splice(caso(x.mazzo.length + 1), 0, s.r); x.mani[s.c].push(x.mazzo.pop()); x.nuova[s.c] = 1; x.mem[s.c] = {}; return K.perdi(x, s.d, delBlocco ? 'passa' : m.a === 'medico' ? 'passa' : 'applica'); }
    x.mem[s.c][s.r] = -2; if (!delBlocco && m.a === 'medico') x.oro[m.i] += 3; K.perdi(x, s.c, delBlocco && m.a !== 'medico' ? 'applica' : 'passa'); },
  perdi(x, l, poi) { x.m.perde = l; x.m.poi = poi; if (x.mani[l].length > 1) { x.fase = 'perdi'; return; } K.tolgo(x, 0); },
  tolgo(x, k) { const l = x.m.perde, r = x.mani[l].splice(k, 1)[0]; x.perse[l].push(r); x.detto.push(['persa', l, r]); if (!x.mani[l].length) { x.vince = 1 - l; x.fase = 'finita'; return; } x.m.poi === 'applica' ? K.applica(x) : K.passa(x); },
  applica(x) { const { i, a } = x.m, o = x.oro; if (a === 'regalo') { o[i] += 2; x.detto.push(['regalo', i]); } if (a === 'doge') { o[i] += 3; x.detto.push(['doge', i]); } if (a === 'arlecchino') { const q = Math.min(2, o[1 - i]); o[i] += q; o[1 - i] -= q; x.detto.push(['arlecchino', i, q]); } if (a === 'medico') { x.detto.push(['medico', i]); return K.perdi(x, 1 - i, 'passa'); } if (a === 'gatto') { x.m.scelte = [...x.mani[i], x.mazzo.pop(), x.mazzo.pop()]; x.fase = 'cambio'; return; } K.passa(x); },
  cambio(x, tengo, caso) { const i = x.m.i, s = x.m.scelte; x.mani[i] = tengo.map(k => s[k]); s.filter((_, k) => !tengo.includes(k)).forEach(r => x.mazzo.splice(caso(x.mazzo.length + 1), 0, r)); x.nuova[i] = 0; x.mem[i] = {}; x.detto.push(['gatto', i]); K.passa(x); },
  passa(x) { x.chi = 1 - x.chi; x.fase = 'turno'; },
  decide(x) { return { turno: x.chi, risposta: 1 - (x.m?.i ?? 0), blocco: x.m?.i, perdi: x.m?.perde, cambio: x.m?.i }[x.fase]; }
};
/* ---------- la testa dell'avversario. car: { bluff, dubbio } da 0 a 1 ---------- */
const PREGIO = { doge: 5, dama: 4, medico: 4.5, arlecchino: 3, gatto: 2 };
function creduto(x, i, r) { // quanto è probabile che l'altra parte abbia davvero r
  const mie = x.mani[i], viste = [...mie, ...x.perse[0], ...x.perse[1]], restano = 3 - viste.filter(q => q === r).length; if (restano <= 0) return 0; const p = 1 - (1 - restano / (15 - viste.length)) ** x.mani[1 - i].length, m = x.mem[1 - i][r] || 0; return Math.max(0, Math.min(.95, p + (m > 0 ? .22 + .1 * Math.min(m - 1, 2) : m * .15))); }
function mente(x, i, car, R = Math.random) {
  const mie = x.mani[i], ho = r => mie.includes(r), altro = 1 - i, sol = mie.length === 1;
  if (x.fase === 'perdi') return ['tolgo', mie.map((r, k) => [PREGIO[r] - (mie.indexOf(r) !== k ? 3 : 0), k]).sort((a, b) => a[0] - b[0])[0][1]];
  if (x.fase === 'cambio') { const s = x.m.scelte, ord = s.map((r, k) => [PREGIO[r] - (s.indexOf(r) !== k ? 3 : 0), k]).sort((a, b) => b[0] - a[0]); return ['cambio', ord.slice(0, mie.length).map(q => q[1])]; }
  if (x.fase === 'turno') { const v = K.mosse(x); if (v.includes('smaschera')) return ['mossa', 'smaschera']; const p = [];
    if (v.includes('medico')) p.push(['medico', (ho('medico') ? 9 : R() < car.bluff ? 6 : 0) * (1 - creduto(x, i, 'dama') * .5)]);
    p.push(['doge', ho('doge') ? 7 : R() < car.bluff ? 5.5 : 0]); if (v.includes('arlecchino') && x.oro[altro] > 1) p.push(['arlecchino', ho('arlecchino') ? 6.5 : R() < car.bluff * .7 ? 5 : 0]); p.push(['gatto', ho('gatto') ? 3.5 + 2 * R() : R() < car.bluff * .3 ? 4 : 0]); p.push(['regalo', 4.6 * (1 - creduto(x, i, 'doge') * .5)]); p.push(['elemosina', 1.5]);
    return ['mossa', p.map(q => [q[0], q[1] + R() * 1.6]).sort((a, b) => b[1] - a[1])[0][0]]; }
  if (x.fase === 'risposta') { const a = x.m.a, bl = BLOCCA[a] || [], vera = bl.find(ho); if (a === 'regalo') return vera && R() < .85 ? ['blocco', 'doge'] : R() < car.bluff * .35 ? ['blocco', 'doge'] : ['credo'];
    if (vera) return ['blocco', vera]; const p = creduto(x, i, a), mortale = a === 'medico' && sol; if (mortale) return R() < 1 - p ? ['dubito'] : ['blocco', 'dama']; if (a === 'medico' && R() < car.bluff * .6) return ['blocco', 'dama'];
    return p < .05 || R() < car.dubbio * (1 - p) * (sol ? .55 : 1) ? ['dubito'] : bl.length && R() < car.bluff * .4 ? ['blocco', bl[0]] : ['credo']; }
  const p = creduto(x, i, x.m.bl.r); return p < .05 || R() < car.dubbio * (1 - p) * (sol ? .6 : 1) ? ['dubito'] : ['credo'];
}
const AVV = [{ n: 'Il Mercante', bluff: .22, dubbio: .28, k: 2, f: ['Onesto come sempre.', 'Io non mento mai. Quasi.', 'Affari sono affari.'] }, { n: 'La Contessa', bluff: .6, dubbio: .45, k: 2, f: ['Mi offendete, se dubitate.', 'Parola di nobildonna.', 'Guardatemi negli occhi.'] }, { n: 'Il Gran Maestro', bluff: .42, dubbio: .6, k: 3, f: ['So già cosa farete.', 'Vi leggo in faccia.', 'Il ballo finisce qui.'] }];
if (typeof module !== 'undefined') module.exports = { K, mente, AVV, RUOLI };
