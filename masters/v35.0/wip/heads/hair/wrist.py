# wrist.py <out.png> <file.glb> ... : each one's two wrists from the palm's side and the back's, paint and shape
import sys,os,json,subprocess,tempfile,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from draw import raster,shade; ROOT='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree'; R=[]
for f in sys.argv[2:]:
    P=tempfile.mkdtemp()+'/b'; subprocess.run(['node',ROOT+'/tools/clothio.mjs','read',os.path.abspath(f),P],check=True,env={**os.environ,'AGAIN':'1'}); J=json.load(open(P+'.json')); jn=J['joints']; ibm=np.fromfile(P+'.ibm',np.float32).reshape(-1,4,4); at=lambda n: np.linalg.inv(ibm[jn.index(n)].T)[:3,3]; V=np.fromfile(P+'.0.pos',np.float32).reshape(-1,3); T=np.fromfile(P+'.0.idx',np.uint32).reshape(-1,3).astype(int); U=np.fromfile(P+'.0.uv',np.float32).reshape(-1,2); S=cv2.imread(P+'.img') if os.path.exists(P+'.img') else None
    mm=1700/(V[:,1].max()-V[:,1].min()); r=[]
    for s in ('Right','Left'):
        H,E=at(s+'Hand'),at(s+'ForeArm'); ax=(H-E)/np.linalg.norm(H-E); k=np.where((np.linalg.norm(V-H,axis=1)*mm<110))[0]; far=V[k]-H; u=np.linalg.svd(far-ax*(far@ax)[:,None]-0,full_matrices=False)[2][0]; u-=ax*(u@ax); u/=np.linalg.norm(u); n=np.cross(ax,u)
        for sg in (1,-1):
            B=np.stack([u*sg,-ax,n*sg]) ; B[2]=np.cross(B[0],B[1]); v=(V-H)@B.T*mm; t=T[(np.linalg.norm(V[T].mean(1)-H,axis=1)*mm<140)]; N=np.zeros_like(v); fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); [np.add.at(N,t[:,j],fn) for j in range(3)]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; I=raster(v,t,4,-55,55,-100,70); r+= [shade(N,t,I[1],I[2],S=S,U=U,L=(-0.3,0.5,0.8))]
        r+=[shade(N,t,I[1],I[2],L=(-0.3,0.5,0.8))]
    R.append(np.hstack(r)); print(os.path.basename(f),S.shape)
cv2.imwrite(sys.argv[1],np.vstack(R)); print(np.vstack(R).shape)
