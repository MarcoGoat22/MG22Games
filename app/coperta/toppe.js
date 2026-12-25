/* forma (righe separate da /), costo in bottoni, tempo, bottoni cuciti sopra */
const TOPPE = `XX 2 1 0
XXX 2 2 0
XX/X. 1 3 0
XX/X. 3 1 0
XXXX 3 3 1
XX/XX 6 5 2
XXX/X.. 4 6 2
XXX/X.. 4 2 1
XXX/.X. 2 2 0
XX./.XX 3 2 1
XX./.XX 7 6 3
XXXXX 7 1 1
XXX/.X./.X. 5 5 2
XXX/XX. 2 2 0
XXXX/X... 10 3 2
XXXX/.X.. 3 4 1
.X./XXX/.X. 5 4 2
X.X/XXX 1 2 0
XX./.XX/..X 10 4 3
X.../XXXX/X... 7 2 2
XXXX/XX.. 10 5 3
XXXX/.XX. 7 4 2
.X./XXX/.X./.X. 0 3 1
.X.././XX 0 0 0
XXX/.X./XXX 2 3 0
.XX./XXXX 7 4 2
X..X/XXXX 1 5 1
.XXX/XXX. 4 2 0
XX./XXX/.XX 8 6 3
..X./XXXX/.X.. 2 1 0
.X./.X./XXX/.X. 1 4 1
.XX./XXXX/.XX. 5 3 1
XX/.X/.X/XX 3 5 2
.XXX/XX.. 2 3 1`.split('\n').map(r => { const [f, c, t, b] = r.split(' '); return { f: f.split('/').flatMap((q, y) => [...q].map((v, x) => v === 'X' ? [y, x] : 0).filter(Boolean)), c: +c, t: +t, b: +b }; }).filter(t => t.t);
const gira90 = f => norma(f.map(([y, x]) => [x, -y])), specchia = f => norma(f.map(([y, x]) => [y, -x])), norma = f => { const a = Math.min(...f.map(p => p[0])), b = Math.min(...f.map(p => p[1])); return f.map(([y, x]) => [y - a, x - b]); };
const entra = (q, N, f, r, c) => f.every(([y, x]) => { const a = r + y, b = c + x; return a >= 0 && b >= 0 && a < N && b < N && !q[a * N + b]; });
