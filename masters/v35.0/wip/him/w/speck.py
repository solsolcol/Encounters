# speck.py <folder> <x0> <y0> <x1> <y1>: how many lone bright points in that box of each picture
import cv2,sys,glob,os,numpy as np
D=sys.argv[1]; x0,y0,x1,y1=map(int,sys.argv[2:6])
for f in sorted(glob.glob(D+'/*.png')):
    a=cv2.imread(f)[y0:y1,x0:x1]; l=a.max(axis=2).astype(np.uint8); m=cv2.medianBlur(l,5); s=(l.astype(int)-m.astype(int)>45)&(m<50); print(os.path.basename(f), int(s.sum()), 'brightest', int(l[s].max()) if s.any() else 0)
