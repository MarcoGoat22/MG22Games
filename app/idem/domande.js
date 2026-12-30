// Domande di Idem: ognuna ha tante risposte possibili, ma alcune vengono in mente a tutti
const DOMANDE = `Cose che si portano in spiaggia
Cose che stanno sempre in frigo
Gusti di gelato
Cose che si perdono in casa
Animali che fanno paura
Ingredienti di una pizza
Scuse per arrivare in ritardo
Cose rosse
Città italiane da visitare
Cose che si fanno appena svegli
Regali che nessuno vuole
Cose che si trovano in una borsa
Rumori che danno fastidio
Lavori che si sognano da piccoli
Cose che si rompono facilmente
Film da vedere sul divano
Cose che profumano di buono
Cose rotonde
Modi di dire «ti voglio bene»
Cose che si comprano e non si usano
Sport che si guardano in TV
Cose che si dicono al telefono
Cibi che si mangiano con le mani
Cose da fare quando piove
Cose che si fanno di nascosto
Verdure che i bambini odiano
Cose che si trovano in un bagno
Mezzi di trasporto
Cose che fanno ridere tutti
Paesi del mondo da vedere una volta
Cose che si trovano in montagna
Frasi che dicono sempre i genitori
Cose che fanno rumore di notte
Piatti della domenica
Cose che si prestano e non tornano
Nomi da dare a un gatto
Cose che si mettono sul pane
Feste e ricorrenze
Cose che si fanno in aereo
Personaggi delle favole
Cose morbide
Bevande da ordinare al bar
Cose che si trovano in un'auto
Cantanti italiani
Cose da fare prima di dormire
Cose che costano troppo
Fiori
Motivi per cui si litiga in vacanza
Cose che si trovano a un matrimonio
Cose che si trovano in una scuola
Superpoteri da avere
Cose che si fanno il primo gennaio
Dolci
Cose che si nascondono sotto il letto
Parole che si dicono quando ci si fa male
Cose che si trovano in un hotel
Cose che pungono
Insetti
Strumenti musicali
Cose che si dimenticano di mettere in valigia
Cose che si fanno in ascensore
Cose verdi
Cose che si guardano dalla finestra
Attrezzi da cucina
Cose da scrivere su un biglietto d'auguri
Cose che fanno venire sonno
Cose che si comprano in farmacia
Cose che si fanno in coda
Materie di scuola
Giochi da bambini
Cose che si trovano in un castello
Cose fredde
Cose che si fanno al primo appuntamento
Cose che un cane adora
Cose che un gatto odia
Cose che si trovano in fondo al mare
Vestiti invernali
Cose che si fanno per farsi perdonare
Pianeti e cose dello spazio
Cose che si mettono in un panino
Cose che si trovano a una festa di compleanno
Cose che si fanno sotto la doccia
Cose che scadono
Cose che si vincono
Cose da non dire a un matrimonio
Cose che vanno in coppia
Cose che si trovano in soffitta
Cose che si usano una volta sola
Spuntini di mezzanotte
Cose lunghe
Cose che si fanno in campeggio
Mestieri con una divisa
Cose che si dicono a un bambino
Cose appiccicose
Cose che si trovano in ufficio
Colori per dipingere una stanza
Frutta estiva
Cose che si fanno a Natale
Cose che fanno arrabbiare in macchina
Cose che si trovano al mercato
Mostri e creature
Cose che si raccolgono
Cose che si lanciano
Cose che si trovano sul comodino
Cose da fare in dieci minuti
Animali della fattoria
Cose che si dicono allo specchio
Cose che si mettono in testa
Cose che si fanno in due`.split('\n');
/* aggiunte del 31/12 */
DOMANDE.push(...`Cose gialle
Cose blu
Cose bianche
Cose nere
Cose arancioni
Cose che scottano
Cose che si leccano
Cose che si soffiano
Cose che si gonfiano
Cose che si piegano
Cose che si tagliano
Cose che si attaccano al frigo
Cose che si appendono
Cose che si accendono
Cose che girano
Cose che cadono
Cose che crescono
Cose che si contano
Cose che si misurano
Cose che si buttano via
Cose che si conservano per anni
Cose che si collezionano
Cose che si regalano a Natale
Cose che si regalano a San Valentino
Cose che si regalano a un neonato
Cose che si comprano in edicola
Cose che si comprano all'ultimo minuto
Cose che si comprano in saldo
Cose che si comprano al mercato
Cose che si ordinano su internet
Cose che si trovano in cucina
Cose che si trovano in salotto
Cose che si trovano in camera da letto
Cose che si trovano in cantina
Cose che si trovano in garage
Cose che si trovano in giardino
Cose che si trovano in un ospedale
Cose che si trovano in un aeroporto
Cose che si trovano in una stazione
Cose che si trovano in una chiesa
Cose che si trovano in palestra
Cose che si trovano al luna park
Cose che si trovano al circo
Cose che si trovano allo zoo
Cose che si trovano in fattoria
Cose che si trovano nello spazio
Cose che si trovano in un parco giochi
Cose che si trovano in una valigia
Cose che si trovano nel cruscotto
Cose che si trovano in un cassetto pieno di tutto
Cose che si trovano sotto il divano
Cose che si trovano in tasca
Cose che si trovano su una scrivania
Cose che si trovano al ristorante
Cose che si trovano in un bar
Cose che si trovano in un teatro
Cose che si trovano in una biblioteca
Cose che si trovano su una nave
Cose che si trovano su un albero
Cose che si trovano nel deserto
Cose che si trovano al Polo Nord
Cose che si trovano in un bosco
Cose che volano
Cose che nuotano
Cose che strisciano
Cose che hanno le ruote
Cose che hanno i denti
Cose che hanno le ali
Cose che hanno un manico
Cose che hanno i bottoni
Cose che hanno un tappo
Cose che hanno le spine
Cose che hanno la corona
Cose di legno
Cose di vetro
Cose di plastica
Cose di carta
Cose di lana
Cose di metallo
Cose dure
Cose scivolose
Cose croccanti
Cose piccolissime
Cose enormi
Cose lunghe e sottili
Cose quadrate
Cose a forma di cuore
Cose trasparenti
Cose che brillano
Cose che puzzano
Cose che fanno il solletico
Cose che fanno piangere
Cose che fanno starnutire
Cose che fanno venire fame
Cose che fanno venire sete
Cose che fanno arrossire
Cose che fanno arrabbiare
Cose che fanno perdere tempo
Cose che fanno bene
Cose che fanno male ai denti
Cose che fanno ingrassare
Cose che fanno sognare
Cose che danno coraggio
Cose che portano fortuna
Cose che portano sfortuna
Cose che spaventano i bambini
Cose che piacciono ai gatti
Cose che piacciono ai cani
Cose che piacciono ai nonni
Cose che si fanno in vacanza
Cose che si fanno al ristorante
Cose che si fanno il sabato sera
Cose che si fanno la domenica mattina
Cose che si fanno a Ferragosto
Cose che si fanno con la neve
Cose che si fanno con le mani
Cose che si fanno con i piedi
Cose che si fanno con la bocca
Cose che si fanno a occhi chiusi
Cose che si fanno al buio
Cose che si fanno in macchina
Cose che si fanno in treno
Cose che si fanno a scuola
Cose che si fanno al parco
Cose che si fanno al compleanno
Cose che si fanno una volta all'anno
Cose che si fanno una volta nella vita
Cose che si fanno di corsa
Cose che si fanno quando ci si annoia
Cose che si fanno quando si è innamorati
Cose che si fanno quando si è tristi
Cose che si fanno quando va via la luce
Cose che si fanno con il telefono
Cose che si fanno per dimagrire
Cose che si fanno per far colpo
Cose che si fanno per chiedere scusa
Cose che si dimenticano sempre
Cose che si rimandano sempre
Cose che si cercano ogni mattina
Cose che si rubano a chi si ama
Cose che si promettono a Capodanno
Cose che si imparano da piccoli
Cose che non si imparano a scuola
Cose che si dicono a un bebè
Cose che si dicono a un cane
Cose che si dicono dal dentista
Cose che si dicono dal parrucchiere
Cose che si dicono dopo un litigio
Cose che si dicono quando si perde
Cose che si dicono allo stadio
Cose che si gridano in macchina
Cose che si scrivono sui muri
Cose che si scrivono su un biglietto di auguri
Cose che si scrivono nella lista della spesa
Cose che si chiedono al primo appuntamento
Cose che non si dicono al primo appuntamento
Cose che si raccontano ai nipoti
Cose che si nascondono ai genitori
Cose che esistevano solo una volta
Cose che non esistono ancora
Cose che si vedono dal finestrino
Cose che si vedono in cielo
Cose che si vedono di notte
Cose che si sentono in spiaggia
Cose che si sentono in città
Cose che si sentono in campagna
Cose che si mettono ai piedi
Cose che si mettono al collo
Cose che si mettono nel caffè
Cose che si mettono nell'insalata
Cose che si mettono nel panino
Cose che si mettono sulla pizza ma non si dovrebbe
Cose che si mettono sul gelato
Cose che si mettono nel carrello senza motivo
Cose che si mettono in lavatrice per sbaglio
Cose che si mettono sul balcone
Cose che si bevono d'inverno
Cose che si bevono d'estate
Cose che si mangiano a colazione
Cose che si mangiano al cinema
Cose che si mangiano a Natale
Cose che si mangiano a Pasqua
Cose che si mangiano in spiaggia
Cose che si mangiano con il cucchiaio
Cose che si mangiano di notte
Cose che si mangiano quando si è malati
Cose che si friggono
Cose che si fanno al forno
Cose che si cuociono alla griglia
Frutti estivi
Frutti d'autunno
Verdure verdi
Formati di pasta
Condimenti per la pasta
Tipi di pane
Formaggi
Salumi
Pesci
Dolci di Natale
Spezie ed erbe aromatiche
Cose dolcissime
Cose piccanti
Cose amare
Snack
Cocktail
Marche di automobili
Marche di vestiti
Marche di dolci
Marche di telefoni
Animali del mare
Animali della savana
Animali del bosco
Animali piccolissimi
Animali enormi
Animali con le corna
Animali bianchi
Animali che fanno tenerezza
Animali veloci
Animali lenti
Animali dei cartoni animati
Razze di cani
Uccelli
Alberi
Nomi da dare a un cane
Nomi maschili corti
Nomi femminili corti
Nomi da nonna
Nomi da nonno
Cognomi italiani
Soprannomi affettuosi
Soprannomi per un amico
Città europee
Città americane
Città di mare
Città d'arte
Isole
Fiumi
Montagne
Laghi
Monumenti famosi
Regioni italiane
Paesi freddi
Paesi caldi
Posti dove baciarsi
Posti dove nascondersi
Posti dove ci si annoia
Posti dove si fa la fila
Posti dove si sta in silenzio
Posti dove ci si perde
Posti romantici
Posti per un primo appuntamento
Mestieri
Mestieri pericolosi
Mestieri con la divisa
Mestieri che si fanno di notte
Mestieri noiosi
Mestieri che fanno tutti nei film
Sport
Sport con la palla
Sport invernali
Sport d'acqua
Sport strani
Giochi da tavolo
Giochi di carte
Giochi all'aperto
Giocattoli
Videogiochi
Film romantici
Film di paura
Film di Natale
Film d'animazione
Serie TV
Programmi della televisione
Attori
Attrici
Supereroi
Cattivi famosi
Mostri
Personaggi storici
Personaggi dei fumetti
Coppie famose
Canzoni italiane
Canzoni d'amore
Canzoni dell'estate
Canzoni di Natale
Gruppi musicali
Balli
Cantanti stranieri
Libri letti a scuola
Fiabe
Pittori
Invenzioni importanti
Materie scolastiche
Parti del corpo
Parti della macchina
Mobili
Elettrodomestici
Attrezzi
Vestiti estivi
Accessori
Gioielli
Tessuti
Colori strani
Forme geometriche
Emozioni
Pregi di una persona
Difetti di una persona
Complimenti
Paure
Superstizioni
Malanni
Rimedi della nonna
Proverbi
Modi di salutare
Parole straniere che usiamo sempre
Parole d'amore
Parole buffe
Parole che finiscono in «one»
Parole che cominciano per Z
Parole di tre lettere
Oggetti che stanno nella borsa di un medico
Oggetti che servono a un mago
Oggetti che servono a un pirata
Oggetti che servono a un cuoco
Oggetti che servono in campeggio
Oggetti che servono per dormire bene
Oggetti che hanno tutti in casa
Oggetti che usavano i nonni
Oggetti da portare su un'isola deserta
Motivi per arrivare in anticipo
Motivi per non uscire di casa
Motivi per brindare
Motivi per chiamare la mamma
Motivi per essere felici
Scuse per non andare in palestra
Scuse per non rispondere al telefono
Scuse per mangiare un altro dolce
Bugie che dicono tutti
Regali per chi ha già tutto
Travestimenti di Carnevale
Trucchi per addormentarsi
Trucchi per svegliarsi
Idee per una serata in casa
Idee per una gita
Idee per una sorpresa
Cose da salvare in un incendio
Cose da fare prima dei cento anni
Cose da fare con un milione di euro
Cose che si dicono all'altare
Cose che si vedono a un funerale nei film
Cose che si vedono in un film western
Cose che si vedono in un film di spie
Cose che ha un vampiro
Cose che ha una strega
Cose che ha una principessa
Cose che ha un turista
Cose che fanno i gatti
Cose che fanno i bambini piccoli
Cose che fanno gli adolescenti
Cose che fanno i vicini di casa
Cose che fanno i nonni
Cose che fanno i ricchi
Cose che fanno gli innamorati
Cose che dicono i professori
Cose che dicono i dottori
Cose che dicono i baristi
Cose che dice il navigatore`.split('\n'));
