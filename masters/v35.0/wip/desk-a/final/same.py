# same.py <judge folder> : are the two rows of any pair one and the same picture, or its moments one and the same? (a pair whose pictures are not of the seconds it names is no pair)
import cv2,glob,sys,numpy as np
for f in sorted(glob.glob(sys.argv[1]+'/for-judge/pairs/*.jpg')):
    m=cv2.imread(f).astype(np.float32); h=(m.shape[0]-14)//2; a,b=m[:h],m[h+14:h+14+h]; d=np.abs(a-b).mean(); w=m.shape[1]
    n=int(round(w/(410 if 'phone' in f else 764))); c=w//n; s=[round(float(np.abs(a[:,i*c:(i+1)*c-8]-a[:,(i+1)*c:(i+2)*c-8]).mean()),1) for i in range(n-1)]; t=[round(float(np.abs(b[:,i*c:(i+1)*c-8]-b[:,(i+1)*c:(i+2)*c-8]).mean()),1) for i in range(n-1)]
    print(f.split('/')[-1], 'rows apart %.1f'%d, 'X steps',s,'Y steps',t)
