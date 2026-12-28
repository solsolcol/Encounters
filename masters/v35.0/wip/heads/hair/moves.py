# what the mended skin does with every movement: the lid from its edge to the skin over it goes as one piece, every fold that is never seen is gone, and each point's light turns by the skin's own area as it is now
import sys,json,os,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from shape import *; from draw import raster; from scipy.interpolate import RBFInterpolator
S=Skin(); Z=np.load('hair/make.npz'); P=Z['P']; N=Z['N']; lk=Z['lk']; mb=Z['mb']; w=S.w; h=S.h; pc=h.X['pieces']['face']; names=pc['names']; turn=pc.get('turn') or {}; C=np.load('hair/calm.npz'); no=int(C['no']); kc=np.zeros(S.n); np.maximum.at(kc,w,C['kk'][no:]); SC=865.0001480382409; Tw=S.w[S.T]      # (every triangle of the piece, by welded points)
lid=lk>0.02; x,y,z=P.T; full=np.array([h.g('face_t%d'%i,3) for i in range(len(names))]).astype(float)*h.SC; D0=np.zeros((len(names),S.n,3)); D0[:,w]=full; D1=D0.copy()
vis=np.zeros(S.n,bool); seen=np.zeros(len(Tw),bool)
for e in 'RL':
    x0,x1=LO[e][0][0]-2,LO[e][-1][0]+2; k=np.where((P[Tw][:,:,2].max(1)>50)&(P[Tw][:,:,0].max(1)>x0)&(P[Tw][:,:,0].min(1)<x1)&(P[Tw][:,:,1].max(1)>712)&(P[Tw][:,:,1].min(1)<740))[0]
    for dy in (0.0,0.013): Zb,I,B=raster(P+[0.011,dy,0],Tw[k],36,x0,x1,712,740); q=k[np.unique(I[I>=0])]; seen[q]=True
    vis[np.unique(Tw[seen])]=True
    lo,up=ip(LO[e],x),ip(UP[e],x); inx=(x>x0)&(x<x1); M=np.where(lid&inx)[0]; bd=np.where(vis&~lid&inx&(((y>up+0.9)&(y<up+4.5))|((np.abs(y-lo)<0.45)&(z>S.P[:,2]-1e-6))|((y>lo-0.3)&(y<up+2)&((x<LO[e][0][0]+1.5)|(x>LO[e][-1][0]-1.5)))))[0]
    rb=RBFInterpolator(P[bd][:,:2]/10,D0[:,bd].transpose(1,0,2).reshape(len(bd),-1),kernel='thin_plate_spline',smoothing=0.004,neighbors=60); out=rb(P[M][:,:2]/10).reshape(len(M),len(names),3).transpose(1,0,2); k2=np.clip(lk[M]*1.5,0,1)[None,:,None]; D1[:,M]=D0[:,M]*(1-k2)+out*k2; b=names.index('blink'); print(e,'lid points',len(M),'from',len(bd),'round it; the blink moved them up to %.2f mm, now %.2f'%(np.linalg.norm(D0[b,M],axis=1).max(),np.linalg.norm(D1[b,M],axis=1).max()))
allid=lid[Tw].all(1); drop=allid&~seen; print('triangles of the lids',allid.sum(),'never seen, let go',drop.sum()); hid=lid&~vis
W1=diags(1/np.maximum(S.deg,1))@S.A
for i in range(len(names)):
    q=D1[i]
    if np.abs(q[mb]).max()<1e-4: continue
    for _ in range(8): zz=0.5*q+0.5*(W1@q); q=np.where(mb[:,None],zz,q)
    D1[i]=q
T1=Tw[~drop]; T1=T1[(T1[:,0]!=T1[:,1])&(T1[:,1]!=T1[:,2])&(T1[:,2]!=T1[:,0])]
def area(Q): q=np.cross(Q[T1[:,1]]-Q[T1[:,0]],Q[T1[:,2]]-Q[T1[:,0]]); A=np.zeros((S.n,3)); [np.add.at(A,T1[:,j],q) for j in range(3)]; return A
A0=area(P); l0=np.linalg.norm(A0,axis=1,keepdims=True); a0=np.maximum(l0,1e-9); ch=lid|mb; near=ch.copy()
for _ in range(2): near|=(S.A@near.astype(float))>0
alone=(l0[:,0]<1e-7); aff=near&~alone; hair=kc>0.3; first=np.zeros(S.n,int); first[w]=np.arange(len(w)); by=[[] for _ in range(S.n)]
for v,s in enumerate(w): by[s].append(v)
out={}; stat=[]
for i,k in enumerate(names):
    d,d1=D0[i],D1[i]; n0=np.zeros((S.n,3)); n0[w]=h.g('face_n%d'%i,3)*turn.get(k,1); A=area(P+0.6*d1); nn=(A-A0)/a0/0.6; nn*=np.minimum(1,4/np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)); tch=np.linalg.norm(d1,axis=1)>0.004; ring=tch|((S.A@tch.astype(float))>0); n1=n0.copy(); n1[aff]=np.where(ring[aff][:,None],nn[aff],0); n1[alone]=0; n1[hair]=0
    c=np.where((np.abs(d1-d).max(1)>0.003)|(np.abs(n1-n0).max(1)>0.012))[0]
    if not len(c): continue
    at=[v for s in c for v in by[s]]; rep=np.repeat(np.arange(len(c)),[len(by[s]) for s in c]); out[k]=dict(at=at,pos=np.round(d1[c][rep]/SC,7).ravel().tolist(),nor=np.round(n1[c][rep],4).ravel().tolist()); stat.append((k,len(c),round(float(np.linalg.norm(d1-d,axis=1).max()),2)))
print(len(out),'movements touched;',sorted(stat,key=lambda q:-q[2])[:8])
J=json.load(open('hair/mend.json')); J['face']['moves']=out; J['face']['drop']=np.where(drop)[0].tolist(); json.dump(J,open('hair/mend2.json','w')); print('mend2.json %.1f MB'%(os.path.getsize('hair/mend2.json')/1e6)); np.savez('hair/moves.npz',D1b=D1[names.index('blink')],drop=drop,hid=hid)
