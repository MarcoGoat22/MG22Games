// Cerca, «Cosa giochiamo?» e la serata: tre fogli che si aprono dal ripiano.
{
  const { app, icona, disegno, leggi, scrivi, muovi, sveglia, calmo } = CASSETTO, S = document.createElement.bind(document);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const GIOCHI = [...app.values()].filter(a => !['utili', 'relax'].includes(a.gruppo.id)), caso = l => l[Math.random() * l.length | 0];
  const persone = a => { const [x, y] = a.gio; return x === y ? (x === 1 ? 'Da soli' : 'In ' + ['', '', 'due', 'tre', 'quattro'][x]) : y >= 20 ? `Da ${x} persone in su` : `Da ${x} a ${y} persone`; };
  const scheda = a => `${persone(a)}, circa ${a.min} minuti`;
  function foglio(id, titolo, corpo) {
    const d = S('dialog'); d.className = 'foglio'; d.id = 'f-' + id; d.innerHTML = `<div class="testa"><h2 tabindex="-1" autofocus>${titolo}</h2><button class="via" aria-label="Chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button></div><div class="corpo">${corpo}</div>`;
    document.body.append(d); d.querySelector('.via').onclick = () => d.close(); d.onclick = ev => { if (ev.target === d) d.close(); }; d.onclose = () => d.remove(); d.showModal();
    muovi(d, [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.3,.7,.2,1)' }); return d;
  }

  // ---------- cerca: per nome, gioco famoso, descrizione o cassetto ----------
  function cerca() {
    const l = [...app.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'it')), testo = new Map(l.map(a => [a, [piatto(a.nome), piatto(a.come || ''), piatto(a.gruppo.nome + ' ' + a.dice)]]));
    const d = foglio('cerca', 'Cerca', `<input type="search" placeholder="Nome, o gioco famoso" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Cerca un gioco"><p class="esito" role="status"></p><div class="icone"></div>`), i = d.querySelector('input'), c = d.querySelector('.icone'), e = d.querySelector('.esito');
    const peso = (a, q) => { const [n, k, r] = testo.get(a); return n.startsWith(q) ? 0 : k.startsWith(q) ? 1 : n.includes(q) ? 2 : k.includes(q) ? 3 : r.includes(q) ? 4 : 9; };
    const fai = () => { const q = piatto(i.value.trim()), t = q ? l.map(a => [peso(a, q), a]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]) : l; c.innerHTML = t.map(icona).join(''); e.textContent = q ? (t.length ? '' : `Niente con «${i.value.trim()}». Prova con una parola più corta.`) : `Tutti e ${l.length}, dalla A alla Z`; };
    i.oninput = fai; fai(); i.focus();
  }

  // ---------- cosa giochiamo?: tre domande e il cassetto pesca ----------
  const QUANTI = [[1, 'Uno'], [2, 'Due'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [8, '7 o più']], TEMPO = [[5, '5 minuti'], [15, 'Un quarto d’ora'], [99, 'Quanto serve']], VOGLIA = [['', 'Quello che capita'], ['ridere', 'Ridere'], ['pensare', 'Pensare'], ['bluff', 'Bluffare'], ['sfida', 'Sfidarci'], ['parlare', 'Parlare'], ['calma', 'Stare calmi']];
  const vanno = p => GIOCHI.filter(a => a.gio[0] <= p.n && a.gio[1] >= p.n && a.min <= p.t && (!p.v || a.voglia.includes(p.v)));
  const scelte = (k, l, ora) => `<div class="scelte" data-k="${k}">${l.map(([v, t]) => `<button data-v="${v}" aria-pressed="${String(v) === String(ora)}">${t}</button>`).join('')}</div>`;
  function pesca() {
    const p = { n: 2, t: 99, v: '', ...leggi('cassetto-pesca', {}) }; let fatti = [];
    const d = foglio('pesca', 'Cosa giochiamo?', `<div class="chiedi"><h3>Quanti siete?</h3>${scelte('n', QUANTI, p.n)}<h3>Quanto tempo avete?</h3>${scelte('t', TEMPO, p.t)}<h3>Che voglia avete?</h3>${scelte('v', VOGLIA, p.v)}<button class="grosso" data-a="pesca"></button></div><div class="uscito" hidden></div>`), chiedi = d.querySelector('.chiedi'), uscito = d.querySelector('.uscito'), b = d.querySelector('.grosso');
    const conta = () => { const n = vanno(p).length; b.disabled = !n; b.textContent = n ? 'Pesca un gioco' : 'Nessun gioco così: cambia qualcosa'; b.dataset.n = n; };
    const tira = () => {
      const l = vanno(p); let q = l.filter(a => !fatti.includes(a.id)); if (!q.length) { fatti = []; q = l; } const a = caso(q); fatti.push(a.id); chiedi.hidden = true; uscito.hidden = false; sveglia();
      const giro = calmo ? [a] : [...Array.from({ length: Math.min(9, l.length * 2) }, () => caso(l)), a];
      uscito.innerHTML = `<div class="finestra"><div class="striscia">${giro.map(x => disegno(x.id)).join('')}</div></div><div class="detto"><h3>${a.nome}</h3>${a.come ? `<p class="tipo">Tipo ${a.come}</p>` : ''}<p>${a.dice}.</p><p>${scheda(a)}</p><a class="grosso icona" href="${a.url}" data-id="${a.id}">Gioca${'<svg hidden></svg>'}</a><button data-a="pesca">Pesca ancora</button><button data-a="indietro">Cambia le risposte</button></div>`;
      const s = uscito.querySelector('.striscia'), t = uscito.querySelector('.detto'); if (calmo) return; const h = -(giro.length - 1) / giro.length * 100;
      muovi(t, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 820, easing: 'ease-out', fill: 'backwards' });
      s.style.transform = `translateY(${h}%)`; muovi(s, [{ transform: 'translateY(0)' }, { transform: `translateY(${h - 1.2}%)`, offset: .88 }, { transform: `translateY(${h}%)` }], { duration: 900, easing: 'cubic-bezier(.15,.6,.25,1)' });
    };
    d.querySelector('.corpo').addEventListener('click', ev => { const x = ev.target.closest('button'); if (!x) return; if (x.dataset.a === 'pesca') return tira(); if (x.dataset.a === 'indietro') { uscito.hidden = true; chiedi.hidden = false; return; }
      const g = x.closest('.scelte'); if (!g) return; const v = x.dataset.v; p[g.dataset.k] = g.dataset.k === 'v' ? v : +v; g.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', String(y === x))); scrivi('cassetto-pesca', p); conta(); });
    conta();
  }

  // ---------- la serata: chi c'è, una scaletta di giochi, chi vince e la classifica ----------
  const K = 'cassetto-serata', prendi = () => { const s = leggi(K, null); return s && Array.isArray(s.nomi) && Array.isArray(s.giochi) ? { ...s, giochi: s.giochi.filter(g => app.has(g.id)) } : null; };
  const adatti = n => GIOCHI.filter(a => a.gio[0] <= n && a.gio[1] >= n && a.gio[1] > 1 && a.gruppo.id !== 'gestionali');
  const peso = (a, n) => (a.gruppo.id === (n === 2 ? 'due' : 'compagnia') ? 3 : 1);
  function altro(n, gia) { const l = adatti(n).filter(a => !gia.some(g => g.id === a.id)); if (!l.length) return null; const u = gia.at(-1) && app.get(gia.at(-1).id).voglia[0], b = l.flatMap(a => Array(peso(a, n) * (a.voglia[0] === u ? 1 : 3)).fill(a)); return { id: caso(b).id, chi: [] }; }
  const punti = s => s.nomi.map((n, i) => [n, s.giochi.filter(g => g.chi.includes(i)).length, i]).sort((a, b) => b[1] - a[1]);
  const elenca = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
  // l'albo: ogni serata con almeno una vittoria resta scritta, una volta sola
  const A = 'cassetto-albo', albo = () => leggi(A, []).filter(x => x && Array.isArray(x.nomi) && Array.isArray(x.punti));
  const scriviAlbo = s => { const l = albo().filter(x => x.id !== s.id), p = s.nomi.map((_, i) => s.giochi.filter(g => g.chi.includes(i)).length); if (p.some(x => x)) l.push({ id: s.id, nomi: s.nomi, punti: p }); scrivi(A, l.sort((a, b) => a.id - b.id).slice(-200)); };
  const vincitori = x => { const m = Math.max(...x.punti); return x.nomi.filter((_, i) => x.punti[i] === m); };
  function passate() {
    const l = albo(); if (!l.length) return ''; const v = {}; l.forEach(x => vincitori(x).forEach(n => v[n] = (v[n] || 0) + 1)); const cl = Object.entries(v).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return `<h3>Serate vinte finora</h3><ol class="classifica">${cl.map(([n, p]) => `<li><span>${esc(n)}</span><i style="width:${p / cl[0][1] * 100}%"></i><b>${p}</b></li>`).join('')}</ol><h3>Le ultime serate</h3><ul class="albo">${l.slice(-10).reverse().map(x => `<li><span>${new Date(x.id).toLocaleDateString('it', { day: 'numeric', month: 'long' })}</span><b>${esc(elenca(vincitori(x)))}</b><small>${x.nomi.map((n, i) => `${esc(n)} ${x.punti[i]}`).join(', ')}</small></li>`).join('')}</ul>`;
  }
  function serata(appena) {
    let s = prendi(), nomi = s?.nomi.length ? [...s.nomi] : ['', ''], quanti = 4; const d = foglio('serata', 'Serata', ''), c = d.querySelector('.corpo');
    const inizio = () => { c.innerHTML = `<p>Scrivete chi c’è: il Cassetto prepara una scaletta di giochi adatti e tiene il conto delle vittorie.</p><div class="nomi">${nomi.map((n, i) => `<label><input value="${esc(n)}" data-i="${i}" maxlength="14" placeholder="Persona ${i + 1}" autocomplete="off" autocapitalize="words" aria-label="Nome della persona ${i + 1}">${nomi.length > 2 ? `<button data-a="togli" data-i="${i}" aria-label="Togli la persona ${i + 1}">×</button>` : ''}</label>`).join('')}</div>${nomi.length < 12 ? '<button class="leggero" data-a="aggiungi">Aggiungi una persona</button>' : ''}<h3>Quanti giochi?</h3>${scelte('q', [[3, 'Tre'], [4, 'Quattro'], [6, 'Sei']], quanti)}<button class="grosso" data-a="prepara">Prepara la serata</button>${passate()}`; };
    const lista = () => {
      const fatti = s.giochi.filter(g => g.chi.length).length, tutti = s.giochi.length && fatti === s.giochi.length, cl = punti(s), alto = cl[0]?.[1] || 0, primi = cl.filter(x => x[1] === alto).map(x => esc(x[0]));
      c.innerHTML = `${tutti ? `<div class="vince"><svg viewBox="0 0 48 50" aria-hidden="true">${/<svg[^>]*>([\s\S]*)<\/svg>/.exec(POMELLI('sport'))[1]}</svg><p>${primi.length === 1 ? 'La serata è di' : 'La serata finisce pari tra'}</p><h3>${elenca(primi)}</h3><button class="leggero" data-a="penitenza">Una penitenza per chi è arrivato ultimo</button></div>` : ''}
<ol class="scaletta">${s.giochi.map((g, k) => { const a = app.get(g.id); return `<li${g.id === appena && !g.chi.length ? ' class="ora"' : ''}><a class="icona" href="${a.url}" data-id="${a.id}">${disegno(a.id)}<span>${a.nome}<small>${a.come ? `Tipo ${a.come}. ` : ''}Circa ${a.min} minuti</small></span></a>${g.chi.length ? '' : `<button class="cambia" data-a="cambia" data-k="${k}" aria-label="Cambia ${a.nome} con un altro gioco">Cambia</button>`}<div class="chi"><span>${g.id === appena && !g.chi.length ? `Chi ha vinto a ${a.nome}?` : 'Ha vinto'}</span>${s.nomi.map((n, i) => `<button data-a="vince" data-k="${k}" data-i="${i}" aria-pressed="${g.chi.includes(i)}">${esc(n)}</button>`).join('')}</div></li>`; }).join('')}</ol>
<button class="leggero" data-a="altro">Aggiungi un gioco</button>${fatti ? `<h3>Classifica</h3><ol class="classifica">${cl.map(([n, p]) => `<li><span>${esc(n)}</span><i style="width:${alto ? p / alto * 100 : 0}%"></i><b>${p}</b></li>`).join('')}</ol>` : ''}<button class="leggero" data-a="nuova">Nuova serata</button>`;
    };
    const disegna = () => s ? lista() : inizio();
    c.addEventListener('input', ev => { if (ev.target.dataset.i) nomi[+ev.target.dataset.i] = ev.target.value; });
    c.addEventListener('keydown', ev => { if (ev.key !== 'Enter' || ev.target.tagName !== 'INPUT') return; ev.preventDefault(); const n = c.querySelector(`input[data-i="${+ev.target.dataset.i + 1}"]`); n ? n.focus() : ev.target.blur(); });
    c.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; const { a, i, k, v } = b.dataset;
      if (v) { quanti = +v; b.parentNode.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', String(y === b))); return; }
      if (a === 'penitenza') return CASSETTO.ruota('penitenze');
      if (a === 'aggiungi') { nomi.push(''); inizio(); c.querySelector('label:last-child input').focus(); return; }
      if (a === 'togli') { nomi.splice(+i, 1); return inizio(); }
      if (a === 'prepara') { s = { nomi: nomi.map((n, j) => n.trim() || 'Persona ' + (j + 1)), giochi: [], id: Date.now() }; while (s.giochi.length < quanti) { const g = altro(s.nomi.length, s.giochi); if (!g) break; s.giochi.push(g); } }
      if (a === 'cambia') { const g = altro(s.nomi.length, s.giochi); if (g) s.giochi[+k] = g; }
      if (a === 'altro') { const g = altro(s.nomi.length, s.giochi); if (g) s.giochi.push(g); }
      if (a === 'vince') { const g = s.giochi[+k], j = +i; g.chi = g.chi.includes(j) ? g.chi.filter(x => x !== j) : [...g.chi, j]; } // più di uno: hanno vinto in squadra
      if (a === 'nuova') { nomi = [...s.nomi]; s = null; scrivi(K, { nomi, giochi: [] }); }
      const su = c.scrollTop; if (s) { s.id ??= Date.now(); scrivi(K, s); if (a === 'vince') scriviAlbo(s); } disegna(); c.scrollTop = a === 'prepara' || a === 'nuova' ? 0 : su;
      if (a === 'prepara') c.querySelectorAll('.scaletta>li').forEach((e, n) => muovi(e, [{ transform: 'translateY(-22px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, delay: n * 60, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' }));
      if (a === 'vince') { c.querySelector(`[data-a="vince"][data-k="${k}"][data-i="${i}"]`)?.focus({ preventScroll: true }); const w = c.querySelector('.vince'); if (w) { c.scrollTo({ top: 0, behavior: calmo ? 'auto' : 'smooth' }); muovi(w.querySelector('svg'), [{ transform: 'translateY(-60px) rotate(-14deg)', opacity: 0 }, { transform: 'translateY(6px) rotate(4deg)', opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); } }
    });
    if (s && !s.giochi.length) s = null; disegna(); if (appena) c.querySelector('.ora')?.scrollIntoView({ block: 'center' });
  }
  // si torna da un gioco della scaletta: la serata si riapre e chiede chi ha vinto
  CASSETTO.tornato = id => { const s = prendi(); if (s?.giochi.some(g => g.id === id && !g.chi.length) && dallaSerata) serata(id); dallaSerata = false; };
  let dallaSerata = false; document.addEventListener('click', ev => { const i = ev.target.closest('.icona'); if (i) dallaSerata = !!i.closest('#f-serata'); }, true);

  document.getElementById('attrezzi').addEventListener('click', ev => ({ cerca, pesca, serata: () => serata() })[ev.target.closest('button')?.dataset.f]?.());
  CASSETTO.foglio = foglio;
}
