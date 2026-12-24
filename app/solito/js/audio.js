// Il Solito: musica e suoni d'ambiente, generati al momento. Spenti finché non li accendi tu.
(function (G) {
'use strict';
const { M } = G; const ORA = () => { const h = M.S.ora / 60; return h < 12 ? 'mattina' : h < 17.5 ? 'giorno' : 'sera'; }; let ac = null, nastro, fruscio, mus, amb, rumore, riv; const Au = { musica: false, ambiente: false, vMus: .7, vAmb: .7 }; G.AUDIO = Au;
// musica lo-fi: lenta, ovattata, senza melodie in primo piano. Accordi in semitoni sopra la tonica
const BRANI = {
  mattina: { bpm: 68, base: 53, acc: [[0, 7, 11, 14, 16], [-3, 4, 7, 12, 14], [2, 9, 12, 16, 17], [-5, 5, 9, 12, 14]], note: [12, 14, 16, 19, 21], dens: .2, batte: .8 },
  giorno:  { bpm: 72, base: 51, acc: [[5, 9, 12, 16, 19], [4, 7, 11, 14, 19], [2, 9, 12, 17, 16], [0, 7, 11, 14, 16]], note: [12, 14, 16, 19, 21], dens: .18, batte: 1 },
  sera:    { bpm: 60, base: 50, acc: [[0, 7, 10, 14, 15], [-4, 8, 12, 15, 19], [5, 8, 12, 15, 19], [-2, 5, 10, 14, 17]], note: [12, 15, 17, 19, 22], dens: .14, batte: .7 },
};
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function avvia() {
  if (ac) { ac.resume && ac.resume(); return true; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
  ac = new C(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.connect(ac.destination);
  mus = ac.createGain(); mus.gain.value = 0; mus.connect(comp); amb = ac.createGain(); amb.gain.value = 0; amb.connect(comp);
  const n = ac.sampleRate * 1.6, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8); }
  riv = ac.createConvolver(); riv.buffer = b; const rg = ac.createGain(); rg.gain.value = .28; riv.connect(rg); rg.connect(mus);
  // il nastro: toglie gli acuti e fa ondeggiare appena il suono, come una vecchia cassetta
  nastro = ac.createGain(); const fl = ac.createBiquadFilter(), hp = ac.createBiquadFilter(), rit = ac.createDelay(.1), onda = ac.createOscillator(), og = ac.createGain(); fl.type = 'lowpass'; fl.frequency.value = 1500; fl.Q.value = .3; hp.type = 'highpass'; hp.frequency.value = 55; rit.delayTime.value = .02; onda.frequency.value = .32; og.gain.value = .0011; onda.connect(og); og.connect(rit.delayTime); onda.start(); nastro.connect(rit); rit.connect(fl); fl.connect(hp); hp.connect(mus); hp.connect(riv);
  const nn = ac.sampleRate * 4; rumore = ac.createBuffer(1, nn, ac.sampleRate); const d = rumore.getChannelData(0); let l = 0; for (let i = 0; i < nn; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; d[i] = w * .35 + l * 2.2; }
  return true;
}
const inv = (g, t, su, a, giu) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + su); g.gain.setTargetAtTime(0, t + su, giu); };
function tasto(m, t, dur, vol) {   // piano elettrico morbido
  const f = hz(m), g = ac.createGain(); g.connect(nastro); inv(g, t, .03, vol, dur * .38); for (const [k, a, d] of [[1, .8, -4], [1, .3, 5], [2, .13, 0], [3, .03, 0]]) { const o = ac.createOscillator(), q = ac.createGain(); o.type = k === 1 && d > 0 ? 'triangle' : 'sine'; o.frequency.value = f * k; o.detune.value = d; q.gain.value = a; o.connect(q); q.connect(g); o.start(t); o.stop(t + dur * 1.9 + .3); }
}
function basso(m, t, dur, vol) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = hz(m); inv(g, t, .04, vol, dur * .4); o.connect(g); g.connect(nastro); o.start(t); o.stop(t + dur * 1.8 + .3); }
function cassa(t, v) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(92, t); o.frequency.exponentialRampToValueAtTime(46, t + .11); inv(g, t, .005, v, .075); o.connect(g); g.connect(nastro); o.start(t); o.stop(t + .5); }
function soffice(t, v, f, d) { const s = ac.createBufferSource(), g = ac.createGain(), b = ac.createBiquadFilter(); s.buffer = rumore; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = .7; inv(g, t, .004, v, d); s.connect(b); b.connect(g); g.connect(nastro); s.start(t, Math.random() * 3, d * 7); }
function puntina(v) {   // il fruscio leggero del disco
  if (fruscio) { fruscio.g.gain.setTargetAtTime(v ? 1 : 0, ac.currentTime, .6); return; } if (!v) return; const n = ac.sampleRate * 6, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * .0022; for (let k = 0; k < 34; k++) { const i = Math.floor(Math.random() * (n - 60)), a = .012 + Math.random() * .03; for (let j = 0; j < 40; j++) d[i + j] += a * Math.exp(-j / 7) * (Math.random() * 2 - 1); } const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.connect(g); g.connect(mus); s.start(); fruscio = { g };
}
let brano = null, battuta = 0, prox = 0, orologio = null;
function suonaBattuta(b, n, t) {
  const q = 60 / b.bpm, a = b.acc[n % 4], h = () => (Math.random() - .5) * .022, r = Math.random, sw = .16, giro = Math.floor(n / 4) % 6, vuoto = giro === 5;   // ogni tanto resta solo il piano
  a.slice(1).forEach((k, i) => tasto(b.base + k, t + i * .035 + h() * .5, q * 3.4, .085)); if (r() < .5) a.slice(2).forEach((k, i) => tasto(b.base + k, t + q * 2.5 + sw * q * .5 + i * .02, q * 1.3, .04));
  basso(b.base + a[0] - 12, t, q * 1.7, .24); if (r() < .6) basso(b.base + a[0] - 12 + (r() < .3 ? 7 : 0), t + q * 2.5, q * 1.1, .16);
  if (!vuoto && n > 1) { cassa(t, .3 * b.batte); cassa(t + q * (2.5 + sw / 2), .22 * b.batte); [1, 3].forEach(k => soffice(t + k * q + .012, .085 * b.batte, 1250, .055)); for (let k = 0; k < 8; k++) soffice(t + (k / 2 + (k % 2 ? sw / 2 : 0)) * q + h() * .4, (k % 2 ? .012 : .022) * b.batte, 4200, .018); }
  if (n > 3) for (let k = 0; k < 4; k++) if (r() < b.dens) tasto(b.base + b.note[Math.floor(r() * b.note.length)], t + (k + (r() < .4 ? .5 + sw / 2 : 0)) * q + h(), q * 1.6, .05);
}
function programma() { if (!Au.musica || !brano) return; while (prox < ac.currentTime + .7) { suonaBattuta(brano, battuta++, prox); prox += 240 / brano.bpm; } }
Au.setMusica = v => { if (v && !avvia()) return; Au.musica = v; if (!ac) return; mus.gain.cancelScheduledValues(0); mus.gain.setTargetAtTime(v ? Au.vMus * .8 : 0, ac.currentTime, .25); puntina(v); clearInterval(orologio); if (v) { prox = ac.currentTime + .12; battuta = 0; orologio = setInterval(programma, 180); programma(); } };
// ---------- ambiente ----------
let strati = {}, giroAmb = null;
function strato(k, tipo, f, q, vol, lfo) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = rumore; s.loop = true; s.playbackRate.value = .9 + Math.random() * .2; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(amb); s.start(0, Math.random() * 3); g.gain.setTargetAtTime(vol, ac.currentTime, .8); let o; if (lfo) { o = ac.createOscillator(); const og = ac.createGain(); o.frequency.value = lfo[0]; og.gain.value = vol * lfo[1]; o.connect(og); og.connect(g.gain); o.start(); } return { ferma() { g.gain.setTargetAtTime(0, ac.currentTime, .5); setTimeout(() => { s.stop(); o && o.stop(); }, 2500); } }; }
const RIC = {
  pioggia: () => [strato('p1', 'bandpass', 1900, .35, .22), strato('p2', 'lowpass', 420, .4, .3, [.13, .3])],
  neve: () => [strato('v', 'bandpass', 380, 1.4, .13, [.09, .8])], mare: () => [strato('m', 'lowpass', 520, .3, .13, [.09, .9])],
  voci: () => [strato('a', 'bandpass', 430, 3.5, .1, [.9, .5]), strato('b', 'bandpass', 720, 5, .085, [1.7, .7]), strato('c', 'bandpass', 1150, 6, .04, [2.6, .8])],
  fuoco: () => [strato('f', 'lowpass', 240, .6, .2, [.5, .5])], sfrigola: () => [strato('s', 'highpass', 4200, .4, .022, [.7, .6])],
};
function bip(f, t, d, v, ty = 'sine', f2) { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(amb); o.start(t); o.stop(t + d + .05); }
function soffio(t, d, f, v, ty = 'bandpass') { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = rumore; fl.type = ty; fl.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .2); g.gain.linearRampToValueAtTime(0, t + d); s.connect(fl); fl.connect(g); g.connect(amb); s.start(t, Math.random() * 2, d + .1); }
function dettagli() {   // piccoli rumori sparsi: posate, tazzine, uccellini, legna
  if (!Au.ambiente || !M.S) return; const t = ac.currentTime + Math.random() * .8, w = M.S.meteo, f = M.S.fase, gente = M.clienti.length > 2, r = Math.random(), ty = 'bar';
  if (r < (gente ? .55 : .25)) { const b = 2200 + Math.random() * 1900; bip(b, t, .16, .028); bip(b * 1.51, t + .004, .1, .015); if (Math.random() < .4) bip(b * .93, t + .11, .14, .02); }
  if (w === 'sole' && M.luce() !== 'notte' && Math.random() < .3) { const b = 2600 + Math.random() * 900; for (let i = 0; i < 3; i++) bip(b + i * 140, t + i * .11, .08, .016, 'sine', b * 1.25); }
  if (w === 'pioggia') for (let i = 0; i < 4; i++) bip(700 + Math.random() * 1500, t + Math.random(), .05, .012, 'sine', 420);
  if (ty === 'bar' && Math.random() < .14) soffio(t, 1.8, 3400, .06); if ((ty === 'pizzeria' || ty === 'braceria') && Math.random() < .6) for (let i = 0; i < 3; i++) soffio(t + Math.random() * .7, .03, 1700 + Math.random() * 1500, .12);
}
let firmaAmb = '';
Au.aggiorna = () => {
  if (!ac || !M.S) return; const nb = BRANI[ORA()]; if (nb !== brano) { brano = nb; if (Au.musica) { battuta = 0; prox = Math.max(prox, ac.currentTime + .2); } }
  const vuole = Au.ambiente ? [M.S.meteo === 'pioggia' && 'pioggia', 'mare', M.vista !== 'fuori' && M.clienti.length > 1 && 'voci'].filter(Boolean) : [], k = vuole.join();
  if (k === firmaAmb) return; firmaAmb = k; for (const s in strati) if (!vuole.includes(s)) { strati[s].forEach(x => x.ferma()); delete strati[s]; } for (const s of vuole) if (!strati[s]) strati[s] = RIC[s]();
};
Au.setAmbiente = v => { if (v && !avvia()) return; Au.ambiente = v; if (!ac) return; amb.gain.setTargetAtTime(v ? Au.vAmb : 0, ac.currentTime, .3); clearInterval(giroAmb); if (v) giroAmb = setInterval(dettagli, 1100); Au.aggiorna(); };
Au.volume = (q, v) => { Au[q] = v; if (!ac) return; if (q === 'vMus' && Au.musica) mus.gain.setTargetAtTime(v * .8, ac.currentTime, .1); if (q === 'vAmb' && Au.ambiente) amb.gain.setTargetAtTime(v, ac.currentTime, .1); };
Au.sfx = n => {
  if (!Au.ambiente || !ac) return; const t = ac.currentTime;
  if (n === 'moneta') { bip(1180, t, .12, .05); bip(1760, t + .07, .22, .05); } if (n === 'perfetto') [880, 1109, 1319, 1760].forEach((f, i) => bip(f, t + i * .07, .35, .045)); if (n === 'ding') bip(1568, t, .5, .045); if (n === 'nota') { bip(620, t, .06, .04, 'triangle'); }
  if (n === 'macina') { soffio(t, 1, 2100, .16); soffio(t, .9, 520, .14); } if (n === 'caffe') { soffio(t, 1.7, 900, .1); soffio(t, 1.6, 3600, .03); } if (n === 'vapore') soffio(t, .9, 4200, .1); if (n === 'tazza') { bip(2500, t, .18, .035); bip(3770, t, .1, .018); } if (n === 'carta') for (let i = 0; i < 9; i++) soffio(t + i * .09, .05, 2600, .05); if (n === 'miao') { bip(520, t, .22, .04, 'triangle', 760); bip(760, t + .2, .28, .035, 'triangle', 430); }
  if (n === 'porta') { bip(2093, t, .7, .02); bip(2637, t + .12, .8, .016); } if (n === 'evento') [659, 784, 988].forEach((f, i) => bip(f, t + i * .11, .5, .04)); if (n === 'fusa') { const o = ac.createOscillator(), g = ac.createGain(), a = ac.createOscillator(), ag = ac.createGain(), fl = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 46; fl.type = 'lowpass'; fl.frequency.value = 260; a.frequency.value = 23; ag.gain.value = .12; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .3); g.gain.linearRampToValueAtTime(0, t + 2.6); a.connect(ag); ag.connect(g.gain); o.connect(fl); fl.connect(g); g.connect(amb); o.start(t); a.start(t); o.stop(t + 2.7); a.stop(t + 2.7); }
};
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (Au.musica || Au.ambiente) ac.resume(); });
})(window.IS = window.IS || {});
