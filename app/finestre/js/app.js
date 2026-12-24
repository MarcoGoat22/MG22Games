"use strict";
/* Finestre: galleria, schermo intero, salvataggio, cambio automatico. */
{
  const $ = s => document.querySelector(s), doc = document.documentElement, corpo = document.body;
  const CHIAVE = 'finestre-1';
  const vuoto = () => ({ v: 1, inizio: {}, cure: {}, segni: {}, scelti: [], ultimo: '', opz: { luce: 'vera', meteo: 'vero', orologio: false, cambio: 0, suono: false, musica: false, volume: .6 }, agg: 0 });
  let D = vuoto(), db = null, rif = null, letto = false, timerSalva;
  const unisci = o => { const b = vuoto(); return { ...b, ...o, inizio: { ...(o?.inizio || {}) }, cure: { ...(o?.cure || {}) }, segni: { ...(o?.segni || {}) }, scelti: [...(o?.scelti || [])], opz: { ...b.opz, ...(o?.opz || {}) } }; };
  try { const x = JSON.parse(localStorage.getItem(CHIAVE)); if (x) D = unisci(x); } catch { }

  /* ---------- giorni ---------- */
  const oggiStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const daStr = s => { const [a, m, g] = s.split('-').map(Number); return new Date(a, m - 1, g); };
  const giornoDi = id => { const s = D.inizio[id] || D.inizio._; if (!s) return 1; const o = new Date(); return max(1, round((new Date(o.getFullYear(), o.getMonth(), o.getDate()) - daStr(s)) / 864e5) + 1); };
  /* ogni giorno in cui te ne prendi cura vale mezzo giorno di crescita in piu' */
  const extra = id => (D.cure[id]?.n || 0) * .5, crescita = id => giornoDi(id) + floor(extra(id));
  const parteDelGiorno = () => { const d = new Date(); return (d.getHours() * 60 + d.getMinutes()) / 1440; };
  const meteoOggi = () => { if (D.opz.meteo !== 'vero') return D.opz.meteo; const d = new Date(), q = h1(giornoAnno(d) * 3 + floor(d.getHours() / 6)); return q > .74 ? ([11, 0, 1].includes(d.getMonth()) ? 'neve' : 'pioggia') : 'sereno'; };

  /* ---------- salvataggio: nel browser subito, nell'artefatto appena possibile ---------- */
  const salva = (tocca = true) => {
    if (tocca) D.agg = Date.now();
    try { localStorage.setItem(CHIAVE, JSON.stringify(D)); } catch { }
    if (!rif || !letto) return; clearTimeout(timerSalva);
    timerSalva = setTimeout(async () => { try { await rif.set(JSON.parse(JSON.stringify(D))); } catch (e) { console.info('salvataggio rimandato', e?.message || e); } }, 700);
  };
  if (!D.inizio._) { D.inizio._ = oggiStr(); salva(false); }
  const collega = async () => {
    const c = window.claude; if (!c?.use) return;
    try {
      const [d, u] = await Promise.all([c.use('db'), c.use('user')]); if (!d || !u) return; const id = await u.id(); if (!id) return;
      db = d; rif = d.doc(`data/users/${id}/finestre/stato`);
      const s = await rif.get();
      if (s.exists) {
        const x = unisci(s.data()), nuovo = x.agg >= D.agg ? x : D, vecchio = nuovo === x ? D : x;
        /* il primo giorno e' sempre il piu' lontano; le ripartenze dei singoli ambienti seguono la versione piu' recente */
        const p = [x.inizio._, D.inizio._].filter(Boolean).sort()[0]; D = unisci(nuovo); D.inizio._ = p; if (!D.ultimo) D.ultimo = vecchio.ultimo; letto = true;
      } else if (!s.metadata?.fromCache) letto = true;
      if (letto) salva(false); if (vista === 'galleria') galleria(); else apri(attuale.id, true); applicaOpz();
    } catch (e) { console.info('archivio non disponibile', e?.message || e); }
  };

  /* ---------- scena a schermo pieno ---------- */
  const tl = $('#scena'), g = tl.getContext('2d', { alpha: false });
  let vista = 'galleria', attuale = null, ist = null, S = null, t = 0, prima = 0, sbircia = 0, ultimoCambio = 0, misura = '', dissolvi = null;
  const giornoVisto = () => sbircia ? sbircia + floor(extra(attuale.id)) : crescita(attuale.id);
  const misure = (w, h) => { const ar = w / h; return ar >= 1 ? { H: 900, W: round(900 * ar) } : { W: 640, H: round(640 / ar) }; };
  const prepara = () => {
    const w = innerWidth, h = innerHeight, m = misure(w, h), tocco = matchMedia('(pointer:coarse)').matches;
    let dpr = min(devicePixelRatio || 1, 2); const tetto = tocco ? 2.2e6 : 3.6e6; if (w * h * dpr * dpr > tetto) dpr = sqrt(tetto / (w * h));
    tl.width = round(w * dpr); tl.height = round(h * dpr); misura = w + 'x' + h;
    S?.butta(); S = new Strati(); mondo(); ist = attuale.crea(S);
  };
  const mondo = () => { const m = misure(innerWidth, innerHeight); E.W = m.W; E.H = m.H; E.px = tl.width / m.W; E.giorno = giornoVisto(); E.gf = E.giorno + (sbircia ? .5 : parteDelGiorno()); E.segni = D.segni[attuale.id]; E.meteo = meteoOggi(); aggiornaLuce(new Date(), attuale.luce || (D.opz.luce === 'vera' ? '' : D.opz.luce)); };
  let chiaveMondo = '';
  const passo = ora => {
    requestAnimationFrame(passo); if (vista !== 'scena' || document.hidden) { prima = ora; return; }
    if (ora - prima < 30) return; const dt = min(.1, (ora - prima) / 1000); prima = ora; t += dt;
    if (misura !== innerWidth + 'x' + innerHeight) prepara(); else mondo();
    const k = E.giorno + E.meteo + E.mese; if (k !== chiaveMondo) { if (chiaveMondo && ist) { S.butta(); ist = attuale.crea(S); } chiaveMondo = k; scritte(); }
    g.setTransform(E.px, 0, 0, E.px, 0, 0); g.globalAlpha = 1; ist.disegna(g, t, dt); FX.disegna(g, t, dt);
    if (dissolvi) { dissolvi.a -= dt / 1.4; if (dissolvi.a <= 0) dissolvi = null; else { g.globalAlpha = liscia(0, 1, dissolvi.a); g.drawImage(dissolvi.c, 0, 0, E.W, E.H); g.globalAlpha = 1; } }
    if (D.opz.cambio && !sbircia && ora - ultimoCambio > D.opz.cambio * 6e4 && !$('#pannello').open) vicino(1, true);
    if (D.opz.orologio) orologio();
  };
  const minu = s => s.startsWith('Claude') ? s : s[0].toLowerCase() + s.slice(1);
  const scritte = () => { const G = giornoVisto(); $('#nome').textContent = attuale.nome; $('#giorno').textContent = `Giorno ${sbircia || giornoDi(attuale.id)}, ${minu(attuale.stato(G))}`; $('#oggi').textContent = sbircia ? 'Uno sguardo avanti nel tempo' : attuale.oggi(G); $('#tocco').textContent = attuale.tocco || ''; const b = $('#b-cura'); b.hidden = !attuale.cura; if (attuale.cura) b.textContent = attuale.cura[0]; };
  const apri = (id, zitto) => {
    const a = AMBIENTI.find(x => x.id === id) || AMBIENTI[0]; if (vista === 'scena' && ist && !zitto) { const c = tela(tl.width, tl.height); c.getContext('2d').drawImage(tl, 0, 0); dissolvi = { c, a: 1 }; } else dissolvi = null; FX.l.length = 0; FX.scroscio = 0;
    attuale = a; sbircia = 0; t = 40 + (Date.now() / 1000) % 5000; ultimoCambio = performance.now(); chiaveMondo = ''; vista = 'scena'; corpo.dataset.vista = 'scena'; ferma(); prepara(); scritte(); mostra(zitto ? 0 : 6500);
    if (D.ultimo !== a.id) { D.ultimo = a.id; salva(); } if (location.hash.slice(1) !== a.id) history.replaceState(null, '', '#' + a.id);
    if (typeof AUDIO !== 'undefined') AUDIO.scena(a, D.opz); stelle();
  };
  const chiudi = () => { vista = 'galleria'; corpo.dataset.vista = 'galleria'; corpo.classList.remove('quieto'); S?.butta(); S = ist = null; dissolvi = null; if (typeof AUDIO !== 'undefined') AUDIO.zitto(); history.replaceState(null, '', location.pathname + location.search); esciPieno(); galleria(); $('#g-' + attuale.id)?.scrollIntoView({ block: 'center' }); };
  const giroScelti = () => { const l = D.scelti.filter(i => AMBIENTI.some(a => a.id === i)); return l.length > 1 ? AMBIENTI.filter(a => l.includes(a.id)) : AMBIENTI; };
  const vicino = (d, auto) => { const l = auto ? giroScelti() : AMBIENTI, i = l.indexOf(attuale); apri(l[(i + d + l.length) % l.length].id); if (auto) mostra(0); };

  /* ---------- comandi che spariscono da soli ---------- */
  let tQuieto; const mostra = (ms = 3500) => { clearTimeout(tQuieto); if (!ms) { corpo.classList.add('quieto'); return; } corpo.classList.remove('quieto'); tQuieto = setTimeout(() => { if (!$('#pannello').open && !document.activeElement?.matches?.('#comandi :focus-visible')) corpo.classList.add('quieto'); }, ms); };
  let mx = 0, my = 0; addEventListener('pointermove', e => { if (vista === 'scena' && e.pointerType === 'mouse' && hypot(e.clientX - mx, e.clientY - my) > 6) { mx = e.clientX; my = e.clientY; mostra(); } });
  let giu = null; tl.addEventListener('pointerdown', e => { giu = [e.clientX, e.clientY]; }); tl.addEventListener('pointerup', e => { if (!giu) return; const dx = e.clientX - giu[0], dy = e.clientY - giu[1]; giu = null; if (!ist?.trascina && abs(dx) > 70 && abs(dx) > abs(dy) * 1.6) vicino(dx < 0 ? 1 : -1); else { const r = tl.getBoundingClientRect(), k = E.W / r.width, fatto = ist?.tocca?.((e.clientX - r.left) * k, (e.clientY - r.top) * k); if (e.pointerType === 'mouse') { if (!fatto) mostra(); } else if (fatto || corpo.classList.contains('quieto')) mostra(4500); else mostra(0); } });
  tl.addEventListener('pointermove', e => { if (ist?.trascina && (e.buttons || e.pointerType === 'touch')) { const r = tl.getBoundingClientRect(), k = E.W / r.width; ist.trascina((e.clientX - r.left) * k, (e.clientY - r.top) * k); } });
  $('#b-cura').addEventListener('click', () => { if (!ist?.cura) return; ist.cura(); mostra(6000); const o = oggiStr(), c = D.cure[attuale.id] || { n: 0, ultimo: '' }; if (c.ultimo !== o && !attuale.senzaBonus) { D.cure[attuale.id] = { n: c.n + 1, ultimo: o }; salva(); setTimeout(() => attuale?.cura && avviso(attuale.cura[1] + (/nnaffi|piovere|mangiare/.test(attuale.cura[0]) ? '. Grazie, così tutto cresce un po’ prima.' : '')), 900); } else setTimeout(() => attuale.cura && avviso(attuale.cura[1]), 900); });
  E.pianta = q => { const l = D.segni[attuale.id] || []; if (sbircia) { avviso('Torna a oggi per piantare un fiore'); return false; } D.segni[attuale.id] = [...l, q].slice(-60); salva(); return true; };
  const esciPieno = () => { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => { }); };
  const pieno = () => { if (document.fullscreenElement) return esciPieno(); const f = doc.requestFullscreen || doc.webkitRequestFullscreen; try { const r = f?.call(doc); r?.catch?.(() => avviso('Qui lo schermo intero non si può aprire')); } catch { avviso('Qui lo schermo intero non si può aprire'); } };
  if (!(doc.requestFullscreen || doc.webkitRequestFullscreen)) $('#b-pieno').hidden = true;
  let tAvv; const avviso = s => { const a = $('#avviso'); a.textContent = s; a.classList.add('su'); clearTimeout(tAvv); tAvv = setTimeout(() => a.classList.remove('su'), 3200); };
  /* tiene acceso lo schermo, dove il browser lo permette */
  let blocco; const sveglio = async () => { try { if (vista === 'scena' && !document.hidden && !blocco) { blocco = await navigator.wakeLock.request('screen'); blocco.addEventListener('release', () => blocco = null); } } catch { } };
  addEventListener('pointerup', sveglio); document.addEventListener('visibilitychange', sveglio);

  const orologio = () => { const d = new Date(), s = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`, o = $('#orologio'); if (o.textContent !== s) { o.textContent = s; const m = d.getMinutes(); o.style.transform = `translate(${-(m % 5) * 3}px,${-(m % 7) * 2}px)`; } };
  const applicaOpz = () => {
    const o = D.opz; $('#orologio').hidden = !o.orologio; for (const n of ['luce', 'meteo', 'cambio']) for (const r of document.querySelectorAll(`[name=${n}]`)) r.checked = r.value === String(o[n]);
    $('#c-orologio').checked = o.orologio; $('#b-suono').setAttribute('aria-pressed', o.suono); $('#b-musica').setAttribute('aria-pressed', o.musica); if (typeof AUDIO !== 'undefined' && vista === 'scena') AUDIO.scena(attuale, o);
    const n = D.scelti.length; $('#nota-cambio').textContent = n > 1 ? `Gira tra i ${n} ambienti con la stella.` : 'Gira tra tutti gli ambienti. Con la stella, nella galleria, scegli solo quelli che vuoi (almeno due).';
  };
  const pann = $('#pannello');
  const apriPannello = () => { const G = giornoDi(attuale.id), r = $('#r-tempo'); r.min = 1; r.max = max(150, G + 60); r.value = sbircia || G; etichetta(); $('#b-riparti').textContent = 'Ricomincia da capo'; $('#b-riparti').dataset.sicuro = ''; applicaOpz(); $('#p-luce').hidden = !!attuale.luce; pann.showModal(); mostra(1e6); };
  const etichetta = () => { const v = +$('#r-tempo').value, G = giornoDi(attuale.id); $('#l-tempo').textContent = v === G ? `Giorno ${v}, oggi` : v > G ? `Giorno ${v}, tra ${v - G} giorn${v - G === 1 ? 'o' : 'i'}` : `Giorno ${v}, com’era`; };
  $('#r-tempo').addEventListener('input', () => { etichetta(); const v = +$('#r-tempo').value; sbircia = v === giornoDi(attuale.id) ? 0 : v; });
  $('#b-oggi').addEventListener('click', () => { sbircia = 0; $('#r-tempo').value = giornoDi(attuale.id); etichetta(); });
  pann.addEventListener('close', () => mostra(2500)); pann.addEventListener('click', e => { if (e.target === pann) pann.close(); }); $('#b-chiudi').addEventListener('click', () => pann.close());
  $('#b-riparti').addEventListener('click', e => { const b = e.currentTarget; if (!b.dataset.sicuro) { b.dataset.sicuro = 1; b.textContent = 'Sicuro? Tocca ancora per ripartire dal giorno 1'; return; } D.inizio[attuale.id] = oggiStr(); delete D.cure[attuale.id]; delete D.segni[attuale.id]; chiaveMondo = '-'; sbircia = 0; salva(); pann.close(); avviso(`${attuale.nome}: si riparte dal giorno 1`); });
  pann.addEventListener('change', e => { const n = e.target.name; if (n === 'luce' || n === 'meteo') D.opz[n] = e.target.value; else if (n === 'cambio') { D.opz.cambio = +e.target.value; ultimoCambio = performance.now(); } else if (e.target.id === 'c-orologio') D.opz.orologio = e.target.checked; else return; salva(); applicaOpz(); });
  $('#b-casa').addEventListener('click', chiudi); $('#b-pieno').addEventListener('click', pieno); $('#b-opz').addEventListener('click', apriPannello); $('#b-prima').addEventListener('click', () => vicino(-1)); $('#b-dopo').addEventListener('click', () => vicino(1));
  for (const [b, k] of [['#b-suono', 'suono'], ['#b-musica', 'musica']]) $(b).addEventListener('click', () => { D.opz[k] = !D.opz[k]; salva(); applicaOpz(); });
  addEventListener('keydown', e => { if (vista !== 'scena' || pann.open) return; if (e.key === 'ArrowRight') vicino(1); else if (e.key === 'ArrowLeft') vicino(-1); else if (e.key === 'Escape' && !document.fullscreenElement) chiudi(); else if (e.key === 'f') pieno(); else mostra(); });

  /* ---------- galleria: ogni quadretto e' l'ambiente vero, disegnato adesso ---------- */
  const coda = []; let gira = false, vivo = null;
  const quadretto = (a, c, animato) => {
    const w = c.width; const imp = SS => { const h = 900; E.W = 1440; E.H = h; E.px = w / 1440; E.giorno = crescita(a.id); E.segni = D.segni[a.id]; E.gf = E.giorno + parteDelGiorno(); E.meteo = meteoOggi(); aggiornaLuce(new Date(), a.luce || (D.opz.luce === 'vera' ? '' : D.opz.luce)); };
    imp(); const SS = new Strati(), i = a.crea(SS), x = c.getContext('2d', { alpha: false }); let tt = 40;
    const f = dt => { imp(); x.setTransform(E.px, 0, 0, E.px, 0, 0); x.globalAlpha = 1; i.disegna(x, tt += dt, dt); };
    f(.05); for (let k = 0; k < 5; k++) f(.1); if (!animato) { SS.butta(); return null; } return { f, via: () => SS.butta() };
  };
  const lavora = () => { if (!coda.length || vista !== 'galleria') { gira = false; coda.length = 0; return; } gira = true; const [a, c] = coda.shift(); try { quadretto(a, c); c.classList.add('pronto'); } catch (e) { console.error(a.id, e); } setTimeout(lavora, 12); };
  const occhi = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting && !e.target.dataset.ok) { e.target.dataset.ok = 1; coda.push([AMBIENTI.find(a => a.id === e.target.dataset.id), e.target]); if (!gira) { gira = true; setTimeout(lavora, 30); } } }, { rootMargin: '250px' });
  const ferma = () => { if (vivo) { cancelAnimationFrame(vivo.r); vivo.q.via(); vivo = null; } };
  const anima = (a, c) => { ferma(); if (!c.dataset.ok || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const q = quadretto(a, c, true); let p = performance.now(); vivo = { q, r: 0, id: a.id }; const giro = o => { if (!vivo || vivo.q !== q) return; vivo.r = requestAnimationFrame(giro); if (o - p < 32) return; q.f(min(.1, (o - p) / 1000)); p = o; }; vivo.r = requestAnimationFrame(giro); };
  const GRUPPI = ['Crescono', 'Animali', 'Acqua', 'Cielo', 'Luoghi'];
  let filtro = 'Tutti';
  const stelle = () => { for (const b of document.querySelectorAll('.stella')) { const si = D.scelti.includes(b.dataset.id); b.setAttribute('aria-pressed', si); } };
  const galleria = () => {
    const m = $('#muro'); m.textContent = ''; $('#oggi-data').textContent = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
    for (const a of AMBIENTI) {
      if (filtro === 'Con la stella' ? !D.scelti.includes(a.id) : filtro !== 'Tutti' && a.gruppo !== filtro) continue; const G = giornoDi(a.id), li = document.createElement('li'); li.id = 'g-' + a.id;
      const b = document.createElement('button'); b.className = 'finestra'; const c = document.createElement('canvas'); c.width = 640; c.height = 400; c.dataset.id = a.id; c.setAttribute('aria-hidden', 'true');
      const h = document.createElement('span'); h.className = 'tit'; h.textContent = a.nome; const p = document.createElement('span'); p.className = 'sta'; const st = a.stato(crescita(a.id)); p.textContent = `Giorno ${G}, ${minu(st)}`; b.append(c, h, p); b.addEventListener('click', () => apri(a.id));
      b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setTimeout(() => { if (b.matches(':hover') && vivo?.id !== a.id && vista === 'galleria') anima(a, c); }, 220); }); b.addEventListener('pointerleave', () => { if (vivo?.id === a.id) ferma(); });
      const s = document.createElement('button'); s.className = 'stella'; s.dataset.id = a.id; s.setAttribute('aria-label', 'Metti nel giro: ' + a.nome); s.title = 'Mettilo nel giro automatico'; s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.3 5.8.7-4.3 4 1.2 5.8L12 16.5l-5.2 2.9L8 13.6l-4.3-4 5.8-.7z"/></svg>';
      s.addEventListener('click', () => { D.scelti = D.scelti.includes(a.id) ? D.scelti.filter(x => x !== a.id) : [...D.scelti, a.id]; salva(); stelle(); giroNota(); if (filtro === 'Con la stella') galleria(); }); li.append(b, s); m.append(li); occhi.observe(c);
    }
    if (!m.children.length) { const p = document.createElement('li'); p.className = 'niente'; p.textContent = 'Tocca la stella su un ambiente per metterlo qui.'; m.append(p); } stelle(); giroNota();
  };
  const giroNota = () => { const n = D.scelti.length; $('#b-avvia').textContent = n > 1 ? `Avvia il giro dei ${n} scelti` : 'Avvia il giro di tutti'; };
  $('#b-avvia').addEventListener('click', () => { if (!D.opz.cambio) D.opz.cambio = 10; salva(); const l = giroScelti(); applicaOpz(); apri(l[floor(Math.random() * l.length)].id); avviso(`Cambia da solo ogni ${D.opz.cambio} minuti`); });
  { const f = $('#filtri'); for (const n of ['Tutti', ...GRUPPI.filter(x => AMBIENTI.some(a => a.gruppo === x)), 'Con la stella']) { const b = document.createElement('button'); b.textContent = n; b.setAttribute('aria-pressed', n === filtro); b.addEventListener('click', () => { filtro = n; for (const x of f.children) x.setAttribute('aria-pressed', x === b); galleria(); }); f.append(b); } }

  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (AMBIENTI.some(a => a.id === h) && h !== attuale?.id) apri(h); });
  addEventListener('resize', () => { if (vista === 'galleria') return; mostra(2500); });
  applicaOpz(); const h = location.hash.slice(1); if (AMBIENTI.some(a => a.id === h)) apri(h); else galleria(); requestAnimationFrame(passo); collega();
  window.FINESTRE = { apri, chiudi, sbircia: n => { sbircia = n; }, stato: () => D, opz: (k, v) => { D.opz[k] = v; applicaOpz(); } };
}
