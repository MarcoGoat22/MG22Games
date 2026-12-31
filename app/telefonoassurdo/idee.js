// A che cosa serve il telefono (USI) e chi lo compra (CLIENTI: chi|tre qualità). Aggiungere solo in fondo.
const USI = `
per ritrovare il calzino spaiato
per chi si addormenta al cinema
per fare il ragù mentre sei al lavoro
per litigare senza alzare la voce
per chi perde sempre le chiavi
per chiamare il gatto quando non ha voglia
per parlare con le piante
per tagliare l'erba durante le riunioni
per chi ha paura del buio
per nonni che non sentono il telefono
per surfisti
per vampiri che non si vedono allo specchio
per chi suda in ascensore
per non farsi rubare le patatine
per svegliare un adolescente
per matrimoni all'aperto quando piove
per giocare a tennis da soli
per chi ha sempre i piedi freddi
per spie con poca esperienza
per pescare senza svegliare i pesci
per chi parla nel sonno
per portare a spasso il cane dal divano
per volare fino in ufficio
per chi si pettina in macchina
per pirati in pensione
per misurare quanto è vero un complimento
per astronauti con nostalgia di casa
per grattarsi la schiena
per fare la pace con la suocera
per scappare da un appuntamento noioso
per idraulici innamorati
per ballare da soli in cucina
per chi cucina solo pasta in bianco
per cercare parcheggio
per restare svegli alla laurea del cugino
per fotografare i fantasmi
per chi piange coi film d'amore
per montare i mobili svedesi
per scalatori pigri
per fare il bagno senza spegnere la musica
per chi russa
per re in esilio
per tenere lontane le zanzare
per scaldare il caffè dimenticato
per ricordarsi i nomi delle persone
per vincere a nascondino
per dire di no agli inviti
per chi ha perso l'ombrello, di nuovo
per lavare i denti a un coccodrillo
per il barbiere che va di fretta
per aprire una bottiglia a un picnic
per parlare sott'acqua
per far credere a tutti che sei ricco
per i conigli
per fare il formaggio grattugiato ovunque
per chi arriva sempre in ritardo
per trovare l'anima gemella
per vedere cosa fa il vicino
per dormire in treno
per medici che lavorano di notte
per fare la doccia in campeggio
per mandare un bacio da lontano
per attraversare il deserto
per contare le pecore
per chi non sa fischiare
per difendersi dai piccioni
per guidare un'orchestra
per spaventare i ladri
per chi dimentica il compleanno della moglie
per fare la spesa senza uscire dal letto
per non perdersi al centro commerciale
per rispondere mentre si fa il pane
per i gemelli che litigano
per chi ha sempre fame alle tre di notte
per pescare i pezzi caduti dietro il divano
per far addormentare un neonato
per fare i popcorn durante la chiamata
per un cavaliere medievale
per togliere le ragnatele dal soffitto
per chi si commuove agli addii
per tenere compagnia a un faro
per fare le smorfie ai semafori
per chi vuole i baffi ma non gli crescono
per raffreddare la minestra
per leggere al buio senza farsi scoprire
per portare quattro borse della spesa
per chi soffre il mal di mare
per la nonna motociclista
per far smettere di piovere
per annusare se il latte è scaduto
per dare la mancia senza farsi notare
per organizzare una festa in ascensore
per chi inciampa spesso
per far ridere un giudice
per i lupi mannari, solo nelle notti di luna
per tagliare i capelli da soli
per mettere d'accordo il condominio
per chi colleziona francobolli
per dichiararsi senza parlare
per atterrare sul balcone giusto
per giocare a carte con sé stessi e perdere
per fare il gelato sul momento
per i contadini che odiano il fango
per ritrovare la macchina nel parcheggio
per tenere aperta una porta
per ascoltare i pettegolezzi dal tavolo accanto
per chi non sopporta il silenzio
per capire che cosa vuole il gatto
per i sub che soffrono il freddo
per accendere cento candeline
per un agente segreto molto vanitoso
per pagare solo in monetine
per lucidare le scarpe camminando
per vedere dietro gli angoli
per chi balla il liscio con i piedi degli altri
per scrivere lettere d'amore ai fantasmi
per i pinguini
per sbucciare cento patate
per chi vuole sembrare in riunione
per tenere fermo il cappello col vento
per fare la guardia ai biscotti
per comunicare con gli alieni
per chi ha una sola calza e tanta fantasia
per girare una telenovela in casa
per rispondere solo a chi ti sta simpatico
per nascondere una torta
per fare ginnastica senza accorgersene
per sposarsi in fretta
per svuotare una vasca col cucchiaio
per i maghi alle prime armi
per arrivare primi alla cassa
per rimanere da soli su un'isola, ma comodi
per dare da mangiare ai pesci rossi in vacanza
per chi perde sempre a tombola
per calmare un toro
`.trim().split('\n');
const CLIENTI = `
una nonna che va in moto|movimento,sicurezza,rumore
un vampiro vegetariano|taglio,cibo,luce
un pinguino in vacanza ai Caraibi|freddo,acqua,vento
una sposa in ritardo|movimento,bello,tempo
un ladro molto educato|luce,taglio,aiuto
un bagnino che non sa nuotare|sicurezza,acqua,vista
un re senza regno|lusso,comodo,rumore
una cantante senza voce|rumore,musica,bello
un astronauta con le vertigini|volo,sicurezza,ascolto
un cuoco che brucia tutto|cibo,freddo,acqua
un detective raffreddato|vista,ascolto,caldo
un gatto che comanda in casa|comodo,cibo,pelo
un pirata con il mal di mare|acqua,vista,sicurezza
un barbiere calvo|pelo,taglio,bello
una strega moderna|volo,pulito,cibo
un DJ in pensione|musica,luce,comodo
un vigile innamorato|rumore,luce,bello
un sonnambulo|luce,ascolto,sicurezza
un giardiniere allergico ai fiori|taglio,vento,acqua
un elefante smemorato|tempo,ascolto,movimento
un maggiordomo ribelle|pulito,rumore,lusso
un pescatore vegetariano|acqua,comodo,cibo
un postino inseguito dai cani|movimento,sicurezza,volo
una ballerina coi piedi freddi|caldo,musica,movimento
un orso che non riesce ad andare in letargo|comodo,caldo,cibo
un miliardario tirchio|lusso,numeri,sicurezza
un fantasma timido|luce,ascolto,vento
un pompiere sempre assetato|acqua,movimento,cibo
un parrucchiere per leoni|pelo,taglio,sicurezza
una maestra con quaranta alunni|rumore,tempo,ascolto
un supereroe in ritardo|volo,tempo,bello
un nonno che balla la techno|musica,movimento,luce
un marziano appena arrivato|segnale,vista,cibo
un gondoliere stonato|musica,acqua,bello
un tassista filosofo|movimento,comodo,ascolto
un lupo mannaro in ufficio|pelo,tempo,pulito
un esploratore che odia camminare|movimento,vista,comodo
un pasticcere notturno|cibo,luce,caldo
una regina in incognito|lusso,vista,pelo
un portiere d'albergo insonne|comodo,tempo,luce
un mago che ha perso il coniglio|vivo,vista,ascolto
un cowboy senza cavallo|movimento,rumore,vento
un influencer del Medioevo|bello,luce,vista
un camionista romantico|musica,luce,comodo
un pugile delicato|aiuto,comodo,sicurezza
uno scienziato distratto|numeri,aiuto,pericolo
un bambino che non vuole dormire|musica,luce,comodo
un politico in campagna elettorale|rumore,bello,aiuto
un subacqueo elegante|acqua,lusso,vista
un granchio con ambizioni|taglio,movimento,lusso
una coppia al primo viaggio|vista,comodo,tempo
un arbitro miope|vista,rumore,tempo
un apicoltore nervoso|sicurezza,vento,cibo
un notaio che vuole cambiare vita|volo,musica,numeri
un gelataio al Polo Nord|freddo,caldo,cibo
una zia che fa troppe domande|ascolto,vista,cibo
un musicista di strada sotto la pioggia|acqua,musica,lusso
un cavaliere senza drago|taglio,caldo,sicurezza
un meteorologo che non ci prende mai|vento,acqua,segnale
un coinquilino disordinato|pulito,cibo,aiuto
`.trim().split('\n').map(r => { const [k, t] = r.split('|'); return { k, t: t.split(',') }; });
const DICE = { vista: 'che veda lontano', numeri: 'che faccia i conti', tempo: 'che dica l\'ora', pericolo: 'che sia un po\' pericoloso', segnale: 'che prenda ovunque', vivo: 'che sembri vivo', ascolto: 'che ascolti bene', rumore: 'che faccia baccano', musica: 'che suoni', movimento: 'che si muova da solo', aiuto: 'che dia una mano', volo: 'che voli', vento: 'che faccia vento', caldo: 'che scaldi', sicurezza: 'che protegga', freddo: 'che rinfreschi', acqua: 'che c\'entri con l\'acqua', luce: 'che faccia luce', pulito: 'che pulisca', pelo: 'che abbia pelo o capelli', bello: 'che renda più belli', lusso: 'che sembri costoso', cibo: 'che dia da mangiare', taglio: 'che tagli', comodo: 'che sia comodo', spazio: 'che vada nello spazio', amore: 'che faccia innamorare' };
const SLOGAN = 'E se chiami adesso, in regalo una batteria di pentole!;Non è un telefono, è uno stile di vita!;Provato da tre dentisti su quattro!;Soddisfatti o rimborsati, più o meno!;Lo vogliono tutti, nessuno sa perché!;Funziona anche spento!;Garantito fino a domani!;Il tuo vecchio telefono piangerà!;Solo per oggi, e forse anche domani!;Approvato da una zia esperta!;Entra in tutte le tasche, se sono enormi!;Mai più senza, dicono dalla regia!;Lavabile, stirabile, discutibile!;Tecnologia svizzera, assemblato in garage!;Pesa come un ricordo!;In trentasei comode rate da tre lire!;Due al prezzo di tre!;Con custodia in vera finta pelle!;Visto in TV, cioè qui!;Le scorte finiscono, la vergogna no!;Il preferito dai bagnini del Trentino!;Non lasciarlo vicino al gatto!;Batteria inclusa, istruzioni no!;Perfetto come regalo per chi non ti piace!;Dura una vita, quella di una farfalla!;Consigliato da mio cognato!;Il futuro, ma con le ruote!;Ultimi quattromila pezzi!;Chiama ora e parla con nessuno!;Resiste a tutto tranne all\'uso!'.split(';');
