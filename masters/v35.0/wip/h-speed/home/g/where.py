# where.py <A.png> <B.png> : where two pictures differ: a coarse map of 26 x 13 cells, how many pixels differ by over 2 in each, and the kinds
import sys,cv2,numpy as np
a=cv2.imread(sys.argv[1]).astype(int); b=cv2.imread(sys.argv[2]).astype(int); d=np.abs(a-b).max(2); H,W=d.shape; ch=H//26+1; cw=W//13+1
for y in range(0,H,ch): print(' '.join(f'{int((d[y:y+ch,x:x+cw]>0).sum()):5d}' for x in range(0,W,cw)))
s=(b-a); m=d>2; print('over 2:',int(m.sum()),'mean change b-a (bgr) there',s[m].mean(0).round(2) if m.any() else '-', 'elsewhere',s[(d>0)&~m].mean(0).round(3))
