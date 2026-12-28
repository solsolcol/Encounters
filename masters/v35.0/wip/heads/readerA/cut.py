import cv2,sys
# cut.py <picture number prefix> <out> <x> <y> <w> <h> <scale>   (one cut)
import glob
J='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/OUT/judge/'
n,out,x,y,w,h,s=sys.argv[1:8]
x,y,w,h=map(int,(x,y,w,h)); s=float(s)
f=glob.glob(J+n+'-*.jpg')[0]
im=cv2.imread(f)
c=im[max(0,y):y+h, max(0,x):x+w]
c=cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
cv2.imwrite(out,c)
print(f,c.shape)
