import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from posed import *
from slit0 import tris
sst=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def throat(V,W,jn,ibm,a=15,b=110,y0=-260,y1=-180,y2=-45,y3=-10):
    mm=1700/np.ptp(V[:,1]); C=np.linalg.inv(ibm[jn.index('Head')].T)[:3,3]; N=np.linalg.inv(ibm[jn.index('neck')].T)[:3,3]; L=(V-C)*mm; x=(V[:,0]-N[0])*mm; y=L[:,1]; z=L[:,2]
    k=(1-sst(a,b,np.abs(x)))*sst(y0,y1,y)*(1-sst(y2,y3,y))*sst(-10,30,z); S=[jn.index(n) for n in ('LeftShoulder','RightShoulder') if n in jn]; sp=[jn.index(n) for n in ('Spine','Spine01','Spine02') if n in jn]; W2=W.copy(); take=W[:,S]*k[:,None]; W2[:,S]-=take; t=take.sum(1); have=W[:,sp].sum(1); r=np.where((have>0.02)[:,None],W[:,sp]/np.maximum(have,1e-6)[:,None],np.array([1.0]+[0.0]*(len(sp)-1))[None]); W2[:,sp]+=r*t[:,None]; return W2,L,k
def turned(V,W,M,T,L,box=((-110,110),(-230,-40),(10,400))):
    c=L[T].mean(1); m=np.all([(c[:,i]>box[i][0])&(c[:,i]<box[i][1]) for i in range(3)],axis=0); t=T[m]; u=np.unique(t); inv=np.zeros(len(V),int); inv[u]=np.arange(len(u)); t2=inv[t]; v=V[u]; w=W[u]; n0=np.cross(v[t2[:,1]]-v[t2[:,0]],v[t2[:,2]]-v[t2[:,0]]); vn=np.zeros_like(v); [np.add.at(vn,t2[:,k],n0) for k in range(3)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-20
    q=posed(v,w,M); n1=np.cross(q[t2[:,1]]-q[t2[:,0]],q[t2[:,2]]-q[t2[:,0]]); qn=np.einsum('ij,jkl,il->ik',w,M[:,:3,:3],vn); d=(n1*qn[t2].mean(1)).sum(1); a=np.linalg.norm(n1,axis=1)/2*1e6; return a[d<0].sum()
if __name__=='__main__':
    for who in sys.argv[1:]:
        f=H+'final/'+FILE[who]+'.glb'; V,W,pt,jn,ibm,J=crack.read(f); T=tris(f); r=[]
        ts=[t for t in BN if who in BN[t]['who']]
        for nm,p in (('now',None),('15-110',dict(a=15,b=110)),('30-130',dict(a=30,b=130)),('0-90',dict(a=0,b=90)),('40-90',dict(a=40,b=90))):
            W2,L,k=throat(V,W,jn,ibm,**(p or {})); w=W if p is None else W2; r.append((nm,[round(float(turned(V,w,mats(t,who,jn),T,L)),1) for t in ts]))
        print(who,ts); [print('   %-7s total %7.1f worst %6.1f  '%(n,sum(v),max(v)),v) for n,v in r]
