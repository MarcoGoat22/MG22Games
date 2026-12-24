// Attrezzi 3D comuni ai giochini sportivi: scena, forme morbide, materiali, pubblico, cielo, camera, coriandoli.
// Usa THREE (r160, file three.js accanto). Unità: metri. Tutto è disegnato dal codice, nessuna immagine esterna.
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const liscio = t => (t = clamp(t), t * t * (3 - 2 * t)), rampa = (a, b, v) => liscio((v - a) / (b - a));
const smorza = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const esce = t => 1 - Math.pow(1 - clamp(t), 3), entra = t => clamp(t) ** 2.2, rimbalza = t => { t = clamp(t); const c = 1.7; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const caso = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), scegli = a => a[Math.random() * a.length | 0];
const seme = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const tinta = c => new THREE.Color(c);

// Resa dei colori: neutra (Khronos PBR Neutral), così le tinte piene restano piene.
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `
vec3 CustomToneMapping( vec3 color ) {
  color *= toneMappingExposure; float x = min( color.r, min( color.g, color.b ) ); float o = x < 0.08 ? x - 6.25 * x * x : 0.04; color -= o;
  float p = max( color.r, max( color.g, color.b ) ); if ( p < 0.76 ) return color;
  float d = 0.24; float n = 1. - d * d / ( p + d - 0.76 ); color *= n / p; float g = 1. - 1. / ( 0.15 * ( p - n ) + 1. ); return mix( color, vec3( n ), g ); }`);

/* ---------- forme ---------- */
// loft: pila di anelli [y, rx, rz, x, z, quadro]; quadro 2 = ellisse, di più = squadrato
function loft(anelli, lati = 20, passi = 3) {
  const s = []; for (let i = 0; i < anelli.length - 1; i++) for (let k = 0; k < passi; k++) s.push(catmull(anelli, i, k / passi)); { const v = anelli.at(-1); s.push([v[0], v[1], v[2], v[3] || 0, v[4] || 0, v[5] || 2]); }
  const p = [], uv = [], ix = [], y0 = s[0][0], y1 = s.at(-1)[0];
  s.forEach(([y, rx, rz, x = 0, z = 0, q = 2]) => { for (let i = 0; i <= lati; i++) { const a = i / lati * Math.PI * 2, c = Math.sin(a), d = -Math.cos(a), e = 2 / q; p.push(x + Math.sign(c) * Math.abs(c) ** e * rx, y, z + Math.sign(d) * Math.abs(d) ** e * rz); uv.push(1 - i / lati, (y - y0) / (y1 - y0 || 1)); } });
  const su = y1 > y0, n = lati + 1;
  for (let r = 0; r < s.length - 1; r++) for (let i = 0; i < lati; i++) { const a = r * n + i, b = a + 1, c = a + n, d = c + 1; su ? ix.push(a, c, b, b, c, d) : ix.push(a, b, c, b, d, c); }
  for (const r of [0, s.length - 1]) { const [y, , , x = 0, z = 0] = s[r], c = p.length / 3; p.push(x, y, z); uv.push(.5, r ? 1 : 0); for (let i = 0; i < lati; i++) { const a = r * n + i; (r > 0) === su ? ix.push(a, c, a + 1) : ix.push(a, a + 1, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  const N = g.attributes.normal; for (let r = 0; r < s.length; r++) { const a = r * n, b = a + lati, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; for (const i of [a, b]) N.setXYZ(i, x / l, y / l, z / l); }
  return g;
}
function catmull(a, i, t) { const P = k => { const v = a[clamp(k, 0, a.length - 1)]; return [v[0], v[1], v[2], v[3] || 0, v[4] || 0, v[5] || 2]; }, p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2); return p1.map((_, k) => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3)); }
const sfera = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b), cubo = (x, y, z) => new THREE.BoxGeometry(x, y, z), tubo = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
// scatola con spigoli morbidi
function morbida(x, y, z, r = .05, n = 3) { const g = new THREE.BoxGeometry(x, y, z, n, n, n), p = g.attributes.position, v = V(), q = V(), h = V(x / 2 - r, y / 2 - r, z / 2 - r); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (n > 1) for (const k of ['x', 'y', 'z']) { const m = h[k] + r; if (Math.abs(v[k]) < m - 1e-4) v[k] = Math.sign(v[k]) * Math.min(Math.abs(v[k]) * 3, h[k]); } q.copy(v).clamp(h.clone().negate(), h); v.sub(q); if (v.lengthSq()) v.setLength(r); v.add(q); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }

