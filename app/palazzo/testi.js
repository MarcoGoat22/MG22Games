// Inquilini, mestieri, storie e frasi degli indizi
const TES = (() => {
  // mestiere: [lui, lei, tutti]
  const MEST = [['fornaio', 'fornaia', 'fornai'], ['postino', 'postina', 'postini'], ['cuoco', 'cuoca', 'cuochi'], ['vigile', 'vigile', 'vigili'], ['pittore', 'pittrice', 'pittori'], ['maestro', 'maestra', 'maestri'], ['idraulico', 'idraulica', 'idraulici'], ['fioraio', 'fioraia', 'fiorai'], ['barista', 'barista', 'baristi'], ['medico', 'medica', 'medici'], ['musicista', 'musicista', 'musicisti'], ['sarto', 'sarta', 'sarti']];
  const LUI = 'Aldo Bruno Carlo Dino Elio Furio Gino Igor Lino Nino Omar Pino Remo Sandro Tito Ugo Vito Zeno Ettore Fausto Guido Ivano Mirko Oreste'.split(' '), LEI = 'Ada Bianca Carla Dora Elsa Franca Gina Irma Lucia Mina Nives Olga Pia Rita Sonia Tina Vera Zoe Agata Berta Delia Fedora Iole Norma'.split(' ');
  const PIANI = ['al quarto piano', 'al terzo piano', 'al secondo piano', 'al primo piano', 'al piano terra'], SC = 'ABCD', T = s => s[0].toUpperCase() + s.slice(1);
  const STORIE = [
    ['Le lasagne sparite', 'Domenica, ore 13. Sul davanzale c\'era una teglia da otto. Adesso c\'è solo la teglia.', 'Hanno confessato con il ragù ancora sul mento.'],
    ['La festa sul tetto', 'Alle tre di notte qualcuno ballava sul tetto. Il lampadario del quarto piano non è più lo stesso.', 'Avevano ancora i coriandoli nelle scarpe.'],
    ['Il gatto a dieta', 'Il gatto del portinaio è a dieta, ma pesa due chili in più. Qualcuno gli passa di nascosto le polpette.', 'Il gatto nega tutto e chiede il bis.'],
    ['L\'ascensore al profumo di pesce', 'Da tre giorni l\'ascensore sa di fritto misto. Qualcuno sa, e tace.', 'Avevano pure il limone in tasca.'],
    ['Lo scherzo dei citofoni', 'Qualcuno suona i citofoni e scappa. Hanno tutti più di quarant\'anni.', 'Hanno promesso di smettere. Lunedì, forse.'],
    ['Il nano da giardino', 'Il nano del cortile è sparito. È arrivata una sua cartolina da Rimini.', 'Il nano è tornato abbronzato.'],
    ['La tombola truccata', 'Alla tombola di Natale sono usciti tre 47. Qualcuno ha messo le mani nel sacchetto.', 'Hanno restituito il premio: un prosciutto già iniziato.'],
    ['Karaoke di condominio', 'Alle due di notte partono le canzoni d\'amore, sempre stonate. Chi tiene il microfono?', 'Hanno chiuso in bellezza, con un ultimo acuto.'],
    ['Il wifi del terzo piano', 'La rete si chiama "Non rubatemi il wifi". Glielo stanno rubando.', 'La nuova password è lunga quarantadue lettere.'],
    ['La torta della nonna', 'Mancano sei fette di crostata, e la nonna ha contato le briciole.', 'La nonna li ha perdonati. La crostata era per loro.'],
    ['Pallone sul cofano', 'Un pallone, un\'ammaccatura e un coro di "io non c\'ero".', 'La partita finisce 3 a 2 per il carrozziere.'],
    ['Pioggia di calzini', 'Dal balcone piovono calzini spaiati sulla testa del postino. Mai due uguali.', 'Il postino ora ha un cassetto pieno di singoli.'],
    ['Il presepe senza pecore', 'Dal presepe del portone sono sparite tutte le pecore. Restano i pastori, perplessi.', 'Le pecore erano in vacanza su una mensola.'],
    ['La lotteria del pollo', 'Il pollo arrosto in palio è arrivato con una coscia sola.', 'Dicono che il pollo fosse già zoppo.'],
    ['Pittura fresca', 'C\'era scritto "pittura fresca". Ora sulla parete ci sono dita di ogni misura.', 'Le mani verdi parlavano da sole.'],
    ['Il cinema in cortile', 'Qualcuno ha raccontato a tutti il finale del film. Prima del film.', 'Condannati a guardare i titoli di coda in piedi.'],
    ['Peperoni all\'alba', 'Alle sei del mattino l\'androne sa di peperonata. Di nuovo.', 'La ricetta, però, l\'hanno chiesta tutti.'],
    ['Il cane che non esiste', 'Il regolamento vieta i cani. Eppure qualcuno abbaia, e qualcun altro lo copre.', 'Il cane si chiama Regolamento.'],
    ['Biciclette scambiate', 'Ogni mattina le biciclette del cortile hanno la sella di un\'altra.', 'Le selle sono tornate a casa. Quasi tutte.'],
    ['La mozzarella del lunedì', 'Dal frigo della sala riunioni sparisce la mozzarella. Ogni lunedì, alle undici.', 'Il siero sul pavimento portava fino alla loro porta.'],
    ['Il babbo abusivo', 'Quattro Babbi Natale sullo stesso pianerottolo. Nessuno di loro era invitato.', 'Le barbe erano di cotone, i regali no.'],
    ['Carnevale a novembre', 'Le scale sono piene di stelle filanti. È novembre.', 'Avevano sbagliato mese, ma con entusiasmo.'],
    ['L\'assemblea infinita', 'Qualcuno ha spostato avanti l\'orologio per chiudere prima l\'assemblea.', 'Hanno ricevuto tre voti di ringraziamento.'],
    ['Sugo sul soffitto', 'C\'è una macchia di sugo sul soffitto dell\'atrio, alta quattro metri. Come?', 'La spiegazione comprende un trampolino.']
  ];
  const NIENTE = ['Io dormivo. Dormo sempre.', 'Non so niente, ma ho un\'opinione su tutto.', 'Stavo innaffiando il basilico.', 'Chiedete al gatto, lui vede tutto.', 'Ero al telefono con mia sorella. Da martedì.', 'Le mie bollette? Ah, non era per quello.', 'Ho sentito dei passi. Erano i miei.', 'Posso solo dire che la mia parmigiana è migliore.', 'Ho gli occhiali appannati, passi più tardi.', 'Io mi faccio i fatti miei. Purtroppo.', 'Stavo guardando la partita. Meglio dimenticare.', 'Se cercate un testimone, quello lì sotto parla volentieri.'];
  const pl = (k, a, b) => k === 1 ? a : b;
  function zona(z, i, P) { const k = +z.slice(1); switch (z[0]) { case 'p': return PIANI[k]; case 's': return 'nella scala ' + SC[k]; case 'v': return k === i ? 'tra i miei vicini' : 'tra i vicini di ' + P[k].n; case 'j': { const m = MEST[P.mest[k]][2]; return (m === 'idraulici' ? 'tra gli ' : 'tra i ') + m; }; case 'u': return (k === i ? 'sopra di me' : 'sopra ' + P[k].n) + ', nella stessa scala,'; case 'd': return (k === i ? 'sotto di me' : 'sotto ' + P[k].n) + ', nella stessa scala,'; default: return 'nei quattro angoli del palazzo'; } }
  function frase(c, i, P, L) { const [t, a, b, k, j] = c, Z = x => zona(x, i, P), chi = x => x === i ? 'me' : P[x].n, quante = x => L.POP[L.zona(x, P.me)];
    switch (t) {
      case 'n': case 'i': { const q = quante(a), col = t === 'n', A = col ? 'colpevol' : 'innocent'; const TU = a[0] === 'j' || a[0] === 'v' ? T(Z(a).slice(4)) : T(Z(a)); if (b === 0) return `${TU} sono tutti ${col ? 'innocenti' : 'colpevoli'}.`; if (b === q) return `${TU} sono tutti ${A}i.`; return `${T(Z(a))} c${b === 1 ? `'è un solo ${A}e` : `i sono esattamente ${b} ${A}i`}.`; }
      case 'o': return `${T(Z(a))} i colpevoli sono in numero dispari.`;
      case 'q': { const w = +b.slice(1), d = w === i ? 'miei vicini' : 'vicini di ' + P[w].n, d1 = w === i ? 'mio vicino' : 'vicino di ' + P[w].n; return `${T(Z(a))} ci sono ${k} colpevoli${j === 0 ? `, ma nessuno di loro è ${d1}` : j === k ? `, e sono tutti ${d}` : j === 1 ? `, e uno solo di loro è ${d1}` : `, e ${j} di loro sono ${d}`}.`; }
      case 'c': { const x = +a.slice(1), y = +b.slice(1), s = x === i ? `Io e ${P[y].n} abbiamo` : y === i ? `Io e ${P[x].n} abbiamo` : `${P[x].n} e ${P[y].n} hanno`; return k === 0 ? s.replace(/abbiamo|hanno/, 'non $&') + ' nessun vicino colpevole in comune.' : `${s} ${k === 1 ? 'un solo vicino colpevole' : `esattamente ${k} vicini colpevoli`} in comune.`; }
      case '>': return `${T(Z(a))} ci sono più colpevoli che ${Z(b).replace('tra i vicini di', 'tra quelli di').replace('tra i miei vicini', 'tra i miei')}.`;
      case '=': return `${T(Z(a))} ci sono tanti colpevoli quanti ${Z(b).replace('tra i vicini di', 'tra quelli di')}. Almeno uno, comunque.`;
      case 'x': return `Tra ${chi(a)} e ${chi(b)} il colpevole è uno solo.`;
      case 'l': return `${T(Z(a))} i colpevoli sono almeno due, e stanno tutti ${a[0] === 'p' ? 'porta a porta' : 'uno sopra l\'altro'}, senza innocenti in mezzo.`;
      case 'g': return a === 'P' ? 'Su ogni piano c\'è almeno un colpevole.' : 'In ogni scala c\'è almeno un colpevole.';
      case 'm': return `${T(Z(a))} ci sono più colpevoli che ${a[0] === 'p' ? 'su qualunque altro piano' : 'in qualunque altra scala'}.`;
    } }
  return { MEST, LUI, LEI, STORIE, NIENTE, PIANI, SC, frase, T };
})();
if (typeof module !== 'undefined') module.exports = TES;
