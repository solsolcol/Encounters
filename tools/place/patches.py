#!/usr/bin/env python3
"""patches.py <folder his> <folder new> [<out.jpg>] [--top 60] [--limit 0.0] · WHERE A PICTURE HAS A MARK HIS HAS NOT (31 Dec 2026, Chad's R386: "I wonder how many more bugs and issues and problems there are if i didnt look for it and in the screenshots you sent"). Every measure so far read a whole picture: its middle brightness, its colour, its faces. A black square beside a desk, a pink line across a street, a white spot on a carpet change none of them.
   The same moment of his game and of the new one (tools/place/see.mjs, names alike) laid over one another, piece by piece (a fiftieth of the picture's width): the new picture's own level taken off first; then the pieces that are far darker, or far brighter, than his there AND than what lies round them in the new picture, joined, neither a speck nor half the picture, and WITHOUT GRAIN OF THEIR OWN (a new cupboard, a poster has edges and grain; soot, a hole, a glare has none). A list, worst first, and a sheet of the worst with the place marked, for the eye: a lead, not a verdict.
     /home/user/mpenv/bin/python tools/place/patches.py <his> <new> /tmp/patches.jpg """
import sys, os, re, glob, numpy as np, cv2
from scipy.ndimage import label, median_filter, uniform_filter
A=[a for a in sys.argv[1:] if not a.startswith('--')]; opt=lambda k,d: float(sys.argv[sys.argv.index(k)+1]) if k in sys.argv else d
if '--top' in sys.argv: A=[a for a in A if a!=sys.argv[sys.argv.index('--top')+1]]
if '--limit' in sys.argv: A=[a for a in A if a!=sys.argv[sys.argv.index('--limit')+1]]
H,Nn,OUT=A[0],A[1],A[2] if len(A)>2 else None; LW=np.array([.0722,.7152,.2126],np.float32); LUT=np.arange(256)/255.; LUT=np.where(LUT<=.04045,LUT/12.92,((LUT+.055)/1.055)**2.4).astype(np.float32); R=[]
def lin(p):
    a=cv2.imread(p); 
    if a is None: return None,None
    a=cv2.resize(a,(300,int(a.shape[0]*300/a.shape[1])),interpolation=cv2.INTER_AREA); return a,LUT[a]@LW
for p in sorted(glob.glob(Nn+'/*.jpg')):
    q=os.path.join(H,os.path.basename(p))
    if not os.path.exists(q): continue
    a,la=lin(q); b,lb=lin(p)
    if a is None or b is None or a.shape!=b.shape: continue
    k=6; h,w=la.shape[0]//k,la.shape[1]//k; f=lambda x: x[:h*k,:w*k].reshape(h,k,w,k).mean((1,3)); ha,hb=f(la),f(lb); m=(ha>.004)|(hb>.004)
    if m.sum()<60: continue
    lo=lambda x: np.log(x+.004); g=np.median((lo(hb)-lo(ha))[m]); d=lo(hb)-lo(ha)-g; around=median_filter(lo(hb),size=(17,17),mode='nearest'); e=lo(hb)-around
    gx=cv2.Sobel(np.log(cv2.GaussianBlur(lb,(0,0),.8)+.01),cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(np.log(cv2.GaussianBlur(lb,(0,0),.8)+.01),cv2.CV_32F,0,1,ksize=3); gr=f(np.hypot(gx,gy))
    for s,nm in ((-1,'darker'),(1,'brighter')):
        z=(s*d>.75)&(s*e>.55)&((ha>.02) if s<0 else (hb>.12)); L,n=label(z,np.ones((3,3)))
        for j in range(1,n+1):
            y,x=np.nonzero(L==j); ar=len(y)/z.size
            if ar<.0022 or ar>.16: continue
            core=[(yy,xx) for yy,xx in zip(y,x) if (L[max(0,yy-1):yy+2,max(0,xx-1):xx+2]==j).sum()>=7] or list(zip(y,x)); grain=float(np.median([gr[c] for c in core])); sc=float(np.mean(s*d[y,x])*np.sqrt(ar)*10*np.exp(-grain/.35)); R.append((sc,os.path.basename(p)[:-4],nm,ar,grain,(x.min()*k,y.min()*k,(x.max()+1)*k,(y.max()+1)*k)))
R.sort(reverse=True); seen={}; T=[]
for r in R:
    if r[0]<opt('--limit',.35): break
    if seen.get(r[1],0)>=2: continue
    seen[r[1]]=seen.get(r[1],0)+1; T.append(r)
for r in T[:int(opt('--top',60))]: print('%.2f %-34s %-8s %4.1f%% of the picture, grain %.2f, at %s'%(r[0],r[1],r[2],r[3]*100,r[4],r[5]))
print('PATCHES',len(T),'marks in',len(seen),'pictures of',len(glob.glob(Nn+'/*.jpg')))
if OUT and T:
    I=[]
    for r in T[:int(opt('--top',60))]:
        row=[]
        for d9 in (H,Nn):
            a=cv2.imread(f'{d9}/{r[1]}.jpg'); a=cv2.resize(a,(300,int(a.shape[0]*300/a.shape[1])),interpolation=cv2.INTER_AREA); x0,y0,x1,y1=r[5]; c=max(0,min(a.shape[0]-300,(y0+y1)//2-150)); cv2.rectangle(a,(max(0,x0-4),max(0,y0-4)),(x1+4,y1+4),(0,255,255),1); row.append(cv2.resize(a[c:c+300],(200,200),interpolation=cv2.INTER_AREA))
        t=np.hstack(row); cv2.rectangle(t,(0,0),(330,13),(0,0,0),-1); cv2.putText(t,'%s %s %.2f'%(r[1].replace('-phone',''),r[2],r[0]),(2,10),0,.36,(0,255,255),1,cv2.LINE_AA); I.append(np.pad(t,((0,4),(0,6),(0,0)),constant_values=70))
    n=5; rows=[np.hstack(I[i:i+n]+[np.zeros_like(I[0])]*(n-len(I[i:i+n]))) for i in range(0,len(I),n)]; cv2.imwrite(OUT,np.vstack(rows),[1,85])
