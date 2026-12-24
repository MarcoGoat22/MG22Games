// Disegni: persone di spalle a tavola, gatto, candela, stanza. Tutto SVG, luce dall'alto a sinistra.
const D = (() => {
  const PELLE = ['#d9a985','#c08a66','#e6bd9b','#8d5f45','#cf9b78','#e0b18d'];
  const ABITO = ['#8c9a8a','#c4ad8b','#6f7f8a','#9b6a61','#d7c8b2','#7d6a78','#5f6e62','#b98d6f','#a3a08e','#54626e','#c29a92','#87765f'];
  const CAPELLI = ['#3a2620','#6b4027','#1f1a1a','#a5713e','#8a8078','#4d2c22','#c79a5b','#2c2422','#74493a','#594a42','#3b2f2f','#99603a'];
  const G = '#e58f42', GS = '#c26d2a', GC = '#f6dcc0';
  let n = 0;

  const chioma = [ // capelli visti da dietro, testa centrata in 0,-94
    c => `<path d="M-21-90C-23-120 23-120 21-90C20-80 14-76 0-76S-20-80-21-90Z" fill="${c}"/>`,
    c => `<circle cy="-122" r="10" fill="${c}"/><path d="M-21-92C-22-120 22-120 21-92C20-78 12-75 0-75S-20-78-21-92Z" fill="${c}"/><path d="M-9-115Q0-110 9-115" stroke="#0003" stroke-width="2" fill="none"/>`,
    c => `<path d="M-22-94C-23-122 23-122 22-94C24-70 26-52 20-42Q0-34-20-42C-26-52-24-70-22-94Z" fill="${c}"/><path d="M-7-100Q-10-70-7-42M9-98Q12-68 9-43" stroke="#0002" stroke-width="2" fill="none"/>`,
    c => `<path d="M-15-92C-15-114 15-114 15-92Z" fill="${c}" opacity=".0"/><path d="M-21-96C-20-88-20-80-16-77Q0-72 16-77C20-80 20-88 21-96Q10-86 0-87T-21-96Z" fill="${c}"/>`,
    c => `<path d="M-23-94C-24-122 24-122 23-94C24-82 26-74 22-70Q0-62-22-70C-26-74-24-82-23-94Z" fill="${c}"/>`,
    c => `<g fill="${c}"><circle cx="-14" cy="-106" r="12"/><circle cx="0" cy="-112" r="13"/><circle cx="14" cy="-106" r="12"/><circle cx="-18" cy="-92" r="11"/><circle cx="18" cy="-92" r="11"/><circle cx="-10" cy="-82" r="11"/><circle cx="10" cy="-82" r="11"/><circle cy="-94" r="15"/></g>`,
    c => `<path d="M-21-92C-22-120 22-120 21-92C20-78 12-76 0-76S-20-78-21-92Z" fill="${c}"/><path d="M-6-98C-16-80-8-62-2-46C8-60 14-80 6-98Z" fill="${c}"/><rect x="-7" y="-101" width="14" height="6" rx="3" fill="#d7c8b2"/>`,
    c => `<path d="M-20-90C-20-78-12-76 0-76S20-78 20-90Z" fill="${c}"/><path d="M-26-100C-24-122 20-126 27-104C28-98-26-93-26-100Z" fill="#9b6a61"/><circle cx="1" cy="-119" r="3" fill="#9b6a61"/>`
  ];
  const testaGatto = `<g class="testa"><path d="M-23-104L-22-130Q-10-124-5-114Z" fill="${G}"/><path d="M23-104L22-130Q10-124 5-114Z" fill="${G}"/><path d="M-19-110L-18-123Q-12-120-9-114Z" fill="#a5563a"/><path d="M19-110L18-123Q12-120 9-114Z" fill="#a5563a"/>
<path d="M0-119C19-119 28-106 27-92C26-78 14-72 0-72S-26-78-27-92C-28-106-19-119 0-119Z" fill="${G}"/><path d="M8-118C22-115 28-104 27-92C26-78 14-72 0-72C14-80 20-98 8-118Z" fill="${GS}" opacity=".45"/>
<path d="M-7-118L-5-107M0-119V-105M7-118L5-107M-27-94L-18-92M-26-86L-18-86M27-94L18-92M26-86L18-86" stroke="${GS}" stroke-width="3" stroke-linecap="round"/>
<path d="M0-90C10-90 13-84 11-79Q0-71-11-79C-13-84-10-90 0-90Z" fill="${GC}"/><path d="M-3-90H3L0-86.500Z" fill="#7c3f2e"/><path d="M0-87V-84M-5-82Q-2-80 0-84Q2-80 5-82" stroke="#7c3f2e" stroke-width="1.500" fill="none" stroke-linecap="round"/>
<path d="M-16-96Q-11-101-6-96Q-11-91-16-96ZM16-96Q11-101 6-96Q11-91 16-96Z" fill="#33251f"/><circle cx="-10" cy="-97" r="1.300" fill="#fff"/><circle cx="12" cy="-97" r="1.300" fill="#fff"/>
<path d="M-14-84L-32-87M-14-81L-31-79M14-84L32-87M14-81L31-79" stroke="${GC}" stroke-width="1" stroke-linecap="round"/></g>`;
  // procione: chi aveva la parola simile
  const testaProcione = `<g class="testa"><circle cx="-19" cy="-114" r="10" fill="#8f8a86"/><circle cx="19" cy="-114" r="10" fill="#8f8a86"/><circle cx="-19" cy="-113" r="5.500" fill="#d9d2c8"/><circle cx="19" cy="-113" r="5.500" fill="#d9d2c8"/>
<path d="M0-119C19-119 27-106 28-93C29-82 14-71 0-71S-29-82-28-93C-27-106-19-119 0-119Z" fill="#9a9590"/><path d="M8-118C21-115 27-104 28-93C29-82 14-71 0-71C14-80 20-98 8-118Z" fill="#6f6a66" opacity=".5"/>
<path d="M-3-103C-14-108-27-101-28-90C-22-84-10-84-3-92ZM3-103C14-108 27-101 28-90C22-84 10-84 3-92Z" fill="#37302d"/><path d="M-6-107Q-15-112-24-103M6-107Q15-112 24-103" stroke="#ece4d8" stroke-width="3.500" stroke-linecap="round" fill="none"/><path d="M0-117V-100" stroke="#5b5551" stroke-width="5" stroke-linecap="round"/>
<path d="M0-94C9-94 14-84 11-79Q0-70-11-79C-14-84-9-94 0-94Z" fill="#ece4d8"/><ellipse cy="-88" rx="4.500" ry="3.300" fill="#2b2320"/><path d="M0-85V-82M-5-80Q-2-78 0-82Q2-78 5-80" stroke="#2b2320" stroke-width="1.500" fill="none" stroke-linecap="round"/><circle cx="-12" cy="-95" r="4" fill="#f4eadf"/><circle cx="12" cy="-95" r="4" fill="#f4eadf"/><circle cx="-11" cy="-95" r="2.300" fill="#1d1614"/><circle cx="13" cy="-95" r="2.300" fill="#1d1614"/></g>`;
  const orecchie = c => `<path d="M-19-104L-19-125Q-9-121-4-112Z" fill="${G}"/><path d="M19-104L19-125Q9-121 4-112Z" fill="${G}"/><path d="M8-113L18-122L18-106Z" fill="${GS}" opacity=".6"/>`;
  const coda = `<path class="coda" d="M20 24C52 34 66 14 54-4C48-14 38-8 43-1" stroke="${G}" stroke-width="10" stroke-linecap="round" fill="none"/>`;

  const codaP = `<g class="coda"><path d="M20 24C52 34 66 14 54-4" stroke="#9a9590" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M20 24C52 34 66 14 54-4" stroke="#37302d" stroke-width="13" stroke-dasharray="6 9" fill="none"/></g>`;

  // tipo: '' persona, 'procione', 'spia' gatto travestito (orecchie e coda), 'gatto' gatto scoperto
  function persona(i, tipo = '', sedia = true, pop = '') {
    const a = ABITO[i % 12], c = CAPELLI[(i * 5) % 12], p = PELLE[(i * 5 + 1) % 6], h = chioma[i % 8], id = 'p' + (++n);
    const testa = tipo === 'gatto' || tipo === 'procione' ? `<g class="${pop}">${tipo === 'gatto' ? testaGatto : testaProcione}</g>`
      : `<rect x="-7" y="-82" width="14" height="22" fill="${p}"/><path d="M-7-74H7V-68Q0-64-7-68Z" fill="#0002"/><circle cx="-20" cy="-91" r="4.500" fill="${p}"/><circle cx="20" cy="-91" r="4.500" fill="${p}"/><ellipse cy="-94" rx="20" ry="22" fill="${p}"/>${tipo === 'spia' ? orecchie() : ''}${h(c)}`;
    return `<g>${tipo === 'procione' ? codaP : tipo ? coda : ''}<clipPath id="${id}"><path d="M-36 4C-38-40-30-58-10-64Q0-60 10-64C30-58 38-40 36 4Z"/></clipPath>
<g clip-path="url(#${id})"><rect x="-40" y="-70" width="80" height="80" fill="${a}"/><path d="M12-70C30-50 24-10 16 10H44V-70Z" fill="#1a0f0a" opacity=".2"/><path d="M-10-64Q0-54 10-64" stroke="#1a0f0a" stroke-opacity=".25" stroke-width="3" fill="none"/>${i % 3 === 1 ? '<path d="M-40-34H40M-40-22H40M-40-10H40" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>' : ''}</g>
${testa}${sedia ? `<g fill="none" stroke="#2d1f19" stroke-width="5" stroke-linecap="round"><path d="M-27 62V-26Q-27-38-15-38H15Q27-38 27-26V62"/><path d="M-27 6H27" stroke-width="8"/><path d="M-12-36V4M0-36V4M12-36V4" stroke-width="3"/><path d="M-27 36H27" stroke-width="3"/></g>` : ''}</g>`;
  }
  const busto = (i, tipo = '') => `<svg viewBox="-34 -134 68 78" aria-hidden="true">${persona(i, tipo, false)}</svg>`;
  const intera = (i, tipo, pop) => `<svg viewBox="-80 -140 160 206" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><ellipse cy="63" rx="46" ry="6" fill="#1a110d" opacity=".5"/>${persona(i, tipo, true, pop)}</svg>`;
  const fila = (chi, tipi) => { const w = chi.length * 74; return `<svg viewBox="-8 0 ${w + 30} 206" aria-hidden="true">${chi.map((i, k) => `<g transform="translate(${k * 74 + 37} 140)">${persona(i, tipi[k])}</g>`).join('')}</svg>`; };

  const candela = (x, y, h = 34, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0H9L6-6H-6Z" fill="#a98757"/><rect x="-3.500" y="${-6 - h}" width="7" height="${h}" fill="#efe2cd"/><rect x="0.500" y="${-6 - h}" width="3" height="${h}" fill="#cbb79c"/><g transform="translate(0 ${-8 - h})"><path class="fiamma" d="M0-15C5-8 5 0 0 0S-5-8 0-15Z" fill="#f7c873"/></g></g>`;

  // stanza a tutto schermo
  function stanza(el, tavolo) {
    const w = el.clientWidth, h = el.clientHeight, s = Math.max(w / 900, Math.min(w / 390, h / 700)), W = w / s, H = h / s;
    const y = H * .72, P = 92, q = Math.ceil(W / P / 2), cx = W / 2, id = 'l' + (++n);
    let t = `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#4b3930"/><stop offset="1" stop-color="#6a5143"/></linearGradient><linearGradient id="${id}b" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f7d9a5" stop-opacity=".34"/><stop offset="1" stop-color="#f7d9a5" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
    if (tavolo) {
      const lampade = W > 600 ? [cx - W * .36, cx + W * .36] : [W * .82], ly = H * (W > 600 ? .3 : .37);
      t += `<path d="M0 ${y - 20}H${W}V${H}H0Z" fill="#2e221d"/><path d="M0 ${y - 26}H${W}v8H0Z" fill="#3b2c25"/>`;
      t += lampade.map(x => `<path d="M${x - 34} ${ly}L${x - 170} ${y - 60}H${x + 170}L${x + 34} ${ly}Z" fill="url(#${id}b)"/><path d="M${x} 0V${ly - 30}" stroke="#2e221d" stroke-width="2"/><path d="M${x - 38} ${ly}Q${x - 34} ${ly - 32} ${x} ${ly - 34}Q${x + 34} ${ly - 32} ${x + 38} ${ly}Z" fill="#d7c3a4"/><path d="M${x + 6} ${ly - 34}Q${x + 34} ${ly - 32} ${x + 38} ${ly}H${x + 14}Q${x + 16} ${ly - 24} ${x + 6} ${ly - 34}Z" fill="#a98f6f"/><ellipse cx="${x}" cy="${ly}" rx="38" ry="4" fill="#fbe6bd"/>`).join('');
      // tavola
      t += `<rect y="${y - 88}" width="${W}" height="16" fill="#e9dcc8"/><rect y="${y - 72}" width="${W}" height="86" fill="#cdbba2"/><path d="${Array.from({ length: Math.ceil(W / 46) }, (_, k) => `M${k * 46 + 20} ${y - 72}q-5 40 2 86`).join('')}" stroke="#b7a389" stroke-width="3" fill="none"/>`;
      for (let k = -q; k <= q; k++) {
        const x = cx + k * P + P / 2;
        t += k % 2 ? candela(x, y - 78, 30) : `<g transform="translate(${x} ${y - 78})"><path d="M-7 0V-26Q-7-32-3-36V-50H3V-36Q7-32 7-26V0Z" fill="#4c5b4c"/><path d="M2-36Q7-32 7-26V0H3Z" fill="#354136"/><rect x="-7" y="-22" width="14" height="12" fill="#d9c9ae"/></g>`;
      }
      for (let k = -q; k <= q; k++) t += `<g transform="translate(${cx + k * P} ${y})"><ellipse cy="63" rx="40" ry="5" fill="#1a110d" opacity=".6"/>${persona((k + 24) % 12 + (k === 0 ? 0 : 0), k === 0 ? 'spia' : '')}</g>`;
    } else {
      t += `<path d="M${cx - 60} 0L${cx - W} ${H}H${cx + W}L${cx + 60} 0Z" fill="url(#${id}b)" opacity=".5"/>`;
    }
    el.innerHTML = t + '</svg>';
  }
  const muso = `<svg viewBox="-34 -132 68 62" aria-hidden="true">${testaGatto}</svg>`;
  const musoP = `<svg viewBox="-34 -132 68 62" aria-hidden="true">${testaProcione}</svg>`;
  return { persona, busto, intera, fila, stanza, muso, musoP };
})();
