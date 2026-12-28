cd /tmp/claude-0/s/917798009212/scratchpad/ag/heads2/w; PYX=/home/user/mpenv/bin/python; $PYX ../t270/tools/face/neckline.py dd/desmond.npz dd/desmond_s.png dd/desmond1.png 0.85 1438.8 2>&1 | tail -4; $PYX nlook.py desmond dd/desmond1.png ../pic/nd1; cd ../pic; $PYX - <<'P'
import cv2,numpy as np
for v,s in (('left',(slice(60,560),slice(840,1140))),('front',(slice(420,600),slice(300,1150))),('right',(slice(60,560),slice(240,560)))):
    a=cv2.imread('nd0-%s.jpg'%v)[s]; b=cv2.imread('nd1-%s.jpg'%v)[s]; z=np.zeros((a.shape[0],12,3),np.uint8) if v!='front' else np.zeros((12,a.shape[1],3),np.uint8); x=np.hstack([a,z,b]) if v!='front' else np.vstack([a,z,b]); cv2.imwrite('nz-%s.jpg'%v,cv2.resize(x,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST),[1,92])
P
