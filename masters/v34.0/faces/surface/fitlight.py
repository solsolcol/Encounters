# fitlight.py <who> <picture> <side>: the game's own picture of a face taken apart: its pose found from its landmarks, the same head drawn from the same lens (paint and normals), and the light on it worked out as
# paint x (ambient + sky.n_y + face light (the shader's own wrap) + key) in the game's own directions; what is left over says how far to believe it
import sys, json, numpy as np; sys.path.insert(0,'/home/user/Encounters/tools/face')
import facedraw as FD, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
from scipy.optimize import least_squares
who,pic,side=sys.argv[1],sys.argv[2],float(sys.argv[3]); W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof/'
H=FD.Head(W+who); LM=np.load(W+who+'_lm.npy'); im=cv2.imread(pic)[...,::-1].copy(); h,w=im.shape[:2]
D=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'),num_faces=1))
r=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=im)); P2=np.array([[p.x*w,p.y*h] for p in r.face_landmarks[0]])[:468]
use=[i for i in range(468) if np.isfinite(LM[i]).all()]; core=[33,133,362,263,1,4,61,291,199,152,10,234,454,168,6,197,195,5,129,358,98,327,70,300,105,334,107,336,17,0]; core=[i for i in core if i in use]
best=None
for f in np.linspace(600,6000,40):
    K=np.array([[f,0,w/2],[0,f,h/2],[0,0,1.]]); ok,rv,tv=cv2.solvePnP(LM[core]*[1,-1,-1],P2[core],K,None,flags=cv2.SOLVEPNP_SQPNP); pr=cv2.projectPoints(LM[core]*[1,-1,-1],rv,tv,K,None)[0][:,0]; e=np.sqrt(((pr-P2[core])**2).sum(1).mean())
    if best is None or e<best[0]: best=(e,f,rv,tv)
e,f,rv,tv=best; R=cv2.Rodrigues(rv)[0]; print('pose error px',round(e,2),'lens px',round(f),'distance m',round(float(tv[2,0]),2),'yaw',round(np.degrees(np.arctan2(-R[2,0],R[2,2])),1))
F=np.diag([1,-1,-1.]); V,N=H.posed({}, 'face'); cam=(V@F)@R.T+tv[:,0]; Ncam=(N@F)@R.T          # camera frame, y down, z ahead
x=(cam[:,0]/cam[:,2]*f+w/2).astype(np.float32); y=(cam[:,1]/cam[:,2]*f+h/2).astype(np.float32); z=(-cam[:,2]*1000).astype(np.float32)
Z=np.full(w*h,-1e9,np.float32); T=np.full(w*h,-1,np.int32); l0=np.zeros(w*h,np.float32); l1=l0.copy(); t=np.ascontiguousarray(H.P['face']['ix']); FD.L_.ras(w,h,len(t),t,x,y,z,Z,T,l0,l1,0)
Vb,Nb=H.posed({}, 'body'); cb=(Vb@F)@R.T+tv[:,0]; tb=np.ascontiguousarray(H.P['body']['ix']); FD.L_.ras(w,h,len(tb),tb,(cb[:,0]/cb[:,2]*f+w/2).astype(np.float32),(cb[:,1]/cb[:,2]*f+h/2).astype(np.float32),(-cb[:,2]*1000).astype(np.float32),Z,T,l0,l1,len(t))
q=np.flatnonzero((T>=0)&(T<len(t))); tr=t[T[q]]; a,b=l0[q][:,None],l1[q][:,None]; c=1-a-b; mix=lambda M:M[tr[:,0]]*a+M[tr[:,1]]*b+M[tr[:,2]]*c
uv=mix(H.P['face']['uv']); paint=np.clip(FD.read(H.T,uv[:,0]%1,uv[:,1]%1),0,1); lin=np.where(paint>0.04045,((paint+0.055)/1.055)**2.4,paint/12.92); n=mix(Ncam); n/=np.linalg.norm(n,axis=1,keepdims=True); n=n*[1,-1,-1]       # to y up, z toward the lens
obs=im.reshape(-1,3)[q]/255.; ol=np.where(obs>0.04045,((obs+0.055)/1.055)**2.4,obs/12.92)
def aces(c):                                                                                                    # three.js r185 ACESFilmicToneMapping, exposure 1.42
    c=c*1.42/0.6; A=np.array([[0.59719,0.35458,0.04823],[0.07600,0.90834,0.01566],[0.02840,0.13383,0.83777]]); B=np.array([[1.60475,-0.53108,-0.07367],[-0.10208,1.10813,-0.00605],[-0.00327,-0.07276,1.07602]]); c=c@A.T; c=(c*(c+0.0245786)-0.000090537)/(c*(0.983729*c+0.4329510)+0.238081); return np.clip(c@B.T,0,1)
