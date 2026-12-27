{
const $=i=>document.getElementById(i),casa=$('casa'),cassa=$('cassa'),foglio=$('foglio'),grande=$('grande');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norma=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const I={piu:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',stella:'M12 4l2.4 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z',gira:'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6',copia:'M9 9h11v11H9zM5 15H4V4h11v1',penna:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',foto:'M4 8h4l1.500-2.500h5L16 8h4v11H4zM12 16.500a3.200 3.200 0 100-6.400 3.200 3.200 0 000 6.400z',barre:'M4 6v12M8 6v12M11 6v12M15 6v12M17.500 6v12M20 6v12',altro:'M4 7h16M4 12h16M4 17h16',indietro:'M15 5l-7 7 7 7',immagine:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9.500h.01'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const NEG=Object.fromEntries(NEGOZI.map(n=>[n.id,n]));
const COLORI=['#ffffff','#1d2b53','#1d5f9e','#1f6f63','#54742c','#f2c84b','#d9822b','#c22f2f','#d77a94','#7a3e74','#8a7365','#5b6472','#000000'];
const colore=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff';
const scritta=c=>{const n=parseInt(colore(c).slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150?'#14171f':'#ffffff'};
const nomeDi=c=>c.nome||NEG[c.negozio]?.nome||'Carta';
const colDi=c=>NEG[c.negozio]?.col||colore(c.col);
const stile=c=>`--c:${colDi(c)};--t:${scritta(colDi(c))}`;

/* ---- avviso in basso ---- */
/* tenuto qui: le finestre che si ridisegnano possono staccarlo dalla pagina */
const AVV=$('avviso');let tAvv;function avviso(t,tasto,fa){const a=AVV;a.textContent='';const s=document.createElement('span');s.textContent=t;a.append(s);if(tasto){const b=document.createElement('button');b.textContent=tasto;b.onclick=()=>{a.classList.remove('si');fa()};a.append(b)}
  (document.querySelector('#grande[open]')||document.querySelector('#foglio[open]')||document.querySelector('#cassa[open]')||document.body).append(a);a.offsetWidth;a.classList.add('si');clearTimeout(tAvv);tAvv=setTimeout(()=>a.classList.remove('si'),tasto?7000:3500)}
const apriD=d=>{d.tabIndex=-1;d.open||d.showModal();d.focus();d.scrollTop=0};
function chiudiD(d){if(AVV.parentNode===d)document.body.append(AVV);if(d.open)d.close()}

/* ---- faccia della carta: logo, foto o nome ---- */
/* chi crea un negozio può metterci un'immagine sua: prende il posto del nome */
const suoLogo=c=>!NEG[c.negozio]&&c.logo||'';
const conFoto=c=>!!c.fronte&&(!!c.copertina||!NEG[c.negozio]&&!c.logo);
function faccia(c){const n=NEG[c.negozio];
  return `<span class="faccia" style="${stile(c)}">${conFoto(c)?`<img class="foto" data-foto="${esc(c.fronte)}" alt="">`:n?`<img class="logo" src="${n.logo}" alt="">`:suoLogo(c)?`<img class="logo" data-foto="${esc(c.logo)}" alt="">`:`<b>${esc(nomeDi(c))}</b>`}</span>`}
const metti=r=>r.querySelectorAll('img[data-foto]').forEach(async i=>{const u=await Dati.foto(i.dataset.foto);if(u)i.src=u});

/* ---- portafoglio ---- */
let chi='',q='',disegnato='';
const tutte=()=>Object.values(Dati.carte).sort((a,b)=>!!b.stella-!!a.stella||nomeDi(a).localeCompare(nomeDi(b),'it')||String(a.chi||'').localeCompare(String(b.chi||''),'it')||String(a.nata).localeCompare(String(b.nata)));
const persone=()=>[...new Set(tutte().map(c=>c.chi).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'it'));
function mostra(){
  const T=tutte(),P=persone();if(chi&&!P.includes(chi))chi='';if(T.length<7)q='';
  const L=T.filter(c=>(!chi||c.chi===chi)&&(!q||norma(nomeDi(c)+' '+(c.chi||'')+' '+(NEG[c.negozio]?.cerca||'')).includes(norma(q))));
  /* poche carte: sporgono di più */
  const s=[176,176,148,128,112,98][L.length]||84;
  /* il nome scritto nella carta non si ripete accanto; sullo schermo grande sta sotto */
  const conNome=c=>conFoto(c)||!!NEG[c.negozio]||!!suoLogo(c);
  const posti=L.map(c=>`<button class="posto${conFoto(c)?' confoto':''}" style="${stile(c)}" data-apri="${esc(c.id)}" aria-label="${esc(nomeDi(c))}${c.chi?', di '+esc(c.chi):''}">${faccia(c)}<span class="etic">${conNome(c)||c.stella?`<b>${c.stella?ic('stella'):''}${conNome(c)?`<i>${esc(nomeDi(c))}</i>`:''}</b>`:''}${c.chi?`<span>${esc(c.chi)}</span>`:''}</span></button>`);
  if(!T.length&&Dati.pronto)posti.push(`<button class="posto vuota" data-nuova><span class="faccia"></span><span class="etic"><b>Il portafoglio è vuoto</b><span>Aggiungi la prima carta: scegli il negozio, inquadra il codice ed è pronta per la cassa.</span></span></button>`);
  const h=`<header class="testa"><h1>Le mie carte</h1></header>
${T.length>6?`<label class="cerca"><input id="cerca" type="search" placeholder="Cerca un negozio" aria-label="Cerca un negozio" autocomplete="off" value="${esc(q)}"></label>`:''}
${P.length>1?`<div class="persone" role="group" aria-label="Di chi">${['',...P].map(p=>`<button class="chip" data-chi="${esc(p)}" aria-pressed="${p===chi}">${esc(p||'Tutte')}</button>`).join('')}</div>`:''}
${Dati.pronto||T.length?'':'<p class="nessuna">Sto aprendo le carte…</p>'}
${q&&!L.length?`<p class="nessuna">Nessuna carta con questo nome.</p>`:''}
<div class="pila${q?' su':''}" style="--s:${s}px">${posti.join('')}</div>
<div class="tasca"><button class="piu" data-nuova>${ic('piu')}Aggiungi una carta</button><button class="altro" data-altro aria-label="Copia e impostazioni">${ic('altro')}</button></div>`;
  if(h===disegnato)return;disegnato=h;
  const f=document.activeElement?.id==='cerca',p=f?document.activeElement.selectionStart:0;casa.innerHTML=h;metti(casa);if(f){const i=$('cerca');i?.focus();i?.setSelectionRange(p,p)}}
casa.addEventListener('input',e=>{if(e.target.id==='cerca'){q=e.target.value.trim()?e.target.value:'';mostra()}});
casa.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.apri)apriCarta(b.dataset.apri);else if('nuova'in b.dataset)scegliNegozio();else if('chi'in b.dataset){chi=b.dataset.chi;mostra()}else if('altro'in b.dataset)impostazioni()});
addEventListener('resize',()=>{disegnato='';mostra();if(cassa.open&&aperta)codiceCassa()});

