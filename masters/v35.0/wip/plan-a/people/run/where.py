# where.py <lab out> <film> <who>: where in the film the feet still slide as drawn, a second a line, with what was going on
import json,sys,math
J=json.load(open(sys.argv[1])); D=J['ms']/1000; R=J['films'][sys.argv[2]]['R']; n=sys.argv[3]; B={}
Q=[(r['laid'] or {}).get(n) for r in R]; W=[(r['raw'] or {}).get(n) for r in R]; ys=sorted(q['leg'][s][0][1] for q in Q if q for s in (0,1)); fl=ys[len(ys)//20]
for i in range(1,len(R)):
    a,b=Q[i-1],Q[i]
    if not a or not b or not W[i-1] or not W[i]: continue
    t=int(R[i]['t']); w=R[i]['lib']['who'][n]; e=B.setdefault(t,[0,0,{},'',0,0])
    for s in (0,1):
        for k,(p,q) in enumerate(((a['leg'][s][0],b['leg'][s][0]),(W[i-1]['leg'][s][0],W[i]['leg'][s][0]))):
            if p[1]<fl+0.02 and q[1]<fl+0.02: e[k]+=math.hypot(q[0]-p[0],q[2]-p[2])*100
    st=''.join(('D' if f[0] else ('o' if f[1] else 'u')) for f in (w['feet'] or [])); e[2][st]=e[2].get(st,0)+1; e[3]=w['cur']; e[4]=max(e[4],w['speed']); e[5]=max(e[5],w['hip'])
for t in sorted(B): e=B[t]; print('%4d s drawn %5.1f cm  was %5.1f  %-34s speed %.2f hip %.3f %s'%(t,e[0],e[1],e[3],e[4],e[5],e[2]))
