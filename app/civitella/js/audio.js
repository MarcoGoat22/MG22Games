"use strict";
/* Suoni e musica creati sul momento: nessun file da scaricare. Tutto spento finche' non si tocca il tasto. */
const AUDIO = (() => {
  let ac, amb, mus, fuori, vivi = [], tMus, tEv, chiave = '', suonaMus = false, op = {}, scenaA = null;
  const avvia = () => {
    if (!ac) {
      const K = window.AudioContext || window.webkitAudioContext; if (!K) return false; ac = new K(); fuori = ac.createDynamicsCompressor(); fuori.connect(ac.destination);
      amb = ac.createGain(); amb.gain.value = 0; amb.connect(fuori); mus = ac.createGain(); mus.gain.value = 0;
      const conv = ac.createConvolver(), n = ac.sampleRate * 2.6, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * pow(1 - i / n, 2.8); } conv.buffer = b; const w = ac.createGain(); w.gain.value = .32; mus.connect(fuori); mus.connect(conv); conv.connect(w); w.connect(fuori);
      AUDIO.eco = conv;
    }
    if (ac.state === 'suspended') ac.resume().catch(() => { }); return true;
  };
  let _r; const rumore = () => { if (_r) return _r; const n = ac.sampleRate * 5; _r = ac.createBuffer(1, n, ac.sampleRate); const d = _r.getChannelData(0); let b0 = 0, b1 = 0, b2 = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b0 = .997 * b0 + w * .03; b1 = .985 * b1 + w * .075; b2 = .95 * b2 + w * .15; d[i] = (b0 + b1 + b2 + w * .05) * .55; } const k = 4000; for (let i = 0; i < k; i++) d[i] = d[i] * (i / k) + d[n - k + i] * (1 - i / k); return _r; };
  /* un fruscio filtrato, con un'onda lenta sul volume */
  const fruscio = (tipo, f, q, vol, lfo = 0, prof = 0) => { const s = ac.createBufferSource(); s.buffer = rumore(); s.loop = true; s.playbackRate.value = .9 + Math.random() * .2; const k = ac.createBiquadFilter(); k.type = tipo; k.frequency.value = f; k.Q.value = q; const g = ac.createGain(); g.gain.value = vol; s.connect(k); k.connect(g); g.connect(amb); s.start(0, Math.random() * 4); vivi.push(s); if (lfo) { const o = ac.createOscillator(), a = ac.createGain(); o.frequency.value = lfo; a.gain.value = vol * prof; o.connect(a); a.connect(g.gain); o.start(); vivi.push(o); } return k; };
  const nota = (f, t0, dur, vol, tipo = 'sine', dove = amb, att = .01, f2) => { const o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; o.type = tipo; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + att); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); o.connect(g); if (p) { p.pan.value = Math.random() * 1.2 - .6; g.connect(p); p.connect(dove); } else g.connect(dove); o.start(t0); o.stop(t0 + dur + .05); };
  const caso_ = (a, b) => a + Math.random() * (b - a);
  const uccello = () => { const t = ac.currentTime + .05, b = caso_(2300, 4300), n = 2 + floor(Math.random() * 5), v = caso_(.008, .024); for (let i = 0; i < n; i++) nota(b * caso_(.92, 1.12), t + i * caso_(.09, .17), .1, v, 'sine', amb, .015, b * caso_(.8, 1.3)); };
  const grillo = () => { const t = ac.currentTime + .05, f = caso_(4100, 4700), v = caso_(.004, .01); for (let i = 0; i < 9; i++) nota(f, t + i * .055, .045, v, 'triangle', amb, .008); };
  const bolla = () => { const t = ac.currentTime + .02, n = 1 + floor(Math.random() * 5); for (let i = 0; i < n; i++) { const f = caso_(260, 620); nota(f, t + i * caso_(.05, .13), .09, .035, 'sine', amb, .008, f * 1.9); } };
  const scoppio = () => { const t = ac.currentTime + .01, s = ac.createBufferSource(), g = ac.createGain(), k = ac.createBiquadFilter(); s.buffer = rumore(); k.type = 'bandpass'; k.frequency.value = caso_(900, 3800); k.Q.value = 2; g.gain.setValueAtTime(caso_(.08, .5), t); g.gain.exponentialRampToValueAtTime(.001, t + caso_(.02, .07)); s.connect(k); k.connect(g); g.connect(amb); s.start(t, Math.random() * 4, .1); };
  const goccia = () => { const f = caso_(900, 1900); nota(f, ac.currentTime + .02, .12, .018, 'sine', amb, .003, f * .6); };
  const gabbiano = () => { const t = ac.currentTime + .05; for (let i = 0; i < 3; i++) nota(1150, t + i * .34, .28, .012, 'sawtooth', amb, .05, 780); };
  const campana = () => { for (const [m, v] of [[1, .05], [2.01, .02], [2.76, .012]]) nota(392 * m, ac.currentTime + .05, 3.4, v * .5, 'sine', amb, .005); };
  const rotaia = () => { const t = ac.currentTime + .02; for (const d of [0, .16, .62, .78]) { nota(88, t + d, .1, .13, 'sine', amb, .004, 50); } };
  const cristallo = () => nota(caso_(1, 1.02) * [784, 988, 1175, 1319, 1568][floor(Math.random() * 5)], ac.currentTime + .05, 3, .011, 'sine', amb, .4);
  /* ogni ambiente: fruscii di fondo e piccoli eventi [che cosa, ogni quanti secondi, solo di giorno/notte] */
  const TAV = {
    bosco: [() => fruscio('lowpass', 520, .3, .16, .07, .6), [[uccello, 2.6, 'g'], [grillo, 1.1, 'n']]],
    prato: [() => fruscio('lowpass', 420, .3, .11, .06, .6), [[uccello, 3.4, 'g'], [grillo, .9, 'n']]],
    bolle: [() => { fruscio('lowpass', 210, .5, .5, .09, .3); fruscio('bandpass', 700, 1.2, .03, .2, .5); }, [[bolla, 1.7]]],
    pioggia: [() => { fruscio('highpass', 1500, .2, .17, .05, .2); fruscio('lowpass', 420, .3, .3, .08, .3); }, [[goccia, .5]]],
    mare: [() => { fruscio('lowpass', 480, .3, .62, .1, .72); fruscio('bandpass', 1500, .4, .09, .1, .9); }, [[gabbiano, 17, 'g']]],
    ruscello: [() => { fruscio('bandpass', 950, .5, .22, .3, .15); fruscio('lowpass', 300, .3, .2, .1, .3); }, [[bolla, .8], [uccello, 5, 'g'], [grillo, 2, 'n']]],
    fuoco: [() => { fruscio('lowpass', 260, .4, .42, .35, .3); }, [[scoppio, .16], [scoppio, .7]]],
    vento: [() => { fruscio('bandpass', 380, .9, .3, .05, .75); fruscio('lowpass', 200, .3, .3, .08, .5); }, []],
    neve: [() => { fruscio('bandpass', 300, .7, .2, .05, .7); }, [[cristallo, 7]]],
    spazio: [() => { fruscio('lowpass', 130, .8, .7, .04, .4); for (const f of [55, 82.4, 110.3]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = .035; o.connect(g); g.connect(amb); o.start(); vivi.push(o); } }, [[cristallo, 5]]],
    citta: [() => { fruscio('lowpass', 240, .4, .34, .06, .4); }, [[campana, 46]]],
    borgo: [() => { fruscio('lowpass', 380, .3, .12, .06, .6); }, [[campana, 38], [uccello, 5, 'g'], [grillo, 1.2, 'n']]],
    treno: [() => { fruscio('lowpass', 190, .5, .75, .5, .16); }, [[rotaia, 1.3, '', 1]]],
    valle: [() => { fruscio('lowpass', 420, .3, .1, .06, .6); fruscio('bandpass', 900, .5, .05, .3, .15); fruscio('lowpass', 480, .3, .12, .1, .8); }, [[uccello, 3.6, 'g'], [grillo, 1.4, 'n'], [gabbiano, 31, 'g'], [scoppio, 1.6]]],
    fusa: [() => { fruscio('lowpass', 160, 2, .42, 1.1, .85); fruscio('lowpass', 420, .3, .05, .05, .4); }, []]
  };
  const via = () => { for (const s of vivi) try { s.stop(); } catch { } vivi = []; clearInterval(tEv); };
  const ambienteSu = tipo => {
    via(); const [fondo, ev] = TAV[tipo] || TAV.vento; fondo(); if (E.meteo === 'pioggia' && scenaA?.meteo && tipo !== 'pioggia') fruscio('highpass', 1500, .2, .12, .05, .2);
    const prox = ev.map(e => ac.currentTime + e[1] * Math.random()); tEv = setInterval(() => { if (document.hidden && 0) return; ev.forEach((e, i) => { if (ac.currentTime < prox[i]) return; prox[i] = ac.currentTime + (e[3] ? e[1] : e[1] * caso_(.35, 1.8)); if (e[2] === 'g' && E.notte > .55 || e[2] === 'n' && E.notte < .55) return; e[0](); }); }, 90);
  };
  /* musica: accordi lenti da piano elettrico, basso morbido e qualche nota sopra */
  const GIRI = [[[57, 60, 64, 67], [50, 57, 60, 65], [55, 59, 62, 65], [48, 55, 59, 64]], [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [55, 58, 62, 65]], [[48, 55, 59, 64], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 64]]];
  const hz = m => 440 * pow(2, (m - 69) / 12); let bat = 0, giro = 0, tn = 0;
  const piano = (m, t, d, v) => { const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), k = ac.createBiquadFilter(); k.type = 'lowpass'; k.frequency.setValueAtTime(1700, t); k.frequency.exponentialRampToValueAtTime(500, t + d); o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = hz(m); o2.frequency.value = hz(m) * 2.002; const g2 = ac.createGain(); g2.gain.value = .16; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(k); o2.connect(g2); g2.connect(k); k.connect(g); g.connect(mus); o.start(t); o2.start(t); o.stop(t + d); o2.stop(t + d); };
  const colpo = (t, tipo) => { const s = ac.createBufferSource(), g = ac.createGain(), k = ac.createBiquadFilter(); s.buffer = rumore(); k.type = 'bandpass'; k.frequency.value = tipo ? 5200 : 1500; k.Q.value = .8; g.gain.setValueAtTime(tipo ? .035 : .1, t); g.gain.exponentialRampToValueAtTime(.0005, t + (tipo ? .05 : .16)); s.connect(k); k.connect(g); g.connect(mus); s.start(t, Math.random() * 4, .2); };
  const musica = () => {
    const B = 60 / 66; if (tn < ac.currentTime) tn = ac.currentTime + .1;
    while (tn < ac.currentTime + 1.4) {
      const G = GIRI[giro % 3], a = G[floor(bat / 4) % 4], q = bat % 4; if (q === 0) { a.forEach((m, i) => piano(m, tn + i * .035 + Math.random() * .012, B * 4.6, .075)); nota(hz(a[0] - 12), tn, B * 3, .13, 'sine', mus, .04); nota(48, tn, .22, .22, 'sine', mus, .004, 36); }
      if (q === 2) { colpo(tn, 0); if (Math.random() < .5) nota(hz(a[0] - 12), tn + B * .5, B * 1.4, .08, 'sine', mus, .03); } colpo(tn + B * .58, 1); if (Math.random() < .42) { const sc = [69, 72, 74, 76, 79, 81]; piano(sc[floor(Math.random() * 6)], tn + (Math.random() < .5 ? B * .58 : 0), B * 2.6, .045); }
      tn += B; bat++; if (bat % 32 === 0) giro++;
    }
  };
  const vol = (g, v, s = 1.6) => { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(v, ac.currentTime, s / 3); };
  return {
    scena(a, o) {
      scenaA = a; op = o; if (!o.suono && !o.musica && !ac) return; if (!avvia()) return;
      const k = o.suono ? a.suono + (a.meteo ? E.meteo : '') : ''; if (k !== chiave) { chiave = k; if (o.suono) { vol(amb, 0, .5); setTimeout(() => { if (chiave === k && k) { ambienteSu(a.suono); vol(amb, .85, 2); } }, 350); } else { vol(amb, 0, .6); setTimeout(() => { if (!chiave) via(); }, 900); } }
      if (o.musica !== suonaMus) { suonaMus = o.musica; clearInterval(tMus); if (suonaMus) { tn = 0; tMus = setInterval(musica, 350); musica(); vol(mus, .8, 2); } else vol(mus, 0, .6); }
    },
    /* un suono solo, legato a un gesto: si sente solo se i suoni sono accesi */
    suona(n) { if (!op.suono || !ac) return; ({ campana: () => { campana(); setTimeout(campana, 1500); setTimeout(campana, 3000); }, fusa: () => { const s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime; s.buffer = rumore(); k.type = 'lowpass'; k.frequency.value = 190; o.frequency.value = 23; a.gain.value = .35; g.gain.value = .5; o.connect(a); a.connect(g.gain); s.connect(k); k.connect(g); g.connect(amb); s.start(t); o.start(t); s.stop(t + 3.4); o.stop(t + 3.4); }, fischio: () => { const t = ac.currentTime; for (const f of [466, 587, 698]) { nota(f, t, .7, .03, 'triangle', amb, .06); nota(f, t + .85, 1.5, .03, 'triangle', amb, .06); } }, cristallo, botto: () => { const t = ac.currentTime; nota(120, t, .5, .16, 'sine', amb, .005, 40); for (let i = 0; i < 9; i++) setTimeout(scoppio, 200 + i * 60); } })[n]?.(); },
    zitto() { if (!ac) return; chiave = ''; suonaMus = false; clearInterval(tMus); vol(amb, 0, .5); vol(mus, 0, .5); setTimeout(() => { if (!chiave) via(); }, 800); }, get contesto() { return ac; }
  };
})();
/* il browser fa partire l'audio solo dopo un tocco: al primo gesto si riprende da dove si era */
addEventListener('pointerdown', () => { if (AUDIO.contesto?.state === 'suspended') AUDIO.contesto.resume().catch(() => { }); });
