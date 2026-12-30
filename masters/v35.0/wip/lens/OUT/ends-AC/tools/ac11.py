import os
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:150]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
ed(S+'z_shots_ac.js',[
 ("eye: [[300.72, 1.16, 3.14], [300.80, 1.16, 3.12]], size: [0.29, 0.35]","eye: [[301.10, 1.22, 2.98], [301.22, 1.22, 2.96]], size: [0.29, 0.35]"),
 ("eye: [[300.74, 0.79, 3.98], [300.84, 0.80, 4.0]], size: [0.27, 0.32]","eye: [[301.08, 0.78, 3.94], [301.20, 0.79, 3.96]], size: [0.27, 0.32]"),
 ("LISTEN, { eye: [[300.66, 0.92, 3.10], [300.74, 0.92, 3.08]] })","LISTEN, { eye: [[301.05, 0.82, 3.00], [301.17, 0.82, 2.98]] })"),
 ("PANE = [298.65, 1.4, -0.9];","PANE = [298.9, 1.4, -0.30];"),
 ("{ t: T.ry54A6 - 0.15, wide: PANE, at: [[300.02, 1.2, 3.0], [299.85, 1.2, 3.0]], fov: [48, 28]","{ t: T.ry54A6 - 0.15, wide: PANE, at: [[300.12, 1.2, 3.0], [299.94, 1.2, 3.0]], fov: [53, 31]"),
 ("{ t: T.zv54A20 + 1.55, wide: PANE, at: [[300.02, 1.2, 3.0], [299.85, 1.2, 3.0]], fov: [48, 28]","{ t: T.zv54A20 + 1.55, wide: PANE, at: [[300.12, 1.2, 3.0], [299.94, 1.2, 3.0]], fov: [53, 31]"),
 ("{ t: T.zv54A13 + 5.6, wide: PANE, at: [[300.02, 1.2, 3.0], [299.85, 0.98, 3.0]], fov: [48, 29]","{ t: T.zv54A13 + 5.6, wide: PANE, at: [[300.12, 1.2, 3.0], [299.94, 0.98, 3.0]], fov: [53, 32]"),
 ("at: [[-0.90, 1.33, 82.33], [-0.93, 1.34, 82.25]]","at: [[-0.90, 1.33, 82.33], [-0.93, 1.34, 82.12]]"),
])
ed(S+'c_yhome.js',[("      const H = himHead(); if (k === 'C') boyAC(T, t); if (k === 'A') playsA(T, t);","      const H = hisFaceAC(k, T, t) || himHead(); if (k === 'C') boyAC(T, t); if (k === 'A') playsA(T, t);")])
ed(S+'c_yzac.js',[("    const RAILA = {","    /* (whoever looks at him looks where he stands: a picture that leaves him out had them look at the film's own eye, half a room away) */\n    const hisFaceAC = (k, T, t) => (k === 'A' ? (t >= T.later && t < T.zv54A13 ? [HX - 3.40, 1.74, -0.42] : t >= T.balcony + 2.86 && t < T.later ? [RAILA.x, 1.74, RAILA.z] : null) : null);\n    const RAILA = {")])
