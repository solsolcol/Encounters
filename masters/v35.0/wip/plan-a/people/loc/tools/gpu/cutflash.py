# tools/gpu/cutflash.py <film.mp4 ...>: THE FIRST PICTURE OF A SHOT THAT IS NOT OF THAT SHOT. At a cut everything changes; the picture after it should differ from it as little as the next ones differ from one another. Where it does not, something came a picture late (a light, a pose, a texture).
# On a build's own films (gpu/films-NNN, 32 files, four minutes): /home/user/mpenv/bin/python -I tools/gpu/cutflash.py <folder>/*.mp4. Each line is a lead: somebody who moves at the cut is in it too
import cv2,sys,numpy as np,os,re
for f in sys.argv[1:]:
    c=cv2.VideoCapture(f); fps=c.get(5); m=re.search(r'-(\d+)-\d+\.mp4',f); off=float(m[1]) if m else 0; P=None; D=[]; S=[]; i=0; K=[]
    while True:
        ok,x=c.read()
        if not ok: break
        x=cv2.resize(x,None,fx=.25,fy=.25,interpolation=3).astype(np.float32)
        if P is not None:
            d=x-P; D.append(np.abs(d).mean()); b=cv2.blur(d.mean(2),(15,15)); S.append(np.percentile(np.abs(b),90))
        P=x; i+=1
    D=np.array(D); S=np.array(S); n=0
    for i in range(1,len(D)-6):
        if D[i]>12 and D[i]>3*D[i-1] and D[i]>3*np.median(D[i+2:i+6]):      # a cut between picture i and i+1
            a,b=D[i+1],np.median(D[i+2:i+6]); p,q=S[i+1],np.median(S[i+2:i+6])
            if a>1.5*b+0.6 or p>1.7*q+0.8: print('  %s %.2f s: the picture after the cut changes %.2f, the next ones %.2f; smooth %.2f against %.2f'%(os.path.basename(f),off+(i+2)/fps,a,b,p,q)); n+=1
    print(os.path.basename(f),len(D)+1,'pictures',n and '' or 'nothing')
