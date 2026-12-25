# pick.py <before.json> <after.json> [n] : where a body is well in the phone's picture and moves differently: 2.7 second windows, the strongest of each stretch first, never two within four seconds of a film
import json,sys,numpy as np
A=json.load(open(sys.argv[1]))['bodies']; B=json.load(open(sys.argv[2]))['bodies']; N=int(sys.argv[3]) if len(sys.argv)>3 else 30
skip=('knockH','knockBP','mirrorHeld','mirrorBx','endAx','endAp','endBx','endBp','endCx','endCp','endDx','endDp','bridge','close','glimpse1','glimpse2','glimpse3'); W=[]
for f in B:
    if f in skip or f not in A: continue
    S={}
    for w,R in B[f]['who'].items():
        Q={round(r[0]*30):r for r in A[f]['who'].get(w,[])}
        for r in R:
            q=Q.get(round(r[0]*30)); c=[x for x in r if isinstance(x,list) and x and x[0]=='C']
            if not q or not c or not c[0][1]: continue
            hx,hy,sz=c[0][1]; ch=c[0][2] or [9,9,0]
            if not(0.02<hx<0.98 and 0.0<hy<0.95 and sz>.05 and 0<ch[0]<1 and ch[1]<1.02): continue
            hands=sum(1 for h in c[0][3:5] if h and 0<h[0]<1 and 0<h[1]<.93); d=abs(r[6][0]-q[6][0])*.5+abs(r[6][1]-q[6][1])*.6+abs(r[6][2]-q[6][2])*.6+(abs(r[11][0]-q[11][0])+abs(r[12][0]-q[12][0]))*(.12 if hands else .03)+(abs(r[9][1]-q[9][1])+abs(r[10][1]-q[10][1]))*1.5
            S.setdefault(round(r[0]*30),[]).append((d*min(1,sz*4.5),w[3:],hands,sz,r[2],r[3]))
    ks=sorted(S)
    for t0 in np.arange(0,(ks[-1] if ks else 0)/30-2.7,.45):
        z=[max(S[k]) for k in range(int(t0*30),int((t0+2.7)*30)) if k in S]
        if len(z)<60: continue
        W.append((float(np.mean([x[0] for x in z])),f,round(float(t0),2),z[len(z)//2][1],float(np.mean([x[2] for x in z])),float(np.mean([x[3] for x in z])),z[len(z)//2][4],next((x[5] for x in z if x[5]),None)))
W.sort(reverse=True); T=[]
for x in W:
    if all(x[1]!=y[1] or abs(x[2]-y[2])>4 for y in T): T.append(x)
    if len(T)>=N: break
for x in T: print('%-8s %6.2f  change %.1f  %-7s hands in it %.1f  head %.2f of the height  %s %s'%(x[1],x[2],x[0],x[3],x[4],x[5],x[6],x[7]))
