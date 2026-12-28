import cv2,sys,glob,numpy as np
# six.py <num> <out> <x0,x1,x2> <yX> <yY> <w> <h> <scale> <gamma>   -> 2 rows (X, Y) of 3 cuts
J='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/OUT/judge/'
n,out,xs,ya,yb,w,h,s,g=sys.argv[1:10]
xs=[int(v) for v in xs.split(',')]; ya,yb,w,h=map(int,(ya,yb,w,h)); s=float(s); g=float(g)
im=cv2.imread(glob.glob(J+n+'-*.jpg')[0])
lut=(np.power(np.arange(256)/255.0,g)*255).astype(np.uint8)
rows=[]
for y,t in ((ya,'X'),(yb,'Y')):
    r=[]
    for i,x in enumerate(xs):
        k=cv2.LUT(im[y:y+h,x:x+w],lut)
        k=cv2.resize(k,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
        cv2.putText(k,t+str(i+1),(8,34),cv2.FONT_HERSHEY_SIMPLEX,1.1,(0,255,255),3)
        r.append(k); r.append(np.zeros((k.shape[0],8,3),np.uint8))
    rows.append(np.hstack(r[:-1]))
    rows.append(np.zeros((8,rows[-1].shape[1],3),np.uint8))
o=np.vstack(rows[:-1]); cv2.imwrite(out,o); print(o.shape)
