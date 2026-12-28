import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a)); s=s.replace(a,b)
rep("    const draw = (on) => {","    const draw = (on, only) => {")
rep("finally { R.renderBufferDirect = put; R.encSee = null; } const q = new Map(); q.set('the picture', read(null));","finally { R.renderBufferDirect = put; R.encSee = null; } if (only) return null; const q = new Map(); q.set('the picture', read(null));")
rep("    const a = draw(true), b = draw(false);","    draw(false, true); const a = draw(true), b = draw(false);      // (once unread: what the first drawing after a cut or a change of state lays for the next is laid)\n   ")
open(p,'w',encoding='utf-8').write(s)
