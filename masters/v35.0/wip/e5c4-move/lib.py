import sys
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/'
def rep(f,a,b):
    p=D+'tree/parts/'+f; s=open(p,encoding='utf-8').read(); n=s.count(a)
    if n!=1: raise SystemExit('%s: %d of %r'%(f,n,a[:110]))
    open(p,'w',encoding='utf-8').write(s.replace(a,b))
