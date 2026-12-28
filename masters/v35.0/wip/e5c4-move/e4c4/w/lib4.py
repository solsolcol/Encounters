import sys,os
W=os.path.dirname(os.path.abspath(__file__))+'/'
def rep(f,a,b,n=1):
    p=(W+'tree/masters/v27.0/assemble.py') if f=='assemble.py' else W+'tree/masters/v27.0/parts/'+f; s=open(p,encoding='utf-8').read(); c=s.count(a)
    if c!=n: raise SystemExit('%s: %d of %r'%(f,c,a[:120]))
    open(p,'w',encoding='utf-8').write(s.replace(a,b))
