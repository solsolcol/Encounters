# bark.py : the corners that are bark, as run lengths (leaf first, turn about), five bits a letter; printed as the table the part holds
import numpy as np
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'; A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-'
def enc(l):
    l=l.astype(int); e=np.flatnonzero(np.diff(l))+1; b=np.r_[0,e,len(l)]; r=list(np.diff(b)); 
    if l[0]==0: r=[0]+r
    s=''
    for v in r:
        v=int(v); q=[v&31]; v>>=5
        while v: q.append(v&31); v>>=5
        for k,x in enumerate(reversed(q)): s+=A[x+(32 if k<len(q)-1 else 0)]
    return s
def dec(s,n):
    o=np.zeros(n,bool); i=0; on=True; v=0
    for c in s:
        k=A.index(c); v=v*32+(k&31)
        if k<32:
            if on: o[i:i+v]=True
            i+=v; on=not on; v=0
    assert i==n,(i,n); return o
out=[]
for k in ('w54rain','w54rainhd','w54rainfar','w54ang','w54anghd','w54angfar'):
    l=np.load(D+k+'-leaf.npy'); s=enc(l); assert (dec(s,len(l))==l).all(); out.append(f"{len(l)}: '{s}'"); print(k,len(l),len(s))
open(D+'bark54.txt','w').write('{ '+',\n      '.join(out)+' }'); print(sum(map(len,out)))
