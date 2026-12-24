// Il tavolo: fisica del disco e dei battitori, avversario finto, scena 3D vista dall'alto.
const HW = 5, RD = .62, RM = .92, TEMI = { amarena: { nome: 'Amarena', fondo: '#4b0f33', spento: '#6d1c49', sponda: '#f3dcc4', sotto: '#c79a8a', aria: '#2f0820' }, abisso: { nome: 'Abisso', fondo: '#0a3f52', spento: '#125d70', sponda: '#ffd9a0', sotto: '#c4935c', aria: '#062936' }, menta: { nome: 'Pistacchio', fondo: '#1f4a2c', spento: '#2f6b3f', sponda: '#ffe9ec', sotto: '#cf98a6', aria: '#11301b' } };
let scena, T = null, bordo = null, dischi = [], batt = [], pezzi3, SU = null, tema = TEMI.amarena;
const LUC = c => new THREE.MeshStandardMaterial({ color: c, roughness: .28, metalness: 0 }), VL = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3 });
function nasci(tela) {
  palco(tela); const r = P3.r; r.shadowMap.enabled = false; r.toneMappingExposure = 1.05; scena = new THREE.Scene(); scena.add(new THREE.HemisphereLight('#fff', '#b98aa6', 1.25)); for (const k of [-1, 1]) { const l = new THREE.DirectionalLight('#fff', .75); l.position.set(k * 3, 9, k * 5); scena.add(l); } riflessi(scena, '#ffffff', '#c9a6bd', '#5b2a48', .55, [[-4, 7, -5, 3, 5], [4, 7, 5, 3, 5]]);
  scena.add(Luci.crea(tema)); pezzi3 = nuvolaPezzi(scena, 70); for (let i = 0; i < 2; i++) batt.push(battitore(i)); P3.cam.up.set(0, 0, -1); P3.cam.fov = 14; P3.cam.near = 5; P3.cam.far = 400;
}
function battitore(i) {
  const g = new THREE.Group(), m = LUC('#fff'), corpo = new THREE.Mesh(loft([[0, .9, .9], [.12, .92, .92], [.3, .86, .86], [.42, .66, .66], [.55, .6, .6], [.95, .56, .56], [1.12, .4, .4], [1.16, .05, .05]], 40, 4), m), anello = new THREE.Mesh(new THREE.TorusGeometry(.76, .05, 10, 48), new THREE.MeshStandardMaterial({ color: '#fff', roughness: .3, transparent: true, opacity: .55 })); anello.rotation.x = Math.PI / 2; anello.position.y = .4; g.add(corpo, anello); const k = i ? 1 : -1, occhi = [];
  for (const s of [-1, 1]) { const o = new THREE.Group(), b = new THREE.Mesh(sfera(.2, 20, 14), LUC('#fff')), n = new THREE.Mesh(sfera(.105, 16, 12), new THREE.MeshStandardMaterial({ color: '#2b0a1e', roughness: .2 })), l = new THREE.Mesh(sfera(.032, 8, 6), luce('#fff')); n.position.y = .13; l.position.set(.04, .235, -.03); const pu = new THREE.Group(); pu.add(n, l); o.add(b, pu); o.position.set(s * .225, 1.06, k * .2); o.pu = pu; g.add(o); occhi.push(o); }
  scena.add(g); return { i, g, m, occhi, x: 0, z: 0, tx: 0, tz: 0, vx: 0, vz: 0, r: RM, k: 1, col: '#ffc21a', batte: caso(1, 4), umore: 0, colpo: 0 };
}
function disco() {
  const g = new THREE.Group(), c = new THREE.Mesh(unisci3d([[loft([[0, .42, .42], [.05, .6, .6], [.14, .62, .62], [.24, .5, .5], [.29, .34, .34]], 40, 4), '#fff3e2'], [loft([[.24, .3, .3], [.4, .26, .26], [.5, .13, .13], [.52, .01, .01]], 28, 4), '#a8e9f2'], ...Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return [sfera(.062, 10, 8), i % 2 ? '#ff5a4f' : '#ffc21a', [Math.cos(a) * .47, .23, Math.sin(a) * .47]]; })]), VL); g.add(c); scena.add(g); const d = { g, x: 0, z: 0, vx: 0, vz: 0, r: RD, gira: 0, ult: -1, vivo: true, col: '#fff3dc' }; dischi.push(d); return d;
}
function togli(d) { scena.remove(d.g); dischi = dischi.filter(q => q !== d); }
// opz: { porte: [largo giù, largo su] , chiuse }
function apparecchia(opz = {}) {
  dischi.forEach(d => scena.remove(d.g)); dischi = []; Luci.onde = []; const asp = opz.asp || Math.max(1.35, P3.h / P3.w), mz = clamp(Math.round((asp * 11.3 - 1.3) / 2 / PX - .5), 17, 27); T = { hl: (mz + .5) * PX, mz, porta: [4.1, 4.1], chiuse: !!opz.chiuse, scudo: [0, 0], mattoni: [], vmax: opz.vmax || 27, t: 0, fermo: 0, attrito: .32 };
  Luci.mat.uniforms.mezzo.value.set(HW, T.hl); bordi(); batt.forEach((b, i) => { b.x = b.tx = 0; b.z = b.tz = (i ? -1 : 1) * (T.hl - 2.6); b.vx = b.vz = 0; b.r = RM; b.k = 1; b.umore = 0; b.g.visible = true; b.ia = null; }); righe();
}
function bordi() {
  if (bordo) { scena.remove(bordo); bordo.traverse(o => o.geometry?.dispose()); } bordo = new THREE.Group(); const S = .62 , m = LUC(tema.sponda);
  for (const k of [-1, 1]) { const s = new THREE.Shape(), a = HW, b = T.hl, e = S, gu = T.chiuse ? -.15 : T.porta[0] / 2, gs = T.chiuse ? -.15 : T.porta[1] / 2, R = .9, Q = 1.35; s.moveTo(k * gu, b); s.lineTo(k * (a - R), b); s.quadraticCurveTo(k * a, b, k * a, b - R); s.lineTo(k * a, -b + R); s.quadraticCurveTo(k * a, -b, k * (a - R), -b); s.lineTo(k * gs, -b); s.lineTo(k * gs, -b - e); s.lineTo(k * (a + e - Q), -b - e); s.quadraticCurveTo(k * (a + e), -b - e, k * (a + e), -b - e + Q); s.lineTo(k * (a + e), b + e - Q); s.quadraticCurveTo(k * (a + e), b + e, k * (a + e - Q), b + e); s.lineTo(k * gu, b + e); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .1, bevelThickness: .12, bevelSegments: 4, curveSegments: 14, bevelOffset: -.1 }); g.rotateX(Math.PI / 2); g.translate(0, .42, 0); bordo.add(new THREE.Mesh(g, m)); const f = new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelSize: .13, bevelThickness: .02, bevelSegments: 1, curveSegments: 14, bevelOffset: 0 }); f.rotateX(Math.PI / 2); f.translate(0, .16, 0); bordo.add(new THREE.Mesh(f, new THREE.MeshBasicMaterial({ color: tema.sotto }))); const L = [], r = new THREE.MeshStandardMaterial({ color: tema.sotto, roughness: .4 }); for (let z = -b + 1.6; z <= b - 1.5; z += (2 * b - 3.2) / 6) L.push([sfera(.085, 12, 8), '#fff', [k * (a + e / 2), .52, z]]); bordo.add(new THREE.Mesh(unisci3d(L), r)); }
  if (!T.chiuse) for (const k of [0, 1]) { const w = T.porta[k], z = (k ? -1 : 1) * (T.hl + .33), o = new THREE.Mesh(new THREE.PlaneGeometry(w, .72), new THREE.MeshBasicMaterial({ color: tinta(batt[k].col).multiplyScalar(.7) })); o.rotation.x = -Math.PI / 2; o.position.set(0, .02, z); bordo.add(o); for (const s of [-1, 1]) { const p = new THREE.Mesh(sfera(.2, 20, 14), LUC(batt[k].col)); p.position.set(s * w / 2, .34, (k ? -1 : 1) * (T.hl + .1)); bordo.add(p); } const sc = new THREE.Mesh(morbida(w, .3, .26, .12, 4), LUC('#fff')); sc.position.set(0, .3, (k ? -1 : 1) * (T.hl + .05)); sc.visible = false; bordo.add(sc); (T.sc ||= [])[k] = sc; }
  scena.add(bordo);
}
// il disegno fisso del campo
let righe = () => { Luci.pulisci(); const c = '#fff3dc', f = .2; for (let i = -12; i <= 12; i++) Luci.punto(i, 0, c, f); for (let a = 0; a < 60; a++) Luci.punto(Math.round(Math.cos(a * .105) * 5), Math.round(Math.sin(a * .105) * 5), c, f); if (!T.chiuse) for (const k of [0, 1]) for (let a = 0; a <= 40; a++) Luci.punto(Math.round(Math.cos(a / 40 * Math.PI) * 7), (k ? -1 : 1) * (T.mz - Math.round(Math.sin(a / 40 * Math.PI) * 4) + 1), batt[k].col, .5); M_?.sfondo?.(); for (const m of T.mattoni) if (m.vivo) for (let i = 0; i < m.w; i++) for (let j = 0; j < m.h; j++) Luci.punto(m.i + i, m.j + j, batt[m.k].col, m.f ? .95 : .55); };

