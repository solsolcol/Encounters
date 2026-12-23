# motion.py [from]: the recorded frames read as motion. What a still cannot show: a frame that stands still, a jump of the whole picture, a light over everything that goes in one frame (read in the parts of the picture where little is: the dim half)
import numpy as np, os, sys
from PIL import Image
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/vid/frames/f%05d.jpg'; a0=int(sys.argv[1]) if len(sys.argv)>1 else 0
i=a0; p=None; D=[]
while os.path.exists(F%i):
    a=np.asarray(Image.open(F%i).convert('RGB').resize((195,422),Image.BILINEAR)).astype(float)[48:374].max(2); D.append((0 if p is None else np.abs(a-p).mean(), a.mean(), np.percentile(a,25), np.median(a))); p=a; i+=1
D=np.array(D); n=len(D); m=lambda c,k,w=7: np.median(D[max(0,k-w):k+w+1,c]); print('frames',a0,'to',a0+n-1)
print('still:',[a0+k for k in range(1,n) if D[k,0]<0.02 and a0+k>31 and not (1056<=a0+k<=1068) and a0+k<1424][:30])
print('jumps:',[(a0+k,round((a0+k)/30,2),round(D[k,0],1),round(m(0,k),1)) for k in range(1,n) if D[k,0]>2.2*m(0,k) and D[k,0]>2.5])
q=np.abs(np.diff(D[:,2])); print('the dim part of the picture steps in one frame:',[(a0+k+1,round((a0+k+1)/30,2),round(D[k,2],1),round(D[k+1,2],1)) for k in range(n-1) if q[k]>2.0 and q[k]>4*np.median(q[max(0,k-7):k+8])+0.4])
