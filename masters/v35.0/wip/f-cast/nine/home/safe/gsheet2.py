# gsheet2.py <old folder> <new folder> <out> <who> : one person as the game draws them, full pixels: 1 at rest today and new, straight and aside; 2 ah, oh, half, shut; 3 afraid and the mouth near
import sys,cv2,numpy as np
O,N,OUT,w=sys.argv[1:5]; pad=lambda t,m:cv2.putText(cv2.putText(m.copy(),t,(12,34),0,1.0,(0,0,0),5,cv2.LINE_AA),t,(12,34),0,1.0,(255,255,255),2,cv2.LINE_AA)
def cut(f,mouth=False):
    m=cv2.imread(f)
    if m is None: return np.zeros((900,780,3),np.uint8)
    H,W=m.shape[:2]
    if mouth:
        L=cv2.cvtColor(m,cv2.COLOR_BGR2LAB).astype(float); red=np.clip(L[:,:,1]-140,0,None)[:,150:630].sum(1); red[:H//2-420]=0; red[H//2+420:]=0; c=int((np.arange(H)*red).sum()/max(red.sum(),1)); return m[c-450:c+450]
    y=int(H*.5); return m[y-470:y+430]
R=[[(O+'/%s-old-rest'%w,'as today',0),(N+'/%s-new-rest'%w,'new, at rest',0),(O+'/%s-old-restq'%w,'as today',0),(N+'/%s-new-restq'%w,'new, at rest',0)],[(N+'/%s-new-a'%w,'speaking, ah',0),(N+'/%s-new-o'%w,'oh',0),(N+'/%s-new-half'%w,'blink half',0),(N+'/%s-new-shut'%w,'shut',0)],[(N+'/%s-new-fear'%w,'afraid',0),(N+'/%s-new-a.m'%w,'ah',1),(N+'/%s-new-o.m'%w,'oh',1),(N+'/%s-new-ee.m'%w,'ee',1)]]
for i,r in enumerate(R): cv2.imwrite('%s-%d.jpg'%(OUT,i+1),np.hstack([pad(t,cut(f+'.jpg',q)) for f,t,q in r]),[1,91])
