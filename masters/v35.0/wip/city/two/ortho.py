# ortho.py <key> <view: side|front|back|top|low> <px a metre> <texture no> <out> : a model's own paint seen square on (z-buffer, no light), a ruler of 10 cm along two edges
import sys,numpy as np,cv2
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
k,view,S,tn,out=sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4],sys.argv[5]
P=np.fromfile(O+k+'.p',np.float32).reshape(-1,3); N=np.fromfile(O+k+'.n',np.float32).reshape(-1,3); U=np.fromfile(O+k+'.u',np.float32).reshape(-1,2); I=np.fromfile(O+k+'.i',np.uint32).reshape(-1,3); T=cv2.imread(O+k+tn+'.jpg')
long=0 if np.ptp(P[:,0])>np.ptp(P[:,2]) else 2; wide=2-long
A={'side':(long,1,wide,1),'side2':(long,1,wide,-1),'front':(wide,1,long,-1),'back':(wide,1,long,1),'top':(long,wide,1,1)}[view]
u,v,d,s=A; X=P[:,u]; Y=P[:,v]; Z=P[:,d]*s; x0,x1,y0,y1=X.min(),X.max(),Y.min(),Y.max(); W=int((x1-x0)*S)+2; H=int((y1-y0)*S)+2
img=np.zeros((H,W,3),np.uint8); zb=np.full((H,W),-1e9,np.float32); px=(X-x0)*S; py=(y1-Y)*S; th,tw=T.shape[:2]
for a,b,c in I:
    xa,xb,xc=px[a],px[b],px[c]; ya,yb,yc=py[a],py[b],py[c]; den=(yb-yc)*(xa-xc)+(xc-xb)*(ya-yc)
    if abs(den)<1e-9: continue
    i0,i1=int(max(0,min(xa,xb,xc))),int(min(W-1,max(xa,xb,xc)))+1; j0,j1=int(max(0,min(ya,yb,yc))),int(min(H-1,max(ya,yb,yc)))+1
    gx,gy=np.meshgrid(np.arange(i0,i1)+.5,np.arange(j0,j1)+.5); la=((yb-yc)*(gx-xc)+(xc-xb)*(gy-yc))/den; lb=((yc-ya)*(gx-xc)+(xa-xc)*(gy-yc))/den; lc=1-la-lb
    m=(la>=-1e-4)&(lb>=-1e-4)&(lc>=-1e-4)
    if not m.any(): continue
    z=la*Z[a]+lb*Z[b]+lc*Z[c]; m&=z>zb[j0:j1,i0:i1]
    if not m.any(): continue
    uu=(la*U[a,0]+lb*U[b,0]+lc*U[c,0])*tw; vv=(la*U[a,1]+lb*U[b,1]+lc*U[c,1])*th; col=T[np.clip(vv,0,th-1).astype(int),np.clip(uu,0,tw-1).astype(int)]
    img[j0:j1,i0:i1][m]=col[m]; zb[j0:j1,i0:i1][m]=z[m]
np.save(O+k+'-'+view+'-z.npy',zb)
for i in range(0,int((x1-x0)*10)+1):
    X_=int(i*S/10); cv2.line(img,(X_,H-1),(X_,H-(14 if (i%5) else 26)),(0,255,255),1)
    if i%5==0: cv2.putText(img,'%.1f'%(x0+i/10),(X_+2,H-28),0,0.42,(0,255,255),1,cv2.LINE_AA)
for j in range(0,int((y1-y0)*10)+1):
    Y_=H-1-int(j*S/10); cv2.line(img,(0,Y_),((14 if j%5 else 26),Y_),(0,255,255),1)
    if j%5==0: cv2.putText(img,'%.1f'%(y0+j/10),(28,Y_+4),0,0.42,(0,255,255),1,cv2.LINE_AA)
cv2.imwrite(out,img,[1,92]); print(img.shape,'x from %.3f, y to %.3f'%(x0,y1))
