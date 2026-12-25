// Copia dei salvataggi di tutti i giochi in un file solo: si tiene al sicuro o si porta su un altro telefono. Sta in fondo al diario, solo nel sito.
{
  const NO = /^cassetto-(scorta|detto|nuovo)$/, MARCA = 'il-cassetto/1'; // quelli dicono che cosa è scaricato in questo telefono: non si copiano
  const testo = () => { const v = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!NO.test(k)) v[k] = localStorage.getItem(k); } return JSON.stringify({ che: MARCA, quando: new Date().toISOString(), v }); };
  CASSETTO.inDiario = c => {
    const s = document.createElement('section'); s.className = 'copia'; s.innerHTML = '<h3>Copia dei salvataggi</h3><p>Partite, punteggi, note e gatto stanno solo in questo telefono. Con una copia li tieni al sicuro, o li porti su un altro telefono. I fogli di Fotocopia non ci entrano: salvali da lì.</p><div class="due"><button data-k="fai">Fai una copia</button><button data-k="rimetti">Rimetti una copia</button></div><input type="file" accept=".txt,text/plain" hidden><p class="esito" role="status"></p>'; c.append(s);
    const e = s.querySelector('.esito'), i = s.querySelector('input'); let pronta = null;
    s.onclick = async ev => { const k = ev.target.closest('button')?.dataset.k; if (k === 'rimetti') { i.value = ''; i.click(); }
      if (k === 'si') { let n = 0; try { for (const [a, b] of Object.entries(pronta.v)) { localStorage.setItem(a, b); n++; } } catch { e.textContent = `Non c’è abbastanza spazio: rimessi ${n} salvataggi su ${Object.keys(pronta.v).length}.`; return; } history.replaceState(null, '', '#casa'); location.reload(); }
      if (k === 'no') { pronta = null; e.textContent = ''; }
      if (k === 'fai') { const o = new Date(), nome = `cassetto-${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, '0')}-${String(o.getDate()).padStart(2, '0')}.txt`, f = new File([testo()], nome, { type: 'text/plain' });
        if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); e.textContent = 'Fatto. Per tenerla sul telefono scegli «Salva su File».'; return; } catch (x) { if (x.name === 'AbortError') return; } }
        const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); e.textContent = `Fatto: la copia si chiama ${nome}.`; } };
    i.onchange = async () => { const f = i.files[0]; if (!f) return; try { const x = JSON.parse(await f.text()); if (x.che !== MARCA || !x.v || typeof x.v !== 'object') throw 0; x.v = Object.fromEntries(Object.entries(x.v).filter(([k, v]) => typeof v === 'string' && !NO.test(k))); pronta = x; } catch { e.textContent = 'Questo file non è una copia del Cassetto. Cercane uno che si chiama cassetto- e una data.'; return; }
      const q = new Date(pronta.quando), g = isNaN(q) ? '' : ' del ' + q.toLocaleDateString('it', { day: 'numeric', month: 'long', year: 'numeric' });
      e.innerHTML = `Rimetto la copia${g}? Prende il posto dei salvataggi che ci sono adesso.<span class="due" style="margin-top:10px"><button data-k="si">Rimettila</button><button data-k="no">Lascia stare</button></span>`; e.scrollIntoView({ block: 'nearest' }); };
  };
}
