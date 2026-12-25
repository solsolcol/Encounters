# pairs5.py <job> <a> <b> [<job of b>] : each moment, setting a beside setting b, one picture; <job>/pr/<ph|dk>-<moment>.jpg
import sys,glob,os,cv2,numpy as np
S='/root/h-light/see/'; J,a,b=sys.argv[1:4]; K=sys.argv[4] if len(sys.argv)>4 else J; os.makedirs(S+J+'/pr',exist_ok=True)
for d in ('ph','dk'):
    for f in sorted(glob.glob(f'{S}{J}/{d}/*-{a}.jpg')):
        n=os.path.basename(f)[:-len(a)-5]; g=f'{S}{K}/{d}/{n}-{b}.jpg'
        if not os.path.exists(g): continue
        A,B=cv2.imread(f),cv2.imread(g); C=np.hstack([A,np.full((A.shape[0],10,3),90,np.uint8),B]) if d=='ph' else np.vstack([A,np.full((10,A.shape[1],3),90,np.uint8),B])
        if d=='ph': h=C.shape[0]; C=C[int(h*.10):int(h*.90)]
        cv2.imwrite(f'{S}{J}/pr/{d}-{n}.jpg',C,[cv2.IMWRITE_JPEG_QUALITY,90])
print(len(os.listdir(S+J+'/pr')))
