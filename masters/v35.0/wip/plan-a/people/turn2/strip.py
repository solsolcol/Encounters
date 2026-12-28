# strip.py <out> <phone|desk> <film> <k> <folder:label> ... : the instants of one turn side by side, one row a folder
import cv2,glob,re,sys,numpy as np
out,sc,f,k=sys.argv[1:5]; k=float(k); rows=[]
for a in sys.argv[5:]:
    p,ta,tb=a.split(':'); ta,tb=float(ta),float(tb); L=sorted((float(re.findall(r'(\d+\.\d+)\.jpg',q)[0]),q) for q in glob.glob(p+'/**/page/%s-*.jpg'%f,recursive=True)); L=[(t,q) for t,q in L if ta-1e-3<=t<=tb+1e-3]
    I=[]
    for t,q in L:
        g=cv2.imread(q); H,W=g.shape[:2]; r=np.where(g[:,W//2-60:W//2+60].reshape(H,-1).max(1)>24)[0]; g=g[r[0]:r[-1]+1]
        if len(sys.argv)>99: pass
        g=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_AREA); cv2.putText(g,'%.1f'%t,(8,24),cv2.FONT_HERSHEY_SIMPLEX,0.7,(255,255,255),2); I.append(g)
    rows.append(I)
h=min(i.shape[0] for r in rows for i in r); w=min(i.shape[1] for r in rows for i in r); n=max(len(r) for r in rows)
R=[np.hstack([i[:h,:w] for i in r]+[np.zeros((h,w,3),np.uint8)]*(n-len(r))) for r in rows]
cv2.imwrite(out,np.vstack(R),[1,90]); print(out,np.vstack(R).shape)
