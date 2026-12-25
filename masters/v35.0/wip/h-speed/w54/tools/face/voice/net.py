# tools/face/voice/net.py · THE VOICE NETWORK ON THIS MACHINE (R170, docs/research/V34.0-FACES-DRIVE.md): NVIDIA Audio2Face-3D v3.0's open network, run in numpy and onnxruntime with no
#   graphics card: a recording in, a real scanned actor's whole skin out, sixty times a second, laid at once on that actor's fifty-two shapes. A port of the SDK's own steps (MIT).
#   Its files stand in A2F3_HOME (~/a2f3): `python3 tools/face/voice/net.py` fetches what is missing and proves every file by its checksum (files.json). None of them is ever committed.
#   Licence of the network and its files: the NVIDIA Open Model License (read at its source 24 Dec 2026: "Models are commercially usable." "NVIDIA does not claim ownership to any outputs").
import os, sys, json, hashlib, subprocess, numpy as np
from scipy.optimize import lsq_linear
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..')); HOME = os.environ.get('A2F3_HOME', os.path.expanduser('~/a2f3')) + '/'
SK, TG = 72006, 16806                                  # how many numbers of a frame are the skin's and the tongue's
EMO = ['amazement', 'anger', 'cheekiness', 'disgust', 'fear', 'grief', 'joy', 'outofbreath', 'pain', 'sadness']; IDS = ['Claire', 'James', 'Mark']

def take(a):                                           # a line's recording: the game's own file
    return a if os.path.exists(a) else next((q for q in (f'{REPO}/assets/audio-opus/{a}.ogg', f'{REPO}/assets/audio/{a}.mp3') if os.path.exists(q)), None)
def wav(f, sr=16000):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)

def fetch(big=True):                                   # every file there and true, or fetched; the network itself (725 MB) only where it is asked for
    L = json.load(open(HERE + '/files.json')); os.makedirs(HOME, exist_ok=True)
    for f, q in L['files'].items():
        if f == 'network.onnx' and not big: continue
        p = HOME + f; good = os.path.exists(p) and os.path.getsize(p) == q['bytes']
        if not good:
            print('fetching', f, q['bytes'], 'bytes', flush=True); subprocess.run(['curl', '-sSL', '--fail', '-o', p + '.part', q.get('url') or L['base'] + f], check=True); os.replace(p + '.part', p)
        s = p + '.sha256'
        if not good or not os.path.exists(s):
            h = hashlib.sha256()
            with open(p, 'rb') as fh:
                for c in iter(lambda: fh.read(1 << 20), b''): h.update(c)
            assert h.hexdigest() == q['sha256'], f'{f}: not the file it should be'
            open(s, 'w').write(h.hexdigest())

def feeling(spec, t):                                  # {"fear": 0.6}, or [[seconds, {..}], ..] eased from one to the next
    k = [[0, spec or {}]] if isinstance(spec or {}, dict) else spec; v = np.array([[q[1].get(n, 0.0) for n in EMO] for q in k]); T = np.array([q[0] for q in k], float)
    if len(k) == 1 or t <= T[0]: return v[0]
    if t >= T[-1]: return v[-1]
    i = int(np.searchsorted(T, t) - 1); u = (t - T[i]) / (T[i + 1] - T[i]); u = u * u * (3 - 2 * u); return v[i] * (1 - u) + v[i + 1] * u

