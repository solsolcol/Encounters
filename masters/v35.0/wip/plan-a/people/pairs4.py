# pairs4.py <spec.json> <out folder> <key file>: like pairs3.py, from folders of single pictures (1.jpg, 2.jpg ... in time): spec = { head, moments: [[name, old folder, new folder, crop [x0, y0, x1, y1] or null, scale, cols, what], ...] }
import cv2,json,os,random,sys,glob
import numpy as np
sp,OUT,KEY=sys.argv[1:4]; J=json.load(open(sp)); R=random.SystemRandom(); key={}; os.makedirs(OUT,exist_ok=True); lines=[]
def rd(d): return [cv2.imread('%s/%d.jpg'%(d,i)) for i in range(1,len(glob.glob(d+'/*.jpg'))+1)]
for name,o,w,crop,k,cols,what in J['moments']:
    O,W=rd(o),rd(w); n=min(len(O),len(W)); assert n>=5 and O[0].shape==W[0].shape,(name,len(O),len(W)); newis=R.choice('XY'); key[name]={'new':newis,'what':what,'n':n}
    for L,F in (('X' if newis=='X' else 'Y',W),('Y' if newis=='X' else 'X',O)):
        q=[m if not crop else m[crop[1]:crop[3],crop[0]:crop[2]] for m in F[:n]]; s=[cv2.resize(m,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) for m in q]; h,v=s[0].shape[:2]; rows=-(-n//cols); S=np.full((rows*(h+8)-8,cols*(v+6)-6,3),255,np.uint8)
        for i,m in enumerate(s): y,x=(i//cols)*(h+8),(i%cols)*(v+6); S[y:y+h,x:x+v]=m
        cv2.imwrite('%s/%s-%s.jpg'%(OUT,name,L),S,[1,93]); d='%s/full/%s-%s'%(OUT,name,L); os.makedirs(d,exist_ok=True)
        for i,m in enumerate(q,1): cv2.imwrite('%s/%d.jpg'%(d,i),m,[1,92])
    lines.append('- `%s-X.jpg`, `%s-Y.jpg`: %s'%(name,name,what))
json.dump(key,open(KEY,'w'),indent=1); open(OUT+'/BRIEF.md','w').write(open(J['head']).read().rstrip()+'\n\n'+'\n'.join(lines)+'\n'); print(len(key),'pairs,',[v['new'] for v in key.values()].count('X'),'of them new as X')
