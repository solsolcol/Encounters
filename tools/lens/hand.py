# trkhand.py <track folder> <phone|desk> [film ...] : our hand from the lens itself (degrees, and share of the picture's height), shot by shot, the same bands as lens.py's; the walks left out where the eye goes over 0.25 m/s
import sys, numpy as np; from shots import *; from scipy.signal import butter, sosfiltfilt, periodogram
B = ((0.1, 0.35), (0.35, 0.8), (0.8, 1.6), (1.6, 3.2), (3.2, 7.0))
def hand(s):
    A = s['A']; 
    if len(A) < 36: return None
    f = 30.0; X = [np.unwrap(A[:, 5]), A[:, 6], A[:, 7]]; o = []
    for x in X:
        d = np.degrees(x - np.polyval(np.polyfit(np.arange(len(x)), x, 1), np.arange(len(x)))); fr, P = periodogram(d, fs=f, window='hann'); o.append([float(np.sqrt(P[(fr >= u) & (fr < w)].sum() * (fr[1] - fr[0]))) for u, w in B])
    sp = np.linalg.norm(np.diff(A[:, 2:5], axis=0), axis=1) * f
    return np.array(o), float(np.median(sp)), float(np.median(A[:, 8]))
if __name__ == '__main__':
    D, N = sys.argv[1], sys.argv[2]; H = []
    for f in sorted(os.listdir(D)):
        if not f.endswith('.' + N + '.json') or (sys.argv[3:] and f.split('.')[0] not in sys.argv[3:]): continue
        for s in shots(load(f)):
            h = hand(s)
            if h and h[1] < 0.25: H.append((s, *h))
    print(N, len(H), 'standing shots; median hand in degrees, by band 0.1-0.35, 0.35-0.8, 0.8-1.6, 1.6-3.2, 3.2-7 Hz'); Q = np.array([h[1] for h in H]); 
    for i, n in enumerate(('yaw', 'pitch', 'roll')): print('  %-5s' % n, np.round(np.median(Q[:, i], 0), 4))
    FV = np.array([h[3] for h in H]); print('  as %% of the picture height: yaw', np.round(100 * np.median(Q[:, 0] / FV[:, None], 0), 4), 'pitch', np.round(100 * np.median(Q[:, 1] / FV[:, None], 0), 4))
