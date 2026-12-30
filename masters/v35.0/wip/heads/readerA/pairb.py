import cv2,sys,glob,numpy as np
# as pair.py, but a last argument gives a brightening gamma (e.g. 0.6), side by side
J='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/OUT/judge/'
n,out,xa,ya,xb,yb,w,h,s,side,g=sys.argv[1:12]
xa,ya,xb,yb,w,h=map(int,(xa,ya,xb,yb,w,h)); s=float(s); g=float(g)
im=cv2.imread(glob.glob(J+n+'-*.jpg')[0])
lut=(np.power(np.arange(256)/255.0,g)*255).astype(np.uint8)
def c(x,y,t):
    k=im[y:y+h,x:x+w]
    k=cv2.LUT(k,lut)
    k=cv2.resize(k,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    cv2.putText(k,t,(8,34),cv2.FONT_HERSHEY_SIMPLEX,1.1,(0,255,255),3)
    return k
a=c(xa,ya,'X'); b=c(xb,yb,'Y')
if side=='1': r=np.hstack([a,np.zeros((a.shape[0],10,3),np.uint8),b])
else: r=np.vstack([a,np.zeros((10,a.shape[1],3),np.uint8),b])
cv2.imwrite(out,r); print(r.shape)
