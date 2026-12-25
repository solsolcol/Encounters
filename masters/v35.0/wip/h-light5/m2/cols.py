# cols.py <job> <base job> <base set> <set> ... : each moment, the base and the sets side by side (a phone) or two by two (a desktop)
import sys,glob,os,cv2,numpy as np
J='/root/h-light/see/'; j,b,bs=sys.argv[1:4]; S=sys.argv[4:]; os.makedirs(J+j+'/pr',exist_ok=True)
for d in ('ph','dk'):
    for f in sorted(glob.glob(J+b+'/'+d+'/*-'+bs+'.jpg')):
        n=os.path.basename(f)[:-len(bs)-5]; P=[cv2.imread(f)]+[cv2.imread(J+j+'/'+d+'/'+n+'-'+s+'.jpg') for s in S]
        if any(p is None for p in P): continue
        P=[p[int(p.shape[0]*.10):int(p.shape[0]*.90)] for p in P]
        if d=='ph': C=np.hstack(P)
        else:
            while len(P)%2: P.append(np.zeros_like(P[0]))
            C=np.vstack([np.hstack(P[i:i+2]) for i in range(0,len(P),2)])
        cv2.imwrite(J+j+'/pr/'+d+'-'+n+'.jpg',C,[cv2.IMWRITE_JPEG_QUALITY,88])
print(len(os.listdir(J+j+'/pr')))
