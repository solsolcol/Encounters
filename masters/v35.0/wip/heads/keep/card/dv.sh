. /root/env.sh; cd /root/heads; exec > dv.log 2>&1; date; rm -rf e; cp -al p e; rm -rf e/dist e/dist.refused; mkdir -p dvx; rm -rf dvx/*; curl -sSf -o dv.tar https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/<id>.tar && tar xf dv.tar -C dvx && rm dv.tar; git -C p rev-parse --short HEAD; (cd dvx && find . -type f) | while read -r f; do mkdir -p "e/$(dirname "$f")"; cp --remove-destination "dvx/$f" "e/$f"; done; cd e; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > ../e.log 2>&1; [ -d dist ] || mv dist.refused dist; cd ..; node door1.mjs /root/heads/e /root/heads/e/dist ch-e.js; date
sed 's/vec3(0.022, 0.006, 0.005)/vec3(0.0, 1.0, 0.0)/' ch-e.js > ch-eg.js; mkdir -p p/sd; cd q; T="opening=43.8,46.2,77.62,80.43,83.1"; for v in e eg; do (ENC_DIST=/root/heads/e/dist CHFILE=/root/heads/ch-$v.js OUT=/root/heads/p/sd/$v timeout 900 node tools/gpu/hsame.mjs e5c4 $T > ../p/sd/$v.txt 2>&1) & done; wait; cd ..; mkdir -p j/sd; /root/mp/bin/python - <<'P'
import cv2,glob,os,numpy as np
for v in ('e','eg'):
    F=sorted(glob.glob('p/sd/%s/*.png'%v)); r=[cv2.imread(f)[300:1200] for f in F]
    if r: cv2.imwrite('j/sd/%s.jpg'%v,np.hstack(r),[1,92])
P
cd j; /root/home.sh sd; echo DV_DONE
