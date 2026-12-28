. /root/env.sh; cd /root/heads/q; mkdir -p ../p/hh; rm -f ../p/hh/done; SW=p54ryanhf=/root/heads/ry3/p54ryanhf.glb,p54ryan=/root/heads/ry3/p54ryan.glb
for v in a b c; do (ENC_DIST=/root/heads/q/dist CHFILE=/root/heads/ch-h$v.js SWAP=$SW FIRST=/root/heads/in/near2.txt OUT=/root/heads/p/hh/$v timeout 900 node tools/gpu/hsame.mjs e5c4 opening=8.6,13.2,17.6,22.3,32.6,36,43.4 fence=16,21.2 D=18.4,20.9 A=60.5 > ../p/hh/$v.txt 2>&1) & done; (ENC_DIST=/root/heads/p/dist CHFILE=/root/heads/ch-p.js FIRST=/root/heads/in/near2.txt OUT=/root/heads/p/hh/p timeout 900 node tools/gpu/hsame.mjs e5c4 opening=8.6,13.2,17.6,22.3,32.6,36,43.4 fence=16,21.2 D=18.4,20.9 A=60.5 > ../p/hh/p.txt 2>&1) & wait; cd ..; rm -rf j/hh; mkdir -p j/hh; /root/mp/bin/python - <<'P'
import cv2,glob,numpy as np,os
F=[os.path.basename(f) for f in sorted(glob.glob('/root/heads/p/hh/a/*.png'))]
for f in F:
    r=[cv2.imread('/root/heads/p/hh/%s/%s'%(v,f)) for v in 'pabc']; r=[x for x in r if x is not None]; r=[x[180:1508] for x in r]; cv2.imwrite('/root/heads/j/hh/'+f.replace('.png','.jpg'),np.hstack(r),[1,90])
P
cd j; /root/home.sh hh > ../p/hh/home.txt; echo HH_DONE > ../p/hh/done
