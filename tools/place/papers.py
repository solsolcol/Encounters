"""papers.py <folder of the sheets> <chapter ..>: A SHEET ON A WALL IS LIT AS THE WALL IS (31 Dec 2026, Chad's R386: two dark bars lay across the poster of the planets and the map of the world in his room). A poster is a thin thing a little curled, so its face is several strips a hand high, and each strip had its light worked out for itself, a few millimetres off the wall: one came out dark, the next light.
   Whatever is thinner than three centimetres and hangs flat before a wall (its back within five centimetres of it) takes the wall's own light at the same spot, all four channels, once the wall's sheet is clean (unsmear.py first). May be run again.
     /home/user/mpenv/bin/python tools/place/papers.py assets ch2 ch4"""
import sys, os, json, glob, gzip, numpy as np; from PIL import Image; from scipy.ndimage import map_coordinates
D=sys.argv[1]; SH='/home/user/Encounters/assets'
for CH in sys.argv[2:]:
    J=json.loads(gzip.decompress(open(f'{SH}/fine_{CH}.bin','rb').read())); tot=0; names=0
    for n in J:
        S=J[n]; files=sorted(glob.glob(f'{D}/film_{CH}_{n}.webp')+glob.glob(f'{D}/film_{CH}_{n}_*.webp'))
        if not S.get('w') or not files: continue
        walls=[f for t in S['things'] for f in t['f'] if abs(f[7])<.05 and f[9]*f[10]>1.6 and min(f[9],f[10])>.8]; job=[]
        for t in S['things']:
            b=t['b']; e=np.array([b[3]-b[0],b[4]-b[1],b[5]-b[2]]); k=int(np.argmin(e))
            if k==1 or e[k]>.03 or sorted(e)[1]<.1 or e.max()>2.6: continue
            c=[(b[i]+b[i+3])/2 for i in range(3)]; got=None
            for w in walls:
                N=np.array(w[6:9]); 
                if abs(N[k])<.98: continue
                d=(c[k]-w[k])*np.sign(N[k]); 
                if not -.01<d<.05: continue
                o=np.array(w[:3]); a=np.array(w[3:6]); v=np.cross(N,a); u0=(np.array(c)-o)@a; v0=(np.array(c)-o)@v
                if .02<u0<w[9]-.02 and .02<v0<w[10]-.02 and (got is None or d<got[0]): got=(d,w)
            if got: job.append((t,got[1],k))
        for fn in files:
            im=np.asarray(Image.open(fn).convert('RGBA')).copy(); ch=0
            for t,w,k in job:
                N=np.array(w[6:9]); o=np.array(w[:3]); a=np.array(w[3:6]); v=np.cross(N,a); q=w[11]; X,Y,W,H=(int(z) for z in w[12:16]); src=im[Y+2:Y+H-2,X+2:X+W-2].astype(np.float32)
                for f in t['f']:
                    fn3=np.array(f[6:9])
                    if fn3@N<.85: continue
                    x,y,cw,chh=(int(z) for z in f[12:16]); fo=np.array(f[:3]); fa=np.array(f[3:6]); fb=np.cross(fn3,fa); qq=f[11]; gx,gy=np.meshgrid((np.arange(cw)-2+.5)/qq,(np.arange(chh)-2+.5)/qq); P=fo+gx[...,None]*fa+gy[...,None]*fb; u=(P-o)@a*q-.5; vv=(P-o)@v*q-.5
                    new=np.stack([map_coordinates(src[...,c],[np.clip(vv,0,src.shape[0]-1),np.clip(u,0,src.shape[1]-1)],order=1,mode='nearest') for c in range(4)],-1); old=im[y:y+chh,x:x+cw]
                    if np.abs(new-old).max()>2: ch+=1
                    im[y:y+chh,x:x+cw]=np.clip(new+.5,0,255).astype(np.uint8)
            if ch: Image.fromarray(im,'RGBA').save(fn,lossless=True,quality=70,method=4,exact=True); tot+=ch
        names+=len(job)
    print('PAPERS',CH,names,'sheets on walls,',tot,'strips given the light of the wall',flush=True)
