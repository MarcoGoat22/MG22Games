// La radio: un disegno solo che resta fermo in pagina; il gioco muove ago, ante e zona nascosta.
const R = (() => {
  const X0 = 44, PX = 2.72, x = v => X0 + v * PX; // la scala va da 0 a 100
  const zone = [[-13.5, 5, '#e6b96f', 2], [-8.5, 5, '#dc9b4a', 3], [-3.5, 7, '#b93a22', 4], [3.5, 5, '#dc9b4a', 3], [8.5, 5, '#e6b96f', 2]];
  let v = 50, el, mosso = () => {}, libera = false;
  const tacche = Array.from({ length: 41 }, (_, i) => { const l = i % 10 ? i % 5 ? 6 : 10 : 15; return `M${X0 + i * 6.8} 101V${101 - l}`; }).join('');
  const svg = `<svg viewBox="0 -62 360 350" role="group" aria-label="Radio">
<defs><linearGradient id="noce" x2="0" y2="1"><stop stop-color="#9a6540"/><stop offset="1" stop-color="#6e432a"/></linearGradient>
<linearGradient id="ottone" x2="1" y2="1"><stop stop-color="#e2c78f"/><stop offset="1" stop-color="#9a7844"/></linearGradient>
<linearGradient id="vetro" x2="0" y2="1"><stop stop-color="#fbf0d6"/><stop offset="1" stop-color="#f0d9a8"/></linearGradient>
<clipPath id="fin"><rect x="30" y="38" width="300" height="104" rx="11"/></clipPath><clipPath id="tela"><rect x="26" y="162" width="186" height="96" rx="12"/></clipPath><clipPath id="cassa"><rect x="4" y="10" width="352" height="266" rx="34"/></clipPath></defs>
<ellipse cx="180" cy="284" rx="172" ry="5" fill="#2a1a13" opacity=".5"/>
<g id="gatto" transform="translate(256 10)"><path class="gcoda" d="M44-6C62-4 60 14 58 30C57 40 64 42 67 36" fill="none" stroke="#d98438" stroke-width="9" stroke-linecap="round"/>
<g class="gcorpo"><path d="M-46 2C-50-30-18-44 10-42C40-40 56-22 52 2Z" fill="#e08d42"/><path d="M20-41C42-38 56-22 52 2H18C36-8 36-30 20-41Z" fill="#c06f2e" opacity=".55"/><path d="M4-42L8-30M16-41L19-29M28-38L29-28" stroke="#b9682a" stroke-width="3.500" stroke-linecap="round"/></g>
<g class="gtesta"><path d="M-55-22L-56-42Q-46-38-40-31ZM-14-22L-12-42Q-22-38-28-31Z" fill="#e08d42"/><path d="M-53-31L-53-37Q-48-35-45-31ZM-16-31L-15-37Q-20-35-24-31Z" fill="#a5563a"/><path d="M-35-35C-20-35-11-25-12-13C-13-2-22 3-35 3S-57-2-58-13C-59-25-50-35-35-35Z" fill="#e08d42"/><path d="M-40-34L-39-27M-35-35V-26M-30-34L-31-27" stroke="#b9682a" stroke-width="2.600" stroke-linecap="round"/><path d="M-35-13C-28-13-25-8-27-4Q-35 3-43-4C-45-8-42-13-35-13Z" fill="#f6dcc0"/><path d="M-37.500-12.500H-32.500L-35-10Z" fill="#7c3f2e"/><path d="M-39-6Q-37-4.500-35-7Q-33-4.500-31-6" stroke="#7c3f2e" stroke-width="1.300" fill="none" stroke-linecap="round"/>
<path class="dorme" d="M-50-16Q-46-13-42-16M-28-16Q-24-13-20-16" stroke="#3a2415" stroke-width="1.800" fill="none" stroke-linecap="round"/><g class="sveglio"><circle cx="-46" cy="-17" r="3.600" fill="#3a2415"/><circle cx="-24" cy="-17" r="3.600" fill="#3a2415"/><circle cx="-47" cy="-18.200" r="1.100" fill="#fff"/><circle cx="-25" cy="-18.200" r="1.100" fill="#fff"/></g></g></g>
<rect x="34" y="270" width="34" height="14" rx="4" fill="#33211a"/><rect x="292" y="270" width="34" height="14" rx="4" fill="#33211a"/>
<rect x="4" y="10" width="352" height="266" rx="34" fill="url(#noce)"/><g clip-path="url(#cassa)"><path d="M0 24Q120 14 200 24T380 20M0 152Q90 146 190 154T370 150M0 268Q120 258 220 268T370 262M218 170Q250 158 360 168M216 256Q280 246 360 254" stroke="#5b3621" stroke-width="1.500" fill="none" opacity=".5"/><path d="M4 226V240Q4 276 38 276H322Q356 276 356 240V226Q356 266 322 266H38Q4 266 4 226Z" fill="#432719" opacity=".55"/><path d="M8 44Q8 14 38 14H322Q352 14 352 44" stroke="#c99466" stroke-width="2" fill="none"/></g>
<rect x="25" y="33" width="310" height="114" rx="15" fill="url(#ottone)"/><g clip-path="url(#fin)"><rect x="30" y="38" width="300" height="104" fill="url(#vetro)"/>
<g id="zona">${zone.map(([a, w, c, p]) => `<g class="${p === 4 ? 'cen' : ''}"><rect x="${a * PX}" y="38" width="${w * PX}" height="66" fill="${c}"/><text x="${(a + w / 2) * PX}" y="60" text-anchor="middle" font-family="Josefin Sans,sans-serif" font-weight="600" font-size="13" fill="${p === 4 ? '#fff' : '#3a2415'}">${p}</text></g>`).join('')}</g>
<g class="anta sx"><rect x="28" y="38" width="152" height="66" fill="#c9ab78"/><path d="M40 38V104M60 38V104M80 38V104M100 38V104M120 38V104M140 38V104M160 38V104" stroke="#b69560" stroke-width="2"/><rect x="176" y="38" width="4" height="66" fill="#a5834f"/></g>
<g class="anta dx"><rect x="180" y="38" width="152" height="66" fill="#c9ab78"/><path d="M200 38V104M220 38V104M240 38V104M260 38V104M280 38V104M300 38V104M320 38V104" stroke="#b69560" stroke-width="2"/><rect x="180" y="38" width="4" height="66" fill="#a5834f"/></g>
<path d="${tacche}" stroke="#3a2415" stroke-width="1.600"/><path d="M30 104H330" stroke="#3a2415" stroke-width="1.200" opacity=".6"/>
<g id="ago"><path d="M0 38V110" stroke="#fdf3dc" stroke-width="6"/><path d="M-9 37H9L0 51Z" fill="#fdf3dc"/><path d="M0 38V109" stroke="#231610" stroke-width="3"/><path d="M-6 38H6L0 47.500Z" fill="#231610"/></g>
<path d="M30 38H130L74 142H30Z" fill="#fff" opacity=".13"/></g>
<rect id="scala" x="26" y="34" width="308" height="112" fill="transparent"/>
<rect x="23" y="159" width="192" height="102" rx="15" fill="#4d2e1d"/><g clip-path="url(#tela)"><rect x="26" y="162" width="186" height="96" fill="#cdbb9d"/><path d="${Array.from({ length: 16 }, (_, i) => `M26 ${167 + i * 6}H212`).join('')}" stroke="#a9946f" stroke-width="2" /><path d="${Array.from({ length: 5 }, (_, i) => `M${57 + i * 31} 160V260`).join('')}" stroke="#6e432a" stroke-width="7"/><path d="M26 162H212V170H26Z" fill="#2a1a13" opacity=".2"/></g>
<g id="manop" tabindex="0" role="slider" aria-label="Manopola" aria-valuemin="0" aria-valuemax="100"><circle cx="286" cy="212" r="60" fill="transparent"/><circle class="fuoco" cx="286" cy="210" r="52" fill="none" stroke="transparent" stroke-width="2"/><path d="${Array.from({ length: 21 }, (_, i) => { const a = (-150 + i * 15) * Math.PI / 180, s = Math.sin(a), c = -Math.cos(a); return `M${286 + s * 47} ${210 + c * 47}L${286 + s * 51} ${210 + c * 51}`; }).join('')}" stroke="#d9bd86" stroke-width="1.500"/>
<circle cx="288" cy="215" r="42" fill="#33211a" opacity=".55"/><circle cx="286" cy="210" r="42" fill="url(#ottone)"/><circle cx="286" cy="210" r="36" fill="#f1e3c6"/><path d="M286 174A36 36 0 0 1 286 246A48 48 0 0 0 286 174Z" fill="#c9b48c" opacity=".7"/>
<g id="giro"><circle cx="286" cy="210" r="28" fill="none" stroke="#c4ae84" stroke-width="1.500"/><rect x="284" y="178" width="4" height="17" rx="2" fill="#b93a22"/></g></g></svg><div id="ea"></div><div id="eb"></div>`;

  function metti(n, zitto) {
    n = Math.max(0, Math.min(100, n)); const d = n - v; v = n;
    el.querySelector('#ago').setAttribute('transform', `translate(${x(v)} 0)`);
    el.querySelector('#giro').setAttribute('transform', `rotate(${(v - 50) * 3} 286 210)`);
    const m = el.querySelector('#manop'); m.setAttribute('aria-valuenow', Math.round(v));
    if (!zitto) mosso(v, d);
  }
  function monta(e, f) {
    el = e; mosso = f; el.innerHTML = svg; metti(50, true);
    const s = el.querySelector('svg'), m = el.querySelector('#manop'), sc = el.querySelector('#scala');
    const pt = ev => { const r = s.getBoundingClientRect(), k = 360 / r.width; return [(ev.clientX - r.left) * k, (ev.clientY - r.top) * k - 62]; };
    const ang = ev => { const [a, b] = pt(ev); return Math.atan2(b - 210, a - 286) * 180 / Math.PI; };
    let modo = '', prima = 0;
    m.addEventListener('pointerdown', ev => { if (!libera) return; modo = 'giro'; prima = ang(ev); m.setPointerCapture(ev.pointerId); });
    m.addEventListener('pointermove', ev => { if (modo !== 'giro') return; const a = ang(ev); let d = a - prima; if (d > 180) d -= 360; if (d < -180) d += 360; prima = a; metti(v + d / 3); });
    sc.addEventListener('pointerdown', ev => { if (!libera) return; modo = 'scala'; sc.setPointerCapture(ev.pointerId); metti((pt(ev)[0] - X0) / PX); });
    sc.addEventListener('pointermove', ev => { if (modo === 'scala') metti((pt(ev)[0] - X0) / PX); });
    for (const z of [m, sc]) for (const k of ['pointerup', 'pointercancel']) z.addEventListener(k, () => { modo = ''; });
    m.addEventListener('keydown', ev => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }[ev.key]; if (d && libera) { ev.preventDefault(); metti(v + d); } });
  }
  return {
    monta, metti, get v() { return v; },
    libera(s) { libera = s; el.classList.toggle('fermo', !s); },
    ante(s) { el.classList.toggle('aperta', s); },
    zona(c) { const z = el.querySelector('#zona'); z.style.display = c == null ? 'none' : ''; if (c != null) z.setAttribute('transform', `translate(${x(c)} 0)`); },
    carta(a, b) { el.querySelector('#ea').textContent = a; el.querySelector('#eb').textContent = b; },
    gatto(s) { el.querySelector('#gatto').classList.toggle('su', s); },
    punti(v, c) { const d = Math.abs(v - c); return d <= 3.5 ? 4 : d <= 8.5 ? 3 : d <= 13.5 ? 2 : 0; }
  };
})();
