# pairs.py <out folder> <seed> <folder A> <folder B> film:from:step:n ...   the same moment of two builds, one row over the other in an order drawn by lot; the key stays in key.json (never shown to the judge)
#   film:*4 : four moments spread over that film by the one of the two that is shorter, seven pictures half a second apart.  SCREEN=phone|desk : of recany.mjs's films (<film>-phone.mp4 beside <film>-desk.mp4) that screen's.  NAME=<words> : before each pair's name, its key added to the key that is there (older.sh)
import sys,os,json,random,cv2,numpy as np
out,seed,FA,FB=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4]; os.makedirs(out,exist_ok=True); R=random.Random(seed); SCR,NAME=os.environ.get('SCREEN',''),os.environ.get('NAME',''); KF=out+'.key.json'; K=json.load(open(KF)) if NAME and os.path.exists(KF) else {}
def find(F,film,a,b):
    for f in sorted(os.listdir(F)):
        if not f.endswith('.mp4'): continue
        q=f[:-4].split('-')
        if q[0]!=film or (SCR and SCR not in q[1:]): continue
        s=float(q[1].replace('_','.')) if len(q)>1 and q[1][:1].isdigit() else 0.0
        c=cv2.VideoCapture(F+'/'+f); end=s+c.get(7)/c.get(5)
        if s<=a and end>=b: return c,s
    return None,0
def row(F,film,a,st,n,w):
    c,s=find(F,film,a,a+st*(n-1))
    if c is None: return None
    P=[]; fps=c.get(5)
    for i in range(n):
        c.set(1,int(round((a+i*st-s)*fps))); ok,im=c.read()
        if not ok: return None
        h=im.shape[0]; im=im[int(h*.11):int(h*.89)]; P.append(cv2.resize(im,(w,int(w*im.shape[0]/im.shape[1])),interpolation=cv2.INTER_AREA))
    return np.hstack(P)
def secs(F,film):
    c,s=find(F,film,0,0); return c.get(7)/c.get(5) if c is not None else 0.0
want=[]
for q in sys.argv[5:]:
    f,*r=q.split(':')
    if r and r[0][:1]=='*': n=int(r[0][1:] or 4); L=min(secs(FA,f),secs(FB,f)); want+=['%s:%.1f:0.5:7'%(f,min(max(0,(i+0.5)/n*L-1.5),L-3.2)) for i in range(n)] if L>4 else []
    else: want.append(q)
for j,q in enumerate(want,1):
    film,a,st,n=q.split(':'); a,st,n=float(a),float(st),int(n); w=int(2400/n); A,B=row(FA,film,a,st,n,w),row(FB,film,a,st,n,w)
    if A is None or B is None: print('no such moment',q); continue
    h=min(A.shape[0],B.shape[0]); A,B=A[:h],B[:h]; flip=R.random()<0.5; T,L=(B,A) if flip else (A,B); bar=np.full((44,A.shape[1],3),30,np.uint8); b1,b2=bar.copy(),bar.copy(); cv2.putText(b1,'pair %d   X'%j,(14,31),0,0.9,(255,255,255),2,cv2.LINE_AA); cv2.putText(b2,'pair %d   Y'%j,(14,31),0,0.9,(255,255,255),2,cv2.LINE_AA)
    cv2.imwrite('%s/%spair%02d.jpg'%(out,NAME,j),np.vstack([b1,T,b2,L]),[1,90]); K['%spair%02d'%(NAME,j)]={'moment':q,'X':'B' if flip else 'A','Y':'A' if flip else 'B'}; print('pair%02d'%j,q,'%dx%d'%(A.shape[1],2*h+88))
json.dump(K,open(KF,'w'),indent=1)
