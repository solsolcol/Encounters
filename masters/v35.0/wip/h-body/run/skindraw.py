# skindraw.py <out.jpg> <a.bin> [<b.bin> ...] : each body drawn from its own front, its left side, its back and its right, side by side; forearms and hands in red (left) and blue (right), upper arms pale, legs dark. A z-buffer of its own points: the mesh is dense enough
import sys,numpy as np,cv2
import os
Z_=float(os.environ.get('ZOOM','1')); BASE=float(os.environ.get('BASE','0.45')); VW=[float(x) for x in os.environ.get('VIEWS','0,90,180,270').split(',')]; K=640/1.15*Z_; rows=[]
for f in sys.argv[2:]:
    b=open(f,'rb').read(); h=np.frombuffer(b[:20],np.float32); n=int(h[0]); P=np.frombuffer(b[20:20+12*n],np.float32).reshape(-1,3); F=np.frombuffer(b[20+12*n:],np.uint8); g=h[1:4]; ry=h[4]; Q=P-g; c,s=np.cos(-ry),np.sin(-ry); X=Q[:,0]*c+Q[:,2]*s; Z=-Q[:,0]*s+Q[:,2]*c; Y=Q[:,1]; ims=[]
    for a in VW:
        r=np.radians(a); u=X*np.cos(r)-Z*np.sin(r); d=X*np.sin(r)+Z*np.cos(r); W,Hh=520,900; px=(W/2+u*K).astype(int); py=(Hh-60-(Y-BASE)*K).astype(int); ok=(px>1)&(px<W-2)&(py>1)&(py<Hh-2); o=np.argsort(d[ok]); px,py,dd,ff=px[ok][o],py[ok][o],d[ok][o],F[ok][o]; im=np.zeros((Hh,W),np.int32)-1; zb=np.full((Hh,W),-9.0)
        order=np.arange(len(dd))
        for ox in (-2,-1,0,1,2):
            for oy in (-2,-1,0,1,2): m=dd>zb[py+oy,px+ox]; a_,b_,c_,d_=py[m]+oy,px[m]+ox,dd[m],ff[m]; im[a_,b_]=d_; zb[a_,b_]=c_
        zz=cv2.GaussianBlur(np.where(zb<-8,0,zb).astype(np.float32),(0,0),1.2); gx=cv2.Sobel(zz,cv2.CV_32F,1,0,ksize=3)*K/8; gy=cv2.Sobel(zz,cv2.CV_32F,0,1,ksize=3)*K/8; nn=1/np.sqrt(1+gx**2+gy**2); sh=np.clip((0.35*(-gx)+0.45*gy+0.8)*nn,0.15,1.15); col=np.array([[190,190,190],[70,70,235],[235,120,60],[205,220,235],[120,120,135]],np.float32)[np.maximum(im,0)]; out=np.where((im<0)[...,None],[34,30,28],col*sh[...,None]); ims.append(np.clip(out,0,255).astype(np.uint8))
    rows.append(np.hstack(ims))
cv2.imwrite(sys.argv[1],np.vstack(rows),[1,90]); print(np.vstack(rows).shape)
