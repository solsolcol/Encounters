# THE BOY LOOKS UP AT IT (28 Dec 2026): in the turn and in ending A nobody had lifted his head: from above one saw his hair, from in front a boy who looks at the ground
import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('c_yfilm.js',[
 ("      standF(cast.ryan, TURNAT.ryan.x, TURNAT.ryan.z, TURNAT.ryan.ry, t);\n    }","      standF(cast.ryan, TURNAT.ryan.x, TURNAT.ryan.z, TURNAT.ryan.ry, t);\n      boyUp(1, 0.9 + 0.1 * smo(c01(t / 16)));\n    }\n    /* (28 Dec 2026, MAIN and five strangers: HIS FACE IS LIFTED TO IT, as in endings B, C and D it was already: from above one saw his hair, and from in front a boy who looked at the ground before him. `k`: how far; all through the film a finger's breadth more) */\n    function boyUp(k, more = 1) { const P = cast.ryan; if (P && P.ready && k > 0.002) lookNow(P, crownPt(), k * more, 0.95, 0); }"),
 ("        standF(P, R.x, R.z, ry, t); return;\n      }","        standF(P, R.x, R.z, ry, t); boyUp(T.zv54A2 != null ? 1 - smo(c01((t - T.zv54A2 - 0.45) / 1.0)) : 1); return;      // (his face up at it, until he is told: \"Ryan. Look at me.\")\n      }"),
])
edit('c_zzface.js',[
 ("s = Math.max(-0.9, Math.min(0, _a54.y + 0.12));","s = _a54.y > 0 ? Math.min(0.9, Math.max(0, (_a54.y - 0.12) * 1.1)) : Math.max(-0.9, Math.min(0, _a54.y + 0.12));      /* (DIR: and with a face lifted to the branch the eyes go up too: they had looked at the road from under half shut lids) */"),
 ("const AWAKE54 = { open: { ryan: [['ry54o2', -0.6, 1.8]] }, turn:","const AWAKE54 = { open: { ryan: [['ry54o2', -0.6, 1.8]] }, fence: { ryan: [['bn54f1', 3.9, 6.7]] }, turn:"),
])
p=T+'z_shots.js'; s=open(p,encoding='utf-8').read(); i=s.index("turn: (T) => ["); j=s.index("{ t: 0,",i); k=s.index("\n",j); print(s[j:k][:200])
s=s[:j]+"{ t: 0, wide: [10.05, 0.28, -22.3], at: [[12.21, -0.77, -12.54], [11.79, -0.16, -12.45]], fov: [36, 24], hand: 0, focus: 'zavier', soft: 0.7, why: 'WHERE IT IS: a torch on the ground, still burning, and two feet that do not go to it; and up the path, in the light, small, the man who has stopped, and behind him one after another the others' },"+s[k:]
a="fov: [44, 28], key: Object.assign({}, HOMELAMP, { far: 9, wide: 50, k: 1.6 }), focus: 'zavier',"; assert s.count(a)==1; s=s.replace(a,"fov: [44, 28], key: Object.assign({}, HOMELAMP, { far: 22, wide: 50 }), focus: 'zavier',")
os.remove(p); open(p,'w',encoding='utf-8').write(s)
edit('a_head.js',[("hemi: [0x9098b0, 0x24231f, 0.80], key: [0x9aa4c4, 0.50, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.36] });","hemi: [0x9098b0, 0x2a2923, 1.04], key: [0x9aa4c4, 0.66, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.46] });")])
