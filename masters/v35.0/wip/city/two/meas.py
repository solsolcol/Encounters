import numpy as np,cv2
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
def load(k,tn):
    P=np.fromfile(O+k+'.p',np.float32).reshape(-1,3); N=np.fromfile(O+k+'.n',np.float32).reshape(-1,3); U=np.fromfile(O+k+'.u',np.float32).reshape(-1,2); I=np.fromfile(O+k+'.i',np.uint32).reshape(-1,3); T=cv2.cvtColor(cv2.imread(O+k+tn+'.jpg'),cv2.COLOR_BGR2RGB); return P,N,U,I,T
lin=lambda c: np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
def col(U,T):
    h,w=T.shape[:2]; return lin(T[np.clip(U[:,1]*h,0,h-1).astype(int),np.clip(U[:,0]*w,0,w-1).astype(int)]/255.)
for k in ('e4sedanfar','e4suvfar'):
    P,N,U,I,T=load(k,'1'); c=P[I].mean(1); uv=U[I].mean(1); C=col(uv,T); L=C.max(1)
    # wheels: the round dark/white things low at the sides: the tyre's outline is the lowest points under y .1; centre by the lowest vertices' z
    lo=P[(P[:,1]<0.02)]; 
    for s in (-1,1):
        q=P[(P[:,2]*s>0.6)&(P[:,1]<0.75)&(np.abs(P[:,0])>0.55)]; z0=np.median(P[(P[:,1]<0.03)&(P[:,2]*s>0.5)][:,2]); 
        w=q[(np.abs(q[:,2]-z0)<0.5)]; print(k,'wheel z',round(float(z0),3),'x of tyre faces',np.round(np.percentile(np.abs(P[(P[:,1]<0.06)&(P[:,2]*s>0.5)][:,0]),[2,50,98]),3))
    g=(c[:,1]>(0.84 if 'sedan' in k else 1.15)); print(k,'greenhouse triangles',int(g.sum()),'of',len(I))
    A=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1)/2
    for lo_,hi_ in ((0,.01),(.01,.03),(.03,.06),(.06,.1),(.1,.13),(.13,.17),(.17,.25),(.25,.4),(.4,.6),(.6,1.01)): m=g&(L>=lo_)&(L<hi_); print('   paint',lo_,hi_,'area',round(float(A[m].sum()),3),'tris',int(m.sum()))
P,N,U,I,T=load('w55tuk','0')
b=(P[:,0]>-0.92)&(P[:,0]<-0.66)&(P[:,1]>1.0)&(P[:,1]<1.24)&(np.abs(P[:,2])<0.42); q=P[b]
for lo_ in np.arange(-0.42,0.43,0.07): m=(q[:,2]>=lo_)&(q[:,2]<lo_+0.07); print('bar z %.2f'%lo_,int(m.sum()),np.round([q[m][:,0].min(),q[m][:,0].max(),q[m][:,1].min(),q[m][:,1].max()],3) if m.any() else '')
s=(P[:,0]>-0.46)&(P[:,0]<0.12)&(P[:,1]>0.72)&(P[:,1]<0.95)&(np.abs(P[:,2])<0.3); q=P[s]
for x in np.arange(-0.44,0.12,0.08): m=(q[:,0]>=x)&(q[:,0]<x+0.08); print('seat x %.2f'%x,int(m.sum()),'top',np.round(q[m][:,1].max(),3),'half width',np.round(np.abs(q[m][:,2]).max(),3))
f=(P[:,1]<0.55)&(P[:,1]>0.28)&(P[:,0]>-0.95)&(P[:,0]<0.0)&(N[:,1]>0.8); q=P[f]; print('floor tops (x,y,|z|):'); 
for x in np.arange(-0.95,0.0,0.1): m=(q[:,0]>=x)&(q[:,0]<x+0.1); print('  x %.2f'%x,int(m.sum()),np.round(np.percentile(q[m][:,1],[10,50,90]),3) if m.any() else '',np.round(np.percentile(np.abs(q[m][:,2]),[10,50,90]),3) if m.any() else '')
P,N,U,I,T=load('w55bus','0'); c=P[I].mean(1); C=col(U[I].mean(1),T); L=C.max(1); A=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1)/2
for n,m in (('windscreen',(c[:,0]<-5.15)&(c[:,1]>1.5)&(c[:,1]<2.45)),('door panes, right',(c[:,2]<-1.0)&(c[:,0]>-5.1)&(c[:,0]<-4.2)&(c[:,1]>1.5)&(c[:,1]<2.45)),('door panes, left',(c[:,2]>1.0)&(c[:,0]>-5.1)&(c[:,0]<-4.2)&(c[:,1]>1.5)&(c[:,1]<2.45)),('side windows',(np.abs(c[:,2])>1.0)&(c[:,0]>-4.1)&(c[:,1]>1.6)&(c[:,1]<2.7))):
    print('bus',n,int(m.sum()),'tris; paint by area:',[(round(lo_,2),round(float(A[m&(L>=lo_)&(L<hi_)].sum()),2)) for lo_,hi_ in ((0,.02),(.02,.05),(.05,.1),(.1,.3),(.3,1.01))], 'x',np.round([c[m][:,0].min(),c[m][:,0].max()],2),'z',np.round([c[m][:,2].min(),c[m][:,2].max()],2))
