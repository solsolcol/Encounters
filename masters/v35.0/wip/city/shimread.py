# shimread.py <screen> : ten consecutive frames, the eye turned a fiftieth of a degree a frame: how much each part of the window changes against what its own slope times the shift would change it. The film's grain, alike everywhere, is measured in the plain wall and taken off
import cv2,numpy as np,sys
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/fin/'
s=sys.argv[1]; I=[cv2.cvtColor(cv2.imread(H+f'{s}-shim-{i}.jpg'),cv2.COLOR_BGR2GRAY).astype(np.float32) for i in range(10)]; h,w=I[0].shape
Z=dict(P=dict(photo=(.24,.345,.05,.95),middle=(.375,.49,.05,.95),near=(.56,.80,.05,.95)),D=dict(photo=(.24,.38,.13,.88),middle=(.41,.50,.13,.88),near=(.62,.78,.15,.86)))[s]
import math
fov=60; ppd=(h/2)/math.tan(math.radians(30))*math.radians(1); shift=0.02*ppd
I=[cv2.GaussianBlur(m,(0,0),0.8) for m in I]
for k,(a,b,c,d) in Z.items():
    R=[m[int(h*a):int(h*b),int(w*c):int(w*d)] for m in I]; G=[np.abs(np.gradient(r,axis=1)) for r in R]; D=[np.abs(R[i+1]-R[i]) for i in range(9)]
    gx=np.mean([g.mean() for g in G])*shift; d1=np.mean([x.mean() for x in D]); m=np.mean(D,0); g=np.mean(G,0)*shift; tw=((m>6)&(m>3*g+3)).mean()*100
    print(f'{s} {k:7s} expected change {gx:5.2f}  seen {d1:5.2f}  strongest half per cent {np.mean([np.percentile(x,99.5) for x in D]):5.1f} (expected {np.percentile(g,99.5):5.1f})  points that twinkle {tw:6.3f}%')
print(f'  ({shift:.2f} px a frame)')
