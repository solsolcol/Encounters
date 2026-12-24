# alive2.py: how much of the face moves, read off the tracked points themselves (no retarget): actors, AI video models, a shipped game. Ranges p5..p95 in % of the eyes' distance; head in degrees; moves a second
import numpy as np, solve as S, feats as FT
from scipy.signal import butter, filtfilt, find_peaks
K = ['browInner', 'browOuter', 'browGap', 'eyeOpen', 'irisLow', 'corners', 'mouthWide', 'mouthOpen']
def series(npz, base, R, st):
    z = np.load(npz); x, ok = S.prep(z); FT.D3 = base; r = FT.F(FT.head(x, R, st)); fps = float(z['fps']); g = ~np.isnan(st[:, 0]); out = {}
    for k in K:
        v = r[k][g]; b, a = butter(2, min(.95, 6 / (fps / 2))); v = filtfilt(b, a, v, padlen=min(9, len(v) - 1)); out[k] = v
    ang = np.degrees(np.array([[np.arctan2(-m[2, 0], np.hypot(m[0, 0], m[1, 0])), np.arctan2(m[2, 1], m[2, 2]), np.arctan2(m[1, 0], m[0, 0])] for m in R[g]])); b, a = butter(2, min(.95, 4 / (fps / 2))); ang = filtfilt(b, a, ang, axis=0, padlen=min(9, len(ang) - 1)); return out, ang, fps
def row(name, items):
    acc = []
    for f, base, R, st in items:
        o, ang, fps = series(f, base, R, st); n = o['browInner']; rg = lambda v: np.percentile(v, 95) - np.percentile(v, 5); sec = len(n) / fps
        ev = lambda v, p: (len(find_peaks(v, prominence=p)[0]) + len(find_peaks(-v, prominence=p)[0])) / sec
        acc.append([100 * rg(o[k]) for k in K] + [rg(ang[:, 0]), rg(ang[:, 1]), rg(ang[:, 2]), ev((n + o['browOuter']) / 2, .02), np.corrcoef(n, o['mouthOpen'])[0, 1], sec])
    m = np.median(np.array(acc), 0); print('%-30s' % name + ' '.join('%6.1f' % v for v in m[:8]) + '  | %5.1f %5.1f %5.1f | %4.1f | %+.2f | %.0f clips %.1f s' % (m[8], m[9], m[10], m[11], m[12], len(acc), np.array(acc)[:, 13].sum()))
print('%-30s' % 'range, % of the eyes distance' + ' '.join('%6s' % k[:6] for k in ['brow in', 'brow out', 'gap', 'lids', 'iris', 'corner', 'width', 'open']) + '  |  yaw pitch roll | brow moves/s | brow with mouth')
G = {}
for a in ('1052', '1063', '1091', '1001'):
    c = np.load(f'e-{a}.npz')
    for i, f in enumerate(str(q) for q in c['files']): G.setdefault('actor ' + f.split('_')[2], []).append((f, c['base'], c[f'R{i}'], c[f'st{i}']))
for e in ('NEU', 'SAD', 'FEA', 'ANG', 'DIS', 'HAP'): row({'NEU': 'real actors, neutral', 'SAD': 'real actors, sad', 'FEA': 'real actors, afraid', 'ANG': 'real actors, angry', 'DIS': 'real actors, disgusted', 'HAP': 'real actors, happy'}[e], G['actor ' + e])
print()
for s, t in (('e-perf.npz', 'drama line'), ('e-lips.npz', 'talk line')):
    c = np.load(s)
    for i, f in enumerate(str(q) for q in c['files']): row('%s: %s' % (t, {'Hey': 'HeyGen', 'Kli': 'Kling Avatar 2', 'LC_': 'LongCat 1.5', 'omn': 'OmniHuman 1.5'}[f.split('-')[2][:3]]), [(f, c['base'], c[f'R{i}'], c[f'st{i}'])])
print()
for n in ('echomimic-v3-flash', 'liveavatar', 'longcat', 'soulx-flashhead', 'soulx-flashtalk', 'wan22-s2v'):
    c = np.load(f'e-ai-{n}.npz'); row('talk, open: ' + n, [(f'ai-{n}.npz', c['base'], c['R0'], c['st0'])])
c = np.load('e-oh15.npz'); row('drama girl: OmniHuman 1.5', [('de-oh15-c-3.npz', c['base'], c['R0'], c['st0'])]); print()
for n in ('ud-900a', 'ud-480'): c = np.load(f'e-{n}.npz'); row('Until Dawn ' + n, [(f'{n}.npz', c['base'], c['R0'], c['st0'])])
