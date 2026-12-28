# cam.py <video or url> <from s> <secs> <width> <out.npz> : HOW A LENS MOVES, read off the picture itself. Every frame: is it a cut; the background's own movement since the last frame (people masked out: corners followed by Lucas and Kanade, one
# similarity by RANSAC: aside, up, nearer, rolled), as shares of the picture's height; the largest face; how sharp the face and the room behind it are. The same instrument for another game's film and for ours.
import sys, subprocess, numpy as np, cv2, mediapipe as mp, time
from mediapipe.tasks import python as mpt; from mediapipe.tasks.python import vision
cv2.setNumThreads(1); src, a, dur, W, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
pr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip().split('\n')[0].split(','); H = int(round(W * int(pr[1]) / int(pr[0]) / 2) * 2); FPS = 30
P = subprocess.Popen(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(a), '-i', src, '-t', str(dur), '-vf', f'fps={FPS},scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE, bufsize=W * H * 3 * 4)
B = lambda f: mpt.BaseOptions(model_asset_path='/home/user/mpmodels/' + f)
SEG = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=B('deeplab_v3.tflite'), running_mode=vision.RunningMode.IMAGE, output_category_mask=True))
SELF = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=B('selfie_multiclass.tflite'), running_mode=vision.RunningMode.IMAGE, output_category_mask=True))
FL = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=B('face_landmarker.task'), running_mode=vision.RunningMode.IMAGE, num_faces=2, min_face_detection_confidence=0.35, min_face_presence_confidence=0.35))
rows = []; faces = []; prev = None; prev0 = None; pts = None; pT = None; mask = None; n = 0; t0 = time.time(); kern = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (max(3, W // 28) | 1,) * 2); since = 0; calm = 0.0; black = 0; lastcut = -99; LUT = None
def people(im):
    m = im.mean() / 255; e = max(0.4, min(1.0, np.log(0.40) / np.log(max(0.02, m)))); L = (255 * np.power(np.arange(256) / 255.0, e)).astype(np.uint8); I = mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(cv2.resize(L[im], (257, 257) if W > H else (256, 256)), cv2.COLOR_BGR2RGB))
    d = SEG.segment(I).category_mask.numpy_view().squeeze(); q = (d == 15).astype(np.uint8); s = SELF.segment(I).category_mask.numpy_view().squeeze(); q |= ((s > 0) & (s < 6)).astype(np.uint8)
    q = cv2.dilate(cv2.resize(q, (W, H), interpolation=cv2.INTER_NEAREST), kern); return q
def broken(a, b):      # nothing of the last picture is found again in this one: a cut, whatever the light did (a lamp that flickers keeps its corners)
    a, b = [cv2.equalizeHist(cv2.GaussianBlur(z, (5, 5), 1.2)) for z in (a, b)]; q = cv2.goodFeaturesToTrack(a, 140, 0.02, max(5, W // 50), blockSize=7)
    if q is None or len(q) < 12: return True
    u, s1, _ = cv2.calcOpticalFlowPyrLK(a, b, q, None, winSize=(21, 21), maxLevel=3); v, s2, _ = cv2.calcOpticalFlowPyrLK(b, a, u, None, winSize=(21, 21), maxLevel=3)
    return float(((s1.ravel() == 1) & (s2.ravel() == 1) & (np.linalg.norm((v - q).reshape(-1, 2), axis=1) < 1.0)).mean()) < 0.22
def face(im, g):
    m = im.mean() / 255; e = max(0.35, min(1.0, np.log(0.42) / np.log(max(0.02, m)))); L = (255 * np.power(np.arange(256) / 255.0, e)).astype(np.uint8); r = FL.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(L[im], cv2.COLOR_BGR2RGB))); o = []
    for q in r.face_landmarks:
        xs = np.array([p.x for p in q]) * W; ys = np.array([p.y for p in q]) * H; x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); gap = abs(q[13].y - q[14].y) * H / max(1, y1 - y0); o.append((x1 - x0, (x0 + x1) / 2 / W, (y0 + y1) / 2 / H, (y1 - y0) / H, gap))
    return sorted(o, reverse=True)
