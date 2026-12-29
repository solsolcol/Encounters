# toursheet.py <folder of one chapter's tour> <out.jpg> [height of a picture, 520]: every picture of it in rows, a phase's three side by side
import sys,glob,os,cv2,numpy as np
D,O=sys.argv[1:3]; H=int(sys.argv[3]) if len(sys.argv)>3 else 520; F=sorted(glob.glob(D+'/*.png')+glob.glob(D+'/*.jpg')); G={}
for f in F: G.setdefault(os.path.basename(f)[:2],[]).append(f)
C=[]
for k in sorted(G):
    L=sorted(G[k],key=lambda f:['ahead','left','righ'].index(f.rsplit('-',1)[1][:4].replace('ahea','ahead').replace('righ','righ')) if f.rsplit('-',1)[1][:4] in ('ahea','left','righ') else 9); R=[]
    for f in L[:3]:
        a=cv2.imread(f); a=cv2.resize(a,(round(a.shape[1]*H/a.shape[0]),H),interpolation=cv2.INTER_AREA); R.append(a)
    r=np.hstack(R); cv2.putText(r,os.path.basename(L[0])[3:].rsplit('-',1)[0],(6,18),cv2.FONT_HERSHEY_SIMPLEX,0.5,(255,255,255),1,cv2.LINE_AA); C.append(r)
W=max(c.shape[1] for c in C); per=max(1,2400//(W+10)); rows=[]
for i in range(0,len(C),per):
    x=[np.hstack([c,np.zeros((H,W-c.shape[1]+10,3),np.uint8)]) for c in C[i:i+per]]; x+= [np.zeros((H,W+10,3),np.uint8)]*(per-len(x)); rows.append(np.hstack(x))
cv2.imwrite(O,np.vstack(rows),[1,88]); print(np.vstack(rows).shape,len(F),'pictures')
