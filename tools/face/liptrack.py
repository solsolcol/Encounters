# tools/face/liptrack.py · WHAT A MOUTH DOES IN EACH VOICE LINE, read from the take itself: its sounds and their times by a phoneme
#   recogniser (wav2vec2, espeak's symbols, CTC: 20 ms a frame), each sound turned into the lips' own shape, eased into one another as
#   lips are (a shape begins before its sound), quieter where the voice is quieter.
#   liptrack.py <model dir> <out.json> <audio file or key>...      25 samples a second, four hex digits a sample: jaw wide round press
import sys, os, json, subprocess, numpy as np, onnxruntime as ort
md, out = sys.argv[1:3]; so = ort.SessionOptions(); so.intra_op_num_threads = 3; S = ort.InferenceSession(md + '/model_quantized.onnx', so, providers=['CPUExecutionProvider']); V = {v: k for k, v in json.load(open(md + '/vocab.json')).items()}
R = 25
def shape(p):
    q = p.replace('ː', '').replace('ʰ', '').rstrip('0123456789.')
    if q in ('p', 'b', 'm', 'pʰ', 'ph', 'bʲ', 'mʲ', 'pʲ'): return (0.00, 0.05, 0.10, 1.00)
    if q in ('f', 'v', 'fʲ', 'vʲ', 'ʋ', 'pf'): return (0.10, 0.10, 0.00, 0.62)
    if q in ('w', 'u', 'ʊ', 'ju', 'ʉ', 'ɯ', 'ou', 'uo'): return (0.16, 0.00, 0.95, 0.00)
    if q in ('oʊ', 'o', 'əʊ', 'ɔ', 'ɔɪ', 'oɪ', 'ɔɹ', 'oɹ', 'ɒ', 'õ'): return (0.40, 0.00, 0.68, 0.00)
    if q in ('ɑ', 'a', 'aɪ', 'ɑɹ', 'ai', 'aɪə', 'aɪɚ', 'ä', 'ʌ', 'ɐ'): return (0.72, 0.26, 0.00, 0.00)
    if q in ('aʊ', 'au', 'ɑu'): return (0.62, 0.05, 0.38, 0.00)
    if q in ('æ',): return (0.62, 0.48, 0.00, 0.00)
    if q in ('ɛ', 'eɪ', 'e', 'ɛɹ', 'ei', 'eə', 'ee'): return (0.40, 0.55, 0.00, 0.00)
    if q in ('i', 'ɪ', 'j', 'ɪɹ', 'iə', 'ᵻ', 'y'): return (0.18, 0.78, 0.00, 0.00)
    if q in ('ə', 'ɚ', 'ɜ', 'ər', 'əl', 'ɹ', 'r'): return (0.28, 0.12, 0.26, 0.00)
    if q in ('ʃ', 'ʒ', 'tʃ', 'dʒ', 'ɕ', 'ʑ', 'tɕ', 'dʑ'): return (0.16, 0.00, 0.58, 0.00)
    if q in ('s', 'z', 'ts'): return (0.08, 0.46, 0.00, 0.00)
    if q in ('θ', 'ð', 'l', 'n', 't', 'd', 'ɾ', 'ʔ', 'ɫ', 'ɲ', 'n̩', 'l̩'): return (0.22, 0.24, 0.00, 0.00)
    if q in ('k', 'ɡ', 'ŋ', 'h', 'x', 'q'): return (0.26, 0.16, 0.00, 0.00)
    return (0.22, 0.18, 0.05, 0.00)
