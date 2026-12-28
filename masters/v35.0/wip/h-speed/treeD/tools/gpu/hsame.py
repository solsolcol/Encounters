# hsame.py <folder A> <folder B> : pixel by pixel and bone by bone
import sys,os,glob,json,cv2,numpy as np
A,B=sys.argv[1:3]; bad=0; N=sorted(os.path.basename(f)[:-4] for f in glob.glob(A+'/*.png')); ma=json.load(open(A+'/meta.json')); mb=json.load(open(B+'/meta.json'))
for n in N:
    if not os.path.exists(f'{B}/{n}.png'): print(n,'MISSING'); bad+=1; continue
    a=cv2.imread(f'{A}/{n}.png').astype(int); b=cv2.imread(f'{B}/{n}.png').astype(int); d=np.abs(a-b).max(2); x=np.fromfile(f'{A}/{n}.bones','<f4'); y=np.fromfile(f'{B}/{n}.bones','<f4'); bd=float(np.abs(x-y).max()) if x.size==y.size and x.size else (0.0 if x.size==y.size else -1); c=float(np.abs(np.array(ma[n]['cam'])-np.array(mb[n]['cam'])).max())
    ys,xs=np.nonzero(d>2); box=f' box {xs.min()}-{xs.max()} x {ys.min()}-{ys.max()}' if len(xs) else ''
    k=int((d>0).sum()); bad+=bool(k or bd); (k or bd>1e-6 or len(sys.argv)>3) and print(f"{n:14s} pixels that differ {k:7d} of {d.size} (most {int(d.max())}, over 2: {int((d>2).sum())}) | bones {x.size//16} furthest {bd:.2e} | lens {c:.1e} | drawn {ma[n]['calls']} {mb[n]['calls']}{box}")
print('ALL THE SAME' if not bad else f'{bad} of {len(N)} differ')
