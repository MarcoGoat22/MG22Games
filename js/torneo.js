// Il torneo: una scaletta di giochi, scelta o a caso, uno dopo l'altro. Le vittorie si sommano e alla fine c'è chi vince.
// In coppia, nel sito, il punto si segna da solo: i giochi in due tengono il conto in lib.vinte (vedi GARE in tipi.js). Dove non si può leggere si tocca chi ha vinto.
{
  const { app, tipi, disegno, leggi, scrivi, muovi, sveglia, calmo, foglio, esc, scelte, caso, GIOCHI } = CASSETTO, K = 'cassetto-torneo', A = 'cassetto-albo', $ = i => document.getElementById(i);
  const LEGGE = typeof FINESTRA !== 'undefined', LUNGHI = 15, SOLOSQUADRA = ['incognito', 'telefono']; // dentro Claude i giochi salvano altrove e non si possono leggere
  let t = null, d = null, corso = false, occhio = 0; // t: il torneo; d: il foglio aperto; corso: si sta giocando un gioco del torneo
  const buono = x => x && Array.isArray(x.nomi) && x.nomi.length > 1 && Array.isArray(x.giochi) && x.giochi.length && x.giochi.every(g => app.has(g.id) && (g.chi === null || Array.isArray(g.chi)));
  const prendi = () => { const x = leggi(K, null); t = buono(x) ? x : null; }, tieni = () => { scrivi(K, t); insegna(); };
  const ora = () => t.giochi.findIndex(g => !g.chi), punti = i => t.giochi.filter(g => g.chi?.includes(i)).length, finito = () => ora() < 0;
  const elenca = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1), nomi = l => esc(elenca(l.map(i => t.nomi[i])));

  // ---------- quali giochi vanno bene ----------
  const adatti = (n, coppia) => GIOCHI.filter(a => a.gruppo.id !== 'gestionali' && a.gio[0] <= n && a.gio[1] >= n && (coppia ? a.gruppo.id !== 'due' || GARE[a.id] : a.gio[1] > 2 && !SOLOSQUADRA.includes(a.id)));
  function pesca(n, coppia, gia) { // a caso, ma senza doppioni e cambiando tipo ogni volta
    let l = adatti(n, coppia).filter(a => !gia.includes(a.id) && (!coppia || a.gruppo.id === 'due' && a.min <= LUNGHI)); if (!l.length) l = adatti(n, coppia).filter(a => !gia.includes(a.id)); if (!l.length) return null;
    const u = gia.slice(-2).map(i => tipi(app.get(i))[0]), v = l.filter(a => !u.includes(tipi(a)[0])); l = v.length ? v : l; const k = caso([...new Set(l.map(a => tipi(a)[0]))]); l = l.filter(a => tipi(a)[0] === k); // prima il tipo, poi il gioco: così escono tutti
    if (!coppia) { const c = l.filter(a => a.gruppo.id === 'compagnia'); if (c.length && Math.random() < .75) l = c; } return caso(l).id;
  }
  const scaletta = (q, n, coppia) => { const l = []; while (l.length < q) { const g = pesca(n, coppia, l); if (!g) break; l.push(g); } return l; };
  const minuti = l => l.reduce((s, i) => s + app.get(i).min, 0);

  // ---------- leggere chi ha vinto dentro i giochi in due ----------
  const piano = s => String(s || '').trim().toLowerCase(), legge = id => { const g = LEGGE && t.coppia && GARE[id]; if (!g) return null; const x = leggi(g[0], null); return { k: g[0], modi: g[1], x: x && x.v === 1 && x.lib ? x : null }; };
  function prepara(g) { // i nomi e una modalità in sfida, solo dove nessuno ha ancora scelto; le vittorie già segnate non si toccano
    const s = legge(g.id); delete g.prima; if (!s) return; const x = s.x || { v: 1, lib: {} }, lib = x.lib; let muta = false;
    if (!(lib.nomi || []).some(n => piano(n)) && t.veri) { lib.nomi = [...t.nomi]; muta = true; }
    if (s.modi && !x.g && !(lib.modo in s.modi)) { lib.modo = Object.keys(s.modi)[0]; muta = true; }
    if (muta) scrivi(s.k, x); g.prima = [0, 1, 2].map(i => +lib.vinte?.[i] || 0);
  }
  function guarda(g) { // null: ancora niente; altrimenti chi prende il punto
    const s = g.prima && legge(g.id); if (!s?.x) return null; const v = [0, 1, 2].map(i => (+s.x.lib.vinte?.[i] || 0) - g.prima[i]), n = (s.x.lib.nomi || []).map(piano), m = t.nomi.map(piano);
    if (v[2] > 0 && v[0] <= 0 && v[1] <= 0) return [0, 1]; if (Math.max(v[0], v[1]) < 1 || v[0] === v[1]) return null; const w = v[0] > v[1] ? 0 : 1;
    if (!n[0] && !n[1] || n[0] === m[0] || n[1] === m[1]) return [w]; if (n[0] === m[1] || n[1] === m[0]) return [1 - w]; return null; // nomi che non conosciamo: lo si chiede
  }
  function avviso(x) { const a = document.createElement('div'); a.className = 'avvisino'; a.setAttribute('role', 'status'); a.textContent = x; document.body.append(a); muovi(a, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' }); setTimeout(async () => { await muovi(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }); a.remove(); }, 3600); }
  function controlla() { const g = corso && t?.giochi[ora()]; if (!g) return; const c = guarda(g); if (!c) return; clearInterval(occhio); g.chi = c; g.solo = true; tieni(); $('dove').textContent = 'Avanti'; avviso(`${c.length > 1 ? 'Un punto a testa' : 'Punto a ' + t.nomi[c[0]]}. Tocca «Avanti» in alto per continuare il torneo.`); }
  CASSETTO.torneoEntra = id => { corso = corso === id ? id : false; if (!corso) return; $('dove').textContent = 'Torneo'; clearInterval(occhio); occhio = setInterval(controlla, 700); };
  CASSETTO.tornato = id => { clearInterval(occhio); if (corso !== id) return; prendi(); controlla(); corso = false; if (t) setTimeout(() => apri(id), calmo ? 0 : 260); };

  // ---------- l'albo dei tornei vinti ----------
  const albo = () => leggi(A, []).filter(x => x && Array.isArray(x.nomi) && Array.isArray(x.punti)), vincitori = x => { const m = Math.max(...x.punti); return x.nomi.filter((_, i) => x.punti[i] === m); };
  const scriviAlbo = () => { const l = albo().filter(x => x.id !== t.id); l.push({ id: t.id, nomi: t.nomi, punti: t.nomi.map((_, i) => punti(i)) }); scrivi(A, l.sort((a, b) => a.id - b.id).slice(-200)); };
  function passati() {
    const l = albo(); if (!l.length) return ''; const v = {}; l.forEach(x => { const w = vincitori(x); if (w.length < x.nomi.length) w.forEach(n => v[n] = (v[n] || 0) + 1); }); const cl = Object.entries(v).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return `${cl.length ? `<h3>Tornei vinti finora</h3><ol class="classifica">${cl.map(([n, p]) => `<li><span>${esc(n)}</span><i style="width:${p / cl[0][1] * 100}%"></i><b>${p}</b></li>`).join('')}</ol>` : ''}<h3>Gli ultimi</h3><ul class="albo">${l.slice(-8).reverse().map(x => { const w = vincitori(x); return `<li><span>${new Date(x.id).toLocaleDateString('it', { day: 'numeric', month: 'long' })}</span><b>${w.length === x.nomi.length ? 'Pari' : esc(elenca(w))}</b><small>${x.nomi.map((n, i) => `${esc(n)} ${x.punti[i]}`).join(', ')}</small></li>`; }).join('')}</ul>`;
  }

  // ---------- il foglio ----------
  function apri(appena) {
    prendi(); const vecchi = leggi(K, null), v = { coppia: vecchi?.coppia ?? true, due: ['', ''], tanti: ['', '', ''], q: 5, come: 'caso', tipo: null, scelti: [] }, primi = vecchi?.nomi || leggi('cassetto-serata', null)?.nomi || []; let passo = t ? 'gioco' : 'inizio', correggi = -1, segnati = [], nuovo = false;
    const nn = primi.filter(x => typeof x === 'string' && !/^(Giocatore|Persona) \d+$/.test(x)); if (nn.length === 2) v.due = [...nn]; else if (nn.length > 2) v.tanti = [...nn];
    d?.close(); d = foglio('torneo', 'Torneo', ''); const f = d, c = d.querySelector('.corpo'); d.addEventListener('close', () => { if (d === f) d = null; });
    const lista = () => v.coppia ? v.due : v.tanti, campo = (n, i) => `<label><input value="${esc(n)}" data-i="${i}" maxlength="12" placeholder="${v.coppia ? ['Primo nome', 'Secondo nome'][i] : 'Persona ' + (i + 1)}" autocomplete="off" autocapitalize="words" enterkeyhint="next" aria-label="Nome della persona ${i + 1}">${!v.coppia && v.tanti.length > 3 ? `<button data-a="via" data-i="${i}" aria-label="Togli la persona ${i + 1}">×</button>` : ''}</label>`;
    const inizio = () => `<p>Un gioco dopo l’altro, le vittorie si sommano e alla fine c’è chi vince tutto.</p><div class="modo"><button data-a="coppia" aria-pressed="${v.coppia}">In coppia</button><button data-a="gruppo" aria-pressed="${!v.coppia}">In gruppo</button></div>
<h3>Chi gioca</h3><div class="${v.coppia ? 'coppia' : 'nomi'}">${lista().map(campo).join('')}</div>${!v.coppia && v.tanti.length < 12 ? '<button class="leggero" data-a="aggiungi">Aggiungi una persona</button>' : ''}
<h3>I giochi</h3>${scelte('come', [['caso', 'A caso'], ['noi', 'Li scegliamo noi']], v.come)}${v.come === 'caso' ? `<h3>Quanti</h3>${scelte('q', [[3, 'Tre'], [5, 'Cinque'], [7, 'Sette'], [10, 'Dieci']], v.q)}` : ''}<button class="grosso" data-a="parti">${v.come === 'caso' ? 'Prepara la scaletta' : 'Scegli i giochi'}</button>${passati()}`;
    const TUTTI = () => adatti(lista().length, v.coppia), gruppi = () => { const l = TUTTI(); return TIPI.map(([k, n]) => [k, n, l.filter(a => tipi(a)[0] === k)]).filter(x => x[2].length); };
    const scelta = () => { const g = gruppi(), x = g.find(y => y[0] === v.tipo) || g[0]; v.tipo = x[0]; return `<div class="tipi" role="group" aria-label="Tipo di gioco">${g.map(([k, n]) => `<button data-tipo="${k}" aria-pressed="${k === v.tipo}">${n}</button>`).join('')}</div><div class="pezzi">${x[2].map(a => { const p = v.scelti.indexOf(a.id); return `<button data-gioco="${a.id}" aria-pressed="${p >= 0}">${disegno(a.id)}<span>${a.corto || a.nome}</span>${p >= 0 ? `<b>${p + 1}</b>` : ''}</button>`; }).join('')}</div><div class="fondo"><p>${v.scelti.length ? `${v.scelti.length === 1 ? 'Un gioco' : v.scelti.length + ' giochi'}, circa ${minuti(v.scelti)} minuti` : 'Tocca i giochi nell’ordine in cui li volete.'}</p><button class="grosso" data-a="scelti" ${v.scelti.length < 2 ? 'disabled' : ''}>${v.scelti.length === 1 ? 'Ne serve almeno un altro' : 'Si comincia'}</button><button class="leggero" data-a="indietro">Indietro</button></div>`; };
    const segna = () => { const p = t.nomi.map((_, i) => punti(i)), m = Math.max(...p); if (t.nomi.length === 2) return `<div class="tabellone"><div class="${p[0] > p[1] ? 'avanti' : ''}" data-p="0"><b>${p[0]}</b><span>${esc(t.nomi[0])}</span></div><i aria-hidden="true">:</i><div class="${p[1] > p[0] ? 'avanti' : ''}" data-p="1"><b>${p[1]}</b><span>${esc(t.nomi[1])}</span></div></div>`; return `<ol class="classifica">${t.nomi.map((n, i) => [n, p[i], i]).sort((a, b) => b[1] - a[1]).map(([n, q, i]) => `<li data-p="${i}"><span>${esc(n)}</span><i style="width:${m ? q / m * 100 : 0}%"></i><b>${q}</b></li>`).join('')}</ol>`; };
    const chiedi = (k, g) => `<div class="prossimo">${disegno(g.id)}<h3>Chi ha vinto a ${app.get(g.id).nome}?</h3></div>${t.coppia ? `<div class="chivince coppia">${t.nomi.map((n, i) => `<button data-a="vince" data-i="${i}">${esc(n)}</button>`).join('')}<button class="pari largo" data-a="pari">Pari, un punto a testa</button></div>` : `<p class="mezzo">Se ha vinto una squadra, tocca tutti i nomi.</p><div class="chivince molti">${t.nomi.map((n, i) => `<button data-a="segna" data-i="${i}" aria-pressed="${segnati.includes(i)}">${esc(n)}</button>`).join('')}</div><button class="grosso" data-a="conferma" ${segnati.length ? '' : 'disabled'}>Conferma</button>`}<div class="righe">${correggi >= 0 ? '<button class="leggero" data-a="lascia">Lascia com’era</button>' : '<button class="leggero" data-a="rigioca">Non abbiamo finito, torna al gioco</button><button class="leggero" data-a="cambia">Cambia gioco</button>'}</div>`;
    const modalita = g => { const m = t.coppia && GARE[g.id]?.[1]; return m ? `<p class="modalita">Giocate ${Object.keys(m).length > 1 ? 'una modalità in sfida: ' : 'la modalità '}${Object.values(m).map(x => `«${x}»`).slice(0, 3).join(', ')}</p>` : ''; };
    const gioco = () => { const k = ora(), n = t.giochi.length, g = t.giochi[k], p = t.nomi.map((_, i) => punti(i)), m = Math.max(...p), w = t.nomi.map((_, i) => i).filter(i => p[i] === m), pari = w.length > 1;
      const tappe = `<ol class="tappe" aria-label="${finito() ? 'Finito' : `Gioco ${k + 1} di ${n}`}">${t.giochi.map((x, i) => `<li class="${x.chi ? 'fatta' : i === k ? 'adesso' : ''}"></li>`).join('')}</ol>`, fatti = t.giochi.map((x, i) => { const a = app.get(x.id); return `<li class="${x.chi ? 'fatto' : ''}">${disegno(a.id)}<span>${a.nome}<small>${x.chi ? (x.chi.length === t.nomi.length ? 'Pari, un punto a testa' : `${x.chi.length > 1 ? 'Hanno' : 'Ha'} vinto ${nomi(x.chi)}`) : `Circa ${a.min} minuti`}</small></span>${x.chi ? `<button data-a="correggi" data-k="${i}" aria-label="Correggi ${a.nome}">Correggi</button>` : i === k ? '' : `<button data-a="altro" data-k="${i}" aria-label="Cambia ${a.nome} con un altro gioco">Cambia</button>`}</li>`; }).join('');
      const testo = correggi >= 0 ? chiedi(correggi, t.giochi[correggi]) : finito() ? `<div class="vince"><svg viewBox="0 0 48 50" aria-hidden="true">${/<svg[^>]*>([\s\S]*)<\/svg>/.exec(POMELLI('sport'))[1]}</svg><p>${pari ? 'Il torneo finisce pari tra' : 'Il torneo è di'}</p><h3>${nomi(w)}</h3></div>${pari ? '<button class="grosso" data-a="spareggio">Un gioco di spareggio</button>' : '<button class="grosso" data-a="rivincita">Rivincita</button>'}<div class="righe">${pari ? '' : '<button class="leggero" data-a="penitenza">Una penitenza per chi ha perso</button>'}<button class="leggero" data-a="nuovo">Nuovo torneo</button></div>` : g.via ? chiedi(k, g) : `<div class="prossimo">${disegno(g.id)}<h3>${app.get(g.id).nome}</h3>${app.get(g.id).come ? `<p>Tipo ${app.get(g.id).come}</p>` : ''}<p>${app.get(g.id).dice}.</p>${modalita(g)}<a class="grosso icona" href="${app.get(g.id).url}" data-id="${g.id}" data-a="gioca">Gioca<svg hidden></svg></a><div class="righe"><button class="leggero" data-a="cambia">Cambia gioco</button></div></div>`;
      return `${segna()}${tappe}${testo}<h3>La scaletta</h3><ul class="elenco">${fatti}</ul>${finito() ? passati() : `<button class="leggero" data-a="nuovo">${nuovo ? 'Sì, lascia questo torneo e fanne un altro' : 'Nuovo torneo'}</button>`}`; };
    const disegna = su => { const y = c.scrollTop; c.innerHTML = ({ inizio, scelta, gioco })[passo](); c.scrollTop = su ? 0 : y; };
    const crea = l => { const n = lista().map(x => x.trim()); t = { v: 1, id: Date.now(), coppia: v.coppia, veri: v.coppia && !!n[0] && !!n[1] && piano(n[0]) !== piano(n[1]), nomi: n.map((x, i) => x || (v.coppia ? 'Giocatore ' : 'Persona ') + (i + 1)), giochi: l.map(id => ({ id, chi: null })) }; tieni(); passo = 'gioco'; disegna(true); sveglia(); c.querySelectorAll('.elenco li').forEach((e, i) => muovi(e, [{ transform: 'translateY(-16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, delay: 80 + i * 50, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' })); };
    const punto = l => { l.forEach(i => { const e = c.querySelector(`[data-p="${i}"] b`); muovi(e, [{ transform: 'translateY(-34px)', opacity: 0 }, { transform: 'translateY(5px)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }); if (finito()) muovi(c.querySelector('.vince svg'), [{ transform: 'translateY(-60px) rotate(-14deg)', opacity: 0 }, { transform: 'translateY(6px) rotate(4deg)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 520, delay: 200, easing: 'ease-out', fill: 'backwards' }); };
    const vince = l => { const g = t.giochi[correggi >= 0 ? correggi : ora()]; g.chi = l; delete g.via; delete g.prima; correggi = -1; segnati = []; tieni(); if (finito()) scriviAlbo(); disegna(true); punto(l); };
    c.addEventListener('input', ev => { const i = ev.target.dataset.i; if (i) lista()[+i] = ev.target.value; });
    c.addEventListener('keydown', ev => { if (ev.key !== 'Enter' || ev.target.tagName !== 'INPUT') return; ev.preventDefault(); const n = c.querySelector(`input[data-i="${+ev.target.dataset.i + 1}"]`); n ? n.focus() : ev.target.blur(); });
    c.addEventListener('click', ev => {
      const b = ev.target.closest('button,a'); if (!b) return; const { a, i, k, v: val, tipo, gioco: id } = b.dataset;
      if (a === 'gioca') { const g = t.giochi[ora()]; prepara(g); g.via = 1; tieni(); corso = g.id; return; } // l'apertura la fa app.js
      if (val) { const x = b.parentNode.dataset.k; v[x] = x === 'q' ? +val : val; return disegna(); }
      if (tipo) { v.tipo = tipo; const s = c.querySelector('.tipi').scrollLeft; disegna(); const n = c.querySelector('.tipi'); n.scrollLeft = s; n.querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest', inline: 'nearest' }); return; }
      if (id) { v.scelti = v.scelti.includes(id) ? v.scelti.filter(x => x !== id) : [...v.scelti, id].slice(0, 20); const s = c.querySelector('.tipi').scrollLeft; disegna(); c.querySelector('.tipi').scrollLeft = s; return; }
      if (a !== 'nuovo') nuovo = false;
      if (a === 'coppia' || a === 'gruppo') { v.coppia = a === 'coppia'; v.scelti = []; return disegna(); }
      if (a === 'aggiungi') { v.tanti.push(''); disegna(); return c.querySelector('label:last-child input').focus(); }
      if (a === 'via') { v.tanti.splice(+i, 1); return disegna(); }
      if (a === 'parti') { if (v.come === 'caso') return crea(scaletta(v.q, lista().length, v.coppia)); const va = new Set(TUTTI().map(x => x.id)); v.scelti = v.scelti.filter(x => va.has(x)); passo = 'scelta'; return disegna(true); }
      if (a === 'indietro') { passo = 'inizio'; return disegna(true); }
      if (a === 'scelti') return crea(v.scelti);
      if (a === 'cambia' || a === 'altro') { const j = a === 'cambia' ? ora() : +k, n = pesca(t.nomi.length, t.coppia, t.giochi.map(x => x.id)); if (n) { t.giochi[j] = { id: n, chi: null }; tieni(); } return disegna(a === 'cambia'); }
      if (a === 'vince') return vince([+i]); if (a === 'pari') return vince([0, 1]);
      if (a === 'segna') { segnati = segnati.includes(+i) ? segnati.filter(x => x !== +i) : [...segnati, +i]; return disegna(); }
      if (a === 'conferma') return vince([...segnati]);
      if (a === 'rigioca') { const g = t.giochi[ora()]; corso = g.id; location.hash = g.id; return; }
      if (a === 'correggi') { correggi = +k; segnati = t.coppia ? [] : [...t.giochi[correggi].chi]; return disegna(true); }
      if (a === 'lascia') { correggi = -1; segnati = []; return disegna(true); }
      if (a === 'spareggio') { const n = pesca(t.nomi.length, t.coppia, t.giochi.map(x => x.id)) || caso(t.giochi).id; t.giochi.push({ id: n, chi: null }); tieni(); return disegna(true); }
      if (a === 'penitenza') return CASSETTO.ruota('penitenze');
      if (a === 'rivincita') { v.coppia = t.coppia; if (t.coppia) v.due = [...t.nomi]; else v.tanti = [...t.nomi]; return crea(scaletta(t.giochi.length, t.nomi.length, t.coppia)); }
      if (a === 'nuovo') { if (!finito() && t.giochi.some(g => g.chi) && !nuovo) { nuovo = true; return disegna(); } scrivi(K, { coppia: t.coppia, nomi: t.nomi, giochi: [] }); t = null; insegna(); passo = 'inizio'; return disegna(true); }
    });
    if (t && !finito() && t.giochi[ora()].via) { const g = t.giochi[ora()], w = guarda(g); if (w) { g.chi = w; tieni(); appena = g.id; } } // il telefono si era chiuso a metà
    const g = appena && t?.giochi.find(x => x.id === appena); if (g?.chi) { delete g.via; delete g.prima; tieni(); if (finito()) scriviAlbo(); } disegna(true); if (g?.chi) punto(g.chi);
  }
  const insegna = () => { const s = document.querySelector('#attrezzi [data-f=torneo] span'), x = leggi(K, null); s.textContent = buono(x) && x.giochi.some(g => !g.chi) ? `Torneo ${x.giochi.filter(g => g.chi).length + 1}/${x.giochi.length}` : 'Torneo'; };
  insegna(); CASSETTO.torneo = () => apri();
}