// unisce pezzi [geometria, colore, [x,y,z], [rx,ry,rz], scala] in una sola forma con i colori nei vertici
function unisci3d(pezzi) {
  const pos = [], nor = [], col = [], uv = [], ix = [], m = new THREE.Matrix4(), v = V(), nm = new THREE.Matrix3(), e = new THREE.Euler(), q = new THREE.Quaternion(); let b = 0;
  for (const [g, c, p = [0, 0, 0], r = [0, 0, 0], s = 1] of pezzi) {
    m.compose(v.set(...p).clone(), q.setFromEuler(e.set(...r)), Array.isArray(s) ? V(...s) : V(s, s, s)); nm.getNormalMatrix(m); const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, C = c === null ? null : tinta(c), gc = g.attributes.color;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); C ? col.push(C.r, C.g, C.b) : col.push(gc.getX(i), gc.getY(i), gc.getZ(i)); uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); }
    const inv = m.determinant() < 0, I = g.index ? g.index.array : Array.from({ length: P.count }, (_, i) => i); for (let i = 0; i < I.length; i += 3) inv ? ix.push(b + I[i], b + I[i + 2], b + I[i + 1]) : ix.push(b + I[i], b + I[i + 1], b + I[i + 2]); b += P.count;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
}
const VINILE = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: 0 }), OPACO = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, metalness: 0 });
const mat = (c, r = .6, x = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...x }), luce = c => new THREE.MeshBasicMaterial({ color: c });
function pezzo(g, m = VINILE, ombra = 3) { P3.stile?.(m); const o = new THREE.Mesh(g, m); o.castShadow = !!(ombra & 1); o.receiveShadow = !!(ombra & 2); return o; }

