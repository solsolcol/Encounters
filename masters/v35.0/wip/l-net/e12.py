import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("const pump = () => { if (free) frame(1000 / 60); raf(pump); };","/* (until Start is pressed the page draws, but no time passes in it: how long it took to open moves nothing) */\n  const pump = () => { if (free) frame(0); raf(pump); };")
rep("window.__gate(1e6); document.getElementById('startBtn').click();","window.__gate(1e6); window.__seed(1); document.getElementById('startBtn').click();")
open(p,'w',encoding='utf-8').write(s); print('ok')
