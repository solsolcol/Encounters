# hisq.py <my folder> <his folder> <out.txt>: how far my reckoning of his picture stands from it, picture by picture
import sys,glob,os,cv2,numpy as np
a,b,o=sys.argv[1:4]; R=[]
for f in sorted(glob.glob(a+'/*-phase_*.jpg')):
    n=os.path.basename(f); g=b+'/'+n
    if not os.path.exists(g): continue
    x=cv2.resize(cv2.imread(f),(195,422),interpolation=cv2.INTER_AREA).astype(np.float32)/255; y=cv2.resize(cv2.imread(g),(195,422),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    X=cv2.cvtColor(x,cv2.COLOR_BGR2LAB); Y=cv2.cvtColor(y,cv2.COLOR_BGR2LAB); X=cv2.blur(X,(15,15)); Y=cv2.blur(Y,(15,15)); d=X-Y
    R.append((float(np.median(np.abs(d[...,0]))),float(np.median(np.hypot(d[...,1],d[...,2]))),float(np.median(d[...,0])),float(np.median(d[...,1])),float(np.median(d[...,2])),n))
open(o,'w').write('\n'.join('%s L%.1f C%.1f  dL%+.1f da%+.1f db%+.1f'%(r[5].replace('.jpg',''),*r[:5]) for r in R))
R.sort(key=lambda r:-(r[0]+1.5*r[1])); print(len(R),'median L %.1f C %.1f'%(np.median([r[0] for r in R]),np.median([r[1] for r in R])))
for r in R[:40]: print('%s L%.1f C%.1f  dL%+.1f da%+.1f db%+.1f'%(r[5].replace('.jpg',''),*r[:5]))
