import cv2,numpy as np,sys
# cmp.py <out> <live sheet> <sum sheet> <cols> <width> <scale> i,i,... : live left, sum right
O,L,S,N,W,K=sys.argv[1],cv2.imread(sys.argv[2]),cv2.imread(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),float(sys.argv[6]); idx=[int(x) for x in sys.argv[7].split(',')]; R=int(sys.argv[8])
h=S.shape[0]//R
def t(I,i): r,c=divmod(i,N); return I[r*h:(r+1)*h,c*W:(c+1)*W]
rows=[np.hstack([t(L,i),t(S,i),np.zeros((h,6,3),np.uint8)]) for i in idx]
if len(rows)%2: rows.append(np.zeros_like(rows[0]))
im=np.vstack([np.hstack([rows[2*k],rows[2*k+1]]) for k in range(len(rows)//2)]); im=cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC); cv2.imwrite(O,im,[1,88]); print(im.shape)
