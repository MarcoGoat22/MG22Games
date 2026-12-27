/* Codici: capire che tipo è, disegnarlo nitido, leggerlo da una foto o dalla fotocamera. */
const FORMATI={EAN13:'EAN-13 (il più comune)',EAN8:'EAN-8',UPCA:'UPC-A',CODE128:'Code 128',CODE39:'Code 39',ITF:'ITF',CODABAR:'Codabar',QR:'QR code',DataMatrix:'Data Matrix',Aztec:'Aztec',PDF417:'PDF417',NIENTE:'Solo il numero'};
/* nomi del lettore -> nostri */
const DAL_LETTORE={EAN13:'EAN13',EAN8:'EAN8',UPCA:'UPCA',Code128:'CODE128',Code39:'CODE39',Code39Std:'CODE39',Code39Ext:'CODE39',ITF:'ITF',ITF14:'ITF',Codabar:'CODABAR',QRCode:'QR',QRCodeModel2:'QR',DataMatrix:'DataMatrix',Aztec:'Aztec',AztecCode:'Aztec',PDF417:'PDF417'};
const QUADRATI=['QR','DataMatrix','Aztec'];
const cifraOk=n=>{const d=[...n].map(Number),c=d.pop();return (10-d.reverse().reduce((s,x,i)=>s+x*(i%2?1:3),0)%10)%10===c};
/* il tipo più probabile partendo dal numero scritto a mano */
function indovina(n){n=pulito(n);if(/^\d+$/.test(n)){if(n.length===13&&cifraOk(n))return'EAN13';if(n.length===12&&cifraOk(n))return'UPCA';if(n.length===8&&cifraOk(n))return'EAN8'}
  return /^[\x20-\x7e]*$/.test(n)&&n.length<=48?'CODE128':'QR'}
/* chi scrive il numero lo copia a gruppi: via gli spazi se sono tutte cifre */
const pulito=n=>{n=String(n??'').trim();return /^[\d\s]+$/.test(n)?n.replace(/\s/g,''):n};
const aGruppi=n=>/^\d{13}$/.test(n)?n.replace(/^(\d)(\d{6})(\d{6})$/,'$1 $2 $3'):/^\d{9,}$/.test(n)?n.replace(/(\d{4})(?=\d)/g,'$1 '):n;

const NS='http://www.w3.org/2000/svg';
/* moduli interi in pixel veri dello schermo: barre tutte uguali, niente sfocature */
function passo(moduli,spazio){const d=self.devicePixelRatio||1;return Math.max(1,Math.floor(spazio*d/moduli))/d}
function svgDi(w,h,d){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('shape-rendering','crispEdges');s.setAttribute('aria-hidden','true');
  const r=document.createElementNS(NS,'rect');r.setAttribute('width',w);r.setAttribute('height',h);r.setAttribute('fill','#fff');const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','#000');s.append(r,p);return s}
function barre(num,tipo){const o={};JsBarcode(o,num,{format:tipo==='UPCA'?'UPC':tipo,flat:true});return '0'.repeat(11)+o.encodings.map(e=>e.data).join('')+'0'.repeat(11)}
/* mette il codice in «dove»; ritorna false se quel numero non si può scrivere in quel tipo */
async function disegna(dove,num,tipo,larg,alt){
  num=pulito(num);if(!num||tipo==='NIENTE'){dove.replaceChildren();return false}
  try{
    if(tipo==='QR'){const q=qrcode(0,'M');qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8']||qrcode.stringToBytes;q.addData(num);q.make();const n=q.getModuleCount();let d='';
      for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+4} ${y+4}h1v1h-1z`;
      const s=svgDi(n+8,n+8,d),l=passo(n+8,Math.min(larg,alt*1.7))*(n+8);s.style.width=s.style.height=l+'px';dove.replaceChildren(s);return true}
    if(['DataMatrix','Aztec','PDF417'].includes(tipo)){const Z=await lettore(),r=await Z.writeBarcode(num,{format:tipo,scale:4,withQuietZones:true});if(!r.image)return false;
      const i=new Image();i.src=URL.createObjectURL(r.image);i.alt='';i.style.cssText=`width:${QUADRATI.includes(tipo)?Math.min(larg,alt*1.7):larg}px;image-rendering:pixelated`;dove.replaceChildren(i);return true}
    const b=barre(num,tipo);let d='';b.replace(/1+/g,(m,i)=>{d+=`M${i} 0h${m.length}v10h-${m.length}z`});
    const s=svgDi(b.length,10,d);s.setAttribute('preserveAspectRatio','none');s.style.width=Math.min(passo(b.length,larg),4)*b.length+'px';s.style.height=alt+'px';dove.replaceChildren(s);return true
  }catch(e){dove.replaceChildren();return false}
}

/* ---- lettura: il motore pesa, si carica solo quando serve ---- */
let _lettore;
const carica=src=>new Promise((si,no)=>{const s=document.createElement('script');s.src=src;s.onload=si;s.onerror=()=>no(Error('non caricato'));document.head.append(s)});
function lettore(){return _lettore||(_lettore=(async()=>{await carica('lib/lettore.js');await carica('lib/lettore-dati.js');
  const b=atob(LETTORE_DATI),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);self.LETTORE_DATI=null;
  await ZXingWASM.prepareZXingModule({overrides:{wasmBinary:u.buffer},fireImmediately:true});return ZXingWASM})().catch(e=>{_lettore=null;throw e}))}
async function leggi(img){const Z=await lettore(),r=(await Z.readBarcodes(img,{tryHarder:true,tryRotate:true,tryInvert:true,maxNumberOfSymbols:4})).filter(x=>x.isValid&&x.text&&DAL_LETTORE[x.format]);
  /* se nella foto ci sono più codici, prima quelli a barre */
  r.sort((a,b)=>QUADRATI.includes(DAL_LETTORE[a.format])-QUADRATI.includes(DAL_LETTORE[b.format]));if(!r[0])return null;
  return{numero:r[0].text,tipo:DAL_LETTORE[r[0].format]}}
async function fotoTela(file,max){const u=URL.createObjectURL(file);try{const i=new Image();i.src=u;await i.decode();const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}}
async function leggiFoto(file){for(const m of[1600,2600,900]){const c=await fotoTela(file,m),r=await leggi(c.getContext('2d').getImageData(0,0,c.width,c.height));if(r)return r}return null}
