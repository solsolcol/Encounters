# measure.py <video> <from s> <to s> <out.npz> [image] : every frame of one held shot through the face landmarker: 52 expression values, head pose, points. One fixed crop, one fixed brightening.
import sys, math, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
cv2.setNumThreads(1); src, A, B, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]; IMG = len(sys.argv) > 5
def mk(mode, **k): return vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), running_mode=mode, output_face_blendshapes=True, output_facial_transformation_matrixes=True, num_faces=1, **k))
def frames(step=1):
    """the shot's frames one at a time: never more than one in memory (24 Dec 2026: holding them all filled the machine)"""
    C = cv2.VideoCapture(src); f = C.get(5); a, b = int(round(A * f)), int(round(B * f)); C.set(cv2.CAP_PROP_POS_FRAMES, a)
    for i in range(a, b):
        if step > 1 and (i - a) % step:
            if not C.grab(): break
            continue
        ok, im = C.read()
        if not ok: break
        yield im
    C.release()
C0 = cv2.VideoCapture(src); fps = C0.get(5); W, H = int(C0.get(3)), int(C0.get(4)); C0.release()
D = mk(vision.RunningMode.IMAGE, min_face_detection_confidence=0.35, min_face_presence_confidence=0.35)
def lift(im, tgt=0.42):
    g = max(0.02, im.mean() / 255); e = max(0.35, min(1.0, math.log(tgt) / math.log(g))); return (255 * np.power(np.arange(256) / 255.0, e)).astype(np.uint8)
X = []; small = []; R1 = 960 / max(W, H); QF = 3 / R1                                    # the finding pass at 960 on the longer side, whatever the picture's shape (a phone's is tall)
for im in frames(6):
    sm = cv2.resize(im, (round(W * R1), round(H * R1)), interpolation=cv2.INTER_AREA); small.append(sm[::3, ::3].copy()); r = D.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(lift(sm)[sm], cv2.COLOR_BGR2RGB)))
    if r.face_landmarks: q = r.face_landmarks[0]; xs = [p.x * W for p in q]; ys = [p.y * H for p in q]; X.append((min(xs), min(ys), max(xs), max(ys)))
if not X: print('NO FACE', src, A, B); sys.exit(1)
X = np.array(X); x0, y0, x1, y1 = np.percentile(X[:, 0], 5), np.percentile(X[:, 1], 5), np.percentile(X[:, 2], 95), np.percentile(X[:, 3], 95); fw = float(np.median(X[:, 2] - X[:, 0])); m = fw * 0.45
x0, y0, x1, y1 = int(max(0, x0 - m)), int(max(0, y0 - m)), int(min(W, x1 + m)), int(min(H, y1 + m)); k = 420 / fw; del D; LUT = lift(np.concatenate([f[int(y0 / QF):max(int(y0 / QF) + 2, int(y1 / QF)), int(x0 / QF):max(int(x0 / QF) + 2, int(x1 / QF))].reshape(-1, 3) for f in small])[None])
L = mk(vision.RunningMode.IMAGE if IMG else vision.RunningMode.VIDEO, **({} if IMG else dict(min_face_detection_confidence=0.35, min_face_presence_confidence=0.35, min_tracking_confidence=0.35))); names = None; S = []; M = []; P = []; ok = []
n = 0
for i, im in enumerate(frames()):
    n += 1
    c = im[y0:y1, x0:x1]; c = cv2.resize(c, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC if k > 1 else cv2.INTER_AREA); c = LUT[c]; I = mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(c, cv2.COLOR_BGR2RGB).copy())
    r = L.detect(I) if IMG else L.detect_for_video(I, int(round(i * 1000 / fps)))
    if r.face_blendshapes:
        if names is None: names = [q.category_name for q in r.face_blendshapes[0]]
        S.append([q.score for q in r.face_blendshapes[0]]); M.append(np.array(r.facial_transformation_matrixes[0])); P.append([(p.x * c.shape[1], p.y * c.shape[0], p.z * c.shape[1]) for p in r.face_landmarks[0]]); ok.append(1)
    else: S.append([np.nan] * 52); M.append(np.full((4, 4), np.nan)); P.append([(np.nan,) * 3] * 478); ok.append(0)
np.savez_compressed(out, fps=fps, a=A, b=B, names=np.array(names), S=np.array(S, np.float32), M=np.array(M, np.float32), P=np.array(P, np.float32), ok=np.array(ok), crop=[x0, y0, x1, y1], k=k, fw=fw); print(out, 'frames', n, 'found', sum(ok), 'face px', round(fw), 'crop', (x0, y0, x1, y1))
