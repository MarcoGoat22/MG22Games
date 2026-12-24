// Momenti chiave: la partita si ferma e decide il mister. {p} = chi ha la palla, {q} = compagno, {d} = avversario.
// opzione: [testo, quale valore conta (0 attacco, 1 tecnica, 2 difesa, 3 fisico), bonus, finale disegnato]
const MOMENTI = {
  solo: { tipo: 'filtrante', v: [
    { cue: '{p} è solo. Il portiere esce di corsa e lascia la porta vuota alle spalle.', o: [['Pallonetto', 1, .16, 'pallonetto'], ['Tira forte', 0, -.06, 'tiro'], ['Scarta il portiere', 1, .02, 'dribbling']] },
    { cue: '{p} è solo. Il portiere resta piantato sulla linea.', o: [['Pallonetto', 1, -.17, 'pallonetto'], ['Piazzala nell\'angolo', 0, .14, 'tiro'], ['Scarta il portiere', 1, -.04, 'dribbling']] },
    { cue: '{p} è solo, ma {d} sta rientrando a tutta velocità.', o: [['Tira subito', 0, .12, 'tiro'], ['Aspetta il momento', 1, -.16, 'dribbling'], ['Proteggi e gira', 3, .02, 'tiro']] },
    { cue: '{p} è solo. Il portiere è grande e grosso, ma esce lento e con le gambe larghe.', o: [['Rasoterra in mezzo alle gambe', 0, .14, 'tiro'], ['Pallonetto', 1, -.08, 'pallonetto'], ['Scarta il portiere', 1, .05, 'dribbling']] },
    { cue: '{p} è solo. {d} gli chiude la strada verso il centro.', o: [['Diagonale rasoterra', 0, .13, 'tiro'], ['Rientra verso il centro', 1, -.14, 'dribbling'], ['Pallonetto', 1, -.03, 'pallonetto']] },
    { cue: '{p} è solo. Il portiere si è già buttato a terra, con troppo anticipo.', o: [['Scarta il portiere', 1, .16, 'dribbling'], ['Tira rasoterra', 0, -.15, 'tiro'], ['Pallonetto', 1, .05, 'pallonetto']] },
    { cue: '{p} è solo, ma il pallone rimbalza alto davanti ai suoi piedi.', o: [['Tocco morbido sopra il portiere', 1, .15, 'pallonetto'], ['Botta al volo', 0, -.09, 'tiro'], ['Mettila giù con calma', 1, -.05, 'dribbling']] },
    { cue: '{p} è solo contro il portiere. {d} lo tiene per la maglia, ma non basta.', o: [['Usa il fisico e calcia', 3, .13, 'tiro'], ['Tocco sotto', 1, -.06, 'pallonetto'], ['Prova a dribblare', 1, -.12, 'dribbling']] } ] },
  due: { tipo: 'contropiede', v: [
    { cue: 'Due contro uno. {d} va incontro a {p} e si dimentica di {q}.', o: [['Passa a {q}', 1, .17, 'assist'], ['Tira', 0, -.07, 'tiro'], ['Salta {d}', 1, -.03, 'dribbling']] },
    { cue: 'Due contro uno. {d} si è incollato a {q} e lascia spazio.', o: [['Passa a {q}', 1, -.16, 'assist'], ['Vai fino in fondo', 0, .15, 'tiro'], ['Finta e tira', 1, .05, 'tiro']] },
    { cue: 'Due contro uno. {d} sta a metà strada e non sa chi prendere.', o: [['Finta e tira', 1, .13, 'tiro'], ['Passa subito a {q}', 1, .02, 'assist'], ['Corri dritto su {d}', 3, -.12, 'dribbling']] },
    { cue: 'Due contro uno. {q} è in fuorigioco di un passo.', o: [['Vai da solo', 0, .14, 'tiro'], ['Passa a {q}', 1, -.2, 'assist'], ['Salta {d}', 1, .04, 'dribbling']] },
    { cue: 'Due contro uno. Il portiere è già tutto dalla parte di {p}.', o: [['Passa a {q}', 1, .18, 'assist'], ['Tira sul primo palo', 0, -.13, 'tiro'], ['Pallonetto', 1, -.02, 'pallonetto']] },
    { cue: 'Due contro uno. {d} si butta in scivolata, in ritardo.', o: [['Saltalo e vai', 1, .15, 'dribbling'], ['Tira di prima', 0, -.05, 'tiro'], ['Passa a {q}', 1, .02, 'assist']] },
    { cue: 'Contropiede. Il portiere si è spinto avanti e adesso arretra di corsa.', o: [['Pallonetto da lontano', 1, .17, 'pallonetto'], ['Avanza ancora', 1, -.05, 'dribbling'], ['Passa a {q}', 1, 0, 'assist']] } ] },
  fondo: { tipo: 'cross', v: [
    { cue: '{p} è sul fondo. La difesa si è ammassata sul primo palo.', o: [['Cross sul secondo palo', 1, .15, 'testa'], ['Primo palo', 1, -.14, 'testa'], ['Palla dietro a {q}', 1, .03, 'assist']] },
    { cue: '{p} è sul fondo. Sono tutti schiacciati in area piccola, il limite è libero.', o: [['Cross alto', 1, -.12, 'testa'], ['Palla dietro a {q}', 1, .16, 'assist'], ['Entra in area', 1, .01, 'dribbling']] },
    { cue: '{p} è sul fondo. {q} è il più alto di tutti in area.', o: [['Cross alto per {q}', 3, .13, 'testa'], ['Rasoterra veloce', 1, 0, 'assist'], ['Tira tu', 0, -.13, 'tiro']] },
    { cue: '{p} è sul fondo. Il portiere è uscito a vuoto e la porta è scoperta.', o: [['Tira tu, da posizione stretta', 0, .13, 'tiro'], ['Cross alto', 1, -.07, 'testa'], ['Palla dietro a {q}', 1, .02, 'assist']] },
    { cue: '{p} è sul fondo. I centrali sono altissimi, ma lenti a girarsi.', o: [['Rasoterra veloce', 1, .15, 'assist'], ['Cross alto per {q}', 3, -.15, 'testa'], ['Entra in area', 1, .02, 'dribbling']] },
    { cue: '{p} è sul fondo. {d} si aspetta il cross e ha già alzato la gamba.', o: [['Finta e dentro', 1, .15, 'dribbling'], ['Cross subito', 1, -.14, 'testa'], ['Palla dietro a {q}', 1, .02, 'assist']] },
    { cue: '{p} alza la testa: {q} arriva in corsa da dietro e nessuno lo ha visto.', o: [['Palla dietro a {q}', 1, .15, 'assist'], ['Cross sul primo palo', 1, -.06, 'testa'], ['Tira tu', 0, -.1, 'tiro']] },
    { cue: '{p} è sul fondo. Il portiere resta attaccato alla linea e lascia l\'area ai suoi.', o: [['Cross teso davanti alla porta', 1, .14, 'testa'], ['Tira tu', 0, -.13, 'tiro'], ['Palla dietro a {q}', 1, .02, 'assist']] } ] },
  limite: { tipo: 'fuori', v: [
    { cue: 'Palla a {p} al limite. La difesa sale tutta insieme.', o: [['Filtrante per {q}', 1, .15, 'assist'], ['Tiro a giro', 0, 0, 'tiro'], ['Avanza ancora', 1, -.12, 'dribbling']] },
    { cue: 'Palla a {p} al limite. Il portiere è coperto da una selva di gambe.', o: [['Tira subito', 0, .15, 'tiro'], ['Filtrante per {q}', 1, -.12, 'assist'], ['Cerca il dribbling', 1, -.04, 'dribbling']] },
    { cue: 'Palla a {p} al limite. Il portiere è fuori dai pali, tre passi avanti.', o: [['Pallonetto', 1, .15, 'pallonetto'], ['Tiro rasoterra', 0, -.07, 'tiro'], ['Filtrante per {q}', 1, -.01, 'assist']] },
    { cue: 'Palla a {p} al limite. {d} si avvicina piano e lascia due metri.', o: [['Tiro a giro', 0, .14, 'tiro'], ['Punta {d}', 1, -.08, 'dribbling'], ['Filtrante per {q}', 1, .01, 'assist']] },
    { cue: 'Palla a {p} al limite. {d} arriva come un treno, tutto sbilanciato.', o: [['Lascialo passare e avanza', 1, .15, 'dribbling'], ['Tira subito', 0, -.11, 'tiro'], ['Filtrante per {q}', 1, .02, 'assist']] },
    { cue: 'Palla a {p} al limite. Sono tutti chiusi in area, in dieci dietro la palla.', o: [['Botta da fuori', 0, .13, 'tiro'], ['Filtrante per {q}', 1, -.15, 'assist'], ['Avanza ancora', 1, -.06, 'dribbling']] },
    { cue: 'Palla a {p} al limite. {q} gli gira alle spalle e si porta via due difensori.', o: [['Avanza nello spazio', 1, .14, 'dribbling'], ['Passa a {q}', 1, -.13, 'assist'], ['Tiro a giro', 0, .03, 'tiro']] } ] },
  punizione: { tipo: 'punizione', v: [
    { cue: 'Punizione dal limite. Il portiere ha già fatto un passo verso la barriera.', o: [['Sul palo del portiere', 0, .15, 'punizione'], ['Sopra la barriera', 1, -.08, 'punizione'], ['Schema per {q}', 1, .01, 'testa']] },
    { cue: 'Punizione dal limite. La barriera è bassa e un po\' storta.', o: [['Sopra la barriera', 1, .15, 'punizione'], ['Sul palo del portiere', 0, -.09, 'punizione'], ['Schema per {q}', 1, 0, 'testa']] },
    { cue: 'Punizione dal limite. Saltano in cinque: sotto la barriera c\'è un corridoio.', o: [['Rasoterra sotto la barriera', 1, .16, 'punizione'], ['Sopra la barriera', 1, -.05, 'punizione'], ['Botta di potenza', 0, -.02, 'punizione']] },
    { cue: 'Punizione dal limite. Barriera altissima, ma il portiere è piccolo e sta al centro.', o: [['Sul palo del portiere', 0, .13, 'punizione'], ['Sopra la barriera', 1, -.09, 'punizione'], ['Botta di potenza', 0, .02, 'punizione']] },
    { cue: 'Punizione dal limite. Guardano tutti il pallone e nessuno segue {q}.', o: [['Schema per {q}', 1, .17, 'testa'], ['Sopra la barriera', 1, -.03, 'punizione'], ['Botta di potenza', 0, -.06, 'punizione']] },
    { cue: 'Punizione dal limite. Il portiere è coperto dai suoi: non vede partire la palla.', o: [['Botta di potenza', 0, .15, 'punizione'], ['Schema per {q}', 1, -.06, 'testa'], ['Sopra la barriera', 1, .02, 'punizione']] } ] },
  angolo: { tipo: 'angolo', v: [
    { cue: 'Angolo. Marcano a uomo, tutti attaccati alle maglie.', o: [['Blocco e secondo palo', 3, .14, 'testa'], ['Palla in mezzo', 3, -.06, 'testa'], ['Angolo corto', 1, 0, 'tiro']] },
    { cue: 'Angolo. Difendono a zona e nessuno esce sulla palla corta.', o: [['Angolo corto', 1, .13, 'tiro'], ['Palla in mezzo', 3, -.04, 'testa'], ['Secondo palo', 3, -.02, 'testa']] },
    { cue: 'Angolo. Il portiere è incollato alla linea, davanti a lui c\'è un buco.', o: [['Palla tesa in mezzo', 3, .14, 'testa'], ['Secondo palo', 3, -.05, 'testa'], ['Angolo corto', 1, -.02, 'tiro']] },
    { cue: 'Angolo. Sul secondo palo è rimasto solo il loro terzino, il più basso.', o: [['Secondo palo', 3, .15, 'testa'], ['Palla in mezzo', 3, -.05, 'testa'], ['Angolo corto', 1, -.03, 'tiro']] },
    { cue: 'Angolo. Sono tutti dentro l\'area piccola e il limite è deserto.', o: [['Fuori per il tiro al volo', 0, .14, 'tiro'], ['Palla in mezzo', 3, -.12, 'testa'], ['Blocco e secondo palo', 3, .01, 'testa']] } ] }
};
// quando attaccano loro: il numero alto e' piu' sicuro. giallo: rischio cartellino
const DIFESE = {
  solo: { tipo: 'filtrante', v: [
    { cue: '{p} è scappato via da solo. Ha allungato troppo la palla.', o: [['Portiere, esci!', .17], ['Resta in porta', -.12], ['Rincorri da dietro', .01]] },
    { cue: '{p} è scappato via da solo, palla incollata al piede.', o: [['Portiere, esci!', -.12], ['Chiudi lo specchio', .14], ['Fallo tattico', .04, 'giallo']] },
    { cue: '{p} è solo. È destro, ma la palla è finita sul sinistro.', o: [['Lasciagli il sinistro', .15], ['Portiere, esci!', -.05], ['Fallo tattico', .06, 'giallo']] },
    { cue: '{p} è solo e ha già alzato la testa: cerca il pallonetto.', o: [['Resta in porta', .16], ['Portiere, esci!', -.15], ['Rincorri da dietro', .02]] },
    { cue: '{p} è solo, ma è stanco e rallenta.', o: [['Rincorri da dietro', .15], ['Portiere, esci!', -.03], ['Chiudi lo specchio', .02]] } ] },
  due: { tipo: 'contropiede', v: [
    { cue: 'Contropiede: due contro uno. {p} guarda sempre il compagno.', o: [['Copri il passaggio', .16], ['Vai su {p}', -.12], ['Fallo tattico', .08, 'giallo']] },
    { cue: 'Contropiede: due contro uno. {p} corre a testa bassa verso la porta.', o: [['Vai su {p}', .16], ['Copri il passaggio', -.12], ['Temporeggia', .04]] },
    { cue: 'Contropiede: due contro uno. Il compagno di {p} è in fuorigioco.', o: [['Vai su {p}', .17], ['Copri il passaggio', -.13], ['Temporeggia', .02]] },
    { cue: 'Contropiede: due contro uno. I nostri stanno rientrando, manca un attimo.', o: [['Temporeggia', .16], ['Vai su {p}', -.09], ['Fallo tattico', .07, 'giallo']] },
    { cue: 'Contropiede: due contro uno. {p} si è allungato la palla di un metro.', o: [['Anticipalo', .16], ['Temporeggia', -.08], ['Copri il passaggio', 0]] } ] },
  fondo: { tipo: 'cross', v: [
    { cue: '{p} sta per crossare. Il loro centravanti è un gigante.', o: [['Raddoppia sul gigante', .15], ['Alza la linea', -.12], ['Portiere, esci!', .03]] },
    { cue: '{p} sta per crossare. Al limite c\'è un uomo tutto solo.', o: [['Copri il limite', .15], ['Tutti in area piccola', -.13], ['Chiudi il cross', .04]] },
    { cue: '{p} sta per crossare con il piede sbagliato. La palla uscirà corta e lenta.', o: [['Portiere, esci!', .16], ['Copri il limite', -.08], ['Tutti in area piccola', .01]] },
    { cue: '{p} punta la porta dal fondo e non guarda nessuno.', o: [['Chiudi il primo palo', .16], ['Copri il limite', -.1], ['Alza la linea', -.04]] },
    { cue: '{p} aspetta che tre compagni entrino in area. Sono tutti oltre l\'ultimo difensore.', o: [['Alza la linea', .16], ['Tutti in area piccola', -.1], ['Chiudi il cross', .03]] } ] },
  punizione: { tipo: 'punizione', v: [
    { cue: 'Punizione per loro. {p} ha preso una rincorsa cortissima, da piede morbido.', o: [['Barriera che salta', .14], ['Uomo sdraiato dietro', -.02], ['Portiere sul suo palo', -.08]] },
    { cue: 'Punizione per loro. {p} fissa i piedi della barriera.', o: [['Uomo sdraiato dietro', .16], ['Barriera che salta', -.13], ['Portiere sul suo palo', 0]] },
    { cue: 'Punizione per loro. {p} prende una rincorsa di dieci metri: vuole spaccare la porta.', o: [['Barriera ferma e compatta', .15], ['Barriera che salta', -.08], ['Uomo sdraiato dietro', -.02]] },
    { cue: 'Punizione per loro. {p} guarda il palo lontano dalla barriera, poi abbassa gli occhi.', o: [['Portiere sul suo palo', .15], ['Barriera che salta', -.04], ['Uomo sdraiato dietro', -.06]] } ] },
  rigore: { tipo: 'rigore', v: [
    { cue: 'Rigore per loro. {p} non guarda mai l\'angolo alla sua destra. Mai.', o: [['Tuffati alla sua destra', .14], ['Resta al centro', -.05], ['Tuffati alla sua sinistra', -.06]] },
    { cue: 'Rigore per loro. {p} parte da fermo, rincorsa dritta e lunga: è uno che tira forte.', o: [['Resta al centro', .15], ['Tuffati alla sua destra', -.04], ['Tuffati alla sua sinistra', -.04]] },
    { cue: 'Rigore per loro. {p} apre il corpo verso la sua sinistra già dalla rincorsa.', o: [['Tuffati alla sua sinistra', .13], ['Resta al centro', -.05], ['Tuffati alla sua destra', -.05]] } ] }
};
if (typeof module !== 'undefined') module.exports = { MOMENTI, DIFESE };
