// Fine partita comune ai giochi nuovi: un titolo scherzoso per tutti e una penitenza per l'ultimo.
// FESTA.titoli(giocatori, regole): regole = [[titolo, perché, valore(i)], ...]; ognuno prende il titolo in cui spicca, senza doppioni.
const FESTA = (() => {
  const PENE = {
    tranquillo: ['Prepara il caffè, o il tè, per tutti.', 'Fai un complimento sincero a ogni persona al tavolo.', 'Parla in rima fino alla prossima partita.', 'Racconta la tua figuraccia più innocente.', 'Canta il ritornello che scelgono gli altri.', 'Imita un animale finché qualcuno lo indovina.', 'Per dieci minuti chiama tutti «eccellenza».', 'Fai da cameriere per il prossimo giro.', 'Balla venti secondi senza musica.', 'Racconta una barzelletta. Se nessuno ride, un\'altra.', 'Leggi l\'ultimo messaggio che hai ricevuto con voce da telegiornale.', 'Cammina fino alla porta e ritorno come in passerella.', 'Fai la telecronaca di quello che fa la persona alla tua destra.', 'Tieni un discorso di ringraziamento, come se avessi vinto un premio.', 'Disegna a occhi chiusi il ritratto di chi ha vinto.', 'Di\' tre cose belle sulla persona che ti ha battuto.'],
    pungente: ['Fai vedere l\'ultima foto che hai nel telefono.', 'Leggi ad alta voce la tua ultima ricerca su internet.', 'Gli altri scelgono il tuo stato per un\'ora.', 'Confessa una bugia che hai detto a qualcuno al tavolo.', 'Imita una persona presente finché gli altri capiscono chi è.', 'Manda un vocale cantato alla quarta persona della tua rubrica.', 'Racconta il tuo peggior appuntamento, senza nomi.', 'Di\' chi al tavolo porteresti su un\'isola deserta. E chi no.', 'Rispondi sinceramente a una domanda scelta da chi ha vinto.', 'Fai leggere a tutti l\'ultimo messaggio che hai mandato.', 'Di\' un difetto di chi ha vinto, con molta eleganza.', 'Scrivi «ti devo parlare» a un amico e aspetta due minuti.', 'Chi ha vinto ti dà un soprannome: vale per tutta la sera.', 'Racconta la cosa più infantile che fai ancora.', 'Fai una dichiarazione d\'amore a un oggetto della stanza.', 'Ammetti qual è il regalo che hai riciclato.']
  };
  const penitenza = tono => { const l = PENE[tono] || PENE.tranquillo; return l[K.caso(l.length)]; };
  function titoli(n, regole, base) { // prima i titoli più meritati; chi resta prende uno di quelli generici
    const c = []; regole.forEach((r, k) => { for (let i = 0; i < n; i++) { const v = r[2](i), altri = Math.max(0, ...Array.from({ length: n }, (_, j) => j === i ? 0 : r[2](j))); if (v > 0) c.push({ i, k, s: v - altri + v * .1 + (regole.length - k) * .001 }); } });
    c.sort((a, b) => b.s - a.s); const t = {}, presi = new Set(); for (const x of c) if (!(x.i in t) && !presi.has(x.k)) { t[x.i] = [regole[x.k][0], regole[x.k][1]]; presi.add(x.k); }
    const g = K.mischia(base); for (let i = 0; i < n; i++) t[i] ||= g.pop() || base[0]; return t;
  }
  return { penitenza, titoli };
})();
