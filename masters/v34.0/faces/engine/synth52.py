# synth52.py: 52 shapes of a real set laid roughly on Zavier's own face, ONLY to have honest sizes to weigh (never to be looked at)
import numpy as np, json
from scipy.spatial import cKDTree
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-engine/'
D=np.load(B+'src/facecap.npz',allow_pickle=True); R=lambda q: np.stack([q[...,0],-q[...,2],q[...,1]],-1); FP=R(D['pos']); FT=R(D['t']); FN=R(D['n']); N=[str(x) for x in D['names']]
ZP=np.fromfile(B+'dump/p55zavh-face-0.pos.f32','f4').reshape(-1,3); Z=lambda k:np.fromfile(B+f'dump/p55zavh-face-0.t{k}.f32','f4').reshape(-1,3)
def c(P,T,frac=0.6): L=np.linalg.norm(T,axis=1); m=L>L.max()*frac; return P[m].mean(0)
ix={n:i for i,n in enumerate(N)}
fl=c(FP,FT[ix['eyeBlink_L']]); fr=c(FP,FT[ix['eyeBlink_R']]); fj=c(FP,FT[ix['jawOpen']],0.9); fm=0.5*(c(FP,FT[ix['mouthSmile_L']],0.9)+c(FP,FT[ix['mouthSmile_R']],0.9)); fb=c(FP,FT[ix['browInnerUp']],0.8)
bl=Z(0); L=np.linalg.norm(bl,axis=1); m=L>L.max()*0.6; x0=ZP[m][:,0].mean(); zl=ZP[m&(ZP[:,0]>x0)].mean(0); zr=ZP[m&(ZP[:,0]<x0)].mean(0)
zj=c(ZP,Z(1),0.95); sm=Z(5); Ls=np.linalg.norm(sm,axis=1); ms=Ls>Ls.max()*0.85; zm=0.5*(ZP[ms&(ZP[:,0]>x0)].mean(0)+ZP[ms&(ZP[:,0]<x0)].mean(0)); br=Z(6); zb=c(ZP,br,0.8)
if fl[0]<fr[0]: zl,zr=zr,zl
F=np.array([fl,fr,fj,fm,fb]); Q=np.array([zl,zr,zj,zm,zb]); s=np.array([np.polyfit(F[:,k],Q[:,k],1) for k in range(3)]); s[2,0]=0.5*(s[0,0]+s[1,0]); s[2,1]=ZP[:,2].max()-s[2,0]*FP[:,2].max()
G=FP*s[:,0]+s[:,1]; print('scale',s[:,0],'eyes apart',np.linalg.norm(G[0]*0+(fl-fr)*s[:,0])*1000,'mm; his',np.linalg.norm(zl-zr)*1000)
t=cKDTree(G); d,i=t.query(ZP,k=4); w=1/np.maximum(d,1e-6)**2; w/=w.sum(1,keepdims=True); fade=np.clip(1-(d[:,0]-0.012)/0.02,0,1)[:,None]
T=np.stack([(FT[k][i]*w[...,None]).sum(1)*s[:,0]*fade for k in range(52)]); NN=np.stack([(FN[k][i]*w[...,None]).sum(1)*fade for k in range(52)])
mm=np.linalg.norm(T,axis=2)*1000; print('most a shape moves, mm:',' '.join(f'{x:.1f}' for x in mm.max(1)))
for th in (0.03,0.05,0.1): print('over',th,'mm:',round((mm>th).mean()*100,1),'% of pairs,',round((mm>th).sum()/len(ZP),1),'a point')
np.savez_compressed(B+'src/zav52.npz',pos=ZP,t=T.astype('f4'),n=NN.astype('f4'),names=N)
T.astype('<f4').tofile(B+'src/zav52-t.f32'); NN.astype('<f4').tofile(B+'src/zav52-n.f32')
