# netcmp.py <my net's words> <the tip alone's words>: what the net refuses of mine that it does not refuse of the tip alone
import re,sys
def rows(p):
    S=None; R=[]
    for l in open(p,encoding='utf-8',errors='replace'):
        m=re.match(r'^e5c3 · (.*?) · \d+ difference',l)
        if m: S=m[1]; continue
        if S and re.match(r'^    [a-z]+ ',l): R.append((S,re.sub(r'\s+',' ',l.strip())))
    return R
a,b=rows(sys.argv[1]),rows(sys.argv[2]); B=set(b); print(len(a),'mine',len(b),'the tip alone')
for s,l in a:
    if (s,l) not in B: print('  ONLY MINE',s,'|',l[:230])
A=set(a); g=[x for x in b if x not in A]; print(len(g),'of the tip that mine has not (allowed or gone):'); [print('    ',s,'|',l[:150]) for s,l in g[:12]]
