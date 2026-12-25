# lamp.py <mp4> <from> <to> : when a lamp or the glass falters: the picture's mean light, frame by frame, and how much it moved
import sys,cv2,numpy as np
v=cv2.VideoCapture(sys.argv[1]); a,b=float(sys.argv[2]),float(sys.argv[3]); s=float(sys.argv[1].split('-')[-2]); fps=v.get(5); v.set(1,int((a-s)*fps)); p=None; o=[]
for i in range(int((b-a)*fps)):
    ok,m=v.read()
    if not ok: break
    g=cv2.cvtColor(m,cv2.COLOR_BGR2GRAY).astype(float); o.append((round(a+i/fps,2),round(g.mean(),1),round(abs(g-p).mean(),2) if p is not None else 0)); p=g
print(' '.join('%.2f:%.1f/%.1f'%x for x in o[::3]))
