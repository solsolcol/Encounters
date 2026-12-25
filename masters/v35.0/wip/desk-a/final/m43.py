import cv2,json,sys,os,random,numpy as np
# one reader for every chapter: at('<folder>','<film>',[seconds]); KEY and F are set by whoever reads this
def at(k,film,ts):
    s='phone' if k.endswith('p') else 'desk'; c=cv2.VideoCapture(f'{F}{k}/{KEY}/{film}-{s}.mp4'); d=json.load(open(f'{F}{k}/{KEY}/{film}-{s}.json')); T=d['at']; X={}; want={}
    for t in ts:
        i=min(range(len(T)),key=lambda i:abs(T[i]-t)); assert abs(T[i]-t)<0.4,(k,film,t,T[0],T[-1]); want.setdefault(i,[]).append(t)
    i=0
    while True:
        o,x=c.read()
        if not o: break
        if i in want:
            for t in want[i]: X[t]=x
        i+=1
    return X
def sheet(out,ks,L,w,y0,y1,per):
    R=[]; cells={}
    for k in ks:
        for film,ts in L:
            X=at(k,film,ts)
            for t in ts: cells[(k,film,t)]=X[t]
    flat=[(f,t) for f,ts in L for t in ts]
    for a in range(0,len(flat),per):
        for k in ks:
            row=[]
            for f,t in flat[a:a+per]:
                x=cells[(k,f,t)]; h=x.shape[0]; y=x[int(y0*h):int(y1*h)]; y=cv2.resize(y,(w,int(y.shape[0]*w/y.shape[1])),interpolation=cv2.INTER_AREA); b=np.zeros((22,w,3),np.uint8); cv2.putText(b,f'{k[:4]} {f} {t}',(3,16),cv2.FONT_HERSHEY_SIMPLEX,0.45,(255,255,255),1,cv2.LINE_AA); row+=[np.vstack([b,y]),np.zeros((y.shape[0]+22,4,3),np.uint8)]
            R.append(np.hstack(row))
    W=max(r.shape[1] for r in R); m=np.vstack([cv2.copyMakeBorder(r,0,0,0,W-r.shape[1],cv2.BORDER_CONSTANT) for r in R]); cv2.imwrite(out,m,[1,88]); print(out,m.shape)
def judge(O,seed,L,NEW):
    """L: [(film, 'p' or 'd', [seconds], what)]; NEW: {(film,screen): folder}, today's in old<screen>"""
    os.system(f'rm -rf {O}; mkdir -p {O}/for-judge/pairs'); R=random.Random(seed); K={}; order=list(range(len(L))); R.shuffle(order)
    for n,i in enumerate(order,1):
        f,v,ts,what=L[i]; w=400 if v=='p' else 640; rows=[]
        for k in ('old'+v,NEW.get((f,v),'new'+v)):
            X=at(k,f,ts); P=[]
            for t in ts:
                x=X[t]; h=x.shape[0]; y=x[int((.05 if v=='p' else .04)*h):int((.95 if v=='p' else .96)*h)]; y=cv2.resize(y,(w,int(y.shape[0]*w/y.shape[1])),interpolation=cv2.INTER_AREA); P+=[y,np.zeros((y.shape[0],6,3),np.uint8)]
            rows.append(np.hstack(P[:-1]))
        s=R.random()<.5; A,B=rows; X_,Y_=(B,A) if s else (A,B); name=f"{n:02d}-{'phone' if v=='p' else 'desktop'}.jpg"
        cv2.imwrite(f'{O}/for-judge/pairs/{name}',np.vstack([X_,np.full((14,X_.shape[1],3),255,np.uint8),Y_]),[1,88]); K[name]={'moment':f'{f}:{ts[0]}-{ts[-1]}','new':'X' if s else 'Y','what':what}
    json.dump(K,open(O+'/KEY.json','w'),indent=1); print(len(K),'pairs')
