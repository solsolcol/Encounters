import cv2,numpy as np
def at(p,t):
    c=cv2.VideoCapture(p); c.set(1,int(round(t*c.get(5)))); o,x=c.read(); return x
import glob
R=[]
for k,t,y0,y1 in (('knockB',0.27,.10,.52),('endA',0.37,.12,.54),('mirror',0.45,.10,.52)):
    a=at(glob.glob('zz/O/'+k+'-*.mp4')[0],t); b=at(glob.glob('zz/N/'+k+'-*.mp4')[0],t); H=a.shape[0]; R.append(np.hstack([a[int(y0*H):int(y1*H)],b[int(y0*H):int(y1*H)]]))
cv2.imwrite('her.jpg',np.vstack(R),[1,88])