/* ---------- fisica ---------- */
const PS = 1 / 240; let resto = 0; const ev = (t, ...a) => SU?.(t, ...a);
function muovi(dt) { if (!T) return; T.t += dt; resto += dt; let n = 0; while (resto >= PS && n++ < 14) { resto -= PS; passo(PS); } if (n > 13) resto = 0; }
function passo(dt) {
  for (const b of batt) { const m = b.i ? -1 : 1, r = b.r; const X = clamp(b.tx, -HW + r, HW - r), a = m > 0 ? r * .98 : -T.hl + r, c = m > 0 ? T.hl - r : -r * .98, Z = clamp(b.tz, a, c), mx = (b.vmax || 46) * dt, dx = X - b.x, dz = Z - b.z, l = Math.hypot(dx, dz), f = l > mx ? mx / l : 1, px = b.x, pz = b.z; b.x += dx * f; b.z += dz * f; const vx = (b.x - px) / dt, vz = (b.z - pz) / dt; b.vx = mix(b.vx, vx, .16); b.vz = mix(b.vz, vz, .16); }
  if (T.fermo > 0) { T.fermo -= dt; return; }
  for (const d of dischi) {
    if (!d.vivo) continue; const at = Math.exp(-T.attrito * (d.att ?? 1) * dt); d.vx *= at; d.vz *= at; let v = Math.hypot(d.vx, d.vz); const vm = T.vmax * (d.svelto || 1); if (v > vm) { d.vx *= vm / v; d.vz *= vm / v; v = vm; } if (d.curva) { const a = d.curva * dt, c = Math.cos(a), s = Math.sin(a), x = d.vx; d.vx = x * c - d.vz * s; d.vz = x * s + d.vz * c; } d.x += d.vx * dt; d.z += d.vz * dt;
    // battitori
    for (const b of batt) { if (!b.g.visible) continue; const x = d.x - b.x, z = d.z - b.z, l = Math.hypot(x, z) || .001, m = d.r + b.r; if (l >= m) continue; const nx = x / l, nz = z / l, vr = (d.vx - b.vx) * nx + (d.vz - b.vz) * nz; d.x = b.x + nx * m; d.z = b.z + nz * m; if (vr < 0) { const j = -(1.82) * vr; d.vx += nx * j; d.vz += nz * j; const f = Math.hypot(d.vx, d.vz); if (-vr > .8) { const altro = d.ult !== b.i; d.ult = b.i; b.colpo = 1; ev('tocco', d, b, Math.min(f, vm), altro); } } }
    sponde(d); mattoni(d);
    // schiacciato tra battitore e sponda: cede il battitore
    for (const b of batt) { const x = b.x - d.x, z = b.z - d.z, l = Math.hypot(x, z) || .001, m = d.r + b.r; if (b.g.visible && l < m - .002) { b.x = d.x + x / l * m; b.z = d.z + z / l * m; } }
    if (!T.chiuse && Math.abs(d.z) > T.hl + d.r * .55) { const k = d.z > 0 ? 0 : 1; d.vivo = false; ev('gol', d, k); }
    // disco fermo a metà campo: una spintarella
    if (v < .5 && Math.abs(d.z) < .5) { d.pigro = (d.pigro || 0) + dt; if (d.pigro > 1.6) { d.vz += (Math.random() < .5 ? -1 : 1) * 3; d.vx += caso(-1, 1); d.pigro = 0; } } else d.pigro = 0;
  }
  for (let i = 0; i < dischi.length; i++) for (let j = i + 1; j < dischi.length; j++) { const a = dischi[i], b = dischi[j], x = b.x - a.x, z = b.z - a.z, l = Math.hypot(x, z) || .001, m = a.r + b.r; if (!a.vivo || !b.vivo || l >= m) continue; const nx = x / l, nz = z / l, k = (m - l) / 2, vr = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz; a.x -= nx * k; a.z -= nz * k; b.x += nx * k; b.z += nz * k; if (vr > 0) { a.vx -= nx * vr; a.vz -= nz * vr; b.vx += nx * vr; b.vz += nz * vr; ev('dischi', a, b); } }
  M_?.passo?.(dt);
}
function sponde(d) {
  const E = .93, r = d.r; let u = 0; if (Math.abs(d.x) > HW - r) { const s = Math.sign(d.x); d.x = s * (HW - r); if (d.vx * s > 0) { u = Math.abs(d.vx); d.vx *= -E; } }
  // angoli tondi
  const R = .9, ax = HW - R, az = T.hl - R; if (Math.abs(d.x) > ax && Math.abs(d.z) > az) { const cx = Math.sign(d.x) * ax, cz = Math.sign(d.z) * az, x = d.x - cx, z = d.z - cz, l = Math.hypot(x, z) || .001; if (l > R - r + .28) { const nx = x / l, nz = z / l, vn = d.vx * nx + d.vz * nz; d.x = cx + nx * (R - r + .28); d.z = cz + nz * (R - r + .28); if (vn > 0) { u = Math.max(u, vn); d.vx -= nx * vn * (1 + E); d.vz -= nz * vn * (1 + E); } } }
  const s = Math.sign(d.z), k = s > 0 ? 0 : 1, por = T.chiuse ? 0 : T.porta[k] / 2;
  if (Math.abs(d.z) > T.hl - r) { if (por && Math.abs(d.x) < por - .02) { if (T.scudo[k] > 0 && d.vz * s > 0) { d.z = s * (T.hl - r); d.vz *= -E; T.scudo[k]--; ev('scudo', d, k); return; } // pali
      for (const q of [-1, 1]) { const x = d.x - q * por, z = d.z - s * (T.hl + .05), l = Math.hypot(x, z) || .001; if (l < r + .02) { const nx = x / l, nz = z / l, vn = d.vx * nx + d.vz * nz; d.x = q * por + nx * (r + .02); d.z = s * (T.hl + .05) + nz * (r + .02); if (vn < 0) { d.vx -= nx * vn * (1 + E); d.vz -= nz * vn * (1 + E); if (-vn > 2) ev('palo', d, k); } } } }
    else if (Math.abs(d.z) < T.hl + r * .4 || !por) { d.z = s * (T.hl - r); if (d.vz * s > 0) { u = Math.max(u, Math.abs(d.vz)); d.vz *= -E; } } else d.x = clamp(d.x, -por + r, por - r); }
  if (u > 1.2) ev('sponda', d, u);
}
function mattoni(d) { for (const m of T.mattoni) { if (!m.vivo) continue; const x0 = (m.i - .5) * PX, z0 = (m.j - .5) * PX, x = clamp(d.x, x0, x0 + m.w * PX), z = clamp(d.z, z0, z0 + m.h * PX), dx = d.x - x, dz = d.z - z, l = Math.hypot(dx, dz); if (l >= d.r * .86) continue; m.vivo = false; if (Math.abs(dx) > Math.abs(dz)) d.vx = Math.sign(dx || 1) * Math.abs(d.vx) * .9; else d.vz = Math.sign(dz || -d.vz) * Math.abs(d.vz) * .9; ev('mattone', d, m); return; } }
function servi(k, d) { d ||= disco(); Object.assign(d, { x: 0, z: (k ? -1 : 1) * 1.5, vx: 0, vz: 0, vivo: true, ult: -1, curva: 0, svelto: 1 }); d.g.scale.setScalar(.01); return d; }

