// Le figure piccole viaggiano tutte insieme nei file figure-*.js (fatti da comune/impacca.py): qui diventano indirizzi da usare in <img>.
const FIG = {};
function FIGURE(o) { for (const k in o) { const s = atob(o[k]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); FIG[k] = URL.createObjectURL(new Blob([a], { type: 'image/webp' })); } }
