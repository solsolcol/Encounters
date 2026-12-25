import sys,numpy as np,cv2
O=sys.argv[1]; P=np.fromfile(O+'w55saucer.p',np.float32).reshape(-1,3); U=np.fromfile(O+'w55saucer.u',np.float32).reshape(-1,2); I=np.fromfile(O+'w55saucer.i',np.uint32).reshape(-1,3); N=np.fromfile(O+'w55saucer.n',np.float32).reshape(-1,3)
for f in ('w55saucer0.jpg','w55saucer1.jpg','w55saucer2.jpg'):
    im=cv2.imread(O+f)[:,:,::-1].astype(float); g=(im[:,:,1]>im[:,:,0]+18)&(im[:,:,1]<150); print(f,im.shape,'mean',im.mean((0,1)).round(0),'green px',g.sum())
print('uv',U.min(0),U.max(0),'n up',(N[:,1]>.6).mean())
