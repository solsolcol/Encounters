import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("let off = 0, held0 = false, soft = false;","let gt = vt, held0 = false, soft = false;")
rep("performance.now = () => vt - off;","performance.now = () => gt;")
rep("vt += dt; if (held0) off += dt; soft = false;","vt += dt; if (!held0) gt += dt; soft = false;")
rep("try { f(vt - off); }","try { f(gt); }")
rep("for (const o of T.values()) o.due += d; vt = t; } for (const o of T.values()) if (o.real)","for (const o of T.values()) o.due += d; vt = gt = t; } for (const o of T.values()) if (o.real)")
rep("window.__at = (t) => { t += off; const d = t - vt; for (const o of T.values()) o.due += d; vt = t; };","window.__at = (t) => { const d = t - vt; for (const o of T.values()) o.due += d; vt = gt = t; };")
open(p,'w',encoding='utf-8').write(s); print('ok')
