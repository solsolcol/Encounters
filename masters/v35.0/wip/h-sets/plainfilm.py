# plainfilm.py <folder>: how plain a build's films are, by the rule of docs/V35.0-SETS.md (blocks of 16 of a picture 1,280 across whose own detail is under 0.9 of 255 levels, lit): a picture a second
import cv2,sys,glob,os,numpy as np
def plain(x):
    g=x.astype(np.float32).mean(2); d=np.abs(g-cv2.GaussianBlur(g,(0,0),3)); h,w=(g.shape[0]//16)*16,(g.shape[1]//16)*16
    m=lambda a:a[:h,:w].reshape(h//16,16,w//16,16).mean((1,3)); D,M=m(d),m(g); return float(((D<0.9)&(M>16)).mean())
for f in sorted(glob.glob(sys.argv[1]+'/**/*.mp4',recursive=True)):
    c=cv2.VideoCapture(f); fps=c.get(5) or 30; P=[]; i=0
    while True:
        ok,x=c.read()
        if not ok: break
        if i%int(fps)==0 and x.mean()>3: P.append(plain(cv2.resize(x,(1280,int(round(x.shape[0]*1280/x.shape[1]))),interpolation=3)))
        i+=1
    print('PLAIN %-26s %3.0f%% at worst %3.0f%%  (%d pictures)'%(os.path.basename(f),100*np.mean(P),100*max(P),len(P)))
