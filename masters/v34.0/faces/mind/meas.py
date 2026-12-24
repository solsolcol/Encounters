# meas.py <clip.mp4> <out.npz>: every frame of one person's talking face: the 52 shape scores, the head's turn, and the points of the brows, lids, lips and jaw
import sys, numpy as np, cv2, mediapipe as mp, time
from mediapipe.tasks import python as T; from mediapipe.tasks.python import vision as V
src, out = sys.argv[1], sys.argv[2]; T0, T1 = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (0, 1e9)
L = V.FaceLandmarker.create_from_options(V.FaceLandmarkerOptions(base_options=T.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), running_mode=V.RunningMode.VIDEO, num_faces=1, output_face_blendshapes=True, output_facial_transformation_matrixes=True))
c = cv2.VideoCapture(src); fps = c.get(cv2.CAP_PROP_FPS); n = 0; skip = int(T0 * fps); [c.grab() for _ in range(skip)]; BS, MX, LM, OK, names = [], [], [], [], None; t0 = time.time()
while True:
    ok, f = c.read()
    if not ok or n >= (T1 - T0) * fps: break
    r = L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(f, cv2.COLOR_BGR2RGB)), int(n * 1000 / fps)); h, w = f.shape[:2]
    if r.face_blendshapes:
        b = r.face_blendshapes[0]; names = names or [x.category_name for x in b]; BS.append([x.score for x in b]); MX.append(np.array(r.facial_transformation_matrixes[0])); LM.append(np.array([[p.x * w, p.y * h, p.z * w] for p in r.face_landmarks[0]], np.float32)); OK.append(True)
    else: BS.append([np.nan] * 52); MX.append(np.full((4, 4), np.nan)); LM.append(np.full((478, 3), np.nan, np.float32)); OK.append(False)
    n += 1
np.savez_compressed(out, fps=fps, names=np.array(names), bs=np.array(BS, np.float32), mx=np.array(MX, np.float32), lm=np.array(LM, np.float32), ok=np.array(OK)); print(src.split('/')[-1], n, 'frames', round(np.mean(OK) * 100), '% with a face', round(time.time() - t0), 's')
