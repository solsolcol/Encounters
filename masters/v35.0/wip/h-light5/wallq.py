import cv2,numpy as np
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5/'
P=W+'hr3/pr/'
def L(f):
    a=cv2.imread(P+f+'.jpg').astype(np.float32)/255; a=cv2.GaussianBlur(a,(0,0),9); return np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
for s in ['was']+['w%d'%i for i in range(1,8)]:
    a=L('endD-160.00-'+s); l=a@np.array([.0722,.7152,.2126],np.float32)
    r=lambda x,y:(round(float(l[y,x]),4), round(float(a[y,x,2]/a[y,x,1]),2))
    print(s,'patch',r(150,340),'beside',r(330,340),r(20,340),'over',r(150,200),'under',r(150,480),'| 2nd',r(830,300),'beside',r(980,300))
c=[cv2.imread(P+'endD-160.00-%s.jpg'%s)[100:560,0:960] for s in ('was','w1','w2','w3','w5','w7')]
for i,s in enumerate(('was','no ovals','scallops','no ovals, no down','no ovals no sconce','no ovals no cove')): cv2.putText(c[i],s,(380,40),cv2.FONT_HERSHEY_SIMPLEX,1.0,(90,220,250),2,cv2.LINE_AA)
g=np.vstack([np.hstack(c[:2]),np.hstack(c[2:4]),np.hstack(c[4:])]); cv2.imwrite(W+'v1.jpg',g,[1,92]); print(g.shape)