class Post:                                            # the SDK's skin step, a frame at a time: two smoothers for the upper and the lower face, blended by height
    def __init__(s, mc, md, dt=1 / 60):
        y = md['neutral_skin'][:, 1]; low = 1 / (1 + np.exp(-(mc['face_mask_level'] - (y - y.min()) / (y.max() - y.min())) / mc['face_mask_softness'])); s.low = np.repeat(low, 3).astype(np.float32); s.neu = md['neutral_skin'].reshape(-1).astype(np.float32)
        s.c = (md['eye_close_pose_delta'].reshape(-1) * (-mc['eyelid_open_offset']) + md['lip_open_pose_delta'].reshape(-1) * mc['lip_open_offset']).astype(np.float32); s.k = mc['skin_strength']
        s.a = [1 - 0.5 ** (dt / mc[q]) for q in ('upper_face_smoothing', 'lower_face_smoothing')]; s.g = [mc['upper_face_strength'], mc['lower_face_strength']]; s.st = None
    def __call__(s, d):
        d = s.k * d + s.c
        if s.st is None: s.st = [d.copy() for _ in range(4)]
        else:
            for j in (0, 1): s.st[2 * j] += (d - s.st[2 * j]) * s.a[j]; s.st[2 * j + 1] += (s.st[2 * j] - s.st[2 * j + 1]) * s.a[j]
        return s.neu + s.st[1] * s.g[0] * (1 - s.low) + s.st[3] * s.g[1] * s.low

class Head:                                            # one of the network's three actors: the shapes, the lips' inner edges, and the solve from skin to shapes
    def __init__(s, idn, sym=None):
        B = np.load(HOME + f'bs_skin_{idn}.npz'); c = json.load(open(HOME + f'bs_skin_config_{idn}.json'))['blendshape_params']; s.names = [n.decode() for n in B['poseNames']][1:]; N = s.N = len(s.names); s.id = idn
        s.n = B['neutral']; s.D = np.stack([B[n] for n in s.names]); D = s.D.reshape(N, -1).astype(np.float64); idx = B['frontalMask'] if 'frontalMask' in B.files else np.arange(len(s.n)); s.vi = (idx[:, None] * 3 + np.arange(3)).reshape(-1)
        s.act = np.where(np.array(c['bsSolveActivePoses'][:N], bool))[0]; s.A = D[s.act][:, s.vi]; n = len(s.act); sc = s.sc = (np.linalg.norm(s.n.max(0) - s.n.min(0)) / c['templateBBSize']) ** 2; sy = np.array(c['bsSolveSymmetryPoses'][:N])[s.act]; R = []
        for k in set(sy.tolist()) - {-1}:
            w = np.where(sy == k)[0]
            if len(w) == 2: r = np.zeros(n); r[w[0]] = 1; r[w[1]] = -1; R.append(r)
        R = np.array(R) if R else np.zeros((1, n)); s.T = c['strengthTemporalSmoothing']; ks = c['strengthSymmetry'] if sym is None else sym
        s.M = s.A @ s.A.T + c['strengthL1regularization'] ** 2 * 0.25 * sc * np.ones((n, n)) + c['strengthL2regularization'] * 10 * sc * np.eye(n) + s.T * 100 * sc * np.eye(n) + ks * 10 * sc * R.T @ R; s.L = np.linalg.cholesky(s.M)
        j = B['jawOpen']; m = s.n; f = m[:, 2] > np.percentile(m[:, 2], 90); mid = np.abs(m[:, 0]) < 1.2          # the lips' inner edges: what parts most as the jaw opens, nearest one another at rest
        lo = np.where(f & mid & (j[:, 1] < -1.8))[0]; up = np.where(f & mid & (np.abs(j[:, 1]) < 0.35) & (m[:, 1] > m[lo, 1].min()))[0]; lo = lo[m[lo, 1] > m[lo, 1].max() - 0.35]; ty = m[lo, 1].mean(); s.up = up[np.abs(m[up, 1] - ty) < 0.6]; s.lo = lo
        s.Du, s.Dl = s.D[s.act][:, s.up, 1] * 10, s.D[s.act][:, s.lo, 1] * 10; s.nu, s.nl = m[s.up, 1] * 10, m[s.lo, 1] * 10; s.r0 = s.nu.min() - s.nl.max()                                                        # (millimetres)
    def rhs(s, skin, ref): return s.A @ (skin[s.vi] - ref[s.vi])
    def gap(s, w):                                     # how far apart the shapes hold the inner lips (mm, from rest), for weights in s.act's order
        return (s.nu + w @ s.Du).min(-1) - (s.nl + w @ s.Dl).max(-1) - s.r0
    def solve(s, b, prev, want, passes=4):             # one frame: the shapes that lie on the skin best AND hold the lips as far apart as `want` (mm): a mouth that must shut is held to it six times harder
        b = b + s.T * s.sc * prev * 100; y = lsq_linear(s.L.T, np.linalg.solve(s.L, b), (0, 1), method='bvls', tol=1e-8).x; tgt = max(want, 0.0) if want < 0.6 else want; near = tgt < 0.8; sf = 4.0 * s.sc * (6.0 if near else 1.0)
        for _ in range(passes + (3 if near else 0)):
            u, l = s.nu + y @ s.Du, s.nl + y @ s.Dl; iu, il = int(np.argmin(u)), int(np.argmax(l)); row = (s.Du[:, iu] - s.Dl[:, il]) / 10; c = (tgt + s.r0 - (s.nu[iu] - s.nl[il])) / 10
            L2 = np.linalg.cholesky(s.M + sf * np.outer(row, row) * 100); y = lsq_linear(L2.T, np.linalg.solve(L2, b + sf * row * c * 100), (0, 1), method='bvls', tol=1e-8).x
        return y

