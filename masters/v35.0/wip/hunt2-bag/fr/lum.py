# lum.py <film> <from> <to> <second the file begins at>: brightness of the picture in nine fields, picture by picture, and how much a smooth field changes
import cv2,sys,numpy as np
f,a,b,off=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]) if len(sys.argv)>4 else 0
c=cv2.VideoCapture(f); fps=c.get(5); c.set(1,int(round((a-off)*fps))); P=None; i=int(round((a-off)*fps))
while i/fps+off<=b:
    ok,x=c.read()
    if not ok: break
    g=cv2.resize(x,None,fx=.25,fy=.25,interpolation=3).astype(np.float32).mean(2); h,w=g.shape
    F=[g[h*j//3:h*(j+1)//3,w*k//3:w*(k+1)//3].mean() for j in range(3) for k in range(3)]
    d='' if P is None else 'moved %.1f'%np.abs(g-P).mean(); P=g
    print('%.3f'%(i/fps+off),' '.join('%5.1f'%v for v in F),' all %.1f'%g.mean(),d); i+=1
