import sys, numpy as np, cv2, math
B={'brows':[70,63,105,66,107,336,296,334,293,300],'lids':[33,160,159,158,133,153,145,144,362,385,386,387,263,373,374,380],'lips':[61,40,37,0,267,270,291,321,314,17,84,91,13,14],'cheek+nose':[205,425,129,358,1,2],'iris':[468,473]}; C={'brows':(0,220,255),'lids':(0,255,0),'lips':(80,80,255),'cheek+nose':(255,200,0),'iris':(255,0,255)}
out=[]
for a in sys.argv[2:]:
    v,npz,fr=a.split(':'); d=np.load('npz/'+npz+'.npz'); i=int(fr); cap=cv2.VideoCapture(v); f=cap.get(5); cap.set(1,int(round(float(d['a'])*f))+i); ok,im=cap.read(); x0,y0,x1,y1=d['crop']; k=float(d['k']); c=im[y0:y1,x0:x1]; c=cv2.resize(c,None,fx=k,fy=k); g=max(.02,c.mean()/255); e=max(.35,min(1,math.log(.42)/math.log(g))); c=((c/255.0)**e*255).astype(np.uint8); s=c.copy()
    c=cv2.resize(c,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_CUBIC)
    for n,L in B.items():
        for j in L: x,y=d['P'][i][j][:2]; cv2.circle(c,(int(x*1.6),int(y*1.6)),4,C[n],-1)
    h=1000; c=c[:, :]; r=h/c.shape[0]; out.append(cv2.resize(c,None,fx=r,fy=r)); print(npz,i,c.shape)
cv2.imwrite(sys.argv[1],np.hstack(out),[cv2.IMWRITE_JPEG_QUALITY,90]); print(np.hstack(out).shape)
