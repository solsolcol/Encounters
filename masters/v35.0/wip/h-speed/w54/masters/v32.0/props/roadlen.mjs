// the road's arc length through a list of points, as b_world.js lays it (Catmull-Rom, 48 a span), and the s of each point
const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
function lay(P) { const pts = [], at = [];
  for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; at.push(pts.length);
    for (let k = 0; k < 48; k++) { const t = k / 48; pts.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); } }
  at.push(pts.length); pts.push(P[P.length - 1].slice());
  const A = [0]; for (let i = 1; i < pts.length; i++) A.push(A[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { L: A[A.length - 1], s: at.map(i => +A[i].toFixed(2)), pts, A }; }
const OLD = [[0, 106], [0, 82], [1.5, 52], [7, 22], [11.5, -8], [10, -38], [3, -64], [-10, -85], [-24, -100], [-36, -110], [-50, -117], [-66, -117], [-80, -108]];
const o = lay(OLD); console.log('old L', o.L.toFixed(2), 's of points', o.s.join(' '));
const T = JSON.parse(process.argv[2] || '[-4,-80]'), INS = JSON.parse(process.argv[3] || '[[12,-64],[11,-92],[6,-118]]');
const NEW = OLD.slice(0, 6).concat(INS, OLD.slice(6).map(p => [p[0] + T[0], p[1] + T[1]]));
const n = lay(NEW); console.log('new L', n.L.toFixed(2), 's of points', n.s.join(' '));
const k = 6 + INS.length; console.log('added at each old tail point:', OLD.slice(6).map((p, i) => (n.s[k + i] - o.s[6 + i]).toFixed(2)).join(' '));
// the longest straight sight along the footway: for each s, how far ahead the chord stays within 6 m of the curve
let worst = 0; for (let i = 0; i < n.pts.length; i += 24) { let j = i; while (j < n.pts.length - 1) { j += 12; const a = n.pts[i], b = n.pts[Math.min(j, n.pts.length - 1)], m = n.pts[(i + Math.min(j, n.pts.length - 1)) >> 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, off = Math.abs((m[0] - a[0]) * dz - (m[1] - a[1]) * dx) / L; if (off > 6) break; }
  worst = Math.max(worst, n.A[Math.min(j, n.pts.length - 1)] - n.A[i]); }
console.log('longest near-straight view about', worst.toFixed(0), 'm'); console.log(JSON.stringify(NEW));
