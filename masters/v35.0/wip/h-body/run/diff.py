# diff.py <before.json> <after.json> : what a layer moved: heads and feet must stay, how far hands and shoulders go, the nearest the two come
import json,sys,numpy as np
A=json.load(open(sys.argv[1]))['bodies']; B=json.load(open(sys.argv[2]))['bodies']
W={}
def wrap(d): return (d+180)%360-180
for f in B:
    if f not in A: continue
    for w,R in B[f]['who'].items():
        Q=A[f]['who'].get(w); 
        if not Q: continue
        if len(Q)!=len(R): print('!! rows differ',f,w,len(Q),len(R)); 
        for a,b in zip(Q,R):
            if abs(a[0]-b[0])>1e-3: continue
            gy=wrap(b[4][3]-a[4][3]); head=max(abs(wrap(b[8][0]+gy-a[8][0])),abs(b[8][1]-a[8][1]),abs(b[8][2]-a[8][2])); ft=max(np.hypot(np.hypot(b[i][0]-a[i][0],b[i][1]-a[i][1]),b[i][2]-a[i][2]) for i in (13,14)); hp=np.hypot(b[16][0]-a[16][0],b[16][2]-a[16][2]); hv=abs(b[16][1]-a[16][1])
            ha=[np.sqrt(sum((b[i][j]-a[i][j])**2 for j in (1,2,3))) for i in (11,12)]; el=[b[i][0]-a[i][0] for i in (11,12)]; ey=max(abs(b[17][0]-a[17][0]),abs(b[17][1]-a[17][1])) if a[17] and b[17] else 0
            for k,v in (('head turned, deg',head),('foot moved, cm',ft),('head moved flat, cm',hp),('head moved up, cm',hv),('hand moved, cm',max(ha)),('elbow changed, deg',max(map(abs,el))),('eye changed, deg',ey),('chest came round, deg',abs(b[6][0]-a[6][0])),('hips came round, deg',abs(b[5][0]-a[5][0]))):
                W.setdefault((w[3:],k),[]).append((v,f,round(b[0],1),b[2]))
for k in sorted(W):
    v=np.array([x[0] for x in W[k]]); m=max(W[k]); print('%-8s %-24s median %6.2f  95 in 100 %6.2f  most %7.2f  (%s %.1f %s)'%(*k,np.median(v),np.percentile(v,95),m[0],m[1],m[2],m[3]))