while True:
    b = P.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    im = np.frombuffer(b, np.uint8).reshape(H, W, 3); g0 = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    if prev0 is not None and g0.mean() < 1.6 and prev0.mean() > 4 and black < 3: black += 1; rows.append([0] + [np.nan] * 4 + [0, 0, float(g0.mean())]); n += 1; continue          # (a picture the recorder missed: left out, the next one read against the one before it)
    black = 0; th = cv2.resize(g0, (32, 18) if W > H else (18, 32), interpolation=cv2.INTER_AREA).astype(np.float32); hi = cv2.calcHist([im], [0, 1, 2], None, [6, 6, 6], [0, 256] * 3).ravel(); hi /= hi.sum(); cut = 0
    if pT is not None:
        u, v = th - th.mean(), pT[0] - pT[0].mean(); c = float((u * v).sum() / max(1e-6, np.sqrt((u * u).sum() * (v * v).sum()))); h = float(np.minimum(hi, pT[1]).sum()); sp = float(np.abs(th - pT[0]).mean()) / max(2.0, min(th.mean(), pT[0].mean())); cut = 1 if (c < 0.88 or h < 0.80) and sp > 0.10 and max(th.mean(), pT[0].mean()) > 2 and calm < 0.5 * sp and n - lastcut > 6 and broken(prev0, g0) else 0; calm = 0.6 * calm + 0.4 * sp if not cut else 0.0; lastcut = n if cut else lastcut
    pT = (th, hi)
    if cut or LUT is None or (n % 90 == 0 and prev is None): m_ = max(0.004, g0.mean() / 255); e_ = max(0.35, min(1.0, np.log(0.40) / np.log(m_))); LUT = (255 * np.power(np.arange(256) / 255.0, e_)).astype(np.uint8)
    g = LUT[g0]; r = [cut, np.nan, np.nan, np.nan, np.nan, 0, 0, float(g0.mean())]
    if cut or prev is None: mask = None; pts = None
    else:
        if mask is None or since >= 15: mask = people(im); since = 0; pts = None
        since += 1
        if pts is None or len(pts) < 60: pts = cv2.goodFeaturesToTrack(prev, 260, 0.006, max(4, W // 70), mask=(1 - mask) * 255, blockSize=5)
        if pts is not None and len(pts) >= 10:
            q, st, er = cv2.calcOpticalFlowPyrLK(prev, g, pts, None, winSize=(21, 21), maxLevel=3, criteria=(3, 20, 0.01)); k, s2, _ = cv2.calcOpticalFlowPyrLK(g, prev, q, None, winSize=(21, 21), maxLevel=3, criteria=(3, 20, 0.01)); ok = (st.ravel() == 1) & (s2.ravel() == 1) & (np.linalg.norm((k - pts).reshape(-1, 2), axis=1) < 0.35); A, C = pts.reshape(-1, 2)[ok], q.reshape(-1, 2)[ok]
            if len(A) >= 10:
                M, inl = cv2.estimateAffinePartial2D(A, C, method=cv2.RANSAC, ransacReprojThreshold=0.6, maxIters=400, confidence=0.995)
                if M is not None and inl.sum() >= 8: c0 = np.array([W / 2, H / 2, 1.0]); d = M @ c0 - c0[:2]; s = np.hypot(M[0, 0], M[1, 0]); r[1:7] = [d[0] / H, d[1] / H, s - 1, np.arctan2(M[1, 0], M[0, 0]), int(inl.sum()), len(A)]
            pts = C.reshape(-1, 1, 2) if len(C) >= 60 else None
        else: pts = None
    if n % 20 == 0 or (cut and False):
        F = face(im, g); lap = cv2.Laplacian(g, cv2.CV_32F); sh = [np.nan, np.nan]
        if F and mask is not None: fw, cx, cy, fh, _ = F[0]; x0, x1, y0, y1 = [int(max(0, z)) for z in (cx * W - fw / 2, cx * W + fw / 2, cy * H - fh * H / 2, cy * H + fh * H / 2)]; f_ = lap[y0:y1, x0:x1]; bg = lap[mask == 0]; sh = [float(np.percentile(np.abs(f_), 95)) if f_.size else np.nan, float(np.percentile(np.abs(bg), 95)) if bg.size > 500 else np.nan]
        faces.append([n, len(F)] + (list(F[0]) if F else [0, 0, 0, 0, 0]) + (list(F[1])[:4] if len(F) > 1 else [0, 0, 0, 0]) + sh)
    rows.append(r); prev = g; prev0 = g0; n += 1
    if n % 1800 == 0: print(out.split('/')[-1], n // 30, 's of', int(dur), f'{n / (time.time() - t0):.0f} pictures a second', flush=True)
np.savez_compressed(out, R=np.array(rows, np.float32), F=np.array(faces, np.float32), a=a, W=W, H=H, fps=FPS); print(out.split('/')[-1], 'DONE', n, 'pictures', f'{n / max(1e-6, time.time() - t0):.0f} a second', flush=True)
