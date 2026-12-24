(() => {
  const { $, $$, esc, suono, b, vai, apri, chiudi, dico, disegna, salva, P, SQ, carriera } = B, S = () => B.S, G = () => B.S.g;
  const buono = p => { const c = carriera(p.i); return c.length >= 4 && c.length <= 14; };
  const mazzi = Object.fromEntries(['facile', 'medio', 'difficile'].map(l => [l, B.diLivello(l).filter(buono).map(p => p.i)]));
  function pesca(l) { const lib = S().lib; let m = mazzi[l].filter(i => !lib.usati.includes(i)); if (!m.length) { lib.usati = lib.usati.filter(i => !mazzi[l].includes(i)); m = mazzi[l]; } const i = B.uno(m); lib.usati.push(i); return i; }
  const delGiorno = () => { const m = B.mischia(mazzi.facile.concat(mazzi.medio.slice(0, 200)), B.semi(7)); return m[(B.giorno() % m.length + m.length) % m.length]; };

  /* palette */
  const pulita = t => t.toUpperCase().replace(/[ÀÁÂÃÄÅ]/g, 'A').replace(/[ÈÉÊË]/g, 'E').replace(/[ÌÍÎÏİ]/g, 'I').replace(/[ÒÓÔÕÖØ]/g, 'O').replace(/[ÙÚÛÜ]/g, 'U');
  const pal = (t, gira, c) => `<span class="pal ${gira ? 'gira' : ''}" aria-hidden="true" ${c ? `style="--c:${c}px"` : ''}>${[...pulita(t)].map((x, k) => `<i data-c="${esc(x)}" style="--k:${k};--n:${3 + k % 4}">${x === ' ' ? '' : x}</i>`).join('')}</span><span class="solo">${esc(t)}</span>`;
  const LET = 'ABCDEFGHILMNOPRSTUVZ0123456789';
  function anima(d = document) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; $$('.gira i', d).forEach((i, k) => { const c = i.textContent, giri = 3 + k % 4; if (!i.dataset.c.trim()) return; for (let n = 0; n < giri; n++) setTimeout(() => i.textContent = n === giri - 1 ? c : B.uno([...LET]), k * 9 + n * 90); }); for (let n = 0; n < 9; n++) suono.soffio(2400 + n * 60, n * .055, .03, .1, 3); }
  const largh = () => Math.min(innerWidth, 560) - 36 - 20 - 46 - 9;
  const milioni = e => e >= 1 ? (e >= 10 ? Math.round(e) : String(e).replace('.', ',')) + (e < 2 && e >= 1 && Math.round(e * 10) === 10 ? ' milione' : ' milioni') : '';
  const riga = (r, gira, cop) => { const n = SQ[r.c].n, c = Math.min(17, Math.floor((largh() / n.length - 1) / .74)); if (cop) return `<li class="riga vuota"><div class="anni">${pal('    ')}${pal('    ')}</div><div class="dove"><div>${pal('            ', 0, 17)}</div></div></li>`;
    const d = [r.p === 1 ? 'in prestito' : r.p === 2 ? 'prestito, poi riscattato' : '', milioni(r.e), r.n ? `${r.n} presenz${r.n > 1 ? 'e' : 'a'}${r.g ? `, ${r.g} gol` : ''}` : ''].filter(Boolean).join(', ');
    return `<li class="riga ${gira ? 'nuova' : ''}"><div class="anni">${pal(String(r.a), gira)}${pal(r.b ? String(r.b) : 'oggi', gira)}</div><div class="dove"><div>${pal(n, gira, c)}</div>${d ? `<small>${d}</small>` : ''}</div></li>`; };

  const viste = {
    home: () => { const g = G(), o = S().lib.oggi, x = B.st('sprint'), y = B.st('riga'); return `<div class="v casa"><h1><svg viewBox="0 0 74 74" aria-hidden="true"><rect width="74" height="74" rx="5" fill="#1d1e20"/><g fill="none" stroke="#ffc915" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="9"/><path d="M33 33 58 58M58 40v18H40"/></g></svg><span>Arrivi e partenze</span></h1>
      <ol class="tab" aria-hidden="true">${[{ a: 1995, b: 2001, c: 'Parma' }, { a: 2001, b: 2018, c: 'Juventus' }, { a: 2018, b: 2019, c: 'Paris Saint-Germain' }].map(r => riga({ ...r, c: SQ.findIndex(s => s.n === r.c), p: 0, e: 0, n: 0 }, true)).join('')}</ol>
      <div class="modi">${g && !g.fine && g.m !== 'sprint' ? `<button data-a="riprendi"><i class="c" style="font-style:normal">0</i><b>Riprendi la partita</b><span>${g.ap} squadre sul tabellone</span></button>` : ''}
      <button data-a="giorno"><i class="c" style="font-style:normal">1</i><b>La carriera del giorno</b><span>${B.oggi()}</span>${o?.g === B.giorno() ? `<em>${o.p ? o.p + ' punti' : 'sfuggito'}</em>` : ''}</button>
      <button data-a="riga"><i class="c" style="font-style:normal">2</i><b>Riga per riga</b><span>Prima indovini, più punti fai</span>${y.g ? `<em>${y.v} su ${y.g}</em>` : ''}</button>
      <button data-a="sprint"><i class="c" style="font-style:normal">3</i><b>Ultima chiamata</b><span>Novanta secondi, quattro nomi</span>${x.r ? `<em>record ${x.r}</em>` : ''}</button>
      <button data-a="due"><i class="c" style="font-style:normal">4</i><b>In due</b><span>Una riga a testa, vince chi lo dice</span></button></div>
      ${B.livelli()}<button class="link" data-a="regole">Come si gioca</button></div>`; },
    prep: () => `<div class="v gara"><h2>In due</h2><p>Stesso tabellone per tutti e due. A ogni turno si gira una riga: chi ha il telefono prova a dire chi è oppure passa. Vince chi arriva prima a tre.</p>${B.campiNomi()}<div class="giu">${b('viaDue', 'Cominciate')}</div></div>`,
    gioca: () => { const g = G(), c = carriera(g.i), nn = B.nomi(); return `<div class="v gara"><div class="capo"><p>${g.m === 'giorno' ? 'La carriera del giorno' : g.m === 'due' ? `${esc(nn[0])} ${g.pt[0]}, ${esc(nn[1])} ${g.pt[1]}` : 'Chi ha fatto questo giro?'}</p>${g.m === 'due' ? '' : `<span>${g.fine ? '' : 'vale ' + vale(g) + ' punti'}</span>`}</div>
      <ol class="tab" tabindex="0" aria-label="Le squadre del calciatore">${c.map((r, k) => k < g.ap ? riga(r, g.gira === k) : '').join('')}${g.ap < c.length ? riga(c[g.ap], 0, true) : ''}</ol>
      <div class="giu">${g.sb.length ? `<p class="sbagli">${g.sb.map(i => `<s>${esc(B.nome(P[i]))}</s>`).join('')}</p>` : ''}${g.m === 'due' ? `<p class="turno t${g.q}">Tocca a ${esc(nn[g.q])}</p>` : ''}${b('dico', 'So chi è')}${b('avanti', g.ap < c.length ? (g.m === 'due' ? 'Passo, gira una riga' : 'Gira un\'altra riga') : g.m === 'due' && g.pass < 1 ? 'Passo' : 'Mi arrendo', 'sec')}</div></div>`; },
    sprint: () => { const g = G(), c = carriera(g.i); return `<div class="v gara"><div class="capo"><p>Indovinati: ${g.n}</p><span class="sec90">${g.t} secondi</span></div><div class="tempo"><i style="transform:scaleX(${g.t / 90})"></i></div><ol class="tab">${c.map(r => riga(r, g.gira)).join('')}</ol><div class="giu scelte">${g.sc.map(i => `<button data-a="scelta" data-v="${i}">${esc(B.nome(P[i]))}</button>`).join('')}</div></div>`; },
    fine: () => { const g = G(); return `<div class="v gara"><h2>Tempo scaduto</h2><p class="punti">${g.n === 1 ? 'Un calciatore indovinato' : g.n + ' calciatori indovinati'} in novanta secondi.${g.rec ? ' È il tuo nuovo record.' : ` Il record è ${B.st('sprint').r}.`}</p>${g.persi.length ? `<p>Ti sono sfuggiti: ${g.persi.map(i => esc(B.nome(P[i]))).join(', ')}.</p>` : ''}<div class="giu">${b('sprint', 'Ancora')}${b('_fine', 'Torna all\'inizio', 'sec')}</div></div>`; }
  };
  const vale = g => Math.max(1, Math.round(10 * (1 - (g.ap - 2) / Math.max(3, carriera(g.i).length)))- g.sb.length);
  const nuovo = (m, i, x) => ({ m, i, ap: 2, sb: [], gira: -1, q: 0, pt: [0, 0], pass: 0, f: 'gioca', ...x });
  const parti = (m, i, x) => { S().g = nuovo(m, i, x); S().g.gira = 1; vai('gioca'); salva(true); };

  function gira() { const g = G(), c = carriera(g.i); if (g.ap < c.length) { g.gira = g.ap; g.ap++; salva(); disegna(true); $('.v').classList.remove('fermo'); $('.v').style.animation = 'none'; const t = $('.tab'); t.scrollTop = t.scrollHeight; anima(); g.gira = -1; return true; } return false; }
  function risposta(p) {
    const g = G(), nn = B.nomi();
    if (p.i === g.i || stessa(p.i, g.i)) { suono.bene(); if (g.m === 'due') { g.pt[g.q]++; return fineGiro(g.q); } return fine(true); }
    g.sb.push(p.i); suono.male(); dico(`Non è ${B.nome(p)}`);
    if (g.m === 'due') { g.q = 1 - g.q; g.pass = 0; if (!gira()) { if (g.sb.length > 5) return fineGiro(-1); disegna(true); } return; }
    if (!gira()) { if (g.sb.length > 4) return fine(false); disegna(true); }
  }
  const stessa = (i, j) => DATI.carriere_[i] === DATI.carriere_[j];
  function fine(ok) { const g = G(), p = P[g.i], v = ok ? vale(g) : 0; g.fine = true; if (g.m === 'giorno') S().lib.oggi = { g: B.giorno(), p: v }; const rec = B.segna(g.m === 'giorno' ? 'giorno' : 'riga', ok, v); g.ap = 99; salva(true); disegna(true); if (ok) suono.folla();
    apri(`<div class="esito"><h2>${ok ? (v > 7 ? 'Al volo' : v > 4 ? 'Preso' : 'Preso, sul filo') : 'Era lui'}</h2>${targa(p)}<p>${ok ? `${v} punti${rec ? ', il tuo massimo' : ''}. ` : ''}${chi(p)}</p>${b('ancora', g.m === 'giorno' ? 'Gioca riga per riga' : 'Un altro')}<div class="due">${b('chiudi', 'Rivedi il tabellone', 'sec')}${b('_fine', 'Torna all\'inizio', 'sec')}</div></div>`); anima($('.nomefin')); }
  const targa = p => { const n = B.nome(p).replace(/ \(.*/, ''); return `<div class="nomefin">${pal(n, true, Math.min(24, Math.floor((Math.min(innerWidth, 560) - 62) / n.length / .8)))}</div>`; };
  const chi = p => `${B.RUOLI[p.ru][0]}, ${B.NZ[p.nz].n}, nato nel ${p.y}.`;
  function fineGiro(q) { const g = G(), p = P[g.i], nn = B.nomi(), v = g.pt.findIndex(x => x >= 3); g.ap = 99; g.fine = v >= 0; salva(); disegna(true); if (q >= 0) suono.folla();
    apri(`<div class="esito"><h2>${v >= 0 ? `Vince ${esc(nn[v])}` : q >= 0 ? `Punto a ${esc(nn[q])}` : 'Nessuno dei due'}</h2>${targa(p)}<p>${chi(p)} Siete ${g.pt[0]} a ${g.pt[1]}.</p>${v >= 0 ? b('viaDue', 'Rivincita') + b('_fine', 'Torna all\'inizio', 'sec') : b('altroGiro', 'Prossimo calciatore')}</div>`); anima($('.nomefin')); }

  /* novanta secondi, quattro nomi */
  let orol = 0; const ferma = () => { clearInterval(orol); orol = 0; };
  function domanda() { const g = G(), l = S().lib.liv; g.i = pesca(l); const p = P[g.i], [a, z] = B.livello(l), rep = B.RUOLI[p.ru][2], sim = P.slice(a, z).filter(x => x.i !== p.i && Math.abs(x.y - p.y) < 6 && B.RUOLI[x.ru][2] === rep).map(x => [x.cl.filter(c => p.cl.includes(c)).length + Math.random() * 1.5 + (x.nz === p.nz ? .7 : 0), x.i]).sort((x, y) => y[0] - x[0]); g.sc = B.mischia([g.i, ...sim.slice(0, 3).map(x => x[1])]); g.gira = false; }
  function batti() { const g = G(); if (!g || g.m !== 'sprint' || S().f !== 'sprint') return ferma(); if (document.hidden || !$('#velo').hidden) return; g.t--; $('.sec90').textContent = g.t + ' secondi'; $('.tempo i').style.transform = `scaleX(${g.t / 90})`; if (g.t < 6) suono.tocco(); if (g.t <= 0) { ferma(); g.rec = B.segna('sprint', g.n > 0, g.n); g.fine = true; suono.fischio(); vai('fine'); } }

  DATI.carriere_ = DATI.carriere.split('\n');
  const F = h => `<svg viewBox="0 0 320 168"><rect width="320" height="168" rx="4" fill="#26282b"/>${h}</svg>`, pp = (x, y, t, s = 22, c = '#f6f3e6') => [...t].map((l, k) => l === ' ' ? '' : `<rect x="${x + k * s * .86}" y="${y}" width="${s * .8}" height="${s * 1.4}" rx="2" fill="#3d4045"/><path d="M${x + k * s * .86} ${y + s * .7}h${s * .8}" stroke="#17181a" stroke-width="1.500"/><text x="${x + k * s * .86 + s * .4}" y="${y + s * 1.05}" text-anchor="middle" font-family="B612 Mono,monospace" font-weight="700" font-size="${s}" fill="${c}">${l}</text>`).join('');
  B.avvia({
    chiave: 'arrivi', lib: { usati: [], oggi: null }, viste, ferma, riprende: g => g.m !== 'sprint',
    dopo: { home: fermo => fermo || anima(), gioca: fermo => { if (!G()) return vai('home'); if (!fermo) { anima(); G().gira = -1; } }, sprint: () => { if (!orol) orol = setInterval(batti, 1000); } },
    regole: [
      [F(pp(18, 18, '1995', 15, '#ffc915') + pp(84, 16, 'PARMA') + pp(18, 66, '2001', 15, '#ffc915') + pp(84, 64, 'JUVENTUS') + pp(18, 114, '2018', 15, '#ffc915') + pp(84, 112, 'PARIS S G')), 'Un viaggio senza nome', 'Il tabellone mostra le squadre di un calciatore, con gli anni di arrivo e di partenza. Il nome lo devi mettere tu.'],
      [F(pp(18, 18, 'ROMA') + `<path d="M18 66h284M18 114h284" stroke="#3d4045" stroke-width="30"/><g fill="#ffc915"><path d="M250 24h52v24h-52zM274 72h28v24h-28zM290 120h12v24h-12z"/></g>`), 'Meno righe, più punti', 'Si parte con due squadre. Se non ti basta, gira un\'altra riga: aiuta, ma toglie punti. Anche una risposta sbagliata ne fa girare una.'],
      [F(`<rect x="22" y="22" width="130" height="28" rx="3" fill="#fff"/><rect x="22" y="58" width="130" height="28" rx="3" fill="#0c7a43"/><rect x="22" y="94" width="130" height="28" rx="3" fill="#fff"/><path d="m140 66-7 9-5-5" stroke="#fff" stroke-width="4" fill="none"/><circle cx="238" cy="80" r="50" fill="#ffc915"/><path d="M238 48v32l22 16" fill="none" stroke="#26282b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`), 'Di corsa o in due', 'In Ultima chiamata vedi tutta la carriera e quattro nomi: quanti ne prendi in novanta secondi? In due girate una riga a testa.']
    ],
    azioni: {
      giorno: () => B.prima(() => S().lib.oggi?.g === B.giorno() ? dico('Quella di oggi l\'hai già giocata. Domani ce n\'è un\'altra') : parti('giorno', delGiorno())), riga: () => B.prima(() => parti('riga', pesca(S().lib.liv))), due: () => B.prima(() => vai('prep')),
      viaDue: () => { chiudi(); parti('due', pesca(S().lib.liv)); }, altroGiro: () => { const g = G(); chiudi(); parti('due', pesca(S().lib.liv), { pt: g.pt, q: 1 - (g.primo || 0), primo: 1 - (g.primo || 0) }); },
      sprint: () => B.prima(() => { S().g = { m: 'sprint', t: 90, n: 0, persi: [], f: 'sprint' }; domanda(); vai('sprint'); }),
      scelta: (v, _, x) => { const g = G(); if (g.blocco) return; g.blocco = true; const ok = +v === g.i; x.classList.add(ok ? 'ok' : 'ko'); if (ok) { g.n++; suono.bene(); } else { g.persi.push(g.i); $$('.scelte button').find(z => +z.dataset.v === g.i).classList.add('ok'); suono.male(); g.t = Math.max(1, g.t - 3); } setTimeout(() => { g.blocco = false; if (G() !== g || S().f !== 'sprint') return; domanda(); disegna(true); $('.tab').scrollTop = 0; }, ok ? 380 : 950); },
      dico: () => { const g = G(); if (g.fine) return; B.cerca({ titolo: g.m === 'due' ? `${esc(B.nomi()[g.q])}, chi è?` : 'Chi è?', usati: new Set(g.sb), scegli: risposta }); },
      avanti: () => { const g = G(); if (g.fine || g.ap === 99) return; if (g.m === 'due') { g.q = 1 - g.q; if (!gira()) { g.pass++; if (g.pass > 1) return fineGiro(-1); disegna(true); } else g.pass = 0; return; } if (!gira()) fine(false); },
      ancora: () => { chiudi(); parti('riga', pesca(S().lib.liv)); }, _fine: () => { chiudi(); S().g = null; vai('home'); }
    }
  });
})();
