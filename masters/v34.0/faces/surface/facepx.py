# facepx.py: how large every face is in the phone pictures of the finale already taken (780 x 1688), by MediaPipe's landmarks: the face's height (hairline point 10 to chin 152) in pixels
import sys, os, glob, json, numpy as np, mediapipe as mp, cv2
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'
o = vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), num_faces=2, min_face_detection_confidence=0.3)
D = vision.FaceLandmarker.create_from_options(o); out=[]
fs=[]
for d in ('ag/frames/a','ag/frames/ph','ag/frames/ph2'):
    fs += sorted(glob.glob(S+'/'+d+'/*.jpg'))
for f in fs:
    im=cv2.imread(f)
    if im is None or im.shape[1]!=780: continue
    # crop tiles upscaled so that small faces are found too
    H,W=im.shape[:2]; got=[]
    for (y0,y1) in ((0,H),(int(H*.1),int(H*.6)),(int(H*.4),int(H*.95))):
        t=im[y0:y1]; k=2.0 if (y1-y0)<H else 1.0; t=cv2.resize(t,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
        r=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(t,cv2.COLOR_BGR2RGB)))
        for L in r.face_landmarks:
            P=np.array([[p.x*t.shape[1]/k,p.y*t.shape[0]/k+y0,p.z*t.shape[1]/k] for p in L]); h=np.linalg.norm(P[10]-P[152]); c=P[1]
            if all(abs(c[0]-g[1])+abs(c[1]-g[2])>30 for g in got): got.append((float(h),float(c[0]),float(c[1]),float(np.linalg.norm(P[468]-P[473]))))
    for g in got: out.append((os.path.basename(os.path.dirname(f))+'/'+os.path.basename(f),round(g[0],1),round(g[3],1),int(g[1]),int(g[2])))
json.dump(out,open(S+'/ag/f-surface/facepx.json','w'))
h=np.array([q[1] for q in out]); print(len(fs),'pictures',len(out),'faces'); print('face height px: percentiles',{p:round(float(np.percentile(h,p)),0) for p in (10,25,50,75,90,100)})
for q in sorted(out,key=lambda q:-q[1])[:24]: print(q)
