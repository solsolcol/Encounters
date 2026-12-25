# spots.py <out.jpg> <file> <x% y% ...> : named places of a final, 260 px across, twice their size, a thin cross in each corner; several side by side
import sys,cv2,numpy as np
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/'
out=sys.argv[1]; row=[]
for a in sys.argv[2:]:
    f,x,y,w,h=a.split(':'); m=cv2.imread(H+f); X=int(float(x)*m.shape[1]/100); Y=int(float(y)*m.shape[0]/100); w=int(w); h=int(h)
    x0=max(0,min(m.shape[1]-w,X-w//2)); y0=max(0,min(m.shape[0]-h,Y-h//2)); c=m[y0:y0+h,x0:x0+w]; c=cv2.resize(c,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); cv2.putText(c,f'{f.split("/")[-1][:-4]} {x},{y}',(6,18),0,0.5,(255,255,255),1,cv2.LINE_AA); row.append(c)
n=len(row); h=max(r.shape[0] for r in row); w=max(r.shape[1] for r in row); cols=2 if n>1 else 1
G=[]
for i in range(0,n,cols):
    R=row[i:i+cols]+[np.zeros((h,w,3),np.uint8)]*(cols-len(row[i:i+cols])); G.append(np.hstack([np.pad(r,((0,h-r.shape[0]),(0,w-r.shape[1]+6),(0,0))) for r in R])); G.append(np.zeros((6,G[-1].shape[1],3),np.uint8))
cv2.imwrite(H+out,np.vstack(G),[1,93]); print(np.vstack(G).shape)
