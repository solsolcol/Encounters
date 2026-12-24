# transfer.py <Claire|James|Mark>: the actor's own fifty-two shapes laid on another head (here the open ICT face), so the same numbers make the same face
#   the heads are matched by places their shapes give away: where the lips touch, the lids' edges, nose, chin, cheeks, brows; a smooth warp brings one onto the other; each point then takes the movement of the actor's nearest points,
#   "near" counting also how much the jaw and the blink move it, so an upper lip never takes from a lower one. Writes out/on-<name>.npz (52 x points x 3, mm)
import sys,json,numpy as np; from scipy.interpolate import RBFInterpolator; from scipy.spatial import cKDTree
H='src/hf/v3/'
def nv(idn): B=np.load(H+f'bs_skin_{idn}.npz'); K=[q.decode() for q in B['poseNames']][1:]; return B['neutral']*10.0,{k:B[k]*10.0 for k in K},K
def ict():
    C=np.load('../f-rig/ict/ict.npz'); E=C['exp']*10; EN=[str(q) for q in C['expN']]; D={}
    for i,k in enumerate(EN):
        n=k[:-2] if k in ('browInnerUp_L','browInnerUp_R','cheekPuff_L','cheekPuff_R') else k.replace('_L','Left').replace('_R','Right'); D[n]=D.get(n,0)+E[i]
    return C['neutral']*10.0,D,C['quads']
def marks(N,D,face=None):
    f=np.ones(len(N),bool) if face is None else face; J=D['jawOpen']; jm=np.linalg.norm(J,axis=1); j=jm/np.percentile(jm[f],99.5); fr=f&(N[:,2]>np.percentile(N[f,2],70)); eb=[np.linalg.norm(D['eyeBlink'+s],axis=1) for s in ('Left','Right')]; e=[N[f][np.argsort(-b[f])[:150]].mean(0) for b in eb]; ey=(e[0][1]+e[1][1])/2; ed=abs(e[0][0]-e[1][0]); cx=(e[0][0]+e[1][0])/2
    # where the lips touch
    m=fr&(np.abs(N[:,0]-cx)<0.62*ed)&(N[:,1]<ey-0.75*ed)&(N[:,1]>ey-1.7*ed); U=np.where(m&(j<0.13))[0]; L=np.where(m&(j>0.55))[0]; d,i=cKDTree(N[U]).query(N[L]); c=d<3.2; mid=(N[L[c]]+N[U[i[c]]])/2; z=mid[:,2]>np.percentile(mid[:,2],35); mid=mid[z]; x0,x1=np.percentile(mid[:,0],[0.5,99.5]); P=[]; T=[]
    for u in np.linspace(0,1,9): x=x0+(x1-x0)*u; w=np.exp(-((mid[:,0]-x)/2.2)**2)*np.exp((mid[:,2]-mid[:,2].max())/6); P.append((mid*w[:,None]).sum(0)/w.sum()); T.append(f'lip{u:.2f}')
    ly=P[4][1]
    for s,b,c0 in zip(('L','R'),eb,e):      # the upper lid's edge
        k=np.where(f&(b>0.70*b[f].max()))[0]; q=N[k]; a0,a1=np.percentile(q[:,0],[4,96])
        for u in (0,0.5,1): w=np.exp(-((q[:,0]-(a0+(a1-a0)*u))/2.5)**2); P.append((q*w[:,None]).sum(0)/w.sum()); T.append(f'lid{s}{u}')
    mx=np.abs(N[:,0]-cx)<0.10*ed; q=np.where(f&mx&(N[:,1]<ey-0.25*ed)&(N[:,1]>ly+0.12*ed))[0]; P.append(N[q[np.argmax(N[q,2])]]); T.append('nose tip'); y=np.where(f&mx&(np.abs(N[:,1]-ey)<0.12*ed))[0]; P.append(N[y[np.argmax(N[y,2])]]); T.append('bridge')
    q=np.where(f&mx&(N[:,1]<ly-0.25*ed)&(N[:,1]>ly-0.75*ed))[0]; P.append(N[q[np.argmax(N[q,2])]]); T.append('chin')
    for k in ('browOuterUpLeft','browOuterUpRight','browInnerUp','cheekSquintLeft','cheekSquintRight'): b=np.linalg.norm(D[k],axis=1); q=np.argsort(-b*f)[:200]; P.append(N[q].mean(0)); T.append(k)
    for sg in (-1,1):
        for nm,yy in (('eye',ey),('lip',ly)): q=np.where(f&(np.abs(N[:,1]-yy)<0.06*ed)&(N[:,2]>P[-1][2]-1.1*ed))[0]; P.append(N[q[np.argmax(sg*N[q,0])]]); T.append(f'side{sg}{nm}')
    return np.array(P),T,j,[b/b[f].max() for b in eb]
