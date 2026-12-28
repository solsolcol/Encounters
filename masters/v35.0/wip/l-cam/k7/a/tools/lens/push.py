# push.py <track folder> <phone|desk> : how a shot goes in or out, from the lens itself: the growth of what stands where it looks, per cent a second (the eye's way toward the aim and the lens together)
import sys, os, numpy as np; import shots as SH; SH.D = sys.argv[1]; from shots import load, shots
P = []; W = []
for f in sorted(os.listdir(sys.argv[1])):
    if not f.endswith('.' + sys.argv[2] + '.json') or f.startswith(('glimpse', 'mirrorHeld')): continue
    d = load(f)
    for s in shots(d):
        A = s['A']; 
        if s['dur'] < 1.2 or s['name'] in ('held', 'home', 'crane', 'before', 'wall', 'hotel', 'run', 'fall', 'back', 'ask', 'drop'): continue
        z = 1 / np.tan(np.radians(A[:, 8]) / 2); F = max(s['F'].items(), key=lambda q: np.median(q[1][:, 3]))[1] if s['F'] else None
        fd = np.array([q[0] for q in s['foc']]) if len(s['foc']) > len(A) * 0.8 else None
        if fd is not None: g = np.log(z[-1] / z[0]) - np.log(fd[-1] / fd[0])
        else: e = np.linalg.norm(A[-1, 2:5] - A[0, 2:5]); dist = np.median(F[:, 2]) if F is not None else 5.0; g = np.log(z[-1] / z[0]) + e / dist * (1 if z[-1] >= z[0] else -1)
        P.append(100 * g / s['dur']); W.append((abs(100 * g / s['dur']), d['film'], s['name'], round(s['t0'], 1), round(100 * g / s['dur'], 2), round(s['dur'], 1)))
P = np.array(P); print(sys.argv[1], sys.argv[2], len(P), 'shots: size of the push median %.2f, quarter over %.2f, tenth over %.2f %%/s; still (under 0.3) %.0f %%, in %.0f %%, out %.0f %%' % (*np.percentile(np.abs(P), (50, 75, 90)), 100 * np.mean(np.abs(P) < 0.3), 100 * np.mean(P >= 0.3), 100 * np.mean(P <= -0.3)))
if len(sys.argv) > 3: [print(w[1:]) for w in sorted(W, reverse=True)[:int(sys.argv[3])]]
