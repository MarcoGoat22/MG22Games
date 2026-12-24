// Porta i giochi nel telefono, così si aprono senza internet. elenco.json dice quali file servono e la loro impronta:
// si scarica solo quello che manca o è cambiato. La prima volta, dall'icona sulla schermata Home parte da solo, dal browser si chiede.
// Se poi esce una versione nuova non parte da sola: compare un avviso col tasto «Aggiorna».
{
  const box = document.getElementById('scorta'), QUI = new URL('./', location).href, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1), android = /Android/.test(navigator.userAgent);
  const installata = navigator.standalone === true || matchMedia('(display-mode:standalone),(display-mode:fullscreen),(display-mode:minimal-ui)').matches;
  const leggi = k => { try { return localStorage.getItem(k); } catch { return null; } }, scrivi = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const mb = n => Math.max(1, Math.round(n / 1048576)) + ' MB', b = (id, t) => `<button id="s-${id}">${t}</button>`;
  let elenco = null, cassa = null, ho = {}, coda = Promise.resolve(), giri = 0, invito = null, fermo = '', finito = false, agg = false, rifai = false, visto = 0;

  const nuovo = leggi('cassetto-nuovo') === '1'; if (nuovo) scrivi('cassetto-nuovo', ''); // appena aggiornato: lo si dice una volta
  const segna = () => cassa.put(QUI + 'ho.json', new Response(JSON.stringify(ho)));
  const manca = f => elenco && ho[f] !== elenco.file[f][0], incasa = () => !elenco?.app.some(([k]) => k !== 'casa' && k === location.hash.slice(1));
  const piena = () => leggi('cassetto-detto') === '1'; // i giochi c'erano già tutti
  const nuova = () => !!elenco && (piena() ? conto()[0] > 0 : Object.keys(ho).some(f => elenco.file[f] && manca(f)));
  const gruppi = () => elenco.app.filter(([k, l]) => !agg || piena() || k === 'casa' || l.some(f => ho[f])); // chi non ha scaricato tutto aggiorna solo quello che ha
  async function prendi(f) { // il file deve essere proprio quello dell'elenco: se il sito sta cambiando, si riprova un'altra volta
    const r = await fetch(QUI + f + '?scorta', { cache: 'no-cache' }); if (!r.ok) throw Error(f); const t = await r.arrayBuffer();
    const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', t))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join(''); if (h !== elenco.file[f][0]) throw Error('cambiato ' + f);
    return new Response(t, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } });
  }
  async function app(file) { // prima i file nuovi, uno per uno; quelli cambiati tutti insieme alla fine, così un gioco non resta mai a metà
    const nuovi = file.filter(f => manca(f) && !ho[f]), cambiati = file.filter(f => manca(f) && ho[f]), via = async (l, fai) => { const c = [...l]; await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (c.length) await fai(c.shift()); })); };
    if (!nuovi.length && !cambiati.length) return;
    try { await via(nuovi, async f => { await cassa.put(QUI + f, await prendi(f)); ho[f] = elenco.file[f][0]; dico(); }); const q = new Map(); await via(cambiati, async f => q.set(f, await prendi(f))); for (const [f, r] of q) { await cassa.put(QUI + f, r); ho[f] = elenco.file[f][0]; } }
    finally { await segna(); }
  }
  async function tutto() {
    if (giri) return; giri = 1; fermo = ''; finito = false; if (!agg) scrivi('cassetto-scorta', '1'); mostra();
    try { for (const [, l] of gruppi()) await (coda = coda.catch(() => {}).then(() => app(l)));
      const c = Object.keys(ho).filter(f => !elenco.file[f]); for (const f of c) { await cassa.delete(QUI + f); delete ho[f]; } if (c.length) await segna(); finito = true; }
    catch (e) { fermo = e?.name === 'QuotaExceededError' ? 'spazio' : 'rete'; }
    giri = 0; if (agg && finito) { agg = false; scrivi('cassetto-nuovo', '1'); rifai = true; ricarica(); } mostra();
  }
  const ricarica = () => { if (rifai && incasa()) location.reload(); }; // la schermata nuova si vede solo riaprendola; mai mentre si gioca
  const aggiorna = () => { document.getElementById('avviso')?.close(); agg = true; tutto(); };
  function avviso() { if (giri || !incasa() || !nuova() || document.querySelector('dialog[open]')) return; const l = piena() ? Object.keys(elenco.file) : Object.keys(ho).filter(f => elenco.file[f]), m = l.reduce((n, f) => n + (manca(f) ? elenco.file[f][1] : 0), 0);
    const d = document.createElement('dialog'); d.id = 'avviso'; d.className = 'finestrella'; d.innerHTML = `<h2>C’è una versione nuova</h2><p>Aggiorna i giochi sul telefono all’ultima versione, così la hai anche senza internet. ${m < 1048576 ? 'Meno di 1 MB' : 'Circa ' + mb(m)} da scaricare.</p><button>Aggiorna</button><button>Più tardi</button>`.replace(/sul telefono/, ios || android ? '$&' : 'salvati'); document.body.append(d);
    const [si, no] = d.querySelectorAll('button'); si.onclick = aggiorna; no.onclick = () => d.close(); d.onclose = () => d.remove(); d.showModal(); }
  async function controlla() { // l'app sul telefono resta aperta per giorni: quando torna davanti si guarda se è uscito qualcosa
    if (!elenco || giri || document.hidden || Date.now() - visto < 60000) return; visto = Date.now(); try { elenco = await (await fetch('elenco.json', { cache: 'no-store' })).json(); } catch { return; } mostra(); avviso(); }
  const conto = () => { let m = 0, t = 0; for (const f in elenco.file) { const n = elenco.file[f][1]; t += n; if (manca(f)) m += n; } return [m, t]; };
  const barra = () => { const [m, t] = conto(), a = elenco.app.slice(1), n = a.filter(([, l]) => !l.some(manca)).length; return [100 - m / t * 100, `${n} di ${a.length}`]; };
  let ult = 0; const dico = () => { if (!giri || performance.now() - ult < 200) return; ult = performance.now(); const [p, t] = barra(), i = box.querySelector('i'); if (i) { i.style.width = p + '%'; box.querySelector('b').textContent = t; } };

  const passi = ios ? ['Apri questa pagina con Safari.', 'Tocca Condividi, il quadrato con la freccia in su. Se non si vede, sta dentro i tre puntini in basso.', 'Scorri e scegli «Aggiungi alla schermata Home», poi «Aggiungi».', 'Apri Il Cassetto dalla nuova icona: con internet acceso scarica i giochi da solo.'] : ['Apri questa pagina con Chrome.', 'Tocca i tre puntini in alto a destra.', 'Scegli «Aggiungi a schermata Home», poi «Installa».', 'Apri Il Cassetto dalla nuova icona: con internet acceso scarica i giochi da solo.'];
  function guida() { if (invito) { invito.prompt(); invito = null; return; }
    const d = document.createElement('dialog'); d.id = 'guida'; d.className = 'finestrella'; d.innerHTML = `<h2>Mettilo sul telefono</h2><ol>${passi.map(t => `<li>${t}</li>`).join('')}</ol><button>Ho capito</button>`; document.body.append(d); d.onclick = e => { if (e.target === d || e.target.tagName === 'BUTTON') d.close(); }; d.onclose = () => d.remove(); d.showModal(); }

  function mostra() {
    if (!elenco) return; const [m] = conto(), metti = !installata && (ios || android || invito) ? b('metti', ios || android ? 'Mettilo sul telefono' : 'Installa') : ''; let t = '';
    if (giri) t = `<p>${agg ? 'Aggiorno i giochi' : 'Porto i giochi nel telefono'}: <b></b></p><div class="riga"><i></i></div>`;
    else if (fermo) t = `<p>${fermo === 'spazio' ? 'Non c’è abbastanza spazio libero per tutti i giochi. Quelli già presi funzionano.' : 'Il download si è fermato. Quello che è già arrivato resta.'}</p><div>${b('tutto', 'Riprendi')}</div>`;
    else if (nuova()) t = `<p>C’è una versione nuova dei giochi.</p><div>${b('agg', 'Aggiorna')}</div>`;
    else if (nuovo) t = '<p>Fatto: hai l’ultima versione, anche senza internet.</p>';
    else if (m) t = `<p>Tutti i giochi possono funzionare anche senza internet.</p><div>${metti}${b('tutto', `Scarica tutto, ${mb(m)}`)}</div>`;
    else if (finito === true && leggi('cassetto-detto') !== '1') { t = '<p>Fatto: adesso i giochi si aprono anche senza internet.</p>' + (metti ? `<div>${metti}</div>` : ''); scrivi('cassetto-detto', '1'); }
    else if (metti) t = `<p>I giochi sono già nel telefono.</p><div>${metti}</div>`;
    box.innerHTML = t; box.hidden = !t; if (giri) { ult = 0; dico(); }
    const q = i => document.getElementById('s-' + i); if (q('tutto')) q('tutto').onclick = tutto; if (q('agg')) q('agg').onclick = aggiorna; if (q('metti')) q('metti').onclick = guida;
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invito = e; mostra(); }); addEventListener('appinstalled', () => { invito = null; if (elenco) tutto(); });
  addEventListener('online', () => { if (fermo === 'rete') tutto(); else if (!elenco) parti(); });
  // un gioco aperto dal browser resta nel telefono anche se non si scarica tutto
  addEventListener('hashchange', () => { const l = elenco?.app.find(([k]) => k !== 'casa' && k === location.hash.slice(1)); if (!l) { ricarica(); controlla(); avviso(); } else if (!giri && !nuova()) coda = coda.catch(() => {}).then(() => app(elenco.app[0][1])).then(() => app(l[1])).then(mostra).catch(() => {}); });

  async function parti() {
    if (!('serviceWorker' in navigator) || !window.caches || !crypto.subtle) return;
    try { await navigator.serviceWorker.register('sw.js'); cassa = await caches.open('cassetto'); ho = await (await cassa.match(QUI + 'ho.json'))?.json() || {}; elenco = await (await fetch('elenco.json', { cache: 'no-store' })).json(); visto = Date.now(); } catch { return; }
    if (installata || leggi('cassetto-scorta')) { navigator.storage?.persist?.().catch(() => {}); if (conto()[0] && !piena()) return tutto(); }
    mostra(); avviso();
  }
  document.addEventListener('visibilitychange', controlla);
  parti();
}
