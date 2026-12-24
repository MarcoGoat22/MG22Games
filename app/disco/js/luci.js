// Il piano di chiodini luminosi: ogni chiodino è una lampadina, e tutto quello che si legge sul tavolo si scrive con quelle.
const PX = .4, NX = 97, NZ = 65, CX = 48, CZ = 32; // passo dei chiodini; indice del centro
const LET = {}; ('0 3E5149453E 1 00427F4000 2 4261514946 3 2141454B31 4 1814127F10 5 2745454539 6 3C4A494930 7 0171090503 8 3649494936 9 064949291E A 7E1111117E B 7F49494936 C 3E41414122 D 7F4141221C E 7F49494941 F 7F09090901 G 3E4149497A H 7F0808087F I 00417F4100 J 2040413F01 K 7F08142241 L 7F40404040 M 7F020C027F N 7F0408107F O 3E4141413E P 7F09090906 Q 3E4151215E R 7F09192946 S 4649494931 T 01017F0101 U 3F4040403F V 1F2040201F W 3F4038403F X 6314081463 Y 0708700807 Z 6151494543 ! 00005F0000 + 08083E0808 - 0808080808').split(' ').forEach((t, i, a) => { if (i % 2 === 0) LET[t] = a[i + 1].match(/../g).map(h => parseInt(h, 16)); });
const Luci = {
  cur: new Float32Array(NX * NZ * 3), base: new Float32Array(NX * NZ * 3), out: new Uint8Array(NX * NZ * 4), onde: [], tex: null, mat: null, fondo: null,
  crea(tema) {
    this.tex = new THREE.DataTexture(this.out, NX, NZ, THREE.RGBAFormat); this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter; this.tex.needsUpdate = true;
    this.mat = new THREE.ShaderMaterial({ uniforms: { t: { value: this.tex }, fondo: { value: tinta(tema.fondo) }, spento: { value: tinta(tema.spento) }, om: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, 0)) }, mezzo: { value: new THREE.Vector2(5, 8) } },
      vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 p;uniform sampler2D t;uniform vec3 fondo,spento;uniform vec4 om[8];uniform vec2 mezzo;
        vec3 L(vec2 c){if(c.x<0.||c.y<0.||c.x>96.||c.y>64.)return vec3(0.);return texture2D(t,(c+.5)/vec2(${NX}.,${NZ}.)).rgb;}
        void main(){ vec2 g=vec2(p.x,-p.y)/${PX}+vec2(${CX}.,${CZ}.); vec2 c=floor(g+.5),q=g-c; float d=length(q); vec3 v=L(c); float a=max(v.r,max(v.g,v.b));
          vec3 al=(L(g+vec2(.8,0.))+L(g-vec2(.8,0.))+L(g+vec2(0.,.8))+L(g-vec2(0.,.8)))*.25+(L(g+vec2(1.7,1.7))+L(g-vec2(1.7,1.7))+L(g+vec2(1.7,-1.7))+L(g+vec2(-1.7,1.7)))*.12;
          float e=fwidth(d); float dentro=1.-smoothstep(.41-e,.41+e,d), cu=sqrt(max(0.,1.-d*d/.17));
          vec3 tavola=fondo*(.82+.18*smoothstep(.41,.5,d))+al*.34; tavola*=1.-.35*(1.-smoothstep(.41,.49,d));
          vec3 testa=mix(spento*(.62+.5*cu),v*(.62+.55*cu)+vec3(1.)*pow(cu,5.)*a*a*.34,clamp(a*1.25,0.,1.)); testa+=al*.12;
          testa+=vec3(1.)*(1.-smoothstep(.05,.13,abs(d-.2)))*.05+vec3(1.)*smoothstep(.3,.36,d)*(1.-smoothstep(.37,.41,d))*.045;
          vec3 k=mix(tavola,testa,dentro); vec2 w=vec2(p.x,-p.y); float s=1.; for(int i=0;i<8;i++){ if(om[i].z>0.) s*=1.-om[i].w*(1.-smoothstep(om[i].z*.72,om[i].z*1.42,length(w-om[i].xy))); }
          vec2 m=abs(w)-mezzo; float me=max(m.x,m.y);k*=me>0.?mix(.42,.66,smoothstep(.7,1.5,me)):1.-.5*smoothstep(-.42,0.,me); gl_FragColor=vec4(k*s,1.);
          #include <colorspace_fragment>
        }` });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), this.mat); o.rotation.x = -Math.PI / 2; return o;
  },
  tema(t) { this.mat.uniforms.fondo.value.set(t.fondo); this.mat.uniforms.spento.value.set(t.spento); }, pulisci() { this.base.fill(0); },
  punto(i, j, c, f = 1, b = this.base) { i += CX; j += CZ; if (i < 0 || j < 0 || i >= NX || j >= NZ) return; const k = (j * NX + i) * 3, q = typeof c === 'string' ? (TI[c] ||= tinta(c)) : c; b[k] = q.r * f; b[k + 1] = q.g * f; b[k + 2] = q.b * f; },
  accendi(i, j, c, f = 1) { i += CX; j += CZ; if (i < 0 || j < 0 || i >= NX || j >= NZ) return; const k = (j * NX + i) * 3, q = TI[c] ||= tinta(c), b = this.cur; if (Math.max(q.r, q.g, q.b) * f < Math.max(b[k], b[k + 1], b[k + 2]) * .8) return; b[k] = q.r * f; b[k + 1] = q.g * f; b[k + 2] = q.b * f; },
  // testo in chiodini; giro = true per chi sta seduto dall'altra parte
  testo(s, cx, cz, c, f = 1, giro = false, b = this.base) { s = String(s).toUpperCase(); const w = s.length * 6 - 1; for (let n = 0; n < s.length; n++) { const L = LET[s[n]]; if (!L) continue; for (let x = 0; x < 5; x++) for (let y = 0; y < 7; y++) if (L[x] >> y & 1) { const i = n * 6 + x - (w >> 1), j = y - 3; this.punto(cx + (giro ? -i : i), cz + (giro ? -j : j), c, f, b); } } },
  disegno(D, cx, cz, c, f = 1, giro = false) { D.forEach((r, y) => { const w = r.length * 2 - 1; for (let x = 0; x < w; x++) { const k = r[x < r.length ? x : w - 1 - x], i = x - (w >> 1), j = y - (D.length >> 1); if (k !== '.') this.punto(cx + (giro ? -i : i), cz + (giro ? -j : j), k === '#' ? c : k === 'o' ? '#fff3dc' : '#e2263c', f); } }); },
  onda(x, z, c, f = 1, v = 15, l = 1.1, r = 9) { if (this.onde.length > 9) this.onde.shift(); this.onde.push({ x, z, c: tinta(c), f, v, l, r, t: 0 }); },
  passo(dt) {
    const C = this.cur, B = this.base, O = this.out, k = 1 - Math.exp(-dt * 6.5); for (const o of this.onde) o.t += dt; this.onde = this.onde.filter(o => o.t * o.v < o.r + o.l * 2); const W = this.onde;
    for (let j = 0, n = 0, m = 0; j < NZ; j++) { const z = (j - CZ) * PX; for (let i = 0; i < NX; i++, n += 3, m += 4) { let r = C[n] += (B[n] - C[n]) * k, g = C[n + 1] += (B[n + 1] - C[n + 1]) * k, b = C[n + 2] += (B[n + 2] - C[n + 2]) * k; const x = (i - CX) * PX; for (const o of W) { const d = Math.hypot(x - o.x, z - o.z), u = Math.abs(d - o.t * o.v) / o.l; if (u < 1) { const a = (1 - u) * o.f * Math.max(0, 1 - d / o.r); r += o.c.r * a; g += o.c.g * a; b += o.c.b * a; } } O[m] = r > 1 ? 255 : r * 255; O[m + 1] = g > 1 ? 255 : g * 255; O[m + 2] = b > 1 ? 255 : b * 255; O[m + 3] = 255; } }
    this.tex.needsUpdate = true;
  }
}, TI = {};