/* ---- alla cassa ---- */
let aperta='',luce=null;
async function sveglia(si){try{if(si)luce=luce&&!luce.released?luce:await navigator.wakeLock?.request('screen');else{await luce?.release();luce=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(cassa.open||grande.open))sveglia(true)});
async function codiceCassa(){const c=Dati.carte[aperta];if(!c)return;const ok=await disegna(cassa.querySelector('.tela'),c.numero,c.tipo,Math.min(cassa.clientWidth,560)-40,150);
  cassa.querySelector('.num')?.classList.toggle('solo',!ok);cassa.querySelector('[data-grande]').hidden=!ok&&!c.numero}
function apriCarta(id){const c=Dati.carte[id];if(!c)return;aperta=id;cassa.style.cssText=stile(c);cassa.className=colDi(c)==='#ffffff'?'bianca':'';const n=NEG[c.negozio],num=pulito(c.numero||'');
  const link=/^https?:\/\/[^\s]+$/i.test(c.link||'')?c.link:c.link&&/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(c.link)?'https://'+c.link:'';
  cassa.innerHTML=`<header class="fascia"><button class="tondo chiudi" data-chiudi aria-label="Chiudi">${ic('x')}</button>${n?`<img class="logo" src="${n.logo}" alt="${esc(nomeDi(c))}">`:suoLogo(c)?`<img class="logo" data-foto="${esc(c.logo)}" alt="${esc(nomeDi(c))}">`:`<b>${esc(nomeDi(c))}</b>`}<button class="tondo stella" data-stella aria-pressed="${!!c.stella}" aria-label="Tieni in cima">${ic('stella')}</button></header>
<div class="dati">${num?`<button class="codice" data-grande aria-label="Ingrandisci il codice"><span class="tela"></span></button><p class="num">${esc(aGruppi(num))}</p>`:`<span class="tela" hidden></span><span data-grande hidden></span><p class="num solo" style="font-size:20px">Manca il numero della carta</p>`}
<p class="chi">${esc([n&&c.nome&&c.nome!==n.nome?c.nome:'',c.chi].filter(Boolean).join(', '))}</p>
<div class="azioni">${num?`<button data-grande>${ic('gira')}Ingrandisci</button><button data-copia>${ic('copia')}Copia numero</button>`:''}<button data-modifica>${ic('penna')}Modifica</button></div>
<dl class="voci">${c.account?`<div><dt>Account collegato</dt><dd>${esc(c.account)}</dd></div>`:''}${link?`<div><dt>Sito o app</dt><dd><a href="${esc(link)}" target="_blank" rel="noopener">${esc(c.link.replace(/^https?:\/\//,''))}</a></dd></div>`:c.link?`<div><dt>Sito o app</dt><dd>${esc(c.link)}</dd></div>`:''}${c.note?`<div><dt>Note</dt><dd>${esc(c.note)}</dd></div>`:''}</dl>
${c.fronte||c.retro?`<div class="fotine">${['fronte','retro'].filter(k=>c[k]).map(k=>`<button data-vedi="${k}"><img data-foto="${esc(c[k])}" alt="">${k==='fronte'?'Fronte':'Retro'}</button>`).join('')}</div>`:''}</div>`;
  apriD(cassa);metti(cassa);codiceCassa();sveglia(true)}
cassa.addEventListener('close',()=>{if(!grande.open)sveglia(false);if(!foglio.open)aperta=''});
cassa.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b){if(e.target===cassa)chiudiD(cassa);return}const c=Dati.carte[aperta];if(!c){chiudiD(cassa);return}
  if('chiudi'in b.dataset)chiudiD(cassa);else if('grande'in b.dataset)ingrandisci(c);
  else if('copia'in b.dataset){try{await navigator.clipboard.writeText(pulito(c.numero));avviso('Numero copiato')}catch(x){avviso('Tieni premuto sul numero per copiarlo')}}
  else if('modifica'in b.dataset)scheda({...c});
  else if('vedi'in b.dataset){const u=await Dati.foto(c[b.dataset.vedi]);grande.className='';grande.innerHTML=`<button aria-label="Chiudi"><img class="ff" alt="Foto della carta"></button>`;grande.querySelector('img').src=u;apriD(grande)}
  else if('stella'in b.dataset){const n={...c,stella:!c.stella};b.setAttribute('aria-pressed',n.stella);salva(n).then(ok=>ok&&avviso(n.stella?'Resta in cima alle altre':'Torna in ordine alfabetico'))}});
async function ingrandisci(c){const gira=innerHeight>innerWidth,A=Math.max(innerWidth,innerHeight),B=Math.min(innerWidth,innerHeight);
  grande.className=gira?'gira':'';grande.innerHTML=`<button aria-label="Chiudi"><span class="giro"><span class="tela"></span><span class="num"></span></span></button>`;apriD(grande);sveglia(true);
  const quad=QUADRATI.includes(c.tipo);if(quad)grande.className='';
  const ok=await disegna(grande.querySelector('.tela'),c.numero,c.tipo,quad?B-40:A-70,quad?B-40:B*.62);const n=grande.querySelector('.num');n.textContent=aGruppi(pulito(c.numero));if(!ok)n.style.fontSize=Math.min(90,A/(n.textContent.length*.68))+'px'}
grande.addEventListener('click',()=>chiudiD(grande));grande.addEventListener('close',()=>{document.activeElement?.blur();if(!cassa.open)sveglia(false)});

/* ---- aggiungere e modificare ---- */
let b=null,partenza='',conferma=false,video=null,buttate=[];
const sporca=()=>b&&JSON.stringify(b)!==partenza;
async function salva(c){try{await Dati.salva(c);return true}catch(e){avviso('Non sono riuscito a salvare. Controlla la connessione e riprova');return false}}
function negoziHTML(t){t=norma(t).trim();const F=NEGOZI.filter(n=>!t||norma(n.nome+' '+n.cerca+' '+TIPI[n.tipo]).includes(t));
  const el=n=>`<button type="button" data-neg="${n.id}"><span class="faccia" style="--c:${n.col}"><img class="logo" src="${n.logo}" loading="lazy" alt=""></span>${esc(n.nome)}</button>`;
  const nuovo=`<button type="button" class="btn alt" data-neg="" style="margin-top:18px">${ic('piu')}<span>${t?`Crea “${esc($('cneg').value.trim())}”`:'Un altro negozio'}</span></button>`;
  return t?(F.length?`<div class="negozi" style="margin-top:20px">${F.map(el).join('')}</div>`:'<p class="soft" style="margin-top:20px">Non è tra quelli pronti, ma puoi crearlo tu, con la sua immagine.</p>')+nuovo
    :nuovo+Object.entries(TIPI).map(([k,v])=>`<h3 class="gruppo">${v}</h3><div class="negozi">${F.filter(n=>n.tipo===k).map(el).join('')}</div>`).join('')}
let cambiaNeg=false;
function scegliNegozio(cambia){cambiaNeg=!!cambia;fermaVideo();
  foglio.innerHTML=`<section><div class="barra"><button class="tondo" data-esci aria-label="${cambia?'Indietro':'Chiudi'}">${ic(cambia?'indietro':'x')}</button><h2>Che carta è?</h2></div><input id="cneg" type="search" placeholder="Cerca un negozio" aria-label="Cerca un negozio" autocomplete="off"><div id="elenco"></div></section>`;
  $('elenco').innerHTML=negoziHTML('');apriD(foglio)}
function nuova(neg,nome){return{id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),negozio:neg,nome:nome||'',numero:'',tipo:'',chi:chi||(persone().length===1?persone()[0]:''),nata:new Date().toISOString()}}
function scheda(c){b=c;partenza=JSON.stringify(c);conferma=false;buttate=[];foto={};disegnaScheda();apriD(foglio)}
let foto={};/* foto nuove non ancora salvate */
/* l'immagine scelta come logo: via i bordi vuoti; se il fondo è di un colore solo, la carta prende quel colore e lo stacco non si vede */
async function ritaglia(file){const u=URL.createObjectURL(file);try{const i=new Image();i.src=u;await i.decode();const w0=i.naturalWidth||600,h0=i.naturalHeight||300,k=Math.min(file.type==='image/svg+xml'?9:1,900/Math.max(w0,h0)),w=Math.max(1,Math.round(w0*k)),h=Math.max(1,Math.round(h0*k)),c=document.createElement('canvas');c.width=w;c.height=h;
    const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);const d=x.getImageData(0,0,w,h).data,px=(a,b)=>{const j=(b*w+a)*4;return[d[j],d[j+1],d[j+2],d[j+3]]};
    const lon=(p,q)=>p[3]<20&&q[3]<20?0:Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2])+Math.abs(p[3]-q[3]);
    const m=Math.min(3,w>>3,h>>3),A=[[m,m],[w-1-m,m],[m,h-1-m],[w-1-m,h-1-m]].map(p=>px(...p)),f=A[0],unito=A.every(a=>lon(a,f)<36);let X=0,Y=0,W=w,H=h,col='';
    if(unito){let x0=w,y0=h,x1=-1,y1=-1;for(let b=m;b<h-m;b++)for(let a=m;a<w-m;a++)if(lon(px(a,b),f)>60){if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}
      if(x1>x0&&y1>y0){X=x0;Y=y0;W=x1-x0+1;H=y1-y0+1}if(f[3]>235)col='#'+f.slice(0,3).map(v=>(v>=250?255:v).toString(16).padStart(2,'0')).join('')}
    const t=document.createElement('canvas');t.width=W;t.height=H;t.getContext('2d').drawImage(c,X,Y,W,H,0,0,W,H);const blob=await new Promise(r=>t.toBlob(r,'image/png'));if(!blob)throw Error('vuota');return{blob,col}}finally{URL.revokeObjectURL(u)}}
const esiste=()=>!!Dati.carte[b.id];
function disegnaScheda(){const n=NEG[b.negozio],P=persone();
  foglio.innerHTML=`<form novalidate><div class="barra"><button type="button" class="tondo" data-esci aria-label="Chiudi">${ic('x')}</button><h2>${esiste()?'Modifica la carta':'Nuova carta'}</h2></div>
<div class="scelto"><span id="fac"></span><div><b>${esc(n?n.nome:'Altro negozio')}</b><br><button type="button" data-cambia>Cambia negozio</button></div></div>
${n?'':`<div class="f"><label for="nome">Nome del negozio</label><input id="nome" maxlength="40" autocomplete="off" value="${esc(b.nome)}"></div><div class="f"><p class="et">Logo o immagine</p><div class="suologo" id="suologo"></div><small>Prende il posto del nome sulla carta. Va bene anche uno screenshot del logo.</small></div><div class="f"><p class="et">Colore</p><div class="colori">${COLORI.map(x=>`<button type="button" data-col="${x}" style="background:${x}" aria-label="Colore ${x}" aria-pressed="${colore(b.col)===x}"></button>`).join('')}</div></div>`}
<div class="f"><p class="et">Codice della carta</p><div class="due"><button type="button" class="btn" data-inquadra>${ic('barre')}Inquadra</button><label class="btn alt" style="margin:0;cursor:pointer">${ic('immagine')}Da una foto<input type="file" id="leggi" accept="image/*"></label></div><div id="scan"></div></div>
<div class="f"><label for="numero">Numero</label><input id="numero" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(b.numero)}"><small id="nota"></small><div class="prova" id="prova" hidden><div class="tela"></div><p class="num"></p></div></div>
<div class="f" id="ftipo" ${b.numero?'':'hidden'}><label for="tipo">Tipo di codice</label><select id="tipo">${Object.entries(FORMATI).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div>
<div class="f"><label for="chi">Di chi è</label>${P.length?`<div class="persone dentro">${P.map(p=>`<button type="button" class="chip" data-suo="${esc(p)}" aria-pressed="${p===b.chi}">${esc(p)}</button>`).join('')}</div>`:''}<input id="chi" maxlength="30" autocomplete="off" placeholder="Il nome di chi la usa" value="${esc(b.chi)}"></div>
<div class="f"><p class="et">Foto della carta</p><div class="scatti">${['fronte','retro'].map(k=>`<div class="scatto" id="s-${k}"></div>`).join('')}</div><label class="spunta" id="cop" hidden><input type="checkbox" id="copertina" ${b.copertina?'checked':''}>Nel portafoglio mostra la foto al posto del logo</label></div>
<div class="f"><label for="account">Account collegato</label><input id="account" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Email o telefono con cui è registrata" value="${esc(b.account)}"><small>Non scrivere qui la password.</small></div>
<div class="f"><label for="link">Sito o app</label><input id="link" maxlength="200" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Facoltativo" value="${esc(b.link)}"></div>
<div class="f"><label for="note">Note</label><textarea id="note" maxlength="600" placeholder="Facoltative">${esc(b.note)}</textarea></div>
<div class="f"><p class="err" id="err" role="alert"></p><button class="btn" id="ok">Salva la carta</button>${esiste()?'<button type="button" class="btn via" data-via>Elimina la carta</button>':''}</div></form>`;
  if(b.numero)$('tipo').value=b.tipo||indovina(b.numero);scatti();anteprima()}
function scatti(){for(const k of['fronte','retro']){const d=$('s-'+k);if(!d)return;const c=b[k]||foto[k];
    d.innerHTML=`<label>${ic('foto')}${k==='fronte'?'Fronte':'Retro'}<input type="file" id="f-${k}" data-scatto="${k}" accept="image/*"></label>${c?`<img alt="${k==='fronte'?'Fronte':'Retro'} della carta"><button type="button" class="tondo" data-levafoto="${k}" aria-label="Togli la foto">${ic('x')}</button>`:''}`;
    if(c){const i=d.querySelector('img');if(foto[k])i.src=foto[k].url;else Dati.foto(b[k]).then(u=>u&&(i.src=u))}}
  const l=$('suologo');if(l){const c=b.logo||foto.logo;l.innerHTML=`<label class="btn alt">${ic('immagine')}${c?'Cambia immagine':'Scegli un’immagine'}<input type="file" id="f-logo" accept="image/*"></label>${c?`<button type="button" class="tondo" data-levafoto="logo" aria-label="Togli l’immagine">${ic('x')}</button>`:''}`}
  $('cop').hidden=!((NEG[b.negozio]||b.logo||foto.logo)&&(b.fronte||foto.fronte));facciaScheda()}
function facciaScheda(){const f=$('fac');if(!f)return;const c={...b,stella:false};for(const k of['fronte','logo'])if(foto[k])c[k]='x';f.innerHTML=faccia(c);const i=f.querySelector('[data-foto]');if(i){const n=foto[i.className==='foto'?'fronte':'logo'];if(n)i.src=n.url;else metti(f)}}
async function anteprima(){const num=pulito(b.numero),p=$('prova');if(!p)return;$('ftipo').hidden=!num;$('nota').textContent=num?'':'Lo trovi sotto le barre, sulla carta o nell’app del negozio.';
  if(!num){p.hidden=true;return}const t=$('tipo').value;p.hidden=false;const ok=await disegna(p.querySelector('.tela'),num,t,Math.min(p.clientWidth-24,500),92);if(!$('prova'))return;
  p.hidden=!ok;p.querySelector('.num').textContent=aGruppi(num);
  $('nota').textContent=!ok&&t!=='NIENTE'?'Questo numero non va bene per il tipo '+t+': ricontrollalo o cambia il tipo qui sotto.':/^\d{13}$/.test(num)&&!cifraOk(num)?'Ricontrolla le cifre: di solito un numero di 13 cifre ha un controllo finale, e qui non torna.':ok?'Confronta il numero con quello stampato sulla carta.':''}
let manuale=false;
function letto(r){b.numero=r.numero;b.tipo=r.tipo;manuale=true;$('numero').value=r.numero;$('tipo').value=r.tipo;$('err').textContent='';anteprima();avviso('Codice letto');$('prova').scrollIntoView({block:'center',behavior:'smooth'})}
foglio.addEventListener('input',e=>{const t=e.target;if(t.id==='cneg'){$('elenco').innerHTML=negoziHTML(t.value);return}
  if(!b)return;if(t.id==='numero'){b.numero=t.value;if(!manuale||!t.value){manuale=false;$('tipo').value=b.tipo=indovina(t.value)}anteprima()}
  else if(['nome','chi','account','link','note'].includes(t.id)){b[t.id]=t.value;if(t.id==='nome')facciaScheda();if(t.id==='chi')foglio.querySelectorAll('[data-suo]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.suo===t.value))}});
foglio.addEventListener('change',async e=>{const t=e.target;
  if(t.id==='tipo'){manuale=true;b.tipo=t.value;anteprima()}else if(t.id==='copertina'){b.copertina=t.checked;facciaScheda()}
  else if(t.id==='leggi'&&t.files[0]){const f=t.files[0];t.value='';const s=$('scan');s.innerHTML='<p class="soft" style="margin-top:10px">Leggo il codice…</p>';try{const r=await leggiFoto(f);if(!$('scan'))return;s.innerHTML='';if(r)letto(r);else s.innerHTML='<p class="err" style="margin-top:10px">Nella foto non trovo un codice. Riprova da vicino, dritto e con più luce, oppure scrivi il numero.</p>'}catch(x){if($('scan'))$('scan').innerHTML='<p class="err" style="margin-top:10px">Non riesco ad aprire questa foto. Prova con un’altra o scrivi il numero.</p>'}}
  else if(t.id==='f-logo'&&t.files[0]){try{const r=await ritaglia(t.files[0]);if(!b)return;foto.logo={blob:r.blob,url:URL.createObjectURL(r.blob)};if(r.col)b.col=r.col;foglio.querySelectorAll('[data-col]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.col===colore(b.col)));scatti()}catch(x){avviso('Non riesco ad aprire questa immagine')}}
  else if(t.dataset.scatto&&t.files[0]){const k=t.dataset.scatto,f=t.files[0];try{const c=await fotoTela(f,1400),bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));foto[k]={blob:bl,url:URL.createObjectURL(bl)};if(!b)return;scatti();
      if(!pulito(b.numero))leggiFoto(f).then(r=>{if(r&&b&&$('numero')&&!pulito(b.numero))letto(r)}).catch(()=>{})}catch(x){avviso('Non riesco ad aprire questa foto')}}
  else if(t.id==='rimetti'&&t.files[0]){const f=t.files[0];t.value='';try{const n=await Dati.rimetti(await f.text());chiudiD(foglio);avviso(n===1?'Una carta rimessa a posto':n+' carte rimesse a posto')}catch(x){avviso('Questo file non è una copia delle carte')}}});
foglio.addEventListener('submit',async e=>{e.preventDefault();const n=NEG[b.negozio],num=pulito(b.numero);
  if(!n&&!b.nome.trim()){$('err').textContent='Scrivi il nome del negozio.';$('nome').focus();return}
  if(!num&&!b.fronte&&!foto.fronte){$('err').textContent='Manca il numero: inquadra il codice, scrivilo, oppure aggiungi una foto della carta.';return}
  const ok=$('ok');ok.disabled=true;ok.textContent='Salvo…';const c={};
  try{for(const k of Object.keys(foto)){const f=await Dati.salvaFoto(foto[k].blob);if(b[k])buttate.push(b[k]);b[k]=f;delete foto[k]}}catch(x){ok.disabled=false;ok.textContent='Salva la carta';$('err').textContent='Non riesco a salvare la foto. Togli la foto oppure riprova più tardi.';return}
  for(const k of CAMPI){const v=typeof b[k]==='string'?b[k].trim():b[k];if(v)c[k]=v}c.id=b.id;c.numero=num;c.tipo=num?$('tipo').value:'NIENTE';if(n){delete c.col;if(c.logo){buttate.push(c.logo);delete c.logo}}
  if(await salva(c)){buttate.forEach(f=>Dati.togliFoto(f));b=null;chiudiD(foglio);if(cassa.open)apriCarta(c.id);avviso('Carta salvata')}else if($('ok')){ok.disabled=false;ok.textContent='Salva la carta'}});
foglio.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t){if(e.target===foglio)esci();return}const d=t.dataset;
  if('esci'in d){if(cambiaNeg&&b){cambiaNeg=false;disegnaScheda()}else esci()}
  else if('neg'in d){const nome=d.neg?'':($('cneg').value.trim());if(cambiaNeg&&b){cambiaNeg=false;b.negozio=d.neg;b.nome=d.neg?'':nome||b.nome;disegnaScheda()}else{manuale=false;scheda(nuova(d.neg,nome))}foglio.scrollTop=0}
  else if('cambia'in d)scegliNegozio(true);
  else if('col'in d){b.col=d.col;foglio.querySelectorAll('[data-col]').forEach(x=>x.setAttribute('aria-pressed',x===t));facciaScheda()}
  else if('suo'in d){b.chi=d.suo;$('chi').value=d.suo;foglio.querySelectorAll('[data-suo]').forEach(x=>x.setAttribute('aria-pressed',x===t))}
  else if('levafoto'in d){const k=d.levafoto;if(foto[k])delete foto[k];if(b[k]){buttate.push(b[k]);b[k]=''}scatti()}
  else if('inquadra'in d)video?fermaVideo():inquadra(t);
  else if('via'in d){if(!conferma){conferma=true;t.textContent='Tocca ancora per eliminarla';setTimeout(()=>{if(t.isConnected){conferma=false;t.textContent='Elimina la carta'}},4000);return}
    const c=Dati.carte[b.id];b=null;chiudiD(foglio);chiudiD(cassa);try{await Dati.togli(c.id);avviso('Carta eliminata','Annulla',()=>salva(c))}catch(x){avviso('Non sono riuscito a eliminarla. Riprova')}}
  else if('salvacopia'in d)salvaCopia()});
function esci(){const c=b,f=foto,s=sporca()||Object.keys(foto).length;chiudiD(foglio);if(s)avviso('Carta non salvata','Riprendi',()=>{b=c;partenza='';foto=f;disegnaScheda();apriD(foglio)})}
foglio.addEventListener('cancel',e=>{e.preventDefault();esci()});
foglio.addEventListener('close',()=>{fermaVideo();b=null;cambiaNeg=false});

/* ---- fotocamera dal vivo ---- */
function fermaVideo(){if(!video)return;video.fine=true;video.flusso?.getTracks().forEach(t=>t.stop());video=null;if($('scan'))$('scan').innerHTML='';const t=foglio.querySelector('[data-inquadra]');if(t)t.innerHTML=ic('barre')+'Inquadra'}
async function inquadra(t){const v=video={};
  try{if(!navigator.mediaDevices?.getUserMedia)throw Error('no');v.flusso=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'environment',width:{ideal:1920},height:{ideal:1080}}})}
  catch(e){video=null;if($('scan'))$('scan').innerHTML='<p class="soft" style="margin-top:10px">Qui la fotocamera dal vivo non si apre. Tocca «Da una foto» e scatta: leggo il codice da lì.</p>';if(t.isConnected)t.hidden=true;const l=foglio.querySelector('.due');if(l)l.style.gridTemplateColumns='1fr';return}
  if(v.fine||!$('scan')){v.flusso.getTracks().forEach(x=>x.stop());return}
  t.innerHTML=ic('x')+'Ferma';$('scan').innerHTML='<div class="mirino"><video playsinline muted autoplay></video></div><p class="soft" style="margin-top:8px;text-align:center">Metti il codice dentro la cornice.</p>';
  const el=foglio.querySelector('video');el.srcObject=v.flusso;el.play().catch(()=>{});foglio.querySelector('.mirino').scrollIntoView({block:'center'});
  const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});let errori=0;
  while(!v.fine){await new Promise(r=>setTimeout(r,140));if(v.fine)return;if(!el.videoWidth)continue;const k=Math.min(1,1280/el.videoWidth);c.width=el.videoWidth*k;c.height=el.videoHeight*k;x.drawImage(el,0,0,c.width,c.height);
    let r=null;try{r=await leggi(x.getImageData(0,0,c.width,c.height))}catch(e){if(++errori>3){fermaVideo();avviso('Il lettore non si apre. Scrivi il numero a mano');return}}
    if(v.fine)return;if(r){fermaVideo();navigator.vibrate?.(60);letto(r);return}}}

/* ---- copia dei dati ---- */
function impostazioni(){b=null;const n=tutte().length;
  foglio.innerHTML=`<section><div class="barra"><button class="tondo" data-esci aria-label="Chiudi">${ic('x')}</button><h2>Copia delle carte</h2></div>
<p>Un file con tutte le carte e le foto. Serve per portarle su un altro telefono o per non perderle.</p>
<div class="f"><button class="btn" data-salvacopia ${n?'':'disabled'}>Salva una copia${n?` (${n===1?'1 carta':n+' carte'})`:''}</button></div>
<div class="f"><label class="btn alt" style="margin:0;cursor:pointer">Rimetti una copia<input type="file" id="rimetti" accept=".json,application/json"></label><small>Aggiunge le carte del file, senza cancellare le altre.</small></div>
<div class="f"><p class="et">Alla cassa</p><p>Se il lettore fa fatica, alza la luminosità del telefono e tocca il codice: si gira e diventa più grande.</p></div>
<p class="soft" style="margin-top:28px;font-size:14px">I loghi sono marchi dei rispettivi negozi.</p></section>`;apriD(foglio)}
async function salvaCopia(){const nome='le-mie-carte.json';let testo;try{testo=await Dati.copia()}catch(e){avviso('Non riesco a preparare la copia');return}
  if(self.claude?.use){const d=await self.claude.use('downloads').catch(()=>null);if(!d){avviso('Qui non si possono salvare file: apri l’app dal browser');return}try{await d.save({filename:nome,data:testo});avviso('Copia salvata')}catch(e){if(e?.code!=='declined')avviso('Qui non si possono salvare file: apri l’app dal browser')}return}
  const f=new File([testo],nome,{type:'application/json'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)}

/* se la pagina si ricarica mentre si scrive, la scheda torna com'era (senza il numero) */
const hot=self.claude?.hot;hot?.snapshot?.(()=>b&&foglio.open?{b:{...b,numero:esiste()?b.numero:''}}:{});hot?.ready?.(d=>{if(d?.b?.id){scheda(d.b);partenza=''}});
Dati.cambia=mostra;Dati.errore=t=>avviso(t);mostra();Dati.apri();
}
