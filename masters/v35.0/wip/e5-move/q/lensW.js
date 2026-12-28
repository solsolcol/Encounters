/* every place the lens is thrown between cuts, with the whole move it belongs to: from rest to rest, how far it turns and goes, how long it takes, the shot's name */
F1.s = Object.assign({}, F1.s, { yawPos: null }); const R = [], D = 180 / Math.PI, dt = 1 / 30, films = (window.LENSF || ['open', 'home', 'endA', 'endB', 'endC', 'endD', 'keepsake', 'cord']);
const w = (a) => { while (a > 180) a -= 360; while (a < -180) a += 360; return a; };
const q = new THREE.Quaternion(), e = new THREE.Vector3(), d = new THREE.Vector3();
const WINS = window.WINS_ || [['open', 15.4, 24.2], ['open', 28.0, 39.4], ['home', 3.0, 8.0], ['endA', 33.5, 41.5], ['endB', 21.5, 30.0], ['endC', 2.0, 13.0], ['endD', 45.5, 53.0]];
for (const [n, w0, w1] of WINS) { const [X, T] = FM_(n), end = Math.min(T.end, w1), A = []; let last = -1;
  for (let i = Math.round(w0 / dt); i * dt < end; i++) { const t = i * dt; X.frame(t); camera.updateMatrixWorld(true); camera.getWorldPosition(e); camera.getWorldDirection(d);
    A.push({ t, x: e.x, y: e.y, z: e.z, dx: d.x, dy: d.y, dz: d.z, f: camera.fov, c: window.__fcCut.n + window.__fcCut2.n * 7, s: /^end/.test(n) ? F2.shot : F1.shot }); }
  for (let i = 1; i < A.length; i++) { const a = A[i - 1], b = A[i]; b.cut = a.c !== b.c; const dot = Math.min(1, a.dx * b.dx + a.dy * b.dy + a.dz * b.dz), an = Math.acos(dot);
    b.va = b.cut ? null : an / dt * D; b.ax = b.cut ? null : [(b.dx - a.dx) / dt * D, (b.dy - a.dy) / dt * D, (b.dz - a.dz) / dt * D]; b.vp = b.cut ? null : [(b.x - a.x) / dt, (b.y - a.y) / dt, (b.z - a.z) / dt]; b.vf = b.cut ? null : (b.f - a.f) / dt; }
  const F = []; for (let i = 2; i < A.length; i++) { const a = A[i - 1], b = A[i]; if (!a.ax || !b.ax) continue; const la = Math.hypot(b.ax[0] - a.ax[0], b.ax[1] - a.ax[1], b.ax[2] - a.ax[2]), lp0 = Math.hypot(b.vp[0] - a.vp[0], b.vp[1] - a.vp[1], b.vp[2] - a.vp[2]), lz = Math.abs(b.vf - a.vf);
    if (la > 9 || lp0 > 0.25 || lz > 9) { const g = F[F.length - 1]; if (g && i - g.i1 < 12 && A[i].c === A[g.i1].c) { g.i1 = i; g.la = Math.max(g.la, la); g.lp = Math.max(g.lp, lp0); g.lz = Math.max(g.lz, lz); } else F.push({ i0: i, i1: i, la, lp: lp0, lz }); } }
  R.push('== ' + n + ' ' + end.toFixed(1) + ' s, ' + F.length + ' places');
  for (const g of F) { let i = g.i0, j = g.i1; while (i > 1 && !A[i].cut && (A[i - 1].va > 1.5 || i > g.i0 - 2)) i--; while (j < A.length - 1 && !A[j + 1].cut && (A[j + 1].va > 1.5 || j < g.i1 + 2)) j++;
    const a = A[i], b = A[j], turn = Math.acos(Math.min(1, a.dx * b.dx + a.dy * b.dy + a.dz * b.dz)) * D, yw = (o) => Math.atan2(-o.dx, -o.dz) * D, pt = (o) => Math.asin(o.dy) * D; let vm = 0; for (let k = i + 1; k <= j; k++) vm = Math.max(vm, A[k].va || 0);
    R.push(A[g.i0].t.toFixed(2) + '-' + A[g.i1].t.toFixed(2) + ' look ' + g.la.toFixed(0) + ' way ' + g.lp.toFixed(2) + ' zoom ' + g.lz.toFixed(0) + ' | [' + A[g.i0].s + (A[g.i1].s !== A[g.i0].s ? ' .. ' + A[g.i1].s : '') + '] the move ' + a.t.toFixed(2) + '-' + b.t.toFixed(2) + (A[i].cut ? ' (from a cut)' : '') + (A[j + 1] && A[j + 1].cut ? ' (to a cut)' : '') + ': yaw ' + w(yw(b) - yw(a)).toFixed(0) + ' pitch ' + (pt(b) - pt(a)).toFixed(0) + ' (turn ' + turn.toFixed(0) + ') fastest ' + vm.toFixed(0) + ' deg/s, goes ' + Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z).toFixed(2) + ' m, fov ' + a.f.toFixed(1) + '>' + b.f.toFixed(1)); }
}
return R.join('\n');
