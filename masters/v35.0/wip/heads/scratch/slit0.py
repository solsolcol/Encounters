import numpy as np,os,json,subprocess,tempfile,crack
def tris(f):
    T=tempfile.mkdtemp(); P=T+'/x'; subprocess.run(['node',crack.R+'/tools/clothio.mjs','read',f,P],check=True,env=dict(os.environ,ENC_DEPS='/home/user/deps',AGAIN='1'),stdout=subprocess.DEVNULL); J=json.load(open(P+'.json')); o=0; t=[]
    for n,p in enumerate(J['parts']): t.append(np.fromfile('%s.%d.idx'%(P,n),np.uint32).reshape(-1,3).astype(int)+o); o+=p['n']
    subprocess.run(['rm','-rf',T]); return np.vstack(t)
