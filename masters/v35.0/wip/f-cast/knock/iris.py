# iris.py <dump> ... : where each iris stands between its eye's corners (0 the nose's, 1 the ear's), mm from the eye's middle, by the look
import sys, json, numpy as np; T='/home/user/Encounters/tools/face'; sys.path.insert(0,T); A=sys.argv[1:]; sys.argv=['x','d',T+'/standard.json']; import facedraw as F, facecheck as C
from scipy import ndimage as ndi; from PIL import Image
for d in A:
    h=F.Head(d); E=C.eyes(h); print('==',d.split('/')[-1], 'names', h.names[:12] if len(h.names)<14 else len(h.names)); M=[]
    for lx in (0,0.2,-0.2,0.57,-0.57):
        row=[]
        for e in E:
            im,info=h.draw({'lookX':lx},0,e['C'],C.HW,C.KF,asp=C.ASP,mode='paint',ss=1,lash=False); b=C.lum(h.bare.astype(np.float32)); v,t,u,ok,X,Y=C.grids(h,e,b.shape); o=ok&(v>0.05)&(v<0.95)&(u>0.02)&(u<0.98); wt=np.percentile(b[o],80); dk=o&(b<0.42*wt); lab,n=ndi.label(ndi.binary_opening(dk,iterations=3)); s=ndi.sum(dk,lab,range(1,n+1)) if n else []; k=lab==(1+int(np.argmax(s))) if n else dk
            ys,xs=np.nonzero(k); x=X[xs]*1000; w=(np.percentile(x,97)+np.percentile(x,3))/2; mid=ok&(np.abs(v-0.5)<0.03); 
            ci=X[np.nonzero(mid&(np.abs(u-0.02)<0.02))[1]].mean()*1000; co=X[np.nonzero(mid&(np.abs(u-0.98)<0.02))[1]].mean()*1000; row.append((round((w-ci)/(co-ci),3), round(abs(co-ci),1), round(np.percentile(x,97)-np.percentile(x,3),1), round((w-(ci+co)/2)*e['sg']*1,2)))
            if lx==0: Image.fromarray((np.clip(h.bare,0,1)*255).astype(np.uint8)).save(d+'-%s.png'%e['nm'])
        print('look %+.2f'%lx,' right eye: at %.3f of %.1f mm (iris %.1f wide), %+.2f mm toward the nose |'%row[0],' left eye: at %.3f of %.1f mm (iris %.1f wide), %+.2f mm toward the nose'%row[1])
