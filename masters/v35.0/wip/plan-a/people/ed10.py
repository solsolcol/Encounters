import os,sys
D=sys.argv[1]+'/'
f='rock.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
import re
s=s.replace("SHARE = 0.3, WAY","SHARE = 0.2, WAY")
ed("SHARE = 0.2, WAY = 0.032, TIP = 2.4 * D2R,","SHARE = 0.2, ROUND = 0.4, WAY = 0.032, TIP = 2.4 * D2R, IDLE = /idle|breath|wait|pocket|stand(?!_and)/i, ACTS = /talk|chat|gest|listen|expl|point|look|wave|phone|sing|pray|wai|bow|cry|laugh|tremb|scare/i,")
ed("  /* how far a take's joint is tipped about the body's own forward line, from the middle of the take */\n  const tipped = (C, q, t, ax) => { C.still(q, a); b.fromArray(q.at.evaluate(t)); a.invert().multiply(b); if (a.w < 0) a.set(-a.x, -a.y, -a.z, -a.w); return 2 * Math.atan2(a.x * ax.x + a.y * ax.y + a.z * ax.z, a.w); };",
   "  /* how far a take has a joint from the middle of its own swing, as a turn about one line (in the joint's own frame) */\n  const away = (C, q, t) => { C.still(q, a); b.fromArray(q.at.evaluate(t)); a.invert().multiply(b); const g = a.w < 0 ? -1 : 1, l = Math.hypot(a.x, a.y, a.z), k = l > 1e-7 ? g * 2 * Math.atan2(l, g * a.w) / l : g * 2; return v2.set(a.x * k, a.y * k, a.z * k); };\n  const turnBy = (o, r) => { const l = r.length(); if (l > 1e-6) o.quaternion.multiply(r1.setFromAxisAngle(v2.copy(r).divideScalar(l), l)); };")
ed("side = V(), v = V(), a = Q()","side = V(), v = V(), v2 = V(), v3 = V(), a = Q()")
ed("({ ...e, ax: V(), tip: 0, trunk: i <= X.spine.length }));","({ ...e, ax: V(), up: V(), rv: V(), trunk: i <= X.spine.length })); if (S.arms === undefined) S.arms = X.arm ? X.arm.flatMap(A => [A.col, A.up, A.fore, A.hand]).filter(Boolean).map(b => ({ b, rv: V() })) : [];")
ed("if (e.trunk) { e.ax.copy(fwd).applyQuaternion(r1.copy(w).invert()); e.tip = 0; } }); hd.copy(w);","if (e.trunk) { e.ax.copy(fwd).applyQuaternion(r1.copy(w).invert()); e.up.set(0, 1, 0).applyQuaternion(r1); e.rv.set(0, 0, 0); } }); hd.copy(w); for (const e of S.arms) e.rv.set(0, 0, 0);")
ed("for (const e of S.B) { const q = e.trunk && by.get(e.b); if (q) e.tip += ww * tipped(C, q, t, e.ax); }",
   "const idle = IDLE.test(n) && !ACTS.test(n); for (const e of S.B) { const q = e.trunk && by.get(e.b); if (!q) continue; const r = away(C, q, t); e.rv.addScaledVector(e.ax, -ww * (1 - share) * r.dot(e.ax)); if (idle) e.rv.addScaledVector(e.up, -ww * (1 - ROUND) * r.dot(e.up)); } if (idle) for (const e of S.arms) { const q = by.get(e.b); if (q) e.rv.addScaledVector(away(C, q, t), -ww * (1 - ROUND)); }")
ed("if (e.trunk) { r1.setFromAxisAngle(e.ax, K * (-(1 - share) * e.tip + (i ? -1.2 * tip / n : tip))); e.b.quaternion.multiply(r1); } if (i) w.multiply(e.b.quaternion); else w.multiply(r1); });",
   "if (!i) a.copy(e.b.quaternion).invert(); if (e.trunk) turnBy(e.b, v3.copy(e.rv).addScaledVector(e.ax, i ? -1.2 * tip / n : tip).multiplyScalar(K)); if (i) w.multiply(e.b.quaternion); else w.multiply(a.multiply(e.b.quaternion)); }); for (const e of S.arms) turnBy(e.b, e.rv.multiplyScalar(K));")
ed("   WHAT IS LAID (`rock: true`, or how much of the take's own rocking is let through, 0.3): of every standing take the slow going from side to side, of the hips and of the trunk over them, is taken down to that share; what else the take does (the breath, a turn of the chest, the arms) is as it was.",
   "   WHAT IS LAID (`rock: true`, or how much of the take's own rocking is let through, 0.2: the hips then go 1.3 cm in ten seconds and the head 2.8): of every standing take the slow going from side to side, of the hips and of the trunk over them, is taken down to that share. Of a take that only stands (an idle, no talk and no gesture in it) the slow turning of the\n   chest and the arms that swing to it come down to two fifths with it: an arm that swung to a rocking which is no longer there waves by itself. The breath, and everything somebody does with their hands as they talk, is as it was.")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('ten')
