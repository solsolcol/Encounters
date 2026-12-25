# crops.py <out.jpg> <page> <film> <x0,y0,x1,y1 as shares> t t t ... : those moments of v/p12, cut at full size, side by side
import sys,json,glob,numpy as np,cv2
out,pg,f,box=sys.argv[1:5]; B=[float(x) for x in box.split(',')]; T=[float(x) for x in sys.argv[5:]]; P=[]
V=sys.argv[0] and __import__('os').environ.get('V','p12')
for t in T:
    for q in glob.glob('/root/h-body/v/%s/%s/%s-*.json'%(V,pg,f)):
        d=json.load(open(q)); A=np.array(d.get('at') or [d['from']+i/d['fps'] for i in range(d['n'])])
        if A[0]-.05<=t<=A[-1]+.05:
            c=cv2.VideoCapture(q[:-5]+'.mp4'); c.set(1,int(np.argmin(abs(A-t)))); ok,im=c.read(); h,w=im.shape[:2]; im=im[int(B[1]*h):int(B[3]*h),int(B[0]*w):int(B[2]*w)].copy(); cv2.putText(im,'%.1f'%t,(8,34),0,1,(255,255,255),2); P.append(im); break
cv2.imwrite(out,np.hstack(P),[1,92]); print(out,np.hstack(P).shape)
