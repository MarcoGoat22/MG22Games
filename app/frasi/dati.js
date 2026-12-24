// Il trattino basso è lo spazio da riempire. Le risposte sono sempre cose, persone o gesti, così stanno bene dappertutto.
const righe = t => t.trim().split('\n').map(x => x.trim()).filter(Boolean);
const FRASI = { tranquillo: righe(`
La casa è piccola, ma c'è posto per _.
Il segreto del ragù della nonna? _.
Non è Natale senza _.
Per il compleanno vorrei solo _.
Chi trova _ trova un tesoro.
In valigia non dimentico mai _.
Il medico mi ha proibito _.
Il nuovo sport olimpico: _.
Attenti al cane. E soprattutto: _.
La vera causa dei ritardi dei treni: _.
Sul biglietto c'era scritto: «Grazie di tutto, specialmente per _».
Il museo ha aperto una sala dedicata a questo: _.
Che cosa c'è in fondo al freezer? _.
Gli extraterrestri sono arrivati e cercano _.
Il parroco ha chiuso la predica parlando per un'ora di una cosa sola: _.
Il mio primo amore? _.
Il gatto mi ha guardato come se fossi _.
Offerta speciale al supermercato: prendi tre, paghi _.
A scuola dovrebbero insegnare una cosa sola: _.
Il mio piano per diventare ricco si basa su questo: _.
Nel presepe quest'anno, al posto del bue: _.
Il vicino del piano di sopra ha comprato _.
Che cosa sente il cane che noi non sentiamo? _.
La nonna ha nascosto sotto il materasso _.
Il sindaco inaugura con orgoglio _.
Il gusto di gelato dell'estate: _.
Prima di dormire conto sempre _.
Il mio animale guida: _.
Le tre parole magiche: per favore, grazie e _.
Il film dell'anno: «_, il ritorno».
Ho aperto l'armadio e mi è caduto addosso _.
Nella ricetta c'era scritto «quanto basta», e io ho messo _.
La gita aziendale prevede _.
Il pezzo forte del pranzo di domenica: _.
Il wifi non va. Al suo posto abbiamo _.
Nuova app per telefono: ti trova in dieci minuti _.
Il mio talento nascosto: _.
Quando sarò in pensione, finalmente: _.
Il fantasma del castello ha paura di una cosa sola: _.
Mai uscire di casa senza _.
Il proverbio dice: a caval donato non si guarda _.
Che cosa ha portato la zia, invece del dolce? _.
Il navigatore dice: «Tra cento metri, _».
Il quadro più caro del mondo raffigura _.
L'ingrediente misterioso delle polpette: _.
Le vacanze perfette: sole, mare e _.
Il condominio ha votato contro _.
L'oroscopo di oggi: attenti, sta arrivando _.
Il supereroe che ci meritiamo: l'uomo con _.
Notizia dell'ultima ora: trovato sulla Luna _.
Il corso serale più richiesto: _.
La mia scusa preferita per arrivare tardi: _.
Il regalo degli sposi agli invitati: _.
Il cuoco si scusa: oggi è finito tutto tranne _.
Che cosa farebbe felice il gatto? _.`),
pungente: righe(`
Il motivo vero per cui ci siamo lasciati: _.
Sul profilo per incontri ho scritto che amo i viaggi e _.
Il capo mi ha chiamato in ufficio per parlare di _: era ora.
Al primo appuntamento mai nominare _.
Il testamento dello zio parla chiaro: a tutti voi, _.
La terapia va bene, ma continuo a sognare _.
Che cosa fa mia suocera quando nessuno la vede? _.
Il funerale è stato bellissimo, a parte _.
La mia ex adesso sta con _.
Ho mandato per sbaglio nella chat di famiglia _.
La crisi di mezza età comincia con _.
Il discorso del testimone è finito quando ha nominato _.
Il segreto di un lungo matrimonio: ignorare _.
Nella chat del condominio si litiga da tre giorni per _.
Ho lasciato una stella al ristorante per colpa di _.
Il colloquio andava benissimo, poi ho tirato fuori _.
Che cosa c'è davvero nella crocchetta della mensa? _.
Il mio conto in banca, in due parole: _.
Il personal trainer ha pianto quando ha visto _.
La parte peggiore del cenone: _.
Mi sono licenziato con una lettera brevissima: «_».
La cosa più romantica che mi abbiano mai regalato: _.
Che cosa ha rovinato la foto di gruppo? _.
A letto alle nove, e con me: _.
Quello che i miei genitori non mi hanno mai perdonato: _.
La nuova fiamma di papà ha un difetto: _.
Il vicino mi ha denunciato per _.
La cronologia del mio telefono: ricette, meteo e _.`) };
const RISPOSTE = { tranquillo: righe(`
un cinghiale
mia suocera
il karaoke
i sensi di colpa
un piccione molto sicuro di sé
la carbonara con la panna
trenta parenti in un bagno solo
un geometra
il silenzio imbarazzato
la pasta scotta
una capra laureata
il parcheggio in doppia fila
un pigiama di flanella
il signore che commenta i cantieri
la vicina che sa tutto
un trattore in centro
una gita in pullman con vendita di pentole
il calzino spaiato
il cugino che fa il DJ
sette chili di pandoro
un ballo di gruppo
la zia che pizzica le guance
il gatto sul tavolo
un tenore in ascensore
il tupperware mai restituito
una riunione che poteva essere un messaggio
l'ultima fetta di torta
un pappagallo pettegolo
il fischietto dell'arbitro
una zanzara alle tre di notte
la moka esplosa
un nano da giardino con gli occhi tristi
il telecomando nel frigorifero
una fila alle poste
un notaio in costume da bagno
il profumo della nonna
la tovaglia delle feste
un mimo che parla troppo
l'aria condizionata a sedici gradi
il cane del vicino, laureando
un'anguria intera
una serenata sotto il balcone sbagliato
la dieta che comincia lunedì
un cavallo in salotto
il selfie con lo zio
le istruzioni in svedese
una vite che avanza sempre
il vigile di buonumore
una medusa timida
un discorso di quaranta minuti
i coriandoli dell'anno scorso
una nonna in motorino
il coro delle voci bianche, ma stonato
un ombrello rotto
un sasso, ma simpatico
una lasagna da competizione
la sabbia nelle lenzuola
il fuorigioco spiegato con le saliere
un maggiordomo pigro
il buongiorno con i fiorellini
un asino di nome Kevin
la password scritta su un foglietto
un trenino di Capodanno a Ferragosto
una stretta di mano sudaticcia
quattro mandarini in tasca
un idraulico puntuale
la felpa rubata a qualcuno
una tromba, suonata male
il bagnino in inverno
lo zaino della seconda media
un tirannosauro educato
un applauso all'atterraggio
la busta piena di altre buste
una partita a briscola finita male
un pesce rosso con le idee chiare
il capotreno che canta
una scala mobile ferma
un cuscino che sa di pollo
il ventilatore a forma di delfino
un ragioniere mascherato
il limoncello fatto in casa
una sedia di plastica che si apre piano piano
un complimento non richiesto
la torta di mele di qualcun altro
la danza della pioggia, riuscita
un orso in cassa integrazione
la foto della carta d'identità
una mozzarella dimenticata in macchina
un astronauta con il torcicollo
il citofono alle sette di domenica
un elefante in punta di piedi
la lista della spesa di uno sconosciuto
un flauto delle medie
il lampadario di zia Pina
una ciabatta volante
un venditore di enciclopedie
il gol della domenica
una statua che ti segue con gli occhi
un frullatore acceso senza coperchio
una lumaca di fretta
il tè freddo caldo
un corso di uncinetto estremo
una foca al volante
l'acqua alta in cucina
un vichingo vegetariano
il panino del casello
un postino innamorato
il piccione di prima, con gli amici`),
pungente: righe(`
la mia ex
l'avvocato di mia moglie
una vasectomia fai da te
il reparto risorse umane
un tatuaggio con il nome sbagliato
un vecchio conto in Svizzera
la chat segreta senza di me
il costumino leopardato dello zio
una cena di classe con gli stessi rancori
un influencer in lacrime
la mia dignità, usata poco
una scenata al ristorante
un messaggio alle tre: «dormi?»
il mio stipendio
un abbraccio troppo lungo
un esorcista convenzionato
la crisi isterica in corsia
il mutuo trentennale
la mia faccia al mattino
il fidanzato numero sei
una multa da incorniciare
il parrucchino del capo
un pianto liberatorio nel parcheggio
le mutande della fortuna
una setta, ma con un bel giardino
la cugina che vende creme
il divorzio degli altri
tre vodka e una pessima idea
il mio psicologo, che ride
un massaggio dal macellaio
una querela
la foto che doveva restare privata
il testamento cambiato ieri
l'amante, con le valigie
la prova costume, bocciata
una bugia raccontata troppo bene
il vomitino del nipotino
un audio di nove minuti
il coraggio di dire basta
la colite prima degli esami`) };
