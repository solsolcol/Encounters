import cv2,sys,numpy as np
# two.py <dir> <out> <name> <name> ...: pairs (phone beside desktop) stacked two to a picture, at their own size
D,O=sys.argv[1],sys.argv[2]; N=sys.argv[3:]
for i in range(0,len(N),2):
    R=[]
    for n in N[i:i+2]:
        im=cv2.imread('%s/%s.jpg'%(D,n)); im=im[100:900] if im.shape[0]==1000 else im
        cv2.putText(im,n,(8,20),cv2.FONT_HERSHEY_SIMPLEX,0.6,(90,220,255),2,cv2.LINE_AA); R.append(im)
    w=max(r.shape[1] for r in R); R=[np.pad(r,((0,8),(0,w-r.shape[1]),(0,0))) for r in R]; cv2.imwrite('%s-%02d.jpg'%(O,i//2),np.concatenate(R,0),[1,90])
