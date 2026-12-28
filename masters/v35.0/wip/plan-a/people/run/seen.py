# seen.py <lab.json> [asp] : where the laid body differs from the raw one in the picture: per film and person, stretches with the largest shift of any joint in a phone's pixels (390 wide), inside the frame
import json,sys,math
J=json.load(open(sys.argv[1])); ASP=float(sys.argv[2]) if len(sys.argv)>2 else 390/656
def px(cam,p):
    c=cam[:3]; f=cam[3:6]; l=math.sqrt(sum(x*x for x in f)) or 1; f=[x/l for x in f]; r=[-f[2],0,f[0]]; l=math.hypot(r[0],r[2]) or 1; r=[x/l for x in r]; u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]]
    d=[p[i]-c[i] for i in range(3)]; z=sum(d[i]*f[i] for i in range(3))
    if z<0.1: return None
    t=math.tan(math.radians(cam[6])/2); x=sum(d[i]*r[i] for i in range(3))/z/t/ASP; y=sum(d[i]*u[i] for i in range(3))/z/t; return x,y
for f,F in J['films'].items():
    for n in J['names']:
        S=[]
        for q in F['R']:
            a=(q['raw'] or {}).get(n); b=(q['laid'] or {}).get(n)
            if not a or not b: S.append((q['t'],0,'')); continue
            P=[('head',a['head'],b['head']),('hips',a['hips'],b['hips'])]+[('foot',a['leg'][i][k],b['leg'][i][k]) for i in (0,1) for k in (0,1)]; m=0; w=''
            for nm,u,v in P:
                A=px(q['cam'],u); B=px(q['cam'],v)
                if not A or not B: continue
                if max(abs(B[0]),abs(A[0]))>1.02 or max(abs(A[1]),abs(B[1]))>1.02: continue
                d=math.hypot((A[0]-B[0])*195,(A[1]-B[1])*328)
                if d>m: m=d; w=nm
            S.append((q['t'],m,w))
        # stretches of 2 s ranked by mean shift
        out=[]; T=S[-1][0] if S else 0; t=0
        while t<T:
            W=[s for s in S if t<=s[0]<t+2]; 
            if W: out.append((sum(s[1] for s in W)/len(W),max(s[1] for s in W),round(t,1),max(W,key=lambda s:s[1])[2]))
            t+=0.5
        out.sort(reverse=True); keep=[]
        for o in out:
            if all(abs(o[2]-k[2])>=2 for k in keep) and o[1]>1: keep.append(o)
            if len(keep)>=9: break
        print(f,n,' '.join('%.1f-%.1f s: %.0f px (most %.0f, %s)'%(o[2],o[2]+2,o[0],o[1],o[3]) for o in sorted(keep,key=lambda k:k[2])))
