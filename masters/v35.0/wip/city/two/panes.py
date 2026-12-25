# panes.py : the panes of glass of a car, as polygons in metres, read off its own paint drawn square on (side: z,y ; front/back: x,y), closed and rounded
import cv2,numpy as np,json
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
lin=lambda c: np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
out={}
def poly(m,ox,flip,name,ppm=300,amin=900,eps=2.2):
    m=(m*255).astype(np.uint8); n,lab,st,_=cv2.connectedComponentsWithStats(m,8); R=[]
    for i in range(1,n):
        if st[i,4]<amin: continue
        q=(lab==i).astype(np.uint8)*255
        cs,_=cv2.findContours(q,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(cs,key=cv2.contourArea); a=cv2.approxPolyDP(c,eps,True)[:,0,:]
        H=m.shape[0]; P=[[round(float((ox+x/ppm)*(-1 if flip else 1)),3),round(float((H-1-y)/ppm),3)] for x,y in a]; R.append((st[i,4],P))
    R.sort(key=lambda r:-r[0]); print(name,[(int(a),len(p)) for a,p in R]); return [p for a,p in R]
import sys
print('shapes'); 
for k in ('e4sedanfar','e4suvfar'):
    for v in ('side','side2','front','back'): m=cv2.imread(O+f'{k}-{v}.jpg'); print(k,v,m.shape)
def grid(k,v,x0,y1,xa,xb,ya,yb,s=2.4,gain=3.2):
    m=cv2.imread(O+f'{k}-{v}.jpg').astype(np.float32); X0=int((xa-x0)*300); X1=int((xb-x0)*300); Y0=int((y1-yb)*300); Y1=int((y1-ya)*300); q=np.clip(m[max(0,Y0):Y1,max(0,X0):X1]*gain,0,255).astype(np.uint8); q=cv2.resize(q,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    for i in range(int(np.ceil(xa*10)),int(xb*10)+1):
        X_=int((i/10-xa)*300*s); cv2.line(q,(X_,0),(X_,q.shape[0]),(0,200,255) if i%5==0 else (90,90,0),1); cv2.putText(q,'%.1f'%(i/10),(X_+2,12),0,0.42,(0,255,255),1,cv2.LINE_AA)
    for j in range(int(np.ceil(ya*20)),int(yb*20)+1):
        Y_=int((yb-j/20)*300*s); cv2.line(q,(0,Y_),(q.shape[1],Y_),(0,200,255) if j%2==0 else (90,90,0),1); cv2.putText(q,'%.2f'%(j/20),(2,Y_-2),0,0.42,(0,255,255),1,cv2.LINE_AA)
    return q
if len(sys.argv)>1 and sys.argv[1]=='suv':
    import subprocess
    a=grid('e4suvfar','side',-2.38,1.83,-1.2,2.2,1.12,1.80,2.0); b=grid('e4suvfar','front',-1.055,1.83,-0.85,0.85,1.15,1.8,2.0); c=grid('e4suvfar','back',-1.055,1.83,-0.85,0.85,1.15,1.8,2.0)
    d=np.hstack([b,np.zeros((b.shape[0],8,3),np.uint8),c]); w=max(a.shape[1],d.shape[1]); pad=lambda z: np.pad(z,((0,8),(0,w-z.shape[1]),(0,0))); cv2.imwrite(O+'suvgrid.jpg',np.vstack([pad(a),pad(d)]),[1,92]); print(np.vstack([pad(a),pad(d)]).shape)
if len(sys.argv)>1 and sys.argv[1]=='sedan':
    for v,x0,y1 in (('side',-2.200,1.388),('front',-0.889,1.388),('back',-0.889,1.388)):
        m=cv2.imread(O+f'e4sedanfar-{v}.jpg'); L=lin(m/255.).max(2); H,Wd=L.shape; yy=(y1-np.arange(H)/300.)[:,None]
        g=((L>.02)&(L<.24)&(yy>(0.93 if v=='side' else 0.955))&(yy<1.345)&(m.sum(2)>20)); g[:, :34]=False
        g=g.astype(np.uint8); g=cv2.morphologyEx(g,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17) if v!='side' else (5,5)))
        n,lab,st,_=cv2.connectedComponentsWithStats(g,8)
        for i in range(1,n):
            if st[i,4]<1500: continue
            q=(lab==i).astype(np.uint8); cs,_=cv2.findContours(q,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(cs,key=cv2.contourArea); a=cv2.approxPolyDP(c,2.4,True)[:,0,:]
            print(v,int(st[i,4]),[[round(float(x0+x/300),3),round(float(y1-y/300),3)] for x,y in a])
    a=grid('e4sedanfar','side',-2.2,1.388,-1.2,1.1,0.85,1.36,2.6,1.6); b=grid('e4sedanfar','front',-0.889,1.388,-0.75,0.75,0.88,1.36,2.0,1.6); c=grid('e4sedanfar','back',-0.889,1.388,-0.75,0.75,0.88,1.36,2.0,1.6)
    d=np.hstack([b,np.zeros((b.shape[0],8,3),np.uint8),c]); w=max(a.shape[1],d.shape[1]); pad=lambda z: np.pad(z,((0,8),(0,w-z.shape[1]),(0,0))); cv2.imwrite(O+'sedgrid.jpg',np.vstack([pad(a),pad(d)]),[1,92]); print(np.vstack([pad(a),pad(d)]).shape)
