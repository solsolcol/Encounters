#!/bin/bash
# redo.sh: the marks of paint taken off his full near body, drawn before over after: ba.jpg
MP=/home/user/mpenv/bin/python; T=/tmp/claude-0/s/917798009212/scratchpad/ag/him/t6/tools/face; cd /tmp/claude-0/s/917798009212/scratchpad/ag/him/w/gap
$MP $T/spots.py dump s1.png -9.0,-45.8,3.6,1.6,0.95,nostril-wisp -6.2,-45.2,1.6,1.2,0.5,nostril-edge -25.8,-71.0,5.2,5.4,0.75,mouth-left 28.8,-68.2,4.8,6.4,0.75,mouth-right 2>&1 | tail -n 1; $MP $T/edgemend.py dump s1.png sheet.png 49.75,56.0,10.5,30.5 -45.45,-52.5,17.5,30.0,0.9 2>&1 | tail -n 3
cd ../../near; node glbspot.mjs ../t4/assets/p55zavh.glb ../w/zavh2.glb sheet=../w/gap/sheet.png > /dev/null 2>&1; rm -rf ../w/gap/dump2; mkdir ../w/gap/dump2; node facedump.mjs ../w/zavh2.glb ../w/gap/dump2 > /dev/null 2>&1; cd ../w/gap; $MP front2.py 2>&1 | tail -n 1
$MP - <<'EOF'
import cv2, numpy as np
W='/tmp/claude-0/s/917798009212/scratchpad/ag/him/w/gap/'; a=cv2.imread(W+'front.jpg'); b=cv2.imread(W+'front2.jpg')
def c(m,x0,x1,y0,y1): return m[int(660-(y1+30)*10):int(660-(y0+30)*10), int(660+x0*10):int(660+x1*10)]
R=[(34,62,4,34),(-62,-34,4,34)]; o=[]
for m in (a,b):
    P=[cv2.resize(c(m,*r),None,fx=(480/((r[3]-r[2])*10)),fy=(480/((r[3]-r[2])*10)),interpolation=cv2.INTER_CUBIC) for r in R]; o.append(np.hstack(P))
cv2.imwrite(W+'ba.jpg',np.vstack([o[0],np.zeros((8,o[0].shape[1],3),np.uint8),o[1]]),[1,93]); print(o[0].shape)
EOF
