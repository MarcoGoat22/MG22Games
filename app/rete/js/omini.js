// Omini 3D: corpo a pezzi morbidi, mani e piedi mossi per bersagli (IK), pose che si fondono.
// Un omino guarda verso +Z del suo gruppo. Le pose sono in metri, nello spazio dell'omino.
const O_ = { a: V(), b: V(), c: V(), d: V(), x: V(), y: V(), z: V(), m: new THREE.Matrix4(), q: new THREE.Quaternion(), e: new THREE.Euler() };
// arto dritto da A verso B con il davanti verso "polo"
function arto(o, A, B, polo) { const { x, y, z, m } = O_; y.subVectors(A, B).normalize(); z.copy(polo).addScaledVector(y, -polo.dot(y)); if (z.lengthSq() < 1e-6) z.set(0, 0, 1); z.normalize(); x.crossVectors(y, z); m.makeBasis(x, y, z); o.position.copy(A); o.quaternion.setFromRotationMatrix(m); }
function piega(A, C, l1, l2, polo, esce) { const d = O_.a.subVectors(C, A), L = clamp(d.length(), Math.abs(l1 - l2) + .02, l1 + l2 - .004); d.normalize(); C.copy(A).addScaledVector(d, L); const k = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)); const p = O_.b.copy(polo).addScaledVector(d, -polo.dot(d)); if (p.lengthSq() < 1e-6) p.set(0, 0, 1); p.normalize(); return esce.copy(A).addScaledVector(d, k).addScaledVector(p, h); }

/* ---------- testa ---------- */
const TESTA = [.105, .138, .118];
// calotta: superficie della testa gonfiata di s(direzione); dove s è negativo sparisce dentro
function calotta(s, a = 44, b = 30) { const g = sfera(1, a, b), p = g.attributes.position, d = V(); for (let i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i).normalize(); const k = s(d.x, d.y, d.z), m = d.y < 0 ? 1 - .16 * d.y * d.y * (d.z > 0 ? .7 : 1.3) : 1; p.setXYZ(i, d.x * (TESTA[0] * m + k), d.y * (TESTA[1] + k), d.z * (TESTA[2] + k)); } g.computeVertexNormals(); return g; }
const attacco = (x, y, z, alto = .5, basette = -.1) => { // >0 dove crescono i capelli
  const fronte = z > 0 ? alto - .12 * Math.abs(x) : -.42; const lato = rampa(.62, .3, z) * rampa(.55, .8, Math.abs(x)); const soglia = z > .25 ? mix(alto, basette, rampa(.72, .9, Math.abs(x)) * (z < .55 ? 1 : 0)) : mix(basette, -.45, rampa(.25, -.35, z)); return y - soglia; };
