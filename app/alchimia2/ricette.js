// Ricette di Alchimia. Riga: emoji nome: a+b, c+d. Aggiungere solo in fondo.
const RICETTE = `
💧 acqua:
🔥 fuoco:
🌍 terra:
💨 aria:
🌫️ vapore: acqua+fuoco
🟤 fango: acqua+terra
🌋 lava: fuoco+terra
🏜️ polvere: aria+terra
🌬️ vento: aria+aria
🌊 lago: acqua+acqua
🌊 mare: lago+lago, lago+acqua
🐋 oceano: mare+mare, mare+acqua
⛰️ montagna: terra+terra, collina+terra
☀️ sole: fuoco+fuoco
☁️ nuvola: vapore+aria, vapore+cielo, acqua+cielo
🌁 nebbia: nuvola+terra, acqua+aria, vapore+terra
🌧️ pioggia: nuvola+acqua, nuvola+nuvola, nebbia+acqua
⛈️ tempesta: nuvola+vento, pioggia+vento, pioggia+pioggia
⚡ fulmine: tempesta+fuoco, nuvola+fuoco, tempesta+energia
🌈 arcobaleno: pioggia+sole, nuvola+sole
🪨 pietra: lava+aria, lava+acqua, montagna+vento, fango+fuoco
🏖️ sabbia: pietra+aria, pietra+vento, pietra+mare, pietra+oceano
🏝️ spiaggia: sabbia+mare, sabbia+acqua, sabbia+oceano
🏜️ deserto: sabbia+sabbia, sabbia+sole, sabbia+terra, spiaggia+sole
🌋 vulcano: lava+montagna, lava+terra, lava+lava
💥 eruzione: vulcano+energia, vulcano+fuoco, vulcano+vapore
⚙️ metallo: pietra+fuoco, pietra+lava
🪟 vetro: sabbia+fuoco, sabbia+lava, sabbia+fulmine
🧱 mattone: fango+sole, argilla+fuoco, argilla+sole
🏺 argilla: fango+pietra, fango+sabbia, fango+terra
🌱 vita: fulmine+mare, fulmine+oceano, fulmine+fango, energia+fango, vulcano+oceano
🔋 energia: fuoco+aria, fuoco+vento, sole+aria
🌌 cielo: aria+nuvola
🌙 luna: cielo+pietra, cielo+notte
⭐ stella: cielo+fuoco, luna+notte
🪐 pianeta: cielo+terra, stella+terra, spazio+terra
🌌 spazio: cielo+stella, cielo+cielo, stella+stella, luna+cielo
☄️ meteora: spazio+pietra, cielo+lava, spazio+fuoco
🌃 notte: cielo+tempo, luna+tempo, sole+luna
⏳ tempo: sabbia+vetro, sole+luna piena
🌕 luna piena: luna+luna, lupo+notte
🌅 alba: sole+montagna, sole+terra, notte+tempo
🌇 tramonto: sole+mare, sole+oceano, alba+tempo
❄️ freddo: montagna+aria, vento+notte, vento+acqua
🧊 ghiaccio: freddo+acqua, freddo+lago
🌨️ neve: freddo+pioggia, freddo+nuvola, pioggia+montagna
⛄ pupazzo di neve: neve+uomo, neve+carota, neve+bambino
🏔️ ghiacciaio: ghiaccio+montagna, neve+montagna, ghiaccio+ghiaccio
🧊 iceberg: ghiaccio+mare, ghiaccio+oceano, ghiacciaio+mare
🚢 Titanic: iceberg+nave
🌀 uragano: tempesta+mare, tempesta+oceano, tempesta+tempesta, tornado+mare
🌪️ tornado: vento+vento, vento+tempesta, vento+energia
🌊 tsunami: terremoto+mare, terremoto+oceano, meteora+mare
🫨 terremoto: energia+terra, terra+tempesta, montagna+energia, eruzione+terra
💨 fumo: fuoco+legno, fuoco+erba, fuoco+albero, fuoco+foglia
⚫ carbone: legno+pietra, albero+tempo, fuoco+carbone vecchio
💎 diamante: carbone+tempo, carbone+pietra, carbone+energia
🪙 oro: metallo+sole, pietra+sole, metallo+arcobaleno
🥈 argento: metallo+luna
🟫 ruggine: metallo+acqua, metallo+pioggia, metallo+mare
🧂 sale: mare+fuoco
🌿 pianta: vita+terra, seme+terra, seme+acqua, pioggia+terra
🌾 erba: pianta+terra, pianta+pianta, pianta+campo
🌳 albero: pianta+tempo, pianta+montagna, pianta+sole
🌲 foresta: albero+albero, albero+terra
🌴 giungla: foresta+pioggia, foresta+sole, foresta+foresta
🍃 foglia: albero+vento, pianta+vento, albero+aria
🍂 autunno: foglia+tempo, foglia+vento, foglia+freddo
🌸 fiore: pianta+arcobaleno, pianta+pioggia, erba+arcobaleno, erba+sole
🌹 rosa: fiore+amore, fiore+sangue
🌻 girasole: fiore+sole
🌷 giardino: fiore+fiore, fiore+casa, erba+casa
🌼 primavera: fiore+tempo, fiore+alba
🍄 fungo: foresta+pioggia battente, albero+pioggia, terra+nebbia, foresta+nebbia
🌵 cactus: deserto+pianta, sabbia+pianta, deserto+vita
🌴 palma: spiaggia+pianta, spiaggia+albero, deserto+albero
🥥 cocco: palma+frutta, palma+tempo, palma+scimmia
🏝️ isola: vulcano+mare, oceano+terra, mare+terra, oceano+spiaggia
🌾 grano: erba+contadino, campo+seme, campo+sole, erba+pietra
🌰 seme: fiore+aria, fiore+terra, fiore+vento, vita+pietra
🚜 campo: terra+uomo, terra+contadino, terra+attrezzo, erba+attrezzo
🌿 alga: pianta+mare, pianta+oceano, pianta+lago, vita+lago
🪸 corallo: alga+pietra, alga+tempo, vita+isola
🐟 pesce: vita+acqua, vita+mare, vita+oceano, uovo+mare
🥚 uovo: vita+vita, uccello+uccello, gallina+gallina, uccello+tempo
🐦 uccello: uovo+aria, uovo+cielo, vita+aria, vita+cielo
🦎 lucertola: uovo+terra, uovo+sabbia, uovo+pietra, vita+sabbia
🐍 serpente: lucertola+sabbia, lucertola+erba, lucertola+giungla
🐢 tartaruga: lucertola+pietra, lucertola+mare, uovo+spiaggia
🐊 coccodrillo: lucertola+fiume, lucertola+lago, lucertola+acqua
🏞️ fiume: pioggia+pioggia battente, acqua+montagna, lago+montagna, ghiacciaio+sole
💧 cascata: fiume+montagna, fiume+pietra
🌧️ pioggia battente: pioggia+tempesta, pioggia+tempo
🐸 rana: lucertola+pioggia, uovo+lago, pesce+terra, vita+pioggia
🤴 principe: rana+amore, rana+bacio, re+bambino
🦖 dinosauro: lucertola+tempo, uovo+dinosauro, lucertola+montagna, uovo+tempo
🦴 fossile: dinosauro+pietra, dinosauro+tempo, dinosauro+meteora
🛢️ petrolio: fossile+tempo, fossile+pressa, fossile+terra
⛽ benzina: petrolio+fuoco, petrolio+auto
🐉 drago: lucertola+fuoco, dinosauro+fuoco, serpente+fuoco
🦕 mostro di Loch Ness: dinosauro+lago, drago+lago
🦣 mammut: elefante+neve, elefante+freddo, elefante+tempo
🐒 scimmia: animale+giungla, animale+albero, animale+banana
🐾 animale: vita+foresta, vita+erba, uovo+foresta, vita+montagna
🧍 uomo: animale+tempo, scimmia+tempo, argilla+vita, scimmia+attrezzo
❤️ amore: uomo+uomo, uomo+cuore
💋 bacio: amore+amore, amore+uomo
👶 bambino: amore+casa, amore+tempo, bacio+amore, uovo+uomo
👨‍👩‍👧 famiglia: bambino+casa, bambino+uomo, bambino+amore
👵 nonna: famiglia+tempo, uomo+tempo, famiglia+pasta
👴 nonno: nonna+amore, nonna+uomo, nonna+tempo
🫀 cuore: uomo+vita, uomo+energia
🩸 sangue: uomo+spada, uomo+coltello, vampiro+uomo
💀 scheletro: uomo+fuoco, uomo+tempo lungo, zombi+tempo
⌛ tempo lungo: tempo+tempo
👻 fantasma: scheletro+notte, casa+notte, scheletro+aria, castello+notte
🧟 zombi: scheletro+vita, scheletro+sangue, uomo+cimitero
🪦 cimitero: scheletro+terra, scheletro+scheletro, scheletro+pietra
🧛 vampiro: pipistrello+uomo, pipistrello+sangue, uomo+luna, fantasma+sangue
🦇 pipistrello: uccello+notte, topo+notte, topo+uccello
🧄 aglio: pianta+vampiro, verdura+vampiro
🐺 lupo: animale+luna, animale+notte, cane+luna, cane+foresta
🐺 lupo mannaro: uomo+lupo, uomo+luna piena, lupo+luna piena
🐕 cane: animale+uomo, animale+casa, lupo+casa
🐈 gatto: animale+pesce, animale+latte, cane+gomitolo, topo+casa, animale+divano
🧶 gomitolo: lana+attrezzo, lana+lana, lana+nonna
🐭 topo: animale+formaggio, animale+terra, animale+grano
🐄 mucca: animale+campo, animale+fattoria, animale+contadino
🐴 cavallo: animale+vento, animale+cavaliere, animale+energia
🐑 pecora: animale+nuvola, animale+collina, animale+lana
🐷 maiale: animale+fango, animale+ghianda
🐔 gallina: uccello+campo, uccello+fattoria, uccello+uomo, uovo+fattoria
🐰 coniglio: animale+carota, animale+giardino, animale+amore
🦊 volpe: animale+gallina, animale+autunno
🐻 orso: animale+miele, animale+ghiacciaio, animale+fiume
🐻‍❄️ orso polare: orso+ghiaccio, orso+neve, orso+iceberg
🐼 panda: orso+bambù
🎋 bambù: erba+tempo, erba+pioggia, erba+giungla
🦁 leone: gatto+deserto, animale+sole, animale+re, animale+savana
🐯 tigre: gatto+giungla, leone+giungla, gatto+tempesta
🌾 savana: erba+deserto, erba+leone
🐘 elefante: animale+savana lontana, animale+acqua, animale+cascata
🗺️ savana lontana: savana+savana, savana+terra
🦒 giraffa: animale+foglia, cavallo+savana, animale+nuvola alta
☁️ nuvola alta: nuvola+montagna, nuvola+cielo
🦓 zebra: cavallo+strada, cavallo+notte, cavallo+prigione
🦄 unicorno: cavallo+arcobaleno, cavallo+magia, cavallo+stella
🐪 cammello: cavallo+deserto, animale+deserto, animale+sabbia
🐐 capra: animale+montagna, pecora+montagna
🫏 asino: cavallo+contadino, cavallo+scuola, cavallo+carota
🦌 cervo: animale+foresta, cavallo+foresta
🛷 renna: cervo+neve, cervo+Babbo Natale, cervo+freddo
🐿️ scoiattolo: animale+ghianda caduta, topo+albero, topo+foresta
🌰 ghianda: albero+seme, albero+autunno
🍁 ghianda caduta: ghianda+terra, ghianda+vento
🦔 riccio: topo+cactus, animale+cactus
🦘 canguro: coniglio+deserto, coniglio+tasca, topo+deserto
👖 tasca: stoffa+attrezzo, vestito+buco
🕳️ buco: terra+aria compressa, terra+meteora, attrezzo+terra profonda
🎈 aria compressa: aria+energia, aria+metallo
⛏️ terra profonda: terra+tempo, terra+pietra
🌑 buco nero: buco+spazio, stella+tempo, spazio+tempo, stella+energia
🦅 aquila: uccello+montagna, uccello+cielo
🦉 gufo: uccello+libro, uccello+luna, uccello+foresta
🦜 pappagallo: uccello+arcobaleno, uccello+giungla, uccello+pirata
🐧 pinguino: uccello+ghiaccio, uccello+neve, uccello+freddo
🕊️ piccione: uccello+città, uccello+piazza
🦆 anatra: uccello+lago, uccello+acqua, uccello+fiume
🦢 cigno: anatra+amore, anatra+tempo, uccello+amore
🐣 pulcino: uovo+sole, uovo+gallina, gallina+tempo
🔥 fenice: uccello+fuoco, aquila+fuoco
🦩 fenicottero: uccello+spiaggia, uccello+gambero
🦐 gambero: pesce+sale, pesce+rosa
🐙 polpo: pesce+pesce, pesce+pietra
🦀 granchio: pesce+spiaggia, pesce+sabbia
🦈 squalo: pesce+sangue, pesce+coltello, pesce+lupo
🐋 balena: pesce+oceano, pesce+elefante, pesce+montagna
🐬 delfino: pesce+uomo, pesce+scuola, pesce+cane
🧜 sirena: pesce+amore, delfino+uomo, uomo+pesce rosso
🐠 pesce rosso: pesce+vetro, pesce+casa, pesce+oro
🐡 pesce palla: pesce+aria, pesce+cactus, pesce+pallone
🐚 conchiglia: granchio+tempo, spiaggia+animale, spiaggia+vita
🦪 perla: conchiglia+sabbia, conchiglia+luna, conchiglia+tempo
🐌 lumaca: conchiglia+terra, conchiglia+pioggia, conchiglia+erba
🐝 ape: vita+fiore, fiore+uccello, animale+fiore
🍯 miele: ape+fiore, ape+ape, ape+albero
🕯️ cera: ape+attrezzo, ape+casa, miele+fuoco
🕯️ candela: cera+fuoco, cera+corda
🦋 farfalla: bruco+tempo, bruco+arcobaleno, fiore+bruco
🐛 bruco: vita+foglia, lumaca+foglia, vita+pianta
🕷️ ragno: vita+polvere, bruco+notte, animale+corda
🕸️ ragnatela: ragno+ragno, ragno+casa, ragno+aria
🦸 Uomo Ragno: ragno+uomo, ragno+supereroe
🦸 supereroe: uomo+fulmine, uomo+meteora, uomo+mantello
🧣 mantello: stoffa+vento, stoffa+aria
🦟 zanzara: vita+lago fermo, vampiro+ape, vampiro+estate
🪷 lago fermo: lago+tempo, lago+erba
😡 insonnia: zanzara+notte, caffè+notte, bambino+notte
🐜 formica: vita+zucchero, vita+briciole
🍞 briciole: pane+attrezzo, biscotto+tempo
🧵 seta: bruco+attrezzo, ragno+attrezzo, bruco+bruco
🐑 lana: pecora+attrezzo, pecora+forbici, pecora+uomo
🧵 stoffa: lana+macchina, seta+attrezzo, cotone+attrezzo, lana+seta
☁️ cotone: pianta+nuvola, pianta+lana
👗 vestito: stoffa+uomo, stoffa+stoffa, stoffa+forbici
👘 vestito da sposa: vestito+amore, vestito+matrimonio
💍 anello: diamante+oro, oro+amore, oro+attrezzo
💒 matrimonio: anello+amore, anello+uomo, anello+bacio
🌙 luna di miele: matrimonio+viaggio, luna+miele, matrimonio+luna
🧳 viaggio: aereo+uomo, valigia+uomo, treno+uomo, mappa+uomo
🧳 valigia: vestito+scatola, vestito+borsa
👜 borsa: stoffa+corda, cuoio+corda
🟤 cuoio: mucca+coltello, mucca+attrezzo, mucca+sole
👢 stivale: cuoio+cuoio, cuoio+uomo, cuoio+cavaliere
🇮🇹 Italia: stivale+mare, pizza+terra, pasta+terra
🗼 torre di Pisa: Italia+torre, torre+terremoto, torre+fango
🏟️ Colosseo: Italia+pietra, Roma+gladiatore, Roma+pietra
🏛️ Roma: Italia+città, Italia+lupo, Italia+antico
⚔️ gladiatore: guerriero+Roma, guerriero+leone
🏛️ antico: casa+tempo lungo, tempo lungo+pietra
🚣 Venezia: Italia+acqua, città+acqua, città+mare, città+lago
🛶 gondola: Venezia+barca, Venezia+legno, barca+amore
🎭 carnevale: Venezia+maschera, maschera+festa
🎭 maschera: uomo+legno intagliato, faccia+carta
🪵 legno intagliato: legno+coltello, legno+artista
😀 faccia: uomo+specchio, uomo+foto, uomo+sole
🪞 specchio: vetro+argento, vetro+metallo, vetro+uomo
🪵 legno: albero+attrezzo, albero+uomo, albero+fulmine, albero+sega
🔨 attrezzo: uomo+metallo, uomo+pietra, legno+metallo, scimmia+metallo
🪚 sega: attrezzo+legno, metallo+albero
🔪 coltello: metallo+pietra, attrezzo+metallo
✂️ forbici: coltello+coltello, coltello+attrezzo
⚔️ spada: metallo+coltello, coltello+guerriero, metallo+cavaliere, metallo+fuoco
🛡️ armatura: metallo+uomo di ferro, metallo+vestito, metallo+guerriero
🤖 uomo di ferro: robot+uomo, robot+supereroe
🤺 guerriero: uomo+attacco, spada+uomo forte, uomo+drago
💪 uomo forte: uomo+elefante, uomo+orso, uomo+palestra
🥊 attacco: energia+uomo forte, uomo+energia pura
🔆 energia pura: energia+energia, energia+sole
🐎 cavaliere: guerriero+cavallo, cavallo+uomo, spada+cavallo
👑 re: uomo+oro, uomo+corona, cavaliere+oro, uomo+castello
👑 corona: oro+oro
👸 regina: re+amore, corona+rosa, ape+corona
🏰 castello: re+casa, cavaliere+casa, torre+torre, re+torre, casa+drago
🗼 torre: casa+casa alta, mattone+montagna, pietra+muro alto
🏢 casa alta: casa+cielo, casa+nuvola, casa+aria
🧱 muro: mattone+mattone, pietra+mattone, pietra+pietra
🧱 muro alto: muro+muro, muro+pietra
🏯 Muraglia Cinese: muro alto+Cina, muro alto+montagna, muro+Cina
🏠 casa: muro+uomo, muro+legno, legno+uomo, mattone+uomo, legno+legno
🛖 capanna: casa+foglia, casa+giungla
🧊 igloo: casa+ghiaccio, casa+neve, casa+freddo
🏕️ tenda: casa+stoffa, stoffa+foresta, stoffa+montagna
🔥 falò: fuoco+tenda, legno+fuoco grande, fuoco+foresta sicura
🎇 fuoco grande: fuoco+energia
🌲 foresta sicura: foresta+uomo
🏘️ paese: casa+casa, casa+strada
🏙️ città: paese+paese, paese+casa, paese+strada, paese+tempo
🌆 metropoli: città+città, città+grattacielo
🏙️ grattacielo: città+casa alta, casa alta+casa alta, casa alta+metallo, città+cielo
🗽 New York: metropoli+grattacielo, metropoli+mela, metropoli+statua
🗿 statua: pietra+artista, uomo+Medusa
🐍 Medusa: serpente+uomo, serpente+regina
🗼 Parigi: città+amore, metropoli+amore, città+croissant
🥐 croissant: pane+burro, pane+luna
🗼 Torre Eiffel: Parigi+metallo, Parigi+torre, torre+metallo
⛪ chiesa: casa+preghiera, casa+angelo, casa+campana
🙏 preghiera: uomo+angelo, uomo+cielo
👼 angelo: uomo+nuvola, bambino+cielo
😈 diavolo: angelo+fuoco, uomo+inferno, angelo+lava
🔥 inferno: fuoco+terra profonda, lava+buco, fuoco+cimitero
🔔 campana: metallo+aria sonora, metallo+musica, metallo+chiesa
🔊 aria sonora: aria+musica, aria+tamburo
🥁 tamburo: cuoio+legno, attrezzo+cuoio
🎵 musica: uomo+uccello canterino, tamburo+uomo, vento+legno, uomo+chitarra, corda+corda
🐤 uccello canterino: uccello+alba, uccello+albero, uccello+primavera
🎸 chitarra: legno+corda, legno+musica
🪢 corda: erba+attrezzo tondo, lana+tempo, pianta+attrezzo, liana+attrezzo
⭕ attrezzo tondo: ruota+attrezzo, ruota+ruota
🌿 liana: giungla+pianta, giungla+albero, giungla+scimmia
🦍 Tarzan: liana+uomo, giungla+uomo
🎹 pianoforte: musica+mobile
🎻 violino: chitarra+albero, chitarra+tempo, musica+corda
🎤 concerto: musica+uomo, musica+musica, musica+folla
👥 folla: uomo+città, uomo+piazza, famiglia+famiglia, uomo+metropoli
⛲ piazza: paese+chiesa, paese+pietra, città+fontana, paese+uomo
⛲ fontana: pietra+acqua, acqua+statua, acqua+giardino
💃 ballo: musica+amore, musica+festa, musica+energia
🎉 festa: musica+casa, torta+uomo, torta+folla
🎂 compleanno: festa+torta, torta+candela, bambino+tempo, festa+candela
🎁 regalo: scatola+festa, scatola+amore, scatola+compleanno, scatola+Babbo Natale
📦 scatola: carta+carta, carta+attrezzo, legno+buco
🎅 Babbo Natale: uomo+regalo, nonno+neve, nonno+regalo
🎄 albero di Natale: albero+stella, albero+regalo, albero+candela, albero+Babbo Natale
🎄 Natale: albero di Natale+casa, albero di Natale+famiglia, Babbo Natale+notte, neve+festa
🧙 Befana: nonna+scopa, nonna+regalo, nonna+carbone
🧹 scopa: legno+paglia, albero+polvere, legno+polvere
🌾 paglia: grano+attrezzo, erba+sole forte
🔆 sole forte: sole+sole, sole+estate
☀️ estate: sole+tempo caldo, sole+vacanza
🌡️ tempo caldo: tempo+sole, tempo+fuoco
🏖️ vacanza: spiaggia+uomo, spiaggia+valigia, viaggio+spiaggia, viaggio+mare
🧙 strega: nonna+magia, scopa+uomo, gatto nero+uomo
🐈‍⬛ gatto nero: gatto+notte, gatto+strega, gatto+carbone, gatto+sfortuna
😖 sfortuna: specchio+attacco, specchio+pietra, specchio+buco
✨ magia: uomo+stella, uomo+arcobaleno, energia+arcobaleno, energia+luna
🧙‍♂️ mago: uomo+magia, uomo+bacchetta, nonno+magia
🪄 bacchetta: legno+magia, legno+stella
⚗️ alchimista: mago+oro, mago+metallo, uomo+pozione
🧪 pozione: acqua+magia, strega+acqua, vetro+magia
🧞 genio: magia+lampada, pozione+aria, magia+fumo
💡 lampada: vetro+energia, vetro+fuoco, vetro+elettricità, metallo+luce
🔌 elettricità: metallo+energia, fulmine+metallo, energia+macchina
🔆 luce: lampada+notte, sole+vetro
🛞 ruota: legno+pietra tonda, attrezzo+pietra, legno+movimento
🪨 pietra tonda: pietra+tempo
🏃 movimento: uomo+vento, animale+energia pura
🛒 carro: ruota+legno, ruota+cavallo, ruota+scatola
🚲 bicicletta: ruota+uomo, ruota+metallo, attrezzo tondo+uomo
🏍️ moto: bicicletta+benzina, bicicletta+motore, bicicletta+energia
⚙️ macchina: attrezzo+attrezzo, metallo+vapore, attrezzo+energia
🔧 motore: macchina+benzina, macchina+fuoco, macchina+petrolio
🚗 auto: carro+motore, macchina+ruota, carro+benzina, motore+ruota
🏎️ Ferrari: auto+cavallo, auto+Italia, auto+sole rosso
🔴 sole rosso: sole+sangue, sole+tramonto
🚕 taxi: auto+oro, auto+New York, auto+città
🚓 polizia: auto+legge, uomo+legge, auto+ladro
⚖️ legge: libro+re, libro+giudice, uomo+libro mastro
📒 libro mastro: libro+oro, libro+soldi
🧑‍⚖️ giudice: uomo+bilancia, uomo+parrucca
⚖️ bilancia: metallo+corda, attrezzo+corda
💇 parrucca: lana+uomo, lana+testa
🗣️ testa: uomo+faccia, scheletro+faccia
🏛️ prigione: polizia+casa, muro+ladro, ladro+polizia, metallo+casa
🥷 ladro: uomo+notte, uomo+maschera, uomo+soldi rubati
💰 soldi rubati: soldi+notte, banca+notte
💶 soldi: carta+oro, oro+uomo ricco, metallo+re, carta+banca
🤑 uomo ricco: uomo+diamante, uomo+soldi, re+soldi
🏦 banca: soldi+casa, soldi+soldi, oro+casa
🚌 autobus: auto+folla, auto+scuola, auto+auto
🚚 camion: auto+scatola, auto+metallo, auto+fattoria
🚜 trattore: auto+campo, macchina+campo, auto+contadino
🚂 treno: macchina+vapore, vapore+carro, carro+metallo, vapore+ruota
🛤️ strada: pietra+ruota, pietra+carro, terra+ruota, terra+carro
🚇 metropolitana: treno+città, treno+terra, treno+terra profonda
🛵 Vespa: moto+ape, moto+Italia, moto+Roma
⛵ barca: legno+acqua, legno+mare, legno+lago, legno+fiume
⛵ barca a vela: barca+vento, barca+stoffa
🚢 nave: barca+metallo, barca+barca, barca+oceano, barca+vapore
🏴‍☠️ pirata: barca+uomo cattivo, nave+ladro, uomo+barca, nave+scheletro
😠 uomo cattivo: uomo+diavolo, uomo+sfortuna
🪙 tesoro: pirata+isola, oro+scatola, pirata+oro, oro+isola
🗺️ mappa: carta+terra, carta+tesoro, carta+isola, carta+strada
🧭 bussola: metallo+mappa, metallo+terra calamita
🧲 terra calamita: terra+metallo
🚤 sottomarino: nave+oceano, barca+terra profonda, nave+pesce
🪂 paracadute: stoffa+cielo, uomo+tenda
🎈 mongolfiera: aria+tenda, aria+borsa, fuoco+paracadute
✈️ aereo: metallo+uccello, macchina+cielo, macchina+uccello, metallo+cielo, auto+cielo
🚁 elicottero: aereo+ruota, aereo+tornado, macchina+vento
🚀 razzo: aereo+spazio, metallo+spazio, aereo+fuoco, macchina+spazio
👨‍🚀 astronauta: uomo+razzo, uomo+spazio, uomo+luna lontana
🌘 luna lontana: luna+spazio
🛰️ satellite: razzo+terra, metallo+pianeta, macchina+luna
👽 alieno: vita+spazio, vita+pianeta, uovo+spazio, vita+luna
🛸 UFO: alieno+aereo, alieno+metallo, alieno+auto
🔴 Marte: pianeta+ruggine, pianeta+fuoco, pianeta+deserto
🪐 Saturno: pianeta+anello, pianeta+ruota
🌞 sistema solare: pianeta+sole, pianeta+pianeta
🌌 galassia: sistema solare+sistema solare, spazio+spazio, sistema solare+stella
♾️ universo: galassia+galassia, galassia+spazio, galassia+tempo
🔭 telescopio: vetro+stella, vetro+spazio, vetro+cielo, attrezzo+stella
👓 occhiali: vetro+vetro, vetro+nonna, vetro+libro
🔬 microscopio: vetro+vita, occhiali+scienziato
🧑‍🔬 scienziato: uomo+telescopio, uomo+microscopio, uomo+scienza
⚛️ scienza: libro+mela, libro+stella, libro+energia, libro+vita
🤖 robot: macchina+uomo, macchina+vita, metallo+vita, computer+uomo forte
💻 computer: macchina+elettricità, macchina+libro, elettricità+scienza, macchina+sabbia
🌐 internet: computer+computer, computer+ragnatela, computer+mondo
🗺️ mondo: terra+uomo saggio, pianeta+uomo
🧔 uomo saggio: uomo+libro, uomo+gufo, nonno+libro
📱 telefono: computer+uomo, computer+aria, computer+borsa, computer+tasca
🤳 selfie: telefono+faccia, telefono+uomo, telefono+specchio
📸 foto: luce+carta, selfie+carta, telefono+tramonto, luce+uomo
👍 influencer: selfie+uomo, internet+uomo, selfie+internet
😂 meme: internet+gatto, internet+foto, internet+scimmia
📺 televisione: elettricità+film, computer+divano, macchina+luce
🎬 film: foto+foto, foto+movimento, foto+tempo
🎞️ cinema: film+casa, film+folla, film+città
🍿 popcorn: mais+fuoco, mais+cinema, mais+energia
🌽 mais: grano+sole, campo+oro, grano+oro
🦈 Lo squalo: squalo+film, squalo+cinema
👾 videogioco: computer+gioco, televisione+gioco, computer+bambino
🎲 gioco: bambino+legno, bambino+pallone, uomo+dado, bambino+animale
🎲 dado: legno+fortuna, osso+attrezzo
🦴 osso: scheletro+cane, scheletro+attrezzo, scheletro+coltello
🍀 fortuna: erba+magia, erba+stella, arcobaleno+oro
⚽ pallone: cuoio+aria, cuoio+ruota, cuoio+vento
⚽ calcio: pallone+uomo, pallone+erba, pallone+folla
🏟️ stadio: calcio+casa, calcio+folla, calcio+città
🥅 Mondiali: calcio+mondo, stadio+mondo, calcio+coppa
🏆 coppa: oro+gara, oro+calcio, oro+vetro
🏁 gara: uomo+uomo veloce, auto+auto veloce, cavallo+cavallo, tartaruga+coniglio
🏃 uomo veloce: uomo+movimento, uomo+tigre, uomo+cane inseguitore
🐶 cane inseguitore: cane+gatto, cane+cane, cane+volpe
🏎️ auto veloce: auto+energia, auto+vento, auto+fulmine
🏋️ palestra: uomo+metallo pesante, casa+uomo forte, casa+movimento
🔩 metallo pesante: metallo+metallo
🎸 heavy metal: metallo pesante+musica, metallo+chitarra, musica+diavolo
🏄 surf: legno+onda, uomo+onda, uomo+tsunami
🌊 onda: mare+vento, oceano+vento, mare+aria
⛷️ sci: uomo+neve pesta, legno+neve, uomo+ghiacciaio
🌨️ neve pesta: neve+neve, neve+strada
👨‍🌾 contadino: uomo+pianta, uomo+campo, uomo+erba, uomo+grano
🏡 fattoria: contadino+casa, campo+casa, mucca+casa
🐮 latte: mucca+contadino, mucca+uomo, mucca+erba, capra+uomo
🧀 formaggio: latte+tempo, latte+sale, latte+fuoco, latte+latte
🍕 pizza: pane+formaggio, pane+pomodoro, farina+pomodoro, formaggio+ruota
🧈 burro: latte+energia, latte+movimento, latte+attrezzo
🍦 gelato: latte+ghiaccio, latte+freddo, latte+neve, frutta+ghiaccio
🌾 farina: grano+pietra, grano+macchina, grano+mulino
🌬️ mulino: casa+vento, torre+vento, casa+grano
🍞 pane: farina+fuoco, farina+acqua, impasto+fuoco
🥣 impasto: farina+uovo, farina+uomo
🍝 pasta: farina+Italia, impasto+acqua, impasto+nonna, impasto+Italia
🍝 carbonara: pasta+uovo, pasta+maiale, pasta+Roma
🍝 spaghetti al pomodoro: pasta+pomodoro
🌿 pesto: pasta+foglia, pasta+pianta, basilico+attrezzo
🌿 basilico: pianta+pizza, pianta+Italia, giardino+foglia
🍝 lasagne: pasta+forno, pasta+carne, pasta+formaggio
🔥 forno: casa+fuoco, mattone+fuoco, fuoco+scatola
🥩 carne: animale+coltello, maiale+coltello, animale+cacciatore
🍖 grigliata: carne+fuoco, carne+estate, carne+falò
🏹 cacciatore: uomo+carne, uomo+arco, uomo+cervo
🏹 arco: legno+corda tesa, corda+coltello
➰ corda tesa: corda+energia, corda+uomo
🍔 hamburger: carne+pane, mucca+pane
🌭 hot dog: cane+pane, cane+fuoco, maiale+pane
🥓 prosciutto: maiale+sale, maiale+tempo, maiale+vento
🥪 panino: pane+prosciutto, pane+pane, pane+verdura
🍣 sushi: pesce+riso, alga+riso, alga+pesce
🍚 riso: grano+acqua, campo+acqua, grano+lago, campo+pioggia
🇨🇳 Cina: riso+terra, riso+drago, riso+città
🇯🇵 Giappone: sushi+terra, sushi+città, sushi+isola
🥷 ninja: ladro+Giappone, guerriero+notte, guerriero+Giappone
👹 Godzilla: dinosauro+Giappone, dinosauro+energia, lucertola+Giappone, dinosauro+città
🍟 patatine: patata+fuoco, patata+olio, patata+coltello
🥔 patata: verdura+terra, verdura+terra profonda
🫒 olio: oliva+attrezzo, oliva+pietra, oliva+oliva
🫒 oliva: albero+Italia, albero+sale, frutta+sale
🥕 carota: verdura+sole, verdura+coniglio, verdura+neve
🥬 verdura: campo+pioggia fine, contadino+pianta, campo+campo
🌦️ pioggia fine: pioggia+aria, pioggia+fiore
🍅 pomodoro: verdura+sangue, verdura+Italia, verdura+estate, verdura+frutta
🌶️ peperoncino: verdura+fuoco, verdura+lava, verdura+diavolo
🧅 cipolla: verdura+pianto, verdura+notte
😭 pianto: uomo+cipolla, bambino+acqua, uomo+pioggia, uomo+acqua
🥗 insalata: verdura+verdura, verdura+foglia, verdura+coltello
🥣 minestra: verdura+acqua, verdura+fuoco lento, verdura+nonna
🍲 fuoco lento: fuoco+nonna
🎃 zucca: verdura+fantasma, verdura+autunno, verdura+strega
🎃 Halloween: zucca+candela, zucca+notte, fantasma+festa, strega+festa
🍎 frutta: albero+sole d'estate, albero+fiore, albero+contadino
🌞 sole d'estate: estate+tempo, estate+terra
🍎 mela: frutta+albero, frutta+serpente, frutta+scuola
🍏 Newton: mela+uomo, mela+scienziato, mela+terra
👸 Biancaneve: mela+strega, mela+principessa
👸 principessa: regina+bambino, re+rosa, castello+bambino, principe+amore
🍌 banana: frutta+scimmia, frutta+giungla, frutta+luna
🍋 limone: frutta+sole, frutta+oro, frutta+Italia
🍊 arancia: frutta+tramonto, limone+tramonto, frutta+inverno
🥶 inverno: neve+tempo, freddo+tempo
🍓 fragola: frutta+primavera, frutta+amore, frutta+rosa
🍇 uva: frutta+collina, frutta+sangue, frutta+autunno
⛰️ collina: montagna+tempo, montagna+erba, terra+vento
🍷 vino: uva+tempo, uva+uomo, uva+attrezzo
🥴 sbornia: vino+vino, vino+uomo, birra+birra, vino+mattina
🌄 mattina: alba+uomo, alba+città, alba+casa
🍺 birra: grano+tempo, grano+festa, grano+pane
🍾 spumante: vino+aria, vino+festa, vino+energia
🎆 Capodanno: spumante+notte, spumante+tempo, fuochi d'artificio+notte, spumante+folla
🎇 fuochi d'artificio: cielo+polvere da sparo, polvere da sparo+festa, razzo+festa
💣 polvere da sparo: polvere+fuoco, carbone+polvere, polvere+carbone vecchio
🪨 carbone vecchio: carbone+carbone
🍹 aperitivo: vino+arancia, vino+tramonto, spumante+arancia, vino+amico
🧑‍🤝‍🧑 amico: uomo+cane, uomo+gioco, uomo+festa
🥤 limonata: limone+acqua, limone+zucchero, limone+ghiaccio
🍬 zucchero: canna+attrezzo, frutta+tempo, canna+fuoco, miele+tempo
🎋 canna: bambù+sole, bambù+campo
🍭 caramella: zucchero+fuoco, zucchero+bambino, zucchero+arcobaleno
🍩 ciambella: impasto+buco, impasto+ruota, biscotto+buco
🍪 biscotto: impasto+zucchero, impasto+forno, impasto+cioccolato
🍰 torta: impasto+frutta, zucchero+farina, impasto+festa, zucchero+uovo
🍫 cioccolato: cacao+zucchero, cacao+latte, cacao+amore
🫘 cacao: seme+giungla, seme+scimmia, seme+isola
☕ caffè: seme+fuoco, seme+alba, seme+mattina, seme+insonnia
☕ cappuccino: caffè+latte
🍰 tiramisù: caffè+biscotto, caffè+torta, caffè+uovo
🍵 tè: foglia+acqua, foglia+Cina, foglia+vapore
🇬🇧 Londra: tè+città, nebbia+città, regina+città, pioggia+città
🕰️ orologio: tempo+metallo, tempo+macchina, tempo+attrezzo
⏰ sveglia: orologio+mattina, orologio+gallina, orologio+campana, orologio+alba
💼 lavoro: sveglia+uomo, uomo+ufficio, uomo+computer lento
🐌 computer lento: computer+lumaca, computer+tempo, computer+tartaruga
🏢 ufficio: grattacielo+uomo, computer+casa, casa+lavoro
😩 lunedì: lavoro+mattina, sveglia+lavoro, lavoro+pioggia
🛋️ divano: mobile+stoffa, mobile+cuoio, mobile+gatto
🪑 mobile: legno+casa, sega+legno buono, legno+attrezzo fine
🪵 legno buono: legno+sole, legno+tempo
🪛 attrezzo fine: attrezzo+vetro
🛏️ letto: mobile+notte, mobile+lana, divano+notte
😴 sonno: letto+uomo, letto+notte, uomo+divano
💭 sogno: sonno+nuvola, sonno+stella, sonno+magia, sonno+amore
😱 incubo: sonno+fantasma, sogno+diavolo, sonno+ragno, sogno+lunedì
📄 carta: legno+acqua calda, legno+pressa, albero+forbici, foglia+attrezzo
♨️ acqua calda: acqua+sole, vapore+acqua
🗜️ pressa: metallo+energia pura, pietra+macchina, macchina+macchina
📖 libro: carta+uomo, carta+cuoio, carta+inchiostro
🖋️ inchiostro: polpo+uomo, polpo+carta, acqua+carbone
📚 biblioteca: libro+casa, libro+libro, libro+città
🏫 scuola: libro+bambino, casa+bambini, biblioteca+bambino
👧 bambini: bambino+bambino, gemelli+tempo
👯 gemelli: bambino+specchio, uovo+uovo
🧑‍🎨 artista: uomo+pittura, uomo+inchiostro, uomo+girasole
🎨 pittura: arcobaleno+acqua, arcobaleno+olio, fiore+inchiostro
🖼️ quadro: artista+carta, artista+stoffa, pittura+stoffa, pittura+carta
🖼️ Gioconda: quadro+Italia, quadro+Parigi, quadro+sorriso
😊 sorriso: faccia+amore, faccia+sole, faccia+gelato
👩‍🎨 Van Gogh: artista+girasole, artista+stella, quadro+notte
🏛️ museo: quadro+casa, statua+casa, fossile+casa, quadro+quadro
🦖 Jurassic Park: dinosauro+film, dinosauro+isola, dinosauro+giardino
🧑‍⚕️ medico: uomo+sangue, scienziato+uomo
🤒 malattia: uomo+freddo, uomo+topo, uomo+pioggia battente
💊 medicina: medico+pianta, malattia+medico, scienziato+pianta
🏥 ospedale: medico+casa, malattia+casa
🧼 sapone: olio+cenere, olio+acqua, grasso+cenere
🩶 cenere: legno+fuoco spento, carta+fuoco, vulcano+aria, fumo+terra
🪵 fuoco spento: fuoco+pioggia, fuoco+neve
🧈 grasso: maiale+fuoco, burro+fuoco
🫧 bolla: sapone+aria, sapone+acqua, sapone+bambino
🛁 bagno: sapone+uomo, acqua+casa, sapone+casa
🚿 pulizie: scopa+casa, sapone+polvere, scopa+polvere
🤖 aspirapolvere: scopa+macchina, scopa+elettricità, robot+polvere
🦠 virus: vita+malattia, computer+malattia, vita+microscopio
🏴 Atlantide: città+oceano, isola+oceano, isola+tsunami, città+tsunami
🗿 Isola di Pasqua: statua+isola, isola+coniglio, isola+uovo di Pasqua
🥚 uovo di Pasqua: uovo+cioccolato, uovo+arcobaleno, uovo+coniglio
🐣 Pasqua: uovo di Pasqua+festa, uovo di Pasqua+famiglia, uovo di Pasqua+primavera
🔺 piramide: deserto+pietra, deserto+re, sabbia+muro, deserto+cimitero
🇪🇬 Egitto: piramide+deserto, piramide+terra, piramide+gatto, piramide+fiume
🧻 mummia: scheletro+stoffa, piramide+scheletro, zombi+stoffa, scheletro+Egitto
🦁 Sfinge: leone+uomo, statua+Egitto, leone+Egitto
🪲 scarabeo: vita+Egitto, bruco+Egitto
🐛 bruco d'oro: bruco+oro
👰 sposa: matrimonio+regina, vestito da sposa+uomo
💔 cuore spezzato: cuore+fulmine, cuore+ghiaccio, amore+coltello, cuore+pietra
💌 lettera d'amore: carta+amore, carta+cuore, carta+bacio
💘 Cupido: angelo+amore, angelo+arco, angelo+cuore
💏 San Valentino: Cupido+festa, lettera d'amore+cioccolato, rosa+cioccolato, amore+cioccolato
🌹 mazzo di rose: rosa+rosa, rosa+amore, giardino+amore
👫 coppia: bacio+casa, bacio+bacio, bacio+festa
🐶 cucciolo: cane+amore, cane+bambino
🐱 gattino: gatto+amore, gatto+bambino, gatto+gatto
😻 Gatto con gli stivali: gatto+stivale, gatto+spada, gatto+cavaliere
📦 gatto di Schrödinger: gatto+scatola, gatto+scienza, gatto+scienziato
🐱 Hello Kitty: gatto+Giappone, gatto+rosa
👩‍🚀 gatto spaziale: gatto+spazio, gatto+razzo, gatto+stella
🥧 torta di mele: torta+mela, mela+forno, mela+impasto
🍍 ananas: frutta+corona, frutta+cactus, frutta+isola
😡 pizza con l'ananas: pizza+ananas, pizza+frutta, pizza+diavolo
🌶️ diavola: pizza+peperoncino, pizza+fuoco, pizza+lava
🥵 carbonara di Marte: carbonara+Marte
😤 nonna arrabbiata: nonna+pizza con l'ananas, nonna+carbonara di Marte, nonna+fuoco grande
🍽️ pranzo della domenica: nonna+lasagne, famiglia+lasagne, nonna+carbonara, famiglia+grigliata
😵 abbiocco: pranzo della domenica+divano, pranzo della domenica+uomo, lasagne+lasagne
👨‍🍳 cuoco: uomo+forno, uomo+coltello buono, uomo+pasta, uomo+pizza
🔪 coltello buono: coltello+argento, coltello+pietra tonda
🍽️ ristorante: cuoco+casa, cuoco+città, cuoco+cuoco
⭐ chef stellato: cuoco+stella, ristorante+stella
💑 cena romantica: ristorante+amore, candela+vino, ristorante+candela
🧾 conto: ristorante+soldi, ristorante+carta, cena romantica+soldi
🥲 stipendio: lavoro+soldi, ufficio+soldi
🐀 Topolino: topo+film, topo+vestito, topo+televisione
👨‍🍳 Ratatouille: topo+cuoco, topo+ristorante
🐠 Nemo: pesce rosso+film, pesce rosso+oceano, pesce+film
🏴‍☠️ Capitan Uncino: pirata+coccodrillo, pirata+orologio
🧚 fata: angelo+magia, farfalla+uomo, farfalla+magia, uomo+fiore
🧚 Trilli: fata+pirata, fata+campana, fata+polvere
🧌 gnomo: uomo+fungo, uomo+giardino, bambino+fungo
🔵 puffo: gnomo+cielo, fungo+casa, gnomo+fungo
🍄 Super Mario: fungo+castello, fungo+videogioco, fungo+tartaruga
👨‍🔧 idraulico: uomo+bagno, uomo+fontana, uomo+ruggine
🧟 Frankenstein: zombi+fulmine, zombi+scienziato, scheletro+elettricità
🏰 Dracula: vampiro+castello, vampiro+re
🐲 principessa e drago: principessa+drago, castello+drago
🛡️ San Giorgio: cavaliere+drago, armatura+drago
🐴 cavallo di Troia: cavallo+legno, cavallo+regalo, cavallo+virus
🐎 centauro: uomo+cavallo selvaggio, moto+uomo
🐎 cavallo selvaggio: cavallo+erba, cavallo+collina
🐴 Pegaso: cavallo+uccello, cavallo+cielo, cavallo+nuvola, unicorno+uccello
🐂 Minotauro: mucca+uomo forte, mucca+labirinto, toro+uomo
🐂 toro: mucca+fuoco, mucca+energia, mucca+sangue
🌀 labirinto: muro alto+giardino, muro alto+muro, muro alto+strada
🔱 Nettuno: re+mare, re+oceano, re+pesce
⚡ Zeus: re+fulmine, re+cielo, re+tempesta
🏛️ Grecia: Zeus+terra, Minotauro+isola, antico+isola, Zeus+città
🏅 Olimpiadi: Grecia+gara, gara+fuoco, gara+mondo, Grecia+folla
🪵 Pinocchio: legno+vita, legno intagliato+vita
🐋 Moby Dick: balena+libro, balena+nave, balena+pirata
🍀 Irlanda: birra+isola, fortuna+isola, erba+isola
🦘 Australia: canguro+isola, canguro+terra, isola+deserto
☃️ Polo Nord: orso polare+terra, Babbo Natale+terra, ghiaccio+terra
💃 Spagna: toro+terra, toro+ballo, ballo+terra
🏖️ Hawaii: surf+isola, vulcano+isola, isola+festa, isola+vacanza
🗻 Everest: montagna+montagna, ghiacciaio+cielo, montagna+cielo
🧗 scalata: uomo+montagna, uomo+Everest, corda+montagna
😨 vertigini: scalata+cielo, uomo+grattacielo in alto, scalata+uomo
🏗️ grattacielo in alto: grattacielo+nuvola, grattacielo+grattacielo
🚧 traffico: auto+strada, auto+metropoli, camion+strada, taxi+taxi
🤬 parolaccia: traffico+uomo, uomo+mobile da montare, traffico+pioggia
🔩 mobile da montare: mobile+attrezzo, mobile+scatola, mobile+mappa
📦 trasloco: casa+scatola, camion+casa, mobile+camion
👩‍❤️‍👨 andare a vivere insieme: trasloco+amore, coppia+casa, trasloco+coppia
📶 senza campo: telefono+montagna, telefono+deserto, telefono+foresta
😱 telefono scarico: telefono+tempo, telefono+notte, telefono+gioco
🤯 matematica: libro+dado, scuola+dado, scienza+scuola, Newton+libro
📝 esame: scuola+carta, scuola+tempo, scuola+incubo
🎓 laurea: esame+esame, esame+festa, scuola+uomo, esame+corona
🐻 orsacchiotto: orso+bambino, orso+stoffa, orso+amore
🧸 giocattolo: robot+bambino, bambino+scatola, bambino+auto
👨‍👦 papà: uomo+bambino piccolo, famiglia+uomo
🍼 bambino piccolo: bambino+latte, bambino+pianto, bambino+letto
😵‍💫 papà stanco: papà+insonnia, papà+bambini, papà+lavoro
🦸‍♀️ mamma: regina+famiglia, famiglia+amore, supereroe+famiglia
🌍 pianeta delle scimmie: scimmia+pianeta, scimmia+mondo, scimmia+metropoli
🦍 King Kong: scimmia+grattacielo, scimmia+New York, scimmia+uomo forte
🎵 karaoke: musica+televisione, musica+vino, musica+Giappone
🎶 tormentone: musica+estate, musica+spiaggia, musica+vacanza
🎤 Sanremo: musica+fiore, musica+Italia, concerto+Italia
🔮 oroscopo: stella+carta, strega+stella
🃏 tarocchi: carta+magia, carta+strega, carta+fortuna
💫 desiderio: stella+uomo che guarda, stella+amore, genio+uomo
🙄 uomo che guarda: uomo+occhiali
💡 idea geniale: lampada+uomo, uomo+luce bianca, lampada+scienziato
💡 luce bianca: luce+luce, luce+neve
🗑️ spazzatura: scatola+tempo, briciole+terra, pizza+tempo, città+tempo
♻️ riciclo: spazzatura+pianta, spazzatura+macchina, spazzatura+terra
🦝 procione: animale+spazzatura, orso+spazzatura, topo+spazzatura
🦨 puzzola: animale+aglio, animale+cipolla, volpe+formaggio
🧦 calzino: lana+stivale, stoffa+stivale, lana+gomitolo
🧦 calzino spaiato: calzino+calzino, calzino+bagno, calzino+macchina
🧺 lavatrice: macchina+sapone, macchina+acqua, macchina+vestito
🩷 maglione rosa: lavatrice+lana, lavatrice+rosa, vestito+rosa
☂️ ombrello: pioggia+stoffa, pioggia+attrezzo, uomo+pioggia fine
☔ Mary Poppins: ombrello+uomo, ombrello+vento, ombrello+magia
🌡️ febbre: malattia+fuoco, malattia+sole, malattia+uomo
🧊 cubetto: ghiaccio+attrezzo, ghiaccio+scatola
🐧 pinguino a teatro: pinguino+vestito, pinguino+festa
🕵️ detective: uomo+mistero, polizia+occhiali, uomo+fumo
❓ mistero: nebbia+notte, nebbia+casa, libro+notte
🔍 Sherlock Holmes: detective+Londra, detective+nebbia, detective+violino
👮 giallo: detective+libro, mistero+libro, detective+cimitero
`;
