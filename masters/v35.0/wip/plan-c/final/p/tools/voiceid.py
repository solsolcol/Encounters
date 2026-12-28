"""tools/voiceid.py (v31.0, R15: "why does his voice suddenly change to some weird uk voice") · IS A SPEAKER ONE PERSON
ACROSS HIS LINES? A speaker embedding for every file given (WeSpeaker's ResNet34 trained on VoxCeleb, run here by
onnxruntime: nothing uploaded), then every pair's cosine similarity, and each file against the voice's own sample.
Measured on this game's lines (11 Dec 2026): two halves of one take 0.74; Master Zavier's long lines among themselves
0.6 to 0.76; Desmond's eleven_v3 lines among themselves 0.33 on average (0.06 at worst) and 0.20 to his own sample, his
eleven_v4 lines (stability 0.8, similarity 0.9) 0.42 and 0.43. A line of under two seconds, a shout or a chant reads
low whatever the voice: judge those apart. eleven_v3 re-rolls a voice's character take by take; this is the measure.
  THE MODEL (26 MB, public; never committed): once per machine, into a folder of its own,
    mkdir -p ~/.cache/voiceid && curl -sL -o ~/.cache/voiceid/voxceleb_resnet34_LM.onnx \
      https://huggingface.co/Wespeaker/wespeaker-voxceleb-resnet34-LM/resolve/main/voxceleb_resnet34_LM.onnx
  RUN (from the repo root):
    python3 -I tools/voiceid.py <model.onnx> <out.json> <file>...      embeddings, written as JSON (file -> unit vector)
    python3 -I tools/voiceid.py --table <out.json>                      the table: each file against the rest
Features as WeSpeaker's own: Kaldi fbank, 80 bins, 25 ms frames every 10 ms, 16 kHz, int16 scale, the mean taken off;
frames within 8 nepers of the loudest kept (silence left out)."""
import sys, json, subprocess, numpy as np, onnxruntime as ort
if sys.argv[1:2] == ['--table']:
    import os
    R = json.load(open(sys.argv[2])); E = {os.path.basename(p): np.array(v) for p, v in R.items() if v}; ks = sorted(E)
    for a in ks:
        o = [E[a] @ E[b] for b in ks if b != a]
        print('%-28s mean %.2f  min %.2f' % (a, float(np.mean(o)) if o else 0, float(min(o)) if o else 0))
    sys.exit(0)
model, out, files = sys.argv[1], sys.argv[2], sys.argv[3:]
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<i2').astype(np.float64)        # (Kaldi's scale: int16 values, as wespeaker's waveform * 32768)
def melbank(n_fft=512, sr=16000, nb=80, lo=20.0, hi=8000.0):
    mel = lambda f: 1127.0 * np.log(1.0 + f / 700.0)
    nbins = n_fft // 2; fft_mel = mel(np.arange(nbins) * sr / n_fft)
    ml, mh = mel(lo), mel(hi); d = (mh - ml) / (nb + 1)
    W = np.zeros((nb, nbins))
    for b in range(nb):
        l, c, r = ml + b * d, ml + (b + 1) * d, ml + (b + 2) * d
        up = (fft_mel - l) / (c - l); dn = (r - fft_mel) / (r - c)
        W[b] = np.maximum(0, np.minimum(up, dn)) * ((fft_mel > l) & (fft_mel < r))
    return W
MB = melbank()
def fbank(x):
    fl, fs = 400, 160
    n = 1 + (len(x) - fl) // fs
    if n < 10: return None
    idx = np.arange(fl)[None, :] + fs * np.arange(n)[:, None]
    fr = x[idx].copy()
    fr -= fr.mean(axis=1, keepdims=True)                              # remove DC
    pre = fr.copy(); pre[:, 1:] = fr[:, 1:] - 0.97 * fr[:, :-1]; pre[:, 0] = fr[:, 0] - 0.97 * fr[:, 0]
    win = (0.5 - 0.5 * np.cos(2 * np.pi * np.arange(fl) / (fl - 1))) ** 0.85
    sp = np.abs(np.fft.rfft(pre * win, 512)) ** 2
    e = sp[:, :256] @ MB.T
    return np.log(np.maximum(e, np.finfo(np.float32).eps))
def voiced(x, f):
    """keep frames whose energy is within 35 dB of the loudest (silence and breaths left out)"""
    en = f.max(axis=1)
    return f[en > en.max() - 8.0] if (en > en.max() - 8.0).sum() > 20 else f
S = ort.InferenceSession(model)
R = {}
for p in files:
    x = load(p); f = fbank(x)
    if f is None: R[p] = None; continue
    f = voiced(x, f); f = f - f.mean(axis=0, keepdims=True)
    e = S.run(None, {'feats': f[None].astype(np.float32)})[0][0]
    R[p] = (e / np.linalg.norm(e)).tolist()
json.dump(R, open(out, 'w'))
print(len([v for v in R.values() if v]), 'embedded')
