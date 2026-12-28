import sys,os,json,subprocess,tempfile,numpy as np,cv2,crack
def full(f):
    T=tempfile.mkdtemp(); P=T+'/x'; subprocess.run(['node',crack.R+'/tools/clothio.mjs','read',f,P],check=True,env=dict(os.environ,ENC_DEPS='/home/user/deps',AGAIN='1'),stdout=subprocess.DEVNULL); J=json.load(open(P+'.json')); o=0; t=[]; uv=[]
    for n,p in enumerate(J['parts']): t.append(np.fromfile('%s.%d.idx'%(P,n),np.uint32).reshape(-1,3).astype(int)+o); o+=p['n']; uv.append(np.fromfile('%s.%d.uv'%(P,n),np.float32).reshape(-1,2) if os.path.exists('%s.%d.uv'%(P,n)) else np.zeros((p['n'],2),np.float32))
    im=cv2.imdecode(np.fromfile(P+'.img',np.uint8),cv2.IMREAD_COLOR) if os.path.exists(P+'.img') else None; subprocess.run(['rm','-rf',T]); return np.vstack(t),np.vstack(uv),im,J
