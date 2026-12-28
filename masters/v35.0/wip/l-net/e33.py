import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("R.render = on ? (s, c) => { s.updateMatrixWorld(); if (c && !c.parent) c.updateMatrixWorld(); } : real; };","R.render = on ? (s, c) => { s.updateMatrixWorld(); if (c && !c.parent) c.updateMatrixWorld(); } : real; if (!on) shade(); };\n  /* (a desktop's shadows are drawn again only every few frames, and a frame that was not painted had let its turn go by: each frame that is painted draws them) */\n  const shade = () => { const R = window.__enc && window.__enc.renderer; if (R && R.shadowMap.enabled) R.shadowMap.needsUpdate = true; };")
rep("if (k === n - 5) dry(false);","if (k === n - 5) dry(false); if (k > n - 5) shade();")
rep("window.__shot = () => { frame(1000 / 60);","window.__shot = () => { shade(); frame(1000 / 60);")
open(p,'w',encoding='utf-8').write(s); print('ok')
