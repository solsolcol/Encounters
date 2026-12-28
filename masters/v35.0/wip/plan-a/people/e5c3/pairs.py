# pairs3.py <moments.json> <out folder> <key file> : each moment laid out for a judge who does not know which is new: a row of instants, twice, X and Y by lot; the single frames beside them full size
import cv2,glob,os,re,random,json,sys
import numpy as np
MJ,OUT,KEY=sys.argv[1:4]; J=json.load(open(MJ)); R=random.SystemRandom(); key={}; os.makedirs(OUT,exist_ok=True); lines=[]
for S in J['sets']:
    sc=S['sc']; fs=S.get('file',sc)
    for n,(film,a,b,what) in enumerate(S['moments'],1):
        def fr(v): return sorted((float(re.findall(r'(\d+\.\d+)\.jpg',f)[0]),f) for f in glob.glob('%s/**/page/%s-%s-*.jpg'%(S[v],film,fs),recursive=True) if a-.05<=float(re.findall(r'(\d+\.\d+)\.jpg',f)[0])<=b+.05)
        o,w=fr('old'),fr('new'); T=[t for t,_ in o if t in {t for t,_ in w}][:S['n']]; assert len(T)>=5,(sc,film,len(o),len(w)); o=[cv2.imread(dict(o)[t]) for t in T]; w=[cv2.imread(dict(w)[t]) for t in T]
        name='%s-%02d'%(sc,n); newis=R.choice('XY'); key[name]={'new':newis,'film':film,'at':T}
        g=o[0]; H,W=g.shape[:2]; rows=np.where(g[:, W//2-60:W//2+60].reshape(H,-1).max(1)>24)[0]; y0,y1=rows[0],rows[-1]+1; x0,x1=S.get('crop',[0,W])
        for L,F in (('X' if newis=='X' else 'Y',w),('Y' if newis=='X' else 'X',o)):
            q=[m[y0:y1] for m in F]; k=S['k']; s=[cv2.resize(m[:,x0:x1],None,fx=k,fy=k,interpolation=cv2.INTER_AREA) for m in q]; gap=np.full((s[0].shape[0],6,3),255,np.uint8); row=[]
            for i,m in enumerate(s): row+=([gap] if i else [])+[m]
            wr=S.get('wrap',99); lines_=[]
            for z in range(0,len(s),wr):
                part=s[z:z+wr]+[np.full(s[0].shape,255,np.uint8)]*(min(wr,len(s))-len(s[z:z+wr])); r2=[]
                for i,m in enumerate(part): r2+=([gap] if i else [])+[m]
                lines_+=([np.full((8,np.hstack(r2).shape[1],3),255,np.uint8)] if z else [])+[np.hstack(r2)]
            cv2.imwrite('%s/%s-%s.jpg'%(OUT,name,L),np.vstack(lines_),[1,93]); d='%s/full/%s-%s'%(OUT,name,L); os.makedirs(d,exist_ok=True)
            for i,m in enumerate(q,1): cv2.imwrite('%s/%d.jpg'%(d,i),m,[1,92])
        lines.append('- `%s-X.jpg`, `%s-Y.jpg`: %s'%(name,name,what))
json.dump(key,open(KEY,'w'),indent=1); open(OUT+'/BRIEF.md','w').write(open(J['head']).read().rstrip()+'\n\n'+'\n'.join(lines)+'\n'); print(len(key),'pairs',[v['new'] for v in key.values()].count('X'),'of them new as X')
