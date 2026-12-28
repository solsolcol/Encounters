# strip.py <board folder>/<film> <phone|desk> <out.jpg> [n per row] [height]: one moment a shot (the middle one), in order, no words
import sys,glob,re,cv2,numpy as np
d,sc,out=sys.argv[1:4]; per=int(sys.argv[4]) if len(sys.argv)>4 else 7; H=int(sys.argv[5]) if len(sys.argv)>5 else 620
f=sorted(glob.glob(f'{d}/{sc}/*.jpg')); by={}
for p in f: by.setdefault(re.match(r'.*/(\d+)-',p)[1],[]).append(p)
pick=[v[len(v)//2] for k,v in sorted(by.items())]; ims=[]
for p in pick:
    m=cv2.imread(p); h,w=m.shape[:2]; ims.append(cv2.resize(m,(round(w*H/h),H),interpolation=cv2.INTER_AREA))
W=max(i.shape[1] for i in ims); rows=[]
for i in range(0,len(ims),per):
    r=[cv2.copyMakeBorder(m,2,2,2,2+W-m.shape[1],cv2.BORDER_CONSTANT,value=(40,40,40)) for m in ims[i:i+per]]
    while len(r)<per: r.append(np.full_like(r[0],40))
    rows.append(np.hstack(r))
cv2.imwrite(out,np.vstack(rows),[1,90]); print(len(pick),[p.split('/')[-1] for p in pick], np.vstack(rows).shape)
