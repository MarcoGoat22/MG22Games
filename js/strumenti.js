// Cerca e il gioco a caso: due fogli che si aprono dal ripiano.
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
  function pesca(lista) { // con una lista già pronta (una sezione, i filtri accesi) pesca subito da lì
    const p = { n: 2, t: 99, v: '', ...leggi('cassetto-pesca', {}) }; let fatti = [];
    const d = foglio('pesca', lista ? 'Scelgo io' : 'Cosa giochiamo?', `<div class="chiedi"><h3>Quanti siete?</h3>${scelte('n', QUANTI, p.n)}<h3>Quanto tempo avete?</h3>${scelte('t', TEMPO, p.t)}<h3>Che voglia avete?</h3>${scelte('v', VOGLIA, p.v)}<button class="grosso" data-a="pesca"></button></div><div class="uscito" hidden></div>`), chiedi = d.querySelector('.chiedi'), uscito = d.querySelector('.uscito'), b = d.querySelector('.grosso');
    const conta = () => { const n = vanno(p).length; b.disabled = !n; b.textContent = n ? 'Pesca un gioco' : 'Nessun gioco così: cambia qualcosa'; b.dataset.n = n; };
    const tira = () => {
      const l = lista || vanno(p); let q = l.filter(a => !fatti.includes(a.id)); if (!q.length) { fatti = []; q = l; } const a = caso(q); fatti.push(a.id); chiedi.hidden = true; uscito.hidden = false; sveglia();
      const giro = calmo ? [a] : [...Array.from({ length: Math.min(9, l.length * 2) }, () => caso(l)), a];
      uscito.innerHTML = `<div class="finestra"><div class="striscia">${giro.map(x => disegno(x.id)).join('')}</div></div><div class="detto"><h3>${a.nome}</h3>${a.come ? `<p class="tipo">Tipo ${a.come}</p>` : ''}<p>${a.dice}.</p><p>${scheda(a)}</p><a class="grosso icona" href="${a.url}" data-id="${a.id}">Gioca${'<svg hidden></svg>'}</a><button data-a="pesca">Pesca ancora</button>${lista ? '' : '<button data-a="indietro">Cambia le risposte</button>'}</div>`;
      const s = uscito.querySelector('.striscia'), t = uscito.querySelector('.detto'); if (calmo) return; const h = -(giro.length - 1) / giro.length * 100;
      muovi(t, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 820, easing: 'ease-out', fill: 'backwards' });
      s.style.transform = `translateY(${h}%)`; muovi(s, [{ transform: 'translateY(0)' }, { transform: `translateY(${h - 1.2}%)`, offset: .88 }, { transform: `translateY(${h}%)` }], { duration: 900, easing: 'cubic-bezier(.15,.6,.25,1)' });
    };
    d.querySelector('.corpo').addEventListener('click', ev => { const x = ev.target.closest('button'); if (!x) return; if (x.dataset.a === 'pesca') return tira(); if (x.dataset.a === 'indietro') { uscito.hidden = true; chiedi.hidden = false; return; }
      const g = x.closest('.scelte'); if (!g) return; const v = x.dataset.v; p[g.dataset.k] = g.dataset.k === 'v' ? v : +v; g.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', String(y === x))); scrivi('cassetto-pesca', p); conta(); });
    if (lista) tira(); else conta();
  }

  document.getElementById('attrezzi').addEventListener('click', ev => ({ cerca, pesca: () => pesca(), torneo: () => CASSETTO.torneo() })[ev.target.closest('button')?.dataset.f]?.());
  Object.assign(CASSETTO, { foglio, esc, scelte, caso, GIOCHI, pescaDa: l => pesca(l) });
}