const CAPELLI = {
  corto: (x, y, z) => { const k = attacco(x, y, z); return k > 0 ? .012 + .012 * liscio(y) : -.02 * clamp(-k * 9) - .004; },
  rasato: (x, y, z) => { const k = attacco(x, y, z, .52); return k > 0 ? .0045 : -.02 * clamp(-k * 9) - .003; },
  ciuffo: (x, y, z) => { const k = attacco(x, y, z, .55); return k > 0 ? .01 + .042 * liscio(y * 1.1) * rampa(-.6, .5, z) * (1 + .12 * Math.sin(x * 16)) : -.02 * clamp(-k * 9) - .004; },
  ricci: (x, y, z) => { const k = attacco(x, y, z, .48); return k > 0 ? .024 + .016 * liscio(y) + .009 * Math.sin(x * 19 + 1) * Math.sin(y * 17) * Math.sin(z * 18 + 2) : -.02 * clamp(-k * 9) - .004; },
  afro: (x, y, z) => { const k = attacco(x, y, z, .42, -.25); return k > 0 ? .062 + .006 * Math.sin(x * 23) * Math.sin(y * 21) * Math.sin(z * 22) : -.02 * clamp(-k * 9) - .004; },
  treccine: (x, y, z) => { const k = attacco(x, y, z, .5); return k > 0 ? .009 + .008 * Math.abs(Math.sin(x * 14)) : -.02 * clamp(-k * 9) - .004; },
  lungo: (x, y, z) => { const k = attacco(x, y, z, .5, -.9), g = z < .15 && y < .1; return k > 0 || g ? .022 + (g ? .018 * rampa(.1, -.8, y) : 0) + .004 * Math.sin(x * 20) : -.02 * clamp(-k * 9) - .004; },
  codino: (x, y, z) => CAPELLI.ricci(x, y, z),
  coda: (x, y, z) => CAPELLI.corto(x, y, z) * 1.15,
  chierica: (x, y, z) => { const k = attacco(x, y, z, .9) > 0 || (y > -.42 && y < .42 && z < .28); return k && y < .5 ? .009 : -.012; },
  riccioli: (x, y, z) => { const k = attacco(x, y, z, .46, -.35); return k > 0 ? .046 + .014 * Math.sin(x * 15 + 1) * Math.sin(y * 14) * Math.sin(z * 15 + 2) : -.02 * clamp(-k * 9) - .004; }
};
function testa(s) {
  const L = [[calotta(() => 0, 36, 26), s.pelle]], P = s.pelle, C = s.cap, scura = '#' + tinta(P).multiplyScalar(.8).getHexString();
  for (const k of [-1, 1]) { L.push([sfera(.03, 12, 10), P, [k * .108, -.008, -.008], [0, k * .35, k * .1], [.42, 1.05, .72]], [sfera(.0165, 12, 10), '#1c1512', [k * .042, .012, .1095], [0, k * .38, 0], [.82, 1.28, .42]], [sfera(.0048, 6, 5), '#ffffff', [k * .042 + .006, .02, .1165]]); L.push([morbida(.044, .011, .012, .005), s.sopr || (C === '#ecd08b' ? '#c9a35c' : C), [k * .043, .047, .1085], [-.2, k * .4, k * .1 * (s.rabbia ? 2 : 1)]]); }
  L.push([sfera(.0175, 12, 10), P, [0, -.02, .121], [0, 0, 0], [1, .95, 1]]); if (s.sorriso) { const arco = (r, h) => { const f = new THREE.Shape(); f.moveTo(-r, 0); f.quadraticCurveTo(0, -.006, r, 0); f.quadraticCurveTo(r * .7, -h, 0, -h); f.quadraticCurveTo(-r * .7, -h, -r, 0); return new THREE.ExtrudeGeometry(f, { depth: .012, bevelEnabled: false, curveSegments: 10 }); }; L.push([arco(.036, .034), '#5a1420', [0, -.05, .1], [.3, 0, 0]], [arco(.03, .015), '#ffffff', [0, -.0535, .1025], [.3, 0, 0]]); } else L.push([morbida(.05, .0085, .01, .004), scura, [0, -.066, .1065], [.25, 0, 0]]);
  if (s.barba) L.push([calotta((x, y, z) => { const k = Math.min(-.18 - y, .75 - Math.abs(y + .05)) + (z < .1 ? -.3 + Math.abs(x) * .35 : 0), bocca = z > .7 && y > -.56 && y < -.36 && Math.abs(x) < .28; return k > 0 && !bocca ? (s.barba === 2 ? .013 : .004) : -.012; }, 52, 40), s.barba === 1 ? '#' + tinta(P).lerp(tinta(C), .55).getHexString() : C]);
  if (s.baffi) L.push([morbida(.066, .014, .014, .006), C, [0, -.048, .112], [.15, 0, 0]]);
  if (CAPELLI[s.taglio]) L.push([calotta(CAPELLI[s.taglio]), C]);
  if (s.taglio === 'coda' || s.taglio === 'codino') L.push([loft([[0, .02, .02], [-.05, .034, .03, 0, -.02], [-.13, .03, .024, 0, -.025], [-.2, .006, .006, 0, -.015]], 12), C, [0, .05, -.135], [.35, 0, 0], s.taglio === 'codino' ? .55 : 1.1]);
  if (s.fascia) L.push([new THREE.TorusGeometry(.117, .013, 8, 36), s.fascia, [0, .062, -.003], [Math.PI / 2 - .12, 0, 0], [1, 1.1, 1.5]]);
  if (s.occhiali) for (const k of [-1, 1]) L.push([new THREE.TorusGeometry(.03, .0045, 6, 20), '#26262a', [k * .043, .012, .122], [0, k * .25, 0]]);
  return unisci3d(L);
}
// gatto Claude, arancione, in versione giocattolo
function gattoClaude() {
  const A = '#ee8a3c', B = '#fbe3c4', S = '#c9652a', g = new THREE.Group(); g.add(pezzo(unisci3d([[loft([[0, .12, .14], [.1, .15, .16], [.26, .115, .12, 0, .01], [.36, .07, .08, 0, .03]], 18), A], [sfera(.09, 14, 10), B, [0, .16, .085], [0, 0, 0], [.85, 1.3, .7]], [sfera(.05, 10, 8), B, [.07, .03, .13], [0, 0, 0], [1, .7, 1.4]], [sfera(.05, 10, 8), B, [-.07, .03, .13], [0, 0, 0], [1, .7, 1.4]]])));
  const t = pezzo(unisci3d([[sfera(.115, 20, 14), A, [0, 0, 0], [0, 0, 0], [1.08, .92, .95]], [new THREE.ConeGeometry(.045, .09, 4), A, [.07, .105, 0], [0, .78, -.3]], [new THREE.ConeGeometry(.045, .09, 4), A, [-.07, .105, 0], [0, .78, .3]], [sfera(.05, 12, 8), B, [0, -.035, .085], [0, 0, 0], [1.2, .75, .7]], [sfera(.012, 8, 6), '#8a3f2a', [0, -.012, .122]], ...[-1, 1].flatMap(k => [[sfera(.017, 10, 8), '#241812', [k * .045, .02, .1], [0, 0, 0], [.8, 1.2, .5]], [sfera(.005, 5, 4), '#fff', [k * .045 + .005, .028, .109]]]), ...[-.035, 0, .035].map(x => [morbida(.012, .05, .012, .005), S, [x, .088, .052], [-.75, 0, 0]])])); t.position.set(0, .44, .05); g.add(t); g.testa = t;
  const c = pezzo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(.12, .02, -.05), V(.2, .1, 0), V(.19, .2, .02)]), 14, .028, 8), mat(A, .5)); c.position.set(.05, .05, -.12); g.add(c); g.coda = c; return g;
}

