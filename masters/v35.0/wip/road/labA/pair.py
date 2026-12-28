# pair.py <out.jpg> <a.png> <b.png> [...] : pictures side by side at their own pixels; STACK=1 one over the other; CROP=x,y,w,h ; ZOOM=2
import sys,os,cv2,numpy as np
o=sys.argv[1]; C=[int(v) for v in os.environ['CROP'].split(',')] if os.environ.get('CROP') else None; Z=int(os.environ.get('ZOOM','1')); I=[]
for f in sys.argv[2:]:
    m=cv2.imread(f); assert m is not None,f
    if C: m=m[C[1]:C[1]+C[3],C[0]:C[0]+C[2]]
    if Z>1: m=cv2.resize(m,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC)
    I.append(m)
g=np.full((I[0].shape[0],8,3),255,np.uint8) if not os.environ.get('STACK') else np.full((8,I[0].shape[1],3),255,np.uint8); R=[]
for i,m in enumerate(I): R+= [m] if i==0 else [g,m]
m=(np.vstack if os.environ.get('STACK') else np.hstack)(R); os.makedirs(os.path.dirname(os.path.abspath(o)),exist_ok=True); cv2.imwrite(o,m,[1,93]); print(o,m.shape)