/* ---------- avversario finto: b.ia = { l: 0-1 } ---------- */
const piega = x => { const w = HW - RD, k = w * 4; x = ((x + w) % k + k) % k; return x > w * 2 ? w * 3 - x : x - w; };
function pensa(b, dt) {
  const I = b.ia; if (!I) return; const m = b.i ? -1 : 1, l = I.l; b.vmax = I.colpisce ? mix(10, 36, l) : mix(6.5, 24, l); I.t = (I.t || 0) - dt; if (I.t > 0) return; I.t = mix(.24, .04, l);
  const V_ = dischi.filter(d => d.vivo); if (!V_.length || T.fermo > 0) { b.tx = 0; b.tz = m * (T.hl - 2.4); I.colpisce = 0; return; }
  const d = V_.reduce((p, q) => (q.z + q.vz * .3) * m > (p.z + p.vz * .3) * m ? q : p), A = d.z * m, va = d.vz * m, casa_ = T.hl - 2.1; I.err = mix(I.err || 0, caso(-1, 1) * mix(1.5, .12, l), .3); I.colpisce = 0; const arriva = va > 5 && A < casa_ - .6; if (arriva && !I.arr) I.sb = caso(-1, 1) * mix(3.1, 1.05, l) * clamp(Math.hypot(d.vx, d.vz) / 20, .35, 1.2); I.arr = arriva;
  if (arriva && A > mix(1, -7, l)) { const t = (casa_ - A) / va; b.tx = clamp(piega(d.x + d.vx * t) + I.sb, -2.9, 2.9); b.tz = m * casa_; return; }
  if (A > -.15 && (va > -4 || A > 3)) { // attacca: si mette dietro al disco e poi colpisce verso la porta
    const t = mix(.02, .1, l), px = d.x + d.vx * t, pz = d.z + d.vz * t; if (I.mz === undefined || Math.random() < .12) I.mz = scegli([0, 0, 1, -1]) * HW * 1.75 * (l > .3 ? 1 : 0); const gx = I.mz + I.err * .8, gz = -m * T.hl, ux = px - gx, uz = pz - gz, u = Math.hypot(ux, uz), qx = px + ux / u * 1.75, qz = pz + uz / u * 1.75, bz = (b.z - d.z) * m, vic = Math.hypot(b.x - qx, b.z - qz);
    if (bz < .5) { b.tx = d.x + (b.x > d.x ? 2 : -2) * (Math.abs(d.x) > 3 ? -Math.sign(d.x) * Math.sign(b.x - d.x || 1) : 1); b.tz = m * Math.min(T.hl - RM, A + 2.4); return; }
    if (vic < .55 || (bz > 1 && Math.abs(b.x - px) < .5 && l < .5) || bz > 1.2 && Math.random() < .25) { b.tx = px - ux / u * 1.4 + I.err * .25; b.tz = pz - uz / u * 1.4; I.colpisce = 1; } else { b.tx = qx; b.tz = qz; } return;
  }
  b.tx = clamp(d.x * .4 + I.err * .3, -2.4, 2.4); b.tz = m * (casa_ - .3);
}

