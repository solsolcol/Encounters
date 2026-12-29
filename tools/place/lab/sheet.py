import cv2,numpy as np,sys,os,glob
# sheet.py <out> <folder of folders> <names,comma> <moment> ... : a row a moment, its values side by side
O,D,N=sys.argv[1:4]; N=N.split(','); H=int(os.environ.get('H','420')); R=[]
for m in sys.argv[4:]:
    fs=glob.glob(D+'/*/'+m); 
    if not fs: print('none',m); continue
    r=[]
    for n in N:
        f=fs[0]+'/'+n+'.jpg'
        if not os.path.exists(f): print('no',m,n); continue
        a=cv2.imread(f); h=a.shape[0]
        if '-play-' not in m: a=a[int(h*0.107):int(h*0.893)]
        l=float(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).mean()); a=cv2.resize(a,(round(a.shape[1]*H/a.shape[0]),H),interpolation=cv2.INTER_AREA); t='%s %s %d'%(m if n==N[0] else '',n,l); cv2.putText(a,t,(6,16),0,0.45,(0,0,0),3,cv2.LINE_AA); cv2.putText(a,t,(6,16),0,0.45,(255,255,255),1,cv2.LINE_AA); r+=[a,np.full((H,3,3),255,np.uint8)]
    if r: R.append(np.hstack(r[:-1]))
cols=int(os.environ.get('COLS','2')); rows=[]
for i in range(0,len(R),cols):
    q=R[i:i+cols]; rows.append(np.hstack([x for r in q for x in (r,np.zeros((H,10,3),np.uint8))][:-1]))
M=max(r.shape[1] for r in rows); X=np.vstack([np.hstack([r,np.zeros((H,M-r.shape[1],3),np.uint8)]) for r in rows]); cv2.imwrite(O,X,[1,90]); print(X.shape)
