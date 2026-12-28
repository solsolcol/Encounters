# what the mended skin does with every movement: the lid from its edge to the skin over it goes as one piece, every fold that is never seen is gone, and each point's light turns by the skin's own area as it is now
import sys,json,os,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from shape import *; from draw import raster; from scipy.interpolate import RBFInterpolator
S=Skin(); Z=np.load('hair/make.npz'); P=Z['P']; N=Z['N']; lk=Z['lk']; mb=Z['mb']; w=S.w; h=S.h; pc=h.X['pieces']['face']; names=pc['names']; turn=pc.get('turn') or {}; C=np.load('hair/calm.npz'); no=int(C['no']); kc=np.zeros(S.n); np.maximum.at(kc,w,C['kk'][no:]); SC=865.0001480382409; Tw=S.w[S.T]      # (every triangle of the piece, by welded points)
lid=lk>0.02; x,y,z=P.T; full=np.array([h.g('face_t%d'%i,3) for i in range(len(names))]).astype(float)*h.SC; D0=np.zeros((len(names),S.n,3)); D0[:,w]=full; D1=D0.copy()
ch0=np.zeros(S.n,bool); vis=np.zeros(S.n,bool); seen=np.zeros(len(Tw),bool); seen_all=seen.copy()
for e in 'RL':
    x0,x1=LO[e][0][0]-2,LO[e][-1][0]+2; k=np.where((P[Tw][:,:,2].max(1)>50)&(P[Tw][:,:,0].max(1)>x0)&(P[Tw][:,:,0].min(1)<x1)&(P[Tw][:,:,1].max(1)>712)&(P[Tw][:,:,1].min(1)<740))[0]
    ce=np.array([(x0+x1)/2,726.0,60.0]); dn=names.index('blink')
    for shut in (0,0.5,1):
        for yaw in (0,-25,25,-50,50,-75,75):
            for pit in (0,-20,20) if shut==0 else (0,):
                a_,b_=np.radians(yaw),np.radians(pit); Ry=np.array([[np.cos(a_),0,np.sin(a_)],[0,1,0],[-np.sin(a_),0,np.cos(a_)]]); Rx=np.array([[1,0,0],[0,np.cos(b_),-np.sin(b_)],[0,np.sin(b_),np.cos(b_)]]); Q_=(P+shut*D0[dn]-ce)@(Rx@Ry).T+ce; Zb,I,B=raster(Q_+[0.011,0,0],Tw[k],24,x0-6,x1+6,706,746); q=k[np.unique(I[I>=0])]; seen_all[q]=True
                if shut==0 and yaw==0 and pit==0: seen[q]=True
    vis[np.unique(Tw[seen])]=True
    # two smooth lines, the lid's edge and the skin over it, and whatever lies between them goes between them
    lo,up=ip(LO[e],x),ip(UP[e],x); X0,X1=LO[e][0][0],LO[e][-1][0]; inx=(x>X0-1.5)&(x<X1+1.5); gx=np.arange(X0-2,X1+2.01,0.5); lw=np.where(vis&inx&(np.abs(y-lo)<0.45)&(z>50))[0]; uw=np.where(vis&~lid&inx&(y>up+0.9)&(y<up+3.2)&(z>50))[0]
    def line(q,sg): W_=np.exp(-((gx[:,None]-x[q][None])/sg)**2)+1e-9; md=np.einsum('gi,kic->kgc',W_,D0[:,q])/W_.sum(1)[None,:,None]; return md
    Dl,Du=line(lw,1.3),line(uw,1.8); M=np.where((lid|(vis&(np.abs(y-lo)<0.9)&(z>50)))&inx)[0]; v=np.clip((y[M]-lo[M])/np.maximum(up[M]+1.5-lo[M],0.8),0,1); s_=(v*v*(3-2*v))[None,:,None]; at=lambda D:np.stack([[np.interp(x[M],gx,D[k_,:,c]) for c in range(3)] for k_ in range(len(names))]).transpose(0,2,1)
    new=at(Dl)*(1-s_)+at(Du)*s_; kk=np.maximum(np.clip(lk[M]*1.5,0,1),sst(-0.9,-0.15,y[M]-lo[M])*(np.abs(y[M]-lo[M])<0.9))*sst(X0-1.5,X0+1.0,x[M])*(1-sst(X1-1.0,X1+1.5,x[M])); D1[:,M]=D0[:,M]*(1-kk[None,:,None])+new*kk[None,:,None]; ch0[M]|=kk>0.02; b=names.index('blink'); print(e,'lid points',len(M),'from',len(lw),'and',len(uw),'; the blink moved them up to %.2f mm, now %.2f'%(np.linalg.norm(D0[b,M],axis=1).max(),np.linalg.norm(D1[b,M],axis=1).max()))
allid=lid[Tw].all(1); drop=allid&~seen_all&~seen; print('triangles of the lids',allid.sum(),'never seen, let go',drop.sum()); hid=lid&~vis
W1=diags(1/np.maximum(S.deg,1))@S.A
for i in range(len(names)):
    q=D1[i]
    if np.abs(q[mb]).max()<1e-4: continue
    for _ in range(8): zz=0.5*q+0.5*(W1@q); q=np.where(mb[:,None],zz,q)
    D1[i]=q
T1=Tw[~drop]; T1=T1[(T1[:,0]!=T1[:,1])&(T1[:,1]!=T1[:,2])&(T1[:,2]!=T1[:,0])]
def area(Q): q=np.cross(Q[T1[:,1]]-Q[T1[:,0]],Q[T1[:,2]]-Q[T1[:,0]]); A=np.zeros((S.n,3)); [np.add.at(A,T1[:,j],q) for j in range(3)]; return A
A0=area(P); l0=np.linalg.norm(A0,axis=1,keepdims=True); a0=np.maximum(l0,1e-9); ch=lid|mb|ch0; near=ch.copy()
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
gc=np.where(aff)[0]; ga=[v for s_ in gc for v in by[s_]]; gr=np.repeat(np.arange(len(gc)),[len(by[s_]) for s_ in gc]); G1=(A0/a0)[gc][gr]
J=json.load(open('hair/mend.json')); J['face']['g0']=dict(at=ga,v=np.round(G1,4).ravel().tolist()); J['face']['moves']=out; J['face']['drop']=np.where(drop)[0].tolist(); json.dump(J,open('hair/mend2.json','w')); print('mend2.json %.1f MB'%(os.path.getsize('hair/mend2.json')/1e6)); np.savez('hair/moves.npz',D1b=D1[names.index('blink')],drop=drop,hid=hid)
