# crop.py <a.jpg> <b.jpg> <out> x y w h k: the same piece of two pictures side by side, k times as large
import sys,cv2,numpy as np
a,b,o=sys.argv[1:4]; x,y,w,h=map(int,sys.argv[4:8]); k=float(sys.argv[8]); f=lambda p: cv2.resize(cv2.imread(p)[y:y+h,x:x+w],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC); A,B=f(a),f(b); cv2.imwrite(o,np.hstack([A,np.zeros((A.shape[0],12,3),np.uint8),B]),[1,94])
