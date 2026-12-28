# slit.py <glb> ... : where the skin's own open edges, shut at rest, come apart when the head is turned, bowed or lifted
import sys,os,numpy as np; from scipy.spatial import cKDTree; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); import crack,json,subprocess,tempfile
def tris(f):
    T=tempfile.mkdtemp(); P=T+'/x'; subprocess.run(['node',crack.R+'/tools/clothio.mjs','read',f,P],check=True,env=dict(os.environ,ENC_DEPS='/home/user/deps',AGAIN='1'),stdout=subprocess.DEVNULL); J=json.load(open(P+'.json')); o=0; t=[]
    for n,p in enumerate(J['parts']): t.append(np.fromfile('%s.%d.idx'%(P,n),np.uint32).reshape(-1,3).astype(int)+o); o+=p['n']
    subprocess.run(['rm','-rf',T]); return np.vstack(t)
def segd(p,a,b):
    ab=b-a; t=np.clip(((p-a)*ab).sum(1)/np.maximum((ab*ab).sum(1),1e-12),0,1); return np.linalg.norm(p-(a+ab*t[:,None]),axis=1)
for f in sys.argv[1:]:
    V,W,pt,jn,ibm,J=crack.read(f); T=tris(f); ix=jn.index; C=np.linalg.inv(ibm[ix('Head')].T)[:3,3]; K=np.linalg.inv(ibm[ix('neck')].T)[:3,3]; mm=1700/np.ptp(V[:,1]); X=V*mm; C=C*mm; K=K*mm
    ok=np.array([n not in ('mouth','lid','lash','fxd') for n in pt]); y=X[:,1]-C[1]; zone=ok&(y>-190)&(y<40); T=T[zone[T].all(1)]
    # weld by place
    key=np.round(X/0.02).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); w=inv[T]; w=w[(w[:,0]!=w[:,1])&(w[:,1]!=w[:,2])&(w[:,0]!=w[:,2])]
    E=np.vstack([w[:,[0,1]],w[:,[1,2]],w[:,[2,0]]]); e=np.sort(E,1); u,cn=np.unique(e,axis=0,return_counts=True); B=u[cn==1]; rep=np.zeros(inv.max()+1,int); rep[inv]=np.arange(len(inv)); 
    HD=[jn.index(k) for k in ('Head','head_end','headfront') if k in jn]; hh=W[:,HD].sum(1); nk=W[:,ix('neck')]
    def pose(yaw,pit,rol):
        a,b,c=np.radians([yaw,pit,rol]); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])@np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]])@np.array([[np.cos(c),-np.sin(c),0],[np.sin(c),np.cos(c),0],[0,0,1]])
        h=lambda s: (lambda Q: Q)(None)
        # half the turn at the neck, the whole at the head
        from scipy.spatial.transform import Rotation as Ro; r=Ro.from_matrix(R); Rn=Ro.from_rotvec(r.as_rotvec()*0.5).as_matrix(); Pn=(X-K)@Rn.T+K; C2=(C-K)@Rn.T+K; Ph=(X-C)@R.T+C2; return X*(1-hh-nk)[:,None]+Pn*nk[:,None]+Ph*hh[:,None]
    bv=np.unique(B); print(os.path.basename(f),'open edges',len(B),'points on them',len(bv))
    # rest: which open edge (not its own) lies nearest each open point
    mid=(X[rep[B[:,0]]]+X[rep[B[:,1]]])/2; tr=cKDTree(mid); d,i=tr.query(X[rep[bv]],k=24); near=[]
    for q,(p,ii) in enumerate(zip(bv,i)):
        ii=ii[(B[ii]!=p).all(1)]; dd=segd(X[rep[p]][None].repeat(len(ii),0),X[rep[B[ii,0]]],X[rep[B[ii,1]]]); k=np.argmin(dd); near.append((ii[k],dd[k]))
    near=np.array(near); shut=near[:,1]<0.25; print('  points shut on another open edge at rest:',shut.sum())
    for ps in ((0,-25,0),(0,-20,18),(0,-20,-18),(35,0,0),(-35,0,0)):
        Q=pose(*ps); pq=Q[rep[bv]]; ed=B[near[:,0].astype(int)]; g=segd(pq,Q[rep[ed[:,0]]],Q[rep[ed[:,1]]]); bad=shut&(g>0.4); 
        o=np.argsort(-np.where(shut,g,0))[:5]; print('  pose yaw %d pitch %d roll %d: come apart by over 0.4 mm: %d; worst'%(ps+(bad.sum(),)),[(round(g[k],2),)+tuple(int(v) for v in (X[rep[bv[k]]]-C)) for k in o])
