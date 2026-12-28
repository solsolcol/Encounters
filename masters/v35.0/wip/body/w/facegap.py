import sys; sys.path.insert(0,'.'); import glb,inv,view,slice as sl,numpy as np
# the face part of a moving head: how near its lower edge comes to cloth (by the body's own paint), and where
import subprocess,json,os
S='/tmp/claude-0/s/917798009212/scratchpad'; T=S+'/ag/body/tree'
JS=open('glb.py').read().split("JS=r'''")[1].split("'''")[0].replace("const p=prims[0];","const p=prims[+(process.env.PRIM||0)];").replace("p.getAttribute('TEXCOORD_0')","(p.getAttribute('TEXCOORD_0')||p.getAttribute('POSITION'))")
open(T+'/tools/.dumpprim.mjs','w').write(JS)
def loadprim(path,k):
    o=S+f'/ag/body/w/npz/{os.path.basename(path)[:-4]}-prim{k}'
    if not os.path.exists(o+'.json'):
        r=subprocess.run(['node',T+'/tools/.dumpprim.mjs',path,o],capture_output=True,text=True,cwd=T,env=dict(os.environ,PRIM=str(k)))
        if r.returncode: sys.exit(r.stderr)
    m=json.load(open(o+'.json')); g=lambda n,t,c:np.fromfile(o+'.'+n,t).reshape(-1,c)
    return {'meta':m,'pos':g('pos','<f4',3).astype(float),'nrm':g('nrm','<f4',3).astype(float),'uv':g('uv','<f4',2).astype(float),'w':g('w','<f4',4).astype(float),'j':g('j','<u2',4).astype(int),'idx':g('idx','<u4',3).astype(int),'ibm':g('ibm','<f4',16).astype(float).reshape(-1,4,4).transpose(0,2,1),'joints':m['joints'],'img':o+'.img','o':o}
if __name__=='__main__':
    from scipy.spatial import cKDTree
    for k in ['p53lilyhf','p54ryanhf','p54meilinghf','p53desmondhf','p54bennyhf','p54rosehf','p54jasonhf']:
        F=loadprim(S+'/ag/heads/nine/'+k+'.glb',1); B,G=glb.pose(F); X=glb.skin(F,B); I=F['idx']; key=np.round(X*1e5).astype(np.int64); _,iv=np.unique(key,axis=0,return_inverse=True); iv=iv.ravel(); E=np.sort(np.concatenate([iv[I[:,[0,1]]],iv[I[:,[1,2]]],iv[I[:,[2,0]]]]),1); u,c=np.unique(E,axis=0,return_counts=True); b=np.unique(u[c==1]); P=np.zeros((iv.max()+1,3)); P[iv]=X; Q=P[b]; J=F['joints']; ny=G[J.index('neck')][:3,3]; q=Q[Q[:,1]<ny[1]+.06]
        print(k,'edge points',len(b),'of which low',len(q),'| from the neck joint: y',((q[:,1]-ny[1])*100).min().round(1),((q[:,1]-ny[1])*100).max().round(1),'cm; x',(q[:,0].min()*100).round(1),(q[:,0].max()*100).round(1),'z',(q[:,2].min()*100).round(1),(q[:,2].max()*100).round(1)); np.save('edge-'+k+'.npy',q)
