import sys, ctypes as C, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'
from PIL import Image
L=C.CDLL(S+'ras.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); ip=np.ctypeslib.ndpointer(np.int32,flags='C'); L.ras.argtypes=[C.c_int]*3+[ip,fp,fp,fp,fp,ip,fp,fp,C.c_int]
npz,sheet,lmf,SC,out=sys.argv[1:6]; SC=float(SC); D=np.load(npz,allow_pickle=True); lm=np.load(lmf); P=SC*(D['pos'].astype(float)+np.array([0,1,0])); ix=D['ix']; uv=D['uv'].astype(float); T=np.asarray(Image.open(sheet).convert('RGB'),np.float32)
chin=lm[152]; ax=chin[0]; y0,y1=chin[1]-0.125,chin[1]-0.02; m=(P[:,1]>y0-0.01)&(P[:,1]<y1+0.01)&(np.abs(P[:,0]-ax)<0.09)
# the neck's axis: the middle of the skin's own ring at mid height
k=(np.abs(P[:,1]-(chin[1]-0.055))<0.004)&(np.abs(P[:,0]-ax)<0.075); zc=(P[k,2].min()+P[k,2].max())/2; print('neck ring z',P[k,2].min().round(3),P[k,2].max().round(3),'axis',round(ax,3),round(zc,3),'chin z',chin[2].round(3))
zc=float(sys.argv[6]) if len(sys.argv)>6 else P[k,2].max()-0.055
th=np.degrees(np.arctan2(P[:,0]-ax,P[:,2]-zc)); r=np.hypot(P[:,0]-ax,P[:,2]-zc); Kt,Ky=10,8; W,H=int(150*Kt),int((y1-y0)*1000*Ky)
t=ix[m[ix].all(1)&(np.abs(th[ix]).max(1)<100)&((th[ix].max(1)-th[ix].min(1))<40)]; x=((th+75)*Kt).astype(np.float32); y=((y1-P[:,1])*1000*Ky).astype(np.float32); z=(r*1000).astype(np.float32); Z=np.full(W*H,-1e9,np.float32); Ti=np.full(W*H,-1,np.int32); a=np.zeros(W*H,np.float32); b=np.zeros(W*H,np.float32); t=np.ascontiguousarray(t,np.int32); L.ras(W,H,len(t),t,x,y,z,Z,Ti,a,b,0)
ok=Ti>=0; q=t[Ti[ok]]; u=uv[q[:,0]]*a[ok][:,None]+uv[q[:,1]]*b[ok][:,None]+uv[q[:,2]]*(1-a[ok]-b[ok])[:,None]; h,w=T.shape[:2]; im=np.zeros((W*H,3),np.float32); im[ok]=T[np.clip((u[:,1]%1)*h,0,h-1).astype(int),np.clip((u[:,0]%1)*w,0,w-1).astype(int)]
Image.fromarray(im.reshape(H,W,3).astype(np.uint8)).save(out); R=np.where(ok,Z,0).reshape(H,W); lo,hi=np.percentile(R[R>0],[2,98]); Image.fromarray((np.clip((R-lo)/(hi-lo),0,1)*255).astype(np.uint8)).save(out.replace('.png','-r.png')); print(W,H,'radius',lo,hi)
