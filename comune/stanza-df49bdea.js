// Il filo tra i telefoni: messaggi cifrati col codice della stanza, attraverso server MQTT pubblici e gratuiti (nessun account).
// Si usano più server insieme: se uno non risponde passano gli altri. I doppioni si scartano.
const FILO = (() => {
  const SERVER = self.FILO_SERVER || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const sorte = Math.random; // in gara il caso del gioco è uguale per tutti: qui no
  const PEZZO = 6000, enc = new TextEncoder(), dec = new TextDecoder();
  const unisci = l => { const t = new Uint8Array(l.reduce((n, a) => n + a.length, 0)); let i = 0; for (const a of l) { t.set(a, i); i += a.length; } return t; };
  const testo = s => { const b = enc.encode(s); return unisci([new Uint8Array([b.length >> 8, b.length & 255]), b]); };
  const pacchetto = (tipo, corpo) => { const l = [tipo]; let n = corpo.length; do { let b = n % 128; n = n >> 7; if (n) b |= 128; l.push(b); } while (n); return unisci([new Uint8Array(l), corpo]); };
  const passa = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
  const STRINGE = 'CompressionStream' in self && 'DecompressionStream' in self;

  function linea(url, canale, arriva, cambia) { // un collegamento con un server; se cade ci riprova, sempre più di rado
    let ws, viva = false, chiusa = false, giri = 0, ping, avanzo = new Uint8Array(0), muta, riprova;
    const su = x => { if (viva !== x) { viva = x; cambia(); } };
    function apri() {
      if (chiusa) return; clearTimeout(riprova); avanzo = new Uint8Array(0);
      try { ws = new WebSocket(url, 'mqtt'); } catch { return dopo(); }
      const io = ws; io.binaryType = 'arraybuffer'; muta = setTimeout(() => io.close(), 9000);
      io.onopen = () => io.send(pacchetto(0x10, unisci([testo('MQTT'), new Uint8Array([4, 2, 0, 40]), testo('g' + sorte().toString(36).slice(2, 14))])));
      io.onmessage = e => { if (io !== ws) return; avanzo = unisci([avanzo, new Uint8Array(e.data)]); leggi(); };
      io.onclose = () => { if (io !== ws) return; clearTimeout(muta); clearInterval(ping); su(false); dopo(); };
    }
    const dopo = () => { if (!chiusa) { clearTimeout(riprova); riprova = setTimeout(apri, Math.min(15000, 700 * 1.8 ** giri++)); } };
    function leggi() {
      for (;;) {
        let n = 0, k = 1, m = 1; if (avanzo.length < 2) return;
        for (;;) { if (k >= avanzo.length) return; const b = avanzo[k++]; n += (b & 127) * m; if (!(b & 128)) break; m *= 128; }
        if (avanzo.length < k + n) return; const t = avanzo[0] >> 4, c = avanzo.subarray(k, k + n); avanzo = avanzo.slice(k + n);
        if (t === 2) { if (c[1]) { ws.close(); return; } ws.send(pacchetto(0x82, unisci([new Uint8Array([0, 1]), testo(canale), new Uint8Array([0])]))); }
        else if (t === 9) { clearTimeout(muta); giri = 0; clearInterval(ping); ping = setInterval(() => { try { ws.send(new Uint8Array([0xc0, 0])); } catch {} }, 25000); su(true); }
        else if (t === 3) arriva(c.slice(2 + (c[0] << 8 | c[1])));
      }
    }
    apri();
    return { get viva() { return viva; }, manda: b => { if (viva && ws.readyState === 1) ws.send(pacchetto(0x30, unisci([testo(canale), b]))); }, sveglia: () => { if (!viva) { giri = 0; const v = ws; ws = null; try { v?.close(); } catch {} apri(); } }, chiudi: () => { chiusa = true; clearTimeout(riprova); clearTimeout(muta); clearInterval(ping); try { ws.close(); } catch {} } };
  }

  async function apri(codice, { arriva, cambia }) {
    // i nomi dei canali li può leggere chiunque: dal nome non si deve poter risalire al codice, quindi ogni tentativo costa 600.000 giri
    const seme = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('il-cassetto|stanza|2'), iterations: 600000 }, await crypto.subtle.importKey('raw', enc.encode(codice), 'PBKDF2', false, ['deriveBits']), 256));
    const imp = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', unisci([enc.encode(t), seme])));
    const canale = 'cassetto/' + [...await imp('canale|')].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('');
    const chiave = await crypto.subtle.importKey('raw', await imp('chiave|'), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const visti = new Set(), mezzi = new Map(); let linee = [], stringi = STRINGE;
    async function ricevi(b) { // [8 numero][pezzo][quanti][dati]
      try {
        if (b.length < 11) return; const id = String(b.subarray(0, 8)), k = b[8], n = b[9]; if (visti.has(id)) return;
        let c = b.subarray(10); if (n > 1) { const m = mezzi.get(id) || []; m[k] = c; mezzi.set(id, m); if (mezzi.size > 40) mezzi.delete(mezzi.keys().next().value); for (let i = 0; i < n; i++) if (!m[i]) return; c = unisci(m); mezzi.delete(id); }
        visti.add(id); if (visti.size > 400) visti.delete(visti.values().next().value);
        let d = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: c.subarray(0, 12) }, chiave, c.subarray(12)));
        d = d[0] ? await passa(d.subarray(1), new DecompressionStream('deflate-raw')) : d.subarray(1); arriva(JSON.parse(dec.decode(d)));
      } catch {} // messaggio rovinato o di un'altra stanza: il prossimo battito rimette tutto a posto
    }
    let coda = Promise.resolve();
    const manda = o => coda = coda.then(async () => {
      let d = enc.encode(JSON.stringify(o)); const z = stringi && d.length > 300; if (z) d = await passa(d, new CompressionStream('deflate-raw'));
      const iv = crypto.getRandomValues(new Uint8Array(12)), c = unisci([iv, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chiave, unisci([new Uint8Array([z ? 1 : 0]), d])))]);
      const id = crypto.getRandomValues(new Uint8Array(8)), n = Math.ceil(c.length / PEZZO); if (n > 200) return; visti.add(String(id));
      for (let k = 0; k < n; k++) { const p = unisci([id, new Uint8Array([k, n]), c.subarray(k * PEZZO, (k + 1) * PEZZO)]); linee.forEach(l => l.manda(p)); }
    }).catch(() => {});
    linee = SERVER.map(u => linea(u, canale, ricevi, () => cambia?.(linee.filter(l => l.viva).length)));
    return { manda, get vive() { return linee.filter(l => l.viva).length; }, stringe: STRINGE, soloLarghi: () => { stringi = false; }, sveglia: () => linee.forEach(l => l.sveglia()), chiudi: () => linee.forEach(l => l.chiudi()) };
  }
  return { apri };
})();

// Disegna un codice QR (testo corto, correzione M, versioni 1-9). qr(testo) -> svg
const qrStanza = t => {
  const dati = [...new TextEncoder().encode(t)], EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22], BL = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5], TOT = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292];
  let v = 1; while (v < 9 && dati.length + 2 > TOT[v] - EC[v] * BL[v]) v++; const cap = TOT[v] - EC[v] * BL[v]; if (dati.length + 2 > cap) return '';
  const bit = []; const metti = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push(x >> i & 1); }; metti(4, 4); metti(dati.length, 8); dati.forEach(x => metti(x, 8)); metti(0, Math.min(4, cap * 8 - bit.length)); while (bit.length % 8) bit.push(0);
  const by = []; for (let i = 0; i < bit.length; i += 8) by.push(parseInt(bit.slice(i, i + 8).join(''), 2)); for (let p = 0; by.length < cap; p++) by.push(p % 2 ? 17 : 236);
  const E = [], G = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = x; G[x] = i; x <<= 1; if (x > 255) x ^= 285; } const per = (a, b) => a && b ? E[(G[a] + G[b]) % 255] : 0;
  let gen = [1]; for (let i = 0; i < EC[v]; i++) { const n = Array(gen.length + 1).fill(0); gen.forEach((c, k) => { n[k] ^= c; n[k + 1] ^= per(c, E[i]); }); gen = n; }
  const nb = BL[v], corti = nb - cap % nb, base = Math.floor(cap / nb), D = [], C = []; for (let b = 0, k = 0; b < nb; b++) { const n = base + (b >= corti), d = by.slice(k, k + n); k += n; D.push(d); const r = [...d, ...Array(EC[v]).fill(0)]; for (let i = 0; i < n; i++) { const f = r[i]; if (f) gen.forEach((g, j) => r[i + j] ^= per(g, f)); } C.push(r.slice(n)); }
  const tutto = []; for (let i = 0; i <= base; i++) D.forEach(d => i < d.length && tutto.push(d[i])); for (let i = 0; i < EC[v]; i++) C.forEach(c => tutto.push(c[i]));
  const n = 17 + 4 * v, M = Array.from({ length: n }, () => Array(n).fill(null)), F = Array.from({ length: n }, () => Array(n).fill(false)), s = (y, x, c) => { if (y >= 0 && x >= 0 && y < n && x < n) { M[y][x] = c ? 1 : 0; F[y][x] = true; } };
  for (const [a, b] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let y = -1; y < 8; y++) for (let x = -1; x < 8; x++) s(a + y, b + x, y >= 0 && y < 7 && x >= 0 && x < 7 && (y % 6 === 0 || x % 6 === 0 || (y > 1 && y < 5 && x > 1 && x < 5)));
  const AL = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]][v]; for (const a of AL) for (const b of AL) if (!F[a][b]) for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) s(a + y, b + x, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  for (let i = 8; i < n - 8; i++) { s(6, i, i % 2 === 0); s(i, 6, i % 2 === 0); }
  const formato = m => { let d = m, r = d << 10; for (let i = 4; i >= 0; i--) if (r >> i + 10 & 1) r ^= 1335 << i; const f = (d << 10 | r) ^ 21522, q = i => f >> i & 1; for (let i = 0; i < 6; i++) s(i, 8, q(i)); s(7, 8, q(6)); s(8, 8, q(7)); s(8, 7, q(8)); for (let i = 9; i < 15; i++) s(8, 14 - i, q(i)); for (let i = 0; i < 8; i++) s(8, n - 1 - i, q(i)); for (let i = 8; i < 15; i++) s(n - 15 + i, 8, q(i)); s(n - 8, 8, 1); };
  formato(0); if (v > 6) { let r = v << 12; for (let i = 5; i >= 0; i--) if (r >> i + 12 & 1) r ^= 7973 << i; const f = v << 12 | r; for (let i = 0; i < 18; i++) { const a = Math.floor(i / 3), b = n - 11 + i % 3; s(a, b, f >> i & 1); s(b, a, f >> i & 1); } }
  let k = 0; for (let x = n - 1, su = true; x > 0; x -= 2, su = !su) { if (x === 6) x--; for (let i = 0; i < n; i++) { const y = su ? n - 1 - i : i; for (const c of [x, x - 1]) if (!F[y][c]) { M[y][c] = (tutto[k >> 3] >> 7 - (k & 7) & 1) ^ ((y + c) % 2 === 0 ? 1 : 0); k++; } } }
  let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (M[y][x]) d += `M${x + 3} ${y + 3}h1v1h-1z`; return `<svg viewBox="0 0 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="Codice da inquadrare"><path fill="#fff" d="M0 0h${n + 6}v${n + 6}H0z"/><path fill="#2b1b13" d="${d}"/></svg>`;
};
if (typeof module !== 'undefined') module.exports = qrStanza;

