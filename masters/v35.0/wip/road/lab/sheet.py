# sheet.py <out> <old folder> <new folder> [cols] : every picture of two folders in one sheet a film, old over new, half size: an index of where to look, never a judgement
import sys,os,cv2,numpy as np,re
o,a,b=sys.argv[1:4]; n=int(sys.argv[4]) if len(sys.argv)>4 else 6; os.makedirs(o,exist_ok=True)
def rd(f):
    m=cv2.imread(f,cv2.IMREAD_UNCHANGED)
    if m.shape[2]==4: q=m[...,3:].astype(np.float32)/255; m=np.clip(m[...,:3]*q,0,255).astype(np.uint8)
    return m
G={}
for f in sorted(os.listdir(a)):
    if f.endswith('.png') and os.path.exists(b+'/'+f): G.setdefault(re.sub(r'-[\d.]+\.png$','',f),[]).append(f)
for g,F in G.items():
    R=[]
    for i in range(0,len(F),n):
        P=[]
        for f in F[i:i+n]:
            x,y=rd(a+'/'+f),rd(b+'/'+f); k=0.33 if x.shape[0]>x.shape[1] else 0.4; d=np.abs(x.astype(int)-y).max(2); s='%.1f%%'%((d>12).mean()*100); x,y=[cv2.resize(m,None,fx=k,fy=k,interpolation=cv2.INTER_AREA).copy() for m in (x,y)]; cv2.putText(x,f[:-4],(6,18),0,0.5,(255,255,255),1,cv2.LINE_AA); cv2.putText(y,s,(6,18),0,0.5,(120,255,120),1,cv2.LINE_AA); P.append(np.vstack([x,y]))
        P+=[np.zeros_like(P[0])]*(n-len(P)); R.append(np.hstack(P))
    cv2.imwrite(f'{o}/{g}.jpg',np.vstack(R),[1,85]); print(g,len(F))
