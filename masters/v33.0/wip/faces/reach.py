import numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'
D=dict(np.load(S+'rig/him-b1/rig.npz',allow_pickle=True)); SC=float(D['sc']); P=D['f_pos']*SC; L=D['l_pos']*SC; M=D['l_m']*SC; names=[str(m) for m in D['morphs']]; ib=names.index('blink'); ip=names.index('press'); mid=0.0; lx=L[:,0]
mid=(lx[lx<lx.mean()].max()+lx[lx>lx.mean()].min())/2; print('mid',mid)
def nose(y,r):
    k=np.abs(P[:,0]-mid)<r; X=P[k]; return np.array([X[np.abs(X[:,1]-q)<0.0012,2].max() for q in y])
for b in (0,.25,.5,.75,1):
    V=L+M[:,ib]*b+M[:,ip]*4*b*(1-b)
    for nm,k in (('right',lx<mid),('left',lx>mid)):
        o=np.argsort(-V[k][:,2])[:40]; T=V[k][o]; n=nose(T[:,1],0.004); n8=nose(T[:,1],0.008); print(b,nm,'tips z',(T[:,2].max()*1000).round(1),'past the bridge (4 mm band)',((T[:,2]-n).max()*1000).round(2),'(8 mm band)',((T[:,2]-n8).max()*1000).round(2),'y',(T[:,1].mean()*1000).round(1))
