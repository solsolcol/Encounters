import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("    placed(root, hips) { const TH = K.THREE,", "    placed(root, hips, tl, tr) { const TH = K.THREE, a = new TH.Vector3(), b = new TH.Vector3(),"),
 ("rotation: { get y() { root.updateWorldMatrix(true, false); root.getWorldQuaternion(q);",
  "rotation: { get y() { root.updateWorldMatrix(true, false);\n        /* (which way somebody FACES: across the tops of their thighs, for a take may turn a body on its own and hand it over to its group afterwards: the tang-ki's `turn` in chapter 5; lying, or their thighs unknown, by the group) */\n        if (tl && tr) { tl.updateWorldMatrix(true, false); tr.updateWorldMatrix(true, false); a.setFromMatrixPosition(tl.matrixWorld).sub(b.setFromMatrixPosition(tr.matrixWorld)); if (Math.hypot(a.x, a.z) > 0.6 * a.length()) return Math.atan2(-a.z, a.x); } root.getWorldQuaternion(q);"),
 ("head = find(/head$/i), group = Y.placed(root, hips);", "head = find(/head$/i), group = Y.placed(root, hips, find(/left_?upleg$/i), find(/right_?upleg$/i));"),
])
