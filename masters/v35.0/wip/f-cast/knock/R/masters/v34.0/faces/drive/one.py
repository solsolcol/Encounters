# one.py <out.png> <size> <label=file.npz@seconds[:yaw]>... : single large pictures side by side
import sys; sys.path.insert(0,'port'); import draw as d, numpy as np, cv2
R=[]
for a in sys.argv[3:]:
    n,f=a.split('=',1); f,t=f.rsplit('@',1); t,*y=t.split(':'); Z=np.load(f); W=Z['w']; N=[str(q) for q in Z['names']]; i=min(len(W)-1,int(round(float(t)*60))); im=d.frame(W[i],N,int(sys.argv[2]),yaw=float(y[0]) if y else 0,crop=(0,-0.4,10.4),on=(n.split('|')[1] if '|' in n else None)); cv2.putText(im,f'{n} {float(t):.2f}',(8,22),cv2.FONT_HERSHEY_SIMPLEX,0.6,(255,255,255),1,cv2.LINE_AA); R.append(im)
    o=sorted(((W[i,j],N[j]) for j in range(52)),reverse=True)[:14]; print(n,t,' '.join(f'{m}:{v:.2f}' for v,m in o))
cv2.imwrite(sys.argv[1],np.hstack(R)); print(np.hstack(R).shape)
