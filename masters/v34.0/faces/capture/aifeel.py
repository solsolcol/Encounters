# aifeel.py: what feeling the reader sees in the video itself, and on the grey head driven from it (my solve)
import numpy as np, cv2, emo as M, ictdraw as D
J = [('e-perf.npz', i, f, 'drama: ' + n) for i, (f, n) in enumerate((('de-performance-Heygen_4_1', 'HeyGen'), ('de-performance-Kling_4_1', 'Kling 2'), ('de-performance-LC_4_1', 'LongCat 1.5'), ('de-performance-omnihuman', 'OmniHuman 1.5')))] + [('e-lips.npz', i, f, 'talk: ' + n) for i, (f, n) in enumerate((('de-lip_sync-Heygen_1_1', 'HeyGen'), ('de-lip_sync-Kling_1_1', 'Kling 2'), ('de-lip_sync-LC_1_1', 'LongCat 1.5'), ('de-lip_sync-omnihuman', 'OmniHuman 1.5')))]
for s, i, f, n in J + [('e-ud-900a.npz', 0, 'ud-900a', 'Until Dawn, 3.8 s')]:
    c = np.load(s); z = np.load(f + '.npz'); w = c[f'w{i}']; R = c[f'R{i}']; x = z['x']; ok = np.where(~np.isnan(w[:, 0]))[0]; K = ok[np.linspace(0, len(ok) - 1, 14).astype(int)]; v = '/home/user/ud/seg1-900.mp4' if f.startswith('ud') else '../clips/demo/' + f[3:] + '.mp4'
    cap = cv2.VideoCapture(v); fps = cap.get(cv2.CAP_PROP_FPS); want = {int(round(z['t'][k] * fps)): k for k in K}; m = 0; fr = {}
    if f.startswith('ud'): m = max(0, min(want) - 2); cap.set(cv2.CAP_PROP_POS_FRAMES, m)
    while m <= max(want):
        g, im = cap.read()
        if not g: break
        if m in want: fr[want[m]] = im
        m += 1
    A = []; B = []
    for k in K:
        if k not in fr: continue
        im = fr[k]; im = np.clip(255 * (im / 255.) ** .6, 0, 255).astype(np.uint8) if f.startswith('ud') else im; A.append(M.read(M.crop(cv2.cvtColor(im, cv2.COLOR_BGR2RGB), x[k][:468, :2]))); B.append(M.read(D.draw(D.verts(w[k]), 300, 300, R=R[k], s=300 / 19., c=np.array([0, -1.2, 0]))))
    A, B = np.array(A), np.array(B); t = lambda Y: ' '.join('%s %.2f' % (M.C[j][:8], Y[:, :8].mean(0)[j]) for j in np.argsort(-Y[:, :8].mean(0))[:3])
    print('%-22s video: %-44s arousal %+.2f (moves %.2f) | driven head: %-44s arousal %+.2f' % (n, t(A), A[:, 9].mean(), A[:, 9].std(), t(B), B[:, 9].mean()))
