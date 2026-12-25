# rows.py <out.jpg> <cell width> <per row> <folder>/<film>:<from>:<step>:<n> ...
import sys,os,cv2,numpy as np
out,W,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); R=[]
def find(F,film,a,b):
    for f in sorted(os.listdir(F)):
        if not f.endswith('.mp4'): continue
        q=f[:-4].split('-')
        if q[0]!=film: continue
        s=float(q[1].replace('_','.')) if len(q)>1 else 0.0; c=cv2.VideoCapture(F+'/'+f); end=s+c.get(7)/c.get(5)
        if s<=a+0.05 and end>=b-0.1: return c,s
    return None,0
for a in sys.argv[4:]:
    F,r=a.rsplit('/',1); film,t0,st,n=r.split(':'); t0,st,n=float(t0),float(st),int(n); c,s=find(F,film,t0,t0+st*(n-1)); row=[]
    for i in range(N):
        t=t0+st*i; ok=False
        if c is not None and i<n: c.set(1,max(0,round((t-s)*c.get(5)))); ok,m=c.read()
        if ok: m=cv2.resize(m,(W,int(W*m.shape[0]/m.shape[1])),interpolation=cv2.INTER_AREA); H=m.shape[0]
        else: m=None
        row.append((m,'%s %s %.1f'%(os.path.basename(F),film,t)))
    H=max([m.shape[0] for m,_ in row if m is not None] or [100]); L=[]
    for m,l in row: m=np.zeros((H,W,3),np.uint8) if m is None else m.copy(); cv2.putText(m,l,(5,14),cv2.FONT_HERSHEY_SIMPLEX,0.42,(255,255,255),1,cv2.LINE_AA); L.append(m)
    R.append(np.hstack(L))
w=max(r.shape[1] for r in R); R=[np.hstack([r,np.zeros((r.shape[0],w-r.shape[1],3),np.uint8)]) for r in R]; cv2.imwrite(out,np.vstack(R),[1,90]); print(np.vstack(R).shape)
