// Reati: [prova (disegno), che cosa è successo, quando]
const REATI = [
  ['panettone', 'Il panettone della nonna è sparito dalla credenza. Restano solo i canditi.', 'tra le otto e le nove di sera'], ['panettone', 'Qualcuno ha dato un morso al panettone artigianale. Un morso solo, al centro.', 'la notte della Vigilia'],
  ['gnomo', 'Lo gnomo del vicino è stato rapito. È arrivata una cartolina: «Sto bene, non cercatemi».', 'sabato, prima dell\'alba'], ['gnomo', 'Tutti gli gnomi del quartiere sono stati girati di spalle.', 'domenica notte'],
  ['quadro', 'Al ritratto del sindaco sono spuntati i baffi.', 'durante la festa in municipio'], ['quadro', 'Un quadro famoso è stato sostituito con il disegno di un bambino. Se ne sono accorti dopo un mese.', 'un martedì pomeriggio'],
  ['coppa', 'La coppa del torneo di briscola non c\'è più. Al suo posto, un due di picche.', 'subito dopo la finale'], ['coppa', 'Qualcuno ha usato la coppa del campione per fare l\'insalata.', 'all\'ora di cena'],
  ['bici', 'La bicicletta del postino è stata ritrovata in cima a un albero.', 'giovedì, verso mezzogiorno'], ['bici', 'Il giro ciclistico del paese è stato deviato in un vigneto. Nessuno è tornato indietro.', 'domenica mattina'],
  ['parrucca', 'La parrucca del tenore è volata via a metà dell\'acuto. Con un filo da pesca.', 'alla prima dell\'opera'], ['parrucca', 'La statua della piazza si è svegliata con i capelli.', 'lunedì, molto presto'],
  ['pesce', 'Il pesce rosso del commissario è stato liberato nella fontana. Sembra felice.', 'durante il turno di notte'], ['pesce', 'Nell\'acquario del dentista sono comparsi dei pesci di plastica. Quelli veri sono in vacanza.', 'mercoledì, a orario chiuso'],
  ['salame', 'Il salame della sagra pesava dodici chili. Ora ne pesa quattro.', 'tra un liscio e l\'altro'], ['salame', 'Un salame è stato trovato nella cassetta delle lettere del club vegano.', 'la notte tra venerdì e sabato'],
  ['chitarra', 'Tutte le chitarre della spiaggia sono state scordate. Nessuno ha più suonato i soliti quattro accordi.', 'una notte di agosto'], ['chitarra', 'Qualcuno ha fatto una serenata alla finestra sbagliata. Per tre ore.', 'dopo mezzanotte'],
  ['tacchi', 'Al matrimonio è sparita una scarpa della sposa. E il testimone ride da solo.', 'prima del taglio della torta'], ['tacchi', 'Una scarpa col tacco è stata trovata dentro la torta di compleanno del capo.', 'venerdì, in ufficio']
];
// Alibi: [dove dicono di essere stati, domande adatte al posto]
const ALIBI = [
  ['al ristorante', ['Che cosa avete ordinato?', 'Chi ha pagato il conto?', 'Com\'era il cameriere?', 'Che cosa c\'era sul tavolo quando siete arrivati?', 'Avete preso il dolce? Quale?', 'Chi era seduto al tavolo accanto?']],
  ['al luna park', ['Su quale giostra siete saliti per prima?', 'Chi ha avuto paura?', 'Che cosa avete vinto?', 'Che cosa avete mangiato?', 'Quanto avete speso?', 'Che musica c\'era?']],
  ['al cinema', ['Che film era?', 'In che fila eravate?', 'Che cosa avete mangiato?', 'Chi si è addormentato?', 'Come finiva il film?', 'Chi ha disturbato in sala?']],
  ['al mare', ['Di che colore era l\'ombrellone?', 'Com\'era l\'acqua?', 'Chi ha fatto il bagno per primo?', 'Che cosa avete mangiato?', 'Chi si è scottato, e dove?', 'Che gioco avete fatto in spiaggia?']],
  ['in campeggio', ['Chi ha montato la tenda?', 'Che animale avete sentito di notte?', 'Che cosa avete dimenticato a casa?', 'Che cosa avete cucinato?', 'Di che colore era la tenda?', 'Chi ha russato?']],
  ['a un matrimonio', ['Come si chiamavano gli sposi?', 'Che regalo avete fatto?', 'Chi ha pianto?', 'Qual era il primo piatto?', 'Che canzone avete ballato?', 'Come eravate vestiti?']],
  ['in crociera', ['Come si chiamava la nave?', 'Dove avete fatto scalo?', 'Chi ha avuto mal di mare?', 'Che cosa avete fatto la sera?', 'Che numero aveva la cabina?', 'Com\'era il capitano?']],
  ['al museo', ['Che cosa c\'era in mostra?', 'Qual era l\'opera più brutta?', 'Che cosa avete comprato al negozio?', 'Chi si è annoiato per primo?', 'La guida che tipo era?', 'Quanto siete rimasti?']],
  ['al karaoke', ['Che canzone avete cantato?', 'Chi ha stonato di più?', 'Che cosa avete bevuto?', 'Come hanno reagito gli altri?', 'Chi ha cantato subito dopo di voi?', 'Avete vinto qualcosa?']],
  ['alle terme', ['Quanto era calda l\'acqua?', 'Che massaggio avete scelto?', 'Di che colore erano gli accappatoi?', 'Chi avete incontrato in piscina?', 'Che cosa avete mangiato dopo?', 'Chi si è addormentato?']],
  ['in montagna', ['Quanto avete camminato?', 'Che animale avete visto?', 'Che cosa c\'era nei panini?', 'Chi si è lamentato di più?', 'Come si chiamava il rifugio?', 'Che cosa avete trovato in cima?']],
  ['a un concerto', ['Chi suonava?', 'Qual è stata l\'ultima canzone?', 'Dove eravate, sotto il palco o in fondo?', 'Che cosa avete perso?', 'Quanto costava da bere?', 'Chi ha cantato più forte?']],
  ['in treno', ['Dove andavate?', 'Quanto ritardo aveva?', 'Chi era seduto di fronte a voi?', 'Chi stava al finestrino?', 'Che cosa avete mangiato?', 'Che cosa avete detto al controllore?']],
  ['a un corso di cucina', ['Che piatto avete preparato?', 'Chi ha bruciato qualcosa?', 'Come si chiamava lo chef?', 'Che ingrediente mancava?', 'Di che colore era il grembiule?', 'Chi ha assaggiato per primo?']],
  ['in un negozio di mobili', ['Che mobile avete comprato?', 'Su che cosa avete litigato?', 'Quanto siete rimasti dentro?', 'Che cosa avete mangiato?', 'Come lo avete portato a casa?', 'Quante viti sono avanzate?']],
  ['allo zoo', ['Quale animale avete visto per primo?', 'Che cosa ha fatto la scimmia?', 'Chi ha avuto paura, e di che cosa?', 'Che gelato avete preso?', 'Quale gabbia era vuota?', 'Che foto avete fatto?']],
  ['in palestra', ['Che attrezzo avete usato?', 'Chi si è fermato per primo?', 'Che musica c\'era?', 'Di che colore era la vostra maglietta?', 'Com\'era l\'istruttore?', 'Che cosa avete mangiato appena usciti?']],
  ['a pescare', ['Quanti pesci avete preso?', 'Che esca avete usato?', 'Chi è caduto in acqua?', 'A che ora siete arrivati?', 'Di che cosa avete parlato?', 'Che cosa avete pescato che non era un pesce?']]
];
const COMUNI = {
  tranquillo: ['Che tempo faceva?', 'A che ora siete arrivati?', 'Come ci siete andati?', 'Chi guidava?', 'Chi ha avuto l\'idea?', 'Com\'era vestito il tuo complice?', 'Chi avete incontrato per caso?', 'Qual è stato il momento più bello?', 'Che cosa avete dimenticato lì?', 'Perché siete andati via?', 'Chi ha telefonato mentre eravate lì?', 'Di che cosa avete discusso?', 'Quanto avete speso in tutto?', 'Che cosa ti ha detto appena siete usciti?', 'Dove avete parcheggiato?'],
  pungente: ['Quale bugia avete raccontato, quella sera?', 'Chi dei due ha bevuto di più?', 'Di chi avete parlato male?', 'Che cosa ha fatto di imbarazzante il tuo complice?', 'Chi avete finto di non vedere?', 'Chi ha provato a non pagare?', 'Chi dei due ha guardato di più il telefono?', 'Con chi ha flirtato il tuo complice?', 'Che cosa vi siete promessi di non dire a nessuno?', 'Chi dei due mentirebbe meglio alla polizia?', 'Che scusa avete usato per andarvene?', 'Quale difetto del tuo complice è saltato fuori?']
};
const PROMEMORIA = ['Chi ha avuto l\'idea?', 'A che ora?', 'Che cosa avete mangiato?', 'Chi ha pagato?', 'Com\'eravate vestiti?', 'Chi avete incontrato?', 'Che cosa è andato storto?', 'Come siete tornati?'];
