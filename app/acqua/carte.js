// parola: cinque parole vietate
const CARTE = {
'Cose e case': K.righe(`
Lampadina: luce, accendere, vetro, idea, lampada
Citofono: suonare, portone, casa, rispondere, cancello
Ferro da stiro: camicia, caldo, vapore, pieghe, vestiti
Materasso: letto, dormire, molle, camera, morbido
Balcone: fuori, finestra, piante, ringhiera, casa
Rubinetto: acqua, aprire, lavandino, bagno, goccia
Cassetto: aprire, mobile, calzini, tirare, scrivania
Ombrello: pioggia, bagnato, aprire, manico, tempo
Frigorifero: freddo, cucina, cibo, congelatore, aprire
Specchio: riflesso, vetro, guardarsi, bagno, immagine
Cuscino: letto, testa, dormire, morbido, piume
Forbici: tagliare, carta, lame, capelli, dita
Lavatrice: panni, sporco, girare, detersivo, pulito
Divano: sedersi, salotto, televisione, comodo, poltrona
Telecomando: televisione, tasti, canale, pile, divano
Candela: cera, fuoco, luce, torta, accendere
Valigia: viaggio, vestiti, ruote, aereo, partire
Occhiali: vista, naso, lenti, sole, leggere
Chiave: porta, aprire, serratura, casa, chiudere
Scala: salire, gradini, piani, ascensore, scendere
Tappeto: terra, volante, polvere, pavimento, Aladino
Sveglia: mattina, suonare, dormire, orologio, alzarsi
Forchetta: mangiare, coltello, spaghetti, posata, punte
Finestra: vetro, aprire, aria, tende, fuori
Orologio: ora, tempo, polso, lancette, minuti
Martello: chiodo, battere, attrezzo, ferro, muro
Aspirapolvere: pulire, polvere, rumore, pavimento, sacchetto
Zaino: scuola, spalle, libri, borsa, portare
Penna: scrivere, inchiostro, foglio, matita, blu
Ventilatore: aria, caldo, estate, girare, pale
Armadio: vestiti, ante, camera, appendere, scheletro
Doccia: acqua, lavarsi, bagno, sapone, vasca
Portafoglio: soldi, tasca, carte, pelle, pagare
Spazzolino: denti, dentifricio, bocca, lavare, bagno
Bottiglia: acqua, vetro, tappo, bere, vino
Coperta: letto, freddo, caldo, lana, dormire
Libro: leggere, pagine, storia, scrittore, copertina`),
'A tavola': K.righe(`
Lasagna: pasta, forno, strati, ragù, domenica
Aperitivo: bere, spritz, patatine, amici, bar
Mozzarella: latte, bufala, pizza, bianca, filare
Marmellata: frutta, colazione, pane, barattolo, spalmare
Grigliata: carne, fuoco, brace, giardino, amici
Pizza: Napoli, margherita, forno, mozzarella, tonda
Gelato: freddo, cono, estate, gusti, leccare
Caffè: tazzina, svegliarsi, nero, moka, bar
Arrosticini: Abruzzo, pecora, brace, spiedo, carne
Uovo: gallina, guscio, tuorlo, sodo, Pasqua
Panettone: Natale, canditi, uvetta, Milano, pandoro
Lasagne: strati, ragù, forno, besciamella, domenica
Tiramisù: mascarpone, caffè, savoiardi, dolce, cucchiaino
Limone: giallo, aspro, spremere, agrume, granita
Peperoncino: piccante, rosso, Calabria, bruciare, forte
Nutella: cioccolato, nocciole, spalmare, barattolo, pane
Spaghetti: pasta, lunghi, forchetta, pomodoro, arrotolare
Aglio: vampiri, alito, spicchio, cipolla, puzza
Cornetto: colazione, bar, crema, cappuccino, sfoglia
Formaggio: latte, topo, pecorino, buchi, grattugia
Miele: api, dolce, orso, giallo, alveare
Popcorn: cinema, mais, scoppiare, film, burro
Sushi: Giappone, pesce, riso, bacchette, crudo
Anguria: estate, rossa, semi, verde, fetta
Patatine: fritte, sacchetto, ketchup, patate, croccanti
Zucchero: dolce, bianco, caffè, bustina, cucchiaino
Birra: schiuma, boccale, alcol, bionda, bere
Minestrone: verdure, zuppa, cucchiaio, brodo, caldo
Carbonara: uovo, guanciale, Roma, pecorino, pasta
Cioccolato: cacao, dolce, fondente, tavoletta, latte
Pane: forno, farina, mollica, crosta, panettiere
Cipolla: piangere, tagliare, strati, soffritto, rossa
Champagne: brindisi, bollicine, Francia, tappo, festa`),
'Animali e natura': K.righe(`
Bradipo: lento, albero, dormire, animale, pigro
Fulmine: temporale, luce, cielo, tuono, elettricità
Cascata: acqua, cadere, fiume, Niagara, alta
Fenicottero: rosa, zampa, uccello, laguna, lungo
Tramonto: sole, sera, rosso, mare, alba
Formica: piccola, insetto, lavorare, fila, briciole
Nebbia: vedere, grigio, macchina, fari, autunno
Giraffa: collo, lungo, alta, Africa, macchie
Pinguino: freddo, ghiaccio, bianco e nero, volare, polo
Squalo: mare, denti, pinna, pericoloso, film
Ape: miele, pungere, fiore, gialla, alveare
Elefante: proboscide, grande, grigio, zanne, memoria
Zanzara: pungere, estate, sangue, notte, fastidio
Farfalla: ali, bruco, colori, volare, stomaco
Tartaruga: lenta, guscio, lepre, Ninja, vecchia
Camaleonte: colore, cambiare, lingua, lucertola, nascondersi
Pavone: coda, piume, colori, ruota, vanitoso
Canguro: saltare, Australia, marsupio, cucciolo, boxe
Gatto: miagolare, topo, cane, baffi, fusa
Pappagallo: parlare, ripetere, colorato, pirata, gabbia
Riccio: spine, palla, pungere, castagna, mare
Lumaca: lenta, guscio, bava, casa, pioggia
Vulcano: lava, eruzione, Etna, montagna, fuoco
Arcobaleno: colori, pioggia, sole, cielo, pentola
Temporale: pioggia, tuono, fulmine, nuvole, tempo
Luna: notte, cielo, piena, astronauta, sole
Deserto: sabbia, caldo, cammello, dune, sete
Neve: bianca, freddo, inverno, pupazzo, sci
Cactus: spine, deserto, pianta, acqua, verde
Terremoto: tremare, scossa, terra, crollare, paura
Girasole: giallo, fiore, sole, girare, semi
Conchiglia: mare, spiaggia, orecchio, perla, raccogliere
Mucca: latte, prato, muggire, macchie, toro
Pipistrello: notte, vampiro, volare, grotta, Batman
Polpo: tentacoli, otto, mare, ventose, inchiostro`),
'Persone e mestieri': K.righe(`
Prestigiatore: magia, trucco, coniglio, cappello, carte
Tassista: macchina, portare, città, pagare, guidare
Neonato: piccolo, piangere, pannolino, latte, mamma
Barista: caffè, bancone, bere, servire, locale
Dentista: denti, trapano, carie, bocca, paura
Pompiere: fuoco, camion, sirena, scala, spegnere
Mago: cilindro, coniglio, trucco, bacchetta, magia
Suocera: moglie, madre, marito, genero, matrimonio
Barbiere: capelli, barba, tagliare, forbici, rasoio
Astronauta: spazio, luna, razzo, tuta, stelle
Cameriere: ristorante, vassoio, ordinare, tavolo, mancia
Bagnino: spiaggia, salvare, mare, ombrellone, nuotare
Arbitro: fischietto, calcio, partita, cartellino, rigore
Babbo Natale: regali, renne, barba, camino, dicembre
Pirata: nave, benda, tesoro, bandiera, mare
Idraulico: tubi, acqua, perdita, bagno, Super Mario
Parrucchiere: capelli, tagliare, piega, forbici, colore
Fantasma: lenzuolo, morto, paura, castello, invisibile
Detective: indizi, lente, caso, Sherlock, assassino
Notaio: firma, atto, casa, contratto, avvocato
Nonna: cucinare, vecchia, nipote, mamma, domenica
Vampiro: sangue, denti, aglio, Dracula, notte
Postino: lettere, posta, consegnare, bicicletta, pacco
Sposa: matrimonio, vestito, bianco, chiesa, marito
Influencer: Instagram, seguire, foto, telefono, famoso
Vicino di casa: rumore, muro, abitare, accanto, condominio
Regista: film, cinema, attori, macchina da presa, Oscar
Tatuatore: pelle, ago, disegno, inchiostro, braccio
Calciatore: pallone, gol, campo, squadra, ricco
Strega: scopa, pozione, magia, cappello, Halloween`),
'Tempo libero': K.righe(`
Altalena: spingere, parco, bambini, avanti, dondolare
Tatuaggio: pelle, disegno, ago, inchiostro, braccio
Puzzle: pezzi, incastrare, immagine, scatola, completare
Ombrellone: spiaggia, mare, sole, ombra, sabbia
Fuochi d'artificio: cielo, botti, Capodanno, colori, esplodere
Karaoke: cantare, microfono, canzone, testo, serata
Discoteca: ballare, musica, notte, DJ, luci
Vacanza: riposo, mare, estate, lavoro, partire
Spiaggia: sabbia, mare, ombrellone, sole, asciugamano
Compleanno: torta, anni, candeline, festa, regalo
Matrimonio: sposi, anello, chiesa, invitati, amore
Campeggio: tenda, sacco a pelo, natura, roulotte, dormire
Selfie: foto, telefono, faccia, sorriso, bastone
Tombola: numeri, Natale, cartella, cinquina, fagioli
Nascondino: contare, trovare, bambini, giocare, tana
Montagne russe: luna park, veloce, giostra, urlare, paura
Palestra: pesi, muscoli, allenarsi, sudare, corsa
Yoga: posizione, tappetino, respirare, rilassarsi, India
Cinema: film, popcorn, schermo, biglietto, buio
Scacchi: re, regina, scacchiera, mossa, pedone
Sci: neve, montagna, discesa, bastoncini, inverno
Tennis: racchetta, rete, pallina, Sinner, campo
Picnic: prato, coperta, cestino, mangiare, formiche
Capodanno: mezzanotte, botti, brindisi, dicembre, conto alla rovescia
Carnevale: maschera, coriandoli, Venezia, costume, scherzo
Ascensore: salire, piano, scale, bloccato, pulsante
Traffico: macchine, coda, clacson, fermo, semaforo
Appuntamento: ora, uscire, cena, amore, incontro
Dieta: mangiare, dimagrire, peso, insalata, lunedì
Bugia: verità, Pinocchio, naso, falso, dire
Sogno: dormire, notte, incubo, cassetto, letto
Bacio: labbra, amore, bocca, guancia, Perugina
Solletico: ridere, piedi, dita, toccare, pancia
Segreto: dire, nessuno, nascosto, custodire, sapere
Password: accesso, computer, dimenticare, segreta, lettere`),
'Difficili': K.righe(`
Pettegolezzo: parlare, spettegolare, segreto, altri, vicina
Ritardo: tardi, orario, aspettare, treno, puntuale
Insonnia: dormire, notte, sveglio, letto, sonno
Trasloco: casa, scatoloni, mobili, cambiare, camion
Scommessa: soldi, vincere, giocare, puntare, perdere
Equilibrio: cadere, stare, bilancia, corda, piedi
Nostalgia: passato, mancare, ricordo, triste, casa
Eco: voce, montagna, ripetere, suono, ritorno
Ombra: sole, luce, nera, seguire, Peter Pan
Silenzio: rumore, zitto, parlare, sentire, biblioteca
Fortuna: caso, quadrifoglio, vincere, gatto nero, buona
Gelosia: fidanzati, amore, altro, tradire, arrabbiarsi
Imbarazzo: rosso, vergogna, figuraccia, faccia, timido
Destino: futuro, scritto, caso, vita, stelle
Gravità: cadere, Newton, mela, terra, peso
Democrazia: votare, popolo, politica, libertà, Grecia
Coincidenza: caso, treno, stesso, incontrarsi, strano
Vertigini: altezza, paura, girare, testa, cadere
Ironia: ridere, scherzo, contrario, battuta, dire
Déjà vu: già, visto, francese, vissuto, ricordo
Karma: ritorno, buono, azioni, India, destino
Burocrazia: documenti, ufficio, fila, timbro, Stato
Pigrizia: divano, voglia, fare, bradipo, lavoro
Curiosità: gatto, sapere, domanda, scoprire, interesse
Eternità: tempo, sempre, fine, infinito, anni
Coraggio: paura, leone, eroe, forte, affrontare`)
};
for (const k in CARTE) CARTE[k] = CARTE[k].map(r => { const [p, v] = r.split(': '); return [p, ...v.split(', ')]; });
