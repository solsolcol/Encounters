# jolt2.py <walk.json> ...: for each film, the ten greatest changes of the drawn lens from one frame to the next (pace and turn) that are NOT the film's own: how much more than the film's at that frame
import json, math, sys
def ang(a,b): return math.degrees(math.acos(max(-1,min(1,sum(a[8+k]*b[8+k] for k in range(3))))))
for f in sys.argv[1:]:
    D=json.load(open(f)); dt=D['ms']/1000
    for k,F in D['films'].items():
        R=[r for r in F['rows'] if r[2] and r[3]]; W=[]; P=[]
        def vel(M,i): a,b=M[i-1],M[i]; return [(b[12+q]-a[12+q])/dt for q in range(3)], ang(a,b)/dt
        for i in range(2,len(R)):
            if R[i][0]-R[i-1][0]>0.06 or R[i-1][0]-R[i-2][0]>0.06: continue
            A=[r[2] for r in R[i-2:i+1]]; B=[r[3] for r in R[i-2:i+1]]
            sh=[ (r[5][9]['on'] if r[5] and r[5][9] else None) for r in R[i-2:i+1]]
            if len(set(sh))>1: continue
            (va,ta),(vb,tb)=vel(A,1),vel(A,2); (wa,ua),(wb,ub)=vel(B,1),vel(B,2)
            fj=math.dist(va,vb); dj=math.dist(wa,wb); 
            if ang(A[1],A[2])>4 or math.dist(A[1][12:15],A[2][12:15])>.12 or ang(A[0],A[1])>4 or math.dist(A[0][12:15],A[1][12:15])>.12: continue
            W.append((dj-fj,R[i][0])); P.append((abs(ub-ua)-abs(tb-ta),R[i][0]))
        W.sort(reverse=True); P.sort(reverse=True); print(f.split('/')[-3]+' '+f.split('/')[-1], k, 'more pace m/s a frame', ' '.join('%.3f@%.1f'%w for w in W[:3]), '| more turn deg/s a frame', ' '.join('%.1f@%.1f'%w for w in P[:4]))
