import cv2,numpy as np
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5/'; P=W+'th1/pr/'
def c(n,b,h,l):
    a=cv2.imread(P+n+'.jpg')
    if a is None: return np.zeros((h,300,3),np.uint8)
    x0,y0,x1,y1=b; a=a[y0:y1,x0:x1]; k=h/a.shape[0]; a=cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC)[:h]; cv2.putText(a,l,(10,34),cv2.FONT_HERSHEY_SIMPLEX,0.9,(90,220,250),2,cv2.LINE_AA); return a
R=[[c('glimpse2-005.50-'+s,(560,100,1460,970),600,'vision '+s) for s in ('b','c2','c4','c5')],
   [c('endA-045.00-'+s,(775,237,1235,657),420,'A45 '+s) for s in ('n0','b','z0')]+[c('endA-187.50-'+s,(680,110,1240,690),420,'clerk '+s) for s in ('n0','b','k3')],
   [c('knock-027.00-'+s,(480,100,1440,970),420,'knock '+s) for s in ('n0','b')]+[c('mirror-028.00-'+s,(480,100,1440,970),420,'mirror '+s) for s in ('n0','b')]+[c('endC-144.00-'+s,(820,320,1110,810),420,'C144 '+s) for s in ('b','s3')]]
R=[np.hstack(r) for r in R]; w=max(r.shape[1] for r in R); g=np.vstack([np.hstack([r,np.zeros((r.shape[0],w-r.shape[1],3),np.uint8)]) for r in R]); cv2.imwrite(W+'v1.jpg',g,[1,92]); print(g.shape)
a=[cv2.imread(P+'endD-160.00-%s.jpg'%s) for s in ('b','a06')]+[cv2.imread(P+'endB-168.00-b.jpg'),cv2.imread(P+'endC-144.00-b.jpg')]; a=[x[100:970] if x is not None else np.zeros((870,1920,3),np.uint8) for x in a]; g=np.vstack([np.hstack(a[:2]),np.hstack(a[2:])]); g=cv2.resize(g,None,fx=0.66,fy=0.66,interpolation=cv2.INTER_AREA); cv2.imwrite(W+'v2.jpg',g,[1,92])
