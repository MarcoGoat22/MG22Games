// La Forchetta di Claude: musica e suoni d'ambiente, generati al momento. Spenti finché non li accendi tu.
(function (G) {
'use strict';
const { M } = G; let ac = null, mus, amb, rumore, riv; const Au = { musica: false, ambiente: false, vMus: .7, vAmb: .7 }; G.AUDIO = Au;
// scala: gradi in semitoni; giri: accordi (grado della scala); passo: suddivisioni per battuta
const BRANI = {
  trattoria:  { bpm: 104, tempi: 3, base: 57, scala: [0, 2, 4, 5, 7, 9, 11], giri: [0, 0, 3, 0, 4, 4, 0, 4], voce: 'corda', acc: 'corda', stile: 'valzer', dens: .62 },
  bar:        { bpm: 78, tempi: 4, base: 53, scala: [0, 2, 4, 5, 7, 9, 11], giri: [1, 4, 0, 5, 1, 4, 2, 5], voce: 'rhodes', acc: 'rhodes', stile: 'lofi', dens: .4, sett: 1 },
  pizzeria:   { bpm: 116, tempi: 3, base: 52, scala: [0, 2, 3, 5, 7, 8, 11], giri: [0, 0, 4, 4, 3, 0, 4, 0], voce: 'corda', acc: 'fisa', stile: 'valzer', dens: .75 },
  sushi:      { bpm: 62, tempi: 4, base: 57, scala: [0, 1, 5, 7, 8], giri: [0, 0, 3, 0, 2, 2, 3, 0], voce: 'corda', acc: 'aria', stile: 'rado', dens: .34 },
  braceria:   { bpm: 88, tempi: 4, base: 50, scala: [0, 2, 3, 5, 7, 9, 10], giri: [0, 0, 6, 6, 3, 3, 0, 0], voce: 'corda', acc: 'corda', stile: 'arpeggio', dens: .4 },
  pesce:      { bpm: 92, tempi: 3, base: 55, scala: [0, 2, 4, 5, 7, 9, 11], giri: [0, 5, 3, 4, 0, 5, 1, 4], voce: 'fisa', acc: 'corda', stile: 'valzer', dens: .5 },
  gelateria:  { bpm: 96, tempi: 4, base: 60, scala: [0, 2, 4, 5, 7, 9, 11], giri: [0, 5, 3, 4, 0, 5, 1, 4], voce: 'carillon', acc: 'carillon', stile: 'arpeggio', dens: .55 },
  pasticceria:{ bpm: 84, tempi: 3, base: 58, scala: [0, 2, 4, 5, 7, 9, 11], giri: [0, 2, 3, 0, 3, 0, 1, 4], voce: 'carillon', acc: 'rhodes', stile: 'valzer', dens: .5, sett: 1 },
  ramen:      { bpm: 74, tempi: 4, base: 50, scala: [0, 3, 5, 7, 10], giri: [0, 0, 2, 2, 3, 3, 0, 0], voce: 'corda', acc: 'rhodes', stile: 'lofi', dens: .42 },
  messicano:  { bpm: 108, tempi: 4, base: 55, scala: [0, 2, 4, 5, 7, 9, 11], giri: [0, 0, 4, 4, 4, 4, 0, 0], voce: 'corda', acc: 'corda', stile: 'bolero', dens: .6 },
  burger:     { bpm: 92, tempi: 4, base: 52, scala: [0, 3, 5, 7, 10], giri: [0, 0, 2, 2, 0, 0, 3, 4], voce: 'corda', acc: 'rhodes', stile: 'lofi', dens: .5 },
  verde:      { bpm: 66, tempi: 4, base: 55, scala: [0, 2, 4, 7, 9], giri: [0, 0, 3, 3, 2, 2, 4, 4], voce: 'marimba', acc: 'aria', stile: 'arpeggio', dens: .36 },
};
const hz = m => 440 * Math.pow(2, (m - 69) / 12), corde = {};
function avvia() {
  if (ac) { ac.resume && ac.resume(); return true; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
  ac = new C(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.connect(ac.destination);
  mus = ac.createGain(); mus.gain.value = 0; mus.connect(comp); amb = ac.createGain(); amb.gain.value = 0; amb.connect(comp);
  const n = ac.sampleRate * 1.6, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8); }
  riv = ac.createConvolver(); riv.buffer = b; const rg = ac.createGain(); rg.gain.value = .28; riv.connect(rg); rg.connect(mus);
  const nn = ac.sampleRate * 4; rumore = ac.createBuffer(1, nn, ac.sampleRate); const d = rumore.getChannelData(0); let l = 0; for (let i = 0; i < nn; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; d[i] = w * .35 + l * 2.2; }
  return true;
}
function corda(m) {   // corda pizzicata (Karplus-Strong)
  if (corde[m]) return corde[m]; const sr = ac.sampleRate, N = Math.round(sr / hz(m)), len = Math.floor(sr * 1.7), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0), r = new Float32Array(N); let p = 0; for (let i = 0; i < N; i++) { const w = Math.random() * 2 - 1; p = p * .55 + w * .45; r[i] = p; }
  const dec = m > 70 ? .4965 : .498; for (let i = 0; i < len; i++) { const k = i % N; d[i] = r[k]; r[k] = (r[k] + r[(k + 1) % N]) * dec; } for (let i = 0; i < 600; i++) d[len - 1 - i] *= i / 600; return corde[m] = b;
}
function nota(v, m, t, dur, vol) {
  const g = ac.createGain(); g.connect(mus); g.connect(riv); const osc = (f, ty, a, det = 0) => { const o = ac.createOscillator(), k = ac.createGain(); o.type = ty; o.frequency.value = f; o.detune.value = det; k.gain.value = a; o.connect(k); k.connect(g); o.start(t); o.stop(t + dur + .7); return o; };
  if (v === 'corda') { const s = ac.createBufferSource(); s.buffer = corda(m); s.connect(g); g.gain.setValueAtTime(vol * 1.5, t); s.start(t); return; }
  const f = hz(m);
  if (v === 'rhodes') { osc(f, 'sine', .8); osc(f * 2, 'sine', .16); osc(f * 4.02, 'sine', .05); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .7, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + dur + .6); }
  if (v === 'carillon') { osc(f * 2, 'sine', .6); osc(f * 5.4, 'sine', .12); osc(f * 4, 'sine', .15); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .55, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + Math.min(dur + .5, 1.6)); }
  if (v === 'marimba') { osc(f, 'sine', .9); osc(f * 3.9, 'sine', .14); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .8, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + .55); }
  if (v === 'fisa') { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; g.disconnect(); g.connect(lp); lp.connect(mus); lp.connect(riv); osc(f, 'sawtooth', .22, -6); osc(f, 'sawtooth', .22, 7); osc(f * 2, 'triangle', .08); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .6, t + .07); g.gain.setValueAtTime(vol * .6, t + Math.max(.08, dur * .8)); g.gain.linearRampToValueAtTime(.0001, t + dur + .12); }
  if (v === 'aria') { osc(f, 'triangle', .3, -5); osc(f, 'sine', .4, 5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .4, t + dur * .4); g.gain.linearRampToValueAtTime(.0001, t + dur + .6); }
}
let brano = null, battuta = 0, prox = 0, orologio = null, motivi = {};
const grado = (b, i) => { const n = b.scala.length; return b.base + b.scala[((i % n) + n) % n] + 12 * Math.floor(i / n); };
function motivo(b, chiave) {   // una frase di due battute, sempre la stessa per ogni sezione
  if (motivi[chiave]) return motivi[chiave]; const r = M.seme(chiave + b.bpm), out = [], n = b.tempi * 2 * 2; let p = 4 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) { const forte = i % 2 === 0; if (r() < b.dens * (forte ? 1.25 : .62)) { p += Math.floor(r() * 5) - 2; p = Math.max(2, Math.min(11, p)); out.push([i / 2, p, forte]); } } return motivi[chiave] = out;
}
function suonaBattuta(b, n, t) {
  const q = 60 / b.bpm, g = b.giri[n % 8], acc = [0, 2, 4].concat(b.sett ? [6] : []).map(k => grado(b, g + k)), h = () => (Math.random() - .5) * .014, sez = 'AABA'[Math.floor(n / 8) % 4];
  nota(b.acc === 'aria' ? 'aria' : b.acc === 'fisa' ? 'corda' : b.acc, grado(b, g) - 12, t, q * b.tempi * .9, .34);
  if (b.stile === 'valzer') for (let k = 1; k < 3; k++) acc.slice(1).forEach(m => nota(b.acc, m, t + k * q + h(), q * .5, .15));
  if (b.stile === 'lofi') { acc.forEach((m, i) => { nota(b.acc, m, t + i * .018, q * 1.8, .17); nota(b.acc, m, t + q * 2.5 + i * .018, q * 1.2, .12); }); for (let k = 0; k < 4; k++) spazzola(t + k * q, k % 2 ? .05 : .025); }
  if (b.stile === 'arpeggio') for (let k = 0; k < b.tempi * 2; k++) nota(b.acc === 'aria' ? 'marimba' : b.acc, acc[[0, 1, 2, 1][k % 4]] + (k > 3 ? 12 : 0), t + k * q / 2 + h(), q * .6, .13);
  if (b.stile === 'bolero') [0, 1, 1.5, 2, 3].forEach((k, i) => acc.slice(i ? 1 : 0).forEach(m => nota(b.acc, m, t + k * q + h(), q * .5, i ? .13 : .18)));
  if (b.stile === 'rado') acc.forEach((m, i) => nota('aria', m, t + i * .1, q * 3.6, .22));
  if (Math.floor(n / 8) % 5 !== 4) motivo(b, sez + (n % 8 === 6 || n % 8 === 7 ? 'z' : '') + (n % 4 < 2 ? 'x' : 'y')).filter(([u]) => Math.floor(u / b.tempi) === n % 2).forEach(([u, p, f]) => nota(b.voce, grado(b, g + p - (b.scala.length > 6 ? 0 : 1)) + (b.voce === 'carillon' ? 0 : 12) - (b.voce === 'rhodes' ? 0 : 0), t + (u % b.tempi) * q + h(), q * .8, f ? .3 : .21));
}
function spazzola(t, v) { const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = rumore; f.type = 'highpass'; f.frequency.value = 5200; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + .12); s.connect(f); f.connect(g); g.connect(mus); s.start(t, Math.random() * 3, .15); }
function programma() { if (!Au.musica || !brano) return; while (prox < ac.currentTime + .7) { suonaBattuta(brano, battuta++, prox); prox += 60 / brano.bpm * brano.tempi; } }
Au.setMusica = v => { if (v && !avvia()) return; Au.musica = v; if (!ac) return; mus.gain.cancelScheduledValues(0); mus.gain.setTargetAtTime(v ? Au.vMus * .8 : 0, ac.currentTime, .25); clearInterval(orologio); if (v) { prox = ac.currentTime + .12; battuta = 0; orologio = setInterval(programma, 180); programma(); } };
// ---------- ambiente ----------
let strati = {}, giroAmb = null;
function strato(k, tipo, f, q, vol, lfo) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = rumore; s.loop = true; s.playbackRate.value = .9 + Math.random() * .2; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(amb); s.start(0, Math.random() * 3); g.gain.setTargetAtTime(vol, ac.currentTime, .8); let o; if (lfo) { o = ac.createOscillator(); const og = ac.createGain(); o.frequency.value = lfo[0]; og.gain.value = vol * lfo[1]; o.connect(og); og.connect(g.gain); o.start(); } return { ferma() { g.gain.setTargetAtTime(0, ac.currentTime, .5); setTimeout(() => { s.stop(); o && o.stop(); }, 2500); } }; }
const RIC = {
  pioggia: () => [strato('p1', 'bandpass', 1900, .35, .22), strato('p2', 'lowpass', 420, .4, .3, [.13, .3])],
  neve: () => [strato('v', 'bandpass', 380, 1.4, .13, [.09, .8])], mare: () => [strato('m', 'lowpass', 620, .3, .3, [.11, .9])],
  voci: () => [strato('a', 'bandpass', 430, 3.5, .15, [.9, .5]), strato('b', 'bandpass', 720, 5, .085, [1.7, .7]), strato('c', 'bandpass', 1150, 6, .04, [2.6, .8])],
  fuoco: () => [strato('f', 'lowpass', 240, .6, .2, [.5, .5])], sfrigola: () => [strato('s', 'highpass', 4200, .4, .022, [.7, .6])],
};
function bip(f, t, d, v, ty = 'sine', f2) { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(amb); o.start(t); o.stop(t + d + .05); }
function soffio(t, d, f, v, ty = 'bandpass') { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = rumore; fl.type = ty; fl.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .2); g.gain.linearRampToValueAtTime(0, t + d); s.connect(fl); fl.connect(g); g.connect(amb); s.start(t, Math.random() * 2, d + .1); }
function dettagli() {   // piccoli rumori sparsi: posate, tazzine, uccellini, legna
  if (!Au.ambiente || !M.S) return; const l = M.qui(), t = ac.currentTime + Math.random() * .8, w = M.meteo(l), f = M.fase().id, gente = f === 'pranzo' || f === 'cena' || f === 'aperitivo', r = Math.random(), ty = l.tipi[0];
  if (r < (gente ? .55 : .25)) { const b = 2200 + Math.random() * 1900; bip(b, t, .16, .028); bip(b * 1.51, t + .004, .1, .015); if (Math.random() < .4) bip(b * .93, t + .11, .14, .02); }
  if (w === 'sole' && f !== 'cena' && f !== 'chiusura' && Math.random() < .3) { const b = 2600 + Math.random() * 900; for (let i = 0; i < 3; i++) bip(b + i * 140, t + i * .11, .08, .016, 'sine', b * 1.25); }
  if (w === 'pioggia') for (let i = 0; i < 4; i++) bip(700 + Math.random() * 1500, t + Math.random(), .05, .012, 'sine', 420);
  if (ty === 'bar' && Math.random() < .14) soffio(t, 1.8, 3400, .06); if ((ty === 'pizzeria' || ty === 'braceria') && Math.random() < .6) for (let i = 0; i < 3; i++) soffio(t + Math.random() * .7, .03, 1700 + Math.random() * 1500, .12);
}
let firmaAmb = '';
Au.aggiorna = () => {
  if (!ac || !M.S) return; const l = M.qui(); if (!l) return; const nb = BRANI[l.tipi[0]]; if (nb !== brano) { brano = nb; motivi = {}; if (Au.musica) { battuta = 0; prox = Math.max(prox, ac.currentTime + .2); } }
  const w = M.meteo(l), f = M.fase().id, vuole = Au.ambiente ? [w === 'pioggia' && 'pioggia', w === 'neve' && 'neve', M.fascia(l.comune) === 'costa' && 'mare', !['preparativi', 'chiusura'].includes(f) && 'voci', ['pizzeria', 'braceria'].includes(l.tipi[0]) && 'fuoco', ['trattoria', 'pesce', 'burger', 'ramen', 'messicano', 'braceria'].includes(l.tipi[0]) && 'sfrigola'].filter(Boolean) : [], k = vuole.join();
  if (k === firmaAmb) return; firmaAmb = k; for (const s in strati) if (!vuole.includes(s)) { strati[s].forEach(x => x.ferma()); delete strati[s]; } for (const s of vuole) if (!strati[s]) strati[s] = RIC[s]();
};
Au.setAmbiente = v => { if (v && !avvia()) return; Au.ambiente = v; if (!ac) return; amb.gain.setTargetAtTime(v ? Au.vAmb : 0, ac.currentTime, .3); clearInterval(giroAmb); if (v) giroAmb = setInterval(dettagli, 1100); Au.aggiorna(); };
Au.volume = (q, v) => { Au[q] = v; if (!ac) return; if (q === 'vMus' && Au.musica) mus.gain.setTargetAtTime(v * .8, ac.currentTime, .1); if (q === 'vAmb' && Au.ambiente) amb.gain.setTargetAtTime(v, ac.currentTime, .1); };
Au.sfx = n => {
  if (!Au.ambiente || !ac) return; const t = ac.currentTime;
  if (n === 'moneta') { bip(1180, t, .12, .05); bip(1760, t + .07, .22, .05); } if (n === 'perfetto') [880, 1109, 1319, 1760].forEach((f, i) => bip(f, t + i * .07, .35, .045)); if (n === 'ding') bip(1568, t, .5, .045); if (n === 'nota') { bip(620, t, .06, .04, 'triangle'); }
  if (n === 'porta') { bip(2093, t, .7, .02); bip(2637, t + .12, .8, .016); } if (n === 'evento') [659, 784, 988].forEach((f, i) => bip(f, t + i * .11, .5, .04)); if (n === 'fusa') { const o = ac.createOscillator(), g = ac.createGain(), a = ac.createOscillator(), ag = ac.createGain(), fl = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 46; fl.type = 'lowpass'; fl.frequency.value = 260; a.frequency.value = 23; ag.gain.value = .12; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .3); g.gain.linearRampToValueAtTime(0, t + 2.6); a.connect(ag); ag.connect(g.gain); o.connect(fl); fl.connect(g); g.connect(amb); o.start(t); a.start(t); o.stop(t + 2.7); a.stop(t + 2.7); }
};
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (Au.musica || Au.ambiente) ac.resume(); });
})(globalThis);
