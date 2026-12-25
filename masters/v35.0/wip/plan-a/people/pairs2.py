# pairs2.py <enc folder with new|old/phone|desk> <out folder> <key file> <moments.json> : each moment laid out for a judge who does not know which is new: one row of instants, twice, X and Y by lot; the single frames beside them full size
import cv2,glob,os,re,random,json,sys
import numpy as np
SRC,OUT,KEY,MJ=sys.argv[1:5]; J=json.load(open(MJ)); R=random.SystemRandom(); key={}; os.makedirs(OUT,exist_ok=True); lines=[]
for sc in J.get('screens',('phone','desk')):
    for n,(c,film,a,b,what) in enumerate(J['moments'],1):
        def fr(v): return sorted((float(re.findall(r'(\d+\.\d+)\.jpg',f)[0]),f) for f in glob.glob('%s/%s/%s/**/%s/page/%s-%s-*.jpg'%(SRC,v,sc,c,film,sc),recursive=True) if a-.05<=float(re.findall(r'(\d+\.\d+)\.jpg',f)[0])<=b+.05)
        o,w=fr('old'),fr('new'); T=[t for t,_ in o if t in {t for t,_ in w}][:J.get('n',5)]; assert len(T)>=4,(sc,c,film,len(o),len(w)); o=[cv2.imread(dict(o)[t]) for t in T]; w=[cv2.imread(dict(w)[t]) for t in T]
        name='%s-%02d'%(sc,n); newis=R.choice('XY'); key[name]={'new':newis,'chapter':c,'film':film,'at':T}
        g=o[0]; H,W=g.shape[:2]; rows=np.where(g[:, W//2-60:W//2+60].reshape(H,-1).max(1)>24)[0]; y0,y1=rows[0],rows[-1]+1      # (the black bars say nothing: off, the same for both)
        for L,F in (('X' if newis=='X' else 'Y',w),('Y' if newis=='X' else 'X',o)):
            q=[m[y0:y1] for m in F]; gap=np.full((q[0].shape[0],10,3),255,np.uint8); row=[]
            for i,m in enumerate(q): row+=([gap] if i else [])+[m]
            cv2.imwrite('%s/%s-%s.jpg'%(OUT,name,L),np.hstack(row),[1,93]); d='%s/full/%s-%s'%(OUT,name,L); os.makedirs(d,exist_ok=True)
            for i,m in enumerate(q,1): cv2.imwrite('%s/%d.jpg'%(d,i),m,[1,93])
        lines.append('- `%s-X.jpg`, `%s-Y.jpg`: %s'%(name,name,what))
json.dump(key,open(KEY,'w'),indent=1); open(OUT+'/BRIEF.md','w').write(open(J['head']).read().rstrip()+'\n\n'+'\n'.join(lines)+'\n'); print(len(key),'pairs',[v['new'] for v in key.values()].count('X'),'of them new as X')
