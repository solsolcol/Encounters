# ed65.py: what a chapter lays on a joint after its takes (an arm's own correction, a head that looks at somebody) stays on it while more of the walk is given than the chapter has: it was dropped in the first picture of every fade out of a walk (both hands, ten centimetres)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("    for (const q of C.Q) { C.turn(q, ph, _r); if (S.mine && ww > 1e-3) {",
"""    /* (what a chapter lays on a joint after its takes, a correction of an arm or a head that looks at somebody, stays on it: the takes' own pose is worked out as the chapter mixes them, and what it has more than that is carried over) */
    let mate = null, wm = 0; if (more > 1e-3 || moreA > 1e-3) { for (const k in X.w) if (k !== n && X.w[k] > Math.max(0.01, wm)) { wm = X.w[k]; mate = k; } } const CM = mate && clipOf(THREE, X, mate), BM = CM && byBone(CM), tm = CM ? X.acts[mate].time : 0, km = CM ? wm / (wm + ww) : 0;
    for (const q of C.Q) { C.turn(q, ph, _r); if (CM) { const o = BM.get(q.b); _m1.fromArray(q.at.evaluate(t)); if (o) _m1.slerp(_m2.fromArray(o.at.evaluate(tm)), km); _m1.invert().multiply(q.b.quaternion); } if (S.mine && ww > 1e-3) {""")
rep("if (mq > 1e-3) q.b.quaternion.slerp(_r, mq);","if (mq > 1e-3) q.b.quaternion.slerp(CM ? _m2.copy(_r).multiply(_m1) : _r, mq);")
rep("  function paced(X, d, cut) {","  const _m1 = new THREE.Quaternion(), _m2 = new THREE.Quaternion();\n  function paced(X, d, cut) {")
open(p,'w',encoding='utf-8').write(s); print('ed65')
