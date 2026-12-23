# which triangles round his neck are skin, T-shirt or cardigan, by their paint averaged over 4 mm of the same surface; drawn unrolled as the outermost of skin and T-shirt
import sys, numpy as np, cv2; from scipy.spatial import cKDTree; from PIL import Image
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'
D=np.load(R+'full-tall.npz',allow_pickle=True); LM=np.load(R+'lm3d-tall.npy'); T_=cv2.imread(S+'him2c.png')[...,::-1].astype(float)/255; H,W=T_.shape[:2]; SC=.87; P=SC*(D['pos'].astype(float)+np.array([0,1,0])); ix=D['ix']; uv=D['uv'].astype(float)
lin=lambda a: np.where(a>0.04045,((a+0.055)/1.055)**2.4,a/12.92); chin=LM[152]; ax,zc=chin[0],chin[2]-.115; tri=P[ix]; y0,y1=chin[1]-.125,chin[1]-.02
T=np.where((tri[:,:,1].min(1)<y1)&(tri[:,:,1].max(1)>y0)&(np.abs(tri[:,:,0]-ax).max(1)<.14)&(tri[:,:,2].max(1)>zc-.10))[0]; print(len(T),'triangles')
b=np.array([(1/3,1/3),(.6,.2),(.2,.6),(.2,.2)]); pt=[];cl=[];nr=[]; fn=np.cross(tri[T][:,1]-tri[T][:,0],tri[T][:,2]-tri[T][:,0]); ar=np.linalg.norm(fn,axis=1)/2; fn/=np.maximum(2*ar[:,None],1e-12)
for u,v in b:
    pt.append(tri[T][:,0]*(1-u-v)+tri[T][:,1]*u+tri[T][:,2]*v); q=uv[ix[T]]; t=q[:,0]*(1-u-v)+q[:,1]*u+q[:,2]*v; cl.append(lin(T_[np.clip((t[:,1]*H).astype(int),0,H-1),np.clip((t[:,0]*W).astype(int),0,W-1)]))
pt=np.concatenate(pt); cl=np.concatenate(cl); nr=np.tile(fn,(4,1)); kd=cKDTree(pt); mean=np.zeros((len(T),3)); sd=np.zeros(len(T))
for i in range(len(T)):
    j=kd.query_ball_point(tri[T[i]].mean(0),0.0035); j=np.array(j); j=j[(nr[j]*fn[i]).sum(1)>0.3]; c=cl[j]; mean[i]=c.mean(0); sd[i]=(c@[.2126,.7152,.0722]).std()
L=mean@[.2126,.7152,.0722]; skin=(mean[:,0]>1.6*mean[:,2])&(L>.10); knit=~skin&((L>.045)|(sd>.035)); cloth=~skin&~knit; print('skin',skin.sum(),'knit',knit.sum(),'cloth',cloth.sum()); np.savez(S+'knit.npz',T=T,skin=skin,knit=knit,cloth=cloth)
TH=np.degrees(np.arctan2(P[:,0]-ax,P[:,2]-zc)); RR=np.hypot(P[:,0]-ax,P[:,2]-zc); K=12; w,h=240*K//2,int((y1-y0)*1000*8); 
import ctypes as C; Lb=C.CDLL(S+'ras.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); ip=np.ctypeslib.ndpointer(np.int32,flags='C'); Lb.ras.argtypes=[C.c_int]*3+[ip,fp,fp,fp,fp,ip,fp,fp,C.c_int]
def draw(keep,mode):
    t=ix[T[keep]]; t=t[np.ptp(TH[t],axis=1)<60]; x=((TH+120)*K/2).astype(np.float32); y=((y1-P[:,1])*8000).astype(np.float32); z=(RR*1000).astype(np.float32); Z=np.full(w*h,-1e9,np.float32); Ti=np.full(w*h,-1,np.int32); a=np.zeros(w*h,np.float32); bb=np.zeros(w*h,np.float32); t=np.ascontiguousarray(t,np.int32); Lb.ras(w,h,len(t),t,x,y,z,Z,Ti,a,bb,0); ok=Ti>=0; q=t[Ti[ok]]
    im=np.zeros((w*h,3)); 
    if mode=='paint': u=uv[q[:,0]]*a[ok][:,None]+uv[q[:,1]]*bb[ok][:,None]+uv[q[:,2]]*(1-a[ok]-bb[ok])[:,None]; im[ok]=T_[np.clip((u[:,1]*H).astype(int),0,H-1),np.clip((u[:,0]*W).astype(int),0,W-1)]
    else: im[ok]=np.clip((Z[ok]-50)/60,0,1)[:,None]
    return im.reshape(h,w,3)
I=np.vstack([draw(np.ones(len(T),bool),'paint'),draw(~knit,'paint'),draw(~knit,'r')]); Image.fromarray((I*255).astype(np.uint8)).save(S+'knit.png'); print(I.shape)
