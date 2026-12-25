import sys, glob, math, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
D=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'),running_mode=vision.RunningMode.IMAGE,num_faces=3,min_face_detection_confidence=0.3,min_face_presence_confidence=0.3))
def lift(im,t=0.42): g=max(0.02,im.mean()/255); e=max(0.35,min(1.0,math.log(t)/math.log(g))); return (255*np.power(np.arange(256)/255.0,e)).astype(np.uint8)
W=[]
for p in sorted(sum([glob.glob(a) for a in sys.argv[1:]],[])):
    im=cv2.imread(p); h,w=im.shape[:2]; k=390/w if h>w else 1280/w; out=[]
    for y0,y1 in ((0,h),(int(h*.15),int(h*.65))):                                   # (the whole picture, then its middle half larger: a small face is missed in a tall picture)
        c=im[y0:y1]; c=lift(c)[c]; r=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(c,cv2.COLOR_BGR2RGB).copy()))
        for q in r.face_landmarks: x=[a.x*w for a in q]; out.append(round((max(x)-min(x))*k))
        if out: break
    W.append(out); print(p.split('/')[-1],out)
a=np.array([max(o) for o in W if o]); print('pictures',len(W),'with a face read',len(a),'widest face in points: 10/25/50/75/90 %',np.percentile(a,(10,25,50,75,90)).round())