_S = None
def speak(idn, x, spec=None, seed=1, head=None, threads=2):
    """a recording (16 kHz, mono) and a feeling -> { b: each frame's skin laid on the actor's shapes, lip: the skin's own gap between the lips (mm from rest), eyes, fps }"""
    global _S
    import onnxruntime as ort
    if _S is None: so = ort.SessionOptions(); so.intra_op_num_threads = threads; so.log_severity_level = 3; so.enable_cpu_mem_arena = False; _S = ort.InferenceSession(HOME + 'network.onnx', so, providers=['CPUExecutionProvider'])
    md = dict(np.load(HOME + f'model_data_{idn}.npz')); mc = json.load(open(HOME + f'model_config_{idn}.json'))['config']; H = head or Head(idn); x = x * mc['input_strength']; N = int(np.ceil(len(x) / 16000 * 60))
    pad = np.concatenate([np.zeros(16000, np.float32), x, np.zeros(40000, np.float32)]); rng = np.random.default_rng(seed); lat = np.zeros((2, 2, 1, 256), np.float32); I = np.zeros((1, 3), np.float32); I[0, IDS.index(idn)] = 1
    ps = Post(mc, md); ref = md['neutral_skin'].reshape(-1).astype(np.float64); g0 = float(md['neutral_skin'][H.up, 1].min() - md['neutral_skin'][H.lo, 1].max()); B, G, E = [], [], []; k = 0
    while len(B) < N:
        w = pad[k * 8000:k * 8000 + 16000]; w = np.pad(w, (0, 16000 - len(w))) if len(w) < 16000 else w; T = (k * 8000 - 16000) / 16000 + 0.25 + np.arange(30) / 60
        P, lat = _S.run(['prediction', 'output_latents'], {'window': w[None].astype(np.float32), 'identity': I, 'emotion': np.stack([feeling(spec, t) for t in T]).astype(np.float32)[None], 'input_latents': lat, 'noise': rng.standard_normal((1, 3, 60, 88831), dtype=np.float32)}); k += 1
        for i in range(30):
            if T[i] > -1e-6 and len(B) < N:
                d = P[0, 15 + i]; p = ps(d[:SK]); q = p.reshape(-1, 3); B.append(H.rhs(p.astype(np.float64), ref)); G.append((q[H.up, 1].min() - q[H.lo, 1].max() - g0) * 10); E.append(d[-4:].copy())
    return dict(b=np.array(B, np.float32), lip=np.array(G, np.float32), eyes=np.array(E, np.float32), fps=60)

if __name__ == '__main__':
    fetch(big='--small' not in sys.argv); print('every file is there and true:', HOME)
