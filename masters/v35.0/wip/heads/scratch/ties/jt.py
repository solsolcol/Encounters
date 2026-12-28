import json,numpy as np,sys,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from draw import raster,shade; from scipy.spatial import cKDTree
SC=810.0; J=json.load(open('m.json')); jn=J['joints']; V=[];W=[];T=[];Q=[];o=0; hd=[jn.index(k) for k in ('Head','head_end','headfront')]
import os
for n in (0,1):
    pos=np.fromfile('m.%d.pos'%n,np.float32).reshape(-1,3)*SC; w=np.fromfile('m.%d.w'%n,np.float32).reshape(-1,4); sz=os.path.getsize('m.%d.j'%n)/(len(pos)*4); j=np.fromfile('m.%d.j'%n,{1:np.uint8,2:np.uint16,4:np.float32}[int(sz)]).reshape(-1,4).astype(int); D=np.zeros((len(pos),len(jn))); [np.add.at(D,(np.arange(len(pos)),j[:,c]),w[:,c]) for c in range(4)]; V.append(pos); W.append(D/np.maximum(D.sum(1,keepdims=True),1e-9)); T.append(np.fromfile('m.%d.idx'%n,np.uint32).reshape(-1,3).astype(int)+o); Q.append(np.full(len(pos),n)); o+=len(pos)
V=np.vstack(V);W=np.vstack(W);T=np.vstack(T);Q=np.concatenate(Q); h=W[:,hd].sum(1); nk=W[:,jn.index('neck')]
ibm=np.fromfile('m.ibm',np.float32).reshape(-1,4,4) if os.path.exists('m.ibm') else None
print('ibm',None if ibm is None else ibm.shape); 
def bone(n): m=ibm[jn.index(n)].T; return np.linalg.inv(m)[:3,3]*SC
print({n:bone(n).round(0).tolist() for n in ('Spine','neck','Head','head_end','headfront')})
reg=(V[:,1]>540)&(V[:,1]<700)
for y in range(560,701,10): k=reg&(np.abs(V[:,1]-y)<5); print(y,k.sum(),'head share %.2f %.2f %.2f'%tuple(np.quantile(h[k],[.1,.5,.9])) if k.any() else '')
np.savez('jt.npz',V=V,W=W,T=T,Q=Q,h=h)
