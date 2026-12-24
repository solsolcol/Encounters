# scan.py <video> <out.json> <every n frames>: where is a big, front-facing, talking face? (study video only)
import sys, json, math, cv2, numpy as np, mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
vid, out, step = sys.argv[1], sys.argv[2], int(sys.argv[3])
o = V.FaceLandmarkerOptions(base_options=P.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), running_mode=V.RunningMode.IMAGE, output_face_blendshapes=True, output_facial_transformation_matrixes=True, num_faces=2, min_face_detection_confidence=0.4)
L = V.FaceLandmarker.create_from_options(o); c = cv2.VideoCapture(vid); fps = c.get(cv2.CAP_PROP_FPS); n = 0; R = []
while True:
    ok = c.grab()
    if not ok: break
    if n % step == 0:
        ok, f = c.retrieve(); g = cv2.cvtColor(f, cv2.COLOR_BGR2RGB)
        # these pictures are dark: lift them for the detector alone
        g2 = np.clip(255 * (g / 255.0) ** 0.55, 0, 255).astype(np.uint8)
        r = L.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=g2))
        for k, lm in enumerate(r.face_landmarks):
            xy = np.array([[p.x * f.shape[1], p.y * f.shape[0]] for p in lm]); b = [float(xy[:, 0].min()), float(xy[:, 1].min()), float(xy[:, 0].max()), float(xy[:, 1].max())]
            M = np.array(r.facial_transformation_matrixes[k])[:3, :3]; yaw = math.degrees(math.atan2(M[0, 2], M[2, 2])); pitch = math.degrees(-math.asin(max(-1, min(1, M[1, 2]))))
            bs = {q.category_name: round(q.score, 3) for q in r.face_blendshapes[k]}
            R.append(dict(n=n, t=round(n / fps, 3), k=k, b=[round(v) for v in b], yaw=round(yaw, 1), pitch=round(pitch, 1), jaw=bs['jawOpen'], blink=round((bs['eyeBlinkLeft'] + bs['eyeBlinkRight']) / 2, 2)))
    n += 1
json.dump(dict(fps=fps, frames=n, R=R), open(out, 'w')); print(vid, 'frames', n, 'faces', len(R))
