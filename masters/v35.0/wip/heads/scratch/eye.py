# eye.py <who> <file> <out.png> <side -1|1> [lookX lookY] ... : the eye as its skin is painted, straight on, for several looks; and how far from the iris' middle the look carries the skin
import sys,subprocess,numpy as np,cv2,os
who,f,out,sd=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]); looks=[tuple(float(v) for v in a.split(',')) for a in sys.argv[5:]] or [(0,0)]
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; o=H+'scratch/eye/'+who
if not os.path.exists(o+'.pos'):
    subprocess.run(['node',H+'tree/tools/face/listpack.mjs',f,o+'.glb','--open'],check=True,stdout=subprocess.DEVNULL); print(subprocess.run(['node',H+'scratch/fldump.mjs',o+'.glb',o],check=True,capture_output=True,text=True).stdout[:200]); os.remove(o+'.glb')
P=np.fromfile(o+'.pos',np.float32).reshape(-1,3); U=np.fromfile(o+'.uv',np.float32).reshape(-1,2); T=np.fromfile(o+'.idx',np.uint32).reshape(-1,3); X=np.fromfile(o+'.lookX',np.float32).reshape(-1,3); Y=np.fromfile(o+'.lookY',np.float32).reshape(-1,3); im=cv2.imdecode(np.fromfile(o+'.img',np.uint8),1)
mv=np.abs(X[:,0]); on=mv>0.92*mv.max(); ec=P[on].mean(0); side=(P[:,0]-ec[0])*sd>0; c=P[on&side].mean(0); io=abs(P[on&(P[:,0]>ec[0])].mean(0)[0]-P[on&(P[:,0]<ec[0])].mean(0)[0]); mm=63.0/io
Q=(P-c)*mm; rr=np.hypot(Q[:,0],Q[:,1]); fr=side&(Q[:,2]>-9)&(rr<13); print(who,'mm a unit %.1f; the look at its most carries the iris %.2f mm across, %.2f up'%(mm,np.abs(X[on&side]).max(0)[0]*mm,np.abs(Y[on&side]).max(0)[1]*mm))
for a,b in ((0,1),(1,2),(2,3),(3,4),(4,4.5),(4.5,5),(5,5.5),(5.5,6),(6,6.5),(6.5,7),(7,8),(8,10)):
    m=fr&(rr>=a)&(rr<b); L=im[(U[m,1]%1*im.shape[0]).astype(int),(U[m,0]%1*im.shape[1]).astype(int)].mean(1) if m.any() else [0]; print('  %.1f to %.1f mm from the middle of what moves: carried %.2f of the way (least %.2f), the paint %.0f'%(a,b,(mv[m]/mv.max()).mean() if m.any() else 0,(mv[m]/mv.max()).min() if m.any() else 0,np.median(L)))
def ras(Z,k=40,w=15,h=9):
    W,Hh=2*w*k,2*h*k; zb=np.full((Hh,W),-1e9); o=np.zeros((Hh,W,3),np.uint8); t=Z[T]; mn=t[:,:,:2].min(1); mx=t[:,:,:2].max(1); ok=np.where((mx[:,0]>-w)&(mn[:,0]<w)&(mx[:,1]>-h)&(mn[:,1]<h)&(t[:,:,2].max(1)>-14))[0]
    for i in ok:
        a,b,c_=t[i]; xa,xb=max(0,int((mn[i,0]+w)*k)),min(W,int((mx[i,0]+w)*k)+2); ya,yb=max(0,int((h-mx[i,1])*k)),min(Hh,int((h-mn[i,1])*k)+2)
        if xb<=xa or yb<=ya: continue
        X_,Y_=np.meshgrid((np.arange(xa,xb)+.5)/k-w,h-(np.arange(ya,yb)+.5)/k); d=(b[1]-c_[1])*(a[0]-c_[0])+(c_[0]-b[0])*(a[1]-c_[1])
        if d<=1e-9: continue
        u=((b[1]-c_[1])*(X_-c_[0])+(c_[0]-b[0])*(Y_-c_[1]))/d; v=((c_[1]-a[1])*(X_-c_[0])+(a[0]-c_[0])*(Y_-c_[1]))/d; q=1-u-v; m=(u>=-1e-6)&(v>=-1e-6)&(q>=-1e-6); z=u*a[2]+v*b[2]+q*c_[2]; zz=zb[ya:yb,xa:xb]; m&=z>zz; zz[m]=z[m]; uv=U[T[i]]; uu=u*uv[0,0]+v*uv[1,0]+q*uv[2,0]; vv=u*uv[0,1]+v*uv[1,1]+q*uv[2,1]; o[ya:yb,xa:xb][m]=im[(vv[m]%1*im.shape[0]).astype(int)%im.shape[0],(uu[m]%1*im.shape[1]).astype(int)%im.shape[1]]
    return o
cv2.imwrite(out,np.vstack([cv2.putText(ras((P+a*X+b*Y-c)*mm).copy(),'%s look %.2f %.2f'%(who,a,b),(10,30),0,.8,(0,255,255),2) for a,b in looks]))
