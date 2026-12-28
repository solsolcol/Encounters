import cv2,numpy as np,sys
S='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/'
a,b,out=sys.argv[1:4]
for n in sys.argv[4:]:
    p=[cv2.imread(S+q+'/opening/'+n+'.jpg') for q in (a,b)]; side='phone' in n
    if side: p=[q[180:1510] for q in p]; im=np.hstack([p[0],np.zeros((p[0].shape[0],12,3),np.uint8),p[1]])
    else: p=[q[78:642] for q in p]; im=np.vstack([p[0],np.zeros((10,p[0].shape[1],3),np.uint8),p[1]])
    f=S+out+'/'+n.replace('/','-')+'.jpg'; cv2.imwrite(f,im,[1,93]); print(f,im.shape)
