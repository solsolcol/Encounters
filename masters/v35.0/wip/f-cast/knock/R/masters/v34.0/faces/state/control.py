# control.py : two of my findings against chance: does the head really go with the eyes, do blinks really fall on looks?
import numpy as np, sys, warnings; warnings.filterwarnings('ignore'); import stats as Z
rng=np.random.default_rng(3); near=[]; ctrl=[]; bl=[0,0]; bc=[0,0]; corr=[]
for p in sys.argv[1:]:
    q=Z.load(p); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); b=Z.blinks(c,f); nb=np.zeros(n,bool)
    for u in b: i=int(u[0]*f); nb[max(0,i-int(u[1]*f)-2):i+int(u[3]*f)+3]=True
    h=lambda a:np.interp(np.arange(n),np.flatnonzero(~nb),a[~nb]) if nb.any() and (~nb).sum()>3 else a
    y,pt=[Z.smooth(q[k],7) for k in ('yaw','pit')]; hs=np.hypot(np.gradient(y),np.gradient(pt))*f; gx,gy=h(c['gazeX']),h(c['gazeY']); s_=min((np.std(np.diff(Z.smooth(gx+k*q['yaw'],7))),k) for k in (1,-1))[1]
    lk=Z.looks(gx,gy,f,5); sp=Z.looks(gx+s_*q['yaw'],gy,f,5); lk=[x for x in lk if any(abs(x[0]-z[0])<0.17 for z in sp)]
    W=lambda i:hs[max(0,i-6):min(n,i+7)].max()
    for x in lk: near.append(W(int(x[0]*f)))
    for _ in range(40): ctrl.append(W(int(rng.integers(7,n-7))))
    def changed(i,a,z): a,z=max(0,i-a),min(n-1,i+z); return abs(np.median(c['gazeX'][max(0,a-3):a+1])-np.median(c['gazeX'][z:z+4]))>5
    for u in b:
        i=int(u[0]*f); a,z=int(u[1]*f)+4,int(u[3]*f)+4; bl[0]+=changed(i,a,z); bl[1]+=1
        for _ in range(60):
            j=int(rng.integers(a+4,max(a+5,n-z-5)));
            if not nb[max(0,j-a):j+z].any(): bc[0]+=changed(j,a,z); bc[1]+=1
near,ctrl=np.array(near),np.array(ctrl)
print('fastest head movement within 0.2 s of a look: middle %.0f deg/s against %.0f at a random moment; over 12: %d%% against %d%%; over 30: %d%% against %d%%'%(np.median(near),np.median(ctrl),100*(near>12).mean(),100*(ctrl>12).mean(),100*(near>30).mean(),100*(ctrl>30).mean()),'| looks',len(near))
print('eyes elsewhere after a blink than before it: %d of %d (%d%%); over the same length at a random moment %d%%'%(bl[0],bl[1],100*bl[0]/bl[1],100*bc[0]/bc[1]))
