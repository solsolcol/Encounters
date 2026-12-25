# same.py : the controls, picture against picture on the same clock: the largest and the mean difference; and the near half of the ninth floor's views, where nothing may have moved
import cv2,numpy as np,glob,os
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/fin/'
for f in sorted(glob.glob(H+'*-old-*.jpg')):
    g=f.replace('-old-','-new-')
    if not os.path.exists(g): print('no',os.path.basename(g)); continue
    a,b=(cv2.imread(x).astype(np.int16) for x in (f,g)); d=np.abs(a-b).max(2); h,w=d.shape; r=d.reshape(h,-1); rows=np.where((d>14).mean(1)>0.01)[0]
    print(f"{os.path.basename(f)[:-4]:26s} differs over 14 levels in {100*(d>14).mean():6.3f}% of it, mean {d.mean():.3f}, rows {rows.min() if len(rows) else '-'} to {rows.max() if len(rows) else '-'} of {h}")