// immagine disegnata al volo su una superficie
function dipinto(w, h, fn, x = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'); fn(k, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; Object.assign(t, x); t.ridipingi = f => { f(k, w, h); t.needsUpdate = true; }; return t; }

/* ---------- palco ---------- */
var P3 = { t: 0, trauma: 0, tempo: 1, calmo: matchMedia('(prefers-reduced-motion:reduce)').matches };
function palco(tela) {
  const r = P3.r = new THREE.WebGLRenderer({ canvas: tela, antialias: true, powerPreference: 'high-performance' });
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.CustomToneMapping; P3.dpr = Math.min(devicePixelRatio || 1, 2); r.setPixelRatio(P3.dpr); r.toneMappingExposure = 1.12;
  P3.cam = new THREE.PerspectiveCamera(50, 1, .1, 600); P3.occhio = V(0, 2, 6); P3.guarda = V(0, 1.5, 0); P3.fov = 50; P3.vai = { occhio: V(0, 2, 6), guarda: V(0, 1.5, 0), fov: 50, k: 5 };
  const misura = () => { const w = tela.clientWidth || innerWidth, h = tela.clientHeight || innerHeight; r.setSize(w, h, false); P3.w = w; P3.h = h; P3.cam.aspect = w / h; P3.cam.updateProjectionMatrix(); P3.suMisura?.(); }; P3.misura = misura; addEventListener('resize', misura); new ResizeObserver(misura).observe(tela); misura();
}
// riflessi: una stanza di luce minuscola coi colori del cielo
function riflessi(scena, alto, mezzo, basso, forza = 1, lampo) {
  const s = new THREE.Scene(), g = sfera(10, 24, 16), p = g.attributes.position, c = [], A = tinta(alto), M = tinta(mezzo), B = tinta(basso), k = tinta(); for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; k.copy(M).lerp(y > 0 ? A : B, liscio(Math.abs(y) * 1.6)); c.push(k.r, k.g, k.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [x, y, z, w, f] of lampo || [[-6, 6, 4, 3, 6]]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ color: tinta('#fff').multiplyScalar(f), side: THREE.DoubleSide })); l.position.set(x, y, z); l.lookAt(0, 0, 0); s.add(l); }
  const pm = new THREE.PMREMGenerator(P3.r), t = pm.fromScene(s, .03).texture; pm.dispose(); scena.environment = t; scena.userData.forzaEnv = forza;
  scena.traverse(o => { if (o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = forza; }); VINILE.envMapIntensity = OPACO.envMapIntensity = forza; return t;
}
function sole(scena, c, forza, da, campo = 9, mappa = 2048) { const l = new THREE.DirectionalLight(c, forza); l.position.set(...da); l.userData.da = V(...da); l.castShadow = true; l.shadow.mapSize.set(mappa, mappa); const k = l.shadow.camera; k.left = k.bottom = -campo; k.right = k.top = campo; k.near = 1; k.far = 90; l.shadow.bias = -.0004; l.shadow.normalBias = .025; l.shadow.radius = 4; scena.add(l, l.target); return l; }
const seguiSole = (l, x, z) => { l.target.position.set(x, 0, z); l.position.copy(l.userData.da).add(l.target.position); };
function cielo(scena, tappe, x = {}) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, sd: { value: V(...(x.sole || [0, -1, 0])).normalize() }, sc: { value: tinta(x.colSole || '#fff') }, sg: { value: x.alone ?? .5 }, r: { value: x.raggio ?? .035 }, n: { value: x.nuvole ?? .5 }, cn: { value: tinta(x.colNuvole || '#fff') }, st: { value: x.stelle ?? 0 }, c: { value: tappe.map(q => tinta(q[1])) }, y: { value: tappe.map(q => q[0]) } },
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform float t,sg,r,n,st;uniform vec3 sd,sc,cn;uniform vec3 c[${tappe.length}];uniform float y[${tappe.length}];
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=0.,k=.5;for(int i=0;i<4;i++){a+=k*v(p);p=p*2.03+7.;k*=.5;}return a;}
    void main(){vec3 q=normalize(d);vec3 o=c[0];for(int i=1;i<${tappe.length};i++)o=mix(o,c[i],smoothstep(y[i-1],y[i],q.y));
    float s=max(dot(q,sd),0.);o+=sc*sg*(pow(s,8.)*.35+pow(s,90.)*.5);o=mix(o,sc*1.25,smoothstep(1.-r*r*.5-.0004,1.-r*r*.5+.0004,s));
    if(st>0.&&q.y>.02){vec2 p=q.xz/(q.y+.35)*46.;vec2 i=floor(p);float k=h(i);vec2 f=fract(p)-.5-(vec2(h(i+3.),h(i+9.))-.5)*.6;o+=st*step(.86,k)*smoothstep(.09,.0,length(f))*(.5+.5*sin(t*1.5+k*90.));}
    if(n>0.){vec2 p=q.xz/(abs(q.y)+.22)*1.5+vec2(t*.006,0.);float k=smoothstep(.52,.74,fb(p*1.3))*smoothstep(.0,.16,q.y);float e=smoothstep(.5,.8,fb(p*1.3+sd.xz*.25));o=mix(o,mix(cn,cn*.82+sc*.22,1.-e),k*n);}
    gl_FragColor=vec4(o,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
  const o = new THREE.Mesh(sfera(1, 40, 24), m); o.frustumCulled = false; o.renderOrder = -10; o.onBeforeRender = () => m.uniforms.t.value = P3.t; scena.add(o); return o;
}

/* ---------- camera ---------- */
function inquadra(o, g, fov = 50, k = 5) { P3.vai.occhio.copy(o); P3.vai.guarda.copy(g); P3.vai.fov = fov; P3.vai.k = k; }
function taglia(o, g, fov = 50, k = 5) { inquadra(o, g, fov, k); P3.occhio.copy(o); P3.guarda.copy(g); P3.fov = fov; }
function muoviCam(dt) {
  const v = P3.vai; for (const k of ['x', 'y', 'z']) { P3.occhio[k] = smorza(P3.occhio[k], v.occhio[k], v.k, dt); P3.guarda[k] = smorza(P3.guarda[k], v.guarda[k], v.k * 1.25, dt); } P3.fov = smorza(P3.fov, v.fov, v.k, dt);
  P3.trauma = Math.max(0, P3.trauma - dt * 1.5); const s = P3.calmo ? 0 : P3.trauma ** 2, t = P3.t * 30, c = P3.cam; c.position.set(P3.occhio.x + Math.sin(t * 1.7) * s * .12, P3.occhio.y + Math.sin(t * 2.3) * s * .1, P3.occhio.z); c.lookAt(P3.guarda); c.rotateZ(Math.sin(t * 1.1) * s * .03);
  // in orizzontale l'angolo resta quello, in verticale si allarga quel che serve
  c.fov = P3.fov; if (Math.abs(c.fov - (P3.uf || 0)) > .001) { P3.uf = c.fov; c.updateProjectionMatrix(); }
}
const scossa = v => P3.trauma = Math.min(1, P3.trauma + v);
const aSchermo = (p, v = V()) => { v.copy(p).project(P3.cam); return { x: (v.x + 1) / 2 * P3.w, y: (1 - v.y) / 2 * P3.h, dietro: v.z > 1 }; };

/* ---------- pubblico ---------- */
// posti: [x,y,z,giro]; saltano quando P3.festa sale
function pubblico(scena, posti, colori, pelli = ['#e8bd98', '#c98f66', '#7d5138', '#f0cbb0', '#a97450']) {
  const g = unisci3d([[loft([[0, .17, .13], [.18, .22, .15], [.46, .23, .14], [.56, .12, .1], [.6, .05, .05]], 7, 1), '#ffffff'], [sfera(.06, 5, 3), '#ffffff', [.25, .36, .05]], [sfera(.06, 5, 3), '#ffffff', [-.25, .36, .05]]]), t = unisci3d([[sfera(.13, 8, 5), '#ffffff', [0, .74, 0], [0, 0, 0], [1, 1.12, 1]]]), cp = unisci3d([[sfera(.138, 8, 4), '#ffffff', [0, .8, -.035], [-.35, 0, 0], [1, .88, .95]]]);
  const U = { ut: { value: 0 }, uf: { value: 0 } }, m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = 'uniform float ut,uf;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    float fa=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5)*6.28; transformed.y+=abs(sin(ut*(6.+sin(fa)*1.4)+fa))*uf*.34+sin(ut*1.3+fa)*.012; transformed.x+=sin(ut*.9+fa)*.02;
    #endif`); };
  const n = posti.length, M = new THREE.Matrix4(), q = new THREE.Quaternion(), su = V(0, 1, 0), CAP = ['#1d1512', '#3a271c', '#6b4327', '#c79a55', '#2a1c15', '#8a8a88'], gr = new THREE.Group();
  const [A, B, C] = [g, t, cp].map(x => { const o = new THREE.InstancedMesh(x, m, n); o.frustumCulled = false; gr.add(o); return o; });
  posti.forEach(([x, y, z, r], i) => { M.compose(V(x, y, z), q.setFromAxisAngle(su, r + caso(-.2, .2)), V(1, caso(.92, 1.08), 1)); for (const o of [A, B, C]) o.setMatrixAt(i, M); A.setColorAt(i, tinta(scegli(colori))); B.setColorAt(i, tinta(scegli(pelli))); C.setColorAt(i, tinta(scegli(CAP))); });
  gr.onAnima = () => { U.ut.value = P3.t; U.uf.value = P3.festa || 0; }; scena.add(gr); return gr;
}

/* ---------- coriandoli e polvere ---------- */
function nuvolaPezzi(scena, n = 160) {
  const o = new THREE.InstancedMesh(new THREE.PlaneGeometry(.09, .13), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n), L = Array.from({ length: n }, () => ({ v: 0 })), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), z = V(0, 0, 0), u = V(); let k = 0; o.frustumCulled = false; for (let i = 0; i < n; i++) { M.makeScale(0, 0, 0); o.setMatrixAt(i, M); o.setColorAt(i, tinta('#fff')); } o.visible = false; scena.add(o);
  return {
    o, spara(p, quanti, col, forza = 5, tipo = 'carta') { if (P3.calmo && tipo === 'carta') quanti = quanti / 3 | 0; o.visible = true; for (let i = 0; i < quanti; i++) { const a = caso(6.283), b = caso(.15, 1), l = L[k]; Object.assign(l, { v: 1, tipo, x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * forza * b * .6, vz: Math.sin(a) * forza * b * .6, vy: tipo === 'carta' ? caso(.5, 1) * forza : caso(.1, .5) * forza, r: caso(6), g: caso(-9, 9), s: tipo === 'carta' ? caso(.7, 1.3) : caso(.3, .8), d: tipo === 'carta' ? caso(.28, .4) : caso(1.6, 2.6) }); o.setColorAt(k, tinta(scegli(col))); k = (k + 1) % n; } o.instanceColor.needsUpdate = true; },
    muovi(dt) { if (!o.visible) return; let vivi = 0; L.forEach((l, i) => { if (l.v <= 0) { if (l.v > -1) { l.v = -1; o.setMatrixAt(i, M.makeScale(0, 0, 0)); } return; } vivi++; l.v -= dt * l.d; const f = l.tipo === 'carta'; l.vy -= (f ? 6 : 5) * dt; if (f) { l.vx *= 1 - 1.6 * dt; l.vz *= 1 - 1.6 * dt; l.vy = Math.max(l.vy, -1.7); } l.x += l.vx * dt; l.y = Math.max(.02, l.y + l.vy * dt); l.z += l.vz * dt; l.r += l.g * dt; const s = l.s * clamp(l.v * 4); M.compose(u.set(l.x, l.y, l.z), q.setFromEuler(e.set(l.r, l.r * .7, l.r * .4)), z.set(s, s, s)); o.setMatrixAt(i, M); }); o.instanceMatrix.needsUpdate = true; if (!vivi) o.visible = false; }
  };
}
// scia morbida dietro la palla: nastro che guarda la camera
function scia(scena, n = 26) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 6), a = new Float32Array(n * 2), ix = []; for (let i = 0; i < n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 1)); g.setIndex(ix);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: tinta('#fff') }, f: { value: .6 } }, vertexShader: 'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float v;uniform vec3 c;uniform float f;void main(){gl_FragColor=vec4(c,v*v*f);\n#include <colorspace_fragment>\n}' }), o = new THREE.Mesh(g, m), S = []; o.frustumCulled = false; o.visible = false; scena.add(o); const d = V(), w = V();
  return { o, via() { S.length = 0; o.visible = false; }, colore(c, f = .6) { m.uniforms.c.value.set(c); m.uniforms.f.value = f; }, passo(q, r) { S.unshift(q.clone()); if (S.length > n) S.pop(); o.visible = S.length > 2; for (let i = 0; i < n; i++) { const s = S[Math.min(i, S.length - 1)], b = S[Math.min(i + 1, S.length - 1)]; d.subVectors(s, b); if (d.lengthSq() < 1e-8) d.set(0, 1, 0); w.subVectors(P3.occhio, s).cross(d).normalize().multiplyScalar(r * (1 - i / n)); p.set([s.x + w.x, s.y + w.y, s.z + w.z, s.x - w.x, s.y - w.y, s.z - w.z], i * 6); a[i * 2] = a[i * 2 + 1] = 1 - i / n; } g.attributes.position.needsUpdate = g.attributes.a.needsUpdate = true; } };
}
