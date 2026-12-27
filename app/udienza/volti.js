/* Ritratti da schizzo d'aula: carboncino sopra, pastello un po' fuori dai bordi. volto(id, umore) restituisce un SVG.
   Umori: calmo, teso, scosso, sorriso, parla. */
const Volti = (() => {
  const INK = '#25232a', PELLE = [['#eccbb0', '#d29f80'], ['#e0b18c', '#bd8260'], ['#c99069', '#a16a48'], ['#9b6747', '#744730']];
  const FORME = { ovale: { w: 35, top: 44, j: 21, ch: 140 }, lungo: { w: 32, top: 40, j: 19, ch: 147 }, tondo: { w: 41, top: 46, j: 28, ch: 136 }, quadro: { w: 38, top: 44, j: 33, ch: 139 } };
  // il pastello sborda di poco, la linea resta ferma
  const past = (d, c, o = .95) => `<path d="${d}" fill="${c}" opacity="${o}" transform="translate(2.500 2)"/>`;
  const linea = (d, w = 2.4, o = 1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
  const doppia = (d, w = 2.4) => linea(d, w) + `<g transform="translate(-1.400 1.200)">${linea(d, .9, .5)}</g>`;
  const tratti = (d, c = '#fffaf0', o = .4, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  const S = (a, y) => 100 - a + ' ' + y, D = (a, y) => 100 + a + ' ' + y; // punto a sinistra e a destra del centro

  function testa({ w, top, j, ch }) { return `M100 ${top}C${D(w * .9, top)} ${D(w + 4, 72)} ${D(w, 95)}C${D(w - 1, 114)} ${D(j + 5, ch - 13)} ${D(j * .68, ch - 4)}Q${D(j * .3, ch + 1)} 100 ${ch}Q${S(j * .3, ch + 1)} ${S(j * .68, ch - 4)}C${S(j + 5, ch - 13)} ${S(w - 1, 114)} ${S(w, 95)}C${S(w + 4, 72)} ${S(w * .9, top)} 100 ${top}Z`; }

  /* capelli: [dietro, davanti, segni] */
  function capelli(a, F) { const { w, top } = F, t = top - 9, k = a.k, scuri = `stroke="${INK}"`;
    const calotta = (h, r = 0) => `M${S(w + 2, 92)}C${S(w + 9, 54)} ${S(w * .6, t)} 100 ${t}C${D(w * .6, t)} ${D(w + 9, 54)} ${D(w + 2, 92)}L${D(w - 5, 77)}Q${D(w * .55, h - 5)} ${D(r, h)}Q${S(w * .55, h + 1)} ${S(w - 5, 77)}Z`;
    const pari = d => past(d, k) + doppia(d);
    const lati = () => { const s = `M${S(w - 3, 70)}Q${S(w + 13, 74)} ${S(w + 7, 100)}Q${S(w + 3, 106)} ${S(w - 1, 100)}Z`, e = `M${D(w - 3, 70)}Q${D(w + 13, 74)} ${D(w + 7, 100)}Q${D(w + 3, 106)} ${D(w - 1, 100)}Z`; return pari(s) + pari(e); };
    switch (a.c) {
      case 'riporto': return ['', lati() + linea(`M${S(w - 4, 66)}Q${S(8, top - 10)} ${D(w - 4, 62)}M${S(w - 3, 61)}Q${S(4, top - 15)} ${D(w - 7, 56)}M${S(w - 6, 70)}Q${S(6, top - 3)} ${D(w - 8, 66)}`, 2) + tratti(`M${S(w - 5, 63)}Q${S(6, top - 11)} ${D(w - 6, 59)}`, k, .9, 4)];
      case 'calvo': return ['', lati() + tratti(`M${S(16, top + 12)}q10-6 20-5`, '#fffaf0', .6, 4)];
      case 'rasato': return ['', `<g opacity=".55">${past(calotta(66), k)}</g>` + linea(`M${S(w + 1, 88)}C${S(w + 6, 56)} ${S(w * .6, top - 3)} 100 ${top - 3}C${D(w * .6, top - 3)} ${D(w + 6, 56)} ${D(w + 1, 88)}`, 1.6) + linea(`M${S(20, 54)}l3 5m6-9 2 5m8-7 1 5m9-5 0 5m9-3-2 5m9-1-3 5`, 1.2, .6)];
      case 'corto': return ['', pari(calotta(64, 8)) + linea(`M${S(20, 50)}q8-7 18-7M${S(4, 58)}q12-9 26-3`, 1.4, .6)];
      case 'indietro': return ['', pari(calotta(57)) + linea(`M${S(18, 60)}Q${S(18, 46)} ${S(4, 38)}M${S(4, 57)}Q${S(2, 44)} ${D(8, 38)}M${D(12, 58)}Q${D(14, 46)} ${D(20, 44)}`, 1.4, .6)];
      case 'arruffato': { const d = `M${S(w + 3, 94)}L${S(w + 12, 78)}L${S(w + 5, 74)}L${S(w + 13, 56)}L${S(w + 1, 58)}L${S(w - 2, 38)}L${S(w - 13, 46)}L${S(8, 27)}L${S(1, 40)}L${D(13, 27)}L${D(16, 41)}L${D(w - 1, 35)}L${D(w - 3, 51)}L${D(w + 13, 53)}L${D(w + 5, 68)}L${D(w + 12, 80)}L${D(w + 2, 93)}L${D(w - 6, 74)}L${D(16, 68)}L${D(12, 77)}L${D(0, 66)}L${S(9, 78)}L${S(15, 66)}L${S(w - 5, 80)}Z`; return ['', pari(d)]; }
      case 'ricci': { const P = [[-w - 6, 92], [-w - 10, 74], [-w - 5, 57], [-w + 8, 43], [-10, 35], [9, 34], [w - 9, 42], [w + 5, 56], [w + 10, 74], [w + 6, 92]], f = [[-22, 59], [-7, 55], [9, 55], [24, 60]], c = ([x, y], r) => `<circle cx="${100 + x + 2}" cy="${y + 2}" r="${r}" fill="${k}"/>`, l = ([x, y], r) => linea(`M${100 + x - r} ${y}a${r} ${r} 0 1 1 ${r * 1.3} ${r * .95}`, 2); return [P.map(p => c(p, 14)).join('') + P.map(p => l(p, 14)).join(''), f.map(p => c(p, 11)).join('') + f.map(p => l(p, 9)).join('')]; }
      case 'crocchia': return [`<circle cx="102" cy="${t - 7}" r="17" fill="${k}"/>` + linea(`M84 ${t - 7}a17 17 0 1 1 33 5M92 ${t - 12}q9-7 18 0M91 ${t - 4}q10-6 19 1`, 2), pari(calotta(60)) + linea(`M100 ${t + 2}Q${S(16, 48)} ${S(w - 4, 70)}M100 ${t + 2}Q${D(16, 48)} ${D(w - 4, 70)}`, 1.4, .6)];
      case 'coda': return [pari(`M${D(w - 6, 56)}Q${D(w + 34, 60)} ${D(w + 26, 104)}Q${D(w + 22, 132)} ${D(w + 8, 140)}Q${D(w + 14, 104)} ${D(w - 2, 78)}Z`) + linea(`M${D(w + 6, 70)}Q${D(w + 21, 92)} ${D(w + 15, 126)}`, 1.4, .6), pari(calotta(62, -8))];
      case 'lungo': return [pari(`M${S(w + 2, 60)}C${S(w + 22, 96)} ${S(w + 10, 134)} ${S(w + 20, 176)}Q100 190 ${D(w + 20, 176)}C${D(w + 10, 134)} ${D(w + 22, 96)} ${D(w + 2, 60)}Z`), pari(`M${S(w + 3, 112)}C${S(w + 13, 54)} ${S(w * .6, t)} 100 ${t}C${D(w * .6, t)} ${D(w + 13, 54)} ${D(w + 3, 112)}Q${D(w - 3, 74)} ${D(4, top + 9)}Q${S(w - 6, 74)} ${S(w + 3, 112)}Z`) + linea(`M${S(w + 9, 122)}Q${S(w + 5, 146)} ${S(w + 11, 168)}M${D(w + 9, 122)}Q${D(w + 5, 146)} ${D(w + 11, 168)}`, 1.4, .6)];
      case 'caschetto': return [pari(`M${S(w + 1, 60)}C${S(w + 18, 90)} ${S(w + 15, 116)} ${S(w + 13, 132)}L${D(w + 13, 132)}C${D(w + 15, 116)} ${D(w + 18, 90)} ${D(w + 1, 60)}Z`), pari(`M${S(w + 4, 108)}C${S(w + 13, 54)} ${S(w * .6, t)} 100 ${t}C${D(w * .6, t)} ${D(w + 13, 54)} ${D(w + 4, 108)}Q${D(w, 82)} ${D(w - 8, 72)}Q${D(8, 77)} ${S(w - 14, 63)}Q${S(w - 2, 80)} ${S(w + 4, 108)}Z`) + linea(`M${S(4, 46)}Q${D(16, 52)} ${D(24, 66)}`, 1.4, .6)];
    } return ['', '']; }

  /* vestiti */
  function abito(a) { const c = a.v, B = 'M12 224Q15 180 60 169L84 160Q100 176 116 160L140 169Q185 180 188 224Z', base = (x = c) => past(B, x) + tratti('M28 216l17-32M41 221l20-41M55 222l17-37M150 178l-9 17M162 183l-17 33', '#fffaf0', .17, 5) + doppia(B, 2.6), camicia = (x = '#eee9dd') => `<path d="M84 160L100 222L116 160Q100 176 84 160Z" fill="${x}"/>`;
    const bavero = linea('M84 160L70 178L80 186L98 224M116 160L130 178L120 186L102 224', 2.2), coll = linea('M84 160L92 180L100 171L108 180L116 160', 2);
    switch (a.ve) {
      case 'giacca': return base() + camicia() + coll + bavero;
      case 'cravatta': return base() + camicia() + `<path d="M95 173h11l3 48H92Z" fill="${a.k === '#4a4a4f' ? '#7c2f3a' : '#2f5266'}"/>` + coll + linea('M95 174l5 6 6-6M96 180l-4 42M105 180l4 42', 1.8) + bavero;
      case 'grembiule': return past(B, '#7f8b94') + doppia(B, 2.6) + `<path d="M66 186Q100 194 134 186L142 224H58Z" fill="${c}"/>` + linea('M66 186Q100 194 134 186L142 224M66 186L58 224M68 186L78 163M132 186L122 163', 2.2) + linea('M84 160Q100 176 116 160', 2);
      case 'maglia': return base() + linea('M80 162Q100 188 120 162', 2) + linea('M76 164Q100 195 124 164', 1.2, .6);
      case 'maglione': return base() + past('M78 152Q100 164 122 152L125 172Q100 186 75 172Z', c, 1) + doppia('M78 152Q100 164 122 152L125 172Q100 186 75 172Z') + linea('M88 158l-1 18M100 161v18M112 158l1 18M40 200l5 20M160 200l-5 20', 1.3, .6);
      case 'scialle': return past(B, '#6d675f') + doppia(B, 2.6) + past('M58 170Q100 168 142 170Q172 180 178 208L104 222L22 208Q28 180 58 170Z', c, 1) + doppia('M22 208Q28 180 60 169L84 160L104 222L22 208M178 208Q172 180 140 169L116 160L104 222') + linea('M36 211l-2 9M52 214l-2 9M68 217l-1 7M142 216l1 8M158 213l2 9M170 211l3 9', 1.8);
      case 'divisa': return base() + camicia() + coll + linea('M84 160L74 176L94 186L100 178L106 186L126 176L116 160', 2) + `<path d="M126 192h22v14h-22z" fill="#d9a83c"/>` + linea('M126 192h22v14h-22zM100 190v34M34 184l16-8M166 184l-16-8', 1.8);
      case 'colletto': return base() + `<path d="M91 165h19v11H91z" fill="#f6f2e8"/>` + linea('M84 160Q100 176 116 160M82 166Q100 184 118 166M91 168v10M109 168v10', 1.8) + tratti('M100 190v1M100 204v1M100 217v1', '#cfc9bb', .9, 4);
      case 'tuta': return past(B, '#c9c1b0') + doppia(B, 2.6) + `<path d="M62 192H138L144 224H56ZM62 168l12-4 6 30H66ZM138 168l-12-4-6 30h14Z" fill="${c}"/>` + linea('M56 224L62 192H138L144 224M62 168L66 192M75 164L80 192M138 168L134 192M125 164L120 192', 2.2) + linea('M84 160Q100 176 116 160', 2) + `<circle cx="73" cy="195" r="4" fill="#d9a83c"/><circle cx="128" cy="195" r="4" fill="#d9a83c"/>`;
      case 'felpa': return base() + past('M70 164Q66 150 80 150Q100 178 120 150Q134 150 130 164Q118 190 100 192Q82 190 70 164Z', c, 1) + doppia('M70 164Q66 150 80 150Q100 178 120 150Q134 150 130 164Q118 190 100 192Q82 190 70 164Z') + linea('M90 189v22M110 189v18', 1.8);
      case 'camice': return base() + `<path d="M84 160L100 206L116 160Q100 176 84 160Z" fill="#7fa3a8"/>` + linea('M84 160L68 182L84 190L100 206L116 190L132 182L116 160M100 206v18M130 204h20v18', 2);
      case 'cuoco': return base() + linea('M84 156Q100 168 116 156M82 162Q100 178 118 162M100 172L88 184V224', 2) + `<g fill="${INK}"><circle cx="98" cy="194" r="2.500"/><circle cx="116" cy="194" r="2.500"/><circle cx="98" cy="210" r="2.500"/><circle cx="116" cy="210" r="2.500"/></g>`;
    } return base(); }

  /* faccia */
  function tratto(a, F, um) { const { w, ch } = F, oy = 93, ox = Math.round(w * .44), by = 80 + (um === 'scosso' ? -5 : 0), my = ch - 20 + (a.ba ? 1 : 0), et = a.et || 0;
    const largo = um === 'scosso', chiusi = um === 'sorriso';
    const occhio = x => chiusi ? linea(`M${x - 6} ${oy + 1}q6-6 12 0`, 2.6) : `<g class="occ"><ellipse cx="${x}" cy="${oy}" rx="${largo ? 6.6 : 5.6}" ry="${largo ? 6.2 : 3.9}" fill="#f7f2e7"/><circle cx="${x}" cy="${oy + .3}" r="${largo ? 2.5 : 3}" fill="${INK}"/>${linea(`M${x - 7} ${oy - (largo ? 3 : 1)}Q${x} ${oy - (largo ? 9 : 6.5)} ${x + 7} ${oy - (largo ? 3 : .5)}`, 2.4)}</g>`;
    const cig = { calmo: [0, 0], parla: [-1, -2], teso: [5, -2], scosso: [-3, 3], sorriso: [-2, -1] }[um] || [0, 0];
    const sop = linea(`M${100 - ox - 8} ${by + cig[1] + 1}Q${100 - ox} ${by - 5 + (cig[0] + cig[1]) / 2} ${100 - ox + 9} ${by + cig[0]}M${100 + ox + 8} ${by + cig[1] + 1}Q${100 + ox} ${by - 5 + (cig[0] + cig[1]) / 2} ${100 + ox - 9} ${by + cig[0]}`, a.ba || a.et ? 3.6 : 3);
    const naso = { ovale: `M101 94Q104 106 108 110Q104 115 98 113`, lungo: `M100 92Q106 106 109 113Q103 118 97 115`, tondo: `M100 98Q109 104 106 110Q101 114 95 110`, quadro: `M99 92Q104 104 108 110Q106 115 95 113` }[a.f];
    const bocca = { calmo: linea(`M90 ${my}q10 2.500 20-.5`, 2.6), teso: linea(`M91 ${my + 1}q9-4 18 0M88 ${my + 3}l3-2M112 ${my + 3}l-3-2`, 2.6), sorriso: linea(`M86 ${my - 2}Q100 ${my + 11} 114 ${my - 2}`, 2.8), scosso: `<ellipse cx="100" cy="${my + 1}" rx="5.500" ry="6.500" fill="#5a2a28"/>` + linea(`M94.500 ${my + 1}a5.500 6.500 0 1 0 11 0a5.500 6.500 0 1 0-11 0`, 2), parla: `<path d="M90 ${my - 2}Q100 ${my - 5} 110 ${my - 2}Q107 ${my + 9} 100 ${my + 9}Q93 ${my + 9} 90 ${my - 2}Z" fill="#5a2a28"/><path d="M93 ${my - 1.500}q7-2.500 14 0l-1 2.500H94Z" fill="#f7f2e7"/>` + linea(`M90 ${my - 2}Q100 ${my - 5} 110 ${my - 2}Q107 ${my + 9} 100 ${my + 9}Q93 ${my + 9} 90 ${my - 2}Z`, 2) }[um];
    let barba = '', baffi = '';
    const kb = a.k;
    if (a.ba === 'barba') { const d = `M${S(w, 96)}Q${S(w - 6, 112)} ${S(17, my - 9)}Q100 ${my - 15} ${D(17, my - 9)}Q${D(w - 6, 112)} ${D(w, 96)}C${D(w + 4, 124)} ${D(F.j + 6, ch + 8)} 100 ${ch + 13}C${S(F.j + 6, ch + 8)} ${S(w + 4, 124)} ${S(w, 96)}Z`; barba = past(d, kb) + linea(d, 2.2) + linea(`M88 ${ch - 1}l2 8M99 ${ch}v9M110 ${ch - 1}l-2 8M${S(w - 5, 118)}l3 8M${D(w - 5, 118)}l-3 8`, 1.4, .6) + `<path d="M88 ${my - 3}Q100 ${my - 7} 112 ${my - 3}Q108 ${my + 7} 100 ${my + 7}Q92 ${my + 7} 88 ${my - 3}Z" fill="${PELLE[a.p][1]}" opacity=".9"/>`; }
    if (a.ba === 'pizzetto') { const d = `M91 ${my + 7}Q100 ${my + 3} 109 ${my + 7}Q108 ${ch + 6} 100 ${ch + 8}Q92 ${ch + 6} 91 ${my + 7}Z`; barba = past(d, kb) + linea(d, 2); }
    if (a.ba === 'ispida') barba = linea(`M${S(w - 7, 114)}l2 3M${S(w - 12, 121)}l2 3M${S(16, ch - 8)}l2 3M${S(8, ch - 4)}l1 3M${D(1, ch - 5)}l0 3M${D(9, ch - 5)}l-1 3M${D(17, ch - 9)}l-2 3M${D(w - 11, 121)}l-2 3M${D(w - 6, 114)}l-2 3M${S(11, my - 7)}l1 3M${D(11, my - 7)}l-1 3M${S(18, my)}l2 3M${D(18, my)}l-2 3`, 1.7, .75);
    if (a.ba === 'baffi' || a.ba === 'barba') { const d = `M100 ${my - 8}Q90 ${my - 13} 80 ${my}Q92 ${my + 1} 100 ${my - 3}Q108 ${my + 1} 120 ${my}Q110 ${my - 13} 100 ${my - 8}Z`; baffi = past(d, kb, 1) + linea(d, 2); }
    if (a.ba === 'pizzetto') baffi = linea(`M100 ${my - 7}Q92 ${my - 9} 88 ${my - 2}M100 ${my - 7}Q108 ${my - 9} 112 ${my - 2}`, 3);
    const rughe = et ? linea(`M${100 - ox - 7} ${oy + 9}q7 4 13 1M${100 + ox + 7} ${oy + 9}q-7 4-13 1`, 1.4, .6) + (et > 1 ? linea(`M84 68q8-3 15-1t16 0M87 61q12-4 25 0M${S(20, my - 12)}q-3 6-1 12M${D(20, my - 12)}q3 6 1 12`, 1.3, .5) : '') : '';
    const occh = a.oc ? `<g fill="#fffaf0" fill-opacity=".22" stroke="${INK}" stroke-width="2.200"><rect x="${100 - ox - 11}" y="${oy - 9}" width="21" height="18" rx="8"/><rect x="${100 + ox - 10}" y="${oy - 9}" width="21" height="18" rx="8"/></g>` + linea(`M${100 - ox + 10} ${oy - 2}q${ox - 10}-5 ${2 * ox - 20} 0M${100 - ox - 11} ${oy - 2}L${S(w, 90)}M${100 + ox + 11} ${oy - 2}L${D(w, 90)}`, 2) : '';
    const goccia = um === 'scosso' ? linea(`M${D(w + 13, 60)}l9-7M${D(w + 16, 72)}l11-2M${S(w + 13, 60)}l-9-7M${S(w + 16, 72)}l-11-2`, 2.6) : '';
    const gote = `<ellipse cx="${100 - ox - 5}" cy="${oy + 15}" rx="8" ry="5" fill="#c4573f" opacity="${um === 'sorriso' || um === 'scosso' ? .3 : .16}"/><ellipse cx="${100 + ox + 6}" cy="${oy + 15}" rx="8" ry="5" fill="#c4573f" opacity="${um === 'sorriso' || um === 'scosso' ? .3 : .16}"/>`;
    return gote + rughe + barba + occhio(100 - ox) + occhio(100 + ox) + sop + linea(naso, 2.2) + bocca + baffi + occh + goccia; }

  function disegno(a, um = 'calmo') { const F = FORME[a.f], [pe, om] = PELLE[a.p], T = testa(F), [die, dav] = capelli(a, F), { w, ch } = F;
    const cap = a.h ? past(`M${S(w + 6, 66)}Q${S(w + 6, 26)} 100 26Q${D(w + 6, 26)} ${D(w + 6, 66)}Z`, '#3d4c57', 1) + doppia(`M${S(w + 6, 58)}Q${S(w + 4, 26)} 100 26Q${D(w + 4, 26)} ${D(w + 6, 58)}`) + past(`M${S(w + 8, 55)}Q100 47 ${D(w + 8, 55)}V69Q100 60 ${S(w + 8, 69)}Z`, '#4f6270', 1) + doppia(`M${S(w + 8, 55)}Q100 47 ${D(w + 8, 55)}V69Q100 60 ${S(w + 8, 69)}Z`) : '';
    return `<g class="corpo">${die}<path d="M86 ${ch - 16}h28v36q-14 14-28 0Z" fill="${om}"/>${linea(`M86 ${ch - 5}v${164 - ch + 4}M114 ${ch - 5}v${164 - ch + 4}`, 2.2)}${abito(a)}</g><g class="testa"><ellipse cx="${100 - w - 1}" cy="97" rx="6" ry="9" fill="${om}"/><ellipse cx="${100 + w + 2}" cy="97" rx="6" ry="9" fill="${om}"/>${linea(`M${S(w, 89)}q-9-3-7 8t8 8M${D(w, 89)}q9-3 7 8t-8 8`, 2.2)}${past(T, pe, 1)}<path d="M${D(w - 3, 82)}Q${D(w - 4, 116)} ${D(12, ch - 5)}Q${D(w * .55, 116)} ${D(w - 3, 82)}Z" fill="${om}" opacity=".75"/>${tratti(`M${S(w * .55, 74)}l-6 12M${S(w * .3, 72)}l-4 8M${S(w * .62, 106)}l-3 9`, '#fffaf0', .5, 4)}${doppia(T, 2.6)}${tratto(a, F, um)}${cap ? '' : dav}${cap}</g>`; }
  const volto = (id, um = 'calmo', cl = '') => `<svg class="volto ${cl}" viewBox="0 0 200 222" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${disegno(GENTE[id].a, um)}</svg>`;
  const tondino = (id, um = 'calmo') => `<svg class="faccia" viewBox="38 14 124 146" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${disegno(GENTE[id].a, um)}</svg>`;
  const ombra = () => `<svg class="faccia" viewBox="38 14 124 146" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="${INK}" opacity=".18"><path d="M100 40c50 0 46 98 0 98s-50-98 0-98"/><path d="M30 200q4-40 70-44 66 4 70 44Z"/></g></svg>`;
  return { volto, tondino, ombra, linea, past, doppia, tratti, INK };
})();
