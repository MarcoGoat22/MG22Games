// Il Solito: accensione e battito del gioco.
(function (G) {
'use strict';
const { M, C, UI: U, SALVA: Sa, AUDIO: Au } = G, att = document.getElementById('attesa'); let prima = performance.now(), giro = false;
C.monta(document.getElementById('scena')); U.monta(); C.v.fuori.porta.addEventListener('click', () => U.apri());
function battito(ora) { requestAnimationFrame(battito); let dt = (ora - prima) / 1000; prima = ora; if (!giro) return; if (dt > 25) { assente(dt); return; } while (dt > 0) { const p = Math.min(.25, dt); M.avanza(p); dt -= p; } C.fotogramma(.016, ora); U.fotogramma(.016 * Math.max(1, Math.round((ora - (battito.u || ora)) / 16)), ora); battito.u = ora; }
function assente(s) { if (M.pausa || U.inArredo || U.inMappa) return; const r = M.assenza(s); if (!r) return; C.pulisci(); M.di('vassoio'); M.di('tavoli'); U.comandi(); if (s > 180 || r.chiuso) U.ritorno(r); }
async function comincia() {
  const r = await Sa.carica(); if (r.errore && !r.S) { att.classList.add('ferma'); att.querySelector('p').textContent = 'Non riesco a leggere la partita salvata. Controlla la connessione e riprova: non ho toccato nulla.'; const b = document.createElement('button'); b.className = 'b pieno'; b.textContent = 'Riprova'; b.onclick = () => location.reload(); att.appendChild(b); return; }
  let ritorno = null; if (r.S) { M.carica(r.S); const s = (Date.now() - (M.S.ultimo || Date.now())) / 1000; if (M.S.fase === 'aperto' || M.S.fase === 'chiude') { const q = M.S.fase; M.S.fase = q; ritorno = M.assenza(s); } } else { Sa.fermo(true); M.nuova({ chi: 'leo' }); } // finché non ha scelto, non si salva niente
  const primaVolta = !r.S; const chiuso = M.S.fase === 'chiuso', dentro = M.S.fase === 'aperto' || M.S.fase === 'chiude'; if (r.errore) U.avviso('Non riesco a salvare online: continuo con la copia di questo dispositivo.', '', 6000);
  C.sistema(); U.pulisciB(); let dove = 'sala'; try { const q = localStorage.getItem('il-solito-vista'); if (dentro && (q === 'banco' || q === 'tavolo' && M.conCompagnia())) dove = q; } catch (e) { /* si parte dalla sala */ } await C.vai(dentro || chiuso ? dove : 'fuori', true); if (dentro && M.S.tut < 9 && M.vista !== 'banco') await C.vai('banco', true); giro = true; U.comandi(); if (chiuso) hudChiuso(); att.classList.add('va'); setTimeout(() => att.remove(), 700);
  if (primaVolta) { document.body.classList.add('prima'); const o = await U.inizio(); document.body.classList.remove('prima'); M.nuova(o); Sa.fermo(false); C.aggiorna(0); M.di('salva'); U.comandi(); U.mattina(); } else if (ritorno) { if (ritorno.chiuso || ritorno.cl > 6) U.ritorno(ritorno); } else if (chiuso) { if (M.inCrisi()) U.crisi(); else U.scontrino(); } else if (!dentro) U.mattina();
  if (dentro) { U.guida1(); if (M.S.tut < 8 && M.S.tut > 0) rimettiCliente(); } C.anticipa(); Sa.ascolta(altrove);
  // i suoni partono solo dopo un tocco
  const su = () => { if (M.S.musica) Au.setMusica(true); if (M.S.ambiente) Au.setAmbiente(true); removeEventListener('pointerdown', su); }; addEventListener('pointerdown', su);
}
const hudChiuso = () => {}; function rimettiCliente() { const t = M.S.tut, o = t < 5 ? ['caffe'] : t < 7 ? ['cornetto'] : ['cappuccino']; M.S.tut = t < 5 ? 1 : t < 7 ? 5 : 7; M.nuovoCliente({ ordine: o, car: 'gentile' }); U.guida1(); }
function altrove() { Sa.fermo(true); giro = false; U.scheda('piccola', s => { const h = document.createElement('h2'); h.textContent = 'Il bar è aperto da un’altra parte'; const p = document.createElement('p'); p.textContent = 'Stai giocando in un’altra finestra o su un altro dispositivo. Per continuare qui, riprendi da dove sei arrivato.'; const b = document.createElement('button'); b.className = 'b pieno'; b.textContent = 'Continua qui'; b.onclick = () => location.reload(); s.append(h, p, b); }); }
requestAnimationFrame(battito); comincia().catch(e => { console.error(e); att.querySelector('p').textContent = 'Qualcosa non è partito. Ricarica la pagina.'; });
})(window.IS = window.IS || {});
