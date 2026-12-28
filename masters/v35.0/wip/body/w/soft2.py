"""soft2.py: as soft.py, with the trunk held by the two of its bones a point lies between: trunk two, shoulder, arm: never a fifth to cut off"""
import numpy as np; from soft import *
CH=['Hips','Spine02','Spine01','Spine','neck']
def fields(D,J):
    ix=J.index; T=np.stack([D[:,ix(n)] for n in CH],1); t=T.sum(1); u=(T*np.arange(5)).sum(1); o=[n for n in J if n not in CH]; return t,u,o
def gauss(F,X,A,q,s,step):
    key=np.floor(X/step).astype(np.int64); key=key[:,0]*73856093^key[:,1]*19349663^key[:,2]*83492791; _,iv=np.unique(key,return_inverse=True); a=np.bincount(iv,weights=A); P=np.stack([np.bincount(iv,weights=A*X[:,k]) for k in range(3)],1)/a[:,None]; W=np.stack([np.bincount(iv,weights=A*F[:,k]) for k in range(F.shape[1])],1)/a[:,None]
    keep=W.any(0); t=cKDTree(P); R=np.zeros((len(q),F.shape[1])); kk=np.nonzero(keep)[0]
    for i in range(0,len(q),4000):
        Q=q[i:i+4000]; nb=t.query_ball_point(X[Q],2.6*s if np.isscalar(s) else 2.6*s[i:i+4000]); ln=np.array([len(x) for x in nb]); col=np.concatenate([np.asarray(x) for x in nb]).astype(int); row=np.repeat(np.arange(len(Q)),ln); ss_=s if np.isscalar(s) else s[i:i+4000][row]
        g=np.exp(-((X[Q][row]-P[col])**2).sum(1)/(2*ss_*ss_))*a[col]; Z=np.bincount(row,weights=g,minlength=len(Q))
        for k in kk: R[i:i+4000,k]=np.bincount(row,weights=g*W[col,k],minlength=len(Q))/Z
    return R
def smooth2(M,D,X,A,zone,s,step=.0055):
    J=M['joints']; ix=J.index; t,u,o=fields(D,J); F=np.c_[t,u,D[:,[ix(n) for n in o]]]; q=np.nonzero(zone>1e-3)[0]; R=gauss(F,X,A,q,s if np.isscalar(s) else s[q],step); E=D.copy()
    N=np.zeros((len(q),len(J))); T=R[:,0]; U=np.clip(R[:,1]/np.maximum(T,1e-9),0,4); i=np.minimum(U.astype(int),3); f=U-i; ci=np.array([ix(n) for n in CH]); r=np.arange(len(q)); N[r,ci[i]]+=T*(1-f); N[r,ci[i+1]]+=T*f
    for k,n in enumerate(o): N[:,ix(n)]+=R[:,2+k]
    # the other side's shoulder: gone where this side's arm holds, smoothly
    for a,b in (('Left','Right'),('Right','Left')):
        arm=N[:,ix(a+'Arm')]+N[:,ix(a+'ForeArm')]; w=N[:,ix(b+'Shoulder')]; g=1-ss(arm/0.08); cutoff=w*(1-g); N[:,ix(b+'Shoulder')]=w-cutoff; N[:,ix(a+'Shoulder')]+=cutoff
    z=zone[q][:,None]; E[q]=D[q]*(1-z)+N*z; return E
if __name__=='__main__':
    from cmp import *
    import soft
    M=glb.load(A+'p53lilyh.glb'); N=glb.load(A+'p54lily.glb'); M['tex']=view.img_of(M); X,a=soft.points(M); D=soft.dense(M); z=soft.trunkzone(M,D,X); V=[('today',M)]
    for s in (.012,.02,.03,.045):
        E=smooth2(M,D,X,a,z,s,.0055 if s<.03 else .008); print(s,'points with a fifth share',((E>1e-4).sum(1)>4).sum(),'the largest fifth',np.sort(E,1)[:,-5].max().round(3)); w,j=soft.four(E,M['joints']); V.append((f'{s*100:.1f}cm',wear(M,w,j)))
    sheet('c3.jpg',V,N,[('Talk_with_Right_Hand_Open',1.6)],[(-35,'RightArm',(.03,-.12,0),.24),(-5,'RightArm',(.03,-.12,0),.24),(35,'LeftArm',(-.03,-.12,0),.24)],W=520,H=520)
