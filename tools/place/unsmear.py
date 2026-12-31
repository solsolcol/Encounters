"""unsmear.py <chapter> [chapter ...] [--dry]: NO SOOT ON A WALL, A TABLE OR A FLOOR (31 Dec 2026; smears.py says where; Chad's R386: "I wonder how many more bugs and issues and problems there are if i didnt look for it"). The light's sheet has a point every two to ten centimetres. Under a thing that lies flat on a surface (a poster, a paper pinned to a board at another hour, a wallet, a teapot's foot) no light comes at all, and that black ran out from under its edge, or stood there bare once the thing was gone: the black square beside his desk, the marks round the wallet on the table.
   So: what is covered by something lying on it (its faces within three centimetres, from the geometry the light was followed through: <n>.gin) takes the light of its open rim, poured in evenly, all four channels of it; and what a small thing throws beside itself (less than half a square metre) is a soft shade, never a hole: no darker than two fifths of what lies round it on a floor or a table, just over half on a wall. The soft shade along a corner, under a cupboard, behind a sofa stays as it was gathered. Only ever lighter. May be run at any time, and again.
     /home/user/mpenv/bin/python tools/place/unsmear.py e4c4 [--dry]"""
import sys, os, json, glob, gzip, numpy as np; from PIL import Image; from scipy.ndimage import median_filter, label, gaussian_filter, binary_dilation, grey_closing, uniform_filter
SH=os.environ.get('SRCD','/home/user/Encounters/assets'); F0=['/tmp/film4','/tmp/film']; DRY='--dry' in sys.argv; OUT=os.environ.get('OUTD',SH)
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
"""what lay there when the light was followed and is taken away in his films (the festival hall's twenty mats, rolled up one by one, left twenty black floors): in this piece of floor (its height; from x, z; to x, z) whatever is a good deal darker than the floor round it is poured"""
LAID={'e4c3':{'0':[(.483,-4.2,-34.4,3.4,-24.9)]}}
"""a lamp that is out at that hour, and left the ring of its own glow on the ceiling round it (31 Dec 2026, chapter 4 with the lights gone: a pale ring round a dead lamp): the sheet, the lamp's place on that surface, how far its ring reached. The ring is poured over with the light beyond it. `--dead`: this alone, on the sheets as they stand"""
DEAD={'film_ch4_0_1.webp':[(.5,2.6,.2,1.15)]}; ONLY='--dead' in sys.argv
"""a part of a place he had a good deal lighter than the light followed through it leaves it (chapter 2's corridor beyond his open door: a brown wall one can see, and it was a black hole): the sheet, from (x, y, z) to (x, y, z), times how much. Once, by `--lift`"""
LIFT={'film_ch2_0.webp':[(-9,-1,2.24,9,4,9,2.)],'film_ch2_0_1.webp':[(-9,-1,2.24,9,4,9,2.)]}; LIFTS='--lift' in sys.argv
def dead(new,f,fn,q,w,h):
    n=0
    for (X9,Y9,Z9,r9) in DEAD.get(os.path.basename(fn),[]):
        o,a,N=(np.array(f[i:i+3],np.float64) for i in (0,3,6)); b=np.cross(N,a); d=np.array([X9,Y9,Z9])-o
        if abs(d@N)>.08 or not(-.2<d@a<f[9]+.2 and -.2<d@b<f[10]+.2): continue
        U,V=np.meshgrid(np.arange(w)/q,np.arange(h)/q); D=np.hypot(U-d@a,V-d@b); K=D<r9
        if not K.any(): continue
        fil=poured(new,K,q); k=np.clip((r9-D)/.12,0,1)[...,None]; new[...]=new*(1-k)+np.minimum(new,fil)*k; n+=1
    return n
