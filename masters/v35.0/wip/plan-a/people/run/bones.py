# bones.py <lab out> <film> <who> <t0> <t1> [n]: the bones that turn most from one frame to the next, as the chapter has them and as drawn, in degrees a frame
import json,sys,math
J=json.load(open(sys.argv[1])); R=J['films'][sys.argv[2]]['R']; n=sys.argv[3]; t0,t1=float(sys.argv[4]),float(sys.argv[5]); k=int(sys.argv[6]) if len(sys.argv)>6 else 3; names=J.get('names',{}).get(n,[])
def ang(u,w):
    c=min(sum(u[i]*w[i] for i in (0,1,2))/((math.hypot(*u[:3])*math.hypot(*w[:3])) or 1),sum(u[i]*w[i] for i in (3,4,5))/((math.hypot(*u[3:])*math.hypot(*w[3:])) or 1)); return math.degrees(math.acos(max(-1,min(1,c))))
for a,b in zip(R,R[1:]):
    if not t0<=b['t']<=t1: continue
    o=[]
    for st in ('raw','laid'):
        p,q=(a[st] or {}).get(n),(b[st] or {}).get(n)
        if not p or not q: o.append('-'); continue
        L=sorted(((ang(u,w),i) for i,(u,w) in enumerate(zip(p['q'],q['q']))),reverse=True)[:k]; o.append(' '.join('%s %.0f'%((names[i] if i<len(names) else i),x) for x,i in L))
    print('%7.2f  raw %-60s drawn %s'%(b['t'],o[0],o[1]))
