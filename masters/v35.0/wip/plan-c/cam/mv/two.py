# two.py <out> <pic width> <key-film-screen>:<t,t,t,...> ...   for my own eyes: of each piece today's row over the new one's, at those seconds of the piece
import cv2,sys,os,numpy as np
M=os.path.dirname(os.path.abspath(__file__))+'/'; PC=os.environ.get('PC','planc-mv'); w=int(sys.argv[2]); R=[]
def row(f,T):
    c=cv2.VideoCapture(f); fps=c.get(5) or 30; O=[]
    for t in T:
        c.set(1,int(t*fps)); ok,im=c.read()
        if not ok: im=np.zeros((900,780,3),np.uint8)
        h=im.shape[0]; im=im[int(h*.11):int(h*.89)]; O.append(cv2.resize(im,(w,int(w*im.shape[0]/im.shape[1])),interpolation=cv2.INTER_AREA))
    return np.hstack(O)
for q in sys.argv[3:]:
    n,T=q.split(':'); T=[float(x) for x in T.split(',')]
    for k in ('before','after'): r=row(M+PC+'/%s/%s-p1.mp4'%(k,n),T); cv2.putText(r,n+(' TODAY' if k=='before' else ' NEW'),(8,22),0,.6,(0,0,0),4); cv2.putText(r,n+(' TODAY' if k=='before' else ' NEW'),(8,22),0,.6,(255,255,255),1); R.append(r)
W=max(r.shape[1] for r in R); m=np.vstack([np.hstack([r,np.zeros((r.shape[0],W-r.shape[1],3),np.uint8)]) for r in R]); cv2.imwrite(sys.argv[1],m,[1,89]); print(m.shape)
