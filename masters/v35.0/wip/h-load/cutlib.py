# a file is written as a NEW file and put in its place: a tree made by hard links (cp -al) shares its old ones with every other tree
import os,sys
R=sys.argv[1].rstrip('/')+'/'
def get(p): return open(R+p,encoding='utf-8').read()
def put(p,s): t=R+p+'.cut'; open(t,'w',encoding='utf-8').write(s); os.replace(t,R+p)
def rep(s,a,b,n=1):
    c=s.count(a)
    if c!=n: raise SystemExit('found %d times, not %d: %r'%(c,n,a[:140]))
    return s.replace(a,b)
# (a switch more in the engine's one table of them, whatever others stand there)
def opt(s,*names):
    i=s.index('\nconst OPT = {')+1; j=s.index('\n',i); l=s[i:j]
    if not l.endswith(' };'): raise SystemExit('OPT is not one line')
    for n in names:
        if (n+':') in l: raise SystemExit('OPT has '+n)
        l=l[:-3]+', '+n+': true };'
    return s[:i]+l+s[j:]