nz=lambda v:np.array(v,float)/np.linalg.norm(v); fd,kd=nz([0.55*side,0.12,1]),nz([0.75*side,0.55,1]); wr=np.clip((n@fd+0.42)/1.42,0,1); wf=wr*(0.4+0.6*wr); wk=np.clip(n@kd,0,1); lum=lin@[0.2126,0.7152,0.0722]
sel=(lum>0.12)&(lum<0.75)&(n[:,2]>0.35)&(obs.max(1)<0.98)&(obs.max(1)>0.03); idx=np.flatnonzero(sel); idx=idx[::max(1,len(idx)//30000)]; X=lin[idx]; O=obs[idx]
def model(p,lin,n,wf,wk):
    A,Sk,Fc,Kc=p[0:3],p[3:6],p[6:9],p[9:12]; L=np.abs(A)+np.outer(n[:,1],Sk)+np.outer(wf,np.abs(Fc))+np.outer(wk,np.abs(Kc)); s=lin*np.clip(L,0,None); g=np.clip(s,0,None); d=aces(g); d=np.clip(d,1e-6,1); d=np.where(d>0.0031308,1.055*d**(1/2.4)-0.055,12.92*d); m=d@[0.2126,0.7152,0.0722]; d=m[:,None]+(d-m[:,None])*p[12]; return np.clip(d,0,1)**p[13]
p0=np.array([.1,.1,.1, 0,0,0, .3,.27,.22, .1,.1,.1, 1.0,1.0]); R0=least_squares(lambda p:(model(p,X,n[idx],wf[idx],wk[idx])-O).ravel(),p0,loss='soft_l1',f_scale=0.05,max_nfev=400); p=R0.x; pr=model(p,X,n[idx],wf[idx],wk[idx]); ss=1-((pr-O)**2).sum(0)/((O-O.mean(0))**2).sum(0)
print('R2 a colour',np.round(ss,3),'mean error of 255',np.round(np.abs(pr-O).mean(0)*255,1)); print('ambient',np.round(np.abs(p[:3]),3),'sky',np.round(p[3:6],3),'face light',np.round(np.abs(p[6:9]),3),'key',np.round(np.abs(p[9:12]),3),'saturation',round(p[12],2),'curve',round(p[13],2)); json.dump(dict(p=list(map(float,p)),side=side,f=float(f),rv=rv.ravel().tolist(),tv=tv.ravel().tolist(),w=w,h=h),open(W+'light_'+who+'_'+pic.split('/')[-1][:-4]+'.json','w'))
out=np.zeros((h*w,3)); out[:]=im.reshape(-1,3)/255.; out[q]=model(p,lin,n,wf,wk); out=out.reshape(h,w,3); ys,xs=np.divmod(q,w); y0,y1,x0,x1=max(ys.min()-10,0),min(ys.max()+10,h),max(xs.min()-10,0),min(xs.max()+10,w); cmp=np.concatenate([im[y0:y1,x0:x1]/255.,out[y0:y1,x0:x1]],1); cv2.imwrite(W+'fit_'+who+'_'+pic.split('/')[-1][:-4]+'.png',(cmp[...,::-1]*255).astype(np.uint8)); print('wrote',cmp.shape)
