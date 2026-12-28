# join2.py <a farm's still folder> <out folder> <still name without .jpg> ...: the same still as it is and as it would be, side by side for a phone (today left), one above the other for a desktop (today above), each whole at its own full size, a plain grey line between
import sys,os,cv2,numpy as np
D,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True)
for n in sys.argv[3:]:
    a,b=[cv2.imread('%s/%s/page/%s.jpg'%(D,v,n)) for v in ('old','new')]
    if a is None or b is None: print('no',n); continue
    h,w=a.shape[:2]; o=np.full((h,w*2+12,3),128,np.uint8) if h>w else np.full((h*2+12,w,3),128,np.uint8)
    if h>w: o[:,:w]=a; o[:,w+12:]=b
    else: o[:h]=a; o[h+12:]=b
    cv2.imwrite('%s/%s.jpg'%(O,n),o,[1,93,int(cv2.IMWRITE_JPEG_SAMPLING_FACTOR),int(cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444)])