def poured(P,K,q):
    """what is covered, filled in from its rim as water finds its level: no cell of it has an edge of its own (the nearest open spot's light alone lay there in many-cornered pieces, on the lawn where the masters' platforms had stood)"""
    ys,xs=np.nonzero(K); g=int(max(24,1.2*q)); y0,y1,x0,x1=max(0,ys.min()-g),ys.max()+g+1,max(0,xs.min()-g),xs.max()+g+1
    if (y1-y0)*(x1-x0)<.7*K.size: out=P.astype(np.float64).copy(); out[y0:y1,x0:x1]=poured(P[y0:y1,x0:x1],K[y0:y1,x0:x1],q); return out
    O=(~K).astype(np.float64); R=P.astype(np.float64).copy(); left=K.copy(); s=max(1.,q*.04)
    while left.any() and s<400:
        W=gaussian_filter(O,s,mode='nearest'); good=left&(W>.06)
        if good.any():
            for c in range(R.shape[2]): R[...,c][good]=(gaussian_filter(P[...,c]*O,s,mode='nearest')/np.maximum(W,1e-9))[good]
            left&=~good
        s*=1.6
    for _ in range(min(240,int(4*np.sqrt(K.sum()))+12)):
        for c in range(R.shape[2]): R[...,c]=np.where(K,uniform_filter(R[...,c],3,mode='nearest'),R[...,c])
    return R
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
            for (Y9,xa,za,xb,zb) in LAID.get(CH,{}).get(n,[]):
                if f[7]>.7 and abs(o[1]-Y9)<.02:
                    g9=np.stack(np.meshgrid(np.arange(w),np.arange(h)),-1)/q; X9=o[0]+a[0]*g9[...,0]+b[0]*g9[...,1]; Z9=o[2]+a[2]*g9[...,0]+b[2]*g9[...,1]; f=list(f)+[('laid',(X9>xa)&(X9<xb)&(Z9>za)&(Z9<zb))]
            pre.append((f,K))
        for fn in files:
            im=np.asarray(Image.open(fn).convert('RGBA')).copy()
            if ONLY and os.path.basename(fn) not in DEAD: continue
            if LIFTS:
                n1=0
                for f in [f for t in S['things'] for f in t['f']]:
                    o,a,N=(np.array(f[i:i+3],np.float64) for i in (0,3,6)); c=o+a*f[9]/2+np.cross(N,a)*f[10]/2
                    for x0,y0,z0,x1,y1,z1,k in LIFT.get(os.path.basename(fn),[]):
                        if x0<c[0]<x1 and y0<c[1]<y1 and z0<c[2]<z1: X,Y,w,h=map(int,f[12:16]); P=im[Y:Y+h,X:X+w]; P[...,0]=np.clip(P[...,0]*k**.5+.5,0,255).astype(np.uint8); n1+=1
                if n1: Image.fromarray(im,'RGBA').save(f'{OUT}/{os.path.basename(fn)}',lossless=True,quality=70,method=4,exact=True); print(os.path.basename(fn),n1,'faces lifted')
                continue
            if im.shape[:2]!=(S['h'],S['w']): print(CH,os.path.basename(fn),'of another size'); continue
            n1=n2=n3=0; ar=0.
            for f,K in pre:
                x,y=int(f[12])+2,int(f[13])+2; w,h=int(f[14])-4,int(f[15])-4; q=f[11]; N8=f[6:9]; P=im[y:y+h,x:x+w]; v=(P[...,0].astype(np.float64)/255)**2; new=P.astype(np.float64)
                n4=dead(new,f,fn,q,w,h)
                if ONLY:
                    if n4: P[...]=np.clip(new+np.random.default_rng(7).random(new.shape)*.98,0,255).astype(np.uint8); n1+=n4
                    continue
                if n4: v=(new[...,0]/255)**2
                if len(f)>16 and isinstance(f[-1],tuple):
                    from scipy.ndimage import percentile_filter
                    s9=max(1,int(q/8)); top=np.kron(percentile_filter(v[::s9,::s9],85,size=int(2.6*q/s9)|1,mode='nearest'),np.ones((s9,s9)))[:h,:w]; top=np.pad(top,((0,h-top.shape[0]),(0,w-top.shape[1])),mode='edge'); L9=f[-1][1]&(v<.8*top); K=binary_dilation(L9,iterations=max(2,int(.05*q)))&f[-1][1]|(K if K is not None else False)
                if K is not None and K.any():
                    K2=binary_dilation(K,iterations=1 if q<34 else 2)
                    if K2.mean()<.9:
                        fil=poured(P,K2,q); up=K2&(fil[...,0]>P[...,0]+1.5); new[up]=fil[up]; n1+=int(up.sum()>0); ar+=up.sum()/q**2; v=(new[...,0]/255)**2
                # a small thing's own shade: soft and faint, never a hole
                m=median_filter(v,size=min(max(3,int(round(q*.95))|1),45),mode='nearest'); floor=.42 if abs(f[7])>.7 else .8 if f[9]*f[10]<1.3 and min(f[9],f[10])>=.25 else .55
                d=(v<.8*m)&(m>.008); L,N9=label(d); lift=np.zeros(v.shape,bool)
                for j in range(1,N9+1):
                    ys,xs=np.nonzero(L==j); A=len(ys)/q**2
                    if A>.45 or A<.0012 or v[ys,xs].min()>floor*m[ys,xs].max(): continue
                    ed=np.minimum(np.minimum(ys,h-1-ys),np.minimum(xs,w-1-xs))
                    if ed.min()<=1 and ed.max()/q<.17 and not (abs(f[7])<.7 and f[9]*f[10]<.7 and min(f[9],f[10])>=.25): continue      # (the soft shade along a corner; a notice board has none)
                    lift[ys,xs]=True; n2+=1
                if lift.any():
                    k=np.clip(gaussian_filter(binary_dilation(lift,iterations=1).astype(np.float64),max(.8,q*.02)),0,1); t=np.minimum(v,m)/np.maximum(m,1e-6); p=np.log(floor)/np.log(.05); soft=np.where(v<m,m*np.maximum(t,1e-3)**max(.12,p),v); v2=v*(1-k)+np.maximum(v,soft)*k; new[...,0]=np.sqrt(np.clip(v2,0,1))*255
                # what was strewn there when the light was followed (petals, leaves): a hundred specks of shade, each a thumb wide, and nothing over them at another hour
                if N8[1]>.7 and f[9]*f[10]>6:
                    v=(new[...,0]/255)**2; m=median_filter(v,size=max(5,int(round(q*.45))|1),mode='nearest'); L,c9=label((v<.93*m)&(m>.008)); A=np.bincount(L.ravel())[1:]/q**2; sp=int(((A<.03)&(A>1.5/q**2)).sum())
                    if sp/(f[9]*f[10])>.8: cl=gaussian_filter(grey_closing(v,size=max(3,int(round(q*.22))|1),mode='nearest'),.6); new[...,0]=np.sqrt(np.clip(np.maximum(v,cl),0,1))*255; n3+=1
                ch=np.abs(new-P).max(-1)>.75; P[ch]=np.clip(new[ch]+np.random.default_rng(7).random(new.shape)[ch]*.98,0,255).astype(np.uint8)
            tot.append(f"{os.path.basename(fn)[5:-5]} {n1} faces freed ({ar:.1f} m2), {n2} holes softened{', %d strewn floors swept'%n3 if n3 else ''}")
            if not DRY: Image.fromarray(im,'RGBA').save(f'{OUT}/{os.path.basename(fn)}',lossless=True,quality=70,method=4,exact=True)
    print('CLEAN',CH,'; '.join(tot),flush=True)
