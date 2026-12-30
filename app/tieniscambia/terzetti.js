// Terzetti fatti apposta: "# Gruppo", poi righe con tre cose. Aggiungere solo in fondo a un gruppo.
const TER = `
# Vita quotidiana
Il caffè del mattino|La pizza del sabato|Il pisolino della domenica
Il telefono|Il divano|La doccia calda
Il cuscino preferito|La tazza preferita|La felpa preferita
Dormire dieci ore|Mangiare senza ingrassare|Non avere mai freddo
Il weekend|Le ferie d'agosto|Le feste di Natale
La lavatrice|Il frigorifero|Il forno
Fare la spesa|Cucinare|Lavare i piatti
Il lunedì libero|Il venerdì libero|Il mercoledì libero
Le chiavi di casa|Il portafoglio|Il telefono carico
La sveglia|Il traffico|La coda in posta
Il profumo|Il deodorante|Il balsamo
Le lenzuola pulite|Gli asciugamani morbidi|Il pigiama nuovo
La macchina|La bicicletta|Il treno
L'ascensore|Il riscaldamento|L'aria condizionata
Le candele|Le piante|I quadri
Lo specchio|L'orologio|Il calendario
Il parcheggio sotto casa|Il bar sotto casa|Il parco sotto casa
La colazione|Il pranzo|La cena
Il silenzio|La compagnia|La musica
Essere sempre in orario|Trovare sempre parcheggio|Non fare mai la fila
Le cuffie|Il caricabatterie|La custodia
Le pantofole|La vestaglia|La coperta di pile
Il balcone|La cantina|La vasca
Vivere al mare|Vivere in montagna|Vivere in centro
Il vicino che canta|Il vicino che trapana|Il vicino che cucina aglio
Stirare|Passare l'aspirapolvere|Pulire il bagno
Il letto rifatto|La scrivania in ordine|Il lavandino vuoto
La pioggia sul tetto|Il sole in faccia|La neve fuori
Fare tardi la sera|Alzarsi tardi|Andare a letto presto
L'ombrello|Gli occhiali da sole|I guanti
# A tavola
La pizza|La pasta|Il gelato
Il sale|Lo zucchero|Il burro
Il pane|Il formaggio|Il vino
Il cioccolato|Le patatine|I biscotti
La carbonara|La lasagna|La parmigiana
Gli arrosticini|Il sushi|L'hamburger
La maionese|Il ketchup|La senape
Il tiramisù|Il cannolo|Il babà
Il cornetto|La brioche col gelato|I pancake
Il pomodoro|La cipolla|L'aglio
L'olio d'oliva|Il parmigiano|Il basilico
La Coca-Cola|L'aranciata|Il tè freddo
Il panettone|Il pandoro|La colomba
La frittura|La griglia|Il forno a legna
La colazione dolce|La colazione salata|Saltare la colazione
Il ristorante stellato|La trattoria|Il cibo da asporto
Il pranzo dalla nonna|La cena tra amici|La cena in due
Le verdure|La frutta|I legumi
Il prosciutto|La mortadella|Il salame
Il caffè|Il tè|La cioccolata calda
Lo spritz|La birra|Il prosecco
Le uova|La farina|Il latte
Il peperoncino|Il pepe|L'origano
La nutella|La marmellata|Il miele
Il bis di primo|Il bis di dolce|L'antipasto infinito
Mangiare piccante|Mangiare con le mani|Mangiare a mezzanotte
L'ultima fetta di torta|La crosta della pizza|La punta del cono
Il cenone di Natale|Il pranzo di Pasqua|La grigliata di Ferragosto
Le olive|I capperi|I cetriolini
Il gelato d'inverno|La minestra d'estate|La pizza a colazione
# Superpoteri e magie
Volare|Diventare invisibile|Leggere nel pensiero
Viaggiare nel passato|Viaggiare nel futuro|Fermare il tempo
Parlare con gli animali|Parlare tutte le lingue|Parlare con gli oggetti
Non dormire mai|Non mangiare mai|Non ammalarsi mai
Il teletrasporto|La superforza|La supervelocità
Respirare sott'acqua|Camminare sui muri|Passare attraverso i muri
Una bacchetta magica|Una macchina del tempo|Un mantello invisibile
Un drago|Un unicorno|Un genio della lampada
Ricordare tutto|Dimenticare a comando|Sapere quando mentono
Soldi infiniti|Tempo infinito|Pazienza infinita
Cambiare aspetto|Cambiare voce|Cambiare età
Controllare il meteo|Controllare i sogni|Controllare i semafori
Un clone che lavora|Un clone che pulisce|Un clone che va alle riunioni
Rivivere un giorno|Cancellare un giorno|Raddoppiare un giorno
Vedere al buio|Sentire a chilometri|Annusare come un cane
Una tasca senza fondo|Una penna che indovina|Una sveglia che ferma l'alba
Conoscere il futuro dell'altro|Conoscere il proprio|Conoscere quello del mondo
Un robot cuoco|Un robot autista|Un robot che ascolta
Essere un genio|Essere un atleta|Essere un artista
Vincere sempre a carte|Vincere sempre le discussioni|Vincere sempre al sorteggio
Avere una coda|Avere le ali|Avere le branchie
Rimpicciolirsi|Diventare gigante|Diventare elastici
Far crescere le piante|Far addormentare le persone|Far smettere la pioggia
Una giornata da gatto|Una giornata da aquila|Una giornata da delfino
# Voi due
Gli abbracci|I baci|Le coccole
Le sorprese|I regali|Le lettere
Il primo appuntamento|Il primo bacio|Il primo viaggio
Dormire abbracciati|Cucinare insieme|Viaggiare insieme
I messaggi del buongiorno|I messaggi della buonanotte|I messaggi a caso
Guardare serie insieme|Fare sport insieme|Fare la spesa insieme
Una cena elegante|Una serata in pigiama|Una notte in tenda
Ridere insieme|Parlare fino a tardi|Stare in silenzio insieme
Un ballo lento|Un karaoke in due|Una foto buffa
La gelosia|Il broncio|Le frecciatine
Tenersi per mano|Appoggiarsi alla spalla|Il bacio sulla fronte
I soprannomi|Le battute segrete|Le canzoni vostre
Colazione a letto|Bagno caldo in due|Massaggio ai piedi
Conoscere gli amici|Conoscere la famiglia|Conoscere gli ex
Chiedere scusa per primi|Avere sempre ragione|Dimenticare i litigi
Rubare le patatine|Rubare la coperta|Rubare la felpa
Il weekend fuori|La settimana al mare|La gita di un giorno
Le foto insieme|I video insieme|I ricordi senza foto
Un cane insieme|Un gatto insieme|Dieci piante insieme
Dire ti amo|Dimostrarlo|Scriverlo
Una casa al mare|Una casa in montagna|Una casa sull'albero
San Valentino|L'anniversario|Il compleanno
Andare al cinema|Andare a teatro|Andare a un concerto
Ballare in cucina|Cantare in macchina|Correre sotto la pioggia
# Schermi e musica
I film|Le serie|I libri
WhatsApp|Instagram|YouTube
TikTok|Netflix|Spotify
Harry Potter|Il Signore degli Anelli|Star Wars
I Simpson|I Griffin|Futurama
Titanic|Pretty Woman|Dirty Dancing
Batman|Spider-Man|Iron Man
Il cinema|Il divano|Il drive-in
I cartoni animati|I documentari|I quiz
Friends|Breaking Bad|Stranger Things
La radio|Il giradischi|Lo streaming
I concerti|I festival|I musical
Vasco Rossi|Ligabue|Jovanotti
Lucio Dalla|Lucio Battisti|Pino Daniele
Sanremo|I Mondiali|Gli Oscar
I videogiochi|I giochi da tavolo|Le carte
Mario|Sonic|Pac-Man
I meme|I vocali|Le emoji
Le foto|I video|Le note
Internet in vacanza|Internet a casa|Internet al lavoro
Le commedie|Gli horror|I film d'amore
Shrek|Nemo|Woody
Il pianoforte|La chitarra|La batteria
Cantare bene|Ballare bene|Suonare bene
Il finale a sorpresa|Il finale felice|Il finale aperto
Il telecomando|Il joystick|Il microfono
Topolino|Paperino|Pippo
Il rock|Il pop|Il rap
# In giro
Parigi|Roma|New York
Il mare|La montagna|La città
L'aereo|La nave|Il camper
La Sardegna|La Sicilia|La Puglia
L'Abruzzo|La Toscana|Il Trentino
L'albergo|Il campeggio|L'agriturismo
La valigia leggera|Il posto al finestrino|Il volo diretto
Il Giappone|L'Australia|Il Brasile
La crociera|Il safari|Il giro in moto
Le terme|Il parco giochi|Il museo
La guida turistica|La mappa di carta|Il navigatore
Vedere l'aurora boreale|Vedere le piramidi|Vedere la Grande Muraglia
Il tramonto|L'alba|Le stelle
La spiaggia libera|Il lido attrezzato|Lo scoglio deserto
Visitare tutto|Non fare niente|Mangiare ovunque
I souvenir|Le cartoline|Le foto
Il treno di notte|La macchina di notte|Il traghetto di notte
La neve|La sabbia|Il prato
Viaggiare in due|Viaggiare in gruppo|Viaggiare da soli
Lo snorkeling|Lo sci|Il trekking
Un anno in giro|Una casa all'estero|Cento weekend fuori
La Spagna|La Grecia|Il Portogallo
Venezia|Firenze|Napoli
Il gelato sul lungomare|La pizza al porto|Il fritto in spiaggia
# Ricordi
La ricreazione|La gita scolastica|L'ultimo giorno di scuola
Il Game Boy|Le figurine|Il pallone
I cartoni del pomeriggio|La merenda|I compiti copiati
L'altalena|Lo scivolo|La giostra
Il primo telefono|Il primo motorino|Il primo concerto
L'estate a tredici anni|L'estate a diciotto anni|L'estate prossima
La scuola elementare|Le medie|Le superiori
Nascondino|Un due tre stella|Palla avvelenata
La nonna che cucina|Il nonno che racconta|La zia che fa regali
I diari segreti|Le foto stampate|Le videocassette
Il Natale da bambini|Il compleanno da bambini|Il mare da bambini
I pattini|Lo skateboard|La bicicletta
Il primo amore|Il migliore amico|La maestra preferita
La Nutella col pane|Il ghiacciolo|Lo zucchero filato
I Lego|I peluche|Le macchinine
La macchinetta della scuola|Il bidello simpatico|Il banco in fondo
Squilli e messaggini|I bigliettini in classe|Le telefonate infinite
La sala giochi|Il videonoleggio|L'edicola
Tornare bambini|Restare così|Sapere come sarà
Il baule dei travestimenti|La casa sull'albero|La capanna di coperte
# Animali e natura
I cani|I gatti|I cavalli
I delfini|Le tartarughe|Le balene
Le farfalle|Le lucciole|Le coccinelle
L'estate|L'autunno|La primavera
Il bosco|Il fiume|Il prato
Le stelle cadenti|L'arcobaleno|L'eclissi
I panda|I koala|I pinguini
Le mucche|Le pecore|Le galline
Il leone|La tigre|Il lupo
La luna|Le nuvole|Il vento
I girasoli|Le rose|I tulipani
Le zanzare|Le vespe|I moscerini
I piccioni|I gabbiani|I corvi
Il temporale|La nebbia|La grandine
L'orso|Il gorilla|L'elefante
Il criceto|Il coniglio|Il pesce rosso
Un orto|Un giardino|Un acquario
I ragni|I topi|I serpenti
Il canto degli uccelli|Il rumore del mare|Il fuoco che scoppietta
La volpe|Il riccio|Lo scoiattolo
# Assurdità
Un naso da clown|Le orecchie da coniglio|I piedi da papera
Un elefante in salotto|Un pinguino nel frigo|Una capra sul balcone
Ridere come una iena|Camminare come un granchio|Dormire come un pipistrello
Una settimana in rima|Una settimana al buio|Una settimana scalzi
Starnutire coriandoli|Piangere aranciata|Sudare cioccolato
Una sedia che parla|Un frigo che giudica|Una doccia che canta
Avere tre braccia|Avere quattro occhi|Avere due teste
Pioggia di pizza|Neve di zucchero|Grandine di polpette
Un maggiordomo pigro|Un cuoco bugiardo|Un autista che sbaglia
Un cappello che fischia|Scarpe che ridono|Pantaloni che commentano
Vivere in un faro|Vivere in un sottomarino|Vivere in un supermercato
Un gatto avvocato|Un cane dentista|Un criceto commercialista
Parlare solo cantando|Parlare solo a gesti|Parlare solo in dialetto
Un'invasione di papere|Un'invasione di alieni|Un'invasione di zii
Una statua in piazza|Una canzone su di te|Un panino col tuo nome
Il re dei piccioni|La regina delle formiche|Il sindaco dei gatti
Un vulcano in giardino|Un lago in soggiorno|Un tornado in cantina
Un letto volante|Un divano a motore|Una vasca con le ruote
Mangiare solo cose gialle|Mangiare solo cose tonde|Mangiare solo cose fredde
Lunedì due volte|Niente domenica|Agosto a novembre
`.trim().split('\n').reduce((a, r) => { if (r[0] === '#') a.gr.push(r.slice(2)); else if (r) a.push({ k: r, v: r.split('|'), g: a.gr.length - 1 }); return a; }, Object.assign([], { gr: [] }));
