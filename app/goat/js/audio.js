// Suoni fatti in casa, spenti all'avvio: pubblico, calcio, fischietto, legno, rete.
const Suono = (() => {
  let ac, acceso = false, folla, rumore;
  function apri() {
    ac = new AudioContext(); rumore = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = rumore.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .97 + (Math.random() * 2 - 1) * .2; d[i] = l; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), f2 = ac.createBiquadFilter(); s.buffer = rumore; s.loop = true; f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = .6; f2.type = 'lowpass'; f2.frequency.value = 1700; folla = ac.createGain(); folla.gain.value = 0; s.connect(f).connect(f2).connect(folla).connect(ac.destination); s.start();
  }
  const nota = (a, b, d, v, tipo = 'sine', t = 0) => { const o = ac.createOscillator(), g = ac.createGain(), k = ac.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(a, k); o.frequency.exponentialRampToValueAtTime(b, k + d); g.gain.setValueAtTime(v, k); g.gain.exponentialRampToValueAtTime(.0005, k + d); o.connect(g).connect(ac.destination); o.start(k); o.stop(k + d); };
  const soffio = (fr, d, v) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), k = ac.currentTime; s.buffer = rumore; f.type = 'highpass'; f.frequency.value = fr; g.gain.setValueAtTime(v, k); g.gain.exponentialRampToValueAtTime(.0005, k + d); s.connect(f).connect(g).connect(ac.destination); s.start(k, Math.random() * 2); s.stop(k + d); };
  const X = {
    calcio() { nota(170, 48, .16, .5); soffio(900, .07, .5); }, rete() { soffio(1800, .4, .55); }, legno() { nota(920, 860, .5, .18, 'triangle'); nota(1730, 1690, .35, .08); }, guanti() { nota(210, 90, .1, .35, 'triangle'); soffio(500, .1, .5); }, bersaglio() { nota(660, 660, .18, .12, 'triangle'); nota(990, 990, .3, .12, 'triangle', .09); },
    fischio() { for (const t of [0, .16]) { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), k = ac.currentTime + t, d = t ? .32 : .1; o.type = 'square'; o.frequency.value = 2350; l.frequency.value = 38; lg.gain.value = 110; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(.022, k); g.gain.exponentialRampToValueAtTime(.0005, k + d); o.connect(g).connect(ac.destination); for (const q of [o, l]) { q.start(k); q.stop(k + d); } } },
    boato() { const k = ac.currentTime, g = folla.gain; g.cancelScheduledValues(k); g.setTargetAtTime(.75, k, .09); g.setTargetAtTime(.13, k + 1.7, .9); }, ohh() { const k = ac.currentTime, g = folla.gain; g.cancelScheduledValues(k); g.setTargetAtTime(.36, k, .12); g.setTargetAtTime(.13, k + .6, .5); }
  };
  return {
    get acceso() { return acceso; }, di(n) { if (acceso && ac) try { X[n](); } catch {} },
    cambia() { acceso = !acceso; try { if (acceso) { ac || apri(); ac.resume(); folla.gain.setTargetAtTime(.13, ac.currentTime, .4); } else ac.suspend(); } catch { acceso = false; } return acceso; },
    pausa(p) { if (ac && acceso) p ? ac.suspend() : ac.resume(); }
  };
})();
