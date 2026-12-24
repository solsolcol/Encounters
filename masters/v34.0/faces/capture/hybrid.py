# hybrid.py: the performed layer (timing, lips, head, what the tracker sees) + a sculpted expression of the feeling the SCRIPT names, its strength over time taken from the tracked face itself. Three independent readers judge
import sys, glob, numpy as np, cv2, emo as M, ictdraw as D, feats as FT, onnxruntime as ort
from scipy.signal import butter, filtfilt
E = D.EXPN; LIP = np.array([e.startswith(('mouth', 'jaw')) for e in E]); H5 = '/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-capture/hse/'
o = ort.SessionOptions(); o.intra_op_num_threads = 2; B2 = ort.InferenceSession(H5 + 'b2.onnx', o, providers=['CPUExecutionProvider']); FP = ort.InferenceSession(H5 + 'ferp.onnx', o, providers=['CPUExecutionProvider'])
FC = ['Neutral', 'Happiness', 'Surprise', 'Sadness', 'Anger', 'Disgust', 'Fear', 'Contempt']; sm = lambda s: np.exp(s - s.max()) / np.exp(s - s.max()).sum()
def three(rgb):
    a = M.read(rgb)[:8]; x = cv2.resize(rgb, (260, 260), interpolation=cv2.INTER_AREA) / 255.0; b = sm(B2.run(None, {B2.get_inputs()[0].name: ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1).astype('float32')[None]})[0][0][:8])
    g = cv2.resize(cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY), (64, 64), interpolation=cv2.INTER_AREA).astype('float32')[None, None]; c = sm(FP.run(None, {FP.get_inputs()[0].name: g})[0][0]); return np.array([a, b, np.array([c[FC.index(n)] for n in M.C])])
P = {'FEA': dict(browInnerUp=1, browOuterUp=.7, browDown=.5, eyeWide=1, mouthStretch=.9, mouthLowerDown=.4), 'ANG': dict(browDown=1, eyeWide=.4, eyeSquint=.8, mouthUpperUp=.5, mouthLowerDown=.5, noseSneer=.6), 'DIS': dict(noseSneer=1, mouthUpperUp=.8, browDown=.6, eyeSquint=.6, mouthShrugLower=.5, mouthFrown=.4), 'SAD': dict(browInnerUp=1, browDown=.3, mouthFrown=.8, mouthShrugLower=.4, eyeSquint=.3), 'HAP': dict(mouthSmile=1, cheekSquint=1, eyeSquint=.4)}
def pose(d): return np.array([max([v for k, v in d.items() if e == k or e[:-2] == k] + [0]) for e in E])
def layer(w, feel, fps, top=0.75):   # strength over time = how far the tracked face is from rest beside its own strongest moment in the clip
    v = np.sqrt(np.mean(w ** 2, 1)); b, a = butter(2, 2 / (fps / 2)); v = filtfilt(b, a, v, padlen=min(9, len(v) - 1)); v = np.clip((v - np.percentile(v, 5)) / (np.percentile(v, 90) - np.percentile(v, 5) + 1e-6), 0.35, 1) * top; p = pose(P[feel]); q = v[:, None] * p[None]
    return np.where(LIP[None], np.clip(w + 0.6 * q * (1 - w), 0, 1), np.maximum(w, q)), v
if __name__ == '__main__':
    a = sys.argv[1]; c = np.load(f'e-{a}.npz'); out = {}
    for i, f in enumerate(str(q) for q in c['files']):
        feel = f.split('_')[2]
        if feel == 'NEU': continue
        z = np.load(f); w = np.nan_to_num(c[f'w{i}']); R = c[f'R{i}']; x = z['x']; mp = FT.mpmap(np.nan_to_num(z['b']), [str(n) for n in z['names']]); h, v = layer(w, feel, float(z['fps'])); ok = np.where(~np.isnan(c[f'st{i}'][:, 0]))[0]; K = ok[np.linspace(len(ok) * .15, len(ok) * .85, 6).astype(int)]
        cap = cv2.VideoCapture(glob.glob('../clips/*' + f[3:-4] + '*')[0]); fr = {}; m = 0
        while True:
            g, im = cap.read()
            if not g: break
            if m in K: fr[m] = cv2.cvtColor(im, cv2.COLOR_BGR2RGB)
            m += 1
        dr = lambda ww, k: D.draw(D.verts(ww), 300, 300, R=R[k], s=300 / 19.0, c=np.array([0, -1.2, 0]))
        out[feel] = np.array([[three(M.crop(fr[k], x[k][:468, :2])), three(dr(mp[k], k)), three(dr(w[k], k)), three(dr(h[k], k))] for k in K])
    np.savez_compressed(f'hyb-{a}.npz', **out); print(a, {k: v.shape for k, v in out.items()})
