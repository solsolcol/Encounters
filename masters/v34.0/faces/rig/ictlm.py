# the 478 points of the face tool found on the kit's own head, as places on its triangles (once for ever)
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *; from matplotlib.path import Path
V=NEU*0.01; T=part('face','head','socket','eyeSL','eyeSR','gums','ballL','ballR'); col=np.zeros((len(NEU),3)); col[:]=(0.55,0.34,0.25); lm=NEU[LM68]
fv=np.arange(9409); P=NEU[:9409]; frontv=P[:,2]>4
out=Path(lm[48:60,:2]); inlip=out.contains_points(P[:,:2])&frontv; col[fv[inlip]]=(0.42,0.12,0.11)
for ids in (range(17,22),range(22,27)):
    ln=lm[list(ids),:2]; d=np.full(len(P),9.); 
    for a,b in zip(ln[:-1],ln[1:]): t=np.clip(((P[:,:2]-a)@(b-a))/((b-a)@(b-a)),0,1)[:,None]; d=np.minimum(d,np.linalg.norm(P[:,:2]-(a+t*(b-a)),axis=1))
    col[fv[(d<0.35)&frontv]]=(0.06,0.04,0.03)
for n,ids in (('ballR',range(36,42)),('ballL',range(42,48))):
    a,b=RNG[n]; col[a:b]=(0.72,0.72,0.72); c=lm[list(ids)].mean(0); d=np.linalg.norm(NEU[a:b,:2]-c[:2],axis=1); k=np.arange(a,b)[(d<0.58)&(NEU[a:b,2]>c[2]-1.5)]; col[k]=(0.07,0.035,0.02); k=np.arange(a,b)[(d<0.24)&(NEU[a:b,2]>c[2]-1.5)]; col[k]=(0.004,0.004,0.004)
col[11248:13294]=(0.2,0.04,0.04)
C=np.array([0,-0.012,0.05]); hw,K=110,5.0; im,info=draw(V,T,col,0,C,hw,K,asp=1.35,ss=2,amb=0.75); save(im,F+'/pic/ict-lm-in.png'); print(im.shape)
import json,subprocess,mediapipe as mp
from mediapipe.tasks import python as mpt; from mediapipe.tasks.python import vision
o=vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'),output_face_blendshapes=True,num_faces=1,min_face_detection_confidence=0.2)
r=vision.FaceLandmarker.create_from_options(o).detect(mp.Image.create_from_file(F+'/pic/ict-lm-in.png')); print('faces',len(r.face_landmarks)); L=np.array([[p.x,p.y,p.z] for p in r.face_landmarks[0]])
print(sorted([(b.category_name,round(b.score,2)) for b in r.face_blendshapes[0]],key=lambda q:-q[1])[:8])
H,W=im.shape[:2]; X=(L[:,0]*W-W/2)/K/1000+C[0]; Y=-(L[:,1]*H-H/2)/K/1000+C[1]        # metres
TF=part('face','ballL','ballR'); A,B,Cc=V[TF[:,0]],V[TF[:,1]],V[TF[:,2]]; mn=np.minimum(np.minimum(A,B),Cc); mx=np.maximum(np.maximum(A,B),Cc); BI=np.full(478,-1); BW=np.zeros((478,3)); Pt=np.full((478,3),np.nan)
for i,(x,y) in enumerate(zip(X,Y)):
    k=np.where((mn[:,0]<=x)&(mx[:,0]>=x)&(mn[:,1]<=y)&(mx[:,1]>=y))[0]
    if not len(k): continue
    a,b,c=A[k],B[k],Cc[k]; d=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(b[:,1]-a[:,1]); u=((x-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(y-a[:,1]))/d; v=((b[:,0]-a[:,0])*(y-a[:,1])-(x-a[:,0])*(b[:,1]-a[:,1]))/d; ok=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)
    if not ok.any(): continue
    z=np.where(ok,a[:,2]+u*(b[:,2]-a[:,2])+v*(c[:,2]-a[:,2]),-9); j=z.argmax(); BI[i]=k[j]; BW[i]=(1-u[j]-v[j],u[j],v[j]); Pt[i]=(x,y,z[j])
print('off the skin',int((BI<0).sum())); np.savez(F+'/ict/mp478.npz',tri=np.where(BI[:,None]>=0,TF[BI],-1),w=BW,p=Pt)
# against the kit's own 68: the same places by the usual list
M={36:33,39:133,42:362,45:263,48:61,54:291,51:0,57:17,62:13,66:14,30:1,8:152,33:2,31:98,35:327,27:168,21:107,22:336,17:70,26:300}
for a,b in M.items(): print(a,b,(np.linalg.norm(Pt[b]-lm[a]*0.01)*1000).round(1),end=' | ')
import cv2; big=(im*255).astype(np.uint8)[:,:,::-1].copy()
for p in L: cv2.circle(big,(int(p[0]*W),int(p[1]*H)),2,(0,255,255),-1)
cv2.imwrite(F+'/pic/ict-lm.png',big)
