# faces.py <board> <film> [...]: how light each big face is (the skin's own points round the head the board names, at the shot's middle): median and 90th of the face's points, and of the picture
import json,sys,glob,re
import cv2,numpy as np
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'
b,F=sys.argv[1],sys.argv[2:]
for f in F:
    for k in ('phone','desk'):
        for p in sorted(glob.glob(D+f'{b}/{f}/{k}/*-2.jpg')):
            a=cv2.imread(p); h,w=a.shape[:2]; a=a[int(h*.11):int(h*.89)]; ycc=cv2.cvtColor(a,cv2.COLOR_BGR2YCrCb).astype(np.int32); y,cr,cb=ycc[...,0],ycc[...,1],ycc[...,2]
            m=((cr>138)&(cr<172)&(cb>95)&(cb<126)&(y>14)).astype(np.uint8); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); n,L,s,c=cv2.connectedComponentsWithStats(m,8)
            r=[]
            for i in range(1,n):
                if s[i][4]>w*h*0.0012: v=y[L==i]; r.append((s[i][4],'%d,%d %d/%d'%(c[i][0]*100//w,c[i][1]*100//a.shape[0],np.median(v),np.percentile(v,90))))
            r.sort(reverse=True); print(f,k,p.split('/')[-1][:18].ljust(18),' · '.join(q[1] for q in r[:6]))
