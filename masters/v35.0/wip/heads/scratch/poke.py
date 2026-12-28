# poke.py <opened head .glb> : for each movement (and pairs), how much of the mouth's piece stands before the skin of the chin and the lips, seen from in front and from either side
import sys,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from flip import load
def ras(X,T,k,box,yaw):
    a=np.radians(yaw); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Q=X@R.T; x0,x1,y0,y1=box; W,H=int((x1-x0)*k),int((y1-y0)*k); Z=np.full((H,W),-1e9); t=Q[T]; mn=t[:,:,:2].min(1); mx=t[:,:,:2].max(1); ok=np.where((mx[:,0]>x0)&(mn[:,0]<x1)&(mx[:,1]>y0)&(mn[:,1]<y1))[0]
    for i in ok:
        a_,b,c=t[i]; xa,xb=max(0,int((mn[i,0]-x0)*k)),min(W,int((mx[i,0]-x0)*k)+2); ya,yb=max(0,int((y1-mx[i,1])*k)),min(H,int((y1-mn[i,1])*k)+2)
        if xb<=xa or yb<=ya: continue
        X_,Y_=np.meshgrid((np.arange(xa,xb)+.5)/k+x0,y1-(np.arange(ya,yb)+.5)/k); d=(b[1]-c[1])*(a_[0]-c[0])+(c[0]-b[0])*(a_[1]-c[1])
        if abs(d)<1e-9: continue
        u=((b[1]-c[1])*(X_-c[0])+(c[0]-b[0])*(Y_-c[1]))/d; v=((c[1]-a_[1])*(X_-c[0])+(a_[0]-c[0])*(Y_-c[1]))/d; q=1-u-v; m=(u>=0)&(v>=0)&(q>=0); z=u*a_[2]+v*b[2]+q*c[2]; zz=Z[ya:yb,xa:xb]; m&=z>zz; zz[m]=z[m]
    return Z
r=load(sys.argv[1]); P,T,G,names=r['face']; M,TM,GM,nm=r['mouth']; c=(M.min(0)+M.max(0))/2; mm=24.0/((M[:,0].max()-M[:,0].min())/2); print(len(names),len(nm),names==nm); 
def X(P,G,nms,w):
    X=(P-c)*mm
    for n,k in w.items():
        for m in ([n] if n in nms else [n+'Left',n+'Right']):
            if m in nms: X=X+k*G[nms.index(m)]*mm
    return X
box=(-24,24,-42,16); zf=np.abs(((P-c)*mm)[T].mean(1)[:,0])<40; TF=T[zf&(((P-c)*mm)[T].mean(1)[:,1]>-60)&(((P-c)*mm)[T].mean(1)[:,1]<30)]
def poke(w,yaws=(0,)):
    A,B=X(P,G,names,w),X(M,GM,nm,w); o=[]
    for y in yaws:
        zf_,zm=ras(A,TF,2.0,box,y),ras(B,TM,2.0,box,y); s=zm>zf_+0.02; ys,xs=np.where(s); low=s.copy(); low[:int((box[3]+6)*2)]=False; o.append((round(s.sum()/4,1),round(low.sum()/4,1)))      # (all of it; below the lower lip)
    return o
if __name__=='__main__':
    print('at rest',poke({},(0,-35,35)))
    for n in sorted({x.replace('Left','').replace('Right','') for x in names}):
        if n.startswith(('eye','brow','fold','look','nose','cheek')): continue
        a=poke({n:0.6}); 
        if a[0][0]>0.5: print('%-18s .6: seen before the skin %s sq mm, below the lip %s'%(n,*a[0]))
    for w in ({'mouthSmile':-.25},{'mouthFrown':.4},{'mouthFrown':.4,'mouthSmile':-.25,'mouthShrugLower':.2},{'mouthPress':.35,'mouthShrugLower':.12},{'jawOpen':.075,'mouthStretch':.1},{'jawOpen':.1,'mouthFrown':.3},{'mouthStretch':.3,'mouthFrown':.4}): print(w,poke(w,(0,-35,35)))
