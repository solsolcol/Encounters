# calib.py <who>: how true the instrument is: our face posed by known amounts, read by the same landmarker, the known beside the read
import sys, numpy as np, mediapipe as mp, os
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
sys.path.insert(0,'/home/user/Encounters/tools/face'); sys.path.insert(0,'.'); import facedraw as FD, stats as Z
who=sys.argv[1]; h=FD.Head('dump-'+who); f=h.P['face']; lx=f['m'][:,FD.MORPHS.index('lookX'),0]; k=np.abs(lx)>0.92*np.abs(lx).max(); e=f['pos'][k]*h.SC; C=np.array([e[:,0].mean(), e[:,1].mean()-0.028, e[:,2].mean()])
L=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'),output_face_blendshapes=True,output_facial_transformation_matrixes=True,num_faces=1))
P=[];S=[];M=[];tag=[]
def shot(k,yaw=0,pitch=0,t=''):
    im,_=h.draw(k,yaw,C,125,2.1,pitch=pitch,asp=1.25,mode='light',ss=1); im=(np.clip(im,0,1)*255).astype(np.uint8); r=L.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(im)))
    if not r.face_landmarks: P.append(np.full((478,3),np.nan)); S.append([np.nan]*52); M.append(np.full((4,4),np.nan)); tag.append(t+' NO FACE'); return
    P.append([(p.x*im.shape[1],p.y*im.shape[0],p.z*im.shape[1]) for p in r.face_landmarks[0]]); S.append([q.score for q in r.face_blendshapes[0]]); M.append(np.array(r.facial_transformation_matrixes[0])); tag.append(t); shot.n=[q.category_name for q in r.face_blendshapes[0]]
for i in range(3): shot({},0,0,'neutral')
for n,V in (('browUp',(.25,.5,1)),('worry',(.25,.5,1)),('smile',(.25,.5,1)),('jaw',(.1,.25,.5)),('blink',(.25,.5,.75,1)),('lookX',(-1,-.5,.5,1)),('lookY',(-1,-.5,.5,1)),('wide',(.5,)),('round',(.5,)),('press',(1,))):
    for v in V: shot({n:v},0,0,f'{n} {v}')
for y in (-30,-20,-10,10,20,30): shot({},y,0,f'yaw {y}')
for p in (-15,-8,8,15): shot({},0,p,f'pitch {p}')
np.savez('npz/calib.npz',fps=30,P=np.array(P,np.float32),S=np.array(S,np.float32),M=np.array(M,np.float32),ok=np.array([0 if 'NO' in t else 1 for t in tag]),names=np.array(shot.n)); q=Z.load('npz/calib.npz'); c=Z.chans(q); ks=('browInR','browInL','browOutR','knit','gap','cornR','cornL','cheekR','ala','lidR','lidL','gazeX','gazeY')
print('pose'.ljust(14)+' '.join(k.rjust(8) for k in ks)+'      yaw   pit   rol'); b={k:np.median(c[k][:3]) for k in ks}
for i,t in enumerate(tag): print(t.ljust(14)+' '.join(('%.1f'%(c[k][i]-b[k])).rjust(8) for k in ks)+'   %5.1f %5.1f %5.1f'%(q['yaw'][i],q['pit'][i],q['rol'][i]))
