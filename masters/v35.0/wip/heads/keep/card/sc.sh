. /root/env.sh; cd /root/heads/q; T="opening=42.2,43,43.8,44.6,45.4,46.2,77.8,78.6,79.4,80.6,81.4,82.6"; mkdir -p ../p/sc
for v in d dg; do (ENC_DIST=/root/heads/d/dist CHFILE=/root/heads/ch-$v.js OUT=/root/heads/p/sc/$v timeout 900 node tools/gpu/hsame.mjs e5c4 $T > ../p/sc/$v.txt 2>&1) & done; wait
cd ..; mkdir -p j/sc; /root/mp/bin/python - <<'P'
import cv2,glob,os,numpy as np
for v in ('d','dg'):
    F=sorted(glob.glob('p/sc/%s/*.png'%v)); r=[cv2.imread(f)[300:900] for f in F]
    if r: cv2.imwrite('j/sc/%s.jpg'%v,np.vstack([np.hstack(r[i:i+6]) for i in range(0,len(r),6)]),[1,90])
    if v=='dg':
        for f in F: a=cv2.imread(f).astype(int); g=(a[...,1]>140)&(a[...,0]<110)&(a[...,2]<110)&(a[...,1]>a[...,2]*1.8)&(a[...,1]>a[...,0]*1.8); ys,xs=np.where(g[600:1400]); print(os.path.basename(f),'green points',len(ys),(int(xs.mean()),int(ys.mean())+600) if len(ys) else '')
P
echo SC_DONE
