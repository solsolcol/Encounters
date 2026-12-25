# strip.py <out.png> <times,..> <label=file.npz>... : one row a source, one picture a moment
import sys; sys.path.insert(0,'port'); import draw as d, numpy as np, cv2
out,ts=sys.argv[1],[float(q) for q in sys.argv[2].split(',')]; R=[]; ya=float(__import__('os').environ.get('YAW','0'))
for a in sys.argv[3:]:
    n,f=a.split('=',1); Z=np.load(f); W=Z['w']; N=[str(q) for q in Z['names']]; row=[]
    for t in ts:
        im=d.frame(W[min(len(W)-1,int(round(t*60)))],N,int(__import__('os').environ.get('SIZE','460')),yaw=ya,crop=(0,-0.6,10.6),on=(n.split('|')[1] if '|' in n else None)); cv2.putText(im,f'{n} {t:.2f}',(6,18),cv2.FONT_HERSHEY_SIMPLEX,0.5,(255,255,255),1,cv2.LINE_AA); row.append(im)
    R.append(np.hstack(row))
cv2.imwrite(out,np.vstack(R)); print(out,R[0].shape)
