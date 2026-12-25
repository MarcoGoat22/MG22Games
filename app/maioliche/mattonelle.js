// Le mattonelle dipinte: ogni motivo è disegnato su tela una volta sola e poi riusato
const MAT = (() => {
  const BL = '#1d4fa3', NO = '#173a7a', GI = '#f7c22e', AR = '#ee7d2b', VE = '#3f8f4f', RO = '#c93a35', BI = '#fbfdff', CE = '#5fb4de', G = Math.PI * 2;
  const quattro = (c, f) => { for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); f(i); c.restore(); } };
  const petalo = (c, x, y, w, h, col, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.beginPath(); c.moveTo(0, -h); c.quadraticCurveTo(w, 0, 0, h); c.quadraticCurveTo(-w, 0, 0, -h); c.fillStyle = col; c.fill(); c.restore(); };
  const tondo = (c, x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, G); c.fillStyle = col; c.fill(); };
  const angoli = (c, r, col) => quattro(c, () => { c.beginPath(); c.moveTo(-50, -50); c.arc(-50, -50, r, 0, Math.PI / 2); c.fillStyle = col; c.fill(); });
  const M = [
    [BI, c => { angoli(c, 20, BL); angoli(c, 12, GI); quattro(c, () => petalo(c, 0, -21, 15, 19, BL)); quattro(c, () => { c.rotate(Math.PI / 4); petalo(c, 0, -20, 7, 13, CE); }); tondo(c, 0, 0, 7.5, GI); }],
    [GI, c => { quattro(c, () => { c.beginPath(); c.moveTo(0, -40); c.lineTo(12, -12); c.lineTo(-12, -12); c.fillStyle = BL; c.fill(); }); c.fillStyle = BL; c.fillRect(-13, -13, 26, 26); tondo(c, 0, 0, 9, BI); tondo(c, 0, 0, 4.5, AR); angoli(c, 15, AR); quattro(c, () => tondo(c, -26, -26, 4, BI)); }],
    [AR, c => { for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * G / 12); petalo(c, 0, -28, 6, 13, i % 2 ? BI : GI); c.restore(); } tondo(c, 0, 0, 16, GI); tondo(c, 0, 0, 10, RO); angoli(c, 13, BI); }],
    [VE, c => { quattro(c, () => { c.rotate(Math.PI / 4); petalo(c, 0, -30, 15, 24, '#a9d37c'); petalo(c, 0, -30, 5, 20, '#2f6f3e'); }); quattro(c, () => petalo(c, 0, -30, 8, 13, BI)); tondo(c, 0, 0, 9, GI); }],
    [CE, c => { c.lineWidth = 7; c.strokeStyle = BI; c.lineCap = 'butt'; for (const y of [-34, -12, 10, 32]) { c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(-50 + i * 25, y + 5); c.arc(-37.5 + i * 25, y + 5, 12.5, Math.PI, 0); } c.stroke(); } c.lineWidth = 3; c.strokeStyle = NO; for (const y of [-34, -12, 10, 32]) { c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(-44 + i * 25, y + 6); c.arc(-37.5 + i * 25, y + 6, 6.5, Math.PI, 0); } c.stroke(); } }],
    [RO, c => { c.lineWidth = 5; c.strokeStyle = '#f8b9a0'; quattro(c, () => { c.beginPath(); c.arc(-50, -50, 34, 0, Math.PI / 2); c.stroke(); }); quattro(c, () => petalo(c, 0, -20, 12, 17, BI)); quattro(c, () => { c.rotate(Math.PI / 4); petalo(c, 0, -14, 6, 9, GI); }); tondo(c, 0, 0, 6, BL); angoli(c, 13, GI); }],
    [NO, c => { c.save(); c.rotate(Math.PI / 4); c.strokeStyle = CE; c.lineWidth = 4; c.strokeRect(-25, -25, 50, 50); c.restore(); quattro(c, () => { c.rotate(Math.PI / 4); petalo(c, 0, -15, 11, 13, BI); }); tondo(c, 0, 0, 5.5, AR); angoli(c, 16, BI); angoli(c, 9, AR); }]
  ];
  const TINTE = [BL, GI, AR, VE, CE, RO, NO];
  function limone(c) { c.save(); c.rotate(-.5); c.beginPath(); c.moveTo(-34, 4); c.quadraticCurveTo(-28, -2, -24, -6); c.bezierCurveTo(-16, -26, 16, -26, 23, -5); c.quadraticCurveTo(29, 0, 33, 4); c.quadraticCurveTo(28, 9, 23, 13); c.bezierCurveTo(14, 32, -16, 32, -24, 14); c.quadraticCurveTo(-28, 10, -34, 4); c.fillStyle = GI; c.fill(); c.lineWidth = 3.5; c.strokeStyle = '#b57a0c'; c.stroke(); c.beginPath(); c.moveTo(-17, 2); c.bezierCurveTo(-12, -14, 0, -15, 7, -13); c.lineWidth = 5; c.lineCap = 'round'; c.strokeStyle = '#fff3b0'; c.stroke(); c.restore(); petalo(c, 23, -27, 11, 18, VE, 1.05); petalo(c, 6, -36, 7, 12, '#a9d37c', .5); }
  const mem = {};
  // k: 0-6 motivo, più 10 = con il limone sopra; lato in pixel veri
  function tessera(k, lato) { const id = k + '/' + lato; if (mem[id]) return mem[id]; const t = document.createElement('canvas'); t.width = t.height = lato; const c = t.getContext('2d'), s = lato / 100, r = 9; c.scale(s, s); const forma = () => { c.beginPath(); c.roundRect(3, 3, 94, 94, r); };
    c.save(); forma(); c.clip(); c.translate(50, 50); const m = M[k % 10]; c.fillStyle = k > 9 ? '#fbfdff' : m[0]; c.fillRect(-50, -50, 100, 100); if (k > 9) { angoli(c, 17, TINTE[k % 10]); limone(c); } else m[1](c);
    c.translate(-50, -50); const g = c.createLinearGradient(0, 0, 100, 100); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(.38, 'rgba(255,255,255,.04)'); g.addColorStop(1, 'rgba(10,20,60,.2)'); c.fillStyle = g; c.fillRect(0, 0, 100, 100); c.restore();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(7, 90); c.lineTo(7, 14); c.quadraticCurveTo(7, 7, 14, 7); c.lineTo(90, 7); c.stroke(); c.strokeStyle = 'rgba(10,20,60,.32)'; c.beginPath(); c.moveTo(93, 12); c.lineTo(93, 86); c.quadraticCurveTo(93, 93, 86, 93); c.lineTo(12, 93); c.stroke();
    return mem[id] = t; }
  return { tessera, TINTE, limone, M };
})();
