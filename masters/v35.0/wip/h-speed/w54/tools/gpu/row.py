# row.py <out> <width a picture> <n a row> video:from:step:count ...   whole pictures in rows, the film's black bars cut away
import sys,cv2,numpy as np
out,w,per=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); P=[]
for q in sys.argv[4:]:
    f,a,s,n=q.rsplit(':',3); c=cv2.VideoCapture(f); fps=c.get(5); b=f.rsplit('/',1)[-1][:-4].split('-'); T0=float(b[1].replace('_','.')) if len(b)>1 else 0.0
    for i in range(int(n)):
        t=float(a)+i*float(s)
        if t<T0-0.02 or (t-T0)*fps>c.get(7)-0.5: print('NOT IN THE FILE (times are the film\'s own; this file holds %.1f to %.1f): %s at %.2f'%(T0,T0+c.get(7)/fps,b[0],t)); continue
        c.set(1,int(round((t-T0)*fps))); ok,im=c.read()
        if not ok: continue
        h=im.shape[0]; im=im[int(h*.11):int(h*.89)]; im=cv2.resize(im,(w,int(w*im.shape[0]/im.shape[1])),interpolation=cv2.INTER_AREA); cv2.putText(im,'%.2f'%t,(6,20),0,0.55,(255,255,255),1,cv2.LINE_AA); P.append(im)
R=[np.hstack(P[i:i+per]+[np.zeros_like(P[0])]*(per-len(P[i:i+per]))) for i in range(0,len(P),per)]; cv2.imwrite(out,np.vstack(R),[1,88]); print(np.vstack(R).shape)
