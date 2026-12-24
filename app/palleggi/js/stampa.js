// L'aspetto da figurina stampata: colori piatti, ombre a puntini, contorno a inchiostro.
const INCHIOSTRO = '#1d1a5a';
P3.stile = m => {
  if (m.userData.stampa || !m.isMeshStandardMaterial) return; m.userData.stampa = 1; m.roughness = 1; m.metalness = 0; m.envMapIntensity = 0;
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
    { float k0=max(.004,dot(diffuseColor.rgb,vec3(.3333))); float l=dot(outgoingLight-totalEmissiveRadiance,vec3(.3333))/k0;
      vec2 q=gl_FragCoord.xy/PASSO; q=mat2(.7071,-.7071,.7071,.7071)*q; float d=length(fract(q)-.5); float r=clamp((.86-l)/.5,0.,1.)*.74; float a=fwidth(d)*.8; float o=1.-smoothstep(r-a,r+a,d); if(l>.86)o=0.;
      vec3 c=diffuseColor.rgb; outgoingLight=mix(c,c*vec3(.52,.44,.74)+vec3(.012,.0,.05),o)+totalEmissiveRadiance; }
    #include <opaque_fragment>`).replace('void main() {', `const float PASSO=${(5.2 * (P3.dpr || 1) / 1).toFixed(2)};\nvoid main() {`); };
};
const contorni = {};
function matContorno(w) { return contorni[w] ||= new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { c: { value: tinta(INCHIOSTRO) }, w: { value: w } }, vertexShader: 'uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);float k=clamp(-p.z*.28,.6,2.6);p.xyz+=n*w*k;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }); }
// aggiunge il contorno a un oggetto già fatto (usa la stessa forma)
function contorna(o, w = .009) { const L = []; o.traverse(m => { if (m.isMesh && !m.userData.con && !m.isInstancedMesh) L.push(m); }); for (const m of L) { m.userData.con = 1; const c = new THREE.Mesh(m.geometry, matContorno(w)); c.userData.con = 1; m.add(c); } return o; }
const disegnato = (g, w = .02, ombra = 3) => contorna(pezzo(g, undefined, ombra), w);
