import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("    stands(s, box, x, y, z, r) { const p = [0.45, 0.65, 0.85, 1.05, 1.25].map(h => [x, y + h, z]); return Y.touch(s, box, (i) => p[i], 5, r) > 0; },\n",
  "    stands(s, box, x, y, z, r) { const D = Y.trisIn(s, box), p = new K.THREE.Vector3(), q = new K.THREE.Vector3(); let d = r; for (const h of [0.45, 0.65, 0.85, 1.05, 1.25]) { p.set(x, y + h, z); for (const t of D) { t.closestPointToPoint(p, q); d = Math.min(d, q.distanceTo(p)); } } return r - d; },\n"),
 ("stands(s, box, x, y, z, r): whether something drawn in it comes within r of that upright line, from knee to chest */", "stands(s, box, x, y, z, r): how far within r of that upright line, from knee to chest, something drawn in it comes; 0: nothing does */"),
])
edit('tools/filmcheck/page.js',[
 ("if (d < 0.17) { if (!GP || C.planted || GP.stands(s, SB, g.x, g.y, g.z, 0.17)) fault('wall', nm, t, (0.17 - d) * 100, 'cm into ' + at()); }",
  "if (d < 0.17) { if (!GP || C.planted) fault('wall', nm, t, (0.17 - d) * 100, 'cm into ' + at()); else { const a = GP.stands(s, SB, g.x, g.y, g.z, 0.17), w = INW.get(P); if (a > 0.005 && (!w || a > w[0] + 0.002 || (a > w[0] - 0.002 && d > w[2]))) INW.set(P, [a, at(), d]); } }"),
 ("if (!L.length) return; const SKIN = new Map();", "if (!L.length) return; const SKIN = new Map(), INW = new Map();"),
 ("          if (n >= 3) fault('skin', nm, t, n, 'points of the body inside ' + at()); } } } }", "          if (n >= 3) fault('skin', nm, t, n, 'points of the body inside ' + at()); } } }\n    for (const [P, w] of INW) fault('wall', NAMED(P), t, w[0] * 100, 'cm into ' + w[1]); }      // (two boxes may hold the one counter he leans in: told once, by what is drawn)"),
])
