p='src/films/shots.mjs'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:130]); s=s.replace(a,b)
one("    return { kind: 'over', C, H, N, E, name: C.on, size,","    return { kind: 'over', C, H, N, E, near: as == null && !own && !said(C) ? { N, c: Ac.clone(), a: 0, b: 0 } : null, name: C.on, size,")
one("    const C = X.C, u = along(X, t), g = C.push ? lp(1, C.push, u) : 1; let x = X.x0, y = X.y0, z = X.z0;","    const C = X.C, u = along(X, t), g = C.push ? lp(1, C.push, u) : 1; let x = X.x0 + (X.ox || 0), y = X.y0, z = X.z0 + (X.oz || 0);")
one("  /* A FACE HELD WHERE ITS EYES SHOULD STAND","""  /* THE NEAR ONE STAYS AN EDGE: as he turns or shifts his weight the lens goes aside with him, by as much as keeps him where he stood in the picture, half a second late, as whoever carries it would; a third of a metre at the most, and never where its place is written */
  function besides(X, dt, whole) {
    const Z = X.near, e = eyesOf(Z.N), c = midOf(e, Z.N.tall), ex = X.E.x - X.x0, ez = X.E.z - X.z0, f = Math.hypot(ex, ez) || 1, ux = ex / f, uz = ez / f, n = (Z.c.x - X.x0) * ux + (Z.c.z - X.z0) * uz, d = ((c.x - Z.c.x) * -uz + (c.z - Z.c.z) * ux) * f / Math.max(0.3 * f, f - n), want = 0.34 * Math.tanh(d / 0.34), k = whole ? 1 : 1 - Math.exp(-Math.max(0, dt) / 0.3);
    Z.a += (want - Z.a) * k; Z.b = whole ? Z.a : Z.b + (Z.a - Z.b) * k; X.ox = -uz * Z.b; X.oz = ux * Z.b;
  }
  /* A FACE HELD WHERE ITS EYES SHOULD STAND""")
one("  function onEyes(X, t, dt, whole) {\n","  function onEyes(X, t, dt, whole) {\n    if (X.near) besides(X, dt, whole);\n")
open(p,'w',encoding='utf-8').write(s)
