# crack.py <glb> ... : places where two points of a body share a place and not their ties (a slit opens there as it moves)
import sys,os,json,subprocess,tempfile,numpy as np
from scipy.spatial import cKDTree
R='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree'
def read(f):
    T=tempfile.mkdtemp(); P=T+'/x'; subprocess.run(['node',R+'/tools/clothio.mjs','read',f,P],check=True,env=dict(os.environ,ENC_DEPS='/home/user/deps',AGAIN='1'),stdout=subprocess.DEVNULL); J=json.load(open(P+'.json')); jn=J['joints']; V,W,pt=[],[],[]
    for n,p in enumerate(J['parts']):
        pos=np.fromfile('%s.%d.pos'%(P,n),np.float32).reshape(-1,3); w=np.fromfile('%s.%d.w'%(P,n),np.float32).reshape(-1,4); z=os.path.getsize('%s.%d.j'%(P,n))//(len(pos)*4); j=np.fromfile('%s.%d.j'%(P,n),{1:np.uint8,2:np.uint16,4:np.float32}[z]).reshape(-1,4).astype(int)
        M=np.zeros((len(pos),len(jn))); [np.add.at(M,(np.arange(len(pos)),j[:,k]),w[:,k]) for k in range(4)]; V.append(pos); W.append(M); pt+= [p['name']]*len(pos)
    ibm=np.fromfile(P+'.ibm',np.float32).reshape(-1,4,4); subprocess.run(['rm','-rf',T]); return np.vstack(V).astype(float),np.vstack(W),np.array(pt),jn,ibm,J
if __name__=='__main__':
    for f in sys.argv[1:]:
        V,W,pt,jn,ibm,J=read(f); ix=jn.index; C=np.linalg.inv(ibm[ix('Head')].T)[:3,3]; hgt=np.ptp(V[:,1]); mm=1700/hgt; t=cKDTree(V*mm); pr=t.query_pairs(0.12,output_type='ndarray'); skin=np.array([n not in ('mouth','lid','lash') for n in pt]); pr=pr[skin[pr].all(1)]
        d=np.abs(W[pr[:,0]]-W[pr[:,1]]).sum(1)/2; bad=d>0.02; q=V[pr[bad][:,0]]*mm; print(os.path.basename(f),len(V),'pairs',len(pr),'apart by more than 2 in 100:',bad.sum(),'worst %.2f'%(d.max() if len(d) else 0))
        if bad.any():
            y=q[:,1]-C[1]*mm; x=q[:,0]-C[0]*mm; z=q[:,2]-C[2]*mm
            o=np.argsort(-d[bad])[:6]; print('   worst at (x,y,z from the head bone, mm):',[(int(x[k]),int(y[k]),int(z[k]),round(d[bad][k],2),pt[pr[bad][k,0]],pt[pr[bad][k,1]]) for k in o]); nk=(y>-170)&(y<20); print('   between throat and collar:',nk.sum())
