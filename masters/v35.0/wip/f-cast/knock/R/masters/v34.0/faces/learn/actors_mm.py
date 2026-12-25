# actors_mm.py: the same file, in millimetres
# rav3.py: the same 1,440 spoken lines in MILLIMETRES: where the brows, lids, lips and corners stand in the head's own frame (OpenFace's 3D points, the pose taken off, the outer eye corners set 88 mm apart)
import zipfile,time,numpy as np
z=zipfile.ZipFile('ravdess-tracking.zip'); names=[n for n in z.namelist() if n.lower().endswith('.csv') and n.split('/')[-1][3:5]=='01']; hd=[c.strip() for c in z.read(names[0]).decode('utf-8','replace').split('\n',1)[0].split(',')]
P=[17,19,21,22,24,26,36,37,38,39,40,41,42,43,44,45,46,47,27,30,31,33,35,48,51,54,57,62,66,8]; ix=[hd.index(a+'_%d'%p) for p in P for a in 'XYZ']; pz=[hd.index(c) for c in ('pose_Rx','pose_Ry','pose_Rz')]; cf=hd.index('confidence'); J={p:i for i,p in enumerate(P)}; t0=time.time(); OUT=[]; K=[]
F=['inner brow up','mid brow up','outer brow up','brows apart','lids open','upper lid up','lower lid up','corners up','corners out','upper lip up','lower lip down','lips open','jaw down','nostrils wide']
for n in names:
    a=[]
    for l in z.read(n).decode('utf-8','replace').split('\n')[1:]:
        q=l.split(',')
        if len(q)>max(ix) and float(q[cf] or 0)>0.75: a.append([float(q[i]) for i in ix+pz])
    a=np.array(a); 
    if len(a)<20: continue
    X=a[:,:-3].reshape(len(a),-1,3); rx,ry,rz=a[:,-3],a[:,-2],a[:,-1]; c,s=np.cos,np.sin; Z0,O=np.zeros(len(a)),np.ones(len(a))
    Rx=np.stack([O,Z0,Z0,Z0,c(rx),-s(rx),Z0,s(rx),c(rx)],1).reshape(-1,3,3); Ry=np.stack([c(ry),Z0,s(ry),Z0,O,Z0,-s(ry),Z0,c(ry)],1).reshape(-1,3,3); Rz=np.stack([c(rz),-s(rz),Z0,s(rz),c(rz),Z0,Z0,Z0,O],1).reshape(-1,3,3); R=Rx@Ry@Rz
    Y=np.einsum('nij,npi->npj',R,X-X[:,[J[30]]]); g=lambda p:Y[:,J[p]]; w=np.linalg.norm(g(36)-g(45),axis=1); Y=Y*(88/np.median(w)); eye=0.25*(g(36)+g(39)+g(42)+g(45))[:,1]; up=lambda *p:-(np.mean([g(q)[:,1] for q in p],0)-eye)      # (OpenFace's y goes down)
    V=np.stack([up(21,22),up(19,24),up(17,26),np.abs(g(22)[:,0]-g(21)[:,0]),up(37,38,43,44)-up(40,41,46,47),up(37,38,43,44),up(40,41,46,47),up(48,54),np.abs(g(54)[:,0]-g(48)[:,0]),up(51),-up(57),up(62)-up(66),-up(8),np.abs(g(35)[:,0]-g(31)[:,0])],1)
    p=[int(q) for q in n.split('/')[-1][:-4].split('-')]; K.append((p[2],p[3],p[6])); OUT.append(np.concatenate([V.mean(0),np.percentile(V,10,axis=0),np.percentile(V,50,axis=0),np.percentile(V,90,axis=0)]))
np.savez('rav-mm.npz',K=np.array(K),V=np.array(OUT),F=np.array(F)); print('DONE',len(K),'%.0f s'%(time.time()-t0))
K=np.array(K); V=np.array(OUT).reshape(len(K),4,-1); E={2:'calm',3:'happy',4:'sad',5:'angry',6:'fearful',7:'disgust',8:'surprised'}; base={a:V[(K[:,2]==a)&(K[:,0]==1)][:,0].mean(0) for a in range(1,25)}
print('mm against the same actor speaking plainly; `held` the middle of the line, `reach` the furthest tenth; mid: the middle actor, top: the strongest sixth'); print(' '*24+' '.join('%7s'%f.replace(' ','')[:7] for f in F))
for e in range(2,9):
    for i in (1,2):
        r=[]
        for a in range(1,25):
            m=(K[:,0]==e)&(K[:,1]==i)&(K[:,2]==a)
            if m.any(): q=V[m].mean(0); r.append([q[2]-base[a],q[1]-base[a],q[3]-base[a]])
        r=np.array(r); lo,hi=np.median(r[:,1],0),np.median(r[:,2],0); far=np.where(np.abs(np.median(r[:,0],0)-0)>=0,1,1)
        up_=np.abs(hi)>=np.abs(lo); mid=np.where(up_,hi,lo); top=np.where(up_,np.percentile(r[:,2],85,axis=0),np.percentile(r[:,1],15,axis=0)); nm='%s %s'%(E[e],['','normal','strong'][i])
        print('%-24s'%(nm+' held mid')+' '.join('%7.1f'%v for v in np.median(r[:,0],0))); print('%-24s'%(nm+' reach mid')+' '.join('%7.1f'%v for v in mid)); print('%-24s'%(nm+' reach top')+' '.join('%7.1f'%v for v in top))
nq=np.median([[V[(K[:,2]==a)&(K[:,0]==1)][:,1].mean(0)-base[a],V[(K[:,2]==a)&(K[:,0]==1)][:,3].mean(0)-base[a]] for a in range(1,25)],0); print('plain speech: 10th      '+' '.join('%7.1f'%v for v in nq[0])); print('plain speech: 90th      '+' '.join('%7.1f'%v for v in nq[1]))
