# silent.py <board folder w/bN> <film>: the storyboard's pictures in order, no words and no names: OUT/silent-<film>/<phone|desk>/NN.jpg, and two contact sheets (sheet-phone.jpg, sheet-desk.jpg) numbered only
import sys,os,glob,shutil,cv2,numpy as np
B,F=sys.argv[1:3]; O='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/silent-'+F
shutil.rmtree(O,ignore_errors=True)
for w in ('phone','desk'):
    P=sorted(glob.glob(f'{B}/{F}-{w}/{w}/*.jpg'))
    os.makedirs(f'{O}/{w}'); n=0; T=[]
    for p in P:
        a=cv2.imread(p); h=a.shape[0]
        if a.mean()<4: continue
        r=np.where(a.max(axis=(1,2))>12)[0]; 
        y0,y1=int(h*0.11),int(h*0.89); a=a[y0:y1]
        n+=1; cv2.imwrite(f'{O}/{w}/{n:02d}.jpg',a,[1,92]); k=(300 if w=='phone' else 620)/a.shape[1]; t=cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA); cv2.putText(t,str(n),(8,26),0,0.8,(255,255,255),2,cv2.LINE_AA); T.append(t)
    c=9 if w=='phone' else 4
    while len(T)%c: T.append(np.zeros_like(T[0]))
    cv2.imwrite(f'{O}/sheet-{w}.jpg',np.vstack([np.hstack(T[i:i+c]) for i in range(0,len(T),c)]),[1,90]); print(w,n)
