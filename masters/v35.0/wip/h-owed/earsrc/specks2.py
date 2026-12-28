import sys,os,subprocess,numpy as np; sys.path.insert(0,'tools/face'); import borderpaint as bp; from scipy.spatial import cKDTree
def bil(s,u):
    a,b=u[:,0]*s.W-0.5,u[:,1]*s.H-0.5; ia,ib=np.floor(a).astype(int),np.floor(b).astype(int); fa,fb=(a-ia)[:,None],(b-ib)[:,None]; g=lambda p,q:s.sheet[np.clip(q,0,s.H-1),np.clip(p,0,s.W-1)]; return (g(ia,ib)*(1-fa)+g(ia+1,ib)*fa)*(1-fb)+(g(ia,ib+1)*(1-fa)+g(ia+1,ib+1)*fa)*fb
for w,U,ymin in (('p55cherylh',830.,0.68),('p55cheryl',830.,0.68),('p55zavh',870.,0.80)):
    D=sys.argv[1]+'/s-'+w; os.makedirs(D,exist_ok=True); subprocess.run(['node','tools/face/faceraw.mjs',sys.argv[1]+'/'+w+'.out.glb',D],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); b=bp.Body(D,U); os.remove(D+'/raw.bin')
    ids=np.where(b.C[:,1]>ymin)[0]; T=b.T[ids]; S=[]
    for x,y in ((1/3,1/3),(.6,.2),(.2,.6),(.2,.2)): S.append(bil(b,b.V[T[:,0]]*x+b.V[T[:,1]]*y+b.V[T[:,2]]*(1-x-y)))
    c=np.mean(S,0); L=bp.lum(c); C=b.C[ids]*U; a=b.a[ids]; dark=L<74; tr=cKDTree(C); q=np.where((L>100)&(a>0.12))[0]; nb=tr.query_ball_point(C[q],6.0); fr=np.array([a[n][dark[n]].sum()/a[n].sum() for n in nb]); sp=q[fr>0.9]; near=[(np.dot(b.N[ids[i]],b.C[ids[i]]-[0,b.C[ids[i],1],0])>0) for i in sp]
    print(w,'triangles',len(ids),'bright in dark hair',len(sp))
    for i in sp[np.argsort(-a[sp])][:24]:
        uv=b.V[T[i]]*[b.W,b.H]; x0,y0=np.floor(uv.min(0)-0.5).astype(int); x1,y1=np.floor(uv.max(0)-0.5).astype(int)+1; o=b.own[y0:y1+1,x0:x1+1]; ow=set(np.unique(o).tolist())-{-1,int(ids[i])}; lo=[round(float(bp.lum(b.sheet[y0:y1+1,x0:x1+1])[o==k].mean())) for k in list(ow)[:5]]
        print('   at',b.C[ids[i]].round(3).tolist(),'area',round(float(a[i]),2),'mm2 colour',c[i].round().astype(int).tolist(),'texels read',o.size,'nobody\'s',int((o==-1).sum()),'its own',int((o==ids[i]).sum()),'others\'',len(ow),lo)
