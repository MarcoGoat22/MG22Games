// Linee (regole di senso) per Catena di regole: # linea|colore, poi una regola per riga. Aggiungere solo in fondo ai gruppi.
const LINEE = `
# Natura|#00843d
Un animale
Un animale che sta in acqua
Un animale con le ali
Un animale che fa paura
Un animale di casa o di fattoria
Una pianta, un fiore o un albero
Una cosa che si trova in montagna
Una cosa che si trova al mare
Una cosa che si vede in cielo
Una cosa che cresce
Una cosa viva
Una cosa che si trova nel bosco
Una cosa che c'era prima dell'uomo
Una cosa che si trova sottoterra
Una cosa d'estate
Una cosa d'inverno
Una cosa più vecchia di mille anni
Una cosa che scappa
Una cosa bagnata
Una cosa che fa ombra
Una cosa che striscia o si arrampica
Una cosa che profuma
Una cosa che punge
Un animale più grande di un cane
Un animale più piccolo di un topo
Una cosa che cade dal cielo
Una cosa che si raccoglie
Una cosa che si trova in un deserto
Una cosa che vive di notte
Una cosa col guscio o con la buccia
# Tavola|#e4002b
Una cosa che si mangia
Una cosa che si beve
Una cosa dolce
Una cosa salata
Una cosa che si mangia fredda
Una cosa che si mangia calda
Una cosa che si mangia con le mani
Un ingrediente
Un frutto o una verdura
Una cosa che si trova in frigo
Una cosa che si cucina in padella
Una cosa che macchia
Una cosa che c'è sulla tavola
Una cosa da colazione
Una cosa che non piace ai bambini
Una cosa che si ordina al bar
Una cosa che si compra al mercato
Una cosa che fa ingrassare
Una cosa che scricchiola
Una cosa che si taglia
Una cosa che si mangia a Natale
Una cosa verde da mangiare
Una cosa che si mangia col cucchiaio
Una cosa che si spalma
Un dolce o un gelato
Una cosa che si mangia al cinema o allo stadio
Una cosa che puzza ma è buona
Una cosa che si mette sulla pizza
Una cosa che si offre agli ospiti
Una cosa che si mangia in viaggio
# Casa|#0039a6
Una cosa che c'è in cucina
Una cosa che c'è in bagno
Una cosa che c'è in camera da letto
Una cosa che c'è in garage
Un mobile
Una cosa che va a corrente
Una cosa che si apre
Una cosa che si lava
Una cosa che si rompe
Una cosa morbida
Una cosa che pesa più di te
Una cosa che sta in un cassetto
Una cosa che si perde
Una cosa appesa al muro
Una cosa che si accende
Una cosa che costa meno di dieci euro
Una cosa che si presta
Una cosa col manico
Una cosa tonda
Una cosa rettangolare
Una cosa che si piega
Una cosa che sta in borsa
Una cosa con i bottoni o i tasti
Una cosa di vetro
Una cosa di legno
Una cosa di stoffa
Una cosa che serve per pulire
Una cosa che si usa al buio
Una cosa che si butta
Una cosa più piccola di una moneta
# Città|#ff6319
Un posto dove andare
Un negozio
Una città
Un paese del mondo
Un mezzo di trasporto
Una cosa con le ruote
Una cosa che si vede per strada
Una cosa che c'è in stazione
Una cosa che c'è a scuola
Una cosa che c'è in ospedale
Una cosa che c'è in un parco
Una cosa che c'è in ufficio
Un posto dove si fa la fila
Un posto rumoroso
Un posto silenzioso
Una cosa che si paga
Una cosa italiana
Una cosa straniera
Una cosa più grande di un'automobile
Una cosa fatta di metallo
Una cosa che c'è in aeroporto
Una cosa che c'è al supermercato
Una cosa che c'è in un museo
Una cosa che c'è in chiesa
Una cosa che c'è in un cantiere
Una cosa che ti fa aspettare
Un posto dove si balla o si canta
Un posto dove andresti in due
Una cosa che vola o sta in alto
Una cosa con le luci
# Persone|#a626aa
Un mestiere
Un mestiere pericoloso
Un personaggio famoso
Un personaggio inventato
Un nome di persona
Una parte del corpo
Una cosa che si indossa
Un parente o una persona cara
Una cosa da bambini
Una cosa da nonni
Una cosa da ricchi
Una cosa che si fa in due
Uno che lavora di notte
Uno che porta la divisa
Un difetto
Un pregio
Uno sportivo o uno sport
Un musicista o uno strumento
Un cattivo
Una cosa che fa male
Una persona che si vede in televisione
Una cosa da innamorati
Una cosa da pirati o da cavalieri
Una cosa da spie
Una cosa che si fa in gruppo
Una cosa che si dice ad alta voce
Un eroe
Un mestiere all'aperto
Una cosa da studenti
Una cosa che si fa con le mani
# Testa|#fccc0a
Un'emozione
Un verbo
Un aggettivo
Una cosa che non si tocca
Una cosa che fa ridere
Una cosa che fa piangere
Una cosa che fa rumore
Una cosa che si impara
Una cosa che si dimentica
Una cosa romantica
Una cosa noiosa
Una cosa che si legge o si guarda
Una cosa che si fa la domenica
Una cosa che si festeggia
Una cosa che si regala
Una cosa che si gioca
Una cosa rossa, bianca o verde
Una cosa nera o gialla
Una cosa che dura poco
Una cosa che dura tanto
Una cosa che non esiste
Una cosa che non si può comprare
Una cosa che si sogna
Una cosa che si nasconde
Una cosa che porta fortuna o sfortuna
Una cosa che si promette
Una cosa che si perde e non si ritrova
Una cosa che fa paura
Una cosa che si aspetta
Una cosa che cambia ogni giorno
`.trim().split('\n').reduce((o, r) => { if (r[0] === '#') { const [n, c] = r.slice(2).split('|'); o.gr.push({ n, c }); } else o.push({ k: r, g: o.gr.length - 1 }); return o; }, Object.assign([], { gr: [] }));
const CAPO = `gatto treno pane luna scarpa ombrello chitarra balena fragola castello semaforo pirata cuscino montagna tamburo limone cavallo finestra gelato razzo martello farfalla corona sabbia violino candela pinguino telefono nuvola bicicletta forchetta tesoro valigia lampada orologio polpo biscotto mantello sirena vulcano cappello drago stella ponte fantasma torta aquilone zaino zanzara museo fiume cometa bottone pentola giardino ladro deserto pallone rana specchio`.split(' ');
