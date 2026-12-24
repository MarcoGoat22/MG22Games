(() => {
  const { $, $$, esc, suono, b, vai, apri, chiudi, dico, disegna, salva, P, SQ, NZ, magliaDi } = B, S = () => B.S, G = () => B.S.g;
  const id = n => SQ.findIndex(s => s.n === n);
  const SQF = 'Juventus|Inter|Milan|Roma|Napoli|Lazio|Fiorentina|Real Madrid|Barcellona|Manchester United|Chelsea|Paris Saint-Germain|Bayern Monaco|Arsenal|Liverpool|Manchester City|Atalanta|Torino|Atlético Madrid'.split('|').map(id), SQM = SQF.concat('Parma|Genoa|Sampdoria|Udinese|Bologna|Cagliari|Palermo|Verona|Tottenham|Siviglia|Valencia|Monaco|Marsiglia|Borussia Dortmund|Ajax|Porto|Benfica|Villarreal|Galatasaray|Sassuolo'.split('|').map(id)), SQD = SQM.concat('Lecce|Empoli|Brescia|Pescara|Chievo|Siena|Bari|Everton|Aston Villa|West Ham|Newcastle|Lione|Bayer Leverkusen|Betis|Espanyol|PSV Eindhoven|Sporting Lisbona|Fenerbahçe|Reggina|Catania|Cesena|Salernitana'.split('|').map(id));
  const NZF = 'IT FR ES BR AR DE EN PT NL'.split(' '), NZD = NZF.concat('BE HR UY RS DK SE CH PL CO SN CI NG MA CL GH CM'.split(' '));
  const va = (p, k) => k[0] === 'n' ? p.nz === k.slice(1) : p.cl.includes(+k.slice(1));
  const chi = (r, c, m = 5000) => P.filter(p => p.i < m && va(p, r) && va(p, c));
  /* una porta: tre squadre a sinistra, sopra squadre e nazioni; ogni riquadro deve avere abbastanza risposte note */
  function porta(l, r = Math.random) {
    const [S0, N0, min, fino] = l === 'facile' ? [SQF, NZF, 4, 700] : l === 'medio' ? [SQM, NZF, 3, 1200] : [SQD, NZD, 2, 2500];
    for (let k = 0; k < 4000; k++) { const s = B.mischia(S0, r), nn = l === 'difficile' ? [0, 1, 1, 2][r() * 4 | 0] : [1, 1, 2][r() * 3 | 0], ri = s.slice(0, 3).map(x => 's' + x), co = B.mischia([...B.mischia(N0, r).slice(0, nn).map(x => 'n' + x), ...s.slice(3, 6 - nn).map(x => 's' + x)], r); if (co.every(c => ri.every(x => chi(x, c, fino).length >= min))) return { ri, co }; }
  }
  const nomeK = k => k[0] === 'n' ? NZ[k.slice(1)].n : SQ[+k.slice(1)].n;
  const testa = (k, r) => `<div class="t ${r ? 'r' : ''} ${/\S{10}/.test(nomeK(k)) ? 'lungo' : ''}">${k[0] === 'n' ? `<span class="ban" aria-hidden="true">${B.bandiera(k.slice(1))}</span>` : magliaDi(+k.slice(1))}<span>${nomeK(k).replace('Manchester United', 'Man. United').replace('Manchester City', 'Man. City').replace('Paris Saint-Germain', 'Paris S.G.').replace('Borussia Dortmund', 'Dortmund').replace('Bayer Leverkusen', 'Leverkusen').replace('PSV Eindhoven', 'PSV').replace('Sporting Lisbona', 'Sporting')}</span></div>`;
  const PALLA = (c = '#ff7a1a') => `<svg class="pal" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${c}" stroke="#0c2f4a" stroke-width="2.500"/><path d="m20 12 7 5-3 9h-8l-3-9ZM20 12V3M27 17l9-3M24 26l5 8M16 26l-5 8M13 17l-9-3" fill="#0c2f4a" fill-opacity=".9" stroke="#0c2f4a" stroke-width="2"/></svg>`;
  const { corto } = B;
  const cella = (g, k) => { const x = g.c[k], v = g.v?.includes(k); return `<button class="sq ${x ? (x.q !== undefined ? 'p' + x.q : 'pieno') : ''} ${g.ult === k ? 'nuovo' : ''} ${v ? 'vince' : ''} ${!x && g.fine ? 'svelato' : ''}" data-a="cella" data-v="${k}" aria-label="${nomeK(g.ri[k / 3 | 0])} e ${nomeK(g.co[k % 3])}${x ? ': ' + esc(B.nome(P[x.p])) : ''}">${x ? PALLA(x.q === undefined ? '#ff7a1a' : x.q ? '#c9b6ff' : '#fffaf0') + `<span>${esc(corto(P[x.p]))}</span>` : g.fine ? `<span>${esc(corto(chi(g.ri[k / 3 | 0], g.co[k % 3])[0]))}</span>` : ''}</button>`; };
  const portaH = g => `<div class="porta"><span></span>${g.co.map(k => testa(k)).join('')}${g.ri.map((k, i) => testa(k, true).replace('class="t', `style="grid-row:${i + 2}" class="t`)).join('')}<div class="rete">${Array.from({ length: 9 }, (_, k) => cella(g, k)).join('')}</div><div class="terra"></div></div>`;
  const scena = `<svg viewBox="0 0 390 262" aria-hidden="true"><path d="M0 0h390v262H0z" fill="#19b5c9"/><circle cx="58" cy="74" r="34" fill="#ffd84a"/><g fill="#fffaf0"><path d="M224 62c6-16 28-18 35-5 12-7 27 1 26 14h-68c-3-4 1-10 7-9ZM8 142c5-10 20-12 26-3 9-4 19 2 18 11H4c-1-5 1-8 4-8Z"/></g><path d="M0 214h390v48H0z" fill="#7ec843"/><path d="M84 226V104h222v122" fill="none" stroke="#0c2f4a" stroke-width="17"/><path d="M92 112h206v106H92z" fill="#0f96ab"/><path d="${Array.from({ length: 21 }, (_, i) => `M${92 + i * 15 - 106} 218l106-106M${92 + i * 15} 218l-106-106`).join('')}" stroke="#fffaf0" stroke-opacity=".6" stroke-width="1.500" clip-path="url(#rt)"/><clipPath id="rt"><path d="M92 112h206v106H92z"/></clipPath><path d="M161 112v106M229 112v106M92 147h206M92 183h206" stroke="#0c2f4a" stroke-width="2" stroke-dasharray="6 5"/><path d="M84 226V104h222v122" fill="none" stroke="#fff" stroke-width="12"/><path d="M52 254c70-10 140-54 210-114" fill="none" stroke="#fffaf0" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/><g transform="translate(246 108) scale(1.100)">${PALLA().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><path d="M0 252h390" stroke="#fffaf0" stroke-width="5"/></svg>`;

  const viste = {
    home: () => { const g = G(), a = B.st('solo'), c = B.st('portiere'), o = S().lib.oggi, ap = g && !g.fine; return `<div class="v casa"><div class="scena">${scena}</div><h1>Incrocio dei pali</h1><p>Un calciatore per ogni riquadro: deve andare bene sia di lato sia in alto.</p><div class="modi">${ap ? `<button class="primo largo" data-a="riprendi"><b>Riprendi la partita</b><span>${g.c.filter(Boolean).length} riquadri su nove</span></button>` : ''}
      <button class="${ap ? '' : 'primo'}" data-a="giorno"><b>La porta del giorno</b><span>${B.oggi()}</span>${o?.g === B.giorno() ? `<em>${o.p} su 9</em>` : ''}</button><button data-a="solo"><b>Da solo</b><span>Nove tiri, nove riquadri</span>${a.r ? `<em>record ${a.r} su 9</em>` : ''}</button>
      <button data-a="due"><b>Tris in due</b><span>Tre in fila e hai vinto</span></button><button data-a="portiere"><b>Contro il portiere</b><span>Il tris contro il telefono</span>${c.g ? `<em>${c.v} su ${c.g}</em>` : ''}</button></div>${B.livelli()}<button class="link" data-a="regole">Come si gioca</button></div>`; },
    prep: () => `<div class="v due2"><h2>Tris in due</h2><p>Un tiro a testa. Se il calciatore è giusto il riquadro è tuo, se sbagli passa il turno. Vince chi ne mette tre in fila.</p>${B.campiNomi()}<div class="giu">${b('viaDue', 'Calcio d\'inizio')}</div></div>`,
    gioca: () => { const g = G(), nn = nomi(g), n = g.c.filter(Boolean).length; return `<div class="v gara"><div class="capo"><p style="flex:1;text-align:center">${g.m === 'giorno' ? 'La porta del giorno' : g.m === 'solo' ? `${n} su 9` : g.m === 'due' ? `${esc(nn[0])} ${g.pt[0]}, ${esc(nn[1])} ${g.pt[1]}` : 'Contro il portiere'}</p></div>${portaH(g)}
      <div class="giu">${g.tris ? `<p class="turno t${g.q}" role="status">${g.fine ? (g.w >= 0 ? `Tris di ${esc(nn[g.w])}` : 'Pari') : g.m === 'portiere' && g.q ? 'Il portiere ci pensa' : `Tocca a ${esc(nn[g.q])}`}</p>` : `<div class="palloni" role="img" aria-label="Tiri rimasti: ${9 - g.tiri}">${Array.from({ length: 9 }, (_, k) => PALLA().replace('class="pal"', k < g.tiri ? 'class="via"' : '')).join('')}</div>`}${g.fine ? b(g.m === 'due' ? 'viaDue' : g.m === 'giorno' ? 'solo' : g.m, g.m === 'due' ? 'Rivincita' : 'Un\'altra porta') + b('risposte', 'Chi si poteva dire', 'sec') : g.tris ? b('passo', 'Passo il turno', 'sec', '', g.m === 'portiere' && g.q === 1) : b('resa', 'Mi arrendo', 'sec')}</div></div>`; }
  };
  const nomi = g => g.m === 'portiere' ? ['te', 'il portiere'] : B.nomi();
  function parti(m, p, x) { S().g = { m, ...p, c: Array(9).fill(null), tiri: 0, q: 0, pt: [0, 0], tris: m === 'due' || m === 'portiere', w: -1, ult: -1, passi: 0, f: 'gioca', ...x }; suono.fischio(); salva(true); vai('gioca'); }
  const LINEE = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const tris = (c, q) => LINEE.find(l => l.every(k => c[k]?.q === q));
  const usati = g => new Set(g.c.filter(Boolean).map(x => x.p));
  function tira(k, p) {
    const g = G(), r = g.ri[k / 3 | 0], c = g.co[k % 3]; g.tiri++; g.passi = 0;
    if (va(p, r) && va(p, c)) { g.c[k] = { p: p.i, ...(g.tris ? { q: g.q } : {}) }; g.ult = k; suono.soffio(500, 0, .3, .2, .7, 1800); setTimeout(suono.bene, 250); }
    else { suono.nota(140, 0, .3, .16, 'sine', 90); const no = [r, c].filter(x => !va(p, x)).map(nomeK); dico(`Fuori: ${B.nome(p)} non va bene con ${no.join(' e ')}`); }
    dopo(k);
  }
  function dopo(k) {
    const g = G(), pieno = g.c.every(Boolean);
    if (g.tris) { const w = tris(g.c, g.q); if (w) { g.v = w; g.w = g.q; g.pt[g.q]++; g.fine = true; } else if (pieno) g.fine = true; if (!g.fine) g.q = 1 - g.q; if (g.fine && g.m === 'portiere') B.segna('portiere', g.w === 0, 0); }
    else if (pieno || g.tiri >= 9) chiusura();
    salva(); disegna(true); if (g.ult >= 0) { const z = $$('.sq')[g.ult]; z.style.animationDuration = ''; $('.v').classList.remove('fermo'); $('.v').style.animation = 'none'; } else if (k >= 0) $$('.sq')[k]?.classList.add('ko'); g.ult = -1;
    if (g.fine && (g.w >= 0 ? g.m === 'due' || g.w === 0 : pieno)) setTimeout(suono.folla, 500);
    if (!g.fine && g.m === 'portiere' && g.q === 1) setTimeout(() => G() === g && S().f === 'gioca' && !g.fine && g.q === 1 && portiere(), 1300);
  }
  function chiusura() { const g = G(), n = g.c.filter(Boolean).length; g.fine = true; if (g.m === 'giorno') S().lib.oggi = { g: B.giorno(), p: n }; B.segna(g.m, n === 9, n); salva(true); setTimeout(() => G() === g && dico(n === 9 ? 'Porta piena: nove su nove' : `${n} su nove`), 700); }
  function portiere() { // il telefono: chiude il tris, para il tuo, altrimenti sceglie il centro o gli angoli; ogni tanto sbaglia
    const g = G(), l = S().lib.liv, lib = [...Array(9).keys()].filter(k => !g.c[k]), prova = q => lib.find(k => { const c = [...g.c]; c[k] = { q }; return tris(c, q); });
    let k = prova(1) ?? (Math.random() < { facile: .45, medio: .8, difficile: 1 }[l] ? prova(0) : undefined) ?? (l !== 'facile' && lib.includes(4) ? 4 : B.uno(lib.filter(x => x % 2 === 0).length ? lib.filter(x => x % 2 === 0) : lib));
    const u = usati(g), pos = chi(g.ri[k / 3 | 0], g.co[k % 3], 2500).filter(p => !u.has(p.i)); if (!pos.length || Math.random() > { facile: .68, medio: .84, difficile: .95 }[l]) { suono.nota(140, 0, .3, .16, 'sine', 90); dico('Il portiere non trova il nome: tocca a te'); g.q = 0; salva(); return disegna(true); }
    tira(k, B.uno(pos.slice(0, 8)));
  }
  const risposte = () => { const g = G(); apri(`<h2>Chi si poteva dire</h2><div class="risp">${Array.from({ length: 9 }, (_, k) => { const l = chi(g.ri[k / 3 | 0], g.co[k % 3]); return `<p><b>${nomeK(g.ri[k / 3 | 0])} e ${nomeK(g.co[k % 3])}:</b> ${l.slice(0, 5).map(p => esc(B.nome(p))).join(', ')}${l.length > 5 ? ` e altri ${l.length - 5}` : ''}.</p>`; }).join('')}</div>${b('chiudi', 'Chiudi')}`); };

  const Fi = h => `<svg viewBox="0 0 320 164"><rect width="320" height="164" rx="12" fill="#19b5c9"/><path d="M0 138h320v14a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#7ec843"/>${h}</svg>`, mg = (x, y, s, ...m) => `<g transform="translate(${x} ${y}) scale(${s})">${B.maglia(...m).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, pl = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${PALLA(c).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, pt = (x, w, h2) => `<path d="M${x} 138V${138 - h2}h${w}V138" fill="#0f96ab" stroke="#0c2f4a" stroke-width="13"/><path d="M${x} 138V${138 - h2}h${w}V138" fill="none" stroke="#fff" stroke-width="9"/>`, gr = (x, w, h2) => `<path d="M${x + w / 3} ${138 - h2}v${h2}M${x + w * 2 / 3} ${138 - h2}v${h2}M${x} ${138 - h2 * 2 / 3}h${w}M${x} ${138 - h2 / 3}h${w}" stroke="#fffaf0" stroke-width="2" stroke-dasharray="5 4"/>`;
  B.avvia({
    chiave: 'incroci', lib: { oggi: null }, viste,
    dopo: { gioca: fermo => { const g = G(); if (!g) return vai('home'); if (!fermo && g.m === 'portiere' && g.q === 1 && !g.fine) setTimeout(() => G() === g && g.q === 1 && !g.fine && portiere(), 1300); } },
    regole: [
      [Fi(pt(110, 180, 96) + gr(110, 180, 96) + mg(40, 74, .5, 'v', 'fff', '111') + mg(178, 0, .36, 's', '1f5fc4', 'fff') + pl(180, 72, 1)), 'Due indizi si incrociano', 'Ogni riquadro ha una squadra a sinistra e una squadra o una nazione in alto. Metti un calciatore che vada bene per tutte e due.'],
      [Fi(Array.from({ length: 9 }, (_, k) => pl(22 + k % 5 * 56 + (k > 4 ? 28 : 0), 22 + (k > 4 ? 54 : 0), 1.15, k > 5 ? '#8fd3da' : '#ff7a1a')).join('')), 'Nove tiri in tutto', 'Da solo hai nove tiri per nove riquadri: ogni nome sbagliato è un tiro fuori. Lo stesso calciatore si usa una volta sola.'],
      [Fi(pt(70, 180, 104) + gr(70, 180, 104) + pl(84, 40, .7, '#ff7a1a') + pl(146, 74, .7, '#ff7a1a') + pl(206, 108, .7, '#ff7a1a') + pl(206, 40, .7, '#a98cf0') + pl(84, 108, .7, '#a98cf0')), 'Tre in fila', 'In due, o contro il portiere, è un tris: il riquadro è di chi trova il nome. Se sbagli passa il turno.']
    ],
    azioni: {
      giorno: () => B.prima(() => S().lib.oggi?.g === B.giorno() ? dico('Quella di oggi l\'hai già giocata. Domani ce n\'è un\'altra') : parti('giorno', porta('facile', B.semi(9000 + B.giorno())))), solo: () => B.prima(() => parti('solo', porta(S().lib.liv))), portiere: () => B.prima(() => parti('portiere', porta(S().lib.liv), { q: S().g?.m === 'portiere' ? 1 - (S().g.primo || 0) : 0, primo: S().g?.m === 'portiere' ? 1 - (S().g.primo || 0) : 0 })), due: () => B.prima(() => vai('prep')),
      viaDue: () => { const g = G(), r = g?.m === 'due' && g.fine; parti('due', porta(S().lib.liv), { pt: r ? g.pt : [0, 0], q: r ? 1 - (g.primo || 0) : 0, primo: r ? 1 - (g.primo || 0) : 0 }); },
      cella: v => { const g = G(), k = +v, x = g.c[k]; if (x) { const p = P[x.p]; return dico(`${B.nome(p)}, ${NZ[p.nz].n}`); } if (g.fine) return risposte(); if (g.m === 'portiere' && g.q) return; B.cerca({ titolo: `${nomeK(g.ri[k / 3 | 0])} e ${nomeK(g.co[k % 3])}`, usati: usati(g), scegli: p => tira(k, p) }); },
      passo: () => { const g = G(); g.passi++; if (g.passi > 1 && g.m === 'due') { g.fine = true; g.w = -1; salva(); return disegna(true); } g.q = 1 - g.q; salva(); disegna(true); if (g.m === 'portiere') setTimeout(() => G() === g && g.q === 1 && !g.fine && S().f === 'gioca' && portiere(), 1100); },
      resa: () => { chiusura(); disegna(true); }, risposte
    }
  });
  window.PROVA = { porta, chi, nomeK };
})();
