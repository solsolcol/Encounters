# judge2.py <folder A (live)> <folder B (new)> <out> : for each moment two sheets, X and Y, six pictures three across, each at its own pixels; which is which drawn by lot, the key one folder up
import sys,json,glob,secrets,os,cv2,numpy as np
FA,FB,OUT=sys.argv[1:4]; os.makedirs(OUT,exist_ok=True); K={}
W=[('phone','open',55.3,.6),('desk','endB',130.9,.6),('phone','endD',13.3,.65),('desk','endC',14.0,.6),('phone','endC',136.6,.65),('desk','endB',135.0,.6),('phone','knock',24.0,.7),('desk','knock',5.0,.7),('desk','endD',127.4,.6),('phone','endC',15.4,.6),('phone','open',10.4,.65),('desk','open',17.0,.65),('desk','open',58.6,.55),('phone','open',64.9,.6),('phone','endB',36.0,.7),('desk','knock',18.0,.7),('desk','endC',125.4,.65),('phone','endA',124.4,.6)]
R=secrets.SystemRandom(); order=list(range(len(W))); R.shuffle(order)
def six(F,scr,film,a,st):
    P=[]
    for i in range(6):
        t=a+i*st; best=None
        for q in glob.glob(f'{F}/{scr}/{film}-*.json'):
            d=json.load(open(q)); A=np.array(d.get('at') or [d['from']+j/d['fps'] for j in range(d['n'])]); k=int(np.argmin(abs(A-t))); e=abs(A[k]-t)
            if best is None or e<best[0]: best=(e,q,k)
        if best is None or best[0]>.06: raise SystemExit(f'no picture of {scr} {film} {t:.2f} in {F}: {best and best[0]}')
        c=cv2.VideoCapture(best[1][:-5]+'.mp4'); c.set(1,best[2]); ok,im=c.read(); assert ok; h=im.shape[0]; im=im[int(.0*h):int((.945 if scr=='phone' else 1)*h)].copy(); cv2.putText(im,'%d'%(i+1),(10,44),0,1.3,(255,255,255),3); P.append(im)
    g=np.full((P[0].shape[0],10,3),40,np.uint8); r=lambda Q: np.hstack([Q[0],g,Q[1],g,Q[2]]); a_,b_=r(P[:3]),r(P[3:]); return np.vstack([a_,np.full((10,a_.shape[1],3),40,np.uint8),b_])
for n,i in enumerate(order,1):
    scr,film,a,st=W[i]; A,B=six(FA,scr,film,a,st),six(FB,scr,film,a,st); x=R.random()<.5; nm='pair%02d'%n
    cv2.imwrite(f'{OUT}/{nm}_X.jpg',B if x else A,[1,88]); cv2.imwrite(f'{OUT}/{nm}_Y.jpg',A if x else B,[1,88]); K[nm]={'screen':scr,'film':film,'from':a,'step':st,'new':'X' if x else 'Y'}; print(nm,A.shape,'differs by %.2f'%float(np.abs(A.astype(int)-B).mean()))
json.dump(K,open(OUT.rstrip('/')+'.key.json','w'),indent=1)
