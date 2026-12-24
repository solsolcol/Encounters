# readable.py <sheet.jpg> [cols] [cell w,h] [labels...] · WHAT DOES A FACE READ AS (R180): a public emotion reader (HSEmotion, A. V. Savchenko, Apache-2.0 code, trained on AffectNet's photographs of people) asked of each drawn face what a viewer
# would call it: eight feelings' shares, and how pleasant (-1..1) and how stirred (-1..1) it looks. A measure for this machine only: nothing of it is shipped. The face is found by its landmarks and cut as the reader was taught.
import os, sys, glob, numpy as np, cv2, onnxruntime as ort
os.environ['GLOG_minloglevel'] = '3'
import mediapipe as mp
from mediapipe.tasks import python as P; from mediapipe.tasks.python import vision as V
H = os.environ.get('READER', '/home/user/reader'); os.makedirs(H, exist_ok=True)      # (the reader's two files are fetched once and never committed)
for _f in ('enet_b2_8.onnx', 'enet_b0_8_va_mtl.onnx'):
    if not os.path.exists(H + '/' + _f): import urllib.request; urllib.request.urlretrieve('https://raw.githubusercontent.com/HSE-asavchenko/face-emotion-recognition/main/models/affectnet_emotions/onnx/' + _f, H + '/' + _f)
E = ['anger', 'contempt', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise']
_o = ort.SessionOptions(); _o.intra_op_num_threads = 2; _o.log_severity_level = 3
A = ort.InferenceSession(H + '/enet_b2_8.onnx', _o, providers=['CPUExecutionProvider']); B = ort.InferenceSession(H + '/enet_b0_8_va_mtl.onnx', _o, providers=['CPUExecutionProvider'])
LM = V.FaceLandmarker.create_from_options(V.FaceLandmarkerOptions(base_options=P.BaseOptions(model_asset_path='/home/user/mpmodels/face_landmarker.task'), num_faces=1, min_face_detection_confidence=0.2, min_face_presence_confidence=0.2))
def crop(im, m=0.06):
    r = LM.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(im, cv2.COLOR_BGR2RGB)))
    if not r.face_landmarks: return None
    p = np.array([(q.x * im.shape[1], q.y * im.shape[0]) for q in r.face_landmarks[0]]); a, b = p.min(0), p.max(0); w = (b - a) * m; a = np.maximum(a - w, 0).astype(int); b = np.minimum(b + w, [im.shape[1], im.shape[0]]).astype(int)
    return im[a[1]:b[1], a[0]:b[0]]
def read(im):
    c = crop(im)
    if c is None or min(c.shape[:2]) < 24: return None
    def prep(n): x = cv2.resize(cv2.cvtColor(c, cv2.COLOR_BGR2RGB), (n, n), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]; return x.transpose(2, 0, 1)[None].astype(np.float32)
    sm = lambda v: np.exp(v - v.max()) / np.exp(v - v.max()).sum(); a = sm(A.run(None, {'input': prep(260)})[0][0]); q = B.run(None, {'input': prep(224)})[0][0]; return 0.5 * (a + sm(q[:8])), float(q[8]), float(q[9])
def line(r): 
    if r is None: return 'no face found'
    p, v, a = r; k = np.argsort(-p)[:3]; return ' '.join('%s %2.0f%%' % (E[i], 100 * p[i]) for i in k).ljust(44) + ' pleasant %+.2f stirred %+.2f' % (v, a)
if __name__ == '__main__':
    im = cv2.imread(sys.argv[1]); cols = int(sys.argv[2]) if len(sys.argv) > 2 else 1; w, h = map(int, sys.argv[3].split(',')) if len(sys.argv) > 3 else (im.shape[1], im.shape[0]); names = sys.argv[4:]
    for i in range(cols * (im.shape[0] // h)):
        c = im[(i // cols) * h:(i // cols + 1) * h, (i % cols) * w:(i % cols + 1) * w].copy()
        if c.mean() < 6: continue
        c[:40] = c[41:42] if False else c[:40]; print((names[i] if i < len(names) else str(i)).ljust(14), line(read(c)))
