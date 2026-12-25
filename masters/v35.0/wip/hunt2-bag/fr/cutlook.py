# cutlook.py <out> <film> <second in the film's own file of the picture after the cut> : last of the old shot, the first three of the new, and what changed from the first to the second (four times stronger), full size
import cv2,sys,numpy as np
out,f,t=sys.argv[1],sys.argv[2],float(sys.argv[3]); c=cv2.VideoCapture(f); fps=c.get(5); i=int(round(t*fps)); c.set(1,i-2); L=[c.read()[1] for _ in range(4)]
d=np.clip(128+4*(L[2].astype(np.float32)-L[1]),0,255).astype(np.uint8); W=[]
for k,m in enumerate(L): m=m.copy(); cv2.putText(m,'%.3f'%((i-2+k)/fps),(8,36),0,1.0,(255,255,255),2); W.append(m)
cv2.imwrite(out,np.hstack(W+[d])[100:1250],[1,90]); print(out, 'mean change first to second %.1f, second to third %.1f'%(np.abs(L[2].astype(int)-L[1]).mean(),np.abs(L[3].astype(int)-L[2]).mean()))
