// Travasi: un bicchiere è una lista di colori dal fondo in su, capienza CAP. Si versa solo sullo stesso colore o nel vuoto.
const TRA = (() => {
  const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, CAP = 4;
  const cima = b => { let n = 0, k = b[b.length - 1]; for (let i = b.length - 1; i >= 0 && b[i] === k; i--) n++; return n; };
  const puo = (s, a, b) => a !== b && s[a].length > 0 && s[b].length < CAP && (!s[b].length || s[b][s[b].length - 1] === s[a][s[a].length - 1]) ? Math.min(cima(s[a]), CAP - s[b].length) : 0;
  const pieno = b => b.length === CAP && b.every(x => x === b[0]), fatto = s => s.every(b => !b.length || pieno(b));
  const versa = (s, a, b, n = puo(s, a, b)) => { for (let i = 0; i < n; i++) s[b].push(s[a].pop()); return n; };
  const chiave = s => s.map(b => b.join('')).sort().join('|');
  // ricerca in profondità con memoria; restituisce l'elenco delle mosse oppure null
  function risolvi(s0, max = 40000) { const visti = new Set(); let n = 0; const s = s0.map(b => [...b]), via = []; function va() { if (fatto(s)) return true; if (n++ > max) return false; const k = chiave(s); if (visti.has(k)) return false; visti.add(k); const M = []; for (let a = 0; a < s.length; a++) { if (!s[a].length || pieno(s[a])) continue; const c = cima(s[a]), un = c === s[a].length; let v = false; for (let b = 0; b < s.length; b++) { const q = puo(s, a, b); if (!q) continue; if (!s[b].length) { if (un || v) continue; v = true; } M.push([a, b, q, (s[b].length ? 10 : 0) + (q === c ? 5 : 0) + (un ? 8 : 0) + (s[b].length + q === CAP ? 3 : 0)]); } } M.sort((x, y) => y[3] - x[3]); for (const [a, b, q] of M) { versa(s, a, b, q); via.push([a, b]); if (va()) return true; via.pop(); versa(s, b, a, q); } return false; } return va() ? via : null; }
  // livello: colori crescenti, due bicchieri vuoti (uno solo in certi livelli)
  const RIC = l => { const k = l < 2 ? 2 + l : l < 6 ? 4 : l < 14 ? 5 : l < 26 ? 6 : l < 42 ? 7 : l < 62 ? 8 : l < 90 ? 9 : 10; return { k, vuoti: l < 1 ? 1 : l % 9 === 8 && l > 8 ? 1 : 2, coperti: l > 11 && l % 4 === 3 }; };
  function crea(seme, k, vuoti) { const r = semi(seme * 379 + 11); for (let t = 0; t < 600; t++) { const p = []; for (let c = 0; c < k; c++) for (let i = 0; i < CAP; i++) p.push(c); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } const s = Array.from({ length: k }, (_, i) => p.slice(i * CAP, i * CAP + CAP)); if (s.some(b => pieno(b)) || s.filter(b => cima(b) > 2).length) continue; for (let i = 0; i < vuoti; i++) s.push([]); const m = risolvi(s, 6000); if (m) return { s, par: m.length }; } return null; }
  return { CAP, cima, puo, pieno, fatto, versa, risolvi, RIC, crea, semi };
})();
if (typeof module !== 'undefined') module.exports = TRA;
