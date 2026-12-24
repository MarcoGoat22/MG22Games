// Oggetti, leggi dei valichi e domande della Dogana
const TIPI = { cibo: 'cibo', animali: 'animali', preziosi: 'preziosi', magia: 'magia', musica: 'musica', vestiti: 'vestiti' };
const SUONI = { t: 'Tintinna, come metallo.', a: 'Sciaborda, come acqua.', m: 'Fa un tonfo morbido.', v: 'Si muove da solo!', r: 'Rotola e sbatte.', n: 'Fa una nota, piano piano.' };
const OGG = { // nome, tipo, che rumore fa
  formaggio: ['Formaggio', 'cibo', 'r'], salame: ['Salame', 'cibo', 'r'], panettone: ['Panettone', 'cibo', 'm'], miele: ['Miele', 'cibo', 'r'],
  oca: ['Oca', 'animali', 'v'], tartaruga: ['Tartaruga', 'animali', 'v'], pesce: ['Pesce rosso', 'animali', 'a'], gatto: ['Gatto', 'animali', 'v'],
  diamante: ['Diamante', 'preziosi', 'r'], corona: ['Corona', 'preziosi', 't'], lingotti: ['Lingotti', 'preziosi', 't'], orologio: ['Orologio', 'preziosi', 't'],
  sfera: ['Sfera magica', 'magia', 'r'], pozione: ['Pozione', 'magia', 'a'], lampada: ['Lampada', 'magia', 't'], cilindro: ['Cilindro', 'magia', 'v'],
  tromba: ['Tromba', 'musica', 'n'], tamburello: ['Tamburello', 'musica', 't'], carillon: ['Carillon', 'musica', 'n'], maracas: ['Maracas', 'musica', 'r'],
  cappello: ['Cappello', 'vestiti', 'm'], ciabatte: ['Ciabatte', 'vestiti', 'm'], maglione: ['Maglione', 'vestiti', 'm'], ombrello: ['Ombrello', 'vestiti', 'r']
};
const LUOGHI = [['Passo della Luna', 'monti'], ['Porto Ventoso', 'porto'], ['Oasi del Cactus', 'dune'], ['Bosco Rosso', 'bosco'], ['Valico del Lupo', 'monti'], ['Molo del Faro', 'porto'], ['Dune Perdute', 'dune'], ['Ponte dei Funghi', 'bosco']];
const PERCHE = {
  cibo: ['Il doganiere è a dieta e non vuole tentazioni.', 'Le formiche della zona hanno già vinto una guerra.', 'L\'ultimo salame ha lasciato odore per un mese.'],
  animali: ['Il cane della dogana è geloso.', 'L\'anno scorso un\'oca ha preso il comando.', 'Il doganiere è allergico al pelo.'],
  preziosi: ['La regina ha perso la corona e sospetta di tutti.', 'Le gazze del posto sono troppo organizzate.', 'Il tesoro nazionale è vuoto e nessuno sa perché.'],
  magia: ['Un mago ha trasformato il sindaco in una sedia.', 'L\'ultima pozione ha fatto crescere i baffi al ponte.', 'I conigli dal cilindro sono ormai trecento.'],
  musica: ['Il doganiere sta cercando di dormire.', 'C\'è stato un concerto di maracas lungo nove giorni.', 'I vicini hanno firmato una petizione.'],
  vestiti: ['Qui si gira tutti in uniforme.', 'Le tarme sono arrivate per prime.', 'Il doganiere vende maglioni e non vuole concorrenza.']
};
const DOMANDE = ['Che cosa porta in valigia?', 'Quanti giorni resta?', 'È una cosa che si può mangiare?', 'Se la scuoto, si offende qualcuno?', 'Chi le ha preparato la valigia?', 'C\'è qualcosa di vivo qui dentro?', 'Perché suda?', 'Me lo ripeta guardandomi negli occhi.', 'Qual è la cosa più preziosa che ha con sé?', 'Che cosa direbbe sua madre di questa valigia?', 'Mi elenchi le quattro cose, in fretta.', 'E al ritorno che cosa riporta?', 'Perché pesa così tanto?', 'È un regalo? Per chi?', 'La usa tutti i giorni, questa roba?', 'Di che colore è la cosa più grande?', 'Se apro, chi dei due si pente?', 'Ha già passato altri confini, oggi?', 'Mi dica una cosa vera su questa valigia.', 'Mi dica una bugia, così sento la differenza.', 'Che rumore fa, se cade?', 'Quale delle quattro lascerebbe qui?', 'Ne ha mai avuta una sequestrata?', 'Perché tiene la mano sulla serratura?'];
