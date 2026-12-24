// Si sono incrociati?: due personaggi, erano vivi nello stesso periodo? Oppure: chi è nato prima?
{
const { bollo, arte, timbro, anno } = QUIZ, D = DISEGNI, { caso, esc, mischia } = K;
const P = i => GENTE[i], insieme = (a, c) => Math.min(a[3], c[3]) - Math.max(a[2], c[2]); // anni in comune, negativo = anni di distanza
const livello = x => x.livello === 'facile' ? 0 : x.livello === 'difficile' ? 2 : Math.min(2, Math.floor((x.chi.length > 1 ? x.n / x.chi.length : x.p[0]) / 5));
const FACCIA = [[100, 9999], [35, 180], [4, 60]];
function coppia(x) { const l = livello(x), usati = new Set(x.usate.slice(-14).join('|').split('|')), sovr = caso(2) === 1, k = [];
  for (let i = 0; i < GENTE.length; i++) for (let j = i + 1; j < GENTE.length; j++) { const a = P(i), c = P(j); if (usati.has(a[0]) || usati.has(c[0]) || x.usate.includes(a[0] + '|' + c[0])) continue; const s = insieme(a, c), n = c[2] - a[2], antico = a[2] < 1400;
    if (x.modo === 'nato') { if (n >= Math.max(antico ? 15 : 2, [40, 14, 2][l]) && n <= [500, 90, 25][l]) k.push([i, j]); continue; }
    if (sovr ? s >= (antico ? 8 : l === 2 ? 3 : 10) && (l === 2 ? s < 26 : l === 1 ? s < 50 : true) : -s >= Math.max(antico ? 8 : 3, l === 0 ? 60 : l === 1 ? 15 : 3) && -s <= [900, 160, 40][l]) k.push([i, j]); }
  // prima si sceglie una persona e poi con chi, così le epoche affollate non escono sempre
  const primi = [...new Set(k.flat())], u = primi[caso(primi.length)], m = k.filter(c => c.includes(u)); return mischia(m[caso(m.length)]); }
const carta = (i, t = '') => arte(D.busto(P(i)) + t) + `<div class="chi"><b>${esc(P(i)[0])}</b><span>${esc(P(i)[1])}</span></div>`;
function vite(q) { const v = [P(q.i), P(q.j)], m = Math.min(v[0][2], v[1][2]), M = Math.max(v[0][3], v[1][3]), k = 100 / (M - m), s = insieme(...v), a = Math.max(v[0][2], v[1][2]), z = Math.min(v[0][3], v[1][3]);
  const r = (p, i) => { const l = (p[2] - m) * k, w = (p[3] - p[2]) * k; return `<div class="vita ${i ? 'due' : ''}" style="left:${l}%;width:${w}%;top:${i * 40 + 4}px"><span style="${w > 46 ? 'left:9px' : l > 45 ? 'right:calc(100% + 8px);color:#fff' : 'left:calc(100% + 8px);color:#fff'}">${esc(p[0])}</span></div>`; };
  return `<div class="vite2" role="img" aria-label="${s > 0 ? `Insieme per ${s} anni` : `${-s} anni di distanza`}"><div class="insieme ${s > 0 ? '' : 'no'}" style="left:${Math.min(a, z) * k - m * k}%;width:${Math.abs(s) * k}%"></div>${r(v[0], 0)}${r(v[1], 1)}<div class="estremi"><span>${anno(m)}</span><span>${anno(M)}</span></div></div>`; }
QUIZ.avvia({
  chiave: 'si-sono-incrociati', nome: 'Si sono incrociati?', turni: true, memoria: 120,
  testo: 'Due personaggi famosi. Erano vivi nello stesso periodo, o si sono mancati?',
  vetrina: () => bollo(arte(D.busto(GENTE.find(g => g[0] === 'Napoleone'))), 'v1') + bollo(arte(D.busto(GENTE.find(g => g[0] === 'Frida Kahlo'))), 'v2') + bollo(arte(D.busto(GENTE.find(g => g[0] === 'Cleopatra'))) + timbro('mai?'), 'v3'),
  modi: [['vivi', 'Vivi insieme?', 'Dite se le due vite si sono sovrapposte, anche solo per qualche anno.'], ['nato', 'Chi è nato prima?', 'Toccate il personaggio più vecchio dei due.']],
  livelli: [['crescente', 'Crescente'], ['facile', 'Facile'], ['difficile', 'Difficile']],
  passi: [['img/r1.webp', 'Due francobolli', 'Su ogni francobollo c\'è un personaggio famoso, di qualunque epoca.'], ['img/r2.webp', 'Sì o no?', 'Erano vivi nello stesso periodo, anche per poco? Non importa se si conoscevano.'], ['img/r3.webp', 'Le due vite', 'Dopo la risposta si vedono le vite una sotto l\'altra: la parte gialla è quella in comune.']],
  domanda: x => { const [i, j] = coppia(x), n = [P(i)[0], P(j)[0]]; const id = i < j ? n.join('|') : n.reverse().join('|'); return { id, i, j }; },
  vista: (q, r, x) => { const nato = x.modo === 'nato', c = (i, v) => { const t = r ? timbro(anno(P(i)[2]), P(i)[2] < 0 || P(i)[2] < 1000 ? 'circa' : '') : '', d = bollo(carta(i, t), 'colpo'); return nato && !r ? `<button class="tocca" data-a="rispondi" data-v="${v}">${d}</button>` : d; };
    return `<p class="chiede">${nato ? 'Chi è nato prima?' : 'Erano vivi nello stesso periodo?'}</p><div class="coppia entra ${r && !r.ok ? 'trema' : ''}">${c(q.i, 'i')}${c(q.j, 'j')}</div>${r ? vite(q) : `<div class="attesa">${nato ? 'Tocca il più vecchio' : ''}</div>`}`; },
  tasti: (q, x) => x.modo === 'nato' ? '' : `<div class="tasti">${K.b('rispondi', 'Sì', '', 'si')}${K.b('rispondi', 'No, mai', '', 'no')}</div>`,
  giusta: (q, v) => v === 'i' || v === 'j' ? (P(q.i)[2] < P(q.j)[2]) === (v === 'i') : (insieme(P(q.i), P(q.j)) > 0) === (v === 'si'),
  dice: (q, r, x) => { const s = insieme(P(q.i), P(q.j)), [v, g] = P(q.i)[2] < P(q.j)[2] ? [P(q.i), P(q.j)] : [P(q.j), P(q.i)];
    if (x.modo === 'nato') return [r.ok ? 'Giusto!' : `No, ${esc(v[0])}`, `${g[2] - v[2]} anni prima${v[2] < 1000 ? ', circa' : ''}.`];
    return s > 0 ? [r.ok ? 'Giusto!' : 'Invece sì', `Quando nacque ${esc(g[0])}, ${esc(v[0])} aveva ${g[2] - v[2]} anni${v[2] < 1000 ? ' circa' : ''}.`] : [r.ok ? 'Giusto!' : 'No, mai', `${esc(v[0])} morì ${-s} anni prima${v[2] < 1000 ? ', circa' : ''}.`]; },
  riga: q => { const s = insieme(P(q.i), P(q.j)); return [`${P(q.i)[0]} e ${P(q.j)[0]}`, s > 0 ? `${s} anni insieme` : `${-s} anni in mezzo`]; }
});
}
