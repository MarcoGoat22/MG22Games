// Righe: testo|tipo (a animale, c cibo, o oggetto, l luogo, p persona, n nome o parola). Colonne: testo|tipi ammessi|controllo (funzione sulla parola, facoltativa). Aggiungere solo in fondo.
const RIG = `
Animale a quattro zampe|a
Uccello|a
Animale di mare|a
Insetto o animaletto|a
Animale della fattoria|a
Animale selvatico|a
Animale dei cartoni|a
Frutta o verdura|c
Dolce|c
Piatto salato|c
Cosa da bere|c
Ingrediente della pizza|c
Cosa da colazione|c
Spuntino|c
Cosa che si frigge|c
Cosa al supermercato|c
Oggetto da cucina|o
Vestito o accessorio|o
Oggetto di scuola|o
Mobile|o
Mezzo di trasporto|o
Strumento musicale|o
Attrezzo da lavoro|o
Gioco o giocattolo|o
Cosa che va a corrente|o
Cosa in borsa|o
Cosa in bagno|o
Cosa da regalare|o
Cosa da valigia|o
Città italiana|l
Paese del mondo|l
Città straniera|l
Posto dove andare in vacanza|l
Negozio|l
Posto dove si mangia|l
Posto al chiuso|l
Posto all'aperto|l
Mestiere|p
Cantante|p
Attore o attrice|p
Personaggio dei cartoni|p
Personaggio storico|p
Sportivo|p
Personaggio delle fiabe|p
Personaggio della tv|p
Nome da uomo|n
Nome da donna|n
Parte del corpo|n
Sport|n
Film|n
Serie tv|n
Canzone|n
Emozione|n
Parola di sette lettere|n
Pianta o fiore|n
Cosa che si fa la domenica|n
Verbo|n
Aggettivo|n
Parola inglese che usiamo|n
Cosa che si vede in cielo|n
`.trim().split('\n').map(r => { const [t, k] = r.split('|'); return { t, k }; });
const ini = l => p => nudo(p).replace(/[^a-z]/g, '')[0] === l;
const COL = [
  ...'ABCFGLMPRST'.split('').map(l => ({ t: `Inizia con la ${l}`, k: 'acolpn', f: ini(l.toLowerCase()) })),
  ...[['O', 'o'], ['A', 'a'], ['E', 'e']].map(([l, v]) => ({ t: `Finisce per ${l}`, k: 'acolpn', f: p => nudo(p).replace(/[^a-z]/g, '').at(-1) === v })),
  ...'RSTNCL'.split('').map(l => ({ t: `Contiene due volte la ${l}`, k: 'acolpn', f: p => nudo(p).split(l.toLowerCase()).length > 2 })),
  { t: 'Ha una doppia', k: 'acolpn', f: p => /([a-z])\1/.test(nudo(p)) },
  { t: 'Senza doppie', k: 'acolpn', f: p => !/([a-z])\1/.test(nudo(p)) },
  { t: 'Almeno nove lettere', k: 'acolpn', f: p => nudo(p).replace(/[^a-z]/g, '').length >= 9 },
  { t: 'Al massimo cinque lettere', k: 'acolpn', f: p => nudo(p).replace(/[^a-z]/g, '').length <= 5 },
  { t: 'Esattamente sei lettere', k: 'acolpn', f: p => nudo(p).replace(/[^a-z]/g, '').length === 6 },
  { t: 'Senza la A', k: 'acolpn', f: p => !nudo(p).includes('a') },
  { t: 'Senza la E', k: 'acolpn', f: p => !nudo(p).includes('e') },
  { t: 'Senza la O', k: 'acolpn', f: p => !nudo(p).includes('o') },
  { t: 'Contiene CI o CHI', k: 'acolpn', f: p => /ci|chi/.test(nudo(p)) },
  { t: 'Contiene GI o GHI', k: 'acolp', f: p => /gi|ghi/.test(nudo(p)) },
  { t: 'Inizia per vocale', k: 'acolpn', f: p => /^[aeiou]/.test(nudo(p).replace(/[^a-z]/g, '')) },
  { t: 'Finisce per consonante', k: 'lpo', f: p => /[^aeiou]$/.test(nudo(p).replace(/[^a-z]/g, '')) },
  ...[['È rosso', 'aco'], ['È verde', 'aco'], ['È bianco', 'aco'], ['È giallo', 'aco'], ['È marrone', 'aco'], ['Fa rumore', 'aop'], ['È più grande di te', 'ao'], ['Sta in una mano', 'aco'], ['Costa meno di cinque euro', 'co'], ['Si trova al mare', 'acolp'], ['C\'è in una fiaba', 'acolp'], ['Fa ridere', 'aop'], ['È più vecchio di cent\'anni', 'olp'], ['Lo vorresti adesso', 'col'], ['Si vede di notte', 'aolp'], ['È morbido', 'aco'], ['È tondo', 'aco'], ['È costoso', 'col'], ['Fa paura', 'aolp'], ['È italiano', 'clp'], ['È famoso', 'lpc'], ['Lo ama un bambino', 'acolp'], ['Lo odia un gatto', 'aco'], ['Inizia come il nome di uno di voi due', 'acolpn'], ['C\'è in un film', 'aolp'], ['Fa freddo', 'cl'], ['È elegante', 'aolp'], ['Punge o graffia', 'ao'], ['Ne basta uno', 'aco'], ['È più bello d\'estate', 'col'], ['È più buono caldo', 'c'], ['Si mangia con le mani', 'c'], ['Ci andresti in due', 'l'], ['Ci si va in treno', 'l'], ['Ha a che fare con l\'acqua', 'aolp'], ['Vive o si usa di giorno', 'aop'], ['Ha i capelli o il pelo', 'ap'], ['Lo inviteresti a cena', 'p'], ['Comincia e finisce con la stessa lettera', 'n']].map(([t, k]) => ({ t, k }))
];
