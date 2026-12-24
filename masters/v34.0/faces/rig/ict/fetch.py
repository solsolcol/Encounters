import json, subprocess, numpy as np, os, sys
from concurrent.futures import ThreadPoolExecutor
B='https://raw.githubusercontent.com/USC-ICT/ICT-FaceKit/master/FaceXModel/'; J=json.load(open('vertex_indices.json')); names=J['expressions']+['identity%03d'%i for i in range(100)]
def V(p): return np.array([l.split()[1:4] for l in open(p) if l.startswith('v ')], np.float32)
def one(n):
    p='raw/%s.obj'%n
    for t in range(4):
        r=subprocess.run(['curl','-sS','-m','90','-f','-o',p,B+n+'.obj'],capture_output=True,text=True)
        if r.returncode==0: break
    else: return n,None
    v=V(p); os.unlink(p); return n,v
N=V('raw/generic_neutral_mesh.obj'); f=[l.split()[1:] for l in open('raw/generic_neutral_mesh.obj') if l.startswith('f ')]; vt=np.array([l.split()[1:3] for l in open('raw/generic_neutral_mesh.obj') if l.startswith('vt ')],np.float32)
Q=np.full((len(f),4),-1,np.int32); QT=Q.copy()
for i,q in enumerate(f):
    for j,s in enumerate(q[:4]): a=s.split('/'); Q[i,j]=int(a[0])-1; QT[i,j]=int(a[1])-1
print('neutral',N.shape,'faces',len(f),'tris',(Q[:,3]<0).sum(),'over 4',sum(len(q)>4 for q in f))
with ThreadPoolExecutor(5) as ex: got=dict(ex.map(one,names))
bad=[k for k,v in got.items() if v is None or v.shape!=N.shape]; print('failed',bad)
np.savez_compressed('ict.npz',neutral=N,quads=Q,quadsT=QT,vt=vt,exp=np.stack([got[n]-N for n in J['expressions']]).astype(np.float32),expN=np.array(J['expressions']),idm=np.stack([got['identity%03d'%i]-N for i in range(100)]).astype(np.float32))
print('saved',os.path.getsize('ict.npz')/1e6,'MB')
