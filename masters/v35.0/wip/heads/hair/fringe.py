# the fringe one head of hair to the tip of every lock, the skin under it in its shade: on whichever file's sheet
import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from paint import *; from seg import Brow,basis
def fringe(V,N,U,T,sheet,cx=-3.65,off=4.2,B=None,say='',ytop=803):
    Hh,W=sheet.shape[:2]; B=B or Brow(V,None,cx,5.0); a,r=B.polar(V); zone=(np.abs(a)<0.98)&(V[:,1]>742)&(V[:,1]<ytop)&(V[:,2]>15); k=zone[T].all(1); tx=texels(U%1,T[k],Hh,W); t=T[k][tx[:,2].astype(int)]; b=tx[:,3:]; rc=tx[:,:2].astype(int)%[Hh,W]; p=(V[t]*b[...,None]).sum(1); n=(N[t]*b[...,None]).sum(1); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    an,_=B.polar(p); o=B.off(p); rad=n[:,0]*np.sin(an)+n[:,2]*np.cos(an); hair=((o>off)|((rad<-0.15)&(o>1.2)))&(p[:,1]>750.0+9*sst(0.62,0.9,np.abs(an)))&(np.abs(an)<0.86+0.12*sst(757,770,p[:,1])); print(say,'fringe texels',len(rc),'hair %.0f in a hundred'%(100*hair.mean()))
    # where the lowest of the hair stands, round the head
    g=np.arange(-1.12,1.12,0.012); low=np.array([np.quantile(p[hair&(np.abs(an-x)<0.016),1],0.01) if (hair&(np.abs(an-x)<0.016)).sum()>20 else np.nan for x in g]); ok=np.isfinite(low); yt=np.interp(an,g[ok],low[ok]); up=p[:,1]-yt
    c0=sheet[rc[:,0],rc[:,1]].astype(float); v0=c0.max(1)/255; s=sst(0.20,0.60,v0); tip=1-sst(0.0,12.0,up); c=lin(c0)
    # a lock keeps the strands it was painted with; what was painted between them as bright skin is hair in the shade of hair, dark brown high up, letting go toward its tip
    dark=lin([14,13,16]); k=(0.20+0.40*sst(0.25,1.0,tip))[:,None]; cc=np.minimum(c,np.quantile(c[(~hair)&(v0>0.6)],0.6,axis=0)); new=dark+np.maximum(cc-dark,0)*k*np.array([1.06,1.0,0.93])      # (b g r)
    out=c.copy(); hh=hair.astype(float); out=out*(1-hh[:,None])+new*hh[:,None]
    # what was already hair stays as it was
    keep=1-sst(0.10,0.22,v0); out=out*(1-(keep*hh)[:,None])+c*(keep*hh)[:,None]
    sk=~hair; tr=cKDTree(p[hair]); d,_=tr.query(p[sk]); sh=(0.36*np.exp(-(d/3.6)**2)+0.08*np.exp(-(d/8.0)**2))*(p[sk][:,1]>744)*(np.abs(an[sk])<0.9); out[sk]=c[sk]*(1-sh[:,None]*np.array([0.92,1.0,1.02])); 
    res=sheet.astype(float).copy(); res[rc[:,0],rc[:,1]]=srgb(out); cov=np.zeros((Hh,W),np.uint8); cov[rc[:,0],rc[:,1]]=1; return np.clip(res,0,255).astype(np.uint8),cov,B
def calm(V,N,w,n,B,off=4.2,k=0.85):      # (the points of the locks look where the forehead under them looks: a fringe is lit as one)
    a,r=B.polar(V); o=B.off(V); y=V[:,1]; m=(np.abs(a)<0.98)&(y>749.5)&(y<812)&(V[:,2]>15)&(o>2.0); e=0.02; q=np.clip(y,745,800); f=lambda a,y: basis(np.clip(a,-1.15,1.15),np.clip(y,728,806))@B.c; R=f(a,q); da=(f(a+e,q)-f(a-e,q))/(2*e); dy=(f(a,q+1)-f(a,q-1))/2; er=np.stack([np.sin(a),0*a,np.cos(a)],1); et=np.stack([np.cos(a),0*a,-np.sin(a)],1); g=er-et*(da/R)[:,None]-np.array([0,1.0,0])*dy[:,None]; g/=np.linalg.norm(g,axis=1,keepdims=True)
    g=g+np.array([0,0.10,0]); g/=np.linalg.norm(g,axis=1,keepdims=True); kk=k*m*sst(749.5,751,y)*(1-sst(796,812,y))*(1-sst(0.80,0.98,np.abs(a)))*sst(2.0,4.2,o); out=N*(1-kk[:,None])+g*kk[:,None]; return out/np.maximum(np.linalg.norm(out,axis=1,keepdims=True),1e-9),kk
def gutter(new,old,painted,used,r=4):      # the empty rows round an island take the island's edge as it is now
    from scipy.ndimage import distance_transform_edt as edt; d,(iy,ix)=edt(~painted.astype(bool),return_indices=True); m=(d>0)&(d<=r)&(used==0); o=new.copy(); o[m]=new[iy[m],ix[m]]; return o
if __name__=='__main__':
    h=Head('ryan'); Z=np.load('hair/make.npz'); w=Z['w']; f=h.P['face']; b=h.P['body']; fV,fN=Z['P'][w],Z['N'][w]; sheet=cv2.imread('hair/sheet1.png'); no=len(b['pos']); V=np.vstack([b['pos'],fV]); N=np.vstack([b['nor'],fN]); U=np.vstack([b['uv'],f['uv']]); T=np.vstack([b['ix'].astype(int),f['ix'].astype(int)+no])
    new,cov,B=fringe(V,N,U,T,sheet,say='full body'); np.save('hair/brow_c.npy',B.c)
    N1,kk=calm(V,N,None,None,B); np.savez('hair/calm.npz',N=N1,kk=kk,no=no); print('points of the locks turned:',(kk>0.02).sum())
    al=texels(U%1,T,*sheet.shape[:2]); used=np.zeros(sheet.shape[:2],np.uint8); used[al[:,0].astype(int)%sheet.shape[0],al[:,1].astype(int)%sheet.shape[1]]=1; wt=np.load('hair/wt1.npy')>0; new=gutter(new,sheet,cov.astype(bool)|wt,used); cv2.imwrite('hair/sheet2.png',new)
    k=(V[T][:,:,1].max(1)>690)&(V[T][:,:,2].max(1)>0); t=T[k]; R=[]
    for yaw,pit in ((0,0),(28,10),(0,35)):
        r=[]
        for s in (h.sheet,new):
            VV=V if s is new else np.vstack([b['pos'],f['pos']]); NN=N1 if s is new else np.vstack([b['nor'],f['nor']]); a_,b_=np.radians(yaw),np.radians(pit); Ry=np.array([[np.cos(a_),0,np.sin(a_)],[0,1,0],[-np.sin(a_),0,np.cos(a_)]]); Rx=np.array([[1,0,0],[0,np.cos(b_),-np.sin(b_)],[0,np.sin(b_),np.cos(b_)]]); C=np.array([-3.6,745,40]); RR=(Rx@Ry).T; v=(VV-C)@RR+C; I=raster(v,t,9,-85,80,700,800); r.append(shade(NN@RR,t,I[1],I[2],S=s,U=U,L=(-0.3,0.55,0.8)))
        R.append(np.hstack(r))
    cv2.imwrite('pic/fringe.png',np.vstack(R)); print(np.vstack(R).shape)