// Per ogni gioco: di chi è ogni schermata.
//  di: chi tocca di solito (nome del campo di S.g, '!campo' = l'altro, funzione, 'guida' = la squadra che ha toccato per ultima, null = tutti); se manca vale S.g.di
//  chi: { schermata: come sopra }  ·  seg: schermate segrete (se manca: quelle in C.copri / C.segreti)  ·  anche: altre schermate segrete
//  salta: schermate che dicono solo «passa il telefono»: con un telefono a testa si va avanti da sé
//  vista: { schermata: (S.g, posto) => {} } cambia il punto di vista mentre tocca agli altri  ·  attesa: { schermata: che cosa sta facendo }
//  libero: tasti che può toccare anche chi non è di turno  ·  seg può essere una funzione di S.g
//  fermo: () => vero mentre va un'animazione che non si può interrompere  ·  sbircia: { schermata: tasto per scoprire lo stesso una schermata segreta }
//  comese: { schermata: quella che vedono gli altri }  ·  ritardo: { schermata: millesimi di attesa sugli altri telefoni, per non rovinare la sorpresa }
//  proprio: motore tutto suo (dove disegna)  ·  anche2: un altro pezzo di S da tenere uguale
//  zitto: (schermata, S.g) => vero mentre ogni telefono fa da sé la stessa animazione, e non serve mandare i passi
//  gara: le prove del gioco a gara (tutti la stessa partita, ognuno sul suo telefono), vedi in fondo
//  min, max: persone  ·  gruppo: gioco di compagnia
const GIOCHI = (() => {
  const GIRI_ = [['mare', 'Il mare', 'Nove buche: vince chi fa meno colpi.'], ['monte', 'La montagna', 'Altre nove buche, più difficili.'], ['tutte', 'Tutte e diciotto', 'Il giro completo.']];
  // le funzioni si chiamano solo durante la partita: possono usare quelle del gioco (primo, dà, autore…)
  const nu = q => x => (x.primo + x.n + q) % 2, nk = q => x => (x.primo + x.k + q) % 2; // chi comincia, a turno
  const io2 = k => (g, posto) => { g[k] = posto; if ('sel' in g) g.sel = Array.isArray(g.sel) ? [] : null; }, k = { di: 'k' }, altri = (x, ...via) => x.nomi.map((_, i) => i).filter(i => !via.includes(i));
  return {
    /* in due, motore parti.js */
    vasca: { chi: { passa: 'posa', posa: 'posa' }, salta: ['passa'], attesa: { posa: 'Sta nascondendo i giocattoli sotto la schiuma.' } },
    dimostralo: { chi: { cambio: '!di', buio2: '!di', scopri: null, pronti: '!chi', prova: '!chi', via_: null, scala: null }, seg: ['buio1', 'buio2'], salta: ['cambio'] },
    cactus: { chi: { cambio: '!di', prep2: '!di', memo2: '!di', svela: 'chi' }, anche: ['memo1', 'memo2'], salta: ['cambio'] },
    trulli: { chi: { potere: x => x.pot[x.di] ? 1 - x.di : x.di, gioco: x => x.modo === 'telefono' ? x.di === 1 ? 'guida' : x.mano : x.di } },
    quadrifoglio: { chi: { scrivi1: 'primo', cambio: '!primo', scrivi2: '!primo', cambio2: '!chi', risolvi: '!chi', sPronto: 'chi', sScrivi: 'chi', sIndovina: '!chi' }, salta: ['cambio'] },
    pallina: { chi: { spia: '!di' } },
    matrioske: {}, naso: { vista: { gioco: io2('di') } }, spie: { chi: { indovina: '!di' }, salta: ['passa'], attesa: { chiave: 'Sta cercando una parola per le sue carte.' } },
    bigliettini: { chi: { segreto: 'di' }, anche: ['segreto'] },
    cartelli: { chi: { tavola: 'di' }, salta: ['passa'], attesa: { scegli: 'Sta scegliendo la parola da farti indovinare.' } },
    bazar: {}, gomme: { di: x => x.modo === 'macchina' && x.usa === 'm' ? 'guida' : x.di }, frittella: { di: x => x.modo === 'chef' && x.tocca === 2 ? 'guida' : x.di }, cinquina: {}, coperta: {}, calzini: {}, fagioli: { di: x => x.modo === 'gallina' && x.tocca ? 'guida' : x.di }, mossedite: { di: x => x.modo === 'maestro' && x.tocca ? 'guida' : x.di }, dovelho: {}, pecorelle: { di: x => x.modo === 'lupo' && x.tocca ? 'guida' : x.di }, nanna: {}, tavolareale: { di: x => x.modo === 'oste' && x.tocca ? 'guida' : x.di }, tristris: { di: x => x.modo === 'mosaico' && x.tocca ? 'guida' : x.di }, fazzoletto: {},
    direfare: { chi: { gioco: x => x.modo === 'oro' ? x.di : 1 - x.di } },
    cassaforte: { chi: { passa: x => x.modo === 'squadra' ? x.di : x.chiude, segreto: 'chiude', dai: '!chiude', gioco: x => x.modo === 'squadra' ? x.di : 1 - x.chiude }, attesa: { segreto: 'Sta inventando la combinazione. Poi tocca a te aprirla.' } },
    pupazzo: { chi: { passa: 'au', segreto: 'au' }, salta: ['passa'], attesa: { segreto: 'Sta scrivendo la parola che devi indovinare.' } },
    nomicose: { ...k, attesa: { scrivi: 'Sta scrivendo le sue risposte.' } },
    dominoavana: { ...k, chi: { nonna: 'guida', mano: null }, vista: { gioco: io2('k') } }, cinquevette: { ...k, vista: { gioco: io2('k') } }, grandecosi: { ...k, chi: { pescio: 'guida' }, attesa: { gioco: 'Sta guardando le sue carte.' } },
    borghiecolline: { ...k, chi: { conto: 'guida' }, seg: [] }, incarrozza: { ...k, salta: ['passa'], attesa: { scelta: 'Sta scegliendo i suoi biglietti segreti.' } },
    romanzo: { ...k, chi: { copertina: null, leggi: null, indovina: x => 1 - (x.q + x.au0) % 2 }, attesa: { scrivi: 'Sta scrivendo le sue parole. Non chiedere quali.', riga: 'Sta scrivendo la sua riga.' } },
    capolavoro: { ...k, chi: { pronti: x => x.modo === 'tratto' ? null : x.k, guarda: x => x.modo === 'tratto' ? null : x.k, passa: '!k', disegno: x => x.modo === 'dettato' ? 1 - x.k : x.modo === 'tratto' ? (x.k + x.tr.length) % 2 : x.k, indovina: '!k' }, seg: x => x.modo === 'poco' ? ['guarda', 'disegno'] : ['guarda'] },
    saltostagno: { chi: { gioco: x => x.modo === 'rospo' ? x.t < 0 ? 'guida' : x.di : x.t > 0 ? 0 : 1 } },
    ultimocioccolatino: { di: 'tu', chi: { sistema: x => x.coda[0]?.[1] === undefined ? 'guida' : x.tu, conta: null } },
    tiravento: { di: x => x.modo === 'insieme' ? x.tu ? 'guida' : x.um : x.tu },
    /* in due, motore nucleo.js */
    asta: { chi: { lotto: nu(0), perizia1: nu(0), perizia2: nu(1), offerta: nu(1), asta: null, guarda: nu(0), passa: nu(1), scegli: nu(1) }, salta: ['passa'], attesa: { perizia1: 'Sta leggendo la perizia segreta.', perizia2: 'Sta leggendo la perizia segreta.', guarda: 'Sta studiando il quadro vero.' } },
    atterraggio: { chi: { giro: null, dadi1: nu(0), dadi2: nu(1), mossa: x => x.conta >= x.passi.length ? null : 'guida' }, seg: ['dadi1', 'dadi2'], attesa: { dadi1: 'Sta mettendo i suoi dadi.', dadi2: 'Sta mettendo i suoi dadi.' } },
    // quelli semplici del 30 dicembre: «passa» è sempre x.pas.i
    ...(() => {
      const p = x => x.pas.i, sc = x => x.fase === 'indovina' ? 1 - x.a : x.a, k = (chi, y = {}) => ({ chi: { passa: p, siede: null, ecco: null, ...chi }, salta: ['passa'], ...y }), meta = (f, css, y = {}) => ({ meta: { f, q: i => `.lato[data-l="${i}"]`, css, ...y } });
      return {
        classificabuio: k({ temi: 't', siede: 't', piazza: x => x.modo === 'insieme' ? x.r[0].filter(Boolean).length % 2 ? 1 - x.t : x.t : x.t, confronto: null }, { seg: x => x.modo === 'insieme' ? [] : ['piazza'] }),
        iltram: k({ dilemma: sc, detto: null }), quantisoldi: k({ cifra: sc }), tieniscambia: k({ scelta: sc }), infasce: k({ scelta: sc }), chivincerebbe: k({ scelta: sc, arringa: null, verdetto: null }), finchenoncedi: k({ scelta: sc, banco: x => 1 - x.a, proposta: 'a', esito: null }),
        iltorneo: k({ sfida: x => x.modo === 'veto' ? null : x.a, pronostico: 'a', campione: null }), sullorlo: k({ gioca: 't', detto: null, tutta: null }), doppioni: k({ scrivi: 't' }), stessaparola: k({ scrivi: 't', incontro: null, coppia: null, conto: null, dette: null }),
        triscategorie: k({ vista: null, gioca: 't', parola: 't', vale: x => x.modo === 'insieme' ? null : 1 - x.t, fatta: null }), lapiulunga: k({ scrivi: 't', scoperte: null, pronti: null, catena: 't' }),
        acquafuochino: k({ cerca: x => x.modo === 'insieme' ? null : x.t, scoperta: null, segreta: x => 1 - x.t }), ventidomande: k({ scegli: 'a', punta: x => 1 - x.a, domande: x => 1 - x.a, svela: null }), regolasegreta: k({ regola: 'a', porta: 'a', svela: null, solo: null, quale: null }), catenaregole: k({ gioca: 't', persa: null }),
        dipiudimeno: k({ gioca: x => x.modo === 'insieme' ? null : x.t, duello: null }, { meta: { f: 'duello', q: i => `.duo>[data-l="${i}"]`, css: 'body[data-mio] .duo{grid-template-rows:1fr 1fr!important}body[data-mio] .duo .mez{order:-1}' } }), ilpiuvicino: k({ scrivi: 't', mano: null, mira: null }),
        verainventata: k({ leggi: 't', vota: x => 1 - x.t, esito: null, duello: null, tre: null, ecco3: null }, meta('duello', 'body[data-mio] .lati{grid-template-rows:1fr}')), loghiamemoria: k({ disegna: 't', dimmi: x => 1 - x.t, vedi: null }),
        restooscappo: k({ scelta: sc, rovina: 'a', verdetto: x => 1 - x.a, esito: null }, { attesa: { rovina: 'Sta cercando il difetto che non sopporti.' } }),
        alchimia2: k({ banco: x => x.modo === 'insieme' ? null : x.t }), passwordimpossibile: k({ siede: 't', scrivi: 't', rifila: 't' }, { attesa: { scrivi: 'Sta litigando con il computer.' }, seg: x => x.modo === 'gara' ? ['scrivi'] : [] }),
        identikit: k({ guarda: x => x.modo === 'memoria' ? null : x.t, componi: x => x.modo === 'memoria' ? x.chi : 1 - x.t, disegna: x => 1 - x.t, fila: x => 1 - x.t, esito: null, confronto: null }, { seg: x => x.modo === 'memoria' ? ['componi'] : ['guarda', 'componi', 'disegna'], attesa: { guarda: 'Sta guardando il colpevole. Poi te lo descrive.', componi: 'Sta componendo l\'identikit.', disegna: 'Sta disegnando. Tu descrivi a voce.' } }),
        telefonoassurdo: k({ monta: 't', indo: x => 1 - x.t, ecco1: null, spot: 't', prezzo: 't', cassa: null, catena: 't' }, { attesa: { monta: 'Sta montando un telefono.', prezzo: 'Sta decidendo quanto vale il tuo telefono.' } }),
        chisono: k({ indo: 't', scegli: 't', capisci: x => 1 - x.t, eccolo: null, prima: null }, meta('prima', 'body[data-mio] .lati{grid-template-rows:1fr}')),
        bandierine: k({ vota: null, rivota: null }, meta('vota', 'body[data-mio] .lati{grid-template-rows:1fr}body[data-mio] .onda{display:none}')),
      };
    })(),
    chideidue: { chi: { gioco: null }, meta: { f: 'gioco', q: i => `.meta[data-i="${i}"]`, css: 'body[data-mio] .tavolo{grid-template-rows:1fr}body[data-mio] .cu{top:34px}body[data-mio] .meta{padding-top:64px}' } },
    dadi: { chi: { tavolo: null }, meta: { f: 'tavolo', q: i => `.lato[data-l="${i}"]`, loc: '.bicchiere', salvo: ':not(.scoperto)', css: 'body[data-mio] #lati:has(.scoperto){grid-template-rows:1fr 1fr!important}body[data-mio] .lato.scoperto.sopra{padding-bottom:0}body[data-mio] #lati{grid-template-rows:1fr}body[data-mio][data-mio] header{top:0!important;transform:none!important}body[data-mio] .lato{padding-top:70px}' } },
    zitti: { chi: { passa: 'k', segreto: 'k', gioco: null, livello: null }, salta: ['passa'], meta: { f: 'gioco', q: i => `.meta.m${i}`, loc: '.riv', css: 'body[data-mio] .meta{top:auto;bottom:0;height:56%}body[data-mio] .tt>.disco{top:28%}' } },
    idem: { chi: { passa: nu(0), scrivi1: nu(0), cambio: nu(1), scrivi2: nu(1), scopri: null }, salta: ['cambio'], attesa: { scrivi1: 'Sta scrivendo le sue risposte.', scrivi2: 'Sta scrivendo le sue risposte.' } },
    apnea: { chi: { tema: null, segreto: x => nu(x.k)(x), posa: x => 1 - nu(x.k)(x), scesa: x => x.mostrata ? null : 'guida', livello: null, mano1: nu(0), mano2: nu(1), muti: null, sonar: null, sonar1: nu(0), sonar2: nu(1), tuffo: x => { const a = (x.primo + x.n + Math.max(0, x.passo)) % 2; return x.stato ? null : [a, 1 - a].filter(i => x.giu[i]).find(i => x.scelte[i] == null); } } },
    ciak: { chi: { cast: () => 0, ruolo1: () => 0, ruolo2: () => 1, scena: nk(0), scelta1: nk(0), passa: nk(1), scelta2: nk(1), ciak: null, indovina1: () => 0, indovina2: () => 1, situazione: nk(0), segreto1: nk(0), segreto2: nk(1), azione: null, intuisco1: nk(0), intuisco2: nk(1), svela: null }, salta: ['passa'] },
    tipo: { di: 'turno', chi: { segreto: 'chi', guida: 'guida', togli: '!guida', scelgo: 'ora' }, seg: ['segreto', 'guida', 'scelgo'], libero: ['rivedi'] },
    colori: { di: 'ora', chi: { guarda: 'primo', memo: x => x.aperto ? 'guida' : null }, seg: x => x.modo === 'sfumatura' ? ['guarda'] : ['guarda', 'scegli'] },
    tetti: { chi: { inizio: null, segreto: 'ladroP', mossa: x => x.modo === 'squadra' ? G.tocca(x) ? null : 'guida' : G.tocca(x) ? 1 - x.ladroP : x.ladroP, testimone: null, accusa: x => x.modo === 'squadra' ? null : 1 - x.ladroP } },
    dogana: { chi: { passa: x => (x.n % 2 ? 1 - x.primo : x.primo), riempi: x => (x.n % 2 ? 1 - x.primo : x.primo), consegna: x => (x.n % 2 ? x.primo : 1 - x.primo), controlla: x => (x.n % 2 ? x.primo : 1 - x.primo), cpassa: x => (x.n % 2 ? 1 - x.primo : x.primo), cvedi: x => (x.n % 2 ? 1 - x.primo : x.primo), cindovina: x => (x.n % 2 ? x.primo : 1 - x.primo), cfatta: null }, attesa: { riempi: 'Sta preparando la valigia. Fai la faccia da doganiere.', controlla: 'Sta controllando la valigia: rispondi alle domande.', cvedi: 'Sta guardando che cosa c\'è in valigia.' } },
    maschera: { chi: { prologo: null, mie: x => x.guarda.i, turno: x => x.modo === 'doge' ? x.chi ? 'guida' : null : x.chi, risposta: x => x.modo === 'doge' ? x.m.i ? null : 'guida' : 1 - x.m.i, blocco: x => x.modo === 'doge' ? x.m.i ? 'guida' : null : x.m.i, sfida: x => x.svelato ? null : 'guida', perdi: x => x.modo === 'doge' ? x.m.perde ? 'guida' : null : x.m.perde, cambio: x => x.modo === 'doge' ? x.m.i ? 'guida' : null : x.m.i, finita: null }, seg: x => x.modo === 'doge' ? [] : ['mie', 'perdi', 'cambio'] },
    caso: { chi: { furto: null, leggi: 'chi', tavolo: null, accusa: x => x.modo === 'sfida' ? 1 - x.ladro : null, verdetto: x => x.esito ? null : 'guida', ruoli: 'ladro', segreto: 'ladro', prove: '!ladro', indaga: '!ladro', domande: '!ladro', rispondi: 'ladro', risposte: '!ladro', punti: null } },
    /* in compagnia, motore comune.js: quello che non ha un padrone lo tocca chiunque, come il telefono in mezzo al tavolo */
    lupo: { di: null, min: 4, chi: { passa: x => x.ord[x.i], carta: x => x.ord[x.i], azione: x => x.ord[x.i], voce: 'guida', caccia: 'cac' }, attesa: { carta: 'Occhi bassi e bocca chiusa: tra poco tocca a te.', azione: 'È notte fonda. Occhi bassi e bocca chiusa.' } },
    occhio: { di: null, min: 2, chi: { domanda: x => x.modo === 'noi' || x.modo === 'piumeno' ? x.q[x.n].chi : null, passa: x => x.modo === 'squadre' ? null : x.giro[x.i], stima: x => x.fase === 'vero' || x.fase === 'spara' ? x.q[x.n].chi : x.modo === 'squadre' ? 'guida' : x.giro[x.i], punta: x => x.modo === 'squadre' ? 'guida' : x.giro[x.i] }, seg: ['stima', 'punta'], attesa: { stima: 'Sta scrivendo il suo numero.', punta: 'Sta puntando.' } },
    passo: { di: null, min: 3, chi: { passa: 'k', ruolo: 'k' }, fermo: () => !!document.querySelector('#pagina .ferme') },
    avaria: { di: null, min: 5, chi: { passa: x => x.fase === 'ruoli' ? x.i : x.fase === 'radar' ? x.cap : x.mis[x.n].sq[x.i], ruolo: 'i', missione: 'cap', radar: 'cap', scelta: 'cap', leva: x => x.mis[x.n].sq[x.i] }, seg: ['ruolo', 'radar', 'leva'], attesa: { leva: 'È ai comandi della nave. Che cosa premerà?', radar: 'Sta controllando una persona col radar.' } },
    tinta: { di: null, min: 3, chi: { turno: x => x.ordine[x.n], scelta: x => x.ordine[x.n], gioca: x => x.fase === 'esito' ? null : x.fase === 'tenta' ? x.inf : x.squadre ? null : x.giro[x.i], secondo: x => x.ordine[x.n], passa: 'i', vedi: 'i' }, attesa: { scelta: 'Sta scegliendo la tinta. Preparatevi alla sua parola.' } },
    frasi: { di: null, min: 3, chi: { passa: x => x.coda[x.k], mano: x => x.coda[x.k], leggi: x => x.modo !== 'voto' ? x.nar : null, chi: 'nar' }, attesa: { mano: 'Sta scegliendo il suo finale.' } },
    falsario: { di: null, min: 3, chi: { passa: x => x.q[x.n].ord[x.i], ruolo: x => x.q[x.n].ord[x.i], gioca: x => { const q = x.q[x.n]; return q.ord[q.tratti.length % q.ord.length]; }, urna: x => x.q[x.n].ordv[x.i], voto: x => x.q[x.n].ordv[x.i] }, attesa: { voto: 'Sta votando in segreto.' } },
    gregge: { di: null, min: 4, chi: { salto: 'guida', passa: 'i', scrivi: 'i' }, seg: ['scrivi'], attesa: { scrivi: 'Sta scrivendo la sua risposta.' } },
    bottiglia: { di: null, min: 3, chi: { segreto: 'i', turno: x => x.ordine[x.n], passa: x => x.scr[x.i], scrivi: x => x.scr[x.i], controllo: x => altri(x, x.ordine[x.n]) }, seg: ['segreto', 'scrivi', 'controllo'], attesa: { scrivi: 'Sta scrivendo un indizio.', controllo: 'Stanno controllando gli indizi. Il naufrago non guarda!' } },
    dichiarare: { di: null, min: 3, chi: { passa: x => x.trav[x.i], valigia: x => x.trav[x.i], chiama: x => x.n % x.nomi.length, gioca: x => x.n % x.nomi.length }, attesa: { valigia: 'Sta facendo la valigia.' } },
    palio: { di: null, min: 2, chi: { gioca: 'chi' }, fermo: () => !!document.querySelector('#pagina .ferme') },
    dito: { di: null, min: 4, chi: { passa: 'ora', segreto: 'ora', conta: 'guida', passaDito: x => x.pre[0], dubbio: x => x.pre[0] }, seg: ['segreto'] },
    regalo: { di: null, min: 3, chi: { passa: x => x.fase === 'letterine' ? x.i : x.da, lettera: 'i', scegli: 'da', dici: 'da', pacco: x => x.pac.a }, attesa: { scegli: 'Sta incartando qualcosa di orribile.', dici: 'Sta decidendo a chi portare il pacco.' } },
    sogni: { di: null, min: 3, chi: { passa: x => x.coda[x.k], mano: x => x.coda[x.k], indizio: 'nar', voti: x => x.modo === 'squadre' ? null : x.vot[x.k] }, attesa: { mano: 'Sta scegliendo una carta.' } },
    alibi: { di: null, min: 3, chi: { accordo: x => x.coppie[x.n], gioca: x => altri(x, ...x.coppie[x.n]) }, seg: ['accordo', 'gioca'], attesa: { accordo: 'Si stanno mettendo d\'accordo sull\'alibi.', gioca: 'È l\'interrogatorio: le domande le fanno a voce. Rispondi senza tradirti.' } },
    dizionario: { di: null, min: 2, chi: { passa: x => (x.inizio + x.scritte.length) % x.nomi.length, scrivi: x => (x.inizio + x.scritte.length) % x.nomi.length }, attesa: { scrivi: 'Sta inventando una definizione.' } },
    moka: { di: null, min: 2, chi: { pronti: 'i', gira: 'i' }, seg: [] },
    telefono: { di: null, min: 3, chi: { passa: x => (x.primo + (x.inventa === 1 ? x.nomi.length - 1 : x.passi.length)) % x.nomi.length, inventa: x => (x.primo + x.nomi.length - 1) % x.nomi.length, disegna: x => (x.primo + x.passi.length) % x.nomi.length, scrivi: x => (x.primo + x.passi.length) % x.nomi.length }, attesa: { disegna: 'Sta disegnando. Non sbirciare: il bello arriva alla fine.', scrivi: 'Sta scrivendo che cosa ci vede.', inventa: 'Sta inventando la prima frase.' } },
    /* a squadre: il telefono della persona che fa indovinare guida, gli altri guardano */
    acqua: { di: null, min: 2, chi: { gioca: 'guida' }, sbircia: { gioca: 'Sono dell\'altra squadra: controllo' }, attesa: { gioca: 'Sta facendo indovinare una parola.' } },
    cappello: { di: null, min: 2, chi: { scrivi: 'guida', gioca: 'guida' }, attesa: { gioca: 'Sta facendo indovinare un biglietto.', scrivi: 'Sta scrivendo i suoi biglietti.' } },
    scarabocchio: { di: null, min: 2, chi: { passa: x => x.come === 'squadre' ? null : x.n % x.nomi.length, parola: x => x.come === 'squadre' ? 'guida' : x.n % x.nomi.length, disegna: x => x.come === 'squadre' ? 'guida' : x.n % x.nomi.length }, seg: ['parola'], attesa: { parola: 'Sta guardando che cosa disegnare.' } },
    incognito: { di: null, min: 2, chi: { mappa: 'guida' }, sbircia: { mappa: 'Sono l\'altro capo: guardo la mappa' }, attesa: { mappa: 'Il capo sta cercando un indizio.' } },
    achepiano: { di: 'k', chi: { ordina: null, viaggio: x => x.arrivato ? null : 'guida' }, zitto: (f, x) => f === 'viaggio' && !x.arrivato, attesa: { scrivi: 'Sta pensando alle idee per i suoi piani segreti.', mio: 'Sta scegliendo il suo piano.', tuo: 'Sta indovinando il tuo piano.' } },
    /* le carte (base.js): b = il motore, da = da quale schermata si parte, prep = altre schermate dove si sceglie, tocca = il tasto che premono tutti insieme */
    settebello: { b: { finita: x => x.fine || x.conto && x.contato }, da: 'home', seg: [], chi: { gioca: x => x.conto || x.fine ? null : x.s.t }, zitto: (f, x) => f === 'gioca' && x.modo === 'scopa' && !x.conto && x.s.ma.every(m => !m.length), prima: s => { s.lib.chi = 'due'; s.lib.visto = true; }, css: '.st-dentro .campo:has([data-k=chi]){display:none}.st-dentro .barra{translate:-24px;font-size:.86em}' },
    pinella: { b: { finita: x => !!x.m?.fine }, da: 'home', seg: [], libero: ['ordina', 'valori'], chi: { gioca: x => x.m.fine ? null : x.m.tu }, prima: s => { s.lib.visto = true; }, css: '.st-dentro :is([data-a=giorno],[data-a=scegli]:not([data-v=due])){display:none}' },
    gusto: { b: { finita: x => x.vinta >= 0, telefono: x => x && x.tu >= x.um }, gruppo: 1, min: 2, max: 6, seg: [], chi: { gioca: x => x.vinta >= 0 ? null : x.tu < x.um ? x.tu : 'guida' }, prima: (s, posti) => { const l = s.lib; l.visto = true; l.um = posti.length; l.bot = 0; l.nn = Array.from({ length: 6 }, (_, i) => (posti[i]?.n || '').slice(0, 10)); }, css: '.st-dentro :is([data-a=subito],.riga:has([data-k=um])){display:none}' },
    cucu: { b: { finita: x => !!x.fine, telefono: x => x?.fase === 'bot' }, gruppo: 1, min: 2, max: 8, seg: [], prep: ['scegli'], chi: { gioca: x => x.fine || ['scopri', 'scopri0', 'cucu'].includes(x.fase) ? null : x.fase === 'bot' ? 'guida' : x.fase === 'esito' ? x.ek : x.ord[x.t] }, prima: (s, posti) => { const l = s.lib; l.visto = true; l.um = posti.length; l.bs = l.um < 3 ? 1 : 0; l.gente = posti.map(p => p.n.slice(0, 10)); }, css: '.st-dentro :is([data-a=solo],[data-a=baite],.riga:has([data-a=um])){display:none}' },
    panettone: { b: { finita: x => !!(x.fatta || x.segnata || x.offerta), telefono: x => x?.gioco === 'set' && !x.fatta && x.pl[x.ord[x.k]]?.cpu }, gruppo: 1, min: 2, max: 8, da: 'home', seg: [], tocca: 'offro', chi: { tom: null, set: x => { if (x.fatta) return null; const i = x.ord[Math.min(x.k, x.ord.length - 1)]; return x.pl[i].cpu ? 'guida' : i; }, mer: x => x.offerta ? x.offerta[2] : null }, prima: (s, posti) => { const l = s.lib; l.visto = true; l.quanti = posti.length; l.par = false; l.nomi = Array.from({ length: 8 }, (_, i) => posti[i]?.n || ''); }, css: '.st-dentro :is(.seg:has([data-a=quanti]),p:has(+.seg [data-a=quanti])){display:none}.st-dentro .voci{display:grid!important;grid-template-columns:1fr!important}' + Array.from({ length: 8 }, (_, i) => `body.st-dentro[data-posto="${i}"] .voci button:not([data-v="${i}"]){display:none}`).join('') },
    allasbarra: { b: { finita: () => false }, gruppo: 1, min: 3, max: 10, da: 'banda', prep: ['banda'], seg: [], di: null, prima: s => { s.lib.visto = true; }, css: '.st-dentro :is([data-a=ruolo],[data-a=oggi],[data-a=metti],[data-a=togli]){display:none}' },

    // giochi con un motore diverso (proprio: dove disegnano)
    siepi: { di: 't', chi: { vince: null }, seg: [], comese: { pianta: 'turno' } },
    bugia: { di: 'da', chi: { racconto: '!da', indaga: '!da' }, seg: ['segreto'], ritardo: { svela: 1450 }, attesa: { segreto: 'Sta leggendo la domanda, e se deve dire la verità o una bugia.' } },
    parola: { di: 'da', seg: ['segreto'], attesa: { segreto: 'Sta leggendo di che cosa parlare e la parola da infilare.' } },
    lucine: { di: null, chi: { passa: 'chi', rispondi: 'chi', gara: 'guida', conta: 'guida', pegno: x => x.pegno ? null : x.perde }, seg: ['rispondi', 'gara'], salta: ['passa'], attesa: { rispondi: 'Sta rispondendo di nascosto.', gara: 'Questa si fa in due sullo stesso telefono: un pollice a testa.' } },
    gatto: { proprio: 'pagina', gruppo: 1, min: 3, max: 12, anche2: 'punti', di: null, seg: ['urna'], prima: (s, posti) => { s.lib.volti = posti.map((_, i) => s.lib.volti[i] ?? i % 12); },
      chi: { passa: 'i', urna: x => x.nomi.map((_, i) => i).filter(i => !x.fuori.includes(i))[x.voti.length] }, attesa: { urna: 'Sta votando di nascosto.' } },
    sintonia: { proprio: 'palco', gruppo: 1, min: 2, max: 12, di: null, seg: ['segreto'], chi: { passa: x => x.sq ? null : x.n % x.nomi.length, segreto: x => x.sq ? 'guida' : x.n % x.nomi.length, cerca: x => x.sq ? null : altri(x, x.n % x.nomi.length) }, attesa: { segreto: 'Sta guardando dove si nasconde la stazione.' } },
    nonsidice: { prima: (s, posti) => { if (Array.isArray(s.lib.soli)) s.lib.soli = posti.map(p => p.n); }, di: null, min: 2, chi: { conto: 'guida', gioca: 'guida' }, seg: ['gioca'], sbircia: { gioca: 'Sono dell\'altra squadra: controllo' }, attesa: { gioca: 'Sta facendo indovinare una parola.' } },

    /* gara: tutti la stessa partita, ognuno sul suo telefono. B è il motore dei giochi da soli, K quello dei quiz. Come si scrive una prova: in stanza.js, «la gara» */
    linea: { gara: [{ nome: 'Ora di punta', dice: 'Tre minuti: chi libera più reti?', via: ['tempo'], s: 'tempo', p: g => g.p, u: 'reti liberate' }, { nome: 'La stessa rete', dice: 'Vince chi la libera prima. Al terzo tamponamento si è fuori.', via: ['giorno'], t: 1, s: 'giorno', max: 600 }] },
    cuscino: { gara: [{ nome: 'Lo stesso quadro', dice: 'Vince chi sistema tutti i gatti per primo. Ogni aiuto costa 20 secondi.', via: ['giorno'], t: 1, s: 'giorno', pen: g => g.aiuti * 20, max: 900 }, { nome: 'Cinque minuti', dice: 'Stessi quadri per tutti: chi ne risolve di più?', via: ['corsa'], s: 'corsa', p: g => g.k, u: 'quadri risolti' }] },
    maioliche: { gara: [{ nome: 'Stessi pezzi', dice: 'I pezzi arrivano uguali a tutti: chi fa più punti in cinque minuti?', via: ['giorno'], s: 'giorno', p: g => g.punti, max: 300, u: 'punti' }] },
    ricamo: { gara: [{ nome: 'Lo stesso ricamo', dice: 'Vince chi lo finisce prima. Errori e aiuti costano secondi.', via: ['giorno'], t: 1, s: 'giorno', pen: g => g.err * 10 + g.ai * 20, max: 900 }] },
    spritz: { gara: [{ nome: 'Lo stesso bancone', dice: 'Vince chi mette in ordine i bicchieri per primo.', via: ['giorno'], t: 1, s: 'giorno', pen: g => g.ai * 20, max: 900 }] },
    nove: { gara: [{ nome: 'La stessa griglia', dice: 'Vince chi la completa per primo. Ogni errore costa 20 secondi, ogni aiuto 30.', via: ['giorno'], t: 1, s: 'giorno', p: g => g.w.filter((x, i) => x && x === g.sol[i]).length, u: 'caselle', pen: g => g.err * 20 + g.ai * 30, max: 1500 }] },
    fortuna: { gara: [{ nome: 'Lo stesso prato', dice: 'Vince chi lo ripulisce per primo.', via: ['giorno'], t: 1, s: 'giorno', max: 900 }] },
    fila: { gara: [{ nome: 'Ora di punta', dice: 'Stessi parcheggi, tempo che corre: chi ne libera di più?', via: ['corsa'], s: 'corsa', p: g => g.n, u: 'parcheggi liberati' }, { nome: 'Lo stesso ingorgo', dice: 'Vince chi esce per primo.', via: ['gio'], t: 1, s: 'gio', max: 600 }] },
    battelli: { gara: [{ nome: 'La stessa laguna', dice: 'Otto minuti: chi porta più passeggeri?', via: ['gio'], s: 'gio', p: () => __T.T.m.fatti, max: 480, u: 'passeggeri' }] },
    martorana: { gara: [{ nome: 'Due minuti', dice: 'Stesso vassoio per tutti: chi fa più punti?', via: ['due'], s: 'due', p: () => __T.T.v.punti, u: 'punti' }, { nome: 'Venticinque mosse', dice: 'Senza fretta: conta solo il punteggio.', via: ['gio'], s: 'gio', p: () => __T.T.v.punti, u: 'punti' }] },
    tascabile: { gara: [{ nome: 'Lo stesso giallo', dice: 'Vince chi accusa la persona giusta per primo.', via: ['giorno'], t: 1, s: 'giorno', pen: g => g.err * 30, max: 1500 }] },
    palazzo: { gara: [{ nome: 'Lo stesso palazzo', dice: 'Vince chi chiude il caso per primo. Ogni errore costa 20 secondi, ogni aiuto 30.', via: ['giorno'], t: 1, s: 'giorno', pen: g => g.err * 20 + g.aiuti * 30, max: 1500 }] },
    porta: { invito: (h, z) => z.querySelector('.stanze').before(h), gara: ['La cucina della nonna', 'Il vagone letto', 'Sportello unico, forse', 'La bottega degli orologi', 'La soffitta'].map((nome, i) => ({ nome, dice: 'Ognuno chiuso nella stessa stanza: chi esce per primo?', via: ['stanza', i], lib: { modo: 'calma' }, t: 1, s: 'calma', max: 1800 })) },
    torna: { gara: [{ nome: 'Frasi lampo', dice: 'Stesse frasi per tutti, tre errori e si è fuori.', via: ['lampi'], s: 'lampi', p: g => g.pt, u: 'punti' }, { nome: 'Sette frasi', dice: 'Poche e uguali per tutti: chi fa più punti?', via: ['giorno'], s: 'giorno', p: g => g.pt, u: 'punti' }] },
    testimone: { gara: [{ nome: 'Tre prove', dice: 'Una di ogni tipo, uguali per tutti.', via: ['giorno'], s: 'giorno', p: g => g.punti, u: 'punti' }, { nome: 'La deposizione', dice: 'Guarda la scena, poi rispondi.', via: ['solo', 'scene'], s: 'scene', p: g => g.punti, u: 'punti' }, { nome: 'Cos\'è cambiato', dice: 'Trova il dettaglio diverso.', via: ['solo', 'cambi'], s: 'cambi', p: g => g.punti, u: 'punti' }, { nome: 'Identikit', dice: 'Rifate la faccia che avete visto.', via: ['solo', 'facce'], s: 'facce', p: g => g.punti, u: 'punti' }] },
    lettere: { gara: [{ nome: 'La stessa lettera', dice: 'Vince chi la decifra per primo. Ogni macchia costa 15 secondi, ogni aiuto 30.', via: ['gio'], t: 1, s: 'gio', pen: g => (g.tot || 0) * 15 + (g.aiuti || 0) * 30, max: 1200 }] },
    pazienza: { gara: [{ nome: 'La stessa mano', dice: 'Dieci minuti: chi sistema più carte? A pari carte vince chi fa prima.', via: ['giorno'], s: g => g.x, vivo: 1, fine: g => g.vinta, p: g => MOT.basi(g.s), max: 600, u: 'carte a posto' }] },
    gomitoli: { gara: [{ nome: 'Due minuti', dice: 'Stessi gomitoli per tutti: chi fa più punti?', via: ['tempo'], s: 'tempo', p: g => g.pt, u: 'punti' }, { nome: 'Finché c\'è posto', dice: 'Stesso cestino, senza fretta: conta il punteggio.', via: ['giorno'], s: 'giorno', p: g => g.pt, u: 'punti' }] },
    vulcano: { gara: [{ nome: 'Due minuti', dice: 'Palle infinite: chi fa più punti?', via: ['tempo'], s: 'tempo', p: () => __V.e.pt, u: 'punti' }] },
    gallina: { gara: [{ nome: 'La stessa strada', dice: 'Una vita a testa: chi arriva più lontano?', via: ['giorno'], s: 'giorno', p: () => __G.G.punti, u: 'passi' }] },
    orto: { gara: [{ nome: 'La stessa notte', dice: 'Chi fa più punti prima dell\'alba?', via: ['giorno'], s: 'giorno', p: () => __O.N.punti, u: 'punti' }] },
    ghiaccio: { gara: [{ nome: 'Venti tiri', dice: 'Stessa banchisa per tutti: chi fa più punti?', via: ['giorno'], s: 'giorno', p: () => __T.C.punti, u: 'punti' }] },
    fette: { gara: [{ nome: 'Un minuto', dice: 'Chi affetta di più?', via: ['min'], s: 'min', p: () => __T.C[0].punti, u: 'punti' }, { nome: 'Il servizio', dice: 'Stessa roba per tutti, finché non si spreca troppo.', via: ['gio'], s: 'gio', p: () => __T.C[0].punti, u: 'punti' }] },
    pila: { gara: [{ nome: 'La torre più alta', dice: 'Stessi cartoni per tutti: chi arriva più in alto?', via: ['gio'], s: 'gio', p: () => __T.T.n, u: 'cartoni' }] },
    virtuale: { gara: [{ nome: 'La stessa giornata', dice: 'Stesse partite, stessi gettoni finti: chi ne ha di più alla fine?', via: ['gio'], s: 'gio', vivo: 1, p: g => g.p[0].cr, u: 'gettoni finti', pari: 1 }] },
    ruota: { gara: [{ nome: 'Quindici giri', dice: 'Stessa ruota, stessi gettoni finti: chi ne ha di più alla fine?', via: ['gio'], s: 'gio', vivo: 1, p: g => g.p[0].cr, u: 'gettoni finti', pari: 1 }] },
    gattolancio: { gara: [{ nome: 'Lo stesso castello', dice: 'Chi fa più punti con gli stessi gatti?', via: ['gio'], s: 'gio', p: () => __T.T.f?.punti, u: 'punti' }] },
    luminarie: { gara: [{ nome: 'La stessa piazza', dice: 'Dieci palline a testa: chi fa più punti?', via: ['gio'], s: 'gio', p: g => g.pt, u: 'punti' }] },
    briciole: { gara: [{ nome: 'La stessa casa', dice: 'Tre batterie a testa: chi fa più punti?', via: ['gio'], s: 'gio', p: () => __B.T.P?.punti, u: 'punti' }, { nome: 'Al buio', dice: 'È saltata la luce. Chi resiste di più?', via: ['buio'], s: 'buio', p: () => __B.T.P?.punti, u: 'punti' }] },
    trasloco: { gara: [{ nome: 'Tre minuti', dice: 'Stessi mobili per tutti: chi fa più punti?', via: ['gio'], s: 'gio', p: () => __T.T.G.punti, u: 'punti' }] },
    tovaglia: { gara: [{ nome: 'La stessa tovaglia', dice: 'Chi resiste a più ondate?', via: ['giorno'], s: 'giorno', p: () => __T.P?.n, max: 720, u: 'ondate' }] },
    sbanca: { gara: [{ nome: 'La stessa sagra', dice: 'Dieci minuti con le stesse carte: chi arriva più avanti?', via: ['giorno'], s: 'giorno', p: g => (Math.min(g.sera, 99) - 1) * 3 + g.tav, max: 600, u: 'tavoli vinti' }] },
    scala: { gara: [{ nome: 'La stessa scala', dice: 'Dieci minuti: chi sale più piani?', via: ['delgio'], s: 'sal', p: g => g.piano, max: 600, u: 'piani' }] },
    pastina: { gara: [{ nome: 'La stessa parola', dice: 'Vince chi la trova con meno tentativi. A pari tentativi, chi fa prima.', via: ['gioca', 'gio'], s: 'gio', vivo: 1, meno: 1, p: g => g.t.length, ok: g => g.v, u: 'tentativi' }, { nome: 'A catena', dice: 'Una parola dopo l\'altra, finché ce la fai.', via: ['gioca', 'cat'], s: 'cat', p: g => g.cat, max: 480, u: 'parole trovate' }] },
    centra: { gara: [{ nome: 'L\'intruso', dice: 'Un minuto: chi ne trova di più?', via: ['intruso'], s: 'intr', p: g => g.p, u: 'intrusi' }, { nome: 'Lo stesso frigo', dice: 'Vince chi fa i quattro gruppi per primo. Ogni errore costa 15 secondi.', via: ['gio'], t: 1, s: 'gio', pen: g => g.err * 15 + (g.aiuto >= 0 ? 30 : 0), max: 600 }] },
    /* calcio */
    undici: { gara: [{ nome: 'A memoria', dice: 'Tre minuti, stessa squadra: chi dice più nomi?', via: ['caso'], lib: { modo: 'memoria' }, s: 'memoria', p: g => g.e.filter(e => e.s === 1).length, u: 'nomi su 11' }, { nome: 'Lettera per lettera', dice: 'La stessa formazione: chi trova più nomi? A pari nomi vince chi fa prima.', via: ['giorno'], s: 'lettere', p: g => g.e.filter(e => e.s === 1).length, max: 900, u: 'nomi su 11' }] },
    arrivi: { gara: [{ nome: 'Ultima chiamata', dice: 'Novanta secondi: di chi è questa carriera?', via: ['sprint'], s: 'sprint', p: g => g.n, u: 'indovinati' }, { nome: 'La stessa carriera', dice: 'Prima indovini, più punti fai.', via: ['giorno'], s: 'giorno', u: 'punti' }] },
    chie: { gara: [{ nome: 'Ti ricordi di lui?', dice: 'Dieci domande uguali per tutti.', via: ['ricordi'], s: 'ricordi', p: g => g.es.reduce((a, x) => a + x, 0), u: 'giuste su 10' }, { nome: 'Lo stesso mistero', dice: 'Vince chi lo trova con meno nomi.', via: ['giorno'], s: 'giorno', vivo: 1, meno: 1, p: g => g.pr.length, ok: g => g.ok, u: 'nomi provati' }] },
    incroci: { gara: [{ nome: 'La stessa porta', dice: 'Nove tiri, nove riquadri: chi ne riempie di più?', via: ['giorno'], s: 'giorno', p: g => g.c.filter(Boolean).length, max: 600, u: 'riquadri' }] },
    spogliatoio: { gara: [{ nome: 'Quattro spogliatoi', dice: 'Vince chi rimette a posto i sedici nomi per primo.', via: ['quattro'], t: 1, s: 'quattro', max: 600 }, { nome: 'Mai insieme?', dice: 'Hanno mai giocato insieme? Tre errori e si è fuori.', via: ['mai'], s: 'mai', p: g => g.tot, vivo: 1, u: 'giuste' }, { nome: 'Lo stesso armadietto', dice: 'Prima indovini, più punti fai.', via: ['giorno'], s: 'giorno', u: 'punti' }] },
    ragnatele: { gara: [{ nome: 'Sette domande', dice: 'Più il nome è dimenticato, più punti vale.', via: ['gioca', 'partita'], s: 'partita', p: g => g.p, u: 'punti' }, { nome: 'Sfonda la rete', dice: 'Una domanda, tanti nomi, un minuto.', via: ['gioca', 'sfonda'], s: 'sfonda', p: g => g.p, u: 'punti' }] },
    /* parole e misure */
    vadoafondo: { gara: [{ nome: 'Immersione', dice: 'Sette domande uguali: più la risposta è rara, più si scende.', via: ['gioca', 'sette'], s: 'sette', p: g => g.prof, u: 'metri' }, { nome: 'Senza fondo', dice: 'Una bombola sola: chi arriva più giù?', via: ['gioca', 'fondo'], s: 'fondo', p: g => g.prof, u: 'metri' }] },
    sumisura: { gara: [{ nome: 'Cinque prove', dice: 'Allarga o stringi finché è a misura.', via: ['gioca', 'prove'], s: 'prove', p: g => g.p, u: 'punti' }, { nome: 'Un minuto', dice: 'Qual è più grande? Al volo.', via: ['gioca', 'minuto'], s: 'minuto', p: g => g.p, u: 'punti' }, { nome: 'In fila', dice: 'Dal più piccolo al più grande.', via: ['gioca', 'fila'], s: 'fila', p: g => g.p, u: 'punti' }, { nome: 'Quante volte', dice: 'Quante giraffe fanno una torre?', via: ['gioca', 'volte'], s: 'volte', p: g => g.p, u: 'punti' }] },
    /* storia e geografia */
    ...Object.fromEntries(Object.entries({
      primadopo: [['Con l\'anno', 'Prima o dopo? Tre errori e si è fuori.', { modo: 'anno' }], ['Fatto contro fatto', 'Quale è successo prima? Tre errori e si è fuori.', { modo: 'fatto' }]],
      cheanno: [['Dal Novecento a oggi', 'Dieci fatti: chi va più vicino all\'anno giusto?', { modo: 'recenti' }], ['Dal 1492 a oggi', 'Dieci fatti, anche antichi.', { modo: 'tutti' }]],
      incrociati: [['Vivi insieme?', 'Le due vite si sono incrociate? Tre errori e si è fuori.', { modo: 'vivi' }], ['Chi è nato prima?', 'Tre errori e si è fuori.', { modo: 'nato' }]],
      dovesta: [['Italia', 'Dieci luoghi: chi li mette più vicino?', { modo: 'I' }], ['Europa', 'Dieci luoghi: chi li mette più vicino?', { modo: 'E' }], ['Mondo', 'Dieci luoghi: chi li mette più vicino?', { modo: 'M' }]],
      chepaese: [['Un po\' di tutto', 'Sagome, bandiere e capitali. Tre errori e si è fuori.', { modo: 'misto' }], ['Bandiere', 'Di chi è questa bandiera? Tre errori e si è fuori.', { modo: 'bandiere' }], ['Capitali', 'Di quale Paese? Tre errori e si è fuori.', { modo: 'capitali' }], ['Sagome', 'Si riconosce dalla forma. Tre errori e si è fuori.', { modo: 'sagome' }]],
      piugrande: [['Tutti e due', 'Superficie e abitanti. Tre errori e si è fuori.', { modo: 'misto' }], ['Superficie', 'Chi occupa più terra? Tre errori e si è fuori.', { modo: 'area' }], ['Abitanti', 'Dove vivono più persone? Tre errori e si è fuori.', { modo: 'gente' }]]
    }).map(([a, l]) => [a, { gara: l.map(([nome, dice, lib]) => ({ nome, dice, lib: { ...lib, come: 'solo', livello: 'crescente' }, via: ['via'], p: x => x.p[0], fine: () => K.S.f === 'fine', max: 600, u: /anno|dovesta/.test(a) ? 'punti' : 'risposte giuste' })) }])),
    /* sport: G, S, menu() e il resto sono quelli del gioco. Chi gioca è uno solo per telefono, e tutti partono alla pari */
    ...(() => {
      const uno = () => { let n = ''; try { n = JSON.parse(localStorage.getItem('stanza-nome')) || ''; } catch {} S.lib.gioc = [{ ...(S.lib.gioc?.[0] || { c: 0 }), nome: String(n).slice(0, 12) }]; }, base = { stato: () => G, casa: () => menu() }, velo = () => !document.querySelector('#velo').hidden, chiusa = () => G?.fase === 'fine', som = l => l.reduce((a, x) => a + x, 0);
      // lo stesso campo su tutti i telefoni: come si legge e si rimette la posizione, chi tira, chi vince
      const REF = 'b$', num = b => b && ['x', 'z'].every(k => Number.isFinite(b[k])), chiudiRif = (o, L) => JSON.parse(JSON.stringify(o, (k, x) => { const i = x && typeof x === 'object' ? L.indexOf(x) : -1; return i < 0 ? x : { [REF]: i }; })), apriRif = (o, L) => { if (!o || typeof o !== 'object') return o; if (REF in o) return L[o[REF]]; for (const k in o) o[k] = apriRif(o[k], L); return o; };
      const pezzi = (s, giu) => JSON.stringify([s.o?.map(({ x, z, ...o }) => o), s.px, s.alt, s.fango, s.neve, s.vento, s.rag, s.piega]);
      const terreno = x => ({ ogg: () => Gara, tira: 'lancia', fine: 'finito', chi: () => Gara.chiTira(), pronto: v => v ? (G.fase = 'mira') : G?.fase === 'mira', corre: () => G?.fase === 'corre', fermo: () => { G.fase = 'attesa'; }, finita: () => G?.fase === 'fine', punti: i => G.punti[G.sq ? i % 2 : i], vince: i => G.sq ? i % 2 === G.v : i === G.v,
        stato: () => ({ G: chiudiRif(G, SS.c), SS: JSON.parse(JSON.stringify(SS)) }), buono: d => !!d.G && d.G.id === G.id && !!d.SS && Array.isArray(d.SS.c) && d.SS.c.length < 60 && d.SS.c.every(num) && Array.isArray(d.SS.o) && d.SS.o.length < 30,
        metti(d) { d = JSON.parse(JSON.stringify(d)); const v = SS, c = v.c, n = d.SS, rifai = pezzi(v) !== pezzi(n) || c.length > n.c.length || c.some((b, i) => b.k !== n.c[i].k || b.t !== n.c[i].t || b.r !== n.c[i].r || b.giu && !n.c[i].giu); const nuovo = v.c.length < n.c.length; SS = n; G = { ...G, ...apriRif(d.G, n.c), vista: G.vista }; tiro = null; if (rifai) x.monta(); G.fase = d.G.fase; if (G.fase !== 'fine') x.vista?.(nuovo || rifai); posa(SS, 0); hud(); },
        mira: () => tiro && { ...tiro, ...x.altro?.() }, miraMetti: q => { if (!q) return tiro = null; const { gira, tipo, ...t } = q; if (gira !== undefined) { G.gira = gira; } if (tipo) G.tipo = tipo; if (gira !== undefined || tipo) hud(); if ('i' in t && !SS.c[t.i]) return; tiro = { ...t, ...(tipo && { tipo }), ia: 1 }; }, ...x });
      const inCampo = L => L.map(([id, nome, dice, posti]) => ({ nome, dice, posti, campo: 1, via: () => (typeof Sala !== 'undefined' && typeof Gara === 'undefined' ? Sala : Gara).avvia(id) }));
      return {
        tappi: { ...base, terreno: terreno({ monta: () => { monta(SS, k => Gara.colS(k), k => Gara.sim(k)); for (const o of gC) o.y = 0; }, punti: i => G.id === 'giu' ? SS.c.filter(b => b.k === i && !b.giu).length : G.punti[G.sq ? i % 2 : i] }), gara: inCampo([['partita', 'Partita', 'In due o a squadre, chi arriva a 3.'], ['supplente', 'C\'è il supplente', 'Ogni due tiri ne succede una.'], ['giu', 'Giù dal quaderno', 'Butta giù i tappi degli altri.'], ['rigori', 'Rigori', 'Cinque tiri a testa, la gomma para.']]) },
        bocce: { ...base, terreno: terreno({ monta: () => { monta(SS, k => Gara.colI(k)); tendi(SS, null); }, vista: n => { if (n || G.vista !== 'mira') Gara.cam('mira'); }, altro: () => ({ tipo: G.tipo }) }), gara: inCampo([['partita', 'Partita', 'In due o a squadre, a 7 punti.'], ['tutti', 'Ognuno per sé', 'Due bocce a testa, cinque giri.'], ['matto', 'Campo matto', 'Galline, dossi, bocce quadrate.'], ['bocciata', 'Bocciata', 'Colpisci quella giusta al volo.']]) },
        curling: { ...base, terreno: terreno({ monta: () => { monta(SS, k => Gara.colI(k)); tendi(SS, null); anello(null); }, vista: n => { if (n || G.vista !== 'mira') Gara.cam('mira'); }, altro: () => ({ gira: G.gira }), scopino: () => Gara.spazzino(), scopo: dt => { const d = dita_[0]; return { f: d.f, x: d.x }; }, scopa: q => { dita_[0].f = Math.max(0, Math.min(1, q.f)); dita_[0].x = Math.max(-.5, Math.min(.5, q.x)); dita_[0].tiene = { f: dita_[0].f, t: Date.now() }; }, prima: dt => { const d = dita_[0], t = d.tiene; if (t && Date.now() - t.t < 400) d.acc = t.f * Math.max(dt, .001) * Math.max(320, Math.min(P3.w, 560)) * 2.1; } }), gara: inCampo([['partita', 'Partita', 'In due o a squadre, tre mani.'], ['tutti', 'Ognuno per sé', 'Due pietre a testa, tre mani.'], ['matto', 'Pista matta', 'Pinguini e bufera.']]) },
        gesso: { ...base, terreno: { ogg: () => Sala, tira: 'tira', fine: 'giudica', chi: () => G.turno, pronto: v => v ? (G.fase = 'mira') : G?.fase === 'mira', corre: () => ['colpo', 'corre'].includes(G?.fase) || !!G?.via, fermo: () => { G.fase = 'attesa'; }, finita: () => G?.fase === 'fine', punti: i => G.id === 'tue' ? Fi.bilie.filter(b => b.viva && b.n === 30 + i).length : G.id === 'otto' ? G.gruppo[i] ? 7 - Sala.resto(i).length : 0 : G.id === 'nove' ? G.st[i].imb : G.punti[i], vince: i => i === G.v,
          stato: () => ({ G: chiudiRif({ ...G, sc: null, via: null }, Fi.bilie), B: JSON.parse(JSON.stringify(Fi.bilie.map(({ m, q, tg, ...b }) => b))), P: Fi.birilli.map(({ x, z, rosso, su }) => ({ x, z, rosso, su })) }), buono: d => !!d.G && d.G.id === G.id && Array.isArray(d.B) && d.B.length < 30 && d.B.every(num) && Array.isArray(d.P) && d.P.length < 12,
          metti(d) { d = JSON.parse(JSON.stringify(d)); let rifai = d.B.length !== Fi.bilie.length || d.B.some((b, i) => b.n !== Fi.bilie[i].n); if (rifai) Fi.bilie = d.B.map(b => ({ ...b, q: new THREE.Quaternion() })); else d.B.forEach((b, i) => { const o = Fi.bilie[i], era = o.viva; Object.assign(o, b); if (b.viva && !era) { o.tg = 0; o.giu = null; } }); d.P.forEach((p, i) => { const o = Fi.birilli[i]; if (o) { o.su = p.su; if (p.su && o.m) o.m.position.y = .5; } }); G = { ...G, ...apriRif(d.G, Fi.bilie), vista: G.vista, via: null, sc: null }; if (rifai) vestiBilie(); G.fase = d.G.fase; hud(); if (G.fase === 'mira') inquadraMira(); },
          mira: () => { const b = Sala.battente(); return { a: G.a, f: G.f, ex: G.eff[0], ey: G.eff[1], x: b.x, z: b.z }; }, miraMetti: q => { if (!q) return; const b = Sala.battente(); G.a = q.a; G.f = q.f; G.eff = [q.ex, q.ey]; if (G.mano) { b.x = q.x; b.z = q.z; } } },
          gara: inCampo([['otto', 'Palla otto', 'In due: piene o rigate, poi la nera.', 2], ['birilli', 'Cinque birilli', 'In due, all\'italiana, a trenta punti.', 2], ['nove', 'Palla nove', 'Sempre la più bassa, vince la nove.'], ['tue', 'Salva le tue', 'Imbuca le bilie degli altri.']]) },
        goat: { ...base, gara: [{ nome: 'Punizioni', dice: 'Aggira la barriera. Tre errori e si è fuori.', via: () => { S.lib.diff = 1; inizia('punizioni'); }, p: g => g.punti, fine: g => g.vite <= 0 && velo(), u: 'punti' }, { nome: 'Bersagli', dice: 'Quarantacinque secondi di mira.', via: () => inizia('bersagli'), p: g => g.punti, fine: g => g.chiuso && velo(), u: 'punti' }, { nome: 'Saracinesca', dice: 'Solo parate, sempre più difficili. Tre gol e si è fuori.', via: () => { S.lib.diff = 1; inizia('muro'); }, p: g => g.parate, fine: g => g.vite <= 0 && velo(), u: 'parate' }] },
        rete: { ...base, gara: [{ nome: 'Gara da tre', dice: 'Cinque carrelli, quarantacinque secondi.', via: () => { S.lib.liv = {}; parti('gara'); }, p: () => M_.punti, fine: () => M_.esiti?.length > 0, u: 'punti' }, { nome: 'Passo indietro', dice: 'Ogni canestro ti allontana. Tre errori e si è fuori.', via: () => { S.lib.liv = {}; parti('fila'); }, p: () => M_.punti, fine: () => M_.vite <= 0, u: 'punti' }] },
        palleggi: { ...base, gara: [{ nome: 'Un minuto', dice: 'Sessanta secondi: chi fa più punti?', via: () => { MOD.minuto.sa = () => true; parti('minuto'); }, p: () => M_.pt.p, fine: () => M_.t <= 0 && velo(), u: 'punti' }, { nome: 'Senza fine', dice: 'Un pallone solo, finché non cade.', via: () => parti('infinito'), p: () => M_.pt.p, fine: velo, u: 'punti' }] },
        minigolf: { ...base, gara: GIRI_.map(([id, nome, dice]) => ({ nome, dice, via: () => { uno(); Gioco.inizia('classico', id); }, meno: 1, p: g => som(g.colpi[0]) + (g.P?.[0]?.fine === false ? g.P[0].colpi : 0), fine: g => g.colpi[0].length >= g.buche.length && velo(), u: 'colpi' })) },
        bowling: { ...base, gara: [['partita', 'Partita', 'Strike e spare, come al bowling vero.'], ['matti', 'Turni matti', 'Ghiaccio, vento, bocce giganti: uguali per tutti.'], ['valanga', 'Valanga', 'Ventotto birilli, tre bocce.']].map(([id, nome, dice]) => ({ nome, dice, via: () => { uno(); Pista.avvia(id); }, p: g => g.punti[0], fine: chiusa, u: 'punti' })) },
        freccette: { ...base, gara: [{ nome: '301', dice: 'Si scende a zero preciso: vince chi usa meno freccette.', via: () => { uno(); S.lib.da = 301; Gara.avvia('trecento'); }, meno: 1, p: g => g.tiri[0], fine: chiusa, u: 'freccette' }, { nome: 'Giro d\'orologio', dice: 'Dall\'uno al venti, in fila: vince chi usa meno freccette.', via: () => { uno(); Gara.avvia('orologio'); }, meno: 1, p: g => g.tiri[0], fine: chiusa, u: 'freccette' }, { nome: 'Dimezza', dice: 'Sbagli il bersaglio, perdi metà dei punti.', via: () => { uno(); Gara.avvia('dimezza'); }, p: g => g.punti[0], fine: chiusa, u: 'punti' }] }
      };
    })(),
  };
})();
if (typeof module !== 'undefined') module.exports = GIOCHI;

