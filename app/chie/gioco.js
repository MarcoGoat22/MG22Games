(() => {
  const { $, $$, esc, suono, b, vai, apri, chiudi, dico, disegna, salva, P, SQ, NZ, RUOLI, stagioni, magliaDi } = B, S = () => B.S, G = () => B.S.g, PROVE = 8;
  function pesca(l, ok = () => true) { const lib = S().lib, t = B.diLivello(l).filter(ok).map(p => p.i); let m = t.filter(i => !lib.usati.includes(i)); if (!m.length) { lib.usati = lib.usati.filter(i => !t.includes(i)); m = t; } const i = B.uno(m); lib.usati.push(i); return i; }
  const delGiorno = () => { const m = B.mischia(P.slice(0, 380), B.semi(3)); return m[(B.giorno() % m.length + m.length) % m.length].i; };
  const PIEDE = { d: 'destro', s: 'sinistro', e: 'tutti e due' }, sigla = p => RUOLI[p.ru][1];
  // periodi con una squadra: [{ c, a, b }] in ordine di anno, solo con presenze vere
  const periodi = i => Object.entries(stagioni(i)).flatMap(([c, d]) => { const y = Object.keys(d).map(Number).filter(y => d[y] > 0).sort(), o = []; for (const x of y) { const u = o.at(-1); if (u && x - u.b <= 1) u.b = x; else o.push({ c: +c, a: x, b: x }); } return o; }).map(x => ({ c: x.c, a: x.a, b: x.b + 1, n: x.b - x.a + 1 })).sort((x, y) => x.a - y.a).map((x, k, l) => l[k + 1] && l[k + 1].a > x.a && l[k + 1].a < x.b ? { ...x, b: l[k + 1].a } : x);
  const breve = n => n.length > 9 ? n.split(' ').map((w, i, a) => i < a.length - 1 && w.length > 3 ? w[0] + '.' : w).join(' ') : n;

  /* faccia misteriosa e campo piccolo, a penna */
  const volto = '<svg class="volto" viewBox="0 0 150 150" fill="none" stroke="#1b3a8c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M44 62c-3 40 12 62 32 62s34-24 31-62"/><path d="M42 66c-8-34 12-50 34-49 24 0 38 16 32 48-6-6-10-14-11-20-14 6-34 6-42 1-3 8-7 14-13 20Z" fill="#1b3a8c"/><path d="M44 74c-8-2-9 14 2 16M107 74c8-2 9 14-2 16M60 122c-2 10-24 12-38 22M91 122c2 10 24 12 38 22"/><path d="M67 76c1-9 19-10 19 1 0 9-10 8-10 18" stroke="#cf2e2e" stroke-width="6"/><circle cx="76" cy="107" r="3.500" fill="#cf2e2e" stroke="#cf2e2e"/></svg>';
  const POS = { GK: [50, 90], RB: [85, 70], LB: [15, 70], CB: [50, 73], DM: [50, 58], CM: [50, 49], RM: [86, 46], LM: [14, 46], AM: [50, 34], RW: [83, 24], LW: [17, 24], SS: [50, 24], CF: [50, 13] };
  const mini = ru => { const [x, y] = POS[ru], X = 6 + x * 1.08, Y = 6 + y * 1.6; return `<svg class="mini" viewBox="0 0 120 172" fill="none" stroke="#1b3a8c" stroke-width="2.500" stroke-linejoin="round" role="img" aria-label="${RUOLI[ru][0]}"><path d="M6 7 114 5l1 161-109 1Z" fill="#fff"/><path d="M6 86h108M34 6v24h53V5M34 167v-24h53v24M48 6v9h25V5M48 167v-9h25v9"/><circle cx="60" cy="86" r="15"/><path d="m${X - 10} ${Y - 10} 20 20m0-20-20 20" stroke="#cf2e2e" stroke-width="6" stroke-linecap="round"/></svg>`; };

  /* confronto */
  function confronta(p, t) {
    const com = p.cl.filter(c => t.cl.includes(c)), d = t.y - p.y;
    return { com, c: [
      [p.nz === t.nz ? 'si' : NZ[p.nz].c === NZ[t.nz].c ? 'quasi' : '', `<span class="ban" role="img" aria-label="${NZ[p.nz].n}">${B.bandiera(p.nz)}</span>`],
      [p.ru === t.ru ? 'si' : RUOLI[p.ru][2] === RUOLI[t.ru][2] ? 'quasi' : '', sigla(p)],
      [!d ? 'si' : Math.abs(d) < 3 ? 'quasi' : '', `${p.y}${d ? `<small>${d > 0 ? 'dopo' : 'prima'}</small>` : ''}`],
      [p.u === t.u ? 'si' : t.cl.includes(p.u) ? 'quasi' : '', SQ[p.u].m ? magliaDi(p.u) + `<span class="solo">${SQ[p.u].n}</span>` : `<small>${SQ[p.u].n.split(' ')[0].slice(0, 7)}</small>`],
      [p.piede === t.piede ? 'si' : '', p.piede === 'e' ? 'due' : p.piede === 's' ? 'sin' : p.piede === 'd' ? 'des' : '?']] };
  }
  const provaH = (i, g, nuova) => { const p = P[i.p], x = confronta(p, P[g.i]); return `<li class="prova ${nuova ? 'nuova' : ''}"><p><span class="${i.q !== undefined ? 't' + i.q : ''}">${esc(B.nome(p))}</span></p><div class="cas">${x.c.map(([c, h], k) => `<div class="${c}" style="--k:${k}">${h}</div>`).join('')}</div>${x.com.length ? `<p class="com">In comune: ${x.com.slice(0, 4).map(c => `<mark>${SQ[c].n}</mark>`).join(' ')}</p>` : ''}</li>`; };

  /* identikit: gli indizi, dal più vago al più preciso */
  function indizi(i) {
    const p = P[i], pe = periodi(i), un = [...pe].sort((x, y) => x.n - y.n || (SQ[x.c].m ? 1 : 0) - (SQ[y.c].m ? 1 : 0)), sm = P.slice(0, 700).filter(x => x.i !== i).map(x => [B.insieme(i, x.i).reduce((s, z) => s + z.q, 0), x]).filter(x => x[0] > 1).sort((x, y) => y[0] - x[0]);
    const dir = x => `Nel ${SQ[x.c].n}`, per = x => `${SQ[x.c].n}, ${x.b - x.a > 1 ? `dal ${x.a} al ${x.b}` : `stagione ${x.a}-${String(x.b).slice(2)}`}`;
    const o = [`Fa ${RUOLI[p.ru][2] === 0 ? 'il portiere' : 'il ruolo di ' + RUOLI[p.ru][0].toLowerCase()}`, `È nato nel ${p.y}${p.piede ? `, piede ${p.piede === 'e' ? 'destro e sinistro' : PIEDE[p.piede]}` : ''}`, `Nazione: ${NZ[p.nz].n} ${B.bandiera(p.nz)}`, `Ha giocato in ${p.cl.length} ${p.cl.length > 1 ? 'squadre' : 'squadra'} da professionista`];
    un.slice(0, 2).forEach(x => o.push(per(x))); if (sm[4]) o.push(`Ha giocato con ${B.nome(sm[4][1])}`); const u = un.slice(2); if (u.length > 1) o.push(per(u[0])); if (sm[0]) o.push(`Ha giocato tanto con ${B.nome(sm[0][1])}`); if (u.length) o.push(per(u.at(-1)));
    const w = B.nome(p).replace(/ \(.*/, '').split(' '); o.push(`Iniziali: ${w.map(x => x[0].toUpperCase() + '.').join(' ')}`); return o;
  }
  const valeI = g => Math.max(1, 11 - g.n - g.sb.length);

  /* ti ricordi di lui: ruolo, squadra e anni. Va bene chiunque corrisponda davvero */
  function ricordo(l) { for (let k = 0; k < 60; k++) { const i = pesca(l, p => p.cl.length), pe = periodi(i).filter(x => x.n > 1 && SQ[x.c].m); if (pe.length) { const noto = l === 'facile' ? pe.sort((x, y) => y.n - x.n).slice(0, 2) : pe; return { i, ...B.uno(noto) }; } } }
  function combacia(p, r) { const t = P[r.i]; if (p.i === r.i) return true; if (p.ru !== t.ru || p.nz !== t.nz || !p.cl.includes(r.c)) return false; const d = stagioni(p.i)[r.c] || {}, y = []; for (let k = r.a; k < r.b; k++) y.push(k); return y.filter(k => d[k] > 1).length >= Math.max(1, y.length - 1); }

  const viste = {
    home: () => { const g = G(), l = S().lib, o = l.oggi, c = B.st('confronto'), n = B.st('identikit'), r = B.st('ricordi'); return `<div class="v casa">${volto}<h1>E questo chi è?</h1><p>Sul taccuino c'è un calciatore senza nome. Trovalo.</p><div class="modi">${g && !g.fine ? `<button class="primo" data-a="riprendi"><b>Riprendi la partita</b><span>${{ confronto: 'Confronto', giorno: 'Mistero del giorno', due: 'In due', identikit: 'Identikit', ricordi: 'Ti ricordi di lui?' }[g.m]}</span></button>` : ''}
      <button class="${g && !g.fine ? '' : 'primo'}" data-a="giorno"><b>Il mistero del giorno</b><span>${B.oggi()}</span>${o?.g === B.giorno() ? `<em>${o.p ? 'in ' + o.p : 'sfuggito'}</em>` : ''}</button>
      <button data-a="confronto"><b>Confronto</b><span>Otto nomi per avvicinarti</span>${c.g ? `<em>${c.v} su ${c.g}</em>` : ''}</button>
      <button data-a="identikit"><b>Identikit</b><span>Un indizio alla volta</span>${n.g ? `<em>${n.v} su ${n.g}</em>` : ''}</button>
      <button data-a="ricordi"><b>Ti ricordi di lui?</b><span>Ruolo, squadra, anni: chi era?</span>${r.r ? `<em>record ${r.r}</em>` : ''}</button>
      <button data-a="due"><b>In due</b><span>Un nome a testa, lo stesso mistero</span></button></div>${B.livelli()}<button class="link" data-a="regole">Come si gioca</button></div>`; },
    prep: () => `<div class="v gara"><h2>In due</h2><p>Il calciatore misterioso è uno solo. Dite un nome a testa e guardate che cosa ha in comune con lui. Vince chi lo trova.</p>${B.campiNomi()}<div class="giu">${b('viaDue', 'Cominciate')}</div></div>`,
    confronto: () => { const g = G(), nn = B.nomi(), mx = g.m === 'due' ? 12 : PROVE; return `<div class="v gara"><div class="capo"><p>${g.m === 'giorno' ? 'Il mistero del giorno' : g.m === 'due' ? 'In due' : 'Chi è?'}</p><span>${g.pr.length} nomi su ${mx}</span></div><div class="teste"><span>Nazione</span><span>Ruolo</span><span>Nato nel</span><span>${'Squadra'}</span><span>Piede</span></div>
      ${g.pr.length ? `<ol class="prove">${[...g.pr].reverse().map((x, k) => provaH(x, g, k === 0 && g.nuova)).join('')}</ol>` : `<p>Comincia con un calciatore qualsiasi. Verde vuol dire uguale, giallo vuol dire vicino. Sotto l'anno c'è scritto se il misterioso è nato prima o dopo. La squadra è quella di oggi, o l'ultima per chi ha smesso.</p>`}
      <div class="giu" style="position:sticky;bottom:0">${g.fine ? b('risultato', 'Vedi chi era') : `${g.m === 'due' ? `<p class="turno t${g.q}">Tocca a ${esc(nn[g.q])}</p>` : ''}${b('nome', 'Di\' un nome')}${g.pr.length > 2 && g.m !== 'due' ? b('resa', 'Mi arrendo', 'sec') : ''}`}</div></div>`; },
    identikit: () => { const g = G(), l = indizi(g.i); return `<div class="v gara"><div class="capo"><p>Identikit</p><span>${g.fine ? '' : 'vale ' + valeI(g) + (valeI(g) > 1 ? ' punti' : ' punto')}</span></div><div class="scheda">${mini(P[g.i].ru)}<ol class="indizi">${l.slice(0, g.n).map((t, k) => `<li class="${k === g.n - 1 && g.nuova ? 'nuovo' : ''}"><span>${esc(t)}</span></li>`).join('')}</ol></div>${g.sb.length ? `<p class="sbagli">${g.sb.map(i => `<s>${esc(B.nome(P[i]))}</s>`).join('')}</p>` : ''}
      <div class="giu">${g.fine ? b('risultato', 'Vedi chi era') : b('nome', 'So chi è') + b('altro', g.n < l.length ? 'Un altro indizio' : 'Mi arrendo', 'sec')}</div></div>`; },
    ricordi: () => { const g = G(), r = g.r, p = P[r.i]; return `<div class="v gara"><div class="capo"><p>Ti ricordi di lui?</p><span>${g.es.length + 1} di 10</span></div><div class="tacche">${Array.from({ length: 10 }, (_, k) => `<i class="${g.es[k] === 1 ? 's' : g.es[k] === 0 ? 'n' : ''}"></i>`).join('')}</div><div class="ricordo">${magliaDi(r.c)}<b>${RUOLI[p.ru][0]}</b><p>${SQ[r.c].n}, dal ${r.a} al ${r.b}</p><p>${NZ[p.nz].n} ${B.bandiera(p.nz)}</p>${g.aiuto ? `<p>Iniziali: ${B.nome(p).replace(/ \(.*/, '').split(' ').map(x => x[0].toUpperCase() + '.').join(' ')}</p>` : ''}</div>
      <div class="giu">${b('nome', 'Mi ricordo')}<div class="due">${b('iniziali', 'Le iniziali', 'sec', '', g.aiuto)}${b('salta', 'Non mi viene', 'sec')}</div></div></div>`; },
    fine: () => { const g = G(), n = g.es.reduce((a, x) => a + x, 0); return `<div class="v gara"><h2>${n > 8 ? 'Una memoria di ferro' : n > 5 ? 'Te li ricordi bene' : n > 2 ? 'Qualcuno è rimasto' : 'Serve un ripasso'}: ${n} su 10</h2><ol class="indizi">${g.l.map((r, k) => `<li style="color:${g.es[k] ? '#0c6b3d' : 'var(--rosso)'}"><b>${esc(B.nome(P[r.i]))}</b>, ${SQ[r.c].n} ${r.a}-${r.b}</li>`).join('')}</ol><div class="giu">${b('ricordi', 'Altri dieci')}${b('_fine', 'Torna all\'inizio', 'sec')}</div></div>`; }
  };
  const parti = (m, x) => { S().g = { m, i: 0, pr: [], sb: [], n: 2, q: 0, nuova: true, f: { identikit: 'identikit', ricordi: 'ricordi' }[m] || 'confronto', ...x }; salva(true); vai(S().g.f); };
  function nome(p) {
    const g = G(); if (g.m === 'ricordi') { const ok = combacia(p, g.r), l = p.i !== g.r.i && ok; if (ok) { suono.bene(); esitoR(1, l ? `Vale: anche ${B.nome(p)} corrisponde` : 'È lui'); } else { suono.male(); dico(`Non è ${B.nome(p)}`); $('.ricordo').classList.remove('no'); void $('.ricordo').offsetWidth; $('.ricordo').classList.add('no'); } return; }
    if (g.m === 'identikit') { if (p.i === g.i) return fine(true); g.sb.push(p.i); suono.male(); dico(`Non è ${B.nome(p)}`); if (g.n < indizi(g.i).length) { g.n++; g.nuova = true; } else if (g.sb.length > 5) return fine(false); salva(); disegna(true); return moto(); }
    g.pr.push({ p: p.i, ...(g.m === 'due' ? { q: g.q } : {}) }); g.nuova = true; salva(); disegna(true); moto(); $('.v').scrollTop = 0;
    for (let k = 0; k < 5; k++) suono.soffio(1800 + k * 120, k * .085, .05, .09, 2);
    if (p.i === g.i) { g.fine = true; return setTimeout(() => G() === g && fine(true), 900); } if (g.pr.length >= (g.m === 'due' ? 12 : PROVE)) { g.fine = true; return setTimeout(() => G() === g && fine(false), 1100); }
    if (g.m === 'due') { g.q = 1 - g.q; salva(); setTimeout(() => { if (G() === g && S().f === 'confronto' && !$('#cerca')) { g.nuova = false; disegna(true); } }, 900); }
  }
  const moto = () => { const v = $('.v'); v.classList.remove('fermo'); v.style.animation = 'none'; G().nuova = false; };
  function fine(ok) { const g = G(), m = g.m; g.fine = true; g.ok = ok; const v = m === 'identikit' ? (ok ? valeI(g) : 0) : ok ? 9 - g.pr.length : 0; g.v = v; if (m === 'giorno') S().lib.oggi = { g: B.giorno(), p: ok ? g.pr.length : 0 }; if (m !== 'due') B.segna(m, ok, v); if (ok) suono.folla(); else suono.male(); salva(true); disegna(true); risultato(); }
  function risultato() { const g = G(), p = P[g.i], nn = B.nomi(); apri(`<div class="esito"><h2>${g.m === 'due' ? (g.ok ? `L'ha trovato ${esc(nn[g.pr.at(-1).q])}` : 'Nessuno dei due') : g.ok ? (g.m === 'identikit' ? `Preso: ${g.v} punt${g.v > 1 ? 'i' : 'o'}` : `Preso al nome numero ${g.pr.length}`) : 'Era lui'}</h2><div class="chi">${magliaDi(B.principale(p))}<div><p class="nome">${esc(B.nome(p))}</p><p>${RUOLI[p.ru][0]}, ${NZ[p.nz].n}, ${p.y}</p></div></div><p>${periodi(p.i).slice(-7).map(x => `${SQ[x.c].n} ${x.a}-${x.b}`).join(', ')}.</p>${b(g.m === 'due' ? 'viaDue' : g.m === 'giorno' ? 'confronto' : g.m, g.m === 'due' ? 'Rivincita' : 'Un altro')}<div class="due">${b('chiudi', 'Rivedi', 'sec')}${b('_fine', 'Torna all\'inizio', 'sec')}</div></div>`); }
  function esitoR(ok, t) { const g = G(), r = g.r; g.es.push(ok); g.l.push(r); if (ok) dico(t); salva(); const poi = () => { if (g.es.length > 9) { g.fine = true; B.segna('ricordi', g.es.reduce((a, x) => a + x, 0) > 5, g.es.reduce((a, x) => a + x, 0)); suono.folla(); return vai('fine'); } g.r = ricordo(S().lib.liv); g.aiuto = false; salva(true); disegna(); }; if (ok) setTimeout(() => G() === g && poi(), 900); else { g.poi = poi; apri(`<div class="esito"><h2>Era lui</h2><div class="chi">${magliaDi(r.c)}<div><p class="nome">${esc(B.nome(P[r.i]))}</p><p>${SQ[r.c].n}, ${r.a}-${r.b}</p></div></div>${b('avantiR', 'Avanti')}</div>`); suono.male(); } }

  const Fi = h => `<svg viewBox="0 0 320 160"><rect x="1" y="1" width="318" height="158" rx="10" fill="#f4f8fb" stroke="#cfe0ec" stroke-width="2"/><path d="${[22, 44, 66, 88, 110, 132].map(y => `M2 ${y}h316`).join('')}${Array.from({ length: 14 }, (_, k) => `M${(k + 1) * 22} 2v156`).join('')}" stroke="#cfe0ec"/>${h}</svg>`, cf = (x, y, c, t) => `<rect x="${x}" y="${y}" width="54" height="42" rx="8" fill="${c}" stroke="#1b3a8c" stroke-width="2.500"/><text x="${x + 27}" y="${y + 28}" text-anchor="middle" font-size="19" font-weight="700" fill="#1b3a8c">${t}</text>`;
  const V = '#a5e887', Y = '#ffe45c', W = '#fff';
  B.avvia({
    chiave: 'chie', lib: { usati: [], oggi: null }, viste,
    dopo: { confronto: () => G() || vai('home'), identikit: () => G() || vai('home'), ricordi: () => { const g = G(); if (!g) return vai('home'); if (g.es.length && !g.poi && g.l.at(-1) === g.r) vai('home'); } },
    regole: [
      [Fi(cf(12, 24, W, 'FRA') + cf(72, 24, Y, 'MED') + cf(132, 24, Y, '1978') + cf(192, 24, W, 'DES') + cf(252, 24, V, 'MIL') + cf(12, 90, V, 'ITA') + cf(72, 90, V, 'CC') + cf(132, 90, V, '1979') + cf(192, 90, V, 'DES') + cf(252, 90, V, 'MIL')), 'Dimmi un nome', 'Scegli un calciatore: il taccuino lo confronta con quello misterioso. Verde è uguale, giallo è vicino, bianco è sbagliato. Hai otto nomi.'],
      [Fi(`<g transform="translate(26 8) scale(.84)">${mini('LB').replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/^/, '<g fill="none" stroke="#1b3a8c" stroke-width="2.500">')}</g></g><g stroke="#1b3a8c" stroke-width="5" stroke-linecap="round"><path d="M160 40h120M160 74h90"/><path d="M160 108h108" stroke="#ffe45c" stroke-width="20"/><path d="M160 108h108"/></g>`), 'Oppure un indizio alla volta', 'Nell\'Identikit parti dal ruolo e dall\'età. Ogni indizio in più toglie un punto, e così ogni nome sbagliato.'],
      [Fi(`<g transform="translate(34 14) scale(1.300)">${B.maglia('s', '5b2a86', 'fff').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><g font-weight="700" fill="#1b3a8c" font-size="21"><text x="184" y="58">Ala destra</text><text x="184" y="90">1998-2002</text><text x="184" y="124" fill="#cf2e2e">chi era?</text></g>`), 'Te lo ricordi?', 'Ti danno ruolo, squadra e anni: il nome lo metti tu. Se in quella squadra ce n\'era un altro uguale, vale anche lui.']
    ],
    azioni: {
      giorno: () => B.prima(() => S().lib.oggi?.g === B.giorno() ? dico('Quello di oggi l\'hai già visto. Domani ce n\'è un altro') : parti('giorno', { i: delGiorno() })), confronto: () => B.prima(() => { chiudi(); parti('confronto', { i: pesca(S().lib.liv) }); }), identikit: () => B.prima(() => { chiudi(); parti('identikit', { i: pesca(S().lib.liv, p => periodi(p.i).length > 1) }); }),
      ricordi: () => B.prima(() => parti('ricordi', { r: ricordo(S().lib.liv), es: [], l: [] })), due: () => B.prima(() => vai('prep')), viaDue: () => { chiudi(); parti('due', { i: pesca(S().lib.liv) }); },
      nome: () => { const g = G(); if (g.fine) return; B.cerca({ titolo: g.m === 'due' ? `${esc(B.nomi()[g.q])}, chi dici?` : g.m === 'confronto' || g.m === 'giorno' ? 'Con chi lo confronti?' : 'Chi è?', usati: new Set([...g.pr.map(x => x.p), ...g.sb]), scegli: nome }); },
      altro: () => { const g = G(); if (g.fine) return; if (g.n >= indizi(g.i).length) return fine(false); g.n++; g.nuova = true; suono.soffio(2600, 0, .16, .08, 2, 1400); salva(); disegna(true); moto(); }, resa: () => fine(false), risultato,
      iniziali: () => { G().aiuto = true; salva(); disegna(true); }, salta: () => { const g = G(); if (g.poi) return; esitoR(0); }, avantiR: () => { const g = G(), f = g.poi; delete g.poi; chiudi(); f?.(); }, _fine: () => { chiudi(); S().g = null; vai('home'); }
    }
  });
})();
