# pairs.py <folder of fin/> <folder of old out/> <out> : the wearers' moments laid out for a judge who does not know which is new: one row of five instants a third of a second apart, twice, X and Y by lot; the single frames beside them full size. The key goes OUTSIDE the folder
import cv2,glob,os,re,random,json,sys
import numpy as np
NEW,OLD,OUT=sys.argv[1:4]; M=[('e2c5','endA',44.2,45.9,'he turns from you and walks off'),('e2c5','endA',46.7,48.4,'he walks away'),('e2c5','endB',32.2,33.9,'he turns from you and walks off'),('e2c5','endD',29.0,30.7,'he walks away'),('e2c5','endA',24.0,25.7,'he stands before you and talks'),('e3c5','endA',71.7,73.4,'the shop owner at his counter')]
R=random.SystemRandom(); key={}; os.makedirs(OUT,exist_ok=True); lines=[]
for sc in ('phone','desk'):
    for n,(c,film,a,b,what) in enumerate(M,1):
        def fr(root):
            F=[]
            for f in sorted(glob.glob('%s/%s/page/%s-*'%(root,c,film))):
                t=float(re.findall(r'(\d+\.\d+)\.jpg',f)[0])
                if a-0.05<=t<=b+0.05: F.append((t,cv2.imread(f)))
            return F
        o=fr('%s/s-old-%s'%(OLD,sc)); w=fr('%s/%s'%(NEW,sc)); k=min(len(o),len(w)); assert k>=4 and [t for t,_ in o[:k]]==[t for t,_ in w[:k]],(sc,c,film,len(o),len(w))
        name='%s-%02d'%(sc,n); newis=R.choice('XY'); key[name]={'new':newis,'chapter':c,'film':film,'from':a,'to':b}
        # the black bars of a phone's film say nothing: off, the same for both
        g=o[0][1]; H,W=g.shape[:2]; rows=np.where(g[:, W//2-60:W//2+60].reshape(H,-1).max(1)>24)[0]; y0,y1=rows[0],rows[-1]+1
        for L,F in (('X' if newis=='X' else 'Y',w),('Y' if newis=='X' else 'X',o)):
            q=[m[y0:y1] for _,m in F[:k]]; gap=np.full((q[0].shape[0],10,3),255,np.uint8); row=[]
            for i,m in enumerate(q):
                if i: row.append(gap)
                row.append(m)
            cv2.imwrite('%s/%s-%s.jpg'%(OUT,name,L),np.hstack(row),[1,93]); d='%s/full/%s-%s'%(OUT,name,L); os.makedirs(d,exist_ok=True)
            for i,m in enumerate(q,1): cv2.imwrite('%s/%d.jpg'%(d,i),m,[1,93])
        lines.append('- `%s-X.jpg`, `%s-Y.jpg`: %s'%(name,name,what))
json.dump(key,open(os.path.dirname(OUT.rstrip('/'))+'/pairs-key.json','w'),indent=1)
open(OUT+'/BRIEF.md','w').write(open(os.path.dirname(OUT.rstrip('/'))+'/brief.head.md').read()+'\n'.join(lines)+'\n'); print(len(key),'pairs')
