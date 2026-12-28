# strips.py <seed> <out dir> <key-film-screen>:<start s> ...   each twelve-second piece as eight pictures a second and a half apart, today and new, X and Y by lot, and the drift of both (one narrow column of every frame): what a blind judge is given. pieces: planc-mv/before, planc-mv/after
import sys,os,json,random,cv2,numpy as np
seed,out=int(sys.argv[1]),sys.argv[2]; os.makedirs(out,exist_ok=True); R=random.Random(seed); K={}; PC=os.path.dirname(os.path.abspath(__file__))+'/planc-mv'
def read(f,n=8,st=1.5):
    c=cv2.VideoCapture(f); fps=c.get(5) or 30; want={int(round((k*st+.2)*fps)) for k in range(n)}; P,L=[],[]; i=0
    while True:
        ok,im=c.read()
        if not ok: break
        h,w=im.shape[:2]; im=im[int(h*.11):int(h*.89)]
        if i in want: P.append(im)
        L.append(im[:,w//2-3:w//2+4]); i+=1
    return P,np.hstack(L)
def bar(w,t): b=np.full((44,w,3),30,np.uint8); cv2.putText(b,t,(14,31),0,.9,(255,255,255),2,cv2.LINE_AA); return b
for j,q in enumerate(sys.argv[3:],1):
    name,a=q.split(':'); d='%s/%02d'%(out,j); os.makedirs(d,exist_ok=True); o=['after','before'] if R.random()<.5 else ['before','after']; desk=name.endswith('desk'); S={k:read('%s/%s/%s-p1.mp4'%(PC,k,name)) for k in ('before','after')}
    n=min(S[k][1].shape[1] for k in S)
    for x,k in zip('XY',o):
        P=S[k][0]; c=2 if desk else 4; w=2400//c; P=[cv2.resize(p,(w,int(w*p.shape[0]/p.shape[1])),interpolation=cv2.INTER_AREA) for p in P]; rows=[np.hstack((P[i:i+c]+[np.zeros_like(P[0])]*c)[:c]) for i in range(0,len(P),c)]
        cv2.imwrite('%s/%s.jpg'%(d,x),np.vstack([bar(2400,'%02d   %s   eight pictures, 1.5 seconds apart, left to right, then the next row'%(j,x))]+rows),[1,90])
    cv2.imwrite(d+'/drift.jpg',np.vstack([bar(n,'%02d   X'%j),S[o[0]][1][:,:n],bar(n,'%02d   Y'%j),S[o[1]][1][:,:n]]),[1,90]); K['%02d'%j]={'moment':q,'X':o[0],'Y':o[1]}; print('%02d'%j,q,n)
json.dump(K,open(out.rstrip('/')+'.key.json','w'),indent=1)
