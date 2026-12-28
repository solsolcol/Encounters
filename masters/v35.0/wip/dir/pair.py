import cv2,sys,numpy as np,os
# pair.py <dir> <name> ...: a phone's picture and a desktop's of the same lens side by side at the phone's height
D=sys.argv[1]; out=[]
for n in sys.argv[2:]:
    p=cv2.imread(f'{D}/{n}-p.jpg'); d=cv2.imread(f'{D}/{n}-d.jpg'); 
    ph=1000; p=cv2.resize(p,(int(p.shape[1]*ph/p.shape[0]),ph),interpolation=cv2.INTER_AREA)
    c=np.full((ph,d.shape[1],3),20,np.uint8); c[(ph-d.shape[0])//2:(ph-d.shape[0])//2+d.shape[0]]=d
    cv2.imwrite(f'{D}/{n}.jpg',np.concatenate([p,np.full((ph,10,3),120,np.uint8),c],1),[1,90]); out.append(f'{n}.jpg')
print(out)
