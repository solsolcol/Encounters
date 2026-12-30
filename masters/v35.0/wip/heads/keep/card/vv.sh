. /root/env.sh; cd /root/heads/q; mkdir -p ../p/vv; SW=p54ryanhf=/root/heads/ry3/p54ryanhf.glb,p54ryan=/root/heads/ry3/p54ryan.glb
for v in 1 2 3 4; do (ENC_DIST=/root/heads/q/dist CHFILE=/root/heads/ch-v$v.js SWAP=$SW OUT=/root/heads/p/vv/v$v timeout 900 node tools/gpu/hsame.mjs e5c4 opening=22.3 > ../p/vv/v$v.txt 2>&1) & done; wait; cd ..; /root/mp/bin/python - <<'P'
import cv2,numpy as np
z=lambda x:cv2.resize(x[290:820,190:600],None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC)
cv2.imwrite('/root/heads/p/vv/sheet.jpg',np.hstack([z(cv2.imread('/root/heads/p/vv/v%d/opening-022.30.png'%i)) for i in (1,2,3,4)]),[1,92])
P
echo VV_DONE > p/vv/done
