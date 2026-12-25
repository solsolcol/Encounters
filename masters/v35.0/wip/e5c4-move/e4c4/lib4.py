import sys
E='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/e4c4/'
def rep(f,a,b,n=1):
    p=E+'tree/parts/'+f; s=open(p,encoding='utf-8').read(); c=s.count(a)
    if c!=n: raise SystemExit('%s: %d of %r'%(f,c,a[:120]))
    open(p,'w',encoding='utf-8').write(s.replace(a,b))
