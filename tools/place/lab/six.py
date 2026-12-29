import cv2,numpy as np,sys,glob,os
# six.py <out> <chapters..>: every picture of the chapters, as live beside new, trimmed of the film's black bars, 520 high
S='/tmp/enc-place/'; O=sys.argv[1]; H=520; R=[]
NEW=os.environ.get('NEW','new')
for c in sys.argv[2:]:
    for f in sorted(glob.glob(S+NEW+'/'+c+'-*-1.jpg')):
        n=os.path.basename(f)[:-6]; g=S+'old/'+n+'-0.jpg'
        if not os.path.exists(g): print('no old',n); continue
        q=[cv2.imread(g),cv2.imread(f)]; h,w=q[0].shape[:2]
        if '-play-' not in n: q=[x[int(h*0.107):int(h*0.893)] for x in q]
        m=[round(float(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY).mean())) for x in q]; q=[cv2.resize(x,(round(x.shape[1]*H/x.shape[0]),H),interpolation=cv2.INTER_AREA) for x in q]; r=np.hstack([q[0],np.full((H,3,3),255,np.uint8),q[1],np.zeros((H,10,3),np.uint8)]); cv2.putText(r,n.replace('-phone','')+' %d>%d'%tuple(m),(6,16),0,0.45,(255,255,255),1); R.append(r)
rows=[]; cur=[]; W=0
for r in R:
    if W+r.shape[1]>2360 and cur: rows.append(np.hstack(cur)); cur=[]; W=0
    cur.append(r); W+=r.shape[1]
if cur: rows.append(np.hstack(cur))
M=max(r.shape[1] for r in rows); X=np.vstack([np.hstack([r,np.zeros((r.shape[0],M-r.shape[1],3),np.uint8)]) for r in rows]); cv2.imwrite(O,X,[1,90]); print(X.shape)
