// Si parte: scena, tasti, salvataggio, e lo stato della pagina se l'artefatto viene aggiornato mentre e' aperto.
SV.apri(); V.avvia($('#mondo')); S = SV.mia; mondoSede(); tastiSuono(); disTitolo();
{ const h = window.claude?.hot; h?.snapshot?.(() => ({ v: U.v === 'sede' && S && !S.finto ? 'sede' : 'titolo' })); const r = d => { if (d?.v === 'sede' && SV.mia) { S = SV.mia; sede(false); } }; h?.ready ? h.ready(r) : r(h?.data); }
SV.collega(() => { if (U.v === 'titolo' && $('#velo').hidden) { S = SV.mia; mondoSede(); disTitolo(); } });
requestAnimationFrame(giro);
