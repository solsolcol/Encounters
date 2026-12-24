# track.py <video> <out.npz> [from s] [to s] [gamma]: MediaPipe's Face Landmarker over EVERY frame (VIDEO mode, as a player of a clip would run it): 478 points, 52 values, the head's matrix
import sys, math, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
vid, out = sys.argv[1], sys.argv[2]; a = float(sys.argv[3]) if len(sys.argv) > 3 else 0; b = float(sys.argv[4]) if len(sys.argv) > 4 else 1e9; gam = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
cv2.setNumThreads(1); mode = V.RunningMode.VIDEO if (len(sys.argv) < 7 or sys.argv[6] != 'image') else V.RunningMode.IMAGE
o = V.FaceLandmarkerOptions(base_options=P.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), running_mode=mode, output_face_blendshapes=True, output_facial_transformation_matrixes=True, num_faces=1, min_face_detection_confidence=0.4)
L = V.FaceLandmarker.create_from_options(o); c = cv2.VideoCapture(vid); fps = c.get(cv2.CAP_PROP_FPS); n = 0; T = []; X = []; B = []; M = []; names = None; miss = 0; W = H = 0
while True:
    ok, f = c.read()
    if not ok: break
    t = n / fps; n += 1
    if t < a - 1e-6: continue
    if t > b: break
    H, W = f.shape[:2]; g = cv2.cvtColor(f, cv2.COLOR_BGR2RGB)
    if gam != 1.0: g = np.clip(255 * (g / 255.0) ** gam, 0, 255).astype(np.uint8)
    im = mp.Image(image_format=mp.ImageFormat.SRGB, data=g); r = L.detect_for_video(im, int(round(t * 1000))) if mode == V.RunningMode.VIDEO else L.detect(im)
    T.append(t)
    if not r.face_landmarks: miss += 1; X.append(np.full((478, 3), np.nan)); B.append(np.full(52, np.nan)); M.append(np.full((4, 4), np.nan)); continue
    X.append(np.array([[p.x * W, p.y * H, p.z * W] for p in r.face_landmarks[0]])); names = [q.category_name for q in r.face_blendshapes[0]]; B.append(np.array([q.score for q in r.face_blendshapes[0]])); M.append(np.array(r.facial_transformation_matrixes[0]))
np.savez_compressed(out, t=np.array(T), x=np.array(X), b=np.array(B), m=np.array(M), names=np.array(names), fps=fps, W=W, H=H); print(vid, 'frames', len(T), 'missed', miss, 'fps', round(fps, 2), W, H)
