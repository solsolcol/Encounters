# who has a ledge over the eyes: of the skin the lid's paint covers above the open edge, how much looks up (area, sq mm), and how far it stands out
import sys,numpy as np; sys.path.insert(0,'.'); import facedraw as F, lidatlas as LA
for d in sys.argv[1:]:
    h=F.Head(d); f=h.P['face']; P=f['pos']*h.SC*1000; N=f['nor']; N=N/np.linalg.norm(N,axis=1,keepdims=True); qx,qy=h.place(f['pos']); inn=(qx>0)&(qx<1)&(qy>0)&(qy<1); v,tr,u=h.num(np.clip(qx,0,1),np.clip(qy,0,1))
    al=np.asarray(F.read(h.P8, np.clip(qx,0.002,0.998), np.clip(qy,0.004,0.996)*LA.LAYOUT[0]))[:,3]; ix=f['ix']; e1=P[ix[:,1]]-P[ix[:,0]]; e2=P[ix[:,2]]-P[ix[:,0]]; c=np.cross(e1,e2); A=0.5*np.linalg.norm(c,axis=1); nt=N[ix].mean(1); nt/=np.linalg.norm(nt,axis=1,keepdims=True)
    w=(inn&(al>0.5)&(v<-0.02))[ix].all(1); o=[]
    for s in (P[:,0]<0,P[:,0]>0):
        k=w&s[ix].all(1); o.append('%5.1f of %5.1f sq mm look up over 0.3, %4.1f over 0.6'%(A[k&(nt[:,1]>0.3)].sum(),A[k].sum(),A[k&(nt[:,1]>0.6)].sum()))
    print('%-9s %s | %s'%(d.rstrip('/').split('/')[-1],*o))
