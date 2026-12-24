# sweep.py: a controlled test of the tracker's 52 values. The ICT face wears ONE known shape at a time (half, full); what does the tracker say? Also: do the 478 points, solved, give the shape back?
import numpy as np, sys, mediapipe as mp, ictdraw as D, solve as S, cal
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
part = int(sys.argv[1]); E = D.EXPN; o = V.FaceLandmarkerOptions(base_options=P.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), running_mode=V.RunningMode.IMAGE, output_face_blendshapes=True, output_facial_transformation_matrixes=True, num_faces=1, min_face_detection_confidence=0.3)
L = V.FaceLandmarker.create_from_options(o); W, H = 560, 640
def see(w):
    im = D.draw(D.verts(w), W, H, s=H / 26.0, c=np.array([0, -2.2, 0]), ss=2); r = L.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(im)))
    if not r.face_landmarks: return None
    return np.array([[p.x * W, p.y * H, p.z * W] for p in r.face_landmarks[0]]), np.array([q.score for q in r.face_blendshapes[0]]), [q.category_name for q in r.face_blendshapes[0]]
base = sorted({n[:-2] if n.endswith(('_L', '_R')) else n for n in E}); base = base[:len(base) // 2] if part == 0 else base[len(base) // 2:]
x0, b0, names = see(np.zeros(53)); X = [x0]; B = [b0]; T = [np.zeros(53)]; lab = ['rest']
for n in base:
    for lv in (0.5, 1.0):
        w = np.zeros(53)
        for m in (n, n + '_L', n + '_R'):
            if m in E: w[E.index(m)] = lv
        q = see(w); lab.append('%s %.1f' % (n, lv)); T.append(w)
        if q is None: X.append(np.full((478, 3), np.nan)); B.append(np.full(52, np.nan))
        else: X.append(q[0]); B.append(q[1])
np.savez_compressed(f'sweep{part}.npz', x=np.array(X), b=np.array(B), T=np.array(T), lab=np.array(lab), names=np.array(names)); print('part', part, 'pictures', len(X), 'no face', int(np.isnan(np.array(X)[:, 0, 0]).sum()))
