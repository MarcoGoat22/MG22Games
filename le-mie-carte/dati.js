/* Dove stanno le carte. Dentro Claude: nel database dell'app (le foto tra i suoi file). Fuori: nel telefono.
   In tutti e due i casi una copia resta nel telefono, così all'apertura le carte si vedono subito. */
const Dati={carte:{},pronto:false,cambia:()=>{},errore:()=>{},db:null,files:null,_idb:null,
  async idb(){if(!this._idb)this._idb=await new Promise((si,no)=>{const r=indexedDB.open('le-mie-carte',1);r.onupgradeneeded=()=>{r.result.createObjectStore('carte',{keyPath:'id'});r.result.createObjectStore('foto')};r.onsuccess=()=>si(r.result);r.onerror=()=>no(r.error)});return this._idb},
  async q(store,modo,f){const d=await this.idb();return new Promise((si,no)=>{const t=d.transaction(store,modo),r=f(t.objectStore(store));t.oncomplete=()=>si(r?.result);t.onerror=t.onabort=()=>no(t.error)})},
  async apri(){
    try{for(const c of await this.q('carte','readonly',s=>s.getAll())||[])this.carte[c.id]=c}catch(e){}
    if(!self.claude?.use){this.pronto=true;navigator.storage?.persist?.().catch(()=>{});this.cambia();return}
    this.cambia();
    const T=setTimeout(()=>{if(!this.pronto)this.errore('Senza connessione: vedi le carte salvate su questo telefono')},10000);
    [this.db,this.files]=await Promise.all(['db','assets'].map(n=>self.claude.use(n).catch(()=>null)));
    if(!this.db){clearTimeout(T);this.pronto=true;this.cambia();this.errore('Per salvare le carte apri la pagina con il tuo account Claude');return}
    this.db.collection('carte').limit(1000).onSnapshot(n=>{if(n.metadata.fromCache&&!n.docs.length)return;clearTimeout(T);this.pronto=true;
      const v={};for(const d of n.docs)v[d.id]={...d.data(),id:d.id};this.carte=v;this.cambia();
      this.q('carte','readwrite',s=>{s.clear();Object.values(v).forEach(c=>s.put(c))}).catch(()=>{})},()=>{clearTimeout(T);this.errore('Non riesco ad aggiornare le carte: chiudi e riapri')})},
  coda:{},
  async salva(c){this.carte={...this.carte,[c.id]:c};this.cambia();
    if(this.db)await (this.coda[c.id]=(this.coda[c.id]||Promise.resolve()).catch(()=>{}).then(()=>{const{id,...r}=c;return this.db.doc('carte/'+id).set(r)}));
    await this.q('carte','readwrite',s=>s.put(c)).catch(e=>{if(!this.db)throw e})},
  async togli(id){const v={...this.carte};delete v[id];this.carte=v;this.cambia();if(this.db)await this.db.doc('carte/'+id).delete();await this.q('carte','readwrite',s=>s.delete(id)).catch(()=>{})},
  /* foto: ritorna l'identificativo da tenere nella carta */
  /* i byte e non il Blob: Safari in certe situazioni rifiuta i Blob nel suo database */
  async tieni(id,blob){const v={t:blob.type,b:await blob.arrayBuffer()};return this.q('foto','readwrite',s=>s.put(v,id))},
  async tenuta(id){const v=await this.q('foto','readonly',s=>s.get(id)).catch(()=>null);return v?.b?new Blob([v.b],{type:v.t}):null},
  async salvaFoto(blob){if(this.db){if(!this.files)throw Error('foto');const r=await this.files.upload(blob);this.tieni(r.id,blob).catch(()=>{});return r.id}
    const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await this.tieni(id,blob);return id},
  _url:{},
  async foto(id){if(this._url[id])return this._url[id];const b=await this.tenuta(id);return this._url[id]=b?URL.createObjectURL(b):this.db?'/_blob/'+id:''},
  async togliFoto(id){delete this._url[id];this.q('foto','readwrite',s=>s.delete(id)).catch(()=>{});if(this.files)await this.files.delete(id).catch(()=>{})},
  async blobFoto(id){const b=await this.tenuta(id);if(b)return b;try{const r=await fetch('/_blob/'+id);return r.ok?await r.blob():null}catch(e){return null}},
  /* copia: un file solo con carte e foto */
  async copia(){const foto={};for(const c of Object.values(this.carte))for(const k of FOTO)if(c[k]){const b=await this.blobFoto(c[k]);if(b)foto[c[k]]=await new Promise(si=>{const r=new FileReader();r.onload=()=>si(r.result);r.readAsDataURL(b)})}
    return JSON.stringify({app:'le-mie-carte',carte:Object.values(this.carte),foto})},
  async rimetti(testo){const o=JSON.parse(testo);if(o?.app!=='le-mie-carte'||!Array.isArray(o.carte))throw Error('file');let n=0;
    for(const g of o.carte){if(!g||!/^[\w-]{1,60}$/.test(g.id||''))continue;const c={id:g.id};for(const k of CAMPI)if(['string','number','boolean'].includes(typeof g[k]))c[k]=g[k];
      for(const k of FOTO){delete c[k];const d=o.foto?.[g[k]];if(typeof d==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(d)){const b=atob(d.split(',')[1]),u=Uint8Array.from(b,x=>x.charCodeAt(0));c[k]=await this.salvaFoto(new Blob([u],{type:d.slice(5,d.indexOf(';'))}))}}
      await this.salva(c);n++}return n}};
const FOTO=['fronte','retro','logo'];
const CAMPI=['negozio','nome','logo','col','numero','tipo','chi','account','link','note','fronte','retro','copertina','stella','nata'];
