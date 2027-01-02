#!/usr/bin/env python3
"""leansame.py <folder> [--sheet out.jpg] [--worst n] · ARE THE LEAN PAINTS THE SAME PICTURE AS THE OLD WORDS (1 Jan 2027, Chad's R402 and R374)? Reads see.mjs's pictures taken with K=1,2 (<name>-1.jpg the lean, <name>-2.jpg the old, one and the same moment) and says of each moment: how far apart they are on the whole (of 255), at their
   worst hundredth, and in the worst patch of 24 points a side (a patch tells a fault; a single point is an edge). `--sheet`: the worst n moments, old, lean, and the difference eight times as strong."""
import sys,glob,os
try: import cv2,numpy as np
except ImportError:      # (2 Jan 2027: fifteen free machines drew for half an hour and could not read their own pictures at the end: a machine that has no reader of pictures gets one)
    import subprocess; subprocess.run([sys.executable,'-m','pip','install','-q','--break-system-packages','opencv-python-headless','numpy'],check=True); import importlib,site; importlib.invalidate_caches(); sys.path+=[p9 for p9 in [site.getusersitepackages()] if p9 not in sys.path]; import cv2,numpy as np
D=sys.argv[1]; out=sys.argv[sys.argv.index('--sheet')+1] if '--sheet' in sys.argv else None; N=int(sys.argv[sys.argv.index('--worst')+1]) if '--worst' in sys.argv else 6; R=[]
AG='-4.jpg' if '--order' in sys.argv else '-2.jpg'      # (--order: against the same paints drawn in the order they had before, K=4)
for f in sorted(glob.glob(os.path.join(D,'**','*-1.jpg'),recursive=True)):
    g=f[:-6]+AG
    if not os.path.exists(g): continue
    a=cv2.imread(f).astype(np.float32); b=cv2.imread(g).astype(np.float32); h=f[:-6]+'-3.jpg'
    if os.path.exists(h):      # (the lean one drawn once more, a picture later: what moved between the first and the third is motion, not paint)
        c=cv2.imread(h).astype(np.float32); m=np.abs(a-c).max(2); still=cv2.dilate(cv2.GaussianBlur(m,(0,0),1.5),np.ones((9,9)))<1.6; a=(a+c)/2; w=still.astype(np.float32); s=(a-b).mean(2)*w; d=np.abs(a-b).mean(2)*w
    else: d=np.abs(a-b).mean(2); s=(a-b).mean(2)
    p=np.abs(cv2.blur(s,(24,24))); y,x=np.unravel_index(p.argmax(),p.shape); R.append((float(p.max()),float(d.mean()),float(np.percentile(d,99)),float(s.mean()),os.path.basename(f)[:-6],f,g,(x,y)))
if not R: print('NO PAIRS in',D); sys.exit(2)
R.sort(reverse=True); print(len(R),'moments; worst patch, mean, worst hundredth, lighter(+)/darker(-)')
for r in R[:max(N,12)]: print('%6.1f %6.2f %6.1f %+6.2f  %s at %d,%d'%(*r[:5],*r[7]))
print('all of them: the worst moment %.1f, the middle one %.1f, mean %.2f'%(R[0][0],R[len(R)//2][0],sum(r[1] for r in R)/len(R)))
if out:
    T=[]
    for r in R[:N]:
        a=cv2.imread(r[5]); b=cv2.imread(r[6]); d=np.clip(np.abs(a.astype(int)-b)*8,0,255).astype(np.uint8); t=np.hstack([b,a,d]); cv2.putText(t,r[4]+' old | lean | difference x8',(8,26),0,0.7,(0,255,255),2); T.append(t)
    W=min(t.shape[1] for t in T); cv2.imwrite(out,np.vstack([cv2.resize(t,(W,t.shape[0]*W//t.shape[1])) for t in T]),[1,88])
