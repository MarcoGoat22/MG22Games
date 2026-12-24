// Ruoli: nome, articolo, squadra (l = lupi, p = paese, g = da solo), che cosa fa
const RUOLI = {
  lupo: ['Lupo', 'un lupo', 'l', 'Di notte scegli chi sparisce. Di giorno fai la faccia più innocente che hai.'],
  veggente: ['Veggente', 'la veggente', 'p', 'Ogni notte guardi nella sfera e scopri se una persona è un lupo.'],
  guardia: ['Guardia', 'la guardia', 'p', 'Ogni notte proteggi una casa. Mai la stessa due notti di fila.'],
  gatto: ['Gatto', 'il gatto', 'p', 'Hai più vite degli altri: la prima volta che il lupo ti trova, gli scappi.'],
  cacciatore: ['Cacciatore', 'il cacciatore', 'p', 'Se esci dal gioco, puoi portare con te una persona a scelta.'],
  giullare: ['Giullare', 'il giullare', 'g', 'Vuoi farti cacciare dal paese. Se ti votano, vinci tu, e solo tu.'],
  ladro: ['Ladro', 'il ladro', 'p', 'Stanotte scambi la tua carta con quella di un altro, e guardi che cosa sei diventato.'],
  folletto: ['Folletto', 'il folletto', 'p', 'Stanotte scambi le carte di due persone. Loro non lo sapranno.'],
  paesano: ['Paesano', 'un paesano', 'p', 'Non hai poteri, ma hai naso e lingua. Trova i lupi prima che restino soli.']
};
// {x} = chi è sparito
const SPARITI = {
  tranquillo: ['Di {x} restano solo le pantofole, ancora tiepide.', '{x} non ha risposto alla porta. La zuppa è ancora sul fuoco.', 'La sedia di {x} dondola da sola. Sul tavolo, un ciuffo di pelo grigio.', '{x} è uscito a prendere la legna. La legna c\'è, {x} no.', 'Nella neve, le impronte di {x} si fermano a metà strada.', 'Hanno trovato il berretto di {x} in cima a un pino.', '{x} aveva detto: «Sarà il vento». Non era il vento.', 'La finestra di {x} è aperta. E qualcuno ha finito tutta la torta.', 'Il cane di {x} indossa il suo cappotto. Brutto segno.', '{x} manca all\'appello. Il campanaro giura di aver sentito un rutto.', 'A casa di {x} la candela è spenta e il letto è pieno di peli.', 'Stanotte {x} ha fatto conoscenza con il lupo. Molto da vicino.'],
  pungente: ['{x} è stata la cena. Voi, a quanto pare, i testimoni distratti.', 'Il lupo ha scelto {x}. Qualcuno al tavolo ha tirato un sospiro di sollievo: chi?', 'Di {x} resta un bottone. Chi lo ha criticato di più, ieri, oggi non ha niente da dire?', '{x} ha urlato. Avete sentito tutti, e tutti vi siete girati dall\'altra parte.', '{x} non c\'è più. Guardatevi in faccia: uno di voi ha ancora fame.', 'Addio {x}. Il lupo manda i complimenti e chiede il sale.', '{x} si fidava della persona sbagliata. È seduta qui.', 'Il lupo dice che {x} era un po\' stopposo. Chi sta ridendo?', '{x} aveva ragione su tutto. Peccato: adesso non può più dirlo.', 'Hanno trovato {x} nel pozzo, offeso ma digerito a metà.', 'Per {x} niente colazione. Per il lupo, invece, abbondante.', '{x} è sparito. E c\'è chi al tavolo ha già un alibi pronto. Sospetto, no?']
};
const SALVI = ['Il lupo ha bussato, ma ha trovato la guardia. Notte in bianco per tutti e due.', 'Graffi sulla porta, neve smossa, nessuno sparito. Qualcuno ha avuto molta fortuna.', 'Un ululato, una corsa, una porta che sbatte. Stamattina ci siete tutti.', 'Il lupo è tornato a casa a stomaco vuoto. Ed è di pessimo umore.'];
const PRIMA = ['I lupi si sono soltanto annusati. Da domani fanno sul serio.', 'Notte tranquilla. Ma qualcuno, tra voi, ha sorriso al buio.', 'Nessuno è sparito. I lupi adesso sanno chi sono. Voi no.'];
const SOGNI = ['Hai sognato una pecora che ti guardava male.', 'Dormi come un sasso. Un sasso sospettoso.', 'Fuori nevica. Dentro qualcuno finge di dormire.', 'Hai sentito un passo. Forse era il tuo cuore.', 'Metti una sedia contro la porta. Non si sa mai.', 'La candela trema. Tu un po\' meno.', 'Domani guarda bene chi parla troppo.', 'Domani guarda bene chi non parla mai.', 'Il gatto è sul tetto. Lui sa tutto.', 'Un ululato lontano. O era lo stomaco del vicino?', 'Ti rigiri nel letto. Quella faccia non ti convince.', 'Chiudi gli occhi. Uno solo.'];
const DISCUTERE = {
  tranquillo: ['Chi ha dormito bene? Raccontatelo, uno per uno.', 'Ognuno dica di chi si fida di più. In fretta.', 'Chi oggi è più silenzioso del solito?', 'Fate un giro: «Io non sono il lupo perché…»', 'Chi ha cambiato idea da ieri? Dica perché.', 'Se il lupo fosse alla tua sinistra, te ne accorgeresti?'],
  pungente: ['Ognuno accusi qualcuno, guardandolo negli occhi.', 'Chi al tavolo mente meglio nella vita vera? Partite da lì.', 'Chi si è difeso prima ancora di essere accusato?', 'Dite il nome di chi non vi manca, se sparisce.', 'Chi ride quando è nervoso? Ecco.', 'Chi sta seguendo il gruppo per non farsi notare?']
};
const UNA = { veggente: 'Stanotte guardi nella sfera la carta di una persona.', lupo: 'Si vota una volta sola. Fai la faccia più innocente che hai.' };