D = json.load(open(out)) if os.path.exists(out) else {}
for a in sys.argv[3:]:
    f = a if os.path.exists(a) else next((x for x in (f'assets/audio-opus/{a}.ogg', f'assets/audio-opus/{a}.opus', f'assets/audio/{a}.mp3') if os.path.exists(x)), None); key = os.path.basename(a).split('.')[0]
    if not f: print('no take of', a); continue
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); dur = len(x) / 16000
    y = np.concatenate([np.zeros(3200, np.float32), x, np.zeros(3200, np.float32)]); z = (y - y.mean()) / np.sqrt(y.var() + 1e-7); lg = S.run(None, {S.get_inputs()[0].name: z[None].astype(np.float32)})[0][0]
    pr = np.exp(lg - lg.max(1, keepdims=True)); pr /= pr.sum(1, keepdims=True); hop = len(y) / len(lg) / 16000; ids = lg.argmax(1); P = []; prev = -1
    for i, k in enumerate(ids):                                      # the greedy path: each sound at its own peak
        if k != prev and k > 3 and V[int(k)] not in ('|',): P.append([V[int(k)], i, pr[i, k], i])
        elif k == prev and k > 3 and P and pr[i, k] > P[-1][2]: P[-1][2] = pr[i, k]; P[-1][3] = i
        prev = k
    P = [(p, (j + 0.5) * hop - 0.2) for p, _, _, j in P]
    n = int(np.ceil(dur * R)) + 6; t = np.arange(n) / R; T = np.zeros((n, 4)); fine = np.arange(0, n / R, 0.005); G = np.zeros((len(fine), 4)); W = np.full(len(fine), 1e-4)
    # the loudness, 0 to 1 against the take's own loud end
    w = 320; e = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same')); el = np.interp(fine, np.arange(len(x)) / 16000, e, right=0); el = np.clip(el / (np.percentile(e, 93) + 1e-6), 0, 1) ** 0.55
    for i, (p, tp) in enumerate(P):                                  # each sound pulls the lips toward its shape, from a little before it
        s = shape(p); prv = P[i - 1][1] if i else tp - 0.18; nxt = P[i + 1][1] if i + 1 < len(P) else tp + 0.20; a0 = min(max(tp - prv, 0.05), 0.16); b0 = min(max(nxt - tp, 0.05), 0.20); c = tp - 0.022
        k = np.where(fine < c, np.exp(-((fine - c) / (a0 * 0.55)) ** 2), np.exp(-((fine - c) / (b0 * 0.60)) ** 2)) * (2.4 if s[3] > 0.9 else 1.3 if s[3] > 0.5 else 1.0); G += k[:, None] * np.array(s); W += k
    G /= np.maximum(W, 0.30)[:, None]; lo = np.clip(el * 1.15, 0.18, 1); G[:, 0] *= lo; G[:, 1:3] *= (0.45 + 0.55 * lo)[:, None]
    # (R74: "Make sure the facial animations speed is natural, with eased speed": a mouth's own band is about 5 Hz; the lips meeting for m, b and p a
    #  little quicker than the jaw, so they still meet. The take's edges begin and end shut, eased)
    def ease(x, sg): r = np.arange(-40, 41) * 0.005; g = np.exp(-0.5 * (r / sg) ** 2); return np.convolve(x, g / g.sum(), 'same')
    G = np.stack([ease(G[:, 0], 0.036), ease(G[:, 1], 0.045), ease(G[:, 2], 0.042), ease(np.clip(G[:, 3] * 1.12, 0, 1), 0.026)], 1); ed = np.clip(fine / 0.10, 0, 1) * np.clip((fine[-1] - fine) / 0.14, 0, 1); G *= (ed * ed * (3 - 2 * ed))[:, None]; T = np.stack([np.interp(t, fine, G[:, c]) for c in range(4)], 1); T[0] = 0; T[-1] = 0
    D[key] = ''.join('%x' % int(round(np.clip(v, 0, 1) * 15)) for r in T for v in r); print(key, f'{dur:.2f}s', ' '.join(f'{p}@{tt:.2f}' for p, tt in P)[:230])
json.dump(D, open(out, 'w'), separators=(',', ':')); print(len(D), 'takes', os.path.getsize(out), 'bytes')
