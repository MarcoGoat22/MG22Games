// Il gatto che cresce, le tre cose di oggi e il diario. Ogni minuto giocato gli porta croccantini: mangiandoli cresce e si guadagna cose da mettere.
{
  const { app, icona, disegno, leggi, scrivi, muovi, sveglia, calmo, foglio } = CASSETTO, $ = i => document.getElementById(i);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const giorno = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const GIOCHI = [...app.values()].filter(a => !['utili', 'relax'].includes(a.gruppo.id));

  // ---------- il guardaroba: quanti croccantini servono, e il disegno ----------
  // In testa si disegna nelle misure del muso: largo 62, centrato in 0,0, orecchie fino a -36, occhi a -3.
  const COLORI = {
    arancio: ['Arancione', 0, '#e58f42', '#bf6a28', '#f8e2c8', '#a5563a'], grigio: ['Grigio fumo', 10, '#8f98a3', '#646d79', '#eceef0', '#a07482'], crema: ['Crema', 36, '#ecd3ab', '#cba676', '#fff7e8', '#c98a77'],
    nero: ['Nero', 72, '#43404b', '#2b2932', '#8a8593', '#7d5562'], tricolore: ['Tre colori', 120, '#f3e6d4', '#c9b094', '#fffaf2', '#c98a77'], siamese: ['Siamese', 190, '#eadbc6', '#6d4c3a', '#fbf3e6', '#5a3b2f'], menta: ['Menta', 270, '#8fcdb4', '#5a9f86', '#eafaf2', '#4e8872']
  };
  const TESTA = {
    niente: ['Niente', 0, ''],
    natale: ['Cappello di Natale', 1e9, '<path d="M-19-19C-17-42 6-52 27-37C21-37 18-30 19-19Z" fill="#c4372c"/><path d="M27-37C21-37 18-30 19-19H8C9-31 15-39 27-37Z" fill="#942319" opacity=".5"/><rect x="-23" y="-24" width="46" height="9" rx="4.500" fill="#fff8ec"/><circle cx="28" cy="-35" r="5.500" fill="#fff8ec"/>'],
    fiocco: ['Fiocco', 3, '<path d="M20-27 7-35Q4-27 7-19ZM20-27 33-35Q36-27 33-19Z" fill="#d6455d"/><path d="M20-27 7-35 13-27ZM20-27 33-35 27-27Z" fill="#a92e45" opacity=".5"/><circle cx="20" cy="-27" r="4" fill="#a92e45"/>'],
    lana: ['Berretto di lana', 15, '<path d="M-18-18C-19-45 19-45 18-18Z" fill="#2f6f8f"/><path d="M-9-36 -10-20M0-39V-20M9-36 10-20" stroke="#235670" stroke-width="2.400" stroke-linecap="round"/><rect x="-22" y="-24" width="44" height="9" rx="4" fill="#f2e3c6"/><circle cx="0" cy="-41" r="6" fill="#f2e3c6"/>'],
    festa: ['Cappellino da festa', 28, '<path d="M0-54 13-20H-13Z" fill="#6a4fb3"/><path d="M-5-41 8-33 10-28-8-36ZM-10-28 9-20H-3L-11-24Z" fill="#ffd257"/><circle cx="0" cy="-54" r="4.500" fill="#f0627e"/>'],
    sole: ['Occhiali da sole', 48, '<path d="M-31-7H31" stroke="#1d1a22" stroke-width="3"/><path d="M-24-9H-3Q-3 6-13 6T-24-9ZM3-9H24Q23 6 13 6T3-9Z" fill="#1d1a22"/><path d="M-20-6-16 1M7-6 11 1" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>'],
    cuoco: ['Cappello da cuoco', 60, '<path d="M-15-19V-33C-29-35-23-52-11-48C-7-58 9-58 11-48C24-52 28-35 15-33V-19Z" fill="#fffdf6"/><path d="M15-33V-19H5V-32C13-34 17-41 11-48C24-52 28-35 15-33Z" fill="#d8cdbb" opacity=".7"/><path d="M-15-24H15" stroke="#d8cdbb" stroke-width="2"/>'],
    fiori: ['Corona di fiori', 86, '<path d="M-24-17Q0-36 24-17" stroke="#4f8a52" stroke-width="4" fill="none" stroke-linecap="round"/>' + [[-20, -20, '#f0627e'], [-10, -26, '#ffd257'], [0, -28, '#fff6ea'], [10, -26, '#7fb4e6'], [20, -20, '#f0627e']].map(([x, y, c]) => `<g transform="translate(${x} ${y})" fill="${c}"><circle cy="-3.600" r="3"/><circle cx="3.400" cy="-1" r="3"/><circle cx="2.100" cy="3" r="3"/><circle cx="-2.100" cy="3" r="3"/><circle cx="-3.400" cy="-1" r="3"/><circle r="2.200" fill="#c9862b"/></g>`).join('')],
    cilindro: ['Cilindro', 104, '<path d="M-13-52H13L15-20H-15Z" fill="#2b2733"/><path d="M4-52H13L15-20H6Z" fill="#17141d" opacity=".6"/><path d="M-14.300-30H14.300L15-22H-15Z" fill="#b23a2a"/><ellipse cy="-20" rx="25" ry="4.500" fill="#2b2733"/>'],
    cuffie: ['Cuffie', 140, '<path d="M-31-4C-32-41 32-41 31-4" stroke="#2f3b52" stroke-width="5" fill="none"/><rect x="-38" y="-9" width="12" height="19" rx="6" fill="#ef6a4c"/><rect x="26" y="-9" width="12" height="19" rx="6" fill="#ef6a4c"/><path d="M-34-4V4M30-4V4" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>'],
    laurea: ['Tocco da laurea', 165, '<path d="M-16-24H16V-15Q0-9-16-15Z" fill="#23385c"/><path d="M0-42 32-29 0-17-32-29Z" fill="#2f4c7d"/><path d="M0-42 32-29 0-17Z" fill="#23385c" opacity=".5"/><path d="M0-30 23-27V-13" stroke="#ffd257" stroke-width="2.400" fill="none"/><path d="M20-14H26L27-5H19Z" fill="#ffd257"/>'],
    pirata: ['Cappello da pirata', 215, '<path d="M-33-17C-27-26-22-47 0-47S27-26 33-17Q0-29-33-17Z" fill="#26222c"/><path d="M-33-17Q0-29 33-17" stroke="#d9b26a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cy="-36" r="5" fill="#fff6ea"/><path d="M-3-33H3V-29H-3Z" fill="#fff6ea"/><circle cx="-2" cy="-36" r="1.300" fill="#26222c"/><circle cx="2" cy="-36" r="1.300" fill="#26222c"/>'],
    corona: ['Corona', 300, '<path d="M-20-19-24-43-11-32 0-49 11-32 24-43 20-19Z" fill="#f0c04a"/><path d="M0-49 11-32 24-43 20-19H4Z" fill="#b9811f" opacity=".45"/><circle cx="-24" cy="-43" r="3" fill="#fbe6b0"/><circle cy="-49" r="3.400" fill="#fbe6b0"/><circle cx="24" cy="-43" r="3" fill="#fbe6b0"/><circle cx="-11" cy="-25" r="2.600" fill="#c4372c"/><circle cy="-25" r="3" fill="#2f6f8f"/><circle cx="11" cy="-25" r="2.600" fill="#c4372c"/>']
  };
  // Dove dorme: su = quanto si alza il gatto, dietro e davanti = quello che gli sta intorno. Tela 156 x 74, piano a 72.
  const CUCCE = {
    niente: ['Sul legno', 0, 0, '', ''],
    cuscino: ['Cuscino', 6, 9, '<path d="M12 72Q2 60 14 57Q78 50 142 57Q154 60 144 72Q78 77 12 72Z" fill="#b8434f"/><path d="M78 74Q120 75 144 72Q154 60 142 57Q136 70 78 74Z" fill="#812a37" opacity=".5"/><path d="M20 61Q78 55 136 61" stroke="#e08a8f" stroke-width="2" fill="none" stroke-linecap="round"/>', ''],
    scatola: ['Scatola', 21, 6, '<path d="M14 34H142V72H14Z" fill="#8a6038"/>', '<path d="M8 50H148L143 74H13Z" fill="#c99a62"/><path d="M96 50H148L143 74H96Z" fill="#a77843" opacity=".45"/><path d="M8 50 0 58 13 60ZM148 50 156 58 143 60Z" fill="#deb37d"/><path d="M66 50H90V60H66Z" fill="#e9d2a4"/>'],
    coperta: ['Coperta', 54, 0, '', '<path d="M66 73C62 44 78 21 100 23C128 27 140 50 136 73Z" fill="#3f6f86"/><path d="M69 55Q102 47 135 55M73 38Q100 30 126 38" stroke="#f2d79a" stroke-width="4" fill="none"/><path d="M90 25Q84 50 88 73M112 26Q116 50 112 73" stroke="#2b5165" stroke-width="3" fill="none"/>'],
    cesta: ['Cesta', 95, 7, '<ellipse cx="78" cy="55" rx="70" ry="11" fill="#7c5128"/>', '<path d="M8 56Q78 71 148 56L139 74H17Z" fill="#c58b4a"/><path d="M14 65Q78 78 142 65M34 61 37 74M56 64 57 74M78 65V74M100 64 99 74M122 61 119 74" stroke="#8d5c2a" stroke-width="2.600" fill="none"/><path d="M8 56Q78 71 148 56" stroke="#e3b072" stroke-width="5" fill="none" stroke-linecap="round"/>'],
    nuvola: ['Nuvola', 150, 10, '<path d="M22 74C2 74 0 54 18 53C22 42 40 42 46 50C60 40 80 42 86 50C98 41 118 44 122 53C142 48 158 60 148 70Q146 74 138 74Z" fill="#eef4fa"/><path d="M22 74C10 74 5 67 6 61C20 72 120 72 151 62Q152 74 138 74Z" fill="#b7cbdd" opacity=".7"/>', ''],
    tappeto: ['Tappeto volante', 240, 15, '<path d="M2 62Q40 50 78 62T154 60L150 69Q112 80 76 70T6 71Z" fill="#7b3fa0"/><path d="M8 64.500Q42 54 78 65T149 63" stroke="#ffd257" stroke-width="3" fill="none"/><path d="M2 62-4 66M3 66-3 71M154 60 160 63M152 65 158 69" stroke="#ffd257" stroke-width="2.400" stroke-linecap="round"/>', '']
  };
  const COSE = { colore: COLORI, testa: TESTA, cuccia: CUCCE }, REGALI = Object.entries(COSE).flatMap(([t, l]) => Object.entries(l).filter(([, v]) => v[1] > 0 && v[1] < 1e9).map(([k, v]) => ({ t, k, nome: v[0], a: v[1] }))).sort((a, b) => a.a - b.a);
  const ETA = [[0, 'Cucciolo', .74, 1.2], [20, 'Gattino', .84, 1.12], [65, 'Gatto', .94, 1.04], [150, 'Gatto grande', 1, 1], [280, 'Gattone', 1.08, 1]], eta = n => ETA.findLast(x => n >= x[0]);

  // ---------- quello che resta nel telefono ----------
  const FESTE = /-(12-\d\d|01-0[1-6])$/.test(giorno()), K = 'cassetto-gatto';
  let g = leggi(K, null);
  if (!g) { g = { mangiati: 0, ciotola: Math.min(12, 3 + leggi('cassetto-visti', []).length), nome: '', colore: 'arancio', testa: 'niente', cuccia: 'niente', avuti: [], oggi: null }; if (FESTE) g.testa = 'natale'; }
  if (FESTE && !g.avuti.includes('natale')) { g.avuti.push('natale'); }
  const tieni = () => scrivi(K, g); tieni();
  const mio = (t, k) => COSE[t][k][1] <= g.mangiati || g.avuti.includes(k);

  const MUSO = /<g transform="translate\(60 66\)[^>]*>([\s\S]*)<\/g>$/.exec(ICONE._nuova.trim())[1];
  function gatto(x = g, desto = false) {
    const [, , a, b, c, r] = COLORI[x.colore], [, , su, dietro, davanti] = CUCCE[x.cuccia], [, , s, t] = eta(x.mangiati), sia = x.colore === 'siamese', tre = x.colore === 'tricolore', testa = x.testa;
    const tinta = q => q.replaceAll('#e58f42', a).replaceAll('#bf6a28', b).replaceAll('#f8e2c8', c).replaceAll('#a5563a', r);
    const macchie = tre ? '<path d="M66 40C70 30 84 25 97 27C100 40 86 50 70 48Z" fill="#d8843c"/><path d="M106 72C104 56 116 46 128 50Q135 60 132 72Z" fill="#4a3d3a"/>' : '';
    const viso = tre ? '<path d="M8-25C24-22 31-11 31 0C20 4 9-4 8-25Z" fill="#d8843c"/><path d="M-8-25C-24-22-31-11-31 0C-22 1-10-6-8-25Z" fill="#4a3d3a"/>' : sia ? '<path d="M0-14C15-14 19 6 13 15Q0 24-13 15C-19 6-15-14 0-14Z" fill="#6d4c3a" opacity=".55"/>' : '';
    const m = tinta(MUSO), taglio = m.indexOf('<path d="M-8-25'), chiaro = ['nero'].includes(x.colore); // le macchie stanno sotto baffi e occhi
    const faccia = m.slice(0, taglio) + viso + m.slice(taglio), occhi = chiaro ? '#f5d76a' : '#2b1a12', palpebre = tre ? ['#4a3d3a', '#d8843c'] : [a, a];
    return `<svg viewBox="-6 -38 168 114" aria-hidden="true" class="${desto ? 'desto' : ''}">${dietro}<g transform="translate(0 ${-su}) translate(78 72) scale(${s}) translate(-78 -72)"><g class="corpo-g"><path class="coda" d="M124 62C152 66 150 42 132 46" fill="none" stroke="${sia ? b : a}" stroke-width="11" stroke-linecap="round"/><path d="M30 72C26 40 58 22 92 26C124 30 136 50 132 72Z" fill="${a}"/>${macchie}<path d="M96 26C124 31 136 50 132 72H100C116 60 114 38 96 26Z" fill="${b}" opacity="${sia ? .16 : .4}"/>${tre || sia ? '' : `<path d="M78 26 81 38M92 26 94 39M106 30 105 42" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`}<path d="M56 72C58 62 76 62 78 72Z" fill="${sia ? b : c}"/></g>${x.cuccia === 'coperta' ? davanti : ''}<g transform="translate(40 49) scale(${t})"><g class="testa">${chiaro ? faccia.replaceAll('#3a2415', '#f1e6d0') : faccia}<g class="occhi"><path d="M-20-7H-6V4H-20Z" fill="${palpebre[0]}"/><path d="M6-7H20V4H6Z" fill="${palpebre[1]}"/>${[-13, 13].map(e => `<circle cx="${e}" cy="-2" r="4.300" fill="${chiaro || (tre && e < 0) ? '#f5d76a' : sia ? '#4a86b8' : occhi}"/>${chiaro || sia || (tre && e < 0) ? `<ellipse cx="${e}" cy="-2" rx="1.500" ry="3.200" fill="#1a1216"/>` : ''}<circle cx="${e - 1.300}" cy="-3.500" r="1.500" fill="#fff"/>`).join('')}</g>${TESTA[testa][2]}</g></g></g>${x.cuccia === 'coperta' ? '' : davanti}</svg>`;
  }
  const mostra = () => { $('micio').innerHTML = gatto() + (g.ciotola ? `<b class="crocche">${g.ciotola}</b>` : ''); $('micio').setAttribute('aria-label', `${g.nome || 'Il gatto'}${g.ciotola ? `, ${g.ciotola} croccantini da dargli` : ''}`); };
  const CROCCA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500C9 3 11 4.500 12 6.500C13 4.500 15 3 17 4.500C20 6 19.500 9 17.500 11C20.500 13 20.500 17.500 17 19C14.500 20 13 18.500 12 17C11 18.500 9.500 20 7 19C3.500 17.500 3.500 13 6.500 11C4.500 9 4 6 7 4.500Z" fill="#b8753a"/><path d="M8 7Q10 7 11 9M8 15Q9 13.500 11 13.500" stroke="#e7b070" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>';

  // ---------- il diario: secondi e volte per ogni app, giorno per giorno ----------
  const D = 'cassetto-diario'; let d = leggi(D, null) || { giorni: {}, app: {} }; // giorni: { data: { id: [secondi, volte] } }, app: { id: [secondi, volte, primo giorno, ultimo giorno] }
  const provata = id => !!d.app[id] || leggi('cassetto-visti', []).includes(id);
  let ora = null, da = 0, corsi = 0, dato = false, prima = false, scritti = 0;
  const conta = () => { if (ora && da) { corsi += (performance.now() - da) / 1000; da = 0; } };
  function annota() {
    if (!ora) return 0; conta(); if (!document.hidden) da = performance.now();
    const s = Math.round(corsi) - scritti; if (s <= 0 || corsi < 15) return 0; // aperta per sbaglio: non conta
    d = leggi(D, d); const o = giorno(), r = ((d.giorni[o] ??= {})[ora] ??= [0, 0]), t = (d.app[ora] ??= [0, 0, o, o]); r[0] += s; t[0] += s; t[3] = o; if (!scritti) { r[1]++; t[1]++; } scritti += s;
    const l = Object.keys(d.giorni).sort(); while (l.length > 400) delete d.giorni[l.shift()]; scrivi(D, d);
    let n = 0; if (corsi >= 60 && !dato) { dato = true; n = prima ? 2 : 1; } n += premi(); if (n) { g.ciotola += n; tieni(); } return n;
  }
  let arrivati = 0;
  CASSETTO.entra = id => { prima = !provata(id); ora = id; corsi = scritti = 0; dato = false; da = performance.now(); };
  CASSETTO.esce = () => { if (!ora) return; const n = annota() + arrivati; arrivati = 0; ora = null; da = 0; mostra(); if (n) dono(n); };
  document.addEventListener('visibilitychange', () => { if (!ora) return; if (document.hidden) arrivati += annota(); else da = performance.now(); if (document.hidden) da = 0; });
  addEventListener('pagehide', () => { if (ora) arrivati += annota(); });
  setInterval(() => { if (ora && !document.hidden) arrivati += annota(); }, 30000);
  async function dono(n) { // i croccantini cadono vicino al gatto
    sveglia(2600); const b = $('micio'); [...Array(Math.min(n, 5))].forEach((_, i) => { const e = document.createElement('i'); e.className = 'cade'; e.innerHTML = CROCCA; e.style.left = 6 + i * 15 + '%'; b.append(e); muovi(e, [{ transform: 'translateY(-70px) rotate(-90deg)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1, offset: .6, easing: 'ease-out' }, { transform: 'translateY(-9px) rotate(20deg)', offset: .78, easing: 'ease-in' }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 380 + i * 90, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'backwards' }); setTimeout(() => e.remove(), 2600); });
    muovi(b.querySelector('.crocche'), [{ transform: 'scale(1)' }, { transform: 'scale(1.35)', offset: .4 }, { transform: 'none' }], { duration: 320, delay: 1000, easing: 'ease-out' });
  }

  // ---------- le tre cose di oggi ----------
  const dopo = (n, k) => { let x = (n * 2654435761 + k * 40503) >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; return (x ^ x >>> 13) >>> 0; };
  const numero = () => { const x = new Date(); return Math.floor(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5); };
  const delGiorno = () => { const x = new Date(); if (x.getMonth() === 11 && [24, 25, 26].includes(x.getDate()) && app.has('panettone')) return app.get('panettone'); return GIOCHI[numero() * 31 % GIOCHI.length]; };
  const fatteOggi = () => Object.entries(d.giorni[giorno()] || {}).filter(([id]) => app.has(id)), minuti = l => l.reduce((n, [, x]) => n + x[0], 0) / 60;
  const lungo = l => l.some(([, x]) => x[0] >= 60);
  const VARIE = [
    { k: 'persone', t: 'Una partita con qualcuno', p: 'In due o in compagnia', v: l => lungo(l.filter(([id]) => ['due', 'compagnia'].includes(app.get(id).gruppo.id))), c: 'due' },
    { k: 'dieci', t: 'Dieci minuti di gioco', p: 'Anche divisi tra più giochi', v: l => minuti(l) >= 10 },
    { k: 'tre', t: 'Tre giochi diversi', p: 'Almeno un minuto ciascuno', v: l => l.filter(([, x]) => x[0] >= 60).length >= 3 },
    ...CATALOGO.filter(x => x.app.length > 4 && !['due', 'compagnia'].includes(x.id)).map(x => ({ k: 'c-' + x.id, t: x.id === 'utili' ? 'Usa un’app utile' : `Un gioco dal cassetto ${x.nome}`, p: 'Scegli tu quale', v: l => lungo(l.filter(([id]) => app.get(id).gruppo.id === x.id)), c: x.id }))
  ];
  function oggi() { // si decidono la mattina e restano quelle fino a mezzanotte
    const o = giorno(); if (g.oggi?.g !== o) { const n = numero(), mai = GIOCHI.filter(a => !provata(a.id)); g.oggi = { g: o, app: delGiorno().id, mai: mai.length ? mai[dopo(n, 7) % mai.length].id : null, k: VARIE[dopo(n, 3) % VARIE.length].k, fatte: [] }; tieni(); }
    const q = g.oggi, l = fatteOggi(), v = VARIE.find(x => x.k === q.k) || VARIE[1], a = app.get(q.app) || delGiorno(), m = app.get(q.mai) || GIOCHI[dopo(numero(), 9) % GIOCHI.length];
    const di = (x, p) => ({ t: x.nome, p, id: x.id, v: lungo(l.filter(([id]) => id === x.id)) });
    return [di(a, 'Il gioco di oggi, lo consiglia il gatto'), di(m, q.mai ? 'Non l’hai mai provato' : 'Tornaci un minuto'), { t: v.t, p: v.p, c: v.c, v: v.v(l) }];
  }
  function premi() { const f = oggi().map((x, i) => x.v ? i : -1).filter(i => i >= 0 && !g.oggi.fatte.includes(i)); if (!f.length) return 0; g.oggi.fatte.push(...f); return f.length * 2 + (g.oggi.fatte.length === 3 ? 3 : 0); }

  // ---------- il foglio del gatto ----------
  const prossimo = () => REGALI.find(x => x.a > g.mangiati);
  function casetta() {
    const f = foglio('gatto', g.nome ? esc(g.nome) : 'Il gatto', '<div class="palco"></div><div class="pappa"></div><h3>Oggi</h3><ul class="oggi"></ul><h3>Il suo guardaroba</h3><div class="armadio"></div><h3>Come si chiama?</h3><input id="nome-gatto" maxlength="16" placeholder="Dagli un nome" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Il nome del gatto">'), q = s => f.querySelector(s);
    let mangia = false, desto = 0;
    const palco = () => { q('.palco').innerHTML = gatto(g, true); };
    const pappa = (arrivo = []) => { const p = prossimo(), da = REGALI.findLast(x => x.a <= g.mangiati)?.a || 0;
      q('.pappa').innerHTML = `${arrivo.length ? `<div class="regalo" role="status">${arrivo.map(x => `<p>${x.eta ? `È cresciuto: adesso è un <b>${x.nome.toLowerCase()}</b>.` : `Nuovo: <b>${x.nome}</b> ${`<button data-metti="${x.t}:${x.k}">Mettilo</button>`}`}</p>`).join('')}</div>` : ''}<p>${eta(g.mangiati)[1]}, ${g.mangiati === 1 ? '1 croccantino mangiato' : g.mangiati + ' croccantini mangiati'}.${p ? ` ${p.a - g.mangiati === 1 ? 'Ne manca 1' : `Ne mancano ${p.a - g.mangiati}`} per: ${p.nome}.` : ' Ha già tutto il guardaroba.'}</p>${p ? `<div class="metro"><i style="width:${(g.mangiati - da) / (p.a - da) * 100}%"></i></div>` : ''}${g.ciotola ? `<button class="grosso" data-a="pappa">${CROCCA}<span>Dagli ${g.ciotola === 1 ? 'il croccantino' : `i ${g.ciotola} croccantini`}</span></button>` : '<p class="vuota">La ciotola è vuota. Un minuto a qualsiasi gioco vale un croccantino, due se non l’avevi mai provato.</p>'}`; };
    const lista = () => { const l = oggi(); q('.oggi').innerHTML = l.map(x => { const dentro = `${x.id ? disegno(x.id) : POMELLI(x.c || 'preferiti')}<span>${x.t}<small>${x.p}</small></span><em>${x.v ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13 10 18 19 7"/></svg><u>Fatto</u>' : `+2 ${CROCCA}<u>croccantini</u>`}</em>`; return `<li${x.v ? ' class="fatto"' : ''}>${x.id ? `<a class="icona" href="${app.get(x.id).url}" data-id="${x.id}">${dentro}</a>` : x.c ? `<button class="icona" data-c="${x.c}">${dentro}</button>` : `<div class="icona">${dentro}</div>`}</li>`; }).join('') + `<li class="tutte">${l.every(x => x.v) ? 'Tutte e tre fatte. Domani ne arrivano altre.' : 'Se le fai tutte e tre, altri 3 croccantini.'}</li>`; };
    const armadio = () => { q('.armadio').innerHTML = [['testa', 'In testa'], ['cuccia', 'Dove dorme'], ['colore', 'Di che colore']].map(([t, n]) => `<h4>${n}</h4><div class="capi">${Object.entries(COSE[t]).sort((a, b) => (mio(t, b[0]) - mio(t, a[0])) || a[1][1] - b[1][1]).filter(([k, v]) => v[1] < 1e9 || mio(t, k)).map(([k, v]) => { const si = mio(t, k); return `<button data-t="${t}" data-k="${k}" aria-pressed="${g[t] === k}"${si ? '' : ' disabled'}>${gatto({ ...g, mangiati: Math.max(150, 0), testa: 'niente', cuccia: 'niente', [t]: k }, false)}<span>${v[0]}</span>${si ? '' : `<small>a ${v[1]} croccantini</small>`}</button>`; }).join('')}</div>`).join(''); };
    const metti = (t, k) => { if (!mio(t, k)) return; g[t] = k; tieni(); palco(); mostra(); f.querySelectorAll(`.armadio [data-t="${t}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k))); const e = q('.palco svg'); muovi(e, [{ transform: 'scale(1)' }, { transform: 'scale(1.05,.94)', offset: .35 }, { transform: 'scale(.98,1.03)', offset: .7 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); };
    async function nutri() {
      if (mangia || !g.ciotola) return; mangia = true; const n = g.ciotola, prima = g.mangiati, e0 = eta(prima); g.ciotola = 0; g.mangiati += n; tieni(); // prima si salva, poi si fa vedere
      const p = q('.palco'), b = q('[data-a=pappa]').getBoundingClientRect(), t = p.querySelector('.testa').getBoundingClientRect(), qui = p.getBoundingClientRect(), quante = Math.min(n, 9); q('.corpo').scrollTo({ top: 0 });
      const voli = [...Array(calmo ? 0 : quante)].map((_, i) => { const c = document.createElement('i'); c.className = 'vola'; c.innerHTML = CROCCA; p.append(c); const x = t.left + t.width / 2 - qui.left - 11, y = t.bottom - qui.top - 24, x0 = qui.width / 2 - 11 + (i % 3 - 1) * 46, y0 = Math.min(b.top, innerHeight) - qui.top;
        return muovi(c, [{ transform: `translate(${x0}px,${y0}px)`, opacity: 1, easing: 'cubic-bezier(.2,.7,.5,1)' }, { transform: `translate(${(x0 + x) / 2}px,${y - 62}px) rotate(160deg)`, opacity: 1, offset: .55, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${x}px,${y}px) rotate(300deg) scale(.5)`, opacity: 1 }], { duration: 460, delay: i * 130, fill: 'both' }).then(() => { c.remove(); muovi(p.querySelector('.testa'), [{ transform: 'none' }, { transform: 'translateY(3px) scale(1.06,.93)', offset: .5 }, { transform: 'none' }], { duration: 120, easing: 'ease-out' }); }); });
      await Promise.all(voli); if (!f.open) { mangia = false; return mostra(); }
      const e1 = eta(g.mangiati), arrivo = [...(e1 !== e0 ? [{ eta: 1, nome: e1[1] }] : []), ...REGALI.filter(x => x.a > prima && x.a <= g.mangiati)]; palco(); pappa(arrivo); armadio(); mostra(); mangia = false;
      muovi(q('.palco svg'), arrivo.length ? [{ transform: 'none' }, { transform: 'scale(1.06,.92)', offset: .2 }, { transform: 'translateY(-16px) scale(.97,1.05)', offset: .5 }, { transform: 'scale(1.04,.95)', offset: .8 }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'scale(1.04,.96)', offset: .5 }, { transform: 'none' }], { duration: arrivo.length ? 520 : 260, easing: 'ease-in-out' }); muovi(q('.regalo'), [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
    }
    f.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.a === 'pappa') nutri(); if (b.dataset.t) metti(b.dataset.t, b.dataset.k); if (b.dataset.metti) { metti(...b.dataset.metti.split(':')); b.remove(); } if (b.dataset.c) { f.close(); location.hash = 'c-' + b.dataset.c; } });
    q('.palco').onclick = () => { const t = q('.palco .testa'); muovi(t, [{ transform: 'none' }, { transform: 'rotate(-7deg)', offset: .3 }, { transform: 'rotate(5deg)', offset: .7 }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' }); };
    const n = q('#nome-gatto'); n.value = g.nome; n.oninput = () => { g.nome = n.value.trim(); tieni(); q('.testa h2').textContent = g.nome || 'Il gatto'; mostra(); }; n.onkeydown = ev => { if (ev.key === 'Enter') n.blur(); };
    const ora = premi(); if (ora) { g.ciotola += ora; tieni(); mostra(); } palco(); pappa(); lista(); armadio();
  }
  $('micio').onclick = () => { sveglia(); casetta(); };

  // ---------- il diario ----------
  const durata = s => { const m = Math.round(s / 60); return m < 1 ? 'meno di un minuto' : m < 60 ? (m === 1 ? '1 minuto' : m + ' minuti') : `${Math.floor(m / 60)} ${m < 120 ? 'ora' : 'ore'}${m % 60 ? ` e ${m % 60}` : ''}`; };
  function diario() {
    d = leggi(D, d); const sett = [-6, -5, -4, -3, -2, -1, 0].map(n => { const k = giorno(n), l = Object.entries(d.giorni[k] || {}).filter(([id]) => app.has(id)); return { n, s: l.reduce((t, [, x]) => t + x[0], 0), l }; }), alto = Math.max(...sett.map(x => x.s), 60), tot = sett.reduce((t, x) => t + x.s, 0), diversi = new Set(sett.flatMap(x => x.l.map(([id]) => id))).size;
    const piu = Object.entries(d.app).filter(([id]) => app.has(id)).sort((a, b) => b[1][0] - a[1][0]).slice(0, 5), nomi = sett.map(x => { const q = new Date(); q.setDate(q.getDate() + x.n); return q.toLocaleDateString('it', { weekday: 'short' }).slice(0, 3); });
    const f = foglio('diario', 'Diario', `${tot ? `<h3>Ultimi sette giorni</h3><p>${durata(tot)[0].toUpperCase() + durata(tot).slice(1)}, ${diversi === 1 ? 'una app' : diversi + ' app diverse'}.</p><ol class="giorni">${sett.map((x, i) => `<li${x.n ? '' : ' class="adesso"'}><b>${x.s ? Math.max(1, Math.round(x.s / 60)) : ''}</b><i style="height:${x.s ? Math.max(5, x.s / alto * 100) : 0}px"></i><span>${x.n ? nomi[i] : 'oggi'}</span></li>`).join('')}</ol><p class="nota">I numeri sono minuti.</p>` : '<p>Il diario si scrive da solo: apri un gioco e qui trovi quanto avete giocato, a che cosa e che cosa vi resta da scoprire.</p>'}
${piu.length ? `<h3>I più giocati</h3><ol class="podio">${piu.map(([id, x]) => `<li><a class="icona" href="${app.get(id).url}" data-id="${id}">${disegno(id)}<span>${app.get(id).nome}<small>${durata(x[0])}, ${x[1] === 1 ? 'una volta' : x[1] + ' volte'}</small></span></a></li>`).join('')}</ol>` : ''}
<h3>Che cosa avete già provato</h3><ul class="scoperti">${CATALOGO.filter(x => x.app.length).map(x => { const n = x.app.filter(a => provata(a.id)).length, t = x.app.length; return `<li><button data-c="${x.id}"${n === t ? ' class="pieno"' : ''}>${POMELLI(x.id)}<span>${x.nome}</span><b>${n === t ? 'Tutti' : `${n} di ${t}`}</b><i class="metro"><i style="width:${n / t * 100}%"></i></i></button></li>`; }).join('')}</ul>`);
    f.addEventListener('click', ev => { const b = ev.target.closest('[data-c]'); if (b) { f.close(); location.hash = 'c-' + b.dataset.c; } }); CASSETTO.inDiario?.(f.querySelector('.corpo'));
  }
  $('attrezzi').addEventListener('click', ev => { if (ev.target.closest('button')?.dataset.f === 'diario') diario(); });
  mostra();
}
