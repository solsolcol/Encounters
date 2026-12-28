# strips2.py <seed> <out dir> <key-film-screen> ...   one sheet a moment for a judge who does not know which is new: X over Y by lot, six instants two seconds apart (a phone) or three four seconds apart in a row of large ones (a desktop: six in two rows), and under each its drift: one narrow upright column of the picture's middle, from every frame, side by side
import sys,os,json,random,cv2,numpy as np
seed,out=int(sys.argv[1]),sys.argv[2]; os.makedirs(out,exist_ok=True); R=random.Random(seed); K={}; PC=os.path.dirname(os.path.abspath(__file__))+'/planc-mv'; W=2520
def read(f):
    c=cv2.VideoCapture(f); fps=c.get(5) or 30; A=[]; L=[]
    while True:
        ok,im=c.read()
        if not ok: break
        h,w=im.shape[:2]; im=im[int(h*.11):int(h*.89)]; A.append(im if len(A)%6==0 else None); L.append(cv2.resize(im[:,w//2-3:w//2+4],(7,230),interpolation=cv2.INTER_AREA))
    return A,L,fps
def bar(t): b=np.full((40,W,3),30,np.uint8); cv2.putText(b,t,(14,28),0,.8,(255,255,255),2,cv2.LINE_AA); return b
for j,name in enumerate(sys.argv[3:],1):
    desk=name.endswith('desk'); o=['after','before'] if R.random()<.5 else ['before','after']; S=[]
    for x,k in zip('XY',o):
        A,L,fps=read('%s/%s/%s-p1.mp4'%(PC,k,name)); n=len(A); T=[int((n-1)*(q+.35)/6)//6*6 for q in range(6)]; w=840 if desk else 420; P=[cv2.resize(A[t],(w,int(w*A[t].shape[0]/A[t].shape[1])),interpolation=cv2.INTER_AREA) for t in T]
        rows=[np.hstack(P[:3]),np.hstack(P[3:])] if desk else [np.hstack(P)]; d=np.hstack(L); d=cv2.resize(d,(W,230),interpolation=cv2.INTER_AREA); S+=[bar('%02d   %s   six instants, about two seconds apart, left to right%s; below them its drift'%(j,x,', then the next row' if desk else ''))]+rows+[d]
    cv2.imwrite('%s/%02d.jpg'%(out,j),np.vstack(S),[1,90]); K['%02d'%j]={'moment':name,'X':o[0],'Y':o[1]}; print('%02d'%j,name,np.vstack(S).shape)
json.dump(K,open(out.rstrip('/')+'.key.json','w'),indent=1)
