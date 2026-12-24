// Il telaio da ricamo: lino teso in un cerchio di legno. La parola si ricama da sinistra a destra, l'ago la segue.
const Telaio = (() => {
  let el, prima = '';
  const fiore = (x, y, r, c, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<path d="M0-3C-5-7-4-13 0-14 4-13 5-7 0-3Z" transform="rotate(${a})" fill="${c}"/><path d="M0-4V-12" transform="rotate(${a})" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>`).join('')}<circle r="3.400" fill="#d9a441"/></g>`;
  const ramo = (d, foglie) => `<path d="${d}" fill="none" stroke="#6f8468" stroke-width="2.200" stroke-dasharray="5 2.200" stroke-linecap="round"/>${foglie.map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C5-5 13-5 17 0 13 5 5 5 0 0Z" fill="#7f9676"/><path d="M2 0H15" stroke="#5d7257" stroke-width="1"/></g>`).join('')}`;
  const ghirlanda = f => `<g transform="${f}">${ramo('M116 214Q150 238 195 238', [[128, 221, 60], [142, 229, -40], [160, 235, 50], [172, 236, -30]])}${fiore(113, 209, 0, '#c0584c', .95)}${fiore(152, 233, 20, '#5f7f93', .7)}</g>`;
  function monta(e) { el = e; el.innerHTML = `<svg viewBox="0 0 390 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><clipPath id="tela"><circle cx="195" cy="146" r="119"/></clipPath><clipPath id="svela"><rect class="sv" x="60" y="60" width="270" height="170"/></clipPath>
<pattern id="lino" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#ece4d5"/><path d="M0 1.500H6M0 4.500H6M1.500 0V6M4.500 0V6" stroke="#dbd0bc" stroke-width=".7"/></pattern><pattern id="raso" width="3.200" height="3.200" patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><rect width="3.200" height="3.200" fill="#c4574b"/><path d="M0 .8H3.200" stroke="#9c342b" stroke-width="1.100"/></pattern></defs>
<rect x="-900" y="262" width="2200" height="60" fill="#7a5a45"/><path d="M-900 263H1300" stroke="#99755b" stroke-width="2"/>
<g><ellipse cx="42" cy="282" rx="28" ry="4" fill="#3b2a22" opacity=".45"/><rect x="24" y="240" width="36" height="36" fill="#b8443a"/><path d="M24 246H60M24 252H60M24 258H60M24 264H60M24 270H60" stroke="#96332b" stroke-width="1.300"/><rect x="19" y="234" width="46" height="8" rx="3" fill="#caa273"/><rect x="19" y="274" width="46" height="8" rx="3" fill="#b88d5e"/></g>
<g><ellipse cx="340" cy="283" rx="34" ry="4" fill="#3b2a22" opacity=".45"/><path d="M308 266C308 248 324 242 340 242S372 248 372 266 356 283 340 283 308 282 308 266Z" fill="#5f7f93"/><path d="M340 243V282M340 243Q322 256 324 281M340 243Q358 256 356 281" stroke="#486579" stroke-width="1.600" fill="none"/><path d="M328 246 320 226M342 243 344 221M352 246 362 228" stroke="#e8e6e0" stroke-width="1.600"/><circle cx="320" cy="225" r="3.500" fill="#d9a441"/><circle cx="344" cy="220" r="3.500" fill="#c0584c"/><circle cx="362" cy="227" r="3.500" fill="#f3ead8"/></g>
<ellipse cx="195" cy="281" rx="86" ry="5" fill="#3b2a22" opacity=".4"/><path d="M186 8H204V24H186Z" fill="#c39a69"/><rect x="180" y="4" width="30" height="8" rx="3" fill="#d9b981"/><circle cx="195" cy="8" r="3" fill="#8d6b3f"/>
<circle cx="195" cy="150" r="129" fill="#6b4c33" opacity=".4"/><circle cx="195" cy="146" r="129" fill="#b98d5d"/><circle cx="195" cy="146" r="126" fill="none" stroke="#d8b381" stroke-width="2.500"/><circle cx="195" cy="146" r="119" fill="url(#lino)"/><circle cx="195" cy="146" r="118" fill="none" stroke="#8f6a43" stroke-width="2" opacity=".5"/>
<g clip-path="url(#tela)">${ghirlanda('')}${ghirlanda('translate(390 0) scale(-1 1)')}${ghirlanda('translate(0 292) scale(1 -1)')}${ghirlanda('translate(390 292) scale(-1 -1)')}</g>
<circle class="giro" cx="195" cy="146" r="124" pathLength="100" transform="rotate(-90 195 146)"/>
<g class="ricamo"><g clip-path="url(#svela)" id="parola"></g></g><g class="ago"><path d="M0 0C-30 26-66 8-96 40" fill="none" stroke="#b8443a" stroke-width="2"/><path d="M-3 3 38-38 41-35 0 6Z" fill="#e9edf0"/><path d="M0 6 41-35 38-38Z" fill="#a9b3ba"/><ellipse cx="2" cy="1" rx="1.200" ry="4" transform="rotate(45 2 1)" fill="#5e6a73"/></g></svg>`; }
  function scrivi(p) { // una o due parole, grandi quanto basta per stare nel cerchio
    const n = p.length; el.querySelector('#parola').innerHTML = p.map((t, i) => { const c = Math.min(n > 1 ? 40 : 50, 330 / Math.max(t.length, 4)); return `<text x="195" y="${(n > 1 ? [134, 180][i] : 162)}" text-anchor="middle" font-family="Cabin,sans-serif" font-weight="700" font-size="${c.toFixed(1)}" fill="url(#raso)" stroke="#8d2e26" stroke-width=".8">${esc(t)}</text>`; }).join(''); }
  function stato({ parole = [], ricama = false, tempo = 0 }) {
    const k = parole.join() + ricama; el.classList.toggle('vuoto', !parole.length);
    if (k !== prima) { prima = k; if (parole.length) scrivi(parole); el.classList.remove('ricama'); if (ricama) { void el.offsetWidth; el.classList.add('ricama'); } }
    const g = el.querySelector('.giro'); g.getAnimations().forEach(a => a.cancel()); g.style.opacity = tempo ? 1 : 0;
    if (tempo) g.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: 100 }], { duration: tempo, fill: 'forwards' });
  }
  return { monta, stato };
})();
