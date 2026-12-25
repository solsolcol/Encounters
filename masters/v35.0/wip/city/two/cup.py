import numpy as np,cv2
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
def load(k):
    return [np.fromfile(O+k+e,t).reshape(-1,n) for e,t,n in (('.p',np.float32,3),('.n',np.float32,3),('.u',np.float32,2),('.i',np.uint32,3))]
for k,h in (('w55kopi',.068),('w55saucer',.018),('w55handset',None),('w55dish',.024),('w55napkin',.004)):
    P,N,U,I=load(k); lo,hi=P.min(0),P.max(0); s=1 if h is None else h/(hi[1]-lo[1]); c=(lo+hi)/2; Q=(P-[c[0],lo[1],c[2]] if h else P)*s; print(k,'scale %.4f'%s,'box',np.round(Q.min(0),4),np.round(Q.max(0),4))
    if k=='w55kopi':
        # the coffee: nearly level faces inside, below the rim
        f=Q[I]; n=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]); A=np.linalg.norm(n,axis=1)/2; ny=n[:,1]/np.maximum(1e-12,2*A); cy=f.mean(1); m=(ny>.985)&(cy[:,1]>.02)&(cy[:,1]<.066)
        H,e=np.histogram(cy[m][:,1],bins=46,range=(.02,.066),weights=A[m]); print('level faces by height',[(round(e[i],4),round(H[i]*1e4,2)) for i in range(46) if H[i]>2e-5])
        y=e[int(np.argmax(H))]; q=cy[m&(np.abs(cy[:,1]-y)<.002)]; print('coffee at',round(float(np.median(q[:,1])),4),'middle',np.round(q.mean(0),4),'reach',np.round(q.min(0),4),np.round(q.max(0),4)); 
        r=Q[(Q[:,1]>.064)]; print('rim: middle',np.round((r.min(0)+r.max(0))/2,4),'reach',np.round(r.min(0),4),np.round(r.max(0),4)); b=Q[Q[:,1]<.004]; print('foot: middle',np.round((b.min(0)+b.max(0))/2,4),np.round(b.min(0),4),np.round(b.max(0),4))
    if k=='w55saucer':
        b=Q[Q[:,1]<.002]; print('foot',np.round(b.min(0),4),np.round(b.max(0),4),'middle',np.round((b.min(0)+b.max(0))/2,4)); d=np.hypot(Q[:,0],Q[:,2]); i=np.argsort(-d)[:40]; print('farthest (the spoon\'s end)',np.round(Q[i].mean(0),4),'its lowest',round(float(Q[i][:,1].min()),4)); 
        c0=(b.min(0)+b.max(0))/2; e_=np.hypot(Q[:,0]-c0[0],Q[:,2]-c0[2]); H,ee=np.histogram(e_,bins=24); print('reach from its foot\'s middle',[(round(ee[j],3),int(H[j])) for j in range(24)])
