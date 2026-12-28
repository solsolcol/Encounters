# fr.py <mp4> <from s> <to s> <out.jpg> [every n] [cols] [scale] : frames of a piece side by side, each with its second
import cv2, sys, numpy as np
f,a,b,o=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]; n=int(sys.argv[5]) if len(sys.argv)>5 else 1; C=int(sys.argv[6]) if len(sys.argv)>6 else 6; sc=float(sys.argv[7]) if len(sys.argv)>7 else 1
v=cv2.VideoCapture(f); fps=v.get(5); i=0; T=[]
while True:
    ok,m=v.read()
    if not ok: break
    t=i/fps
    if a-1e-6<=t<=b+1e-6 and (i-int(round(a*fps)))%n==0:
        if sc!=1: m=cv2.resize(m,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA)
        cv2.putText(m,'%.2f'%t,(8,30),0,0.8,(0,0,0),4); cv2.putText(m,'%.2f'%t,(8,30),0,0.8,(255,255,255),2); T.append(m)
    i+=1
rows=[np.hstack(T[k:k+C]+[np.zeros_like(T[0])]*(C-len(T[k:k+C]))) for k in range(0,len(T),C)]
cv2.imwrite(o,np.vstack(rows),[1,88]); print(fps,i,len(T),rows[0].shape)
