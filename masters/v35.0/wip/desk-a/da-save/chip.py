import cv2,sys,numpy as np
out=[]
for f,t,x,y,w in [('h1/after/mirrorB-4-9.mp4',1.9,0.30,0.18,0.45),('h1/after/mirrorB-4-9.mp4',1.0,0.30,0.18,0.45),('h3/after/knockB-0-13.mp4',4.0,0.28,0.18,0.5),('h1/before/knockB-0-13.mp4',4.0,0.28,0.18,0.5)]:
    c=cv2.VideoCapture(f); c.set(1,int(t*c.get(5))); ok,im=c.read(); H,W=im.shape[:2]; a=im[int(y*H):int(y*H+w*W),int(x*W):int((x+w)*W)]; out.append(cv2.resize(a,(560,560),interpolation=cv2.INTER_CUBIC)); print(f,W,H)
row=[]
c=cv2.VideoCapture('h1/after/open-7-80.mp4'); fps=c.get(5); prev=None; c.set(1,int(37*fps)); cuts=[]
for i in range(int(37*fps),int(45*fps)):
    ok,im=c.read(); g=cv2.resize(cv2.cvtColor(im,6),(60,130)).astype(float)
    if prev is not None:
        d=abs(g-prev).mean()
        if d>9: cuts.append(round(7+i/fps,2))
    prev=g
print('cuts',cuts)
for t in (45.9,46.0,46.1,46.2,46.35,46.5,46.7,46.9):
    c.set(1,int(round((t-7)*fps))); ok,im=c.read(); H,W=im.shape[:2]; row.append(cv2.resize(im[int(.35*H):int(.85*H)],(280,int(280*.5*H/W))))
R=np.hstack(row); O=np.hstack(out); O=cv2.resize(O,(R.shape[1],int(O.shape[0]*R.shape[1]/O.shape[1]))); cv2.imwrite('chip.jpg',np.vstack([O,R]),[1,92]); print(O.shape,R.shape)
