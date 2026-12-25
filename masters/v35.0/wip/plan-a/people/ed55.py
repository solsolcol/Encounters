# ed55.py: a take that stands by its name and steps by itself (a reach with two steps in it, half a turn on his own feet) has its feet, its sway and its turn to itself: not counted as standing
import sys
d=sys.argv[1]
def ed(f,pairs):
    s=open(d+'/'+f,encoding='utf-8').read()
    for a,b in pairs: assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(d+'/'+f,'w',encoding='utf-8').write(s)
ed('gait.mjs',[("export function gaitOf(THREE, X, name) {", """/* A TAKE THAT STANDS BY ITS NAME AND STEPS BY ITSELF (a reach up to an altar with two steps in it, half a turn on his own feet: chapter 5's medium): does a foot of it leave the floor and come down somewhere else, or do its hips come round? By its own keys, at thirty-two moments. Its feet are where it puts them, and what holds a foot for somebody who stands would step on them */
export function stepsItself(THREE, X, name) {
  const C = clipOf(THREE, X, name); if (!C || !X.leg) return false; if (C.busy !== undefined) return C.busy; C.busy = false; const G = X.group, v = new THREE.Vector3(), legs = new Set([X.hips, ...X.leg.flatMap(l => [l.up, l.fore, l.foot, l.toe])]), Q = C.Q.filter(q => legs.has(q.b)), keep = Q.map(q => q.b.quaternion.clone()), hp = X.hips.position.clone(), M = 32, R = [[], []], Y = [], T = Math.min(1 / 15, (C.t1 - C.t0) / M);
  const at = (t) => { for (const q of Q) q.b.quaternion.fromArray(q.at.evaluate(t)); if (C.H) X.hips.position.fromArray(C.H.evaluate(t)); X.hips.updateWorldMatrix(true, true); };
  for (let k = 0; k <= M; k++) { at(C.t0 + (C.t1 - C.t0) * k / M); X.leg.forEach((l, i) => R[i].push(G.worldToLocal((l.toe || l.foot).getWorldPosition(v)).clone())); v.setFromMatrixPosition(X.leg[0].up.matrixWorld).sub(_l.setFromMatrixPosition(X.leg[1].up.matrixWorld)); Y.push(Math.atan2(v.x, v.z)); }
  Q.forEach((q, i) => q.b.quaternion.copy(keep[i])); X.hips.position.copy(hp); X.hips.updateWorldMatrix(true, true);
  const k = G.matrixWorld.getMaxScaleOnAxis() || 1; let round = 0, on = 0; for (let i = 1; i < Y.length; i++) { let a = Y[i] - Y[i - 1]; a -= Math.round(a / 6.28318) * 6.28318; on += a; round = Math.max(round, Math.abs(on)); }
  /* (a foot that is down at two moments, more than a hand's length apart, and was up between them) */
  let step = 0, up = 0; for (const r of R) { const lo = Math.min(...r.map(p => p.y)); let was = null, high = 0; for (const p of r) { const h = (p.y - lo) * k; up = Math.max(up, h); if (h > 0.02) { high = Math.max(high, h); continue; } if (was && high > 0.03) step = Math.max(step, Math.hypot(p.x - was.x, p.z - was.z) * k); if (!was || high > 0.03) was = p; high = 0; } }
  C.own = [+step.toFixed(3), +up.toFixed(3), +(round * 57.3).toFixed(0)]; return (C.busy = step > 0.09 || round > 1.2);
}
export function gaitOf(THREE, X, name) {""")])
s=open(d+'/gait.mjs',encoding='utf-8').read(); i=s.index('export function clipOf'); s=s[:i]+"let _l = null;\n"+s[i:]; s=s.replace("const C = clipOf(THREE, X, name); if (!C || !X.leg) return false; if (C.busy !== undefined) return C.busy; C.busy = false;","const C = clipOf(THREE, X, name); if (!C || !X.leg) return false; if (C.busy !== undefined) return C.busy; C.busy = false; _l = _l || new THREE.Vector3();"); open(d+'/gait.mjs','w',encoding='utf-8').write(s)
ed('adopt.mjs',[("  if (all > 1e-3) { for (const k in how) how[k] /= all;","  if (X.steps) for (const k in W) if (W[k] > 0 && kindOf(k) === 'stand' && X.steps(k)) how.stand -= W[k];      // (a take with steps of its own: neither standing nor walking, its feet and its sway its own)\n  if (all > 1e-3) { for (const k in how) how[k] = Math.max(0, how[k]) / all;")])
ed('index.mjs',[("import { clipOf, gaitOf, tallOf, quick } from './gait.mjs';","import { clipOf, gaitOf, tallOf, quick, stepsItself } from './gait.mjs';"),
 ("X.fast = { test: (n) => o.fast ? o.fast.test(n) : quick(THREE, X, n) };","X.fast = { test: (n) => o.fast ? o.fast.test(n) : quick(THREE, X, n) }; if (!X.first) X.steps = (n) => !!X.leg && X.legOk && stepsItself(THREE, X, n);"),
 ("for (const n in X.acts) quick(THREE, X, n); }","for (const n in X.acts) quick(THREE, X, n); if (!X.first) { X.legOk = true; for (const n in X.acts) if (kindOf(n) === 'stand') stepsItself(THREE, X, n); } }")])
print('ed55')
