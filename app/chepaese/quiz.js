// Motore dei quiz a francobolli. Un gioco chiama QUIZ.avvia({...}) e descrive solo le sue domande.
// turni: true  = una domanda a testa, risposta secca (da soli: tre errori e finisce)
// turni: false = la stessa domanda per tutti, ognuno risponde di nascosto e si scopre insieme (da soli: dieci domande)
const QUIZ = (() => {
  const { $, esc, b, seg, vai, salva, suono, caso, mischia } = K;
  let C;
  const g = () => K.S.g, L = () => K.S.lib;
  const OK = '<svg viewBox="0 0 24 24"><path d="m4 13 5 5L20 6"/></svg>', NO = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const bollo = (dentro, cl = '', st = '') => `<div class="bollo ${cl}" style="${st}"><div class="dent">${dentro}</div></div>`;
  const arte = s => `<div class="arte">${s}</div>`;
  const anno = a => a < 0 ? -a + ' a.C.' : String(a);
  // timbro postale: un cerchio con dentro il dato e le onde dell'annullo
  const timbro = (dato, sotto = '', st = '') => { const n = String(dato).length, c = n < 4 ? 35 : n < 5 ? 31 : n < 8 ? 20 : n < 11 ? 15 : 12;
    return `<svg class="timbro" style="${st}" viewBox="0 0 150 96" aria-hidden="true"><path d="M92 26q9-7 18 0t18 0 18 0M95 40q9-7 18 0t18 0 18 0M95 54q9-7 18 0t18 0 18 0M92 68q9-7 18 0t18 0 18 0" fill="none" stroke="#1b2440" stroke-width="3.500" opacity=".85"/><circle cx="48" cy="48" r="45" fill="#fff" fill-opacity=".93" stroke="#1b2440" stroke-width="3.500"/><circle cx="48" cy="48" r="38" fill="none" stroke="#1b2440" stroke-width="1.500"/><text x="48" y="${(sotto ? 50 : 48) + c * .34}" text-anchor="middle" font-size="${c}" font-weight="850" style="font-stretch:75%;letter-spacing:-.02em">${esc(dato)}</text>${sotto ? `<text x="48" y="${54 + c * .34 + 11}" text-anchor="middle" font-size="11" font-weight="700">${esc(sotto)}</text>` : ''}</svg>`; };
  const nomi = () => g().chi, molti = () => nomi().length > 1, chi = () => C.turni ? g().n % nomi().length : g().ora;
  const chiave = () => (g().modo || '') + (g().livello || '');

  const V = {
    home: () => `<section class="f home"><div class="vetrina">${C.vetrina()}</div><h1>${C.nome}</h1><p>${C.testo}</p><div class="giu">${g() ? b('riprendi', 'Riprendi la partita') + b('prep', 'Nuova partita', 'sec') : b('prep', 'Gioca') + b('regole', 'Come si gioca', 'sec')}</div></section>`,
    prep: () => { const l = L(), soli = l.come === 'solo';
      return `<section class="prep"><div class="scorri"><h2>Chi gioca</h2><section>${seg('come', [['solo', 'Da soli'], ['insieme', 'In compagnia']])}${soli ? `<p class="nota">${C.turni ? 'Si va avanti finché non si sbagliano tre risposte.' : 'Dieci domande, fino a cento punti ciascuna.'}${record()}</p>` : K.persone(8, 2)}</section>
${C.modi ? `<section><h3>${C.modiTitolo || 'Modalità'}</h3><div class="scelte">${C.modi.map(([v, t, d]) => `<button data-a="_imposta" data-k="modo" data-v="${v}" ${K.premuto(l.modo === v)}><b>${t}</b><span>${d}</span></button>`).join('')}</div></section>` : ''}
${C.livelli ? `<section><h3>Difficoltà</h3>${seg('livello', C.livelli)}</section>` : ''}
${soli ? '' : `<section><h3>${C.turni ? 'Domande a testa' : 'Domande'}</h3>${seg('giri', [[5, '5'], [10, '10'], [15, '15']])}</section>`}</div><div class="base">${b('via', 'Si comincia')}</div></section>`; },
    passa: () => `<section class="f passa"><p>${g().ora ? 'Stessa domanda. Passa il telefono a' : 'Comincia'}</p><h2>${esc(nomi()[g().ora])}</h2><div class="giu">${b('tocca', 'Ci sono')}</div></section>`,
    gioca: () => { const x = g(), r = x.r;
      return `<section class="tavolo ${x.batte ? 'batte' : ''} ${r ? 'svelato' : ''}"><div class="campo">${C.turni && !molti() ? `<div class="vite" role="img" aria-label="${3 - x.err === 1 ? 'Un errore ancora' : 3 - x.err + ' errori ancora'}">${[2, 1, 0].map(i => `<i class="${i < x.err ? 'via' : ''}"></i>`).reverse().join('')}</div>` : ''}${C.vista(x.q, r, x)}</div><div class="piede">${r ? verdetto(x) : C.tasti(x.q, x)}</div></section>`; },
    fine: () => { const x = g(), ok = x.storia.filter(s => s.ok).length;
      const testa = molti() ? classifica(x) : `<h2>${x.nuovo ? 'Nuovo record!' : 'Finita!'}</h2><div class="numerone"><b>${C.turni ? ok : x.p[0]}</b><span>${C.turni ? (ok === 1 ? 'risposta giusta' : 'risposte giuste') : `punti su ${x.storia.length * 100}`}${x.nuovo ? '' : `<br>Record: ${L().rec[chiave()] || 0}`}</span></div>`;
      return `<section class="prep fine"><div class="scorri">${testa}<section><h3>Le risposte</h3><ol class="album">${x.storia.map(s => C.turni ? `<li class="${s.ok ? '' : 'sb'}"><b>${esc(s.a)}</b><span>${esc(s.t)}</span>${s.ok ? OK : NO}</li>` : `<li class="lar"><span>${esc(s.t)}</span><b>${esc(s.a)}</b></li>`).join('')}</ol></section></div><div class="base">${b('via', 'Rivincita')}${b('esci', 'Torna all\'inizio', 'sec')}</div></section>`; }
  };
  const record = () => { const r = L().rec[(C.modi ? L().modo : '') + (C.livelli ? L().livello : '')]; return r ? ` Record: ${r}.` : ''; };
  function verdetto(x) {
    const s = C.dice(x.q, x.r, x), si = C.turni ? x.r.ok : x.r.pt[0] >= 50 || molti(), ultimo = finita(x);
    return `<div class="verdetto ${si ? '' : 'no'} ${!C.turni && molti() ? 'gruppo' : ''}" role="status"><div><b>${s[0]}</b>${s[1] ? `<span>${s[1]}</span>` : ''}</div>${b('avanti', ultimo ? 'Fine' : 'Avanti')}</div>`;
  }
  const finita = x => C.turni ? (molti() ? x.n + 1 >= x.giri * nomi().length : x.err >= 3) : x.n + 1 >= x.giri;
  const BASE = [['Collezionista paziente', 'Un francobollo alla volta.'], ['Busta chiusa', 'La risposta era dentro, ma non è uscita.'], ['Espresso', 'Risposte veloci, destinazione incerta.'], ['Raccomandata', 'Arriva sempre, prima o poi.'], ['Cartolina dal mare', 'Era lì soprattutto per il panorama.'], ['Mittente sconosciuto', 'Da dove venivano certe risposte non si sa.'], ['Portalettere', 'Ha consegnato quello che poteva.'], ['Pacco fragile', 'Maneggiare con cura.']];
  function classifica(x) {
    if (!x.festa) { const st = nomi().map((_, i) => x.storia.filter(s => s.chi === i || s.pt)), v = i => C.turni ? st[i] : st[i].map(s => s.pt[i]);
      const serie = i => { let m = 0, c = 0; for (const s of st[i]) { c = (C.turni ? s.ok : s.pt[i] >= 60) ? c + 1 : 0; m = Math.max(m, c); } return m; };
      x.festa = FESTA.titoli(nomi().length, [['Primo della classe', 'Il punteggio più alto.', i => x.p[i]], ['Serie filatelica', 'Più risposte buone di fila.', i => serie(i)], ['Ritardo delle Poste', 'Qualche risposta è ancora in viaggio.', i => C.turni ? st[i].filter(s => !s.ok).length : v(i).filter(p => p < 25).length]], BASE); x.pegno = FESTA.penitenza('tranquillo'); salva(); }
    const o = nomi().map((n, i) => ({ n, i, p: x.p[i] })).sort((a, c) => c.p - a.p), primi = o.filter(y => y.p === o[0].p), u = o.filter(y => y.p === o[o.length - 1].p);
    return `<h2>${primi.length > 1 ? 'Pari e patta!' : 'Vince ' + esc(o[0].n)}</h2><ol class="class">${o.map(y => `<li><em>${1 + o.filter(z => z.p > y.p).length}</em><div><span class="nome">${esc(y.n)}</span><small><b>${esc(x.festa[y.i][0])}.</b> ${esc(x.festa[y.i][1])}</small></div><output>${y.p}</output></li>`).join('')}</ol>${u.length === 1 ? `<div class="pegno"><b>Penitenza per ${esc(u[0].n)}</b>${esc(x.pegno)}</div>` : ''}`;
  }
  function domanda() { const x = g(); x.r = null; x.v = []; x.ora = 0; x.q = C.domanda(x); if (x.q.id !== undefined) { x.usate.push(x.q.id); } }
  const A = {
    via: () => { const l = L(), soli = l.come === 'solo'; K.S.g = { chi: soli ? ['Tu'] : K.nomi(), p: [], n: 0, err: 0, usate: (l.viste || []).slice(-(C.memoria || 60)), storia: [], modo: C.modi ? l.modo : '', livello: C.livelli ? l.livello : '', giri: soli ? 10 : l.giri }; g().p = nomi().map(() => 0); domanda(); vai(!C.turni && molti() ? 'passa' : 'gioca'); },
    tocca: () => vai('gioca'),
    rispondi: v => { const x = g(); if (x.r) return; const ok = C.giusta(x.q, v); x.r = { v, ok }; if (ok) x.p[chi()]++; else x.err++; const [t, a] = C.riga(x.q); x.storia.push({ ok, chi: chi(), t, a }); svela(ok); },
    conferma: () => { const x = g(); if (x.r) return; const v = C.leggi(); if (v == null) return; x.v.push(v); if (x.v.length < nomi().length) { x.ora++; suono.tocco(); return vai('passa'); }
      const pt = x.v.map(w => C.punti(x.q, w, x)); x.r = { v: x.v, pt }; pt.forEach((p, i) => x.p[i] += p); const [t, a] = C.riga(x.q); x.storia.push({ pt, t, a, ok: pt[0] >= 50 }); svela(Math.max(...pt) >= 50); },
    avanti: () => { const x = g(); if (!x.r) return; if (finita(x)) { const l = L(); l.viste = x.usate.slice(-(C.memoria || 60)); if (!molti()) { const k = chiave(), p = C.turni ? x.p[0] : x.p[0]; x.nuovo = p > (l.rec[k] || 0); if (x.nuovo) l.rec[k] = p; } salva(true); suono.festa(); return vai('fine'); }
      x.n++; domanda(); salva(); suono.soffio(900, 0, .16, .05, 1, 2200); if (!C.turni && molti()) return vai('passa'); K.disegna(); }
  };
  function svela(ok) { const x = g(); x.batte = true; salva(); K.disegna(true); delete x.batte; salva(); suono.nota(92, .22, .16, .28, 'sine', 48); suono.soffio(700, .22, .09, .16, .7); if (ok) { suono.nota(587, .38, .2, .08); suono.nota(880, .48, .42, .08); } else { suono.nota(220, .38, .2, .08); suono.nota(165, .5, .4, .08); } C.svelato?.(x.q, x.r); $('.verdetto .b')?.focus({ preventScroll: true }); }

  function avvia(c) { C = c;
    K.avvia({ chiave: C.chiave, lib: { nomi: ['', ''], come: 'solo', giri: 5, modo: C.modi?.[0][0], livello: C.livelli?.[0][0], rec: {}, viste: [], ...C.lib }, viste: V, azioni: { ...A, ...C.azioni }, passi: C.passi,
      segna: () => { const x = g(); return S_passa() ? '' : molti() ? `${x.r && !C.turni ? 'Ecco le risposte' : 'Tocca a ' + nomi()[chi()]}, ${C.turni ? Math.floor(x.n / nomi().length) + 1 : x.n + 1} di ${x.giri}` : C.turni ? (x.p[0] === 1 ? '1 giusta' : x.p[0] + ' giuste') : `${x.n + 1} di ${x.giri}, ${x.p[0]} punti`; },
      dopo: { gioca: f => C.dopo?.(g().q, g().r, g(), f) }, festa: () => molti() || g().nuovo });
    addEventListener('keydown', e => { if (K.S.f !== 'gioca' || !$('#velo').hidden || e.target.closest?.('input,.regolo')) return; if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') return ($('[data-a=avanti]') || $('[data-a=conferma]'))?.click();
      const t = [...document.querySelectorAll('[data-a=rispondi]')], i = e.key === 'ArrowLeft' ? 0 : e.key === 'ArrowRight' && t.length === 2 ? 1 : +e.key - 1; t[i]?.click(); });
  }
  const S_passa = () => K.S.f === 'passa';
  // sceglie a caso evitando le domande già viste; quando sono finite, tra le più lontane nel tempo
  const pesca = (l, id, x) => { const n = l.filter(o => !x.usate.includes(id(o))), m = n.length ? n : [...l].sort((a, c) => x.usate.lastIndexOf(id(a)) - x.usate.lastIndexOf(id(c))).slice(0, Math.ceil(l.length / 2)); return m[caso(m.length)]; };
  return { avvia, bollo, arte, timbro, anno, pesca, get g() { return g(); }, giusta: v => C.giusta(g().q, v) };
})();
