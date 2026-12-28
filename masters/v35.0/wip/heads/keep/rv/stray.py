# stray.py <who> ... : over every shape this chapter's lines give a mouth (the kept moments), from five sides: pieces of the mouth's inside seen apart from the opening, how large and how bright
import sys,json,gzip; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from rv import *; from scipy import ndimage as nd
from who9 import O
Q=json.load(gzip.open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/masters/v34.0/faces/data/e5c4-moments.json.gz'))
for who in sys.argv[1:]:
    h=Head('/tmp/op/%s.glb'%O[who]); q=Q[who]; A=np.array(q['all'],float); A=A[:,1:] if A.shape[1]==len(q['names'])+1 else A; k=5; F=[]; bk=0
    st=max(1,len(A)//60)
    for i in range(0,len(A),st):
        w=dict(zip(q['names'],A[i]))
        for y in (-50,-25,0,25,50):
            p,n,pid,fr,z=see(h,w,y,raw=True,half=(32,28),k=k,lit=False); m=pid==n.index('mouth')
            if not m.any(): continue
            L,c=nd.label(m,np.ones((3,3))); s=np.bincount(L.ravel(),minlength=c+1); s[0]=0; b=int(s.argmax())
            for j in range(1,c+1):
                if j==b or s[j]<3: continue
                g=L==j; ys,xs=np.where(g); F.append((round(float(s[j]/k/k),2),int(p[g].max()),i,y,round(float(xs.mean()/k-32),1),round(float(28-ys.mean()/k),1)))
    F.sort(key=lambda f:-f[0]*f[1]); print(who,len(A),'shapes;',len(F),'strays; the worst (mm2, brightest of 255, shape, side, x, y):',F[:7],flush=True)
