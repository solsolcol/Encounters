# crop.py <out> <x> <y> <w> <h> <times> <file> ... : the same piece of several pictures beside one another, each pixel drawn that many times over
import sys,cv2,numpy as np
o,x,y,w,h,k=sys.argv[1],*map(int,sys.argv[2:7]); R=[]
for f in sys.argv[7:]:
    im=cv2.imread(f)[y:y+h,x:x+w]; im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_NEAREST); cv2.putText(im,f.split('-')[-1].replace('.png',''),(6,22),0,0.7,(0,0,255),2); R.append(im); R.append(np.full((im.shape[0],6,3),255,np.uint8))
cv2.imwrite(o,np.hstack(R[:-1]))