if __name__=='__main__':
    idn=sys.argv[1]; N,D,K=nv(idn); V,DI,Q=ict(); face=np.zeros(len(V),bool); face[:9409]=True; A,T,ja,ba=marks(N,D); B,_,jb,bb=marks(V,DI,face)
    a,b=A-A.mean(0),B-B.mean(0); u,s,vt=np.linalg.svd(a.T@b); R=(u@np.diag([1,1,np.sign(np.linalg.det(u@vt))])@vt).T; sc=np.sqrt((b**2).sum()/(a**2).sum()); W0=lambda X: (X-A.mean(0))@R.T*sc+B.mean(0); r=np.linalg.norm(W0(A)-B,axis=1); print(idn,'scale %.3f; marks off after turning and scaling: %s'%(sc,' '.join(f'{t}:{q:.0f}' for t,q in zip(T,r))))
    f=RBFInterpolator(W0(A),B-W0(A),kernel='thin_plate_spline',smoothing=2.0); X=W0(N); X=X+f(X); print('after the warp, marks off by at most %.1f mm'%np.linalg.norm(W0(A)+f(W0(A))-B,axis=1).max())
    # three rounds of drawing the actor's skin onto the other head's surface
    vt_=np.where(face)[0]; sk=np.concatenate([np.arange(0,11248),np.arange(13294,14062)]); tree=cKDTree(V[sk]); 
    for it in range(3):
        m=np.random.default_rng(1).choice(len(X),4000,False); m=m[X[m,2]>np.percentile(X[:,2],35)]; feat=lambda P,j,b0,b1: np.concatenate([P,22*j[:,None],10*b0[:,None],10*b1[:,None]],1); tr=cKDTree(feat(V[sk],jb[sk],bb[0][sk],bb[1][sk])); d,i=tr.query(feat(X[m],ja[m],ba[0][m],ba[1][m])); ok=d<9; g=RBFInterpolator(X[m][ok],V[sk[i[ok]]]-X[m][ok],kernel='thin_plate_spline',smoothing=60.0,neighbors=60); X=X+np.clip(g(X),-6,6)*0.7
    F=lambda P,j,b0,b1: np.concatenate([P,30*j[:,None],14*b0[:,None],14*b1[:,None]],1); tr=cKDTree(F(X,ja,ba[0],ba[1])); d,i=tr.query(F(V[sk],jb[sk],bb[0][sk],bb[1][sk]),k=8); w=1/(d**2+0.6); w/=w.sum(1,keepdims=True); near=np.linalg.norm(X[i[:,0]]-V[sk],axis=1); print('distance of each point to the actor\'s nearest: median %.1f, 90th %.1f mm'%(np.median(near[:9409]),np.percentile(near[:9409],90)))
    fade=np.clip((14-near)/8,0,1); O=np.zeros((52,len(V),3),np.float32)
    nb=[[] for _ in range(len(V))]
    for q in Q:
        q=[int(z) for z in q if z>=0]
        for x,y in zip(q,q[1:]+q[:1]): nb[x].append(y); nb[y].append(x)
    ed=np.array([(x,y) for x in range(len(V)) for y in set(nb[x])]); deg=np.bincount(ed[:,0],minlength=len(V))[:,None]
    for n,k in enumerate(K):
        M=np.zeros((len(V),3)); M[sk]=np.einsum('ij,ijd->id',w,(D[k][i]@R.T)*sc)*fade[:,None]
        for _ in range(2): S=np.zeros_like(M); np.add.at(S,ed[:,0],M[ed[:,1]]); M=np.where(deg>0,0.5*M+0.5*S/np.maximum(deg,1),M)
        O[n]=M
    # teeth, tongue and the inside go with the jaw; the eyes and lashes with the open face's own
    ja_=DI['jawOpen']; rest=np.ones(len(V),bool); rest[sk]=False; rJ=np.linalg.norm(D['jawOpen'],axis=1).max()/np.linalg.norm(ja_[face],axis=1).max(); rC=np.linalg.norm(D['mouthClose'],axis=1).max()/np.linalg.norm(ja_[face],axis=1).max(); O[K.index('jawOpen')][rest]=ja_[rest]*rJ*sc; O[K.index('mouthClose')][rest]=ja_[rest]*rC*sc
    for k in ('eyeBlinkLeft','eyeBlinkRight','eyeWideLeft','eyeWideRight','eyeSquintLeft','eyeSquintRight','eyeLookDownLeft','eyeLookDownRight','jawForward'): O[K.index(k)][rest]=DI[k][rest] if k in DI else 0
    np.savez_compressed(f'out/on-{idn}.npz',D=O,names=np.array(K)); print('written',O.shape)
