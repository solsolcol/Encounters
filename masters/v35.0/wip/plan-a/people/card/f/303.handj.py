# handj.py <lab.json> <who>: the hands' second difference as it is and as laid, a film
import json,sys,math
J=json.load(open(sys.argv[1])); n=sys.argv[2]
for F in J['films']:
    R=[q for q in J['films'][F]['R'] if n in (q['raw'] or {}) and n in (q['laid'] or {}) and q['raw'][n].get('hands')]; o=[]
    for st in ('raw','laid'):
        w=[(0,0),(0,0)]; c=[0,0]
        for i in range(2,len(R)):
            if R[i]['lib'].get('seg')!=R[i-2]['lib'].get('seg') or R[i]['t']-R[i-2]['t']>0.08: continue
            for h in (0,1):
                a=[R[i-k][st][n]['hands'][h] for k in (0,1,2)]; z=1000*math.sqrt(sum((a[0][j]-2*a[1][j]+a[2][j])**2 for j in range(3))); c[h]+=z>46
                if z>w[h][0]: w[h]=(z,R[i]['t'])
        o.append('%s L %d (%.0f at %.1f) R %d (%.0f at %.1f)'%(st,c[0],*w[0],c[1],*w[1]))
    print(F,' | '.join(o))
