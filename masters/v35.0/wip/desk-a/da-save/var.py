import cv2,numpy as np,glob
def at(p,t):
    c=cv2.VideoCapture(p); c.set(1,int(round(t*c.get(5)))); o,x=c.read(); return x
src={'live':{'k':'zz/O','c':'zv/N'},'judged .7':{'k':'zz/N','c':'zv/N'},'V2 .6 light':{'k':'zv/V2','c':'zv/V2'}}
R=[]
for film,t,x0,x1,y0,y1 in (('knockB',0.27,.14,.78,.33,.47),('endA',0.37,.06,.52,.36,.46),('endC',0.13,.1,.9,.34,.6)):
    row=[]
    for n,s in src.items():
        a=at(glob.glob(s['c' if film=='endC' else 'k']+'/'+film+'-*.mp4')[0],t); H,W=a.shape[:2]; c=a[int(y0*H):int(y1*H),int(x0*W):int(x1*W)]; c=cv2.resize(c,(480,int(480*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_AREA if c.shape[1]>480 else cv2.INTER_CUBIC); cv2.putText(c,n,(8,24),0,0.7,(255,255,255),2,cv2.LINE_AA); row.append(c)
    R.append(np.hstack(row))
cv2.imwrite('var.jpg',np.vstack(R),[1,90]); print([r.shape for r in R])
