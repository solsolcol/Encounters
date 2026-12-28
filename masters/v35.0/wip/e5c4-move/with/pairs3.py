# pairs3.py <out> <seed> <list> : a blind judge's pairs, large: each side of a pair is a picture of its own (moments read left to right, top to bottom); a line: film screen from step [y0 y1]; the key beside the folder, never in it. NEWJ: the new films' folder; the ones as they are stand in /workspace/base/e5c4
import cv2, sys, os, json, bisect, random, numpy as np
R={'A':'/workspace/base/e5c4','B':os.environ['NEWJ']}; OUT,seed=sys.argv[1],int(sys.argv[2]); os.makedirs(OUT,exist_ok=True); rnd=random.Random(seed); K={}
def grab(d,film,scr,T):
    c=cv2.VideoCapture(f'{d}/{film}-{scr}.mp4'); F=[]; at=-1; A=json.load(open(f'{d}/{film}-{scr}.json')).get('at') or []
    for t in T:
        n=bisect.bisect_left(A,t-0.02) if A else max(0,int(round(t*30))-1)
        if n<at or n-at>40: c.set(cv2.CAP_PROP_POS_FRAMES,n); at=n
        while at<n: c.grab(); at+=1
        ok,f=c.read(); at+=1; F.append(f)
    return F
def page(F,scr,j,side,y):
    if scr=='phone': col,w=4,600
    else: col,w=2,1200
    P=[cv2.resize(f[y[0]:y[1]],(w,int(w*(y[1]-y[0])/f.shape[1])),interpolation=cv2.INTER_AREA) for f in F]; h=P[0].shape[0]; rows=(len(P)+col-1)//col; im=np.full((56+rows*(h+8),col*(w+8),3),30,np.uint8); cv2.putText(im,'pair %d   %s'%(j,side),(14,40),0,1.1,(255,255,255),2,cv2.LINE_AA)
    for i,p in enumerate(P): r,q=divmod(i,col); a,b=56+r*(h+8),q*(w+8); im[a:a+h,b:b+w]=p; cv2.putText(im,str(i+1),(b+12,a+40),0,1.1,(0,0,0),6,cv2.LINE_AA); cv2.putText(im,str(i+1),(b+12,a+40),0,1.1,(255,255,255),2,cv2.LINE_AA)
    cv2.imwrite('%s/pair%02d%s.jpg'%(OUT,j,side),im,[1,90]); return im.shape
j=0
for l in open(sys.argv[3]):
    p=l.split()
    if not p or p[0][0]=='#': continue
    j+=1; film,scr,t0,st=p[0],p[1],float(p[2]),float(p[3]); y=[int(v) for v in p[4:6]] if len(p)>5 else ([200,1488] if scr=='phone' else [80,640]); T=[t0+i*st for i in range(8 if scr=='phone' else 6)]; flip=rnd.random()<0.5; S=[page(grab(R[w],film,scr,T),scr,j,s,y) for w,s in ((('B','X'),('A','Y')) if flip else (('A','X'),('B','Y')))]; K['pair%02d'%j]={'moment':l.strip(),'X':'after' if flip else 'before','Y':'before' if flip else 'after'}; print(j,l.strip(),S[0])
json.dump(K,open(OUT.rstrip('/')+'.key.json','w'),indent=1)
