// Volti dei passeggeri: disegno a tre inchiostri, con la luce della lanterna da sinistra. Ogni volto è un oggetto di numeri.
const VOLTI = (() => {
  let k = 0;
  const INK = '#0b2a2d', PELLI = ['#f7d3bd', '#eebb9d', '#d9a183', '#c9d3bf', '#b98263'], CAPELLI = ['#12393b', '#7c3b2c', '#d7dccb', '#e08a4a', '#8fa79a', '#5a2a2e'], ABITI = ['#145356', '#c8503f', '#d8a63a', '#5d6f8c', '#7a4a5e', '#2f7d62', '#e6dcc0', '#3b3f52'];
  // contorni del viso
  const TESTE = [
    'M62 88Q60 44 100 44T138 88Q138 128 124 144 112 156 100 156T76 144Q62 128 62 88Z',
    'M58 92Q56 46 100 46T142 92Q144 124 130 140 116 154 100 154T70 140Q56 124 58 92Z',
    'M66 84Q64 40 100 40T134 84Q135 126 122 148 110 164 100 164T78 148Q65 126 66 84Z',
    'M60 86Q60 46 100 46T140 86L136 132Q132 152 116 154H84Q68 152 64 132Z',
    'M64 86Q62 44 100 44T136 86Q134 116 118 142 108 158 100 158T82 142Q66 116 64 86Z'];
  const BASE = [156, 154, 164, 154, 158];
  const NASI = ['M100 88L93 114Q99 119 106 115', 'M101 86Q88 104 90 114 98 121 108 114', 'M99 90L88 116 105 118', 'M100 92Q96 104 95 110 100 116 105 110', 'M102 84Q92 92 97 100 90 108 92 115 100 120 108 114'];
  const BOCCHE = ['M86 132Q100 140 114 132', 'M86 134H114', 'M87 136Q100 128 113 136', 'M88 130Q104 142 114 129', 'M92 133Q100 137 108 133'];
  // capelli: dietro e davanti
  const DIETRO = { 5: 'M56 80Q52 32 100 32T144 80V150Q146 172 134 176L128 120 72 120 66 176Q54 172 56 150Z', 6: 'M54 84Q48 34 100 34T146 84Q156 118 138 134L62 134Q44 118 54 84Z', 7: 'M78 34a22 20 0 1 1 44 0Z', 9: 'M56 80Q56 36 100 36T144 80L146 128 130 130H70L54 128Z', 11: 'M50 74a16 16 0 0 1 14-26 20 20 0 0 1 32-14 20 20 0 0 1 34 8 18 18 0 0 1 18 28 16 16 0 0 1-2 30 14 14 0 0 1-14 18H66a14 14 0 0 1-14-18 16 16 0 0 1-2-26Z' };
  const DAVANTI = {
    0: '', 1: 'M61 86Q54 40 100 36 144 38 139 86L133 70Q118 66 112 56 92 72 70 68Z', 2: 'M60 90Q50 40 98 36 146 34 140 90L134 72Q120 74 86 56 78 70 67 74Z',
    3: 'M60 92Q58 72 66 66L70 94ZM140 92Q142 72 134 66L130 94Z', 4: 'M60 82Q52 34 100 32 148 32 140 82 134 58 120 60L112 50 104 60 94 50 86 62 76 54Q66 60 60 82Z',
    5: 'M60 92Q52 36 100 36T140 92Q138 62 102 52 66 62 60 92Z', 6: 'M60 88Q56 40 102 40T140 88Q132 70 118 62 92 78 62 72Z', 7: 'M61 84Q58 38 100 38T139 84Q128 56 100 54 72 56 61 84Z',
    8: 'M60 84Q58 44 100 42T140 84L134 66Q100 52 66 66Z', 9: 'M58 88Q56 38 100 38T142 88L136 76H64Z', 10: 'M62 78Q64 44 100 42T138 78Q130 62 100 60 70 62 62 78Z', 11: 'M62 82a10 10 0 0 1 8-18 12 12 0 0 1 20-6 12 12 0 0 1 20 0 12 12 0 0 1 20 6 10 10 0 0 1 8 18 60 40 0 0 0-76 0Z' };
  const CAPPELLI = {
    1: c => `<path d="M40 66Q100 48 160 66 158 76 100 66 42 76 40 66Z" fill="${INK}"/><path d="M66 62Q62 22 84 22 100 30 116 22 138 22 134 62 100 54 66 62Z" fill="${c}"/><path d="M66 62Q65 54 65 50 100 42 135 50 135 54 134 62 100 54 66 62Z" fill="${INK}"/>`,
    2: c => `<path d="M58 66Q52 30 104 30 152 32 150 58 162 64 160 72 110 54 58 66Z" fill="${c}"/><path d="M104 62Q140 60 160 72 130 76 100 64Z" fill="${INK}"/>`,
    3: c => `<path d="M58 70Q58 26 100 26T142 70Q100 58 58 70Z" fill="${c}"/><path d="M56 70Q100 54 144 70V58Q100 44 56 58Z" fill="${INK}" opacity=".85"/><circle cx="100" cy="24" r="8" fill="${INK}"/>`,
    4: c => `<path d="M52 176Q44 40 100 34 156 40 148 176L130 160Q144 60 100 58 56 60 70 160Z" fill="${c}"/><path d="M100 34Q156 40 148 176L130 160Q144 60 100 58Z" fill="${INK}" opacity=".22"/>`,
    5: c => `<path d="M60 58H140V44Q138 30 100 30T60 44Z" fill="${c}"/><path d="M56 58H144V66Q100 58 56 66Z" fill="${INK}"/><circle cx="100" cy="46" r="6" fill="#d8a63a"/>`,
    6: c => `<path d="M70 58Q60 30 84 34 90 14 108 26 132 18 130 38 144 46 130 58Z" fill="#f6efdc"/><path d="M70 50H131V62Q100 54 70 62Z" fill="#dcd6bd"/>`,
    7: c => `<path d="M48 62Q100 36 152 62 128 54 100 54T48 62Z" fill="${c}"/><path d="M74 54Q78 30 104 32 126 34 126 54Q100 46 74 54Z" fill="${c}"/><path d="M118 40q14-22 26-20-4 20-22 28Z" fill="#d8a63a"/>` };
  const COLLI = {
    0: () => '<path d="M84 164L100 186 116 164 124 172 112 200H88L76 172Z" fill="#f6efdc"/><path d="M96 182h8l4 28h-16Z" fill="#c8503f"/>',
    1: () => '<path d="M78 168Q100 194 122 168L128 178Q100 210 72 178Z" fill="#f6efdc"/>',
    2: () => '<path d="M82 164L100 182 118 164 122 176 104 186 100 182 96 186 78 176Z" fill="#f6efdc"/><path d="M86 180L100 188 86 196ZM114 180L100 188 114 196Z" fill="#0b2a2d"/>',
    3: () => '<g fill="#f6efdc"><circle cx="76" cy="172" r="4.500"/><circle cx="83" cy="180" r="4.500"/><circle cx="91" cy="185" r="4.500"/><circle cx="100" cy="187" r="4.500"/><circle cx="109" cy="185" r="4.500"/><circle cx="117" cy="180" r="4.500"/><circle cx="124" cy="172" r="4.500"/></g>',
    4: c => `<path d="M72 160Q100 178 128 160L134 180Q100 202 66 180Z" fill="${c}"/><path d="M72 160Q100 178 128 160L134 180Q100 202 66 180Z" fill="${INK}" opacity=".3"/><path d="M112 184l16 30-18 4-8-30Z" fill="${c}"/>`,
    5: () => '<path d="M66 176L84 160 100 200 116 160 134 176 112 220H88Z" fill="#0b2a2d" opacity=".45"/>' };
  function gatto(f) {
    const n = k++, c = '#e8833a';
    return `<defs><clipPath id="vg${n}"><path d="M56 96L52 44 82 62Q100 56 118 62L148 44 144 96Q146 144 100 146 54 144 56 96Z"/></clipPath></defs><path d="M52 220Q46 140 100 138T148 220Z" fill="${c}"/><path d="M100 138Q154 140 148 220H112Z" fill="${INK}" opacity=".28"/><g clip-path="url(#vg${n})"><path d="M40 30H160V160H40Z" fill="${c}"/><path d="M108 30H160V160H100Q126 110 108 30Z" fill="${INK}" opacity=".28"/><path d="M94 56h12l-4 22h-4ZM76 62l10-4 2 18ZM124 62l-10-4-2 18ZM50 104l20 4-20 6ZM150 104l-20 4 20 6Z" fill="#b1531f"/><path d="M100 112Q72 112 76 132T100 148 124 132 100 112Z" fill="#f8e3c8"/></g><path d="M60 54l3 22 13-9ZM140 54l-3 22-13-9Z" fill="#f2a38a"/><ellipse cx="80" cy="98" rx="9" ry="10" fill="#f3e7a0"/><ellipse cx="120" cy="98" rx="9" ry="10" fill="#f3e7a0"/><path d="M80 89q4 9 0 18-4-9 0-18ZM120 89q4 9 0 18-4-9 0-18Z" fill="${INK}"/><path d="M95 113h10l-5 6Z" fill="#c8503f"/><path d="M100 119v5q-6 8-13 3M100 124q6 8 13 3M72 118l-26-4M72 124l-25 6M128 118l26-4M128 124l25 6" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>`;
  }
  /* f: t testa, p pelle, c capelli, cc colore, o occhi, n naso, b bocca, ba baffi, br barba, oc occhiali, ca cappello, a abito, co collo, neo, or orecchini, ru rughe, s sesso */
  function disegna(f, foto) {
    if (f.gatto) return gatto(f);
    const n = k++, T = TESTE[f.t], y = BASE[f.t], pe = PELLI[f.p], cc = CAPELLI[f.cc], ab = ABITI[f.a], ca = foto ? 0 : f.ca;
    const cap = ca && ca !== 4 && [4, 7, 11].includes(f.c) ? 8 : f.c;
    let h = `<defs><clipPath id="v${n}"><path d="${T}"/></clipPath><clipPath id="w${n}"><path d="M0 0H200V220H0Z"/></clipPath></defs><g clip-path="url(#w${n})">`;
    if (DIETRO[cap] && ca !== 4 && !(ca && cap === 7)) h += `<path d="${DIETRO[cap]}" fill="${cc}"/><path d="${DIETRO[cap]}" fill="${INK}" opacity=".3"/>`;
    h += `<path d="M22 222Q24 178 78 168L122 168Q176 178 178 222Z" fill="${ab}"/><path d="M112 168H122Q176 178 178 222H128Q136 190 112 168Z" fill="${INK}" opacity=".32"/>`;
    h += `<path d="M82 138H118V172Q100 190 82 172Z" fill="${pe}"/><path d="M82 ${y - 8}Q104 ${y + 12} 118 ${y - 14}V172Q108 182 98 180 104 166 82 160Z" fill="${INK}" opacity=".34"/>`;
    h += COLLI[f.co](ABITI[(f.a + 3) % 8]);
    // orecchie e viso
    h += `<path d="M64 92q-12-6-11 6t13 16ZM136 92q12-6 11 6t-13 16Z" fill="${pe}"/><path d="M136 92q12-6 11 6t-13 16Z" fill="${INK}" opacity=".34"/>`;
    h += `<g clip-path="url(#v${n})"><path d="M40 30H160V170H40Z" fill="${pe}"/><path d="M112 30H160V170H92Q122 152 116 118 104 108 113 86 120 60 112 30Z" fill="${INK}" opacity=".3"/>`;
    if (f.br) { h += `<path d="${f.br === 1 ? 'M56 104Q70 126 82 124 100 118 118 124 130 126 144 104V170H56Z' : 'M78 126Q100 116 122 126L120 170H80Z'}" fill="${cc}"/><path d="M104 118Q130 126 144 104V170H104Z" fill="${INK}" opacity=".26"/>`; }
    h += '</g>';
    if (f.ru) h += `<path d="M66 106q7 3 13 1M121 107q7 1 13-1M80 122q-5 6-4 13M120 122q5 6 4 13M86 64q14-4 28 0M88 71q12-3 24 0" fill="none" stroke="${INK}" stroke-opacity=".5" stroke-width="1.800" stroke-linecap="round"/>`;
    // occhi e sopracciglia
    const oc = { 0: '<ellipse cx="82" cy="93" rx="4" ry="5"/><ellipse cx="118" cy="93" rx="4" ry="5"/>', 1: '<path d="M73 94Q82 86 91 94 82 99 73 94ZM109 94Q118 86 127 94 118 99 109 94Z" fill="#fbf3e2"/><circle cx="83" cy="93.500" r="4"/><circle cx="119" cy="93.500" r="4"/><path d="M72 94Q82 84 92 94M108 94Q118 84 128 94" fill="none" stroke-width="2.600" stroke="#0b2a2d"/>', 2: '<path d="M73 92h18q-2 7-9 7t-9-7ZM109 92h18q-2 7-9 7t-9-7Z"/>', 3: '<circle cx="82" cy="93" r="7.500" fill="#fbf3e2"/><circle cx="118" cy="93" r="7.500" fill="#fbf3e2"/><circle cx="83.500" cy="93" r="4"/><circle cx="119.500" cy="93" r="4"/>' }[f.o];
    h += `<g fill="${INK}">${oc}${f.s === 'f' && f.o < 2 ? '<path d="M71 90l-5-4M129 90l5-4" stroke="#0b2a2d" stroke-width="2.600" stroke-linecap="round"/>' : ''}</g>`;
    h += `<path d="${['M72 80Q82 75 92 80M108 80Q118 75 128 80', 'M72 78L92 82M108 82L128 78', 'M72 82L92 76M108 76L128 82', 'M71 79Q82 71 93 79M107 79Q118 71 129 79'][(f.n + f.o) % 4]}" fill="none" stroke="${f.cc === 2 ? '#5f7770' : INK}" stroke-width="${f.s === 'f' ? 2.6 : 4.6}" stroke-linecap="round"/>`;
    h += `<path d="${NASI[f.n]}" fill="none" stroke="${INK}" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>`;
    h += f.s === 'f' ? `<path d="M88 132Q95 126 100 130 105 126 112 132 100 ${f.b === 2 ? 136 : 143} 88 132Z" fill="#b8392f"/>` : `<path d="${BOCCHE[f.b]}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    if (f.ba) h += `<path d="${['', 'M100 120Q88 116 78 128 90 130 100 125 110 130 122 128 112 116 100 120Z', 'M84 120H116L119 127H81Z', 'M100 121Q86 118 74 124 68 124 66 116 62 130 78 131 92 131 100 126 108 131 122 131 138 130 134 116 132 124 126 124 114 118 100 121Z'][f.ba]}" fill="${cc}"/>`;
    if (DAVANTI[cap]) h += `<path d="${DAVANTI[cap]}" fill="${cc}"/><clipPath id="c${n}"><path d="${DAVANTI[cap]}"/></clipPath><path clip-path="url(#c${n})" d="M112 20H170V120H128Q124 70 112 20Z" fill="${INK}" opacity=".2"/>`;
    if (f.neo) h += `<circle cx="${f.neo === 1 ? 78 : 121}" cy="${f.neo === 1 ? 118 : 116}" r="2.900" fill="${INK}"/>`;
    if (f.oc) h += `<g fill="${f.oc === 2 ? INK : 'rgba(255,255,255,.22)'}" stroke="${INK}" stroke-width="3">${f.oc === 3 ? '<path d="M70 84H93V101H70ZM107 84H130V101H107Z"/>' : '<circle cx="82" cy="93" r="13"/><circle cx="118" cy="93" r="13"/>'}<path d="M95 92Q100 88 105 92" fill="none"/></g>`;
    if (f.or) h += '<circle cx="57" cy="118" r="4.500" fill="#d8a63a"/><circle cx="143" cy="118" r="4.500" fill="#d8a63a"/>';
    if (ca) h += CAPPELLI[ca](ABITI[(f.a + 5) % 8]);
    return h + '</g>';
  }
  const svg = (f, foto, cl = '') => `<svg class="volto ${cl}" viewBox="${foto ? '40 24 120 150' : '10 8 180 212'}" aria-hidden="true">${disegna(f, foto)}</svg>`;
  // un volto a caso, coerente con età e sesso
  function caso(r, s, eta) {
    const u = a => a[Math.floor(r() * a.length)], v = eta > 62, m = s === 'm';
    return { s, t: u([0, 1, 2, 3, 4]), p: u([0, 0, 1, 1, 2, 3, 4]), c: m ? u(v ? [0, 3, 3, 1, 2, 8] : [1, 2, 4, 8, 1, 2, 10]) : u(v ? [7, 6, 7, 10, 11] : [5, 6, 7, 9, 11, 5]), cc: v ? u([2, 2, 4]) : u([0, 0, 1, 3, 5]), o: u([0, 1, 2, 3]), n: u([0, 1, 2, 3, 4]), b: u([0, 1, 2, 3, 4]), ba: m && r() < .4 ? u([1, 2, 3]) : 0, br: m && r() < .22 ? u([1, 2]) : 0, oc: r() < .24 ? u([1, 1, 3]) : 0, ca: r() < .45 ? (m ? u([1, 2, 1, 3]) : u([4, 7, 7, 3])) : 0, a: u([0, 1, 2, 3, 4, 5, 6, 7]), co: m ? u([0, 0, 2, 4, 5]) : u([1, 3, 4, 5]), neo: r() < .2 ? u([1, 2]) : 0, or: !m && r() < .45 ? 1 : 0, ru: v ? 1 : 0 };
  }
  // un volto che non può essere scambiato per l'altro: cambiano testa, naso, capelli e colore
  function altro(r, f) {
    let g, i = 0; const dif = () => (g.t !== f.t) + (g.n !== f.n) + (g.c !== f.c) + (g.cc !== f.cc) + (g.ba !== f.ba) + (g.oc !== f.oc) + (g.p !== f.p);
    do g = caso(r, f.s || 'm', f.ru ? 70 : 40); while ((g.c === f.c || g.cc === f.cc || g.n === f.n || dif() < 5) && i++ < 200); return g;
  }
  return { svg, disegna, caso, altro };
})();
if (typeof module !== 'undefined') module.exports = VOLTI;
