{
/* Apnea. S.g: { modo, n, bolle, ... }
   parole: tema, cre:[{c,p,t}], k, fila:[indici], mano  |  muti: carte:[[{c,p,ok}],[..]], giu, aiuto  |  perle: mazzo, passo, giu:[1,1], sacca, banca, resto, sonar, scelte, turno */
const g = () => S.g, I = (n, cl = '') => `<img class="${cl}" src="img/${n}.webp" alt="">`;
const CR = { pesce: 'il pesce pagliaccio', cavalluccio: 'il cavalluccio', tartaruga: 'la tartaruga', medusa: 'la medusa', polpo: 'il polpo', squalo: 'lo squalo', balena: 'la balena', lanterna: 'il pesce lanterna', stella: 'la stella marina' }, CH = Object.keys(CR);
const GIRI = [4, 5, 6], LIV = [1, 2, 2, 3, 3], BOLLE = 3, PER = ['squalo', 'medusa', 'lanterna', 'polpo'], PERLE = [2, 3, 4, 5, 6, 7, 8, 9, 11, 13], FONDO = 10;
const maiu = t => t[0].toUpperCase() + t.slice(1), dà = k => (g().primo + g().n + k) % 2, bolle = () => `<div class="bolle" aria-label="${quanti(g().bolle, 'bolla', 'bolle')} d'aria">${Array.from({ length: BOLLE }, (_, i) => `<i class="${i < g().bolle ? '' : 'no'}">${I('bolla')}</i>`).join('')}</div>`;
function profondi(n) { for (;;) { const v = Array.from({ length: n }, () => 1 + caso(100)).sort((a, b) => a - b); if (v.every((x, i) => !i || x - v[i - 1] > 3)) return mescola(v); } }

function nuova(modo) { S.g = { modo, n: 0, primo: caso(2), bolle: BOLLE, aiuto: 1, banca: [0, 0] }; giroNuovo(); }
function giroNuovo() { const x = g(); x.aperto = 0;
  if (x.modo === 'parole') { const u = L().temi || [], v = TEMI.map((_, i) => i).filter(i => !u.includes(i)); x.tema = v[caso(v.length)]; L().temi = [...u, x.tema].slice(-28); const p = profondi(GIRI[x.n]), c = mescola(CH); x.cre = p.map((q, i) => ({ c: c[i], p: q, t: '' })); x.k = 0; x.fila = []; x.mano = null; x.errori = []; salva(true); return vai('tema'); }
  if (x.modo === 'muti') { const n = LIV[x.n], p = profondi(n * 2), c = mescola(CH); x.carte = [0, 1].map(i => p.slice(i * n, i * n + n).sort((a, b) => a - b).map((q, j) => ({ c: c[i * n + j], p: q, ok: 0 }))); x.giu = 0; x.ult = null; x.persa = 0; x.visti = 0; return vai('livello'); }
  let m; do m = mescola([...PERLE, ...PER, ...PER]); while (typeof m[0] !== 'number'); const q = mescola([2, 3, 4, 5, 6, 7]); x.mazzo = [...m.slice(0, FONDO - 1), 'forziere']; x.passo = -1; x.giu = [1, 1]; x.sacca = [0, 0]; x.resto = 0; x.visti = []; x.scelte = [null, null]; x.sonar = [q.slice(0, 2).sort((a, b) => a - b), q.slice(2, 4).sort((a, b) => a - b)]; x.fatto = ''; vai('sonar'); }

/* ---------- schermate ---------- */
V.home = () => `<h1>Apnea</h1><p>Un batiscafo per due. Più scendete, più bisogna capirsi al volo.</p>${tastiHome()}`;
/* Per esempio */
const T = () => TEMI[g().tema];
V.tema = () => { const x = g(); return `<h2>${T()[0]}</h2><p>In superficie: <b>${T()[1]}</b>.<br>Sul fondo: <b>${T()[2]}</b>.</p><p class="tenue">${x.n ? `Immersione ${x.n + 1}: stavolta le creature sono ${GIRI[x.n]}.` : 'Ci sono quattro creature da mettere in ordine, dalla più in alto alla più in fondo.'}</p>${b('segreto', `La prima a ${chi(dà(0))}`)}`; };
V.segreto = () => { const x = g(), a = dà(x.k), c = x.cre[x.k]; if (!x.aperto) return `<h2>Guarda solo ${chi(a)}</h2><p>${chi(1 - a)}, occhi chiusi e trattieni il respiro.</p>${b('scopri', 'Scopri la profondità')}`;
  return `<div class="scala"><span>${T()[1]}</span><i><b style="left:${c.p}%"></b></i><span>${T()[2]}</span></div><p>Trova un esempio per <b>«${T()[0]}»</b> che valga <b>${c.p}</b> su 100. Dillo ad alta voce, senza numeri.</p><input type="text" id="esempio" maxlength="22" value="${esc(c.t)}" placeholder="Scrivilo qui, se volete ricordarlo" autocomplete="off" enterkeyhint="done" aria-label="Il tuo esempio">${b('dato', `Copri e passa a ${chi(1 - a)}`)}`; };
V.posa = () => { const x = g(), z = 1 - dà(x.k), tutte = x.k === x.cre.length - 1, c = x.mano != null ? x.cre[x.mano] : null;
  if (c) return `<div class="inmano">${I(c.c)}<div><h2>${c.t ? `«${esc(c.t)}»` : maiu(CR[c.c])}</h2><p>${chi(z)}, dove ${c.t ? `nuota ${CR[c.c]}` : 'la metti'}? Tocca un posto.</p></div></div>`;
  return `<h2>${tutte ? 'Tutti a bordo?' : x.k ? 'Va bene così?' : 'La prima è in acqua'}</h2><p>${!x.k ? 'Le altre andranno sopra o sotto di lei.' : tutte ? 'Parlatene insieme, senza dire numeri. Poi si scende a controllare.' : 'Per spostare una creatura, toccala.'}</p>${tutte ? b('scendi', 'Scendiamo') : b('segreto', `Avanti, tocca a ${chi(dà(x.k + 1))}`)}`; };
V.scesa = () => { const x = g(), e = x.errori.length; if (!x.mostrata) return `<h2>Si scende…</h2>${bolle()}<p>Ogni creatura fuori posto costa una bolla d'aria.</p>`; return `<h2>${!e ? 'Ordine perfetto!' : e === 1 ? 'Una fuori posto' : `${e} fuori posto`}</h2>${bolle()}<p>${x.bolle <= 0 ? 'L\'aria è finita: si torna su.' : !e ? (x.n < 2 ? 'Si va ancora più giù.' : 'Siete arrivati al forziere.') : `Perse ${quanti(e, 'bolla', 'bolle')}. ${x.n < 2 ? 'Tenete duro.' : 'Ma il forziere è vostro.'}`}</p>${b('dopo', x.bolle <= 0 ? 'Risaliamo' : x.n < 2 ? 'Prossima immersione' : 'Apriamo il forziere')}`; };
/* Muti come pesci */
V.livello = () => { const x = g(), n = LIV[x.n]; return `<h2>Tuffo ${x.n + 1} di 5</h2>${bolle()}<p>${quanti(n, 'creatura', 'creature')} a testa. Ognuno guarda in segreto a che profondità ${n === 1 ? 'vive la sua' : 'vivono le sue'}.</p>${b('mano', `Prima ${chi(dà(0))}`)}`; };
const mano = (i, poi) => { const x = g(); return x.aperto ? `<h2>${x.carte[i].filter(c => !c.ok).length > 1 ? 'Impara i numeri' : 'Impara il numero'}</h2><p>Da adesso non si parla più. Quando senti che è il momento, tocca il tuo lato.</p>${b('imparata', poi)}` : `<h2>Guarda solo ${chi(i)}</h2><p>${chi(1 - i)}, chiudi gli occhi.</p>${b('scopri', 'Mostra le mie creature')}`; };
V.mano1 = () => mano(dà(0), `Copri e passa a ${chi(1 - dà(0))}`); V.mano2 = () => mano(1 - dà(0), 'Copri, si comincia');
V.muti = () => { const x = g(), fin = x.carte.flat().every(c => c.ok); if (fin) return `<h2>${x.persa ? 'Passati per un pelo' : 'Telepatici!'}</h2>${bolle()}<p>${x.n < 4 ? 'Tutte le creature sono passate. Potete parlare.' : 'Avete toccato il fondo, ed ecco il forziere.'}</p>${b('dopo', x.n < 4 ? 'Prossimo tuffo' : 'Apriamo il forziere')}`;
  if (x.bolle <= 0) return `<h2>Aria finita</h2>${bolle()}<p>${x.detto}</p>${b('dopo', 'Risaliamo')}`;
  return `${bolle()}<p>${x.detto || 'Silenzio. Chi ha la creatura più in alto tocca il suo lato, quando se la sente. L\'aiuto svela la prima di tutti e due, una volta sola.'}</p><div class="due">${b('aiuto', x.aiuto ? 'Chiedo aiuto' : 'Aiuto già usato', 'sec', '', !x.aiuto)}${b('ripassa', 'Rivediamo', 'sec')}</div>`; };
/* Perle e squali */
V.sonar = () => { const x = g(); return `<h2>Immersione ${x.n + 1} di 3</h2><p>Ognuno guarda sul sonar due cose che incontrerete più giù. Poi potete dirle, tenerle per voi o inventarle.</p>${b('ecco', `Il sonar a ${chi(dà(0))}`)}`; };
const NOMI = { squalo: 'squalo', medusa: 'medusa', lanterna: 'pesce lanterna', polpo: 'polpo gigante' };
const sonar = (i, poi) => { const x = g(); return x.aperto ? `<h2>Sul tuo sonar</h2><p>${x.sonar[i].map(k => `A <b>${(k + 1) * 10} metri</b>: ${NOMI[x.mazzo[k]] || quanti(x.mazzo[k], 'perla', 'perle')}`).join('.<br>')}.</p>${b('imparata', poi)}` : `<h2>Guarda solo ${chi(i)}</h2><p>${chi(1 - i)}, girati dall'altra parte.</p>${b('scopri', 'Accendi il sonar')}`; };
V.sonar1 = () => sonar(dà(0), `Copri e passa a ${chi(1 - dà(0))}`); V.sonar2 = () => sonar(1 - dà(0), 'Copri, si scende');
const tocca = () => { const x = g(), a = (x.primo + x.n + Math.max(0, x.passo)) % 2, o = [a, 1 - a].filter(i => x.giu[i]); return o.find(i => x.scelte[i] == null); };
V.tuffo = () => { const x = g(), i = tocca(), c = x.mazzo[x.passo], soli = x.giu.filter(Boolean).length < 2, ris = x.resto ? `Chi risale raccoglie anche ${quanti(x.resto, 'perla rimasta', 'perle rimaste')} per strada.` : '';
  if (x.stato) return `<h2>${x.stato === 'morso' ? 'Tutti fuori!' : x.stato === 'fondo' ? 'Il forziere!' : 'Di nuovo a galla'}</h2><p>${x.detto}</p>${b('dopo', x.n < 2 ? 'Prossima immersione' : 'Contiamo le perle')}`;
  return `<p>${x.detto} ${ris}</p><h2>${chi(i)}, che fai?</h2><div class="due">${b('sceglie', 'Risalgo', 'sec', 0)}${b('sceglie', 'Scendo ancora', '', 1)}</div><p class="tenue">${soli ? `Da ora le perle sono tutte per ${chi(i)}.` : x.scelte[1 - i] != null ? `${chi(1 - i)} ha detto: ${x.scelte[1 - i] ? 'scendo ancora' : 'risalgo'}.` : `Poi sceglie ${chi(1 - i)}.`}</p>`; };
V.fine = () => { const x = g(); if (x.modo === 'perle') return `<h2>${x.vinto < 0 ? 'Pari, dividete le perle' : `Vince ${chi(x.vinto)}`}</h2><p>${chi(0)} ha portato su ${quanti(x.banca[0], 'perla', 'perle')}, ${chi(1)} ${x.banca[1]}.</p>${premio()}${tastiFine()}`;
  const ok = x.vinto === 2; return `<h2>${ok ? (x.bolle === 3 ? 'Forziere, senza un graffio' : 'Il forziere è vostro') : 'Stavolta vince il mare'}</h2>${bolle()}<p>${ok ? `Arrivate in fondo con ${quanti(x.bolle, 'bolla', 'bolle')} d'aria.` : x.modo === 'parole' ? `Siete arrivati all'immersione ${x.n + 1} di 3.` : `Siete arrivati al tuffo ${x.n + 1} di 5.`}${x.record ? ' <b>È il vostro record.</b>' : ''}</p>${premio()}${tastiFine()}`; };

/* ---------- scena ---------- */
const palco = h => { $('.palco').innerHTML = h; }, fondo = d => scenaEl.style.setProperty('--d', d), sub = p => scenaEl.dataset.s = p;
const riga = (i, num) => { const c = g().cre[i]; return `<button class="cr" data-a="prendi" data-v="${i}" ${num != null || g().mano != null ? 'disabled' : ''}>${I(c.c)}<span>${c.t ? esc(c.t) : maiu(CR[c.c].replace(/^(il|la|lo) /, ''))}</span><b></b></button>`; };
const scala = num => { const x = g(), m = x.mano != null; return `<div class="fila ${m ? 'aperta' : ''}"><small>${T()[1]}</small>${x.fila.map((i, k) => (m ? `<button class="posto" data-a="metti" data-v="${k}" aria-label="Metti qui"></button>` : '') + riga(i, num)).join('')}${m ? `<button class="posto" data-a="metti" data-v="${x.fila.length}" aria-label="Metti qui"></button>` : ''}<small>${T()[2]}</small></div>`; };
const perle = n => `<span class="mucchio">${Array.from({ length: Math.min(n, 13) }, () => '<i class="perla"></i>').join('')}</span>`;
const entra = (e, da = 'translateY(40px) scale(.5)', ms = 420) => e && muovi(e, [{ transform: da, opacity: 0 }, { transform: 'none', opacity: 1 }], ms, MOLLA);
async function scena(f, calmo, k) {
  const x = g(), ok = () => k === giro;
  if (f === 'home' || !x) { fondo(.12); sub('casa'); palco(`<div class="giro">${['pesce', 'medusa', 'tartaruga', 'polpo'].map(c => I(c)).join('')}</div>`); if (!calmo) $$('.giro img').forEach((e, i) => muovi(e, [{ opacity: 0 }, { opacity: 1 }], 400, SU, i * 90)); return; }
  if (f === 'fine') { const v = x.vinto >= 0; fondo(v && x.modo !== 'perle' ? 1 : .05); sub(v ? 'via' : 'casa'); palco(v ? `<div class="premiato">${I('forziere')}</div>` : ''); if (!calmo) { entra($('.premiato'), 'scale(.3)', 520); if (v && !x.festa) { x.festa = 1; salva(); festa(); S_.festa(); } } return; }
  if (x.modo === 'parole') {
    const d = .1 + x.n * .3;
    if (f === 'tema') { fondo(d); sub('su'); palco(`<div class="branco">${x.cre.map(c => I(c.c)).join('')}</div>`); if (!calmo) $$('.branco img').forEach((e, i) => muovi(e, [{ transform: `translateX(${i % 2 ? 160 : -160}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 480, SU, i * 60)); return; }
    if (f === 'segreto') { sub('via'); fondo(x.aperto ? x.cre[x.k].p / 100 : d); palco(x.aperto ? `<div class="sola">${I(x.cre[x.k].c)}<b>${x.cre[x.k].p}<small> metri</small></b></div>` : `<div class="sola">${I('bolla')}</div>`); if (!calmo) entra($('.sola')); return; }
    fondo(.5); sub('via'); palco(scala(f === 'scesa' ? 1 : null)); scenaEl.classList.toggle('sfuma', true);
    if (f !== 'scesa') return;
    const r = $$('.cr'); let max = 0; for (let i = 0; i < r.length; i++) { const p = x.cre[x.fila[i]].p, e = r[i]; if (!calmo && !x.mostrata) { await attesa(i ? 620 : 500); if (!ok()) return; } const male = p < max; max = Math.max(max, p); $('b', e).textContent = p; e.classList.add(male ? 'male' : 'bene'); if (!calmo && !x.mostrata) { muovi(e, [{ transform: 'scale(1)' }, { transform: 'scale(1.07)', offset: .4 }, { transform: 'none' }], 300); if (male) { x.bolle--; const q = $$('.bolle i')[x.bolle]; if (q) { muovi(q, [{ transform: 'none' }, { transform: 'translateY(-26px) scale(1.5)', opacity: 0 }], 360); } S_.male(); scuoti(); } else nota(330 + p * 5, 0, .4); } }
    if (!x.mostrata) { x.mostrata = 1; x.bolle = Math.max(0, x.bolle); salva(); await attesa(650); if (ok()) disegna(); } return; }
  if (x.modo === 'muti') {
    if (f === 'livello') { fondo(.1 + x.n * .15); sub('casa'); return palco(''); }
    if (f === 'mano1' || f === 'mano2') { const i = f === 'mano1' ? dà(0) : 1 - dà(0); sub('via'); fondo(.35); palco(x.aperto ? `<div class="mie">${x.carte[i].filter(c => !c.ok).map(c => `<div>${I(c.c)}<b>${c.p}</b></div>`).join('')}</div>` : `<div class="sola">${I('bolla')}</div>`); if (!calmo) entra($('.mie,.sola')); return; }
    fondo(x.giu / 100); sub('via'); const fin = x.carte.flat().every(c => c.ok) || x.bolle <= 0;
    palco(`<div class="lati">${[0, 1].map(i => `<button class="lato l${i}" data-a="tocco" data-v="${i}" ${fin || x.carte[i].every(c => c.ok) ? 'disabled' : ''}><b>${chi(i)}</b><span>${x.carte[i].map(c => `<i class="${c.ok ? 'ok' : ''}">${c.ok ? c.p : ''}</i>`).join('')}</span><small>${fin ? '' : x.carte[i].every(c => c.ok) ? 'Ha finito' : 'Tocca qui'}</small></button>`).join('')}</div><div class="quota">${x.ult ? I(x.ult) : I('batiscafo')}<b>${x.giu}<small> metri</small></b></div>`);
    if (!calmo) entra($('.quota'), 'translate(-50%,-90px) scale(.6)', 380); return; }
  if (f === 'sonar') { fondo(.05); sub('casa'); return palco(''); }
  if (f === 'sonar1' || f === 'sonar2') { const i = f === 'sonar1' ? dà(0) : 1 - dà(0); fondo(.35); sub('via'); palco(`<div class="schermo ${x.aperto ? 'vivo' : ''}">${x.aperto ? x.sonar[i].map(k => cosa(x.mazzo[k], (k + 1) * 10)).join('') : ''}</div>`); if (!calmo) entra($('.schermo'), 'scale(.7)'); return; }
  const c = x.mazzo[x.passo]; fondo((x.passo + 1) / FONDO); sub(x.stato === 'risaliti' ? 'casa' : 'lato');
  palco(`<div class="strada">${Array.from({ length: FONDO }, (_, i) => { const m = x.mazzo[i]; return `<i class="${i === x.passo ? 'ora' : ''} ${i <= x.passo && PER.includes(m) ? 'per' : ''}">${i <= x.passo ? (typeof m === 'number' ? m : I(m)) : (i === FONDO - 1 ? '?' : '')}</i>`; }).join('')}</div>${x.stato === 'risaliti' ? '' : `<div class="incontro ${x.stato === 'morso' ? 'morso' : ''}">${cosa(c)}</div>`}<div class="sacche">${[0, 1].map(i => `<span class="${x.giu[i] ? '' : 'su'}">${chi(i)}<b>${x.sacca[i]}</b><small>${x.giu[i] ? 'nel sacco' : 'è a galla'}</small></span>`).join('')}</div>`);
  if (!calmo && x.nuovo) { x.nuovo = 0; $('.incontro') && muovi($('.incontro'), [{ transform: 'translateX(70%) scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], 460, MOLLA, 180); bollicine(16); if (x.stato === 'morso') { setTimeout(() => ok() && scuoti(scenaEl, 11), 380); S_.male(); } else typeof c === 'number' || c === 'forziere' ? S_.bene() : nota(140, .2, .6, .14, 'sawtooth', 90); if (x.stato === 'fondo') festa(); }
}
const cosa = (m, q) => `<div class="cosa">${q ? `<small>${q} m</small>` : ''}${typeof m === 'number' ? `${perle(m)}<b>${m}</b>` : I(m) + (m === 'forziere' && !q ? '<b>20</b>' : '')}</div>`;

/* ---------- perle: una tappa ---------- */
function tappa() { const x = g(), c = x.mazzo[++x.passo], chiGiu = [0, 1].filter(i => x.giu[i]); x.scelte = [null, null]; x.nuovo = 1; x.stato = '';
  const v = c === 'forziere' ? 20 : c;
  if (typeof v === 'number') { const q = Math.floor(v / chiGiu.length); chiGiu.forEach(i => x.sacca[i] += q); x.resto += v - q * chiGiu.length;
    if (c === 'forziere') { chiGiu.forEach(i => { x.banca[i] += x.sacca[i]; }); x.stato = 'fondo'; x.detto = `Dentro ci sono 20 perle${chiGiu.length > 1 ? ', dieci a testa' : ` tutte per ${chi(chiGiu[0])}`}. Si risale con il sacco pieno.`; }
    else x.detto = chiGiu.length > 1 ? `${quanti(v, 'perla', 'perle')}: ${q} a testa${v % 2 ? ' e una resta lì' : ''}.` : `${quanti(v, 'perla', 'perle')} per ${chi(chiGiu[0])}.`; }
  else if (x.visti.includes(c)) { x.stato = 'morso'; const p = chiGiu.map(i => x.sacca[i]).reduce((a, b) => a + b, 0); x.detto = `È la seconda volta: ${NOMI[c]}! ${chiGiu.length > 1 ? 'Scappate' : chi(chiGiu[0]) + ' scappa'}${p ? ` e ${chiGiu.length > 1 ? 'perdete' : 'perde'} ${quanti(p, 'perla', 'perle')}` : ' a mani vuote'}.`; chiGiu.forEach(i => x.sacca[i] = 0); }
  else { x.visti.push(c); x.detto = `${maiu(NOMI[c])}! Per ora guarda e basta. Se ne arriva un altro uguale, chi è giù perde tutto.`.replace('un altro uguale', c === 'medusa' ? 'un\'altra' : 'un altro'); }
  vai('tuffo'); }
function risolvi() { const x = g(), via = [0, 1].filter(i => x.giu[i] && x.scelte[i] === 0); if (via.length) { const q = Math.floor(x.resto / via.length); x.resto -= q * via.length; via.forEach(i => { x.sacca[i] += q; x.banca[i] += x.sacca[i]; x.giu[i] = 0; }); S_.bene(); }
  if (!x.giu.includes(1)) { x.stato = 'risaliti'; x.detto = `${chi(0)} ha al sicuro ${quanti(x.banca[0], 'perla', 'perle')}, ${chi(1)} ${x.banca[1]}. ${x.passo + 1 < FONDO ? `Più giù vi aspettava: ${NOMI[x.mazzo[x.passo + 1]] || (x.mazzo[x.passo + 1] === 'forziere' ? 'il forziere' : quanti(x.mazzo[x.passo + 1], 'perla', 'perle'))}.` : ''}`; return vai('tuffo'); }
  tappa(); }

/* ---------- muti: chi tocca svela la sua più alta ---------- */
function gioca(chiT) { const x = g(), vive = i => x.carte[i].filter(c => !c.ok), mie = chiT.map(i => vive(i)[0]).filter(Boolean); if (!mie.length) return; const max = Math.max(...mie.map(c => c.p)), saltate = [0, 1].flatMap(i => vive(i).filter(c => c.p < max && !mie.includes(c)).map(c => ({ i, c })));
  mie.forEach(c => c.ok = 1); saltate.forEach(s => s.c.ok = 1); x.giu = Math.max(x.giu, max); x.ult = mie.find(c => c.p === max).c; const aiuto = chiT.length > 1; x.detto = '';
  if (saltate.length && !aiuto) { x.bolle--; x.persa = 1; x.detto = `Troppo in fretta: ${chi(saltate[0].i)} aveva ${saltate.map(s => s.c.p).join(' e ')}. Una bolla in meno.`; S_.male(); }
  else { x.detto = aiuto ? `Aiuto usato: svelate ${mie.map(c => c.p).sort((a, b) => a - b).join(' e ')}. Si continua in silenzio.` : ''; nota(300 + max * 4, 0, .5); }
  salva(); disegna(); if (saltate.length && !aiuto) scuoti(); else bollicine(8); }

/* ---------- bollicine ---------- */
function bollicine(n) { if (FERMO) return; const s = $('.bubble'); for (let i = 0; i < n; i++) { const e = document.createElement('i'), d = 6 + Math.random() * 18; e.style.cssText = `width:${d}px;height:${d}px;left:${15 + Math.random() * 70}%`; s.append(e); e.animate([{ transform: 'translateY(0)', opacity: .9 }, { transform: `translate(${Math.random() * 40 - 20}px,-${scenaEl.offsetHeight}px)`, opacity: 0 }], { duration: 900 + Math.random() * 900, delay: Math.random() * 250, easing: 'ease-in', fill: 'both' }).onfinish = () => e.remove(); } }

Object.assign(A, {
  segreto: () => { const x = g(); if (S.f === 'posa') x.k++; x.aperto = 0; vai('segreto'); }, scopri: () => { g().aperto = 1; salva(); disegna(); bollicine(8); },
  dato: () => { const x = g(); x.aperto = 0; if (x.fila.length) x.mano = x.k; else x.fila = [x.k]; vai('posa'); }, metti: v => { const x = g(); if (x.mano == null) return; const c = x.mano; x.fila.splice(+v, 0, c); x.mano = null; salva(); disegna(true); entra($(`.cr[data-v="${c}"]`), 'translateY(60px) scale(.8)', 320); },
  prendi: v => { const x = g(); if (x.mano != null || S.f !== 'posa') return; x.fila = x.fila.filter(i => i !== +v); x.mano = +v; salva(); disegna(true); },
  scendi: () => { const x = g(); let m = 0; x.errori = x.fila.filter(i => { const e = x.cre[i].p < m; m = Math.max(m, x.cre[i].p); return e; }); x.mostrata = 0; vai('scesa'); },
  mano: () => { g().aperto = 0; vai('mano1'); }, imparata: () => { const x = g(); x.aperto = 0; const poi = { mano1: 'mano2', mano2: 'muti', sonar1: 'sonar2' }[S.f]; poi ? vai(poi) : tappa(); },
  tocco: i => gioca([+i]), aiuto: () => { const x = g(); if (!x.aiuto) return; x.aiuto = 0; gioca([0, 1]); }, ripassa: () => { g().aperto = 0; g().detto = ''; vai('mano1'); },
  ecco: () => { g().aperto = 0; vai('sonar1'); }, sceglie: v => { const x = g(), i = tocca(); x.scelte[i] = +v; salva(); if (tocca() == null) return risolvi(); disegna(); },
  dopo: () => { const x = g(), ult = x.modo === 'muti' ? 4 : 2; if (x.modo !== 'perle' && x.bolle <= 0) x.vinto = -1; else if (x.n < ult) { x.n++; x.detto = ''; x.stato = ''; return giroNuovo(); } else x.vinto = x.modo === 'perle' ? (x.banca[0] === x.banca[1] ? -1 : x.banca[0] > x.banca[1] ? 0 : 1) : 2;
    if (x.vinto === 2) { const l = L(), r = l.rec || {}; if (x.bolle > (r[x.modo] || 0)) { x.record = !!r[x.modo]; l.rec = { ...r, [x.modo]: x.bolle }; salva(true); } } if (x.vinto >= 0) vittoria(x.vinto); vai('fine'); }
});
document.addEventListener('input', e => { if (e.target.id === 'esempio') { const x = g(); x.cre[x.k].t = e.target.value.trim(); salva(); } });
parti({ ch: 'apnea', titoloPrep: 'Preparate il batiscafo', via: 'Giù!', colori: ['#ffc62e', '#ff6b4a', '#7fe3e0', '#ffffff', '#f48fc4'], inizio: 'home', copri: { segreto: 'segreto', mano1: 'mano1', mano2: 'mano2', sonar1: 'sonar1', sonar2: 'sonar2' },
  modi: [['parole', 'Per esempio', 'In squadra: ogni creatura ha una profondità segreta. Fatela capire solo con un esempio.'], ['muti', 'Muti come pesci', 'In squadra: numeri segreti da giocare in ordine, senza dire una parola.'], ['perle', 'Perle e squali', 'In sfida: scendere per altre perle o risalire in tempo? E il sonar dell\'altro dice la verità?']],
  lib: () => ({ temi: [], rec: {} }), nuova, scena,
  regole: [{ fig: `<div class="r1">${I('cavalluccio')}<b>62<small> m</small></b><q>pizza fredda</q></div>`, t: 'Per esempio', p: 'Guardi in segreto la profondità di una creatura, da 1 a 100, e dici un esempio sul tema che valga quel numero. L\'altra persona la mette in ordine. Chi è fuori posto costa una bolla.' }, { fig: `<div class="r2">${I('polpo')}<i>zitti!</i>${I('stella')}</div>`, t: 'Muti come pesci', p: 'Ognuno impara i numeri delle sue creature. Poi, senza parlare né fare gesti, si gioca dal numero più basso al più alto: tocca quando te la senti.' }, { fig: `<div class="r3">${perle(7)}${I('squalo')}</div>`, t: 'Perle e squali', p: 'A ogni tappa si trovano perle o pericoli. Chi risale le mette al sicuro. Al secondo pericolo uguale, chi è ancora giù perde tutto il sacco.' }],
  monta: () => { if (S.g) S.g.aperto = 0; scenaEl.innerHTML = `<div class="mare"></div><div class="raggi"></div><svg class="alghe" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 120V84q30-20 62-4 34-30 78 2 44-22 92 4 40-26 82-2 40-18 86 6v30Z"/><path d="M34 90q-14-28 2-46t-2-40q20 22 10 44t4 42ZM352 92q16-26 0-44t6-34q-22 18-14 38t-6 40ZM312 90q-10-18 0-30t0-24q14 14 8 28t2 26Z"/></svg><div class="bubble"></div><div class="nave">${I('batiscafo')}</div><div class="palco"></div>`; if (!FERMO) setInterval(() => { if (!document.hidden && velo.hidden && !P[S.f]) bollicine(2); }, 1400); },
  segna: f => { const x = g(); if (f === 'fine') return ''; if (x.modo === 'perle') return [0, 1].map(i => `<span class="${f === 'tuffo' && !x.stato && tocca() === i ? 'tocca' : ''}">${chi(i)} <b>${x.banca[i]}</b></span>`).join(''); return `<span>${x.modo === 'muti' ? 'Tuffo' : 'Immersione'} <b>${x.n + 1}</b> di ${x.modo === 'muti' ? 5 : 3}</span>`; } });
}
