cd /root/pla/run; . ../env.sh; cat > stride.py <<'E'
# stride.py <lab.json> [film:who ...]: every walk of everybody, as it is and as laid: how far it goes, steps a second, a step's length (parts of their height too), and how far the foot that is down slides a step
import json,sys,math
J=json.load(open(sys.argv[1])); W=sys.argv[2:]; FH=lambda L:[x[0] for x in L]      # toe places
def walks(R,n):
    out=[]; cur=None
    for i,q in enumerate(R):
        w=q['lib']['who'].get(n) if n in (q['raw'] or {}) and n in (q['laid'] or {}) else None; ok=bool(w) and w['how']['walk']>0.97 and w.get('inView') and i>0 and n in (R[i-1]['raw'] or {}) and R[i-1]['lib'].get('seg')==q['lib'].get('seg')
        if ok and cur is None: cur=i
        if not ok and cur is not None:
            if i-cur>36: out.append((cur,i))
            cur=None
    if cur is not None and len(R)-cur>36: out.append((cur,len(R)))
    return out
def meas(R,n,a,b,st):
    P=[R[i][st][n] for i in range(a,b)]; T=[R[i]['t'] for i in range(a,b)]; dur=T[-1]-T[0]; way=sum(math.hypot(P[i]['g'][0]-P[i-1]['g'][0],P[i]['g'][2]-P[i-1]['g'][2]) for i in range(1,len(P))); 
    # steps: how often the two toes pass each other along the way they go
    s=[]; 
    for i in range(1,len(P)):
        dx,dz=P[i]['hips'][0]-P[i-1]['hips'][0],P[i]['hips'][2]-P[i-1]['hips'][2]; k=math.hypot(dx,dz)
        if k<1e-4: s.append(s[-1] if s else 0); continue
        L=FH(P[i]['leg']); s.append(((L[0][0]-L[1][0])*dx+(L[0][2]-L[1][2])*dz)/k)
    cr=[i for i in range(1,len(s)) if s[i-1]*s[i]<0]; steps=(len(cr)-1)/((cr[-1]-cr[0])/30) if len(cr)>2 else 0; top=[max(abs(v) for v in s[cr[j]:cr[j+1]]) for j in range(len(cr)-1)]; far=sum(top)/len(top) if top else 0
    # the slide of the lower toe, a step
    sl=0
    for i in range(1,len(P)):
        A,B=FH(P[i]['leg']),FH(P[i-1]['leg']); j=0 if A[0][1]<A[1][1] else 1; sl+=math.hypot(A[j][0]-B[j][0],A[j][2]-B[j][2])
    return way/dur if dur else 0,steps,far,100*sl/max(1,len(cr)),dur
for f in J['films']:
    R=J['films'][f]['R']; N=set(k for q in R for k in (q['raw'] or {}))
    for n in sorted(N):
        if W and '%s:%s'%(f,n) not in W and n not in W: continue
        for a,b in walks(R,n):
            x,y=meas(R,n,a,b,'raw'),meas(R,n,a,b,'laid'); q=R[(a+b)//2]['lib']['who'][n]; tall=max(R[i]['raw'][n]['head'][1] for i in range(a,b))-min(FH(R[a]['raw'][n]['leg'])[0][1],FH(R[a]['raw'][n]['leg'])[1][1])+0.18; flag='LOST' if y[2]<x[2]*0.93 or y[1]>x[1]*1.08 else ''
            print('%-6s %-8s %6.1f-%6.1f %.2f m/s | as it is %.2f a s, %.2f m (%.2f H), slides %3.0f cm | laid %.2f a s, %.2f m (%.2f H), slides %3.0f cm %s | %s fits %s rate %.2f pace %s'%(f,n,R[a]['t'],R[b-1]['t'],x[0],x[1],x[2],x[2]/tall,x[3],y[1],y[2],y[2]/tall,y[3],flag,q.get('cur','')[:14],(q.get('fits') or [None])[0],q.get('rate',0),{k[:12]:v[2] for k,v in (q.get('gait') or {}).items()}))
E
timeout 40 python3 stride.py ../out/ne2.json | cut -c1-330