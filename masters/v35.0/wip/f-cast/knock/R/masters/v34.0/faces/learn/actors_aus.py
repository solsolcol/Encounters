# actors_aus.py: run in a folder holding ravdess-tracking.zip (zenodo.org/records/3255102, FacialTracking_Actors_01-24.zip, 417 MB, md5 5753bbc64a9a790f8a8d3e03cba526ee; CC BY-NC-SA 4.0: read for its numbers, nothing of it kept or shipped)
# rav.py: what 24 actors' muscles do in each feeling as they SAY a line (RAVDESS, Livingstone and Russo 2018; tracked with OpenFace 2.1 by Swanson, Livingstone and Russo 2019, zenodo 3255102): each muscle 0 to 5 as FACS grades it,
# every frame; here said against the same actor's own neutral speech
import zipfile,io,sys,time,numpy as np
z=zipfile.ZipFile('ravdess-tracking.zip'); names=[n for n in z.namelist() if n.lower().endswith('.csv') and n.split('/')[-1][3:5]=='01']; print(len(names),'spoken trials',names[:2],flush=True); t0=time.time(); R=[]; H=None
for k,n in enumerate(names):
    tx=z.read(n).decode('utf-8','replace').split('\n'); hd=[c.strip() for c in tx[0].split(',')]
    if H is None: H=[c for c in hd if c.startswith('AU') and c.endswith('_r')]+['pose_Rx','pose_Ry','pose_Rz']; print(H,flush=True)
    ix=[hd.index(c) for c in H]; ok=hd.index('success') if 'success' in hd else (hd.index('confidence') if 'confidence' in hd else -1); a=[]
    for l in tx[1:]:
        q=l.split(',')
        if len(q)>max(ix) and (ok<0 or float(q[ok] or 0)>0.75): a.append([float(q[i]) for i in ix])
    p=n.split('/')[-1][:-4].split('-'); a=np.array(a,np.float32)
    if len(a)>20: R.append((int(p[2]),int(p[3]),int(p[4]),int(p[5]),int(p[6]),a))
    if k%200==0: print(k,'%.0f s'%(time.time()-t0),flush=True)
np.save('rav.npy',np.array([(e,i,s,r,ac,len(a)) for e,i,s,r,ac,a in R])); np.save('rav-au.npy',np.concatenate([a for *_,a in R])); open('rav.names','w').write(' '.join(H)); print('DONE',len(R),'%.0f s'%(time.time()-t0))

# ---- each muscle in each feeling, against the same actor's own plain speech
M=np.load('rav.npy'); A=np.load('rav-au.npy'); H=open('rav.names').read().split(); au=[i for i,h in enumerate(H) if h.startswith('AU')]; N=[H[i][2:4].lstrip('0') for i in au]
E={1:'neutral',2:'calm',3:'happy',4:'sad',5:'angry',6:'fearful',7:'disgust',8:'surprised'}; at=np.concatenate([[0],np.cumsum(M[:,5])]); T=[]
for k,(e,i,s,r,ac,n) in enumerate(M):
    a=A[at[k]:at[k+1]][:,au]/5.0; T.append((e,i,ac,a.mean(0),np.percentile(a,50,axis=0),np.percentile(a,90,axis=0)))
base={ac:np.mean([t[3] for t in T if t[2]==ac and t[0]==1],0) for ac in range(1,25)}
print('each number: how much of the muscle\'s whole range (0 to 1, FACS intensity / 5), the actor\'s own neutral speech taken off. `mean` over the line | `peak` its 90th; the middle actor, then the strongest quarter of actors')
print('%-22s'%''+' '.join('%5s'%('AU'+n) for n in N))
for e in range(2,9):
    for i in (1,2):
        Q=[t for t in T if t[0]==e and t[1]==i]
        if not Q: continue
        per=[]; pk=[]
        for ac in range(1,25):
            q=[t for t in Q if t[2]==ac]
            if q: per.append(np.mean([t[3] for t in q],0)-base[ac]); pk.append(np.mean([t[5] for t in q],0)-base[ac])
        per,pk=np.array(per),np.array(pk); nm='%s %s'%(E[e],['','normal','strong'][i])
        print('%-22s'%(nm+' mean mid')+' '.join('%5.2f'%v if abs(v)>0.02 else '    .' for v in np.median(per,0)))
        print('%-22s'%(nm+' peak mid')+' '.join('%5.2f'%v if abs(v)>0.02 else '    .' for v in np.median(pk,0)))
        print('%-22s'%(nm+' peak top')+' '.join('%5.2f'%v if abs(v)>0.02 else '    .' for v in np.percentile(pk,85,axis=0)))
print('neutral speech itself  '+' '.join('%5.2f'%v for v in np.median(np.array(list(base.values())),0)))
