# hands.py <lab.json> <film> <who> <from> <to>: how far each hand goes across, in the world and against the hips, as it was and as drawn (cm)
import json,sys,math
J=json.load(open(sys.argv[1])); R=[q for q in J['films'][sys.argv[2]]['R'] if float(sys.argv[4])<=q['t']<=float(sys.argv[5])]; n=sys.argv[3]
for st in ('raw','laid'):
    y=R[0]['raw'][n]['g'][3]; ax=(math.cos(y),-math.sin(y)); fx=(math.sin(y),math.cos(y)); P=lambda p,a:p[0]*a[0]+p[2]*a[1]
    o=[]
    for k in (0,1):
        w=[P(q[st][n]['hands'][k],ax) for q in R]; r=[P(q[st][n]['hands'][k],ax)-P(q[st][n]['hips'],ax) for q in R]; f=[P(q[st][n]['hands'][k],fx) for q in R]; o.append('hand%d across %.1f, against the hips %.1f, forward %.1f'%(k,100*(max(w)-min(w)),100*(max(r)-min(r)),100*(max(f)-min(f))))
    print(st,' | '.join(o),'| hips %.1f head %.1f'%tuple(100*(max(v)-min(v)) for v in ([P(q[st][n]['hips'],ax) for q in R],[P(q[st][n]['head'],ax) for q in R])))