/* ---------- vista ---------- */
const CAM = { um: 1, x: 0, z: 0 };
function camTav(taglio, M = { su: 6, giu: 6, lati: 6 }) { const w = P3.w, h = P3.h, a = HW + .74, b = T.hl + .74, um = Math.max(a * 2 / (w - M.lati - (M.destra ?? M.lati)), b * 2 / (h - M.su - M.giu)); CAM.um = um; CAM.x = ((M.destra ?? M.lati) - M.lati) / 2 * um; CAM.z = (M.giu - M.su) / 2 * um; const H = um * h / 2 / Math.tan(P3.cam.fov * Math.PI / 360) + .3; const o = V(CAM.x, H, CAM.z), g = V(CAM.x, 0, CAM.z); taglio ? taglia(o, g, 14, 6) : inquadra(o, g, 14, 6); }
const alTavolo = (x, y) => [(x - P3.w / 2) * CAM.um + CAM.x, (y - P3.h / 2) * CAM.um + CAM.z];
function vesti(dt) {
  const om = Luci.mat.uniforms.om.value; let n = 0; for (const d of dischi) { d.gira += dt * (2 + Math.hypot(d.vx, d.vz) * .5); d.g.rotation.y = d.gira; const s = d.vivo ? 1 : 0; d.g.scale.setScalar(Math.max(.001, smorza(d.g.scale.x, s * d.r / RD, d.vivo ? 14 : 9, dt))); if (!d.vivo) d.z += d.vz * dt * .2; d.g.position.set(d.x, .06, d.z); if (n < 6) om[n++].set(d.x, d.z, d.r * d.g.scale.x, .55);
    const v = Math.hypot(d.vx, d.vz); if (d.vivo && v > 1.5 && T.fermo <= 0) { const c = d.ult >= 0 ? batt[d.ult].col : '#fff3dc', R = d.r + .1, f = clamp(v / 16, .25, 1); for (let i = Math.floor((d.x - R) / PX); i <= (d.x + R) / PX + 1; i++) for (let j = Math.floor((d.z - R) / PX); j <= (d.z + R) / PX + 1; j++) if (Math.hypot(i * PX - d.x, j * PX - d.z) < R) Luci.accendi(i, j, c, f); } }
  for (const b of batt) { b.g.position.set(b.x, .02, b.z); b.colpo = Math.max(0, b.colpo - dt * 5); const s = b.r / RM * (1 + Math.sin(b.colpo * Math.PI) * .09); b.g.scale.x = b.g.scale.z = smorza(b.g.scale.x, s, 22, dt); if (b.g.visible) om[n++].set(b.x, b.z, b.r, .6); b.m.color.set(b.col); let q = dischi[0], dd = 1e9; for (const d of dischi) { const l = Math.hypot(d.x - b.x, d.z - b.z); if (l < dd) { dd = l; q = d; } } const a = q ? Math.atan2(q.x - b.x, q.z - b.z) : b.i ? 0 : Math.PI; b.batte -= dt; if (b.batte < -.13) b.batte = caso(1.6, 5); const ch = b.batte < 0 ? .12 : b.umore < 0 ? .5 : 1; b.umore = b.umore > 0 ? Math.max(0, b.umore - dt) : Math.min(0, b.umore + dt); for (const o of b.occhi) { o.pu.position.set(smorza(o.pu.position.x, Math.sin(a) * .085, 14, dt), 0, smorza(o.pu.position.z, Math.cos(a) * .085, 14, dt)); o.scale.z = smorza(o.scale.z, ch, 30, dt); o.scale.x = 1 + (b.umore > 0 ? .15 : 0); } }
  while (n < 8) om[n++].z = 0; if (T.sc) T.sc.forEach((s, k) => s.visible = T.scudo[k] > 0);
}
let attese = []; const dopo = (t, f) => attese.push([t, f]), annulla = () => attese = [];
function avanza(dt) { dt = Math.min(dt, .05); P3.t += dt; for (const a of [...attese]) if ((a[0] -= dt) <= 0 && attese.includes(a)) { attese.splice(attese.indexOf(a), 1); a[1](); } batt.forEach(b => pensa(b, dt)); M_?.muovi?.(dt); muovi(dt); righe(); vesti(dt); Luci.passo(dt); pezzi3.muovi(dt); muoviCam(dt); }
const disegna = () => P3.r.render(scena, P3.cam);
