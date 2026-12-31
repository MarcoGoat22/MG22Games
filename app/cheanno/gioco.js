// Che anno era?: quattro fatti dello stesso anno, uno alla volta dal più difficile; si indovina l'anno col righello.
{
const { bollo, arte, timbro, pesca } = QUIZ, D = DISEGNI, { $, caso, esc, b } = K;
const ANNI = {}; for (const f of FATTI) if (f[4]) (ANNI[f[0] + (f[4] > 1 ? .5 : 0)] ||= []).push(f); // l'anno e mezzo è il secondo gruppo di indizi dello stesso anno
const indizi = q => ANNI[q.s || q.a];
 for (const a in ANNI) ANNI[a].sort((x, y) => y[1] - x[1]);
const VALE = [1, .85, .7, .55], PX = 10;
const campo = x => x.modo === 'recenti' ? [1890, 2025] : [1480, 2025];
let mio = 0;
const freccia = d => `<svg viewBox="0 0 24 24"><path d="${d < 0 ? 'M14.500 5 8 12l6.500 7' : 'M9.500 5l6.500 7-6.500 7'}"/></svg>`;
const sposta = (v, dolce) => { const r = $('.regolo'); r?.scrollTo({ left: (v - campo(QUIZ.g)[0]) * PX, behavior: dolce ? 'smooth' : 'instant' }); };
QUIZ.avvia({
  chiave: 'che-anno-era', nome: 'Che anno era?', turni: false, memoria: 45,
  testo: 'Quattro fatti dello stesso anno. Trova l\'anno prima che finiscano gli indizi.',
  vetrina: () => bollo(arte(D.scena('cinema', 'c')), 'v1') + bollo(arte(D.scena('auto', 'auto3')), 'v2') + bollo(arte(D.scena('musica', 'm2')) + timbro('19??'), 'v3'),
  modiTitolo: 'Quali anni', modi: [['recenti', 'Dal Novecento a oggi', 'Anni di nonni, genitori e nostri.'], ['tutti', 'Dal 1492 a oggi', 'Anche Colombo, Napoleone e Garibaldi.']],
  passi: [['img/r1.webp', 'Un indizio alla volta', 'I quattro fatti sono successi nello stesso anno. Si parte dal più difficile.'], ['img/r2.webp', 'Fai scorrere il righello', 'Scegli l\'anno e timbra. Da soli, meno indizi usi e più punti prendi.'], ['img/r3.webp', 'Conta la vicinanza', 'L\'anno esatto vale cento, ma si prendono punti anche andandoci vicino. In compagnia ognuno risponde di nascosto.']],
  domanda: x => { const [m] = campo(x), l = Object.keys(ANNI).map(Number).filter(a => a >= m + 4), a = pesca(l, y => y, x); return { id: a, s: a, a: Math.floor(a), n: x.chi.length > 1 ? 4 : 1 }; },
  vista: (q, r, x) => `<p class="chiede">${r ? 'Era il' : 'In che anno è successo tutto?'}</p><div class="indizi colpo">${indizi(q).map((f, i) => i < (r ? 4 : q.n) ? bollo(arte(D.scena(f[2], f[3])) + `<div class="dice">${esc(f[3])}</div>`, 'indizio' + (i === q.n - 1 && !r ? ' nuovo' + (q.adesso ? ' adesso' : '') : '')) : `<div class="vuoto">Indizio ${i + 1}</div>`).join('')}</div>${r ? timbro(q.a) : ''}`,
  tasti: (q, x) => { const [m, M] = campo(x); return `<div class="scelta"><output id="anno">${mio || ''}</output><div class="riga"><button class="tondo" data-a="uno" data-v="-1" aria-label="Un anno indietro">${freccia(-1)}</button><div class="lancia"><div class="regolo" tabindex="0" role="slider" aria-label="Anno" aria-valuemin="${m}" aria-valuemax="${M}"><div class="nastro" style="width:${(M - m) * PX + 2}px">${Array.from({ length: Math.floor((M - m) / 10) + 1 }, (_, i) => `<i style="left:${i * 10 * PX}px">${m + i * 10}</i>`).join('')}</div></div></div><button class="tondo" data-a="uno" data-v="1" aria-label="Un anno avanti">${freccia(1)}</button></div></div>${x.chi.length > 1 || q.n > 3 ? b('conferma', 'Timbra') : `<div class="due">${b('ancora', 'Altro indizio', 'sec')}${b('conferma', 'Timbra')}</div>`}`; },
  dopo: (q, r, x) => { if (r) return; const [m, M] = campo(x), k = x.n + '-' + x.ora; if (x.reg !== k) { x.reg = k; mio = Math.round((m + M) / 2 / 10) * 10; } mio = Math.min(M, Math.max(m, mio || 1950)); const R = $('.regolo'), o = $('#anno'); sposta(mio); o.textContent = mio; R.setAttribute('aria-valuenow', mio);
    R.addEventListener('scroll', () => { const v = Math.min(M, Math.max(m, m + Math.round(R.scrollLeft / PX))); if (v !== mio) { mio = v; o.textContent = v; R.setAttribute('aria-valuenow', v); if (v % 10 === 0) K.suono.nota(880, 0, .04, .02); } }, { passive: true });
    let giu = null; R.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { giu = [e.clientX, R.scrollLeft]; R.setPointerCapture(e.pointerId); } }); R.addEventListener('pointermove', e => { if (giu) R.scrollLeft = giu[1] - (e.clientX - giu[0]); }); R.addEventListener('pointerup', () => giu = null);
    R.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, PageDown: -10, PageUp: 10 }[e.key]; if (d) { e.preventDefault(); sposta(mio + d); } }); },
  azioni: { uno: v => sposta(mio + +v), ancora: () => { const x = QUIZ.g; x.q.n++; x.q.adesso = 1; K.suono.tocco(); K.disegna(true); delete x.q.adesso; K.salva(); } },
  leggi: () => mio,
  punti: (q, v, x) => { const d = Math.abs(q.a - v), s = q.a >= 1900 ? 22 : q.a >= 1700 ? 45 : 80; return Math.round(100 * Math.max(0, 1 - d / s) * (x.chi.length > 1 ? 1 : VALE[q.n - 1])); },
  dice: (q, r, x) => { if (x.chi.length > 1) return ['', `<ol class="risposte">${x.chi.map((n, i) => `<li><span class="nome">${r.v[i]}, ${esc(n)}</span><b>+${r.pt[i]}</b></li>`).join('')}</ol>`]; const d = Math.abs(q.a - r.v[0]); return [d ? `+${r.pt[0]} punti` : `Esatto! +${r.pt[0]}`, d ? `Hai detto ${r.v[0]}: ${d === 1 ? 'un anno' : d + ' anni'} di differenza.` : q.n === 1 ? 'Al primo indizio.' : `Con ${q.n} indizi.`]; },
  riga: q => [indizi(q)[indizi(q).length - 1][3], String(q.a)]
});
}