/* ---------- corpo ---------- */
// spec: { pelle, cap, taglio, barba, fascia, alt, larg, n, nome, maglia:[c1,c2,disegno], num, pant, calze, scarpe:[tomaia,suola], tipo:'basket'|'calcio', guanti }
const MISURE = { cos: .455, sti: .435, piede: .085, bra: .285, ava: .265, spalla: .212, anca: .1 };
function omino(s) {
  const G = new THREE.Group(), o = { G, s, B: {}, p: null }, b = o.B, T = s.tipo || 'basket', P = s.pelle, M = s.maglia[0], w = s.larg || 1, bas = T === 'basket';
  const ag = (n, g, m) => { const x = b[n] = pezzo(g, m); G.add(x); return x; };
  // maglia, con numero dietro e davanti
  const tm = o.tm = dipinto(1024, 512, (k, W, H) => pittaMaglia(k, W, H, s)); o.mMaglia = new THREE.MeshStandardMaterial({ map: tm, roughness: .72 });
  ag('petto', loft([[-.12, .15 * w, .114], [0, .153 * w, .114], [.14, .168 * w, .122], [.28, .2 * w, .13, 0, .002, 2.3], [.375, .208 * w, .115, 0, -.004, 2.5], [.435, .16 * w, .094, 0, -.01, 2.2], [.475, .085, .072, 0, -.008], [.485, .066, .064, 0, -.006]], 32, 4), o.mMaglia);
  const carne = unisci3d([[loft([[.4, .09, .066, 0, -.01], [.47, .078, .066, 0, -.008], [.515, .06, .06, 0, 0], [.62, .057, .058, 0, .012]], 16), P], ...[-1, 1].map(k => [sfera(bas ? .066 : .062, 18, 14), bas ? P : M, [k * MISURE.spalla * w, .365, -.004], [0, 0, k * .3], [.95, 1.08, 1.02]])]); b.petto.add(b.collo = pezzo(carne));
  b.testa = new THREE.Group(); b.testa.position.set(0, .7, .014); b.testaM = pezzo(testa(s)); b.testaM.scale.setScalar(s.capo || 1.2); b.testa.add(b.testaM); if (s.sorriso) { b.testaT = pezzo(testa({ ...s, sorriso: 0 })); b.testaT.scale.copy(b.testaM.scale); b.testaT.visible = false; b.testa.add(b.testaT); } b.petto.add(b.testa);
  // calzoncini
  const pc = s.pant, bordo = s.maglia[1]; ag('bacino', unisci3d([[loft([[.14, .152 * w, .116], [.06, .16 * w, .124], [-.04, .166 * w, .13, 0, 0, 2.3], [-.09, .13 * w, .1]], 26), pc], ...(bas ? [[new THREE.TorusGeometry(.15 * w, .012, 6, 30), bordo, [0, .115, 0], [Math.PI / 2, 0, 0], [1.03, .79, 1.6]]] : [])]));
  const gamba = bas ? [[.05, .098, .106], [-.12, .108, .118], [-.33, .114, .122], [-.345, .1, .108]] : [[.05, .1, .108], [-.1, .108, .116], [-.235, .112, .12], [-.25, .098, .106]];
  for (const k of ['S', 'D']) {
    const m = k === 'S' ? 1 : -1, orlo = gamba.at(-2);
    ag('cos' + k, unisci3d([[loft(gamba, 20), pc], [loft([[orlo[0] + .016, orlo[1] + .003, orlo[2] + .003], [orlo[0] - .008, orlo[1] + .004, orlo[2] + .004]], 20, 1), bordo], [loft([[-.1, .082, .088], [-.28, .07, .076], [-.42, .058, .062], [-.5, .053, .056]], 16), P], ...(s.ginocchiera ? [[loft([[-.38, .066, .07], [-.46, .064, .068], [-.52, .062, .066]], 16), s.ginocchiera]] : [])]));
    const cz = s.calze, alta = bas ? -.24 : -.03; ag('sti' + k, unisci3d([[sfera(.057, 14, 10), P, [0, 0, .003]], [loft([[0, .054, .058, 0, .002], [-.12, .058, .066, 0, -.012], [-.27, .044, .048, 0, -.004], [-.42, .034, .038]], 16), P], [loft([[alta, .061, .068, 0, -.008], [alta - .02, .06, .068, 0, -.012], [mix(alta, -.42, .5), bas ? .046 : .055, bas ? .051 : .062, 0, -.006], [-.42, .042, .046]], 16), cz], ...(bas ? [] : [[loft([[alta + .004, .064, .071, 0, -.008], [alta - .035, .063, .071, 0, -.012]], 16), bordo]])]));
    const [tom, suo] = s.scarpe; ag('pie' + k, scarpa(tom, suo, s.scarpe[2] || bordo, bas));
    ag('bra' + k, unisci3d([[loft([[.03, .054, .057], [-.05, .06, .063], [-.13, .055, .061, 0, .004], [-.22, .044, .048], [-.29, .039, .041]], 14), P], [sfera(.039, 12, 10), P, [0, -MISURE.bra, 0]], ...(bas ? (s.manica === k ? [[loft([[-.06, .056, .059], [-.18, .049, .052], [-.3, .043, .045]], 14), s.colManica || '#f5f5f5']] : []) : [[loft([[.045, .056, .06], [-.02, .066, .07], [-.16, .07, .074], [-.17, .058, .062]], 16), M], [loft([[-.145, .073, .077], [-.168, .073, .077]], 16, 1), bordo]])]));
    ag('ava' + k, unisci3d([[loft([[0, .039, .041], [-.06, .046, .047], [-.14, .039, .04], [-.22, .03, .032], [-.27, .026, .03]], 14), P], ...(s.polsini ? [[loft([[-.2, .035, .037], [-.24, .034, .036]], 14), s.polsini]] : []), ...(s.manica === k ? [[loft([[0, .043, .045], [-.07, .045, .047], [-.2, .033, .035]], 14), s.colManica || '#f5f5f5']] : [])]));
    ag('man' + k, mano(s.guanti || P, m, !!s.guanti));
  }
  const A = s.alt || 1; G.scale.setScalar(A); o.alt = A; o.terra = 0; mettiPosa(o, POSE.fermo()); return o;
}
function mano(c, m, grande) { const k = grande ? 1.35 : 1; return unisci3d([[sfera(.036, 12, 10), c, [0, -.03, 0], [0, 0, 0], [.62 * k, 1.05 * k, .95 * k]], ...[-1.5, -.5, .5, 1.5].map(i => [loft([[0, .0095, .0095], [-.03, .0095, .0095], [-.056, .006, .006]], 8, 2), c, [0, -.052, i * .0155], [i * .12, 0, 0], k]), [loft([[0, .011, .011], [-.03, .0105, .0105], [-.048, .006, .006]], 8, 2), c, [0, -.012, .028], [-.85, 0, 0], k]]); }
function scarpa(t, s, l, alta) {
  const lungo = [[-.085, .03, .03, 0, .02], [-.075, .043, .045, 0, .012, 2.4], [-.02, .047, .05, 0, .008, 2.4], [.05, .049, .042, 0, -.006, 2.5], [.12, .053, .032, 0, -.018, 2.6], [.17, .045, .024, 0, -.026, 2.4], [.19, .02, .012, 0, -.034]];
  const suola = [[-.095, .03, .012, 0, 0, 3], [-.085, .047, .016, 0, 0, 3], [0, .051, .017, 0, 0, 3], [.11, .058, .015, 0, 0, 3], [.18, .046, .013, 0, .003, 3], [.2, .02, .008, 0, .006, 3]];
  const L = [[loft(lungo, 18, 3), t, [0, .05, 0], [Math.PI / 2, 0, 0], [1, 1, -1]], [loft(suola, 18, 3), s, [0, .013, 0], [Math.PI / 2, 0, 0], [1, 1, -1]]];
  L.push([loft([[.04, .046, .055, 0, -.02], [alta ? .125 : .09, .045, .052, 0, -.028], [alta ? .135 : .096, .038, .044, 0, -.028]], 16, 2), t]); for (let i = 0; i < 3; i++) L.push([morbida(.05, .007, .01, .003, 2), l, [0, .094 - i * .012, .052 + i * .026], [.42, 0, 0]]); for (const k of [-1, 1]) L.push([morbida(.006, .018, .07, .003, 2), l, [k * .05, .05, .04], [-.35, 0, 0]]);
  return unisci3d(L);
}
// la maglia è avvolta: u=0 e u=1 dietro, u=.5 davanti
function pittaMaglia(k, W, H, s) {
  const [a, b, d] = s.maglia; k.fillStyle = a; k.fillRect(0, 0, W, H); k.fillStyle = b;
  if (d === 'righe') for (let i = 0; i < 16; i++) k.fillRect(i * W / 16 - W / 64, 0, W / 32, H);
  if (d === 'scacchi') for (let i = 0; i < 24; i++) for (let j = 0; j < 9; j++) (i + j) % 2 && k.fillRect(i * W / 24, j * H / 9, W / 24, H / 9);
  if (d === 'fianchi') for (const x of [.25, .75]) k.fillRect(W * x - 30, H * .16, 60, H);
  if (d === 'fascia') k.fillRect(0, H * .42, W, H * .13);
  if (d === 'sfuma') { const g = k.createLinearGradient(0, H * .2, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); k.fillStyle = g; k.fillRect(0, 0, W, H); }
  k.fillStyle = b; k.fillRect(0, H * .085, W, 12);
  k.textAlign = 'center'; k.textBaseline = 'alphabetic'; const scrivi = (x, r) => { k.save(); k.translate(x, 0); k.fillStyle = s.num; k.lineJoin = 'round'; if (s.orlo) { k.strokeStyle = s.orlo; k.lineWidth = r ? 16 : 12; }
    k.scale(1, 1); k.font = `900 ${r ? 200 : 125}px ${s.font || 'Impact, sans-serif'}`; const y = r ? H * .735 : H * .56; if (s.orlo) k.strokeText(s.n, 0, y); k.fillText(s.n, 0, y);
    if (r && s.nome) { let f = 50; k.font = `800 ${f}px ${s.font || 'Impact, sans-serif'}`; const w = k.measureText(s.nome.toUpperCase()).width; if (w > 250) k.font = `800 ${f *= 250 / w}px ${s.font || 'Impact, sans-serif'}`; k.fillText(s.nome.toUpperCase(), 0, H * .325); } else if (!r && s.scritta) { k.font = `800 34px ${s.font || 'Impact, sans-serif'}`; k.fillText(s.scritta, 0, H * .32); } k.restore(); };
  for (const x of [0, W]) scrivi(x, 1); scrivi(W / 2, 0);
}

