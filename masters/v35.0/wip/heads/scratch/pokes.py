# pokes.py <who> <opened head> [n] : at the shapes the mouth is given in this chapter's own lines, is there any piece of the mouth's inside seen through the skin anywhere but between the lips? (straight on and 40 degrees to either side; what is found: how large, where, in millimetres from the mouth's middle)
import sys,json,gzip,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from flip import load; from scipy import ndimage as nd
who,f=sys.argv[1:3]; N=int(sys.argv[3]) if len(sys.argv)>3 else 26; r=load(f); P,T,G,names=r['face']; M,TM,GM,nm=r['mouth']; c=(M.min(0)+M.max(0))/2; mm=24.0/((M[:,0].max()-M[:,0].min())/2)
Q=json.load(gzip.open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/masters/v34.0/faces/data/e5c4-moments.json.gz'))[who]; W=np.array(Q['all'])[:,1:] if len(Q['all'][0])==len(Q['names'])+1 else np.array(Q['all']); nq=Q['names']; ji=nq.index('jawOpen')
# the shapes furthest from one another
sel=[int(np.argmax(W[:,ji]))]; d=np.linalg.norm(W-W[sel[0]],axis=1)
while len(sel)<min(N,len(W)): i=int(np.argmax(d)); sel.append(i); d=np.minimum(d,np.linalg.norm(W-W[i],axis=1))
def ras(X,T,k,box,yaw):
    a=np.radians(yaw); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Q_=X@R.T; x0,x1,y0,y1=box; Wd,H=int((x1-x0)*k),int((y1-y0)*k); Z=np.full((H,Wd),-1e9); t=Q_[T]; mn=t[:,:,:2].min(1); mx=t[:,:,:2].max(1); ok=np.where((mx[:,0]>x0)&(mn[:,0]<x1)&(mx[:,1]>y0)&(mn[:,1]<y1))[0]
    for i in ok:
        a_,b,c_=t[i]; xa,xb=max(0,int((mn[i,0]-x0)*k)),min(Wd,int((mx[i,0]-x0)*k)+2); ya,yb=max(0,int((y1-mx[i,1])*k)),min(H,int((y1-mn[i,1])*k)+2)
        if xb<=xa or yb<=ya: continue
        X_,Y_=np.meshgrid((np.arange(xa,xb)+.5)/k+x0,y1-(np.arange(ya,yb)+.5)/k); d=(b[1]-c_[1])*(a_[0]-c_[0])+(c_[0]-b[0])*(a_[1]-c_[1])
        if abs(d)<1e-9: continue
        u=((b[1]-c_[1])*(X_-c_[0])+(c_[0]-b[0])*(Y_-c_[1]))/d; v=((c_[1]-a_[1])*(X_-c_[0])+(a_[0]-c_[0])*(Y_-c_[1]))/d; q=1-u-v; m=(u>=0)&(v>=0)&(q>=0); z=u*a_[2]+v*b[2]+q*c_[2]; zz=Z[ya:yb,xa:xb]; m&=z>zz; zz[m]=z[m]
    return Z
near=(np.abs(((P-c)*mm)[T].mean(1))<[42,55,60]).all(1); TF=T[near]; k=3.0; box=(-34,34,-46,24); found=[]
for i in sel:
    w=W[i]; X=(P-c)*mm; Y=(M-c)*mm
    for n,v in zip(nq,w):
        if abs(v)<1e-3: continue
        if n in names: X=X+v*G[names.index(n)]*mm
        if n in nm: Y=Y+v*GM[nm.index(n)]*mm
    for yaw in (0,-40,40):
        s=ras(Y,TM,k,box,yaw)>ras(X,TF,k,box,yaw)+0.02
        if not s.any(): continue
        L,n=nd.label(nd.binary_dilation(s,iterations=1)); big=int(np.argmax(np.bincount(L[s],minlength=n+1)[1:]))+1
        for j in range(1,n+1):
            q=s&(L==j); a=q.sum()/k/k
            if j==big or a<0.12: continue
            ys,xs=np.where(q); found.append((round(a,2),i,yaw,round(xs.mean()/k+box[0],1),round(box[3]-ys.mean()/k,1)))
found.sort(reverse=True); print(who,len(sel),'shapes: pieces away from the opening:',len(found),found[:8])
