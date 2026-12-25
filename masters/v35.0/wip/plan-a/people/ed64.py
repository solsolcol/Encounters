# ed64.py: who sits down or lies down out of a stand keeps the centimetres his hips were carried by for his feet, and gives them back by degrees (they were dropped in the picture he was half way down)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("if (cut || !F.seen || stands < 0.5) { F.seen = stands >= 0.5;","if (cut || !F.seen || stands < 0.5) { const H = F.H, rest = !cut && !FIRST && d > 0 && Math.abs(H[0]) + Math.abs(H[1]) + Math.abs(H[2]) > 3e-4; F.seen = stands >= 0.5;")
rep("F.sh = null; F.H.fill(0); F.HV.fill(0); F.gx = gx; F.gz = gz; F.ry = ry; F.om = 0; if (!F.seen) return; }",
    "F.sh = null; if (!rest) { F.H.fill(0); F.HV.fill(0); } F.gx = gx; F.gz = gz; F.ry = ry; F.om = 0; if (!F.seen) { if (!rest) return; for (let i = 0; i < 3; i++) { lead(H[i], F.HV[i], 0, 10, d); H[i] = O[0]; F.HV[i] = O[1]; } const par = X.hips.parent; X.hips.position.add(g.set(H[0], H[1], H[2]).applyQuaternion(turnOf(par, p).invert()).divideScalar(par.matrixWorld.getMaxScaleOnAxis() || 1)); X.hips.updateWorldMatrix(false, true); return true; } }")
open(p,'w',encoding='utf-8').write(s); print('ed64')
s=open(p,encoding='utf-8').read()
rep("forget(X) { if (X.feet) { X.feet.seen = false; X.feet.hurry = 0; }","forget(X) { if (X.feet) { X.feet.seen = false; X.feet.hurry = 0; X.feet.H.fill(0); X.feet.HV.fill(0); }")
rep("if (run > 0.62) { F.seen = false;","if (run > 0.62) { F.seen = false; F.H.fill(0); F.HV.fill(0);")
open(p,'w',encoding='utf-8').write(s); print('ed64 b')
