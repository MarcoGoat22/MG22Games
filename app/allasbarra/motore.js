// Regole del processo da soli, senza schermo: la colpa parte da 70 e si muove a ogni risposta. Sotto 50 si è assolti.
const PROCESSO = (() => {
  const inizio = (c, j, um, r = Math.random) => ({ c, j, um, q: 0, colpa: 70, us: [], ris: [], conto: [], ob: 1, te: 1, fase: 'letta', ord: [0, 1, 2].map(() => mescola([0, 1, 2], r)), arr: mescola(['V', 'L', 'S', 'C', 'B'], r).slice(0, 3).map(s => [s, Math.floor(r() * ARRINGHE[s].length)]), bis: Math.floor(r() * 3) });
  const mescola = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // quanto pesa uno stile davanti a questo giudice, oggi
  function gusto(g, s) { const G = GIUDICI[g.j], u = UMORI[g.um]; let p = G.g ? G.g[s] : g.us.includes(s) ? 13 : -8; if (u[1] === s) p += u[2]; return p; }
  function muovi(g, t, m, p) { const n = Math.max(3, Math.min(97, g.colpa + p)); p = n - g.colpa; g.colpa = n; g.conto.push({ t, m, p }); return p; }
  function rispondi(g, i) {
    const [txt, s, f, no] = CAUSE[g.c].q[g.q][1][i], G = GIUDICI[g.j], ripete = G.g && g.us.at(-1) === s; let p = gusto(g, s) + f, m = G.dice[s], come = '';
    if (no) { const [a, b] = no.split('.').map(Number); if (g.ris[a] === b) { p = Math.max(p, 0) + 16; m = SMENTITA[g.bis]; come = 'smentita'; } }
    if (!come && ripete) { p += 5; m = BIS[g.bis]; come = 'bis'; }
    if (!come && !G.g && g.us.includes(s)) { m = 'Questa l\'ho già sentita. Due volte non la sopporto.'; come = 'bis'; }
    g.ris[g.q] = i; g.us.push(s); p = muovi(g, txt, m, p); return g.ult = { p, m, come, s, txt }; }
  function arringa(g, k) { const [s, n] = g.arr[k], txt = ARRINGHE[s][n], p0 = Math.round(gusto(g, s) * 1.3); g.us.push(s); const p = muovi(g, txt, 'Arringa finale.', p0); return g.ult = { p, m: GIUDICI[g.j].dice[s], come: '', s, txt, fine: 1 }; }
  function obiezione(g) { g.ob = 0; g.ris[g.q] = -1; const p = muovi(g, 'Obiezione!', 'Accolta. La domanda è ritirata, ma il giudice se la lega al dito.', 2); return g.ult = { p, m: 'Accolta. La domanda è ritirata. Però me la lego al dito.', come: '', txt: 'Obiezione!' }; }
  function testimone(g, r = Math.random) { g.te = 0; const t = TESTIMONI[Math.floor(r() * TESTIMONI.length)], p = muovi(g, 'Testimone: ' + t[0].toLowerCase(), t[1], t[2]); return { p, chi: t[0], m: t[1] }; }
  const VERD = [[20, 'Assoluzione piena', 'Il tribunale si scusa per il disturbo.'], [35, 'Assoluzione', 'Può andare. Anche a testa alta.'], [49, 'Assoluzione per un soffio', 'Il soffio era del giudice, e non era un complimento.'], [65, 'Colpevole', 'Di poco, ma il «di poco» non esiste nel codice.'], [82, 'Colpevole, senza dubbi', 'I dubbi li avevamo portati. Sono rimasti chiusi in borsa.'], [100, 'Colpevole con lode', 'In tanti anni, raramente una difesa ha aiutato tanto l\'accusa.']];
  const verdetto = n => VERD.find(v => n <= v[0]), timbri = n => n < 21 ? 3 : n < 36 ? 2 : n < 50 ? 1 : 0;
  return { inizio, gusto, rispondi, arringa, obiezione, testimone, verdetto, timbri, mescola };
})();
if (typeof module !== 'undefined') module.exports = PROCESSO;
