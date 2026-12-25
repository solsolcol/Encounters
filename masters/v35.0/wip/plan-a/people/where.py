import sys,cv2,numpy as np,glob
for pre in sys.argv[1:]:
    F=sorted(glob.glob(pre+'*.jpg')); A=[cv2.GaussianBlur(cv2.cvtColor(cv2.imread(f),6),(9,9),0).astype(int) for f in F]; M=sum((abs(a-b)>18).astype(int) for a,b in zip(A,A[1:])); ys,xs=np.where(M>1); print(pre[-14:],len(F),'x',np.percentile(xs,[2,50,98]).astype(int) if len(xs) else None,'y',np.percentile(ys,[2,50,98]).astype(int) if len(ys) else None)
