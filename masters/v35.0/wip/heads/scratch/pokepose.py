# pokepose.py <head .glb> ... : with the head turned, bowed and lifted on its neck (nothing moving in the face), how much of the mouth's inside stands before the skin, seen along the face's own front and 35 degrees to either side: square millimetres
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from posed import *; from slit0 import tris; from scipy.spatial.transform import Rotation as Ro
def ras(Q,T,k,box):
    x0,x1,y0,y1=box; W,H=int((x1-x0)*k),int((y1-y0)*k); Z=np.full((H,W),-1e9); t=Q[T]; mn=t[:,:,:2].min(1); mx=t[:,:,:2].max(1); ok=np.where((mx[:,0]>x0)&(mn[:,0]<x1)&(mx[:,1]>y0)&(mn[:,1]<y1))[0]
    for i in ok:
        a_,b,c=t[i]; xa,xb=max(0,int((mn[i,0]-x0)*k)),min(W,int((mx[i,0]-x0)*k)+2); ya,yb=max(0,int((y1-mx[i,1])*k)),min(H,int((y1-mn[i,1])*k)+2)
        if xb<=xa or yb<=ya: continue
        X_,Y_=np.meshgrid((np.arange(xa,xb)+.5)/k+x0,y1-(np.arange(ya,yb)+.5)/k); d=(b[1]-c[1])*(a_[0]-c[0])+(c[0]-b[0])*(a_[1]-c[1])
        if abs(d)<1e-9: continue
        u=((b[1]-c[1])*(X_-c[0])+(c[0]-b[0])*(Y_-c[1]))/d; v=((c[1]-a_[1])*(X_-c[0])+(a_[0]-c[0])*(Y_-c[1]))/d; q=1-u-v; m=(u>=0)&(v>=0)&(q>=0); z=u*a_[2]+v*b[2]+q*c[2]; zz=Z[ya:yb,xa:xb]; m&=z>zz; zz[m]=z[m]
    return Z
def test(V,W,pt,jn,ibm,T,yaws=(0,-35,35),poses=((0,0,0),(35,0,0),(-35,0,0),(0,25,0),(0,-20,0),(25,15,8),(-25,15,-8),(45,10,0))):
    mm=1700/np.ptp(V[:,1]); at=lambda n: np.linalg.inv(ibm[jn.index(n)].T)[:3,3]*mm; C,K=at('Head'),at('neck'); X=V*mm; HD=[jn.index(k) for k in ('Head','head_end','headfront') if k in jn]; hh=W[:,HD].sum(1); nk=W[:,jn.index('neck')]; mo=pt=='mouth'; fa=pt=='face'; c=(X[mo].min(0)+X[mo].max(0))/2; near=np.abs(X-c).max(1)<55; TF=T[(fa&near)[T].all(1)]; TM=T[mo[T].all(1)]; r=[]
    for yw,pi,ro in poses:
        R=Ro.from_euler('yxz',[yw,pi,ro],degrees=True); Rn=Ro.from_rotvec(R.as_rotvec()*0.5).as_matrix(); Rm=R.as_matrix(); Pn=(X-K)@Rn.T+K; C2=(C-K)@Rn.T+K; Ph=(X-C)@Rm.T+C2; Q=X*(1-hh-nk)[:,None]+Pn*nk[:,None]+Ph*hh[:,None]; H=(Q-C2)@Rm+C-c      # (back into the head's own space, round the mouth)
        s=[]
        for y in yaws: a=np.radians(y); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); G=H@Ry.T; zf,zm=ras(G,TF,2.0,(-30,30,-45,30)),ras(G,TM,2.0,(-30,30,-45,30)); s.append(round(float((zm>zf+0.02).sum()/4),1))
        r.append(((yw,pi,ro),s))
    return r
if __name__=='__main__':
    for f in sys.argv[1:]: V,W,pt,jn,ibm,J=crack.read(f); T=tris(f); print(f.split('/')[-1]); print('   ',test(V,W,pt,jn,ibm,T),flush=True)
