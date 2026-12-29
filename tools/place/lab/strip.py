import cv2,numpy as np,sys,os
# strip.py <out> <folder> name name ... [--h 844] : pictures side by side, their names on them, film bars trimmed
O,D=sys.argv[1:3]; N=[a for a in sys.argv[3:] if not a.startswith('--')]; H=int(os.environ.get('H','760')); R=[]
for n in N:
    a=cv2.imread(D+'/'+n+'.jpg'); h=a.shape[0]
    if os.environ.get('TRIM','1')=='1': a=a[int(h*0.107):int(h*0.893)]
    a=cv2.resize(a,(round(a.shape[1]*H/a.shape[0]),H),interpolation=cv2.INTER_AREA if a.shape[0]>H else cv2.INTER_CUBIC); cv2.putText(a,n,(8,22),0,0.6,(0,0,0),4,cv2.LINE_AA); cv2.putText(a,n,(8,22),0,0.6,(255,255,255),1,cv2.LINE_AA); R+=[a,np.full((H,6,3),255,np.uint8)]
X=np.hstack(R[:-1]); cv2.imwrite(O,X,[1,92]); print(X.shape)
