import cv2,sys,glob,numpy as np
# pair.py <num> <out> <xX> <yX> <xY> <yY> <w> <h> <scale>  -> X over Y, stacked (or side by side with SIDE=1 as the 10th arg)
J='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/OUT/judge/'
n,out,xa,ya,xb,yb,w,h,s=sys.argv[1:10]
side=len(sys.argv)>10 and sys.argv[10]=='1'
xa,ya,xb,yb,w,h=map(int,(xa,ya,xb,yb,w,h)); s=float(s)
im=cv2.imread(glob.glob(J+n+'-*.jpg')[0])
def c(x,y,t):
    k=im[y:y+h,x:x+w]
    k=cv2.resize(k,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    cv2.putText(k,t,(8,34),cv2.FONT_HERSHEY_SIMPLEX,1.1,(0,255,255),3)
    return k
a=c(xa,ya,'X'); b=c(xb,yb,'Y')
if side: r=np.hstack([a,np.zeros((a.shape[0],10,3),np.uint8),b])
else: r=np.vstack([a,np.zeros((10,a.shape[1],3),np.uint8),b])
cv2.imwrite(out,r); print(r.shape)
