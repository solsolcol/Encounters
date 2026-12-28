import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from throatfix import *; from draw import raster
def seen(V,W,M,T,L,jn,mm,yaws=(-30,0,30),out=None):
    c=L[T].mean(1); m=(np.abs(c[:,0])<170)&(c[:,1]>-300)&(c[:,1]<40)&(c[:,2]>-20); t=T[m]; u=np.unique(t); inv=np.zeros(len(V),int); inv[u]=np.arange(len(u)); t2=inv[t]; v=V[u]; w=W[u]; S=M[jn.index('Spine')]; q=posed(v,w,M); q=np.c_[q,np.ones(len(q))]@np.linalg.inv(S).T; q=q[:,:3]*mm; C=(V[u]*mm-L[u]).mean(0); q=q-C; q0=L[u]; tot=0; pics=[]
    for yw in yaws:
        a=np.radians(yw); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); A=q@R.T; B=q0@R.T; nz=np.cross(A[t2[:,1]]-A[t2[:,0]],A[t2[:,2]]-A[t2[:,0]])[:,2]; n0=np.cross(B[t2[:,1]]-B[t2[:,0]],B[t2[:,2]]-B[t2[:,0]])[:,2]
        Z,I,_=raster(A,t2,1.0,-100,100,-230,-40); bk=(I>=0)&(nz[I]<0)&(n0[I]>0); tot+=bk.sum(); pics.append(bk)
    return int(tot)
if __name__=='__main__':
    P=[('now',None),('0-90',dict(a=0,b=90)),('0-120',dict(a=0,b=120)),('0-150',dict(a=0,b=150)),('0-120d',dict(a=0,b=120,y0=-360,y1=-240)),('0-150d',dict(a=0,b=150,y0=-360,y1=-240))]
    for who in sys.argv[1:]:
        f=H+'final/'+FILE[who]+'.glb'; V,W,pt,jn,ibm,J=crack.read(f); T=tris(f); mm=1700/np.ptp(V[:,1]); ts=[t for t in BN if who in BN[t]['who']]; print(who,ts)
        for nm,p in P: W2,L,k=throat(V,W,jn,ibm,**(p or {})); w=W if p is None else W2; r=[seen(V,w,mats(t,who,jn),T,L,jn,mm) for t in ts]; print('   %-7s %5d worst %4d  '%(nm,sum(r),max(r)),r,flush=True)
