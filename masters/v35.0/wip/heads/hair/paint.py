import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from shape import *; from draw import raster,shade; from scipy.spatial import cKDTree
def texels(U,T,h,w):      # every texel whose middle lies on a triangle: (row, column, triangle, three shares)
    out=[]; q=U[T]*[w,h]; mn=np.floor(q.min(1)-0.5).astype(int); mx=np.ceil(q.max(1)-0.5).astype(int)
    for i in range(len(T)):
        a,b,c=q[i]; d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-12: continue
        xs=np.arange(mn[i,0],mx[i,0]+1); ys=np.arange(mn[i,1],mx[i,1]+1); 
        if len(xs)*len(ys)>40000: continue
        X,Y=np.meshgrid(xs+.5,ys+.5); u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/d; v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/d; r=1-u-v; m=(u>=-1e-4)&(v>=-1e-4)&(r>=-1e-4)
        if m.any(): yy,xx=np.nonzero(m); out.append(np.stack([ys[yy],xs[xx],np.full(len(yy),i),u[m],v[m],r[m]],1))
    return np.concatenate(out)
lin=lambda c:(np.asarray(c,float)/255)**2.2; srgb=lambda c:np.clip(c,0,1)**(1/2.2)*255
