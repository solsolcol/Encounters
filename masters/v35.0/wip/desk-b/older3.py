# A BODY'S OWN PLACE TURNED ROUND ONCE, NOT ONCE A POINT (25 Dec 2026, the older chapters' wait): a person's skin read point by point to seat him and to lay his hands asked the library for the same matrix, walked up through its parents and turned round, at every point of a hundred thousand.
# The three loops of the seven chapters that dress people so; the very same matrix, so the very same numbers. python3 -I older3.py <tree/>
import sys, re
R = sys.argv[1]
rd = lambda p: open(R + p, encoding='utf-8').read()
def wr(p, s): open(R + p, 'w', encoding='utf-8').write(s)
ONCE = "P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();"
WHY = "      // (25 Dec 2026: his own place turned round once, not once a point: the same each time)"
E = [("          const ys = [], feet = [];\n          for (const q of skins) {", "          const ys = [], feet = []; " + ONCE + WHY + "\n          for (const q of skins) {"),
     ("else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld); P.group.worldToLocal(_pv); ys.push(_pv.y);", "else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);"),
     ("      const under = [], feet = { Left: [], Right: [] };\n", "      const under = [], feet = { Left: [], Right: [] }; " + ONCE + "\n"),
     ("< 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);\n          if (w.U >= 0.5)", "< 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);\n          if (w.U >= 0.5)"),
     ("LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity;\n", "LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity; " + ONCE + "\n"),
     ("          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);\n          { const k = vk(", "          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);\n          { const k = vk(")]
OUT = {'v26.0': 'src/chapters/e4/e4c3.js', 'v27.0': 'src/chapters/e4/e4c4.js', 'v28.0': 'src/chapters/e4/e4c5.js', 'v29.0': 'src/chapters/e5/e5c1.js', 'v30.0': 'src/chapters/e5/e5c2.js', 'v31.0': 'src/chapters/e5/e5c3.js', 'v32.0': 'src/chapters/e5/e5c4.js'}
for v, out in OUT.items():
    t = rd(out)
    for a, b in E: assert t.count(a) == 1, (v, t.count(a), a[:110])
    assert 'gInv' not in t, v
    if v == 'v26.0':
        p = 'masters/v26.0/parts/c_cast.js'; s = rd(p)
        for a, b in E: assert s.count(a) == 1, (p, s.count(a), a[:110]); s = s.replace(a, b)
        wr(p, s); print(p); continue
    p = 'masters/%s/assemble.py' % v; s = rd(p); assert s.count('\nEDITS = [\n') == 1, v; Q = chr(34) * 3
    # (a pair whose words stand in a part of the chapter's own is mended there, the others among the edits laid over what it takes from the chapter before)
    import glob, os
    own = {}
    for q in sorted(glob.glob(R + 'masters/%s/parts/*.js' % v)):
        w = open(q, encoding='utf-8').read()
        for i, (a, b) in enumerate(E):
            if a in w: own[i] = q
    for i, q in own.items():
        w = open(q, encoding='utf-8').read(); assert w.count(E[i][0]) == 1; open(q, 'w', encoding='utf-8').write(w.replace(*E[i])); print(q[len(R):], 'pair', i)
    rows = ''.join("    (r%s%s%s, r%s%s%s),\n" % (Q, a, Q, Q, b, Q) for i, (a, b) in enumerate(E) if i not in own)
    if rows: s = s.replace('\nEDITS = [\n', "\nEDITS = [\n    # (25 Dec 2026, the older chapters' wait) A BODY'S OWN PLACE TURNED ROUND ONCE, NOT ONCE A POINT, where a person's skin is read to seat him and to lay his hands: the very same matrix, so the very same numbers\n" + rows); wr(p, s); print(p, len(E) - len(own), 'pairs')
