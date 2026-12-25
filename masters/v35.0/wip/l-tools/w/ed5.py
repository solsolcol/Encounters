import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/page.js',[
 ("const GP = C.from ? window.__play : null, nigh = GP && C.near ? (P) => { const g = P.group.position, l = GP.lens; return !l || Math.hypot(g.x - l[0], g.z - l[2]) < C.near; } : () => true;",
  "const GP = C.from ? window.__play : null, nigh = GP ? (P) => { if (!GP.shows(P)) return false; if (!C.near) return true; const g = P.group.position, l = GP.lens; return !l || Math.hypot(g.x - l[0], g.z - l[2]) < C.near; } : () => true;"),
 ("if (off > 1e-4) fault('left',", "if (off > 1e-4 && !(GP && GP.boom())) fault('left',"),
])
edit('tools/filmcheck/play.js',[
 ("    /* ---- for the tables */\n", """    /* whether anything of somebody is drawn at all: a piece of their body shown, on a layer this lens draws (a spirit stands on Spirit Vision's own, drawn only while that is open), not faded out */
    shows(P) { let c = SHN.get(P); if (!c) SHN.set(P, c = { L: null, k: 0, at: -1, v: false }); if (c.at === Y.n) return c.v; c.at = Y.n; if (!c.L || Y.n - c.k > 30) { c.L = []; c.k = Y.n; P.group.traverse(o => { if (o.isSkinnedMesh) c.L.push(o); }); if (!c.L.length) c.L = null; }
      let sight = 0; if (K.visionLayer != null) { const v = E().vision && E().vision(); if (v && v.r > 0.5) sight = 1 << K.visionLayer; } const mask = K.camera.layers.mask | sight; return (c.v = (c.L || []).some(m => { if (!(m.layers.mask & mask) || ![].concat(m.material).some(q => q && q.visible !== false && !(q.transparent && q.opacity < 0.08))) return false; for (let o = m; o; o = o.parent) if (!o.visible) return false; return true; })); },
    /* the fight's own camera stands behind him on a boom (the tag mode): no lens left off its mount */
    boom() { const t = E().tag && E().tag(); return !!(t && t.on); },
    /* ---- for the tables */\n"""),
 ("    async step() { if (!E().cine.active()) return null;", "    async step() { Y.n++; if (!E().cine.active()) return null;"),
 ("drawn: false, wait: false,", "n: 0, drawn: false, wait: false,"),
 ("let K = null, L = null; const MIX = new Map(), KEY = new WeakMap(), V3 = [];", "let K = null, L = null; const MIX = new Map(), KEY = new WeakMap(), SHN = new WeakMap();"),
 ("  });\n  void V3;\n}", "  });\n}"),
])
