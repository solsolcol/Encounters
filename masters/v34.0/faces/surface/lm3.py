# lm3.py: his face drawn straight on from the game's own file, its 478 landmarks found by MediaPipe, each put back on the surface (metres, the game's scale); the face's size and how fine its paint and its points are
import sys, json, numpy as np; sys.path.insert(0,'/home/user/Encounters/tools/face')
import facedraw as FD, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
who=sys.argv[1] if len(sys.argv)>1 else 'zav'; W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof/'
H=FD.Head(W+who); P=H.P['face']['pos']*H.SC; print('scale',H.SC,'face box mm',np.round((P.max(0)-P.min(0))*1000,1),'min',np.round(P.min(0),4),'max',np.round(P.max(0),4))
C=np.array([(P[:,0].min()+P[:,0].max())/2,(P[:,1].min()+P[:,1].max())/2+0.01,P[:,2].max()-0.06]); K=5.0
im,info=H.draw({},0,C,130,K,asp=1.15,mode='light',ss=1,amb=0.6); img=(np.clip(im,0,1)*255).astype(np.uint8); cv2.imwrite(W+who+'_front.png',img[...,::-1]); h,w=img.shape[:2]
D=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'),num_faces=1,output_face_blendshapes=True))
r=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=img.copy())); L=np.array([[p.x*w,p.y*h] for p in r.face_landmarks[0]]); Z=info['Z']
X=C[0]+(L[:,0]-w/2)/K/1000; Y=C[1]-(L[:,1]-h/2)/K/1000; z=np.array([Z[int(np.clip(b,0,h-1)),int(np.clip(a,0,w-1))] for a,b in L]); LM=np.stack([X,Y,np.where(z>-1e8,z/1000+C[2],np.nan)],1); np.save(W+who+'_lm.npy',LM)
d=lambda a,b: float(np.linalg.norm(LM[a,:2]-LM[b,:2])*1000); print('picture',w,h,'face height 10-152 mm',round(d(10,152),1),'eyes apart',round(d(468,473),1),'face width 234-454',round(d(234,454),1),'mouth',round(d(61,291),1))
# points' spacing and the paint's density on the skin of the front
ix=H.P['face']['ix']; uv=H.P['face']['uv']; e=lambda a,b: np.linalg.norm(P[ix[:,a]]-P[ix[:,b]],axis=1)*1000; el=np.concatenate([e(0,1),e(1,2),e(2,0)]); print('edge length mm: median',round(float(np.median(el)),2),'p10',round(float(np.percentile(el,10)),2),'p90',round(float(np.percentile(el,90)),2))
A3=np.linalg.norm(np.cross(P[ix[:,1]]-P[ix[:,0]],P[ix[:,2]]-P[ix[:,0]]),axis=1)/2*1e6; u=uv[ix]; A2=np.abs((u[:,1,0]-u[:,0,0])*(u[:,2,1]-u[:,0,1])-(u[:,2,0]-u[:,0,0])*(u[:,1,1]-u[:,0,1]))/2; T=H.T.shape[0]; den=np.sqrt(A2*T*T/np.maximum(A3,1e-9)); c=P[ix].mean(1)
def reg(name,m): print(name,'tris',int(m.sum()),'texels a mm',round(float(np.average(den[m],weights=A3[m])),2),'edge mm',round(float(np.median(np.concatenate([e(0,1)[m],e(1,2)[m],e(2,0)[m]]))),2))
lx,ly=LM[:,0],LM[:,1]; reg('forehead',(np.abs(c[:,0]-lx[9])<0.03)&(c[:,1]>ly[9]+0.004)&(c[:,1]<ly[10]-0.004)&(c[:,2]>C[2])); reg('between brows',(np.abs(c[:,0]-lx[9])<0.01)&(np.abs(c[:,1]-ly[9])<0.012)&(c[:,2]>C[2])); reg('cheek',(np.abs(c[:,0]-lx[205])<0.01)&(np.abs(c[:,1]-ly[205])<0.01)); reg('lips',(np.abs(c[:,0]-lx[13])<0.022)&(np.abs(c[:,1]-ly[13])<0.010)&(c[:,2]>C[2])); reg('eye',(np.abs(c[:,0]-lx[468])<0.012)&(np.abs(c[:,1]-ly[468])<0.006)&(c[:,2]>C[2]-0.03))
print('sheet',H.T.shape)
