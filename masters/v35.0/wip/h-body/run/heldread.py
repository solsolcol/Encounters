# heldread.py <out.json> : in which shots her hands are held, film by film
import json,sys
D=json.load(open(sys.argv[1]))['bodies']
for f,d in D.items():
    R=(d['who'] or {}).get('p55cheryl') or []; seg={}; 
    for r in R:
        k=next((x for x in r if isinstance(x,list) and len(x)==5 and x[0] in (0,1) and x[3] in (0,1)),None)
        if k is None: continue
        q=seg.setdefault(r[1],[r[0],r[0],0,0,9.0]); q[1]=r[0]; q[2]+=1; q[3]+=k[2]>0.5; q[4]=min(q[4],k[4])
    L=['%.1f to %.1f (%d%%)'%(a,b,100*h/n) for s,(a,b,n,h,m) in sorted(seg.items(),key=lambda x:x[1][0]) if h>0.15*n]; tot=sum(q[2] for q in seg.values()); hh=sum(q[3] for q in seg.values())
    print(f.ljust(9),'held %d%% of her time;'%(100*hh/max(1,tot)),'shots',len(seg),'| held in:',', '.join(L))

    N=['%.1f to %.1f: %.2f%s'%(a,b,m,'' if h>0.15*n else ' (hers at her sides)') for s,(a,b,n,h,m) in sorted(seg.items(),key=lambda x:x[1][0]) if m<1.6]
    if N: print('          another hand near hers, in heads:',', '.join(N))
