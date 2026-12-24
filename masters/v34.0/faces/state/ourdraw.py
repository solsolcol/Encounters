# ourdraw.py <who: zavier|cheryl|clerk> <film> <from s> <to s> <out.npz> : OUR face drawn frame by frame from the chapter's own tracks (ours.json) by the project's own renderer, then read by the same
# instrument as the game footage (MediaPipe's face landmarker). Head still, eyes ahead: what they look at needs the 3D scene.
import sys, os, json, subprocess, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
T='/home/user/Encounters/tools/face'; sys.path.insert(0,T); import facedraw as FD
who,film,a,b,out=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),sys.argv[5]; stills=sys.argv[6].split(',') if len(sys.argv)>6 else []
GLB={'zavier':'p55zavh','cheryl':'p55cherylh','clerk':'p55clerk'}[who]; H0='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-state/meas'; D=H0+'/dump-'+who
if not os.path.exists(D+'/index.json'): os.makedirs(D,exist_ok=True); subprocess.run(['node',T+'/facedump.mjs','/home/user/Encounters/assets/'+GLB+'.glb',D],check=True,cwd='/home/user/Encounters',stdout=subprocess.DEVNULL)
h=FD.Head(D); f=h.P['face']; lx=f['m'][:,FD.MORPHS.index('lookX'),0]; k=np.abs(lx)>0.92*np.abs(lx).max(); e=f['pos'][k]*h.SC; C=np.array([e[:,0].mean(), e[:,1].mean()-0.028, e[:,2].mean()])
J=json.load(open(H0+'/ours.json')); V=np.array(J['films'][film]['who'][who]['V']) if film!='-' else None; fps=J['fps']; NM=J['names']
if film=='-': SH=json.loads(sys.argv[3+3]) 
i0,i1=int(a*fps),int(b*fps); V=V[i0:i1]
def pic(w): im,_=h.draw({n:float(x) for n,x in zip(NM,w) if abs(x)>1e-4},0,C,125,2.1,asp=1.25,mode='light',ss=1); return (np.clip(im,0,1)*255).astype(np.uint8)
def mk(): return vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'),running_mode=vision.RunningMode.VIDEO,output_face_blendshapes=True,output_facial_transformation_matrixes=True,num_faces=1,min_face_detection_confidence=0.35,min_face_presence_confidence=0.35,min_tracking_confidence=0.35))
L=mk(); S=[];M=[];P=[];ok=[];names=None
for i,w in enumerate(V):
    im=pic(w); 
    if str(i) in stills: cv2.imwrite(H0+f'/look/our-{who}-{film}-{i}.png',cv2.cvtColor(im,cv2.COLOR_RGB2BGR))
    r=L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(im)),int(i*1000/fps))
    if r.face_blendshapes: names=names or [q.category_name for q in r.face_blendshapes[0]]; S.append([q.score for q in r.face_blendshapes[0]]); M.append(np.array(r.facial_transformation_matrixes[0])); P.append([(p.x*im.shape[1],p.y*im.shape[0],p.z*im.shape[1]) for p in r.face_landmarks[0]]); ok.append(1)
    else: S.append([np.nan]*52); M.append(np.full((4,4),np.nan)); P.append([(np.nan,)*3]*478); ok.append(0)
np.savez_compressed(out,fps=fps,a=a,b=b,names=np.array(names),S=np.array(S,np.float32),M=np.array(M,np.float32),P=np.array(P,np.float32),ok=np.array(ok),W=V,wn=np.array(NM)); print(out,len(V),'frames, found',sum(ok))
