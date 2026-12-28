import sys
p='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/tree/masters/v31.0/parts/b_worlds_street.js'; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
put("      wokenWindows(q, P, U, px, py, zb, FACE53);\n    }\n","""      wokenWindows(q, P, U, px, py, zb, FACE53); curtains508(px, py, zb);
    }
    /* 508'S WINDOW WITH ITS LAMP OUT (a long lens on it from across the road, and its light goes out: until now the gap between the curtains went on glowing over a dead lamp): the same two curtains out of the same picture, hanging in the dark, nothing between them but black, the window's frame before them */
    function curtains508(px, py, zb) {
      const m = facadeMat('w53fhotel', { k: 0.7 }); m.vertexColors = true; faceHook(m, 0.7, 'w53fhotel'); const P = [], U = [], C = [], I = [];
      const pc = (a, w0, b, w1, z, k, at = a, bt = b) => { const n = P.length / 3; for (const [u, w] of [[a, w1], [b, w1], [bt, w0], [at, w0]]) { P.push(px(u), py(w), zb + z); U.push(u / 1360, w / 2048); C.push(k[0], k[1], k[2]); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); };      /* (its foot from a to b, its head from `at` to `bt`: a curtain hangs a little aslant) */
      pc(750, 564, 977, 741, 0.0030, [0.012, 0.012, 0.012]); pc(751, 565, 852, 740, 0.0042, [0.30, 0.31, 0.38], 751, 845.5); pc(883.5, 565, 976, 740, 0.0050, [0.17, 0.155, 0.24], 887.5, 976);
      for (const r of [[743, 556, 752.5, 750], [973.5, 556, 982, 750], [743, 556, 982, 566.5], [743, 738.5, 982, 750], [858, 560, 867.5, 746]]) pc(...r, 0.0075, [0.95, 0.95, 0.95]);
      const g = new THREE.BufferGeometry(); owned.push(g); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); const q = new THREE.Mesh(g, m); q.name = "508's window in the dark"; q.visible = false; gL.add(q); WIN508.dark = q;
    }
""")
put("const k = c01(lightK('w508')); m.color.setScalar(0.7 * (0.085 + 0.915 * k)); m.visible = !!m.map; }      /* (its lamp out, the same curtains hang there in the dark) */","const k = c01(lightK('w508')), on = k > 0.02; m.color.setScalar(0.7 * k); m.visible = !!m.map && on; if (WIN508.dark) WIN508.dark.visible = !on; }      /* (its lamp out, the same curtains hang there in the dark: curtains508) */")
open(p,'w',encoding='utf-8').write(s)
