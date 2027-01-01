# pairs.py <mine> <his> <out prefix> [chapters...] : every distinct view of play, his beside mine, twelve pairs a sheet
import cv2,numpy as np,glob,os,re,sys
M,H,O=sys.argv[1:4]; only=set(sys.argv[4:]); F=sorted(glob.glob(M+'/*.jpg'),key=lambda f:os.path.basename(f)); keep={}; P=[]
order=['ch1','ch2','ch3','ch4','ch5']+['e%dc%d'%(e,c) for e in (2,3,4) for c in range(1,6)]+['e5c1','e5c2','e5c3','e5c4']
F.sort(key=lambda f:(order.index(os.path.basename(f).split('-')[0]) if os.path.basename(f).split('-')[0] in order else 99))
for f in F:
    n=os.path.basename(f); ch=n.split('-')[0]
    if only and ch not in only: continue
    a=cv2.imread(f); t=cv2.resize(a,(26,56),interpolation=cv2.INTER_AREA).astype(np.float32)
    if any(np.abs(t-q).mean()<9 for q in keep.setdefault(ch,[])): continue
    keep[ch].append(t); h=os.path.join(H,n); b=cv2.imread(h) if os.path.exists(h) else np.zeros_like(a); P.append((n,a,b))
print(len(P),{k:len(v) for k,v in keep.items()})
def sm(x,h=560): return cv2.resize(x,(int(x.shape[1]*h/x.shape[0]),h),interpolation=cv2.INTER_AREA)
def lab(x,t):
    cv2.rectangle(x,(0,0),(7*len(t)+6,15),(0,0,0),-1); cv2.putText(x,t,(3,11),0,.36,(0,255,255),1,cv2.LINE_AA); return x
S=[]
for n,a,b in P:
    k=re.sub(r'-phone','',re.sub(r'-1\.jpg$','',n)).replace('phase_',''); S.append(np.hstack([lab(sm(b),'his '+k),np.zeros((560,2,3),np.uint8),lab(sm(a),'now '+k),np.full((560,6,3),60,np.uint8)]))
for i in range(0,len(S),12):
    R=[np.hstack(S[j:j+4]) for j in range(i,min(i+12,len(S)),4)]; W=max(r.shape[1] for r in R); cv2.imwrite('%s%02d.jpg'%(O,i//12),np.vstack([np.pad(r,((0,5),(0,W-r.shape[1]),(0,0))) for r in R]),[1,84])
print('sheets',(len(S)+11)//12)
