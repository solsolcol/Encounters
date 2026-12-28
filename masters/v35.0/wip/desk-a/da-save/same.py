import cv2,os,numpy as np
S=[]
for f in sorted(os.listdir('z/O')):
    if not f.endswith('.mp4'): continue
    a,b=cv2.VideoCapture('z/O/'+f),cv2.VideoCapture('z/N/'+f); n=eq=0; worst=0; far=0
    while True:
        o1,x=a.read(); o2,y=b.read()
        if not o1 or not o2: break
        n+=1; d=np.abs(x.astype(int)-y.astype(int)).max(2); eq+=int(d.max()==0); worst=max(worst,int(d.max())); far=max(far,float((d>3).mean()*100))
    print(f,'pictures',n,'the same to the last point',eq,'greatest difference',worst,'points over 3 of 255: %.3f %%'%far)
    a.set(1,min(3,n-1)); b.set(1,min(3,n-1)); _,x=a.read(); _,y=b.read(); H=x.shape[0]; S.append(np.hstack([x[int(.12*H):int(.62*H)],y[int(.12*H):int(.62*H)]]))
cv2.imwrite('same.jpg',np.vstack(S[:3]),[1,88]); cv2.imwrite('same2.jpg',np.vstack(S[3:]),[1,88])