/* ---------- pose ---------- */
// bac: bacino [x,y,z]; br: giro del bacino; pr: giro del petto; te: testa; mS/mD mani; pS/pD piedi [x,y,z,punta,giro]; gS/gD verso di gomiti
const POSE = {
  fermo: (r = 0) => ({ bac: [0, .945 - .008 * Math.sin(r), 0], br: [0, 0, 0], pr: [.03, 0, 0], te: [0, 0, 0], mS: [.3, .86, .06], mD: [-.3, .86, .06], pS: [.115, 0, .02, 0, .2], pD: [-.115, 0, .0, 0, -.2], gS: [.5, 0, -1], gD: [-.5, 0, -1] })
};
const copiaPosa = p => { const o = {}; for (const k in p) o[k] = p[k].slice(); return o; };
function fondi(a, b, t) { const o = {}; for (const k in b) o[k] = a[k] ? b[k].map((v, i) => mix(a[k][i] ?? v, v, t)) : b[k].slice(); for (const k in a) if (!(k in o)) o[k] = a[k].slice(); return o; }
const _p = {}, vt = k => _p[k] || (_p[k] = V());
function mettiPosa(o, p) {
  o.p = p; const b = o.B, M = MISURE, w = o.s.larg || 1, e = O_.e, bac = vt('bac').set(...p.bac), qb = (_p.qb ||= new THREE.Quaternion()).setFromEuler(e.set(...p.br, 'YXZ')), qp = (_p.qp ||= new THREE.Quaternion()).setFromEuler(e.set(...p.pr, 'YXZ')).premultiply(qb);
  b.bacino.position.copy(bac); b.bacino.quaternion.copy(qb); const pet = vt('pet').set(0, .125, 0).applyQuaternion(qb).add(bac); b.petto.position.copy(pet); b.petto.quaternion.copy(qp); b.testa.quaternion.setFromEuler(e.set(...p.te, 'YXZ'));
  const av = vt('av').set(0, 0, 1).applyQuaternion(qb);
  for (const k of ['S', 'D']) {
    const m = k === 'S' ? 1 : -1, F = p['p' + k], anca = vt('an' + k).set(m * M.anca * w, -.03, 0).applyQuaternion(qb).add(bac); O_.q.setFromEuler(e.set(F[3] || 0, F[4] || 0, F[5] || 0, 'YXZ'));
    const cav = vt('ca' + k).set(0, M.piede + .02, -.02).applyQuaternion(O_.q).add(O_.c.set(F[0], F[1], F[2])), dirG = vt('dg').copy(av).add(O_.d.set(Math.sin(F[4] || 0), 0, Math.cos(F[4] || 0))).add(O_.d.set(m * .12, 0, 0)); if (p['g' + (k === 'S' ? 'inS' : 'inD')]) dirG.set(...p['g' + (k === 'S' ? 'inS' : 'inD')]);
    const gin = piega(anca, cav, M.cos, M.sti, dirG, vt('gi' + k)); arto(b['cos' + k], anca, gin, dirG); arto(b['sti' + k], gin, cav, dirG); b['pie' + k].quaternion.copy(O_.q); b['pie' + k].position.set(0, -M.piede - .02, .02).applyQuaternion(O_.q).add(cav);
    const spa = vt('sp' + k).set(m * M.spalla * w, .37, 0).applyQuaternion(qp).add(pet), man = vt('ma' + k).set(...p['m' + k]), pg = vt('pg').set(...(p['g' + k] || [m * .5, 0, -1])).applyQuaternion(qp), gom = piega(spa, man, M.bra, M.ava, pg, vt('go' + k));
    arto(b['bra' + k], spa, gom, pg); arto(b['ava' + k], gom, man, pg); const H = b['man' + k]; H.position.copy(man); const pal = p['h' + k]; if (pal) { arto(H, vt('h1').set(0, 0, 0), vt('h2').set(...pal), vt('h3').set(0, 0, 1)); H.position.copy(man); if (pal[3]) H.rotateY(pal[3]); } else { H.quaternion.copy(b['ava' + k].quaternion); H.rotateY(m * .5); }
  }
}
// avvicina la posa attuale a quella voluta, con una molla leggera
function versoPosa(o, p, k, dt) { mettiPosa(o, fondi(o.p, p, 1 - Math.exp(-k * dt))); }
const nelMondo = (o, a) => V(...a).applyMatrix4(o.G.matrixWorld);
