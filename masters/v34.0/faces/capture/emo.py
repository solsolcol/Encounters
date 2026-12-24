# emo.py: does the FEELING arrive? An open expression reader (HSEmotion enet_b0_8, code Apache-2.0; used here to measure only) reads the actor's own frames, then the ICT face driven by each route
import sys, glob, numpy as np, cv2; sys.path.insert(0, '/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-capture/hse/lib')
import onnxruntime as ort, ictdraw as D, feats as FT
o = ort.SessionOptions(); o.intra_op_num_threads = 2; N = ort.InferenceSession('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-capture/hse/va.onnx', o, providers=['CPUExecutionProvider'])
C = ['Anger', 'Contempt', 'Disgust', 'Fear', 'Happiness', 'Neutral', 'Sadness', 'Surprise']
def read(rgb):
    x = cv2.resize(rgb, (224, 224), interpolation=cv2.INTER_AREA) / 255.0; x = ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1).astype('float32')[None]; s = N.run(None, {N.get_inputs()[0].name: x})[0][0]; p = np.exp(s[:-2] - s[:-2].max()); return np.r_[p / p.sum(), s[-2:]]
E = D.EXPN
G = {}   # what the survival table says each region loses
for n in E: G[n] = 1.0
for n, g in (('mouthSmile', 1.3), ('mouthFrown', 1.35), ('mouthStretch', 1.3), ('browOuterUp', 1.6), ('browDown', 1.7), ('browInnerUp', 1.15), ('eyeWide', 1.5), ('eyeSquint', 1.5), ('eyeBlink', 1.0), ('noseSneer', 1.3), ('cheekSquint', 1.5)):
    for e in E:
        if e.startswith(n): G[e] = g
gv = np.array([G[e] for e in E])
def crop(im, p, H=300):
    cx, cy = (p.min(0) + p.max(0)) / 2; h = (p[:, 1].max() - p[:, 1].min()) * 1.25; s = H / h; return cv2.warpAffine(im, np.array([[s, 0, H / 2 - cx * s], [0, s, H / 2 - (cy - .04 * h) * s]]), (H, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
if __name__ == '__main__':
    a = sys.argv[1]; c = np.load(f'e-{a}.npz'); fs = [str(f) for f in c['files']]; out = {}
    for i, f in enumerate(fs):
        z = np.load(f); w = c[f'w{i}']; R = c[f'R{i}']; x = z['x']; mp = FT.mpmap(np.nan_to_num(z['b']), [str(n) for n in z['names']]); ok = np.where(~np.isnan(w[:, 0]))[0]; K = ok[np.linspace(len(ok) * .15, len(ok) * .85, 8).astype(int)]
        v = glob.glob('../clips/*' + f[3:-4] + '*')[0]; cap = cv2.VideoCapture(v); fr = {}; m = 0
        while True:
            g, im = cap.read()
            if not g: break
            if m in K: fr[m] = cv2.cvtColor(im, cv2.COLOR_BGR2RGB)
            m += 1
        r = [read(crop(fr[k], x[k][:468, :2])) for k in K]; q = [[], [], [], []]
        for k in K:
            for j, ww in enumerate((mp[k], w[k], np.clip(w[k] * gv, 0, 1), np.zeros(53))): q[j].append(read(D.draw(D.verts(ww), 300, 300, R=R[k], s=300 / 19.0, c=np.array([0, -1.2, 0]))))
        for nm, y in zip(('real', 'mp52', 'solve', 'gain', 'rest'), [r] + q): out[nm + '|' + f.split('_')[2]] = np.array(y)
    np.savez_compressed(f'emo-{a}.npz', **{k: v for k, v in out.items()}); print(a, len(out))