// Giocare da più telefoni: uno apre una stanza, gli altri entrano col codice o inquadrando il QR.
// Il gioco resta quello di sempre. Il suo stato (S) viaggia tra i telefoni: un telefono alla volta «guida» (l'ultimo che ha toccato
// una schermata che è sua) e fa andare avanti la partita, gli altri la ridisegnano. Di chi è ogni schermata lo dice GIOCHI (giochi.js).
const STANZA = self.STANZA_ = (() => {
  const APP = location.pathname.match(/\/app\/([^/]+)\//)?.[1] || self.APP_PROVA, G = GIOCHI[APP]; if (!G) return null; const GARA = G.gara;
  const inB = !!G.b, inK = !GARA && !inB && typeof K !== 'undefined' && !!K?.avvia, palco = !inK && !inB && !G.proprio && !document.querySelector('#carta') || G.proprio === 'palco', aPagina = inK || inB || G.proprio === 'pagina', $1 = s => document.querySelector(s), copia = o => o == null ? null : JSON.parse(JSON.stringify(o)), pulito = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const mem = { leggi: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, scrivi: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const LETTERE = 'ACDEFGHJKLMNPRTUVXYZ', LUNGO = 8, VIVO = 9500, COPPIA = !inK && !G.gruppo && !GARA, MAX = COPPIA ? 2 : G.max || 12;
  // il motore del gioco: parti.js e nucleo.js hanno S, disegna, salva e vai in vista; comune.js passa da K
  const FINTO = { f: 'home', g: null, lib: { nomi: [] } }; // in gara lo stato del gioco non viaggia: ognuno ha il suo
  const M = GARA ? { S: FINTO, disegna() {}, segreti: () => ({}) } : inK ? { get S() { return K.S; }, set S(x) { K.S = x; }, get C() { return K.C; }, disegna: c => K.disegna(c), segreti: () => K.C.segreti || {} } : inB ? { get S() { return B.S; }, set S(x) { B.S = x; }, disegna: c => disegnaB(c), segreti: () => ({}) } : G.proprio ? { get S() { return MOTORE_.S; }, set S(x) { MOTORE_.S = x; }, disegna: c => MOTORE_.disegna(c), segreti: () => ({}) } : { get S() { return S; }, set S(x) { S = x; }, get C() { return C; }, disegna: c => disegna(c), segreti: () => C.copri || {} };

  let filo = null, codice = '', io = '', R = null, gente = new Map(), visto = '', battito, invio = 0, ultimo = 0, applica = false, mandato = '', fase = '', nomiMiei = [], errore = '', attesaDa = 0, prima = null, daSolo = false, mio = null;
  const dentro = () => !!R?.via, sonoCapo = () => R?.capo === io, miei = () => R.posti.flatMap((p, i) => p.t === io ? [i] : []), acceso = t => t === io || Date.now() - (gente.get(t)?.t || 0) < VIVO;
  const mostrato = (c = codice) => c.slice(0, 4) + ' ' + c.slice(4);
  /* quello che arriva da un altro telefono finisce nella pagina: passano solo i testi e i pochi segni che usano i giochi (grassetto e simili, senza attributi) */
  const testoPulito = t => t.replace(/<(?!\/?(?:b|em|i|small|strong|br|span)>)/gi, '‹').replace(/\b(on[a-z]+)\s*=/gi, '$1 ').replace(/javascript\s*:/gi, '');
  function netto(o, k = 0) {
    if (k > 40) return null; if (typeof o === 'string') { if (/^\s*[[{]/.test(o)) try { return JSON.stringify(netto(JSON.parse(o), k + 1)); } catch {} return testoPulito(o); }
    if (Array.isArray(o)) return o.map(x => netto(x, k + 1)); if (!o || typeof o !== 'object') return o;
    const n = {}; for (const c of Object.keys(o)) if (c !== '__proto__') n[testoPulito(c)] = netto(o[c], k + 1); return n;
  }
  const nomeOk = n => typeof n === 'string' && !!n.trim() && n.length <= 14;
  function buono(m) { // il messaggio ha la forma giusta?
    if (!m || typeof m !== 'object') return false; if (m.k === 'd') return true; if (m.k === 't') return (!!G.meta || !!G.tocca) && typeof m.id === 'string' && Number.isInteger(m.i) && m.i >= 0 && ['click', 'pointerdown'].includes(m.e) && Number.isFinite(m.v); if (m.k === 'c') return !!GARA && typeof m.id === 'string' && ['stato', 'tiro', 'mira', 'grido', 'scopa'].includes(m.q) && Number.isInteger(m.g) && Number.isFinite(m.n) && !!m.d && typeof m.d === 'object'; if (m.k === 'e' || m.k === 'b') return typeof m.id === 'string' && Array.isArray(m.n) && m.n.length <= 12 && m.n.every(nomeOk) && (m.g == null || ['g', 'p', 't', 'f'].every(k => Number.isFinite(m.g[k])) && (m.g.c === undefined || Number.isFinite(m.g.c)));
    const r = m.R; return m.k === 's' && !!r && Object.hasOwn(GIOCHI, r.app) && Number.isFinite(r.v) && typeof r.da === 'string' && typeof r.capo === 'string' && typeof r.l === 'string' && Array.isArray(r.posti) && r.posti.length <= 12 && r.posti.every(p => p && nomeOk(p.n) && nomeOk(p.o) && typeof p.t === 'string') && (r.f === undefined || typeof r.f === 'string' && /^\w+$/.test(r.f)) && (!r.gara || ['m', 's', 'g'].every(k => Number.isInteger(r.gara[k]) && r.gara[k] >= 0) && !!r.gara.v && Object.values(r.gara.v).every(Number.isFinite) && (!r.gara.c || Array.isArray(r.gara.c) && r.gara.c.length <= 12 && r.gara.c.every(p => p && nomeOk(p.n) && typeof p.t === 'string'))) && (r.app !== APP || !GARA || !!r.gara && r.gara.m < GARA.length);
  }
  const nuovo = (a, b) => a.v > b.v || (a.v === b.v && a.da < b.da);
  function guida() { if (R.da === io) return true; if (acceso(R.da)) return false; const v = R.posti.map(p => p.t).filter(t => t !== R.da && acceso(t)); return v[0] === io; } // se chi guida sparisce, prende il posto il primo che c'è

  /* di chi è la schermata: numeri dei posti, oppure null = di tutti */
  const AVANTI = new Set(['fine', 'conto', 'esito', 'svela', 'mostra', 'confronto', 'manche', 'verdetto', 'arrivo']), CAPO = new Set(['home', 'prep', 'premi', ...(G.prep || [])]);
  const legge = (r, x) => { if (r === 'guida') return R.posti.flatMap((p, i) => p.t === R.da ? [i] : []); if (typeof r === 'function') return legge(r(x), x); const v = typeof r === 'string' ? r[0] === '!' ? 1 - x[r.slice(1)] : x[r] : r; return v == null || v === -1 || (Array.isArray(v) && !v.length) ? null : [].concat(v); };
  function padroni() { const s = M.S, f = s.f, x = s.g; if (CAPO.has(f) || !x) return [Math.max(0, R.posti.findIndex(p => p.t === R.capo))]; if (f === 'apri' && x.apre) return x.apre.i == null ? null : [x.apre.i]; try { if (G.chi && f in G.chi) return legge(G.chi[f], x); if (AVANTI.has(f)) return null; return legge('di' in G ? G.di : 'di', x); } catch (e) { console.error(e); return null; } }
  const mia = () => { const p = padroni(); return !p || p.some(i => R.posti[i]?.t === io); };
  const segreta = () => { const f = M.S.f; return CAPO.has(f) || (G.seg ? (typeof G.seg === 'function' ? G.seg(M.S.g) : G.seg).includes(f) : f in M.segreti() && M.segreti()[f] !== undefined) || !!G.anche?.includes(f); };
  const nomePosto = i => R.posti[i]?.n || '', elenco = l => l.length < 2 ? l[0] || '' : l.slice(0, -1).join(', ') + ' e ' + l.at(-1), aNome = n => (/^a/i.test(n) ? 'ad ' : 'a ') + n;

  /* mandare e ricevere */
  function manda() {
    invio = 0; if (!R || !filo) return; if (GARA) { R.v++; R.da = io; ultimo = Date.now(); filo.manda({ k: 's', R }); return ricorda(); } const s = M.S; if (R.via && G.zitto && R.f === s.f && s.g && G.zitto(s.f, s.g)) return;
    if (R.via) { const l = JSON.stringify(s.lib), g = JSON.stringify([s.f, s.g, inerte(), G.anche2 ? s[G.anche2] : 0]); if (l + g === mandato) return; if (l !== R.l) { R.l = l; R.lv = (R.lv || 0) + 1; } mandato = l + g; R.f = s.f; R.g = copia(s.g); R.in = inerte(); if (G.anche2) R.p = copia(s[G.anche2]); }
    R.v++; R.da = io; ultimo = Date.now(); filo.manda({ k: 's', R }); ricorda();
  }
  const inerte = () => { try { if (G.fermo) return !!G.fermo(); if (self.STANZA_GESTI?.occ) return true; } catch {} return inerte_(); };
  const occupa = x => { try { if (self.STANZA_GESTI) STANZA_GESTI.occ = x; } catch {} const c = $1('#carta'); if (c && !aPagina) c.inert = false; }; // chi guarda non fa partire niente da solo
  const inerte_ = () => aPagina || palco ? false : !!$1('#carta')?.inert && !$1('#prep')?.offsetParent;
  const presto = () => { if (!invio) invio = setTimeout(manda, Math.max(0, 110 - (Date.now() - ultimo))); };
  const ricorda = () => mem.scrivi('stanza', { codice, io, app: APP, nomi: nomiMiei, t: Date.now(), R, mio });
  const batti = () => { if (filo && R !== undefined) filo.manda({ k: 'b', id: io, n: nomiMiei, a: APP, z: filo.stringe, v: R?.v || 0, da: R?.da || '', ...(mio && { g: mio }) }); pannello(true); };
  function arriva(m) {
    if (!buono(m)) return; m = netto(m); if (m.k === 'c') return dalCampo(m); if (m.k === 't') return tocco(m);
    if (m.k === 'b') { // battito: chi c'è, e a che punto è
      const nuova = !gente.has(m.id), era = gente.get(m.id) && acceso(m.id); gente.set(m.id, { t: Date.now(), n: m.n, g: m.g }); if (m.z === false) filo.soloLarghi(); if (nuova) batti(); if (giro && prova().campo) ripeti(m);
      if (R) { if (sonoCapo()) siede(m); if (m.v < R.v && (guida() || sonoCapo()) && Date.now() - ultimo > 500) { ultimo = Date.now(); filo.manda({ k: 's', R }); } else if (m.v > R.v) filo.manda({ k: 'd' }); }
      if (!era) { pannello(true); dopo(); } return; }
    if (m.k === 'd') { if (R && guida() && Date.now() - ultimo > 250) { ultimo = Date.now(); filo.manda({ k: 's', R }); } return; }
    if (m.k === 'e') { gente.delete(m.id); if (R && sonoCapo() && (!R.via || GARA)) { R.posti = R.posti.filter(p => p.t !== m.id); manda(); } pannello(true); if (dentro() || GARA) { avviso(`${elenco((m.n || []).map(pulito))} è uscito dalla stanza`.replace('è uscito dalla', 'non è più nella')); dopo(); } return; }
    if (m.k !== 's' || (R && !nuovo(m.R, R))) return;
    if (m.R.app !== APP) { mem.scrivi('stanza', null); try { sessionStorage.removeItem('stanza'); } catch {} location.href = '../' + m.R.app + '/?stanza=' + codice; return; }
    const cera = dentro(); clearTimeout(invio); invio = 0; R = m.R; gente.set(R.da, { ...gente.get(R.da), t: Date.now() }); ricorda();
    if (!R.posti.some(p => p.t === io)) { if (fase !== 'fuori') { fase = R.via && !GARA ? 'fuori' : 'sala'; pannello(); } if (!R.via || GARA) batti(); return; }
    if (!R.via) { fermaGara(); fase = 'sala'; pannello(); return; } if (GARA) return parti();
    if (fase) { fase = ''; pannello(); } mostra(!cera);
  }
  function siede(m) { // chi tiene la stanza dà i posti
    const suoi = R.posti.filter(p => p.t === m.id); if (R.via && !GARA) { if (suoi.length) return; let k = 0; for (const n of m.n || []) { const p = R.posti.find(p => p.n.toLowerCase() === n.toLowerCase() && !acceso(p.t)); if (p) { p.t = m.id; k++; } } if (k) { mandato = ''; if (guida()) manda(); else { R.v++; R.da = io; manda(); } } return; }
    if (JSON.stringify(suoi.map(p => p.o)) === JSON.stringify(m.n)) return; const altri = R.posti.filter(p => p.t !== m.id), liberi = MAX - altri.length; if (liberi <= 0) return;
    const i = R.posti.findIndex(p => p.t === m.id), nuovi = m.n.slice(0, COPPIA || GARA || inB ? 1 : liberi).map(n => ({ n, o: n, t: m.id })); if (i < 0 || nuovi.length !== suoi.length) R.posti = [...altri, ...nuovi]; else { let k = 0; R.posti = R.posti.map(p => p.t === m.id ? nuovi[k++] : p); }
    const v = {}; R.posti.forEach(p => { const k = p.o.toLowerCase(); v[k] = (v[k] || 0) + 1; p.n = v[k] > 1 ? p.o.slice(0, 10) + ' ' + v[k] : p.o; }); manda(); pannello(true);
  }
  let tardi = 0; const comese = f => G.comese?.[f] || f; // una schermata che vive solo sul telefono di chi la usa: gli altri vedono quella prima
  function mostra(tutta) { // disegna la partita arrivata da un altro telefono
    if (tutta !== 0 && G.ritardo?.[R.f] && M.S.f !== R.f) { if (!tardi) tardi = setTimeout(() => { tardi = 0; if (dentro()) mostra(0); }, G.ritardo[R.f]); return; } clearTimeout(tardi); tardi = 0;
    const s = M.S, f0 = s.f, n = { ...s, f: comese(R.f), g: copia(R.g), lib: JSON.parse(R.l) }; if (G.anche2 && R.p) n[G.anche2] = copia(R.p); applica = true; mandato = R.l + JSON.stringify([R.f, R.g, R.in, R.p || 0]); M.S = n; occupa(!!R.in || !mia());
    const v = !mia() && G.vista?.[R.f]; if (v) try { v(n.g, miei()[0]); } catch (e) { console.error(e); }
    try { M.disegna(!tutta && f0 === n.f); } catch (e) { console.error(e); } applica = false;
  }

  /* i giochi con base.js (le carte): il gioco tiene per sé tempi e figure, qui si fermano sui telefoni che guardano. STANZA_GIOCO è quello che il gioco ci lascia usare */
  function disegnaB(calmo) {
    const V = self.STANZA_GIOCO || {}, C = B.C, su = $1('#velo') && !$1('#velo').hidden; if (su && !$1('#velo .pallini') && !(M.S.g && G.b.finita?.(M.S.g))) B.chiudi();
    if (guida()) return B.disegna(calmo); const fermo = !!R?.in || !mia(), tieni = () => { C.ferma?.(); occupa(fermo); };
    if (V.aggiorna && M.S.f === 'gioca') { if (!calmo) B.disegna(); V.aggiorna(!calmo); dopo(); } else { tieni(); B.disegna(calmo); tieni(); }
    if (M.S.g) V.poi?.($1('#velo').hidden);
  }
  self.POSTO_ = () => inB && dentro() ? miei()[0] ?? null : null; // le carte di chi si vedono su questo telefono

  function subentra() { // chi guidava non c'è più: da qui la partita riparte dall'ultimo stato buono
    if (GARA) { if (!sonoCapo() && !acceso(R.capo) && filo?.vive && R.posti.map(p => p.t).find(t => acceso(t)) === io) { R.capo = io; manda(); pannello(true); } return; }
    if (R.da === io || !guida() || !filo?.vive) return; R.da = io; R.in = false; applica = true; const s = M.S; M.S = { ...s, f: comese(R.f), g: copia(R.g), lib: JSON.parse(R.l) }; applica = false; occupa(false); try { M.disegna(); } catch (e) { console.error(e); } mandato = ''; presto();
  }
  let rivedi, vista0 = ''; const firma = () => M.S.f + JSON.stringify(padroni()); // di chi è adesso: se cambia senza un cambio di schermata si aggiorna lo stesso

  /* agganci al motore */
  const ferma = () => !GARA && dentro() && !applica && !guida();
  const salvata = lib => { if (GARA) return sporco; if (!dentro()) return false; if (!guida() || applica) return true; if (lib) M.S.lib.t = Date.now(); presto(); clearTimeout(rivedi); rivedi = setTimeout(() => { if (dentro() && firma() !== vista0) dopo(); }, 0); return !sonoCapo(); }; // sul telefono degli ospiti non si tocca niente di salvato
  if (!inK && !inB && !G.proprio && !GARA) { const s0 = salva, v0 = vai, d0 = disegna, p0 = pagina; salva = l => { if (!salvata(l)) s0(l); }; vai = (f, c) => { if (!ferma()) v0(f, c); }; disegna = c => { d0(c); dopo(); }; pagina = (f, c) => { p0(f, c); dopo(); }; }

  const LIBERI = new Set(['audio', 'regole', 'regola', 'chiudi', '_passo', '_visto']);
  /* giochi col telefono in mezzo e mezzo schermo a testa: ognuno vede la sua metà intera e tocca insieme all'altro. I tocchi li conta tutti chi guida, così non si perdono */
  const bottoni = () => [...document.querySelectorAll('#scena button,#carta button')], metaMia = () => G.meta.q(miei()[0] ?? 0);
  function aMeta(e, t) {
    const b = t.closest('button'); if (!b || t.closest('#velo,header') || !b.closest('#scena,#carta')) return false; if (G.meta.loc && t.closest(G.meta.loc)) return true;
    if (guida()) return true; e.stopImmediatePropagation(); if (e.type !== 'pointerup') e.preventDefault(); if ((e.type === 'click' || e.type === 'pointerdown') && !b.disabled) filo?.manda({ k: 't', id: io, i: bottoni().indexOf(b), e: e.type, v: R.v }); return true;
  }
  function tocco(m) {
    if (!dentro() || !guida()) return; if (G.tocca) { if (R.posti[m.i]?.t === m.id && m.e === 'click') { daSolo = true; try { $1(`#pagina [data-a=${G.tocca}][data-v="${m.i}"]`)?.click(); } finally { daSolo = false; } presto(); } return; } if (G.meta.f !== M.S.f) return; const i = R.posti.findIndex(p => p.t === m.id), b = bottoni()[m.i]; if (i < 0 || !b || b.disabled || b.closest(G.meta.q(1 - i))) return;
    daSolo = true; try { if (m.e === 'click') b.click(); else b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', isPrimary: true })); } finally { daSolo = false; } presto();
  }
  function vesteMeta() { if (!G.meta) return; const si = dentro() && M.S.f === G.meta.f, i = R ? String(miei()[0] ?? 0) : '0'; if (!$1('#st-meta')) { const s = document.createElement('style'); s.id = 'st-meta'; s.textContent = [0, 1].map(i => `body[data-mio="${i}"] ${G.meta.q(1 - i)}${G.meta.salvo || ''}{display:none!important}body[data-mio] ${G.meta.q(i)}{rotate:none!important;transform:none!important}`).join('') + (G.meta.css || ''); document.head.append(s); } si ? document.body.dataset.mio = i : delete document.body.dataset.mio; }
  function filtro(e) { // chi non è di turno guarda e basta
    if (GARA) return filtroGara(e);
    if (daSolo || !dentro() || !e.isTrusted && !self.STANZA_PROVA) return; const t = e.target; if (!(t instanceof Element) || t.closest('#st,#st-tasto')) return;
    if (G.meta?.f === M.S.f && aMeta(e, t)) return;
    const a = t.closest('[data-a]')?.dataset.a; if (a && a === G.tocca && !guida()) { e.stopImmediatePropagation(); if (e.type === 'click') filo?.manda({ k: 't', id: io, i: miei()[0] ?? 0, e: 'click', v: R.v }); return; } if (a ? LIBERI.has(a) : t.closest('#velo')) return;
    if (a === 'esci') { if (e.type === 'click') { fase = 'menu'; pannello(); } e.stopImmediatePropagation(); if (e.type !== 'pointerup') e.preventDefault(); return; }
    const libero = a && G.libero?.includes(a);
    if (e.type === 'pointermove' || e.type === 'pointerup' || e.type === 'touchmove' || e.type === 'touchend') { if (!libero && !mia()) e.stopImmediatePropagation(); return; }
    if (!libero && !mia() || (R.in && R.da !== io && acceso(R.da)) || t.closest('[data-l=nomi],input[data-n],[data-a=_togli],[data-a=_aggiungi],.ospite .x,.persona .x' + (G.proprio ? ',.piu' : inB ? ',.nomi input,.gente input' : ''))) { e.stopImmediatePropagation(); if (e.type === 'click' || e.type === 'pointerdown') e.preventDefault(); if (e.type === 'click' && !mia()) suggerisci(); return; }
    if (['click', 'pointerdown', 'input', 'touchstart', 'mousedown'].includes(e.type) && R.da !== io) { // da adesso guida questo telefono, partendo dallo stato buono
      const n = M.S; if (JSON.stringify(n.g) !== JSON.stringify(R.g)) M.S = { ...n, f: comese(R.f), g: copia(R.g), lib: JSON.parse(R.l) }; R.da = io; }
    if (e.type === 'click' || e.type === 'input') setTimeout(presto, 0);
  }
  for (const t of ['click', 'pointerdown', 'pointermove', 'pointerup', 'mousedown', 'touchstart', 'touchmove', 'touchend', 'input', 'submit', 'change', 'keydown']) addEventListener(t, filtro, { capture: true, passive: false });

  /* quello che si vede in più durante la partita */
  const CAMBI = [[/^Prendi il telefono, [^.]+\.$/, ''], [/^Prendi il telefono, (?=[^.]+$)/, 'Tocca a '], [/^Mettete il telefono in mezzo a voi\.$/, ''], [/(^|[.!?] ?)[^.!?<>]*\b(?:non deve guardare|guarda altrove[^.]*)\./g, '$1'], [/Passa (?:il )?telefono a$/g, 'Tocca a'], [/Prendi il telefono\.\s?/g, ''], [/ prende il telefono e /g, ' '], [/(^|[.!?] ?)[^.!?<>]*\bnon guarda(?:no)?\./g, '$1'], [/Puoi rileggerla, poi passa il telefono\./g, 'Puoi rileggerla.'], [/Passa (?:il )?telefono ad? /g, 'Tocca a '], [/(?:Il |il )?[Tt]elefono ad? (?=\S)/g, 'Tocca a '], [/Passa(?:te)? il telefono(?: a (?:chi|un|la)[^.]*)?\.\s?/g, ''], [/Fatto, passo il telefono/g, 'Fatto'], [/Copri e passa a /g, 'Copri, poi tocca a '], [/(?:, )?passo il telefono/g, ''], [/(^|[.!?] ?)[^.!?<>]*\bgirat[ei](?:vi)?\b(?! la )[^.!?]*\./g, '$1'], [/(^|[.!?] ?)[^.!?<>]*,? non guardare\./g, '$1']];
  function ritocca(e) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) { let t = w.currentNode.nodeValue; for (const [a, b] of CAMBI) t = t.replace(a, b); t = t.replace(/Tocca a (?=[Aa])/g, 'Tocca ad ').replace(/^tocca/, 'Tocca'); if (t !== w.currentNode.nodeValue) w.currentNode.nodeValue = t; } }
  let sbircio = ''; const chiaveS = () => M.S.f + '|' + (M.S.g?.n ?? '') + '|' + (M.S.g?.storia?.length ?? ''), scoperta = () => sbircio === chiaveS();
  const zona = () => $1(aPagina ? '#pagina' : palco ? '#palco' : '#carta');
  let saltate = 0; const telefoniDi = l => l.map(i => R.posti[i]?.t);
  function salta(p) { // «passa il telefono» non serve se chi tocca adesso ha un telefono tutto suo
    const gira = M.S.f === 'apri' && !M.S.g?.ini; if (!G.salta && !gira || applica || !p || CAPO.has(M.S.f) || !guida() || telefoniDi(p).some(t => R.posti.filter(q => q.t === t).length > 1)) return;
    const s = G.salta, f = M.S.f, a = gira || (Array.isArray(s) ? s.includes(f) : s[f]); if (!a) return; const g = M.S.g, n = ++saltate;
    setTimeout(() => { if (n !== saltate || M.S.g !== g || M.S.f !== f || !guida()) return; const z = zona(), b = typeof a === 'string' ? z.querySelector(`[data-a="${a}"]`) : z.querySelector('.b:not(.sec):not([disabled])'); if (!b) return; daSolo = true; b.click(); daSolo = false; }, 0);
  }
  function dopo() {
    if (GARA) return dopoGara(); vesteMeta(); tasto(); if (!dentro()) { if (M.S?.f === 'home' && !R) invito(); return; }
    const m = mia(), p = padroni(), s = segreta() && !m && !scoperta(), vista = !m && !!G.vista?.[M.S.f], corpo = document.body, nomi = p ? elenco(p.map(nomePosto)) : '';
    vista0 = firma(); corpo.classList.toggle('st-guarda', !m); corpo.classList.toggle('st-vista', vista); corpo.classList.add('st-dentro'); ritocca(zona()); if (!m && G.libero) zona().querySelectorAll('[data-a]').forEach(b => b.classList.toggle('st-si', G.libero.includes(b.dataset.a)));
    let c = $1('#st-copri'); if (s && !vista) { if (!c) { c = document.createElement('section'); c.id = 'st-copri'; ($1('#app') || corpo).append(c); } const x = CAPO.has(M.S.f) ? [`${pulito(nomi)} prepara la partita`, 'Tra poco si comincia.'] : [`Tocca ${pulito(aNome(nomi))}`, G.attesa?.[M.S.f] || 'È una cosa segreta: qui non si vede. Tra poco tocca a te.'], h = `<div><h2>${x[0]}</h2><p>${x[1]}</p><i class="st-punti"><b></b><b></b><b></b></i>${G.sbircia?.[M.S.f] ? `<button class="b sec" data-st="sbircia">${G.sbircia[M.S.f]}</button>` : ''}</div>`; if (c.dataset.h !== h) { c.dataset.h = h; c.innerHTML = h; } } else c?.remove();
    $1('#st-riga')?.remove(); if (inB) corpo.dataset.posto = miei()[0] ?? 0; else if (!m && !s || vista) { const d = aPagina ? $1('#pagina>:first-child .giu,#pagina>:first-child .base') || zona().firstElementChild : zona().firstElementChild; const r = document.createElement('p'); r.id = 'st-riga'; r.textContent = p.length ? `Tocca ${aNome(nomi)}` : ''; d?.append(r); }
    if (applica && m && p && !CAPO.has(M.S.f) && prima !== null && !prima) { avviso('Tocca a te!'); try { navigator.vibrate?.(40); } catch {} } prima = m && !!p;
    if (guida() && !applica) presto(); salta(p);
  }
  function suggerisci() { const p = padroni(); if (inB && G.b.telefono?.(M.S.g)) return avviso('Un attimo, gioca il telefono'); if (p) avviso(CAPO.has(M.S.f) ? `Sceglie ${elenco(p.map(nomePosto))}` : `Tocca ${aNome(elenco(p.map(nomePosto)))}`); }
  let spegni; function avviso(t) { let a = $1('#st-avviso'); if (!a) { a = document.createElement('div'); a.id = 'st-avviso'; a.setAttribute('role', 'status'); document.body.append(a); } a.textContent = t; a.classList.remove('su'); void a.offsetWidth; a.classList.add('su'); clearTimeout(spegni); spegni = setTimeout(() => a.classList.remove('su'), 1900); }
  const DUE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="8.500" height="15" rx="2"/><rect x="12.500" y="6" width="8.500" height="15" rx="2"/></svg>';
  function invito() { // sulla prima schermata: il tasto per giocare da più telefoni
    if ($1('#st-invito')) return; const h = document.createElement('div'); h.id = 'st-invito'; const v = ritrovata(); h.innerHTML = `<button class="b sec" data-st="apri">${DUE}<span>${v ? `Torna nella stanza ${mostrato(v.codice)}` : COPPIA ? 'Da due telefoni' : 'Da più telefoni'}</span></button>`;
    if (inB) return postoInvito(h); if (aPagina) $1('#pagina .home .giu')?.append(h); else if (GARA) return postoInvito(h); else if (palco) $1('#base')?.append(h); else { const l = $1('#carta .links'); l ? l.before(h) : $1('#carta>div')?.append(h); }
  }
  function tasto() { if ($1('.st-qui')) return pillola(); let t = $1('#st-tasto'); if (!dentro()) { t?.remove(); return; } if (!t) { t = document.createElement('button'); t.id = 'st-tasto'; t.className = 'tondo'; t.dataset.st = 'menu'; t.setAttribute('aria-label', 'La stanza'); t.innerHTML = DUE + '<i></i>'; $1('#audio')?.before(t); } const male = !filo?.vive || R.posti.some(p => !acceso(p.t)); t.classList.toggle('male', male); if (GARA) t.hidden = !!fase; }

  /* la gara: tutti la stessa partita, ognuno sul suo telefono. Le prove di ogni gioco sono in GIOCHI[app].gara:
     { nome, dice, via: [azione, valore] o funzione, p: punti (S.g), t: 1 = vince chi fa prima, meno: 1 = vince chi ne ha meno, ok: riuscita, fine: finita, max: secondi, u: unità, lib: impostazioni,
       s: nome con cui il gioco segna la partita finita (B.segna): da lì si leggono i punti finali e se è riuscita, pen: secondi in più per errori e aiuti } */
  let sporco = false, giro = 0, da = 0, orologio = 0, CG = null, detto = 0, contoAl = 0, chiusaAl = 0, finitaA = 0, scaduto = false; const caso0 = Math.random;
  const MB = () => typeof B !== 'undefined' && B?.avvia ? B : typeof K !== 'undefined' && K?.avvia ? K : null;
  const prova = () => GARA[R?.gara?.m || 0], stato = () => { const m = MB(); try { return m ? m.S.g : G.stato?.(); } catch { return null; } };
  const semeDa = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const minuti = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function agganciaGara() {
    const m = MB(), si = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (sporco && this === localStorage && !String(k).startsWith('stanza')) return; si.call(this, k, v); }; // in gara non si toccano né partite né record
    if (m) { const a0 = m.avvia, g0 = m.giorno; m.avvia = (...c) => { CG = c[0]; a0(...c); }; if (g0) m.giorno = () => giro ? R.gara.s : g0(); }
    addEventListener('load', () => { let att = 0; const v = () => { cancelAnimationFrame(att); att = requestAnimationFrame(dopoGara); }; new MutationObserver(v).observe($1('#pagina') || $1('#casa') || document.body, { childList: true }); v(); });
  }
  const aCasa = () => { const m = MB(); return m ? m.S?.f === 'home' : document.body.dataset.f === 'casa'; };
  function dopoGara() { if (!R) { if (aCasa()) invito(); } else $1('#st-invito')?.remove(); tasto(); pillola(); }
  function postoInvito(h) {
    const z = $1('#pagina') || $1('#casa'), v = z.querySelector('.v.casa,.casa') || z, r = z.querySelector('[data-a=regole]'), g = v !== z && z.querySelector('[data-a=giorno],[data-v=giorno]'); h.classList.add('st-gara'); setTimeout(() => { const b = h.firstElementChild, k = getComputedStyle(b); if (k.backgroundImage === 'none' && tinta(k.backgroundColor)[3] < 40 && k.borderTopWidth === '0px' && k.boxShadow === 'none') b.classList.remove('sec'); }, 0);
    if (G.invito) return G.invito(h, z); if (g) return g.offsetWidth < g.parentElement.clientWidth * .7 ? g.before(h) : g.after(h); // sotto la partita del giorno, dove la lista è lunga
    if (!r) return (z.querySelector('.giu,.menu,.modi') || z.firstElementChild)?.append(h); (r.parentElement.matches('.due') ? r.parentElement : r).before(h);
  }
  function parti() { // un giro nuovo: tre, due, uno
    const g = R.gara.g; if (!R.via || giro === g) { if (!fase && mio?.f && mio.g === g) { fase = 'gara'; } return pannello(true); }
    fermaGara(); giro = g; if (mio?.g === g && mio.f) { fase = 'gara'; return pannello(); } // aveva già finito e ha ricaricato la pagina
    mio = { g, p: 0, t: 0, f: 0 }; da = 0; fase = ''; pannello(); const c = document.createElement('div'); c.id = 'st-conta'; document.body.append(c); leggibili(c); let n = 3; const P = prova();
    const passo = () => { if (giro !== g) return c.remove(); if (n) { c.innerHTML = `<div><p>${P.nome}</p><b>${n--}</b><p>${P.dice}</p></div>`; contoAl = setTimeout(passo, 800); } else { avvia(g); c.classList.add('via'); setTimeout(() => c.remove(), 260); } }; passo(); batti();
  }
  function avvia(g) {
    const P = prova(), m = MB(); if (P.campo) inCampo(P); sporco = true; Math.random = semeDa(R.gara.s * 7919 + 13); self.CASO_ = Math.random;
    if (m) { m.chiudi?.(); m.S.g = null; m.S.lib = { ...m.S.lib, ...copia(CG.lib), t: 0, visto: true, ...P.lib, nomi: m.S.lib.nomi }; }
    const k = 'stanza-t' + codice + g; try { da = +sessionStorage.getItem(k) || Date.now(); sessionStorage.setItem(k, da); } catch { da = Date.now(); }
    try { typeof P.via === 'function' ? P.via() : CG.azioni[P.via[0]](P.via[1], P.via[2], document.createElement('i')); } catch (e) { console.error(e); }
    finitaA = avvisi = 0; scaduto = false; clearInterval(orologio); orologio = setInterval(guarda, 250); guarda();
  }
  function guarda() { // a che punto sono
    const P = prova(), g = stato(), t = Date.now() - da; if (!giro || !mio || mio.f) return; let p = mio.p, f = 0, tt = t;
    if (P.campo) { const q = daCampo(P); p = q.p; f = q.f; } else try {
      const q = P.s && MB().S.lib.st[typeof P.s === 'function' ? P.s(g) : P.s]; // il gioco ha segnato la partita: è finita
      if (g || q) { if (g) p = P.p ? P.p(g) || 0 : 0; const fine = P.fine ? P.fine(g) : !P.s && !!g?.fine; if (g?.fine || fine) finitaA ||= t; if (finitaA) tt = finitaA;
        if (q?.g) { if (!P.vivo) p = Math.max(p, q.r || 0); f = P.ok ? P.ok(g) ? 1 : 2 : P.t && !q.v ? 2 : 1; } else if (fine) f = !P.ok || P.ok(g) ? 1 : 2; else if (P.s && finitaA && t - finitaA > 2800) f = P.t ? 2 : 1;
        if (f && P.pen) tt += 1000 * P.pen(g); }
    } catch (e) { console.error(e); }
    p = Math.round(p * 100) / 100; if (!f && P.max && t > P.max * 1000) { f = P.t ? 2 : 1; scaduto = true; } const cambiato = p !== mio.p; mio = { ...mio, p, t: tt, f }; if (f) return finito(); pillola(); if (cambiato && Date.now() - detto > 700) { detto = Date.now(); batti(); }
  }
  function finito() { clearInterval(orologio); Math.random = caso0; self.CASO_ = null; const g = giro; ricorda(); batti(); pillola(); clearTimeout(chiusaAl); if (scaduto) { avviso('Tempo scaduto!'); try { CG?.ferma?.(); } catch {} } chiusaAl = setTimeout(() => { if (giro === g && !fase) { fase = 'gara'; pannello(); } }, prova().campo ? 5200 : 1900); }
  function fermaGara() { if (!giro) return; clearInterval(orologio); clearTimeout(contoAl); clearTimeout(chiusaAl); $1('#st-conta')?.remove(); Math.random = caso0; self.CASO_ = null; giro = 0; fuoriCampo(); rimetti(); const m = MB(); try { CG?.ferma?.(); if (m) { m.chiudi?.(); m.S.g = null; m.vai('home'); } else G.casa?.(); } catch (e) { console.error(e); } }
  const datiDi = t => { const g = t === io ? mio : gente.get(t)?.g; return g && g.g === R.gara.g ? g : null; };
  function ordine() { // chi è davanti: prima chi ce l'ha fatta, poi chi sta giocando, poi chi si è fermato
    const P = prova(), v = R.posti.map(p => ({ ...p, d: datiDi(p.t) })), c = (a, b) => { const x = a.d, y = b.d; if (!x || !y) return (y ? 1 : 0) - (x ? 1 : 0); if (P.campo) return (y.f === 1) - (x.f === 1) || y.p - x.p; if (P.t) { const q = d => d.f === 1 ? 0 : d.f ? 2 : 1; return q(x) - q(y) || (x.f === 1 ? x.t - y.t : y.p - x.p); } return (P.meno ? (x.f ? 0 : 1) - (y.f ? 0 : 1) || (x.f > 1) - (y.f > 1) || x.p - y.p : y.p - x.p) || (P.pari || !x.f || !y.f ? 0 : x.t - y.t); };
    v.sort(c); v.forEach((p, i) => { p.i = i && !c(v[i - 1], p) ? v[i - 1].i : i + 1; }); return v;
  }
  const vince = p => p.i === 1 && p.d?.f === 1 && (prova().t || prova().meno || prova().campo || p.d.p > 0);
  const tuttiFiniti = () => R.posti.every(p => datiDi(p.t)?.f || !acceso(p.t));
  const valore = d => { const P = prova(); if (!d) return '…'; if (P.campo) return d.f === 1 ? 'vince' : d.p ? String(d.p) : d.f ? '' : 'gioca'; if (P.t) return d.f === 1 ? minuti(d.t) : d.f ? 'non ce l\'ha fatta' : P.p ? `${d.p}${P.u ? ' ' + P.u : ''}` : 'sta giocando'; if (d.f === 2) return P.meno ? 'non ce l\'ha fatta' : String(d.p); return `${P.scrivi ? P.scrivi(d.p) : String(d.p).replace('.', ',')}`; };
  function schermoGara() {
    const P = prova(), o = ordine(), fine = tuttiFiniti(), c = sonoCapo(), primi = o.filter(vince), io_ = mio?.f, capo = pulito(R.posti.find(p => p.t === R.capo)?.n || ''), v = R.gara.v;
    return `<div class="st-sala"><h2>${fine ? primi.length ? primi.length > 1 ? 'Primi a pari merito' : primi[0].t === io ? 'Hai vinto tu!' : `Vince ${pulito(primi[0].n)}` : 'Questa volta nessuno' : io_ ? 'Hai finito' : 'La classifica'}</h2><p>${fine ? P.nome : io_ ? 'Gli altri stanno ancora giocando.' : P.dice}</p><ol class="st-clas">${o.map(p => `<li class="${p.t === io ? 'io' : ''} ${fine && p.i === 1 ? 'oro' : ''}"><b>${p.i}</b><span>${pulito(p.n)}${v[p.t] ? `<small>${v[p.t]} ${v[p.t] === 1 ? 'vittoria' : 'vittorie'}</small>` : ''}</span><em class="${p.d && !p.d.f ? 'gioca' : ''}">${valore(p.d)}</em></li>`).join('')}</ol>${P.u && !P.t ? `<p class="st-nota">${P.u}</p>` : ''}</div><div class="st-giu">${io_ ? c ? `<button class="b ${fine ? '' : 'sec'}" data-st="ancora">${fine ? 'Un altro giro' : 'Un altro giro, senza aspettare'}</button><button class="${fine ? 'b sec' : 'link'}" data-st="risala">Torna alla sala</button>` : `<p>${fine ? `Il prossimo giro lo fa partire ${capo}.` : 'Tra poco si vede chi vince.'}</p>` : '<button class="b" data-st="chiudi">Torna alla partita</button>' + (P.campo ? c ? '<button class="b sec" data-st="risala">Torna alla sala</button>' : '' : '<button class="b sec" data-st="basta">Mi fermo qui</button>')}${io_ ? '<button class="link" data-st="rivedi">Rivedi la tua partita</button>' : ''}<button class="link" data-st="esce">Esci dalla stanza</button></div>`;
  }
  const sceltaGara = c => { const m = R.gara.m; return GARA.length < 2 ? `<p class="st-prova"><b>${GARA[0].nome}</b><br>${GARA[0].dice}</p>` : c ? `<div class="st-prove" role="group" aria-label="La gara">${GARA.map((p, i) => `<button data-st="prova" data-v="${i}" aria-pressed="${i === m}"><b>${p.nome}</b><span>${p.dice}</span></button>`).join('')}</div>` : `<p class="st-prova"><b>${GARA[m].nome}</b><br>${GARA[m].dice}</p>`; };
  function nuovoGiro() { const a = R.gara; if (a.g && tuttiFiniti()) for (const p of ordine()) if (vince(p)) a.v[p.t] = (a.v[p.t] || 0) + 1; R.posti = R.posti.filter(p => acceso(p.t)); R.gara = { ...a, g: a.g + 1, c: GARA[a.m].campo ? R.posti.slice(0, GARA[a.m].posti || 6).map(p => ({ t: p.t, n: p.n })) : undefined, s: a.s ? a.s + 1 : 1 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000 }; R.via = true; manda(); fase = ''; parti(); }
  const tastiGara = { prova: b => { R.gara = { ...R.gara, m: +b.dataset.v }; manda(); pannello(true); }, ancora: () => nuovoGiro(), basta: () => { if (mio && !mio.f) { mio = { ...mio, f: prova().t || prova().meno ? 2 : 1 }; finito(); clearTimeout(chiusaAl); fase = 'gara'; pannello(); } }, rivedi: () => { fase = ''; pannello(); pillola(); }, gara: () => { fase = 'gara'; pannello(); } };
  const giaFinita = new Set(['audio', 'chiudi', 'regole', '_regole', '_visto']);
  function filtroGara(e) {
    const t = e.target; if (giro && dentro() && e.type === 'keydown' && e.key === 'Escape') { e.stopImmediatePropagation(); return; } if (giro && dentro() && fuoriTurno(e)) { if (e.type === 'pointerdown') diChi(); e.stopImmediatePropagation(); if (e.type !== 'pointerup') e.preventDefault(); return; } if (!dentro() || !giro || !(t instanceof Element) || t.closest('#st,#st-tasto')) return; const a = t.closest('[data-a],#esci,#pausa'), k = a?.dataset.a, esce = a && (k === 'esci' || k === '_casa' || k === 'menu' || k === 'casa' || a.id === 'esci' || a.id === 'pausa');
    if (!esce && !mio?.f) return; if (!esce && (!t.closest('button,input,a') || giaFinita.has(k))) return; e.stopImmediatePropagation(); if (e.type !== 'pointerup') e.preventDefault(); if (e.type === 'click') { fase = 'gara'; pannello(); }
  }

  /* lo stesso campo per tutti (biliardo, bocce…): chi tira manda il tiro, gli altri lo rivedono, poi arriva da lui la posizione giusta. Le parole del gioco le sa G.terreno (giochi.js) */
  let autore = '', numero = 0, ultimoStato = null, attesa = null, attesaCampo = 0, passi = 0, miraPrima = '', scopaT = 0, eraDi = '', agganciato = false, interno = false, campoVivo = false, primaDi = null;
  const T_ = () => G.terreno, posti = () => R?.gara?.c || [], inGioco = () => campoVivo && !!giro && !!prova()?.campo;
  const sostituto = () => posti().map(p => p.t).find(acceso) || R.capo, titolare = i => { const p = posti()[i]; return p && acceso(p.t) ? p.t : sostituto(); }; // se uno non c'è più, tira per lui il primo che c'è
  const toccaA = () => { try { const i = T_().chi(); return i == null ? '' : titolare(i); } catch { return ''; } };
  const spedisci = (q, d) => { if (q === 'stato' || q === 'tiro') numero++; const m = { k: 'c', id: io, g: giro, n: numero, q, d }; if (q === 'stato' || q === 'tiro') { if (q === 'stato') ultimoStato = m; mio = { ...mio, c: numero }; } filo?.manda(copia(m)); };
  function agganciaCampo() {
    const t = T_(), o = t.ogg(); if (agganciato) return; agganciato = true; const t0 = o.turno, l0 = o[t.tira], f0 = o[t.fine], c0 = o.chiudi, a0 = avvisoGrande;
    o.turno = function (...a) { if (!inGioco()) return t0.apply(this, a); if (autore !== io) return; t0.apply(this, a); spedisci('stato', t.stato()); diChi(); };
    o[t.tira] = function (...a) { if (!inGioco() || interno) return l0.apply(this, a); if (toccaA() !== io || !t.pronto()) return; autore = io; spedisci('tiro', { a, s: t.stato() }); l0.apply(this, a); };
    o[t.fine] = function (...a) { if (!inGioco() || autore === io) return f0.apply(this, a); t.fermo(); if (attesa) { const m = attesa; attesa = null; metti(m); } };
    o.chiudi = function (...a) { if (!inGioco() || interno) return c0.apply(this, a); if (autore !== io) return; c0.apply(this, a); spedisci('stato', { ...t.stato(), v: a[0] ?? null }); };
    avvisoGrande = (a, b = '', c = '') => { a0(a, b, c); if (inGioco() && autore === io && !t.corre()) spedisci('grido', { a: String(a), b: String(b), c }); };
    if (o.spazza) { const s0 = o.spazza; o.spazza = function (dt) { if (inGioco() && t.corre()) { scopa(dt); if (titolare(t.scopino()) !== io) t.prima(dt); } return s0.call(this, dt); }; }
    self.STANZA_GRIDA = a0;
  }
  function diChi() { eraDi = toccaA(); const i = T_().chi(), p = posti()[i]; if (!p || !T_().pronto()) return; const t = titolare(i); avviso(t === io ? p.t === io ? 'Tocca a te' : `Tira tu per ${pulito(p.n)}` : `Tocca ${aNome(pulito(p.n))}`); }
  function inCampo() { agganciaCampo(); campoVivo = true; autore = R.capo; numero = 0; ultimoStato = attesa = null; attesaCampo = Date.now(); clearInterval(passi); passi = setInterval(sentinella, 300); const n = posti().map((p, i) => ({ nome: p.n.slice(0, 12), c: i % 6 })); S.lib.gioc = n; if (R.capo !== io) setTimeout(() => { if (inGioco() && autore !== io && !attesa && !ultimoStato) annulla(); }, 0); if (primaDi?.g === giro) { const m = primaDi; setTimeout(() => dalCampo(m), 0); } primaDi = null; }
  function fuoriCampo() { clearInterval(passi); campoVivo = false; }
  function daCampo(P) { try { const i = posti().findIndex(p => p.t === io), t = T_(), p = i < 0 ? 0 : t.punti(i) || 0; return { p, f: t.finita() ? i >= 0 && t.vince(i) ? 1 : 2 : 0 }; } catch { return { p: 0, f: 0 }; } }
  function dalCampo(m) {
    if (!campoVivo && m.q === 'stato' && R && m.g === R.gara?.g) primaDi = m; if (!inGioco() || m.g !== giro || m.id === io || !posti().some(p => p.t === m.id) && m.id !== R.capo) return; const t = T_();
    try {
      if (m.q === 'grido') { if (m.n >= numero && /^\w*$/.test(m.d.c)) STANZA_GRIDA(String(m.d.a).slice(0, 80), String(m.d.b).slice(0, 80), m.d.c); return; }
      if (m.q === 'mira') { if (m.id === toccaA() && t.pronto() && Object.values(m.d).every(v => typeof v === 'number' || /^\w{0,12}$/.test(v))) t.miraMetti(m.d); return; }
      if (m.q === 'scopa') { if (t.scopa && [m.d.f, m.d.x].every(Number.isFinite)) t.scopa(m.d); return; }
      if (m.n < numero || m.n === numero && (m.q !== 'stato' || ultimoStato && m.id >= ultimoStato.id)) return; if (m.d.s || m.q === 'stato') if (!t.buono(m.d.s || m.d)) return;
      numero = m.n; mio = { ...mio, c: numero }; autore = m.id; attesaCampo = Date.now();
      if (m.q === 'tiro') { if (!Array.isArray(m.d.a) || !m.d.a.every(x => typeof x === 'number' || typeof x === 'string' && /^\w+$/.test(x))) return; attesa = null; annulla(); ultimoStato = { ...m, q: 'stato', d: m.d.s }; t.metti(m.d.s); t.pronto(1); t.miraMetti(null); interno = true; try { T_().ogg()[t.tira](...m.d.a); } finally { interno = false; } return; }
      ultimoStato = m; if (t.corre()) attesa = m; else metti(m);
    } catch (e) { console.error(e); }
  }
  function metti(m) { // la posizione giusta, da chi ha tirato
    const t = T_(); attesa = null; try { if (t.finita()) return; annulla(); t.metti(m.d); if ('v' in m.d) { interno = true; try { t.ogg().chiudi(m.d.v ?? undefined); } finally { interno = false; } } else diChi(); } catch (e) { interno = false; console.error(e); }
  }
  function ripeti(m) { if (ultimoStato && m.g && m.g.g === giro && (m.g.c || 0) < ultimoStato.n && (autore === io || !acceso(autore) && sostituto() === io)) filo?.manda(copia(ultimoStato)); } // a chi si è perso qualcosa
  function sentinella() {
    if (!inGioco() || !filo?.vive) return; const t = T_(), ora = Date.now();
    if (t.pronto()) { const chi = toccaA(); if (chi !== eraDi && eraDi && !attesa) diChi(); eraDi = chi; }
    if (attesa && ora - attesaCampo > 9000) return metti(attesa);
    if (toccaA() === io && t.pronto()) { const q = t.mira(), j = JSON.stringify(q); if (j !== miraPrima) { miraPrima = j; if (q) spedisci('mira', q); } }
    if (autore !== io && !acceso(autore) && sostituto() === io && !attesa && !t.finita()) { autore = io; annulla(); if (ultimoStato) { t.metti(ultimoStato.d); spedisci('stato', t.stato()); diChi(); } else t.ogg().turno(); } // chi doveva mandare la posizione se n'è andato
  }
  let scopaF = 0, scopaX = 0, scopaSento = 0;
  function scopa(dt) { const t = T_(), i = t.scopino(), chi = titolare(i); if (chi === io) { const q = t.scopo(dt); scopaF = Math.max(scopaF, q.f); if (Date.now() - scopaT > 180) { scopaT = Date.now(); if (scopaF > .02 || scopaX) spedisci('scopa', { f: scopaF, x: q.x }); scopaX = scopaF > .02; scopaF = 0; } } }
  function fuoriTurno(e) { // chi non è di turno guarda e basta
    if (!inGioco() || mio?.f || !(e.target instanceof Element) || e.target.closest('#st,#st-tasto,#pausa,#audio,[data-a=audio],[data-a=pausa]')) return false; const t = T_(); if (t.corre()) return !(t.scopino && titolare(t.scopino()) === io); return !(t.pronto() && toccaA() === io);
  }
  let avvisi = 0, esci0 = null; const rimetti = () => { const e = $1('.st-qui'); if (e) { e.classList.remove('st-qui', 'male'); e.innerHTML = esci0; delete e.dataset.h; e.setAttribute('aria-label', 'Torna indietro'); } };
  function pillola() { // il tasto della stanza, in alto, fa anche da classifica: dice in che posizione sono
    const e = giro && !MB()?.S?.f?.match(/^(home)$/) && $1('#esci,#pausa'), t = e || $1('#st-tasto'); if (e) { $1('#st-tasto')?.remove(); esci0 ??= e.innerHTML; e.classList.add('st-qui'); if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; } if (!t) return; // prende il posto della freccia, così non copre niente
    const va = giro && mio && da && !mio.f, P = va && prova(), c = va && !P.campo && (P.p && !(P.t && !P.u)) && R.posti.length > 1, o = c && ordine(), h = c ? `${o.find(q => q.t === io)?.i || 1}°` : DUE, male = !filo?.vive || R?.posti.some(p => !acceso(p.t)); if (!e) t.dataset.st = giro ? 'gara' : 'menu'; t.classList.toggle('male', !!male);
    if (t.dataset.h !== h) { t.dataset.h = h; t.innerHTML = (c ? `<b>${h}</b>` : h) + '<i></i>'; t.setAttribute('aria-label', c ? `Sei ${h}: apri la classifica` : 'La stanza e la classifica'); }
    if (va && P.max) { const m = P.max * 1000 - mio.t, k = m < 11e3 ? 2 : m < 61e3 ? 1 : 0; if (k > avvisi) { avvisi = k; avviso(k > 1 ? 'Dieci secondi!' : 'Ancora un minuto'); } }
  }

  /* le schermate della stanza */
  const ritrovata = () => { const v = mem.leggi('stanza'); return v && v.app === APP && v.R?.via && Date.now() - v.t < 3 * 36e5 ? v : null; };
  const nomeSalvato = () => mem.leggi('stanza-nome') || M.S.lib.nomi?.[0]?.trim?.() || '';
  const campo = v => `<label for="st-nome">Come ti chiami?</label><input type="text" id="st-nome" value="${pulito(v)}" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Il tuo nome">`;
  const riga = (p, i) => `<li><i class="${acceso(p.t) ? 'c' : ''}"></i><span>${pulito(p.n)}</span>${p.t === io ? `<small>${i > 0 && R.posti[i - 1].t === io || R.posti.filter(q => q.t === io)[0] !== p ? 'su questo telefono' : 'tu'}</small>` : acceso(p.t) ? '' : '<small>non si sente</small>'}</li>`;
  const indirizzo = () => (self.STANZA_SITO || location.origin + location.pathname.replace(/index\.html$/, '')) + '?stanza=' + codice;
  const SCHERMO = {
    apri: () => `<h2>${COPPIA ? 'Da due telefoni' : 'Da più telefoni'}</h2><p>${GARA ? (GARA[0].campo ? 'La stessa partita su tutti i telefoni: ognuno tira dal suo.' : 'Una gara: tutti la stessa partita, ognuno sul suo telefono.') + ' Serve internet, ma non bisogna installare niente.' : 'Ognuno gioca dal suo. Serve internet, ma non bisogna installare niente.'}</p>${campo(nomeSalvato())}<div class="st-giu"><button class="b" data-st="crea">Apri una stanza</button><button class="b sec" data-st="entra">Entra con un codice</button><button class="link" data-st="via">Torna al gioco</button></div>`,
    entra: () => `<h2>Entra nella stanza</h2><p>${codice ? `Stai entrando nella stanza <b>${mostrato()}</b>.` : 'Il codice è sul telefono di chi ha aperto la stanza.'}</p>${codice ? '' : `<label for="st-cod">Il codice</label><input type="text" id="st-cod" class="st-cod" maxlength="${LUNGO + 1}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="···· ····">`}${campo(nomeSalvato())}${errore ? `<p class="st-err" role="alert">${errore}</p>` : ''}<div class="st-giu"><button class="b" data-st="dentro">Entra</button><button class="link" data-st="via">Torna al gioco</button></div>`,
    cerco: () => `<h2>Cerco la stanza ${mostrato()}</h2><p>${!filo?.vive ? 'Mi collego…' : Date.now() - attesaDa > 9000 ? 'Ancora niente. Controlla il codice, e che chi ha aperto la stanza abbia la pagina davanti.' : 'Un attimo…'}</p><i class="st-punti"><b></b><b></b><b></b></i><div class="st-giu"><button class="b sec" data-st="via">Lascia stare</button></div>`,
    fuori: () => `<h2>La partita è già cominciata</h2><p>Chi ha aperto la stanza può far entrare altre persone: tocca i due telefoni in alto, poi «Torna alla sala».</p><p>Eri già dentro? Rientra con lo stesso nome di prima.</p><div class="st-giu"><button class="b sec" data-st="via">Esci</button></div>`,
    sala: () => { const c = sonoCapo(), n = new Set(R.posti.map(p => p.t)).size, sola = n < 2, manca = !COPPIA && G.min && R.posti.length < G.min; return `<div class="st-sala"><h2>${c ? COPPIA ? 'Chiama l\'altra persona' : 'Chiama gli altri' : 'Sei nella stanza'}</h2>${c ? `<div class="st-qr">${qrStanza(indirizzo())}</div><p>Inquadrate con la fotocamera, oppure aprite il gioco e scrivete il codice</p>` : ''}<p class="st-codice" aria-label="Codice ${codice.split('').join(' ')}">${mostrato()}</p>${c && navigator.share ? '<button class="link" data-st="manda">Manda il collegamento</button>' : ''}<ul>${R.posti.map(riga).join('')}</ul>${GARA ? sceltaGara(c) : ''}${COPPIA || GARA || inB ? '' : `<button class="link" data-st="altra">Aggiungi una persona su questo telefono</button>`}${filo?.vive ? '' : '<p class="st-err" role="status">Senza collegamento: controlla internet. Riprovo da solo.</p>'}</div><div class="st-giu">${c ? `<button class="b" data-st="comincia" ${sola || manca ? 'disabled' : ''}>${sola ? COPPIA ? 'Aspetto l\'altro telefono' : 'Aspetto gli altri telefoni' : manca ? `Servono almeno ${G.min} persone` : 'Ci siamo tutti'}</button>` : `<p>Comincia ${pulito(R.posti.find(p => p.t === R.capo)?.n || 'chi ha aperto la stanza')}.</p>`}<button class="link" data-st="esce">Chiudi la stanza</button></div>`.replace('Chiudi la stanza', c ? 'Chiudi la stanza' : 'Esci dalla stanza'); },
    gara: () => schermoGara(),
    altra: () => `<h2>Un'altra persona</h2><p>Gioca da questo telefono, insieme a te: quando tocca a lei glielo passi.</p><label for="st-nome">Come si chiama?</label><input type="text" id="st-nome" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Il suo nome"><div class="st-giu"><button class="b" data-st="aggiungi">Aggiungi</button><button class="link" data-st="sala">Indietro</button></div>`,
    menu: () => `<h2>Stanza ${mostrato()}</h2>${filo?.vive ? '' : '<p class="st-err" role="status">Senza collegamento: controlla internet. Riprovo da solo.</p>'}<ul>${R.posti.map(riga).join('')}</ul><div class="st-giu"><button class="b" data-st="chiudi">Torna alla partita</button>${sonoCapo() ? '<button class="b sec" data-st="risala">Torna alla sala</button>' : ''}<button class="link" data-st="esce">Esci dalla stanza</button></div>`
  };
  function pannello(calmo) {
    tasto(); let p = $1('#st'); if (!fase) { p?.remove(); return; } const h = SCHERMO[fase](); if (calmo && (p?.dataset.h === h || /^(apri|entra|altra)$/.test(fase))) return;
    if (!p) { p = document.createElement('section'); p.id = 'st'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); document.body.append(p); calmo = false; }
    const y = p.scrollTop; p.dataset.h = h; p.innerHTML = `<div class="${calmo || p.dataset.f === fase ? '' : 'st-entra'}">${h}</div>`; p.dataset.f = fase; leggibili(p); p.scrollTop = calmo ? y : 0;
  }
  /* ogni gioco ha i suoi colori: qui si controlla che i tasti si vedano e si leggano sullo sfondo della stanza */
  let tela; const tinta = c => { tela ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); tela.clearRect(0, 0, 1, 1); tela.fillStyle = c; tela.fillRect(0, 0, 1, 1); return [...tela.getImageData(0, 0, 1, 1).data]; };
  const luce = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, stacco = (a, b) => { const [x, y] = [luce(a), luce(b)]; return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  function fondo() { const r = document.documentElement; if (getComputedStyle(r).getPropertyValue('--fondo').trim()) return; const c = [document.body, r].map(e => getComputedStyle(e).backgroundColor).find(c => tinta(c)[3] > 250); r.style.setProperty('--st-f', c || '#fff'); }
  function leggibili(p) { const f = getComputedStyle(p), bg = tinta(f.backgroundColor); if (stacco(tinta(f.color), bg) < 3) p.style.color = luce(bg) > .3 ? '#1d1a18' : '#fff'; for (const b of p.querySelectorAll('.b')) { const k = getComputedStyle(b); if (k.backgroundImage !== 'none') continue; let c = tinta(k.backgroundColor); if (c[3] < 250) c = bg; const sec = b.matches('.sec'); if (stacco(c, bg) >= 1.15 && stacco(tinta(k.color), c) >= 3) continue; Object.assign(b.style, sec ? { background: 'transparent', color: f.color, boxShadow: `inset 0 0 0 2px ${f.color}` } : { background: f.color, color: f.backgroundColor }); }
    for (const b of p.querySelectorAll('li,input')) { const k = getComputedStyle(b), c = tinta(k.backgroundColor); if (stacco(tinta(k.color), c[3] < 250 ? bg : c) < 3) b.style.background = 'rgba(127,127,127,.2)'; } }
  const leggiNome = () => { const n = $1('#st-nome').value.trim(); if (!n) { $1('#st-nome').focus(); $1('#st-nome').classList.add('manca'); } return n; };
  let volta = 0;
  async function collega() { filo?.chiudi(); filo = null; gente.clear(); clearInterval(battito); const io2 = ++volta, f = await FILO.apri(codice, { arriva, cambia: n => { if (n) batti(); pannello(true); tasto(); } }); if (io2 !== volta) return f.chiudi(); filo = f; pannello(true); battito = setInterval(() => { batti(); if (dentro()) { tasto(); subentra(); } }, 3000); attesaDa = Date.now(); }
  const T = {
    apri: () => { const v = ritrovata(); if (v) return rientra(v); errore = ''; codice = ''; fase = 'apri'; pannello(); }, entra: () => { const n = $1('#st-nome')?.value.trim(); if (n) mem.scrivi('stanza-nome', n); codice = ''; errore = ''; fase = 'entra'; pannello(); $1('#st-cod')?.focus(); },
    via: () => { volta++; filo?.chiudi(); filo = null; clearInterval(battito); R = null; fase = ''; mem.scrivi('stanza', null); try { sessionStorage.removeItem('stanza'); } catch {} if (/stanza=/.test(location.search)) history.replaceState(null, '', location.pathname); pannello(); dopo(); },
    crea: async () => { const n = leggiNome(); if (!n) return; mem.scrivi('stanza-nome', n); const a = crypto.getRandomValues(new Uint32Array(LUNGO)); codice = [...a].map(x => LETTERE[x % LETTERE.length]).join(''); io = 'a' + Math.random().toString(36).slice(2, 10); nomiMiei = [n]; R = { v: 1, da: io, app: APP, capo: io, posti: [{ n, o: n, t: io }], via: false, ...(GARA && { gara: { m: 0, s: 0, g: 0, v: {} } }), l: JSON.stringify(M.S.lib), lv: 1 }; fase = 'sala'; segna(); pannello(); await collega(); },
    dentro: async () => { const c = $1('#st-cod'); if (c) { const v = c.value.toUpperCase().replace(/[^A-Z]/g, ''); if (v.length !== LUNGO || [...v].some(x => !LETTERE.includes(x))) { errore = 'Il codice ha otto lettere: ricontrollalo.'; const n = $1('#st-nome').value; pannello(); $1('#st-cod').value = v; $1('#st-nome').value = n; return; } if (!leggiNome()) return; codice = v; } const n = leggiNome(); if (!n) return; mem.scrivi('stanza-nome', n); nomiMiei = [n]; const v = mem.leggi('stanza'); io = v?.codice === codice ? v.io : 'b' + Math.random().toString(36).slice(2, 10); R = null; fase = 'cerco'; segna(); pannello(); await collega(); setTimeout(() => pannello(true), 9500); },
    comincia: () => { if (GARA) return nuovoGiro(); const s = M.S; R.via = true; s.g = null; s.f = G.da || 'prep'; if (Array.isArray(s.lib.nomi)) s.lib.nomi = R.posti.map(p => p.n); mandato = ''; R.da = io; fase = ''; pannello(); if (G.prima) G.prima(s, R.posti); M.disegna(); presto(); },
    ...tastiGara,
    risala: () => { if (GARA) { R.via = false; fermaGara(); fase = 'sala'; for (const p of [...R.posti]) if (!acceso(p.t)) R.posti = R.posti.filter(q => q !== p); manda(); return pannello(); } R.via = false; R.da = io; fase = 'sala'; for (const p of [...R.posti]) if (!acceso(p.t)) R.posti = R.posti.filter(q => q !== p); mandato = ''; M.S.f = 'home'; M.S.g = null; spoglia(); M.disegna(); manda(); pannello(); },
    altra: () => { fase = 'altra'; pannello(); $1('#st-nome').focus(); }, sala: () => { fase = 'sala'; pannello(); }, aggiungi: () => { const n = leggiNome(); if (!n) return; nomiMiei = [...nomiMiei, n]; segna(); fase = 'sala'; if (sonoCapo()) siede({ id: io, n: nomiMiei }); else batti(); pannello(); },
    sbircia: () => { sbircio = chiaveS(); dopo(); }, menu: () => { fase = 'menu'; pannello(); }, chiudi: () => { fase = ''; pannello(); }, manda: () => { navigator.share({ title: document.title, text: `Gioca con me: stanza ${mostrato()}`, url: indirizzo() }).catch(() => {}); },
    esce: () => { filo?.manda({ k: 'e', id: io, n: nomiMiei }); mem.scrivi('stanza', null); try { sessionStorage.removeItem('stanza'); } catch {} setTimeout(() => location.replace(location.pathname), 250); }
  };
  const segna = () => { try { sessionStorage.setItem('stanza', JSON.stringify({ codice, io, nomi: nomiMiei })); } catch {} };
  const spoglia = () => { document.body.classList.remove('st-guarda', 'st-vista', 'st-dentro'); $1('#st-copri')?.remove(); };
  async function rientra(v) { codice = v.codice; io = v.io; nomiMiei = v.nomi; const r = mem.leggi('stanza'); R = r?.codice === codice && r.R?.posti ? r.R : null; segna(); if (R?.via && GARA) { mio = r.mio?.f ? r.mio : null; parti(); } else if (R?.via) { fase = ''; if (R.f) { pannello(); mostra(true); } } else fase = R ? 'sala' : 'cerco'; pannello(); await collega(); }
  addEventListener('click', e => { const x = e.target.closest?.('[data-st]'); if (x && !x.disabled) { e.stopPropagation(); T[x.dataset.st](x); } }, true);
  addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest?.('#st')) { e.preventDefault(); e.target.blur(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && filo) { filo.sveglia(); setTimeout(() => { batti(); filo?.manda({ k: 'd' }); }, 400); } }); addEventListener('online', () => filo?.sveglia());
  addEventListener('pagehide', () => { if (GARA) mio && ricorda(); if (invio) { clearTimeout(invio); manda(); } });

  document.head.insertAdjacentHTML('beforeend', `<style>
#st-invito{width:100%}#st-invito .b{display:flex;align-items:center;justify-content:center;gap:9px}#st-invito svg,#st-tasto svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.800}
.st-qui b{font-size:17px;font-variant-numeric:tabular-nums}.st-qui svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.800}#st-tasto{position:relative;margin-left:auto;margin-right:8px}#st-tasto~#audio{margin-left:0}#st-tasto i,.st-qui i{position:absolute;right:3px;bottom:3px;width:12px;height:12px;border-radius:50%;background:#3fa35b;border:2px solid #fff}#st-tasto.male i,.st-qui.male i{background:#e0562f}
.st-guarda :is(#carta,#pagina,#palco) :is(.b,.link):not(.st-si){display:none!important}.st-guarda #carta button:not(.st-si),.st-guarda #pagina button:not(.st-si),.st-guarda #palco button:not(.st-si),.st-guarda #carta input,.st-guarda #pagina input,.st-guarda #carta textarea,.st-guarda #pagina textarea{pointer-events:none}
.st-vista #carta :is(h2,.grossa,p:not(#st-riga)){display:none!important}.st-dentro [data-a=_togli],.st-dentro [data-a=_aggiungi],.st-dentro .ospite .x,.st-dentro .persona .x${G.proprio ? ',.st-dentro .piu' : inB ? ',.st-dentro [data-a=riprendi]' : ''}{display:none!important}${inB ? '.st-dentro :is(.nomi,.gente) input{pointer-events:none;opacity:.75}' + (G.css || '') : ''}.st-dentro .telef,.st-dentro .tele{display:none}
.st-dentro [data-l=nomi],.st-dentro input[data-n]{pointer-events:none;opacity:.75}
#st-riga{font-weight:700;font-size:18px;margin:4px 0;text-align:center}.st-vista #st-riga{font-size:22px;padding:8px 0}
#st-copri{position:absolute;inset:0;z-index:5;display:grid;place-items:center;text-align:center;padding:80px 28px 40px;background:var(--fondo,var(--st-f));color:var(--ink)}body>#st-copri{position:fixed;z-index:4}#st-copri .b{margin-top:30px}#st-copri p{margin-top:12px;max-width:26ch;margin-inline:auto}
.st-punti{display:flex;gap:9px;justify-content:center;margin-top:26px}.st-punti b{width:11px;height:11px;border-radius:50%;background:currentColor;opacity:.25;animation:st-p 1.2s infinite}.st-punti b:nth-child(2){animation-delay:.2s}.st-punti b:nth-child(3){animation-delay:.4s}@keyframes st-p{30%{opacity:.9}}
#st-avviso{position:fixed;left:50%;top:max(66px,calc(env(safe-area-inset-top) + 62px));z-index:70;transform:translate(-50%,-14px);opacity:0;pointer-events:none;background:#231a16;color:#fff;font-weight:700;font-size:17px;padding:10px 18px;border-radius:14px;max-width:88vw;text-align:center;transition:opacity .18s,transform .18s}#st-avviso.su{opacity:1;transform:translate(-50%,0)}
#st{position:fixed;inset:0;z-index:60;overflow:auto;background:var(--fondo,var(--st-f));color:var(--ink);-webkit-overflow-scrolling:touch}#st>div{box-sizing:border-box;min-height:100%;max-width:460px;margin:auto;display:flex;flex-direction:column;gap:14px;padding:max(34px,env(safe-area-inset-top)) 22px max(20px,env(safe-area-inset-bottom))}#st .st-entra{animation:st-e .26s cubic-bezier(.2,.8,.3,1)}@keyframes st-e{from{opacity:0;transform:translateY(14px)}}
#st h2{margin:0}#st p{margin:0}#st label{font-weight:700;margin:10px 0 -6px}#st input{background:var(--campo,rgba(127,127,127,.16));color:inherit;border:0;border-radius:12px;height:54px;padding:0 14px;font-size:19px;width:100%;box-sizing:border-box}#st input.manca{outline:3px solid #d9573a}#st .st-cod{font-size:28px;letter-spacing:.14em;text-align:center;text-transform:uppercase;font-weight:700}
.st-giu{margin-top:auto;padding-top:14px;display:grid;gap:10px;text-align:center}.st-sala{display:grid;gap:12px;justify-items:center;text-align:center}.st-qr{width:min(56vw,216px,32vh)}.st-qr svg{display:block;width:100%;border-radius:14px}#st .st-codice{font-weight:800;white-space:nowrap;font-size:min(42px,10vw);line-height:1;letter-spacing:.1em;margin-right:-.1em}
#st ul{list-style:none;margin:4px 0 0;padding:0;width:100%;display:grid;gap:8px}#st li{display:flex;align-items:center;gap:11px;background:var(--campo,rgba(127,127,127,.16));border-radius:13px;min-height:48px;padding:6px 14px;font-weight:700;font-size:18px}#st li i{width:11px;height:11px;border-radius:50%;background:#e0562f;flex:none}#st li i.c{background:#3fa35b}#st li small{margin-left:auto;font-weight:400;font-size:15px;opacity:.8}.st-err{font-weight:700}
@media(max-height:700px){.st-qr{width:min(44vw,160px)}#st .st-codice{font-size:min(36px,10vw)}}@media(prefers-reduced-motion:reduce){.st-punti b,#st .st-entra{animation:none}}
#st-conta{position:fixed;inset:0;z-index:62;display:grid;place-items:center;text-align:center;background:var(--fondo,var(--st-f));color:var(--ink);transition:opacity .24s}#st-conta.via{opacity:0;pointer-events:none}#st-conta b{display:block;font-size:min(44vw,190px);line-height:1.05;animation:st-c .8s cubic-bezier(.2,.8,.3,1)}#st-conta p{font-size:19px;font-weight:700;margin:0 auto;max-width:24ch}#st-conta p+b+p{font-weight:400}@keyframes st-c{from{transform:scale(1.5);opacity:0}40%{opacity:1}}
#st-tasto b{font-size:17px;font-variant-numeric:tabular-nums}
#st .st-clas{list-style:none;margin:4px 0 0;padding:0;width:100%;display:grid;gap:8px}#st .st-clas li{text-align:left}#st .st-clas li>b{min-width:1.1em;font-size:20px}#st .st-clas li span{overflow:hidden;text-overflow:ellipsis}#st .st-clas li small{display:block;margin:0}#st .st-clas em{font-style:normal;margin-left:auto;text-align:right;font-variant-numeric:tabular-nums}#st .st-clas em.gioca{opacity:.7;font-weight:400}#st .st-clas li.oro{box-shadow:inset 0 0 0 3px #e2a72e}#st .st-nota{font-size:15px;opacity:.8}
.st-prove{display:grid;gap:8px;width:100%}.st-prove button{all:unset;box-sizing:border-box;cursor:pointer;text-align:left;padding:10px 14px;border-radius:13px;background:rgba(127,127,127,.16);color:inherit;display:grid;gap:2px}.st-prove button span{font-size:15px;opacity:.85}.st-prove button[aria-pressed=true]{box-shadow:inset 0 0 0 3px currentColor}.st-prove button:focus-visible{outline:3px solid currentColor;outline-offset:2px}.st-prova{max-width:30ch}
#st-invito.st-gara{grid-column:1/-1}#st-invito.st-gara .b{width:100%;flex-direction:row}#st-tasto[hidden]{display:none}
</style>`);
  function parte() { // il gioco è appena partito: si entra da un collegamento, o si torna dov'eravamo
    const c = new URLSearchParams(location.search).get('stanza')?.toUpperCase().replace(/[^A-Z]/g, ''); let s = null; try { s = JSON.parse(sessionStorage.getItem('stanza')); } catch {}
    if (s && (!c || s.codice === c)) return rientra(s); if (c && c.length === LUNGO && [...c].every(x => LETTERE.includes(x))) { codice = c; fase = 'entra'; pannello(); }
  }
  setInterval(() => { if (!GARA && dentro() && filo && !applica && guida()) { presto(); ritocca(zona()); if (firma() !== vista0) dopo(); } }, 450); // certi giochi cambiano qualcosa senza salvare: gli altri lo vedono lo stesso
  if (GARA) agganciaGara(); fondo(); addEventListener('load', () => { fondo(); setTimeout(parte, 0); });
  return { salvata, ferma, disegnato: dopo, avviso: t => avviso(t), get R() { return R; }, get guida() { return R && guida(); }, get mia() { return dentro() ? mia() : null; }, get vive() { return filo?.vive || 0; }, padroni: () => dentro() ? padroni() : null };
})();
