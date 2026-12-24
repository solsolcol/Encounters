# scan.py: every shot of a film and every face in it. Reads each frame (cuts by a small picture's change), runs the face landmarker on every 5th frame, writes one line a sampled frame.
import sys, json, math, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
cv2.setNumThreads(1)
src, out = sys.argv[1], sys.argv[2]; STEP = int(sys.argv[3]) if len(sys.argv) > 3 else 5
o = vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), output_face_blendshapes=False, output_facial_transformation_matrixes=True, num_faces=3, min_face_detection_confidence=0.35, min_face_presence_confidence=0.35)
L = vision.FaceLandmarker.create_from_options(o)
LUT = {k: (255 * np.power(np.arange(256) / 255.0, k / 100)).astype(np.uint8) for k in range(30, 101)}
C = cv2.VideoCapture(src); fps = C.get(cv2.CAP_PROP_FPS); W = int(C.get(3)); H = int(C.get(4)); prev = None; n = -1; cuts = [0]; f = open(out, 'w')
f.write(json.dumps({'fps': fps, 'w': W, 'h': H}) + '\n')
while True:
    ok, im = C.read()
    if not ok: break
    n += 1
    s = cv2.resize(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (64, 36), interpolation=cv2.INTER_AREA).astype(np.float32)
    if prev is not None:
        d = float(np.mean(np.abs(s - prev))); m = (float(s.mean()) + float(prev.mean())) / 2 + 6
        hs = np.corrcoef(s.ravel(), prev.ravel())[0, 1] if s.std() > 1 and prev.std() > 1 else 1
        if d / m > 0.22 and hs < 0.75: cuts.append(n); f.write(json.dumps({'cut': n, 'd': round(d / m, 3), 'c': round(float(hs), 3)}) + '\n')
    prev = s
    if n % STEP: continue
    sm = cv2.resize(im, (960, 540), interpolation=cv2.INTER_AREA); g = max(0.02, sm.mean() / 255); e = max(0.35, min(1.0, math.log(0.36) / math.log(g))); sm = LUT[int(round(e * 100))][sm]
    r = L.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(sm, cv2.COLOR_BGR2RGB)))
    F = []
    for lm, M in zip(r.face_landmarks, r.facial_transformation_matrixes):
        x = np.array([p.x for p in lm]) * W; y = np.array([p.y for p in lm]) * H; R = np.array(M)[:3, :3]; R = R / np.linalg.norm(R, axis=0)
        yaw = math.degrees(math.atan2(R[0, 2], R[2, 2])); pit = math.degrees(math.asin(max(-1, min(1, -R[1, 2])))); rol = math.degrees(math.atan2(R[1, 0], R[1, 1]))
        F.append([round(float(x.min())), round(float(y.min())), round(float(x.max())), round(float(y.max())), round(yaw, 1), round(pit, 1), round(rol, 1), round(float(im[max(0, int(y.min())):int(y.max()), max(0, int(x.min())):int(x.max())].mean()), 1) if y.max() > y.min() + 2 and x.max() > x.min() + 2 else 0])
    f.write(json.dumps({'n': n, 'f': F}) + '\n')
f.write(json.dumps({'end': n}) + '\n'); f.close(); print(src, 'frames', n + 1, 'cuts', len(cuts) - 1)
