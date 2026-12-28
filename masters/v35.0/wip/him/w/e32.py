import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("leaps = (p, q) => Math.hypot(q[0] - p[0], q[2] - p[2]) > 0.6;", "leaps = (p, q) => Math.hypot(q[0] - p[0], q[2] - p[2]) > 0.2;"),
 ("    if (d > N.cut[0] + N.cut[1] * Math.min(dt, 0.12) && !(m && m.x != null && m === S.m)) { whole(t, e, m); return; }",
  "    const anew = cuts !== null && cuts.some(c => c > S.t + 1e-6 && c <= t + 1e-6) && Math.hypot(dx, dz) > 0.1 + 3.4 * dt;      /* (a new picture, and the lens under it has gone on by a step: he is walking from its first frame, he does not set off in it) */\n    if ((anew || d > N.cut[0] + N.cut[1] * Math.min(dt, 0.12)) && !(m && m.x != null && m === S.m)) { whole(t, e, m); return; }"),
])
ed('src/faces/lids.mjs',[
 ("' * (' + GLINT.toFixed(5) + ' / glR)'", "' * (' + GLINT.toFixed(5) + ' / glR) * (' + GLINT.toFixed(5) + ' / glR)'"),
 ("it is then as wide as a pixel, and as much fainter)", "it is then as wide as a pixel, and as much fainter as it is larger, or the whole iris goes grey)"),
])
ed('masters/v32.0/parts/c_zzface.js',[("glint: () => 1, glintWide: true,", "glint: () => 1.3, glintWide: true,")])
ed('src/people/himself.mjs',[("glint: OWN.glint || (() => 1), glintWide: true,", "glint: OWN.glint || (() => 1.3), glintWide: true,")])
