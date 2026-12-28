# pair.py <folder with o-*/n-*> <out folder> : live left, new right for a phone; live over new for a desktop, whole pictures at their own size
import cv2,glob,os,sys,numpy as np
A,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True)
for s in ('phone','desk'):
    for f in sorted(glob.glob(A+'/q-%s/*.jpg'%s)+glob.glob(A+'/q-%s/*.png'%s)):
        b=os.path.basename(f); g=A+'/p-%s/%s'%(s,b)
        if not os.path.exists(g): continue
        n,o=cv2.imread(f),cv2.imread(g); pad=np.full((o.shape[0],8,3),(255,255,255),np.uint8) if s=='phone' else np.full((8,o.shape[1],3),(255,255,255),np.uint8)
        if s=='phone': o,n,pad=[q[170:1520] for q in (o,n,pad)]
        cv2.imwrite(O+'/%s-%s.png'%(s,b.rsplit('.',1)[0]),(np.hstack if s=='phone' else np.vstack)([o,pad,n]))
print(len(os.listdir(O)))
