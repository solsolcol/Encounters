"""unsmear.py <chapter> [chapter ...] [--dry]: NO SOOT ON A WALL, A TABLE OR A FLOOR (31 Dec 2026; smears.py says where; Chad's R386: "I wonder how many more bugs and issues and problems there are if i didnt look for it"). The light's sheet has a point every two to ten centimetres. Under a thing that lies flat on a surface (a poster, a paper pinned to a board at another hour, a wallet, a teapot's foot) no light comes at all, and that black ran out from under its edge, or stood there bare once the thing was gone: the black square beside his desk, the marks round the wallet on the table.
   So: what is covered by something lying on it (its faces within three centimetres, from the geometry the light was followed through: <n>.gin) takes the light of the nearest spot that is open, all four channels of it; and what a small thing throws beside itself (less than half a square metre) is a soft shade, never a hole: no darker than two fifths of what lies round it on a floor or a table, just over half on a wall. The soft shade along a corner, under a cupboard, behind a sofa stays as it was gathered. Only ever lighter. May be run at any time, and again.
     /home/user/mpenv/bin/python tools/place/unsmear.py e4c4 [--dry]"""
import sys, os, json, glob, gzip, numpy as np; from PIL import Image; from scipy.ndimage import median_filter, label, gaussian_filter, binary_dilation, distance_transform_edt
SH='/home/user/Encounters/assets'; F0=['/tmp/film4','/tmp/film']; DRY='--dry' in sys.argv; OUT=os.environ.get('OUTD',SH)
def raster(T9,q,w,h):
    """the cells of a chart covered by triangles lying on it (their three corners in its own metres: u, v, r)"""
    K=np.zeros((h,w),bool)
    for a in T9:
        u=a[:,0]*q-.5; v=a[:,1]*q-.5; x0,x1,y0,y1=int(np.floor(u.min())),int(np.ceil(u.max())),int(np.floor(v.min())),int(np.ceil(v.max()))
        x0,y0=max(0,x0),max(0,y0); x1,y1=min(w-1,x1),min(h-1,y1)
        if x1<x0 or y1<y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); d=(v[1]-v[2])*(u[0]-u[2])+(u[2]-u[1])*(v[0]-v[2])
        if abs(d)<1e-9: continue
        l0=((v[1]-v[2])*(X-u[2])+(u[2]-u[1])*(Y-v[2]))/d; l1=((v[2]-v[0])*(X-u[2])+(u[0]-u[2])*(Y-v[2]))/d; l2=1-l0-l1; e=-.02
        K[y0:y1+1,x0:x1+1]|=(l0>=e)&(l1>=e)&(l2>=e)
    return K
