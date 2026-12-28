# rowcmp.py <today.txt> <new.txt> [who regex] : per film, person and kind: pictures counted (x) and the worst, today against new; the camera's `still` and `lens` rows aside
import re,sys
from collections import defaultdict
def rd(p):
    R=defaultdict(lambda:[0,0.0,[]]); film=''
    for l in open(p,encoding='utf8'):
        m=re.match(r'\s{6,}(\S+)\s+(known|NEW|meant)\s+(\w+)\s+(.+?)\s{2,}(\d+\.\d+) to (\d+\.\d+)\s+x(\d+)\s+worst (\S+)\s*(.*)',l) or re.match(r'\s{6,}(\S+)\s+(known|NEW|meant)\s+(\w+)\s+(.+?)(\d+\.\d+) to (\d+\.\d+)\s+x(\d+)\s+worst (\S+)\s*(.*)',l)
        if not m: continue
        f,st,k,who,a,b,x,w,note=m.groups()
        if k in ('still','lens') : continue
        part=(note.split()[0] if k=='snap' and note else ('turn' if 'degrees' in note else k)) if k=='snap' else k
        if 'degrees its head' in note: part='head turned'
        q=R[(f,who.strip(),k,part)]; q[0]+=int(x); q[1]=max(q[1],float(w)); q[2].append(f'{a}{"*" if st=="NEW" else ""}')
    return R
A,B=rd(sys.argv[1]),rd(sys.argv[2]); W=re.compile(sys.argv[3] if len(sys.argv)>3 else '.')
S=defaultdict(lambda:[0,0])
for k in A: S[k[1]][0]+=A[k][0]
for k in B: S[k[1]][1]+=B[k][0]
print('pictures wrong, all kinds:', ' · '.join(f'{w} {a} > {b}' for w,(a,b) in sorted(S.items(),key=lambda q:-q[1][0]) if W.search(w)))
for k in sorted(set(A)|set(B)):
    if not W.search(k[1]): continue
    a,b=A.get(k,[0,0,[]]),B.get(k,[0,0,[]]); new=any('*' in t for t in b[2])
    if b[0]>a[0] or b[1]>a[1]*1.02 or new: print(f'  {k[0]:7s}{k[1]:14s}{k[2]:6s}{k[3]:12s} today x{a[0]:<4d} worst {a[1]:<8.1f} new x{b[0]:<4d} worst {b[1]:<8.1f} at {" ".join(b[2][:5])}{"" if not a[2] else "   (today at "+" ".join(a[2][:4])+")"}')
