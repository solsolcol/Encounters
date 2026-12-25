# jolts.py <walk.json> ...: the greatest changes of pace and of turning from one frame to the next, of the film's own lens and of the lens as drawn; how far beside
import json,math,sys
def ang(a,b): return math.degrees(math.acos(max(-1,min(1,sum(a[8+k]*b[8+k] for k in range(3))))))
for fn in sys.argv[1:]:
  D=json.load(open(fn)); dt=D['ms']/1000
  for f,X in D['films'].items():
    R=[r for r in X['rows'] if r[3]]
    if len(R)<5: continue
    print('==',D['ch'],f,len(R),'frames; beside at most %.3f m, %.2f deg'%(max(math.dist(r[2][12:15],r[3][12:15]) for r in R),max(ang(r[2],r[3]) for r in R)))
    for which,ix in (('film ',2),('drawn',3)):
        P=[r[ix] for r in R]; J=[]; T=[]
        for i in range(1,len(P)-1):
            a,b,c=P[i-1],P[i],P[i+1]
            if max(math.dist(a[12:15],b[12:15]),math.dist(b[12:15],c[12:15]))>.4 or max(ang(a,b),ang(b,c))>10: continue
            J.append((math.dist([(c[12+k]-b[12+k])/dt for k in range(3)],[(b[12+k]-a[12+k])/dt for k in range(3)]),round(R[i][0],2)))
            T.append((math.dist([(c[8+k]-b[8+k])/dt for k in range(3)],[(b[8+k]-a[8+k])/dt for k in range(3)])*57.3,round(R[i][0],2)))
        J.sort(reverse=True); T.sort(reverse=True); print('  ',which,'pace m/s a frame',[(round(a,2),t) for a,t in J[:5]],'| turning deg/s a frame',[(round(a,1),t) for a,t in T[:5]])