SURE={'e3c5':{'0':[(-.87,1.2,-1.78)]}}
for CH in [a for a in sys.argv[1:] if not a.startswith('--')]:
    J=json.loads(gzip.decompress(open(f'{SH}/fine_{CH}.bin','rb').read())); tot=[]
    for n in sorted(J,key=int):
        S=J[n]; files=sorted(glob.glob(f'{SH}/film_{CH}_{n}.webp')+glob.glob(f'{SH}/film_{CH}_{n}_*.webp'))
        if not S.get('w') or not files: continue
        gi=next((f'{d}/{CH}/{n}.gin' for d in F0 if os.path.exists(f'{d}/{CH}/{n}.gin')),None)
        if not gi: print(CH,n,'no geometry'); continue
        g=open(gi,'rb').read(); nt=int(np.frombuffer(g,np.uint32,1,28)[0]); M=np.frombuffer(g,np.float32,nt*16,40+4*13).reshape(nt,16)[:,:9].reshape(-1,3,3).astype(np.float64); lo3,hi3=M.min(1),M.max(1)
        faces={}
        for t in S['things']:
            for f in t['f']: faces[tuple(f[12:16])]=f
        F=[f for f in faces.values() if min(f[14],f[15])>=8 and f[11]>=9 and max(f[9],f[10])>=.3]; pre=[]
        for f in F:
            o,a,N=(np.array(f[i:i+3],np.float64) for i in (0,3,6)); b=np.cross(N,a); q=f[11]; w,h=int(f[14])-4,int(f[15])-4
            if w<4 or h<4: continue
            c4=np.array([o,o+a*f[9],o+b*f[10],o+a*f[9]+b*f[10]]); L3,H3=c4.min(0)-.06,c4.max(0)+.06
            k=((hi3>L3)&(lo3<H3)).all(1); T=M[k]
            if not len(T): pre.append((f,None)); continue
            d=T-o; r=d@N; uu,vv=d@a,d@b; near=(r.min(1)>-.004)&(r.min(1)<.032)&(r.max(1)>.0025)&(r.mean(1)<.05)
            K=raster(np.stack([uu[near],vv[near],r[near]],-1),q,w,h) if near.any() else None
            pre.append((f,K))
        for fn in files:
            im=np.asarray(Image.open(fn).convert('RGBA')).copy()
            if im.shape[:2]!=(S['h'],S['w']): print(CH,os.path.basename(fn),'of another size'); continue
            n1=n2=0; ar=0.
            for f,K in pre:
                x,y=int(f[12])+2,int(f[13])+2; w,h=int(f[14])-4,int(f[15])-4; q=f[11]; P=im[y:y+h,x:x+w]; v=(P[...,0].astype(np.float64)/255)**2; new=P.astype(np.float64)
                if K is not None and K.any():
                    K2=binary_dilation(K,iterations=1 if q<34 else 2)
                    if K2.mean()<.9:
                        ij=distance_transform_edt(K2,return_distances=False,return_indices=True); fil=P[ij[0],ij[1]].astype(np.float64)
                        s=max(.8,q*.03); W0=gaussian_filter(np.ones(K2.shape),s,mode='nearest')
                        for c in range(4): fil[...,c]=np.where(K2,gaussian_filter(fil[...,c],s,mode='nearest'),fil[...,c])
                        up=K2&(fil[...,0]>P[...,0]+1.5); new[up]=fil[up]; n1+=int(up.sum()>0); ar+=up.sum()/q**2; v=(new[...,0]/255)**2
                # a small thing's own shade: soft and faint, never a hole
                m=median_filter(v,size=min(max(3,int(round(q*.95))|1),45),mode='nearest'); floor=.42 if abs(f[7])>.7 else .55
                d=(v<.8*m)&(m>.008); L,N9=label(d); lift=np.zeros(v.shape,bool)
                for j in range(1,N9+1):
                    ys,xs=np.nonzero(L==j); A=len(ys)/q**2
                    if A>.45 or A<.0012 or v[ys,xs].min()>floor*m[ys,xs].max(): continue
                    ed=np.minimum(np.minimum(ys,h-1-ys),np.minimum(xs,w-1-xs))
                    if ed.min()<=1 and ed.max()/q<.17 and not (abs(f[7])<.7 and f[9]*f[10]<.7 and min(f[9],f[10])>=.25): continue      # (the soft shade along a corner; a notice board has none)
                    lift[ys,xs]=True; n2+=1
                if lift.any():
                    k=np.clip(gaussian_filter(binary_dilation(lift,iterations=1).astype(np.float64),max(.8,q*.02)),0,1); t=np.minimum(v,m)/np.maximum(m,1e-6); p=np.log(floor)/np.log(.05); soft=np.where(v<m,m*np.maximum(t,1e-3)**max(.12,p),v); v2=v*(1-k)+np.maximum(v,soft)*k; new[...,0]=np.sqrt(np.clip(v2,0,1))*255
                ch=np.abs(new-P).max(-1)>.75; P[ch]=np.clip(new[ch]+np.random.default_rng(7).random(new.shape)[ch]*.98,0,255).astype(np.uint8)
            tot.append(f"{os.path.basename(fn)[5:-5]} {n1} faces freed ({ar:.1f} m2), {n2} holes softened")
            if not DRY: Image.fromarray(im,'RGBA').save(f'{OUT}/{os.path.basename(fn)}',lossless=True,quality=70,method=4,exact=True)
    print('CLEAN',CH,'; '.join(tot),flush=True)
