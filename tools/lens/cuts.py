# cuts.py <track folder> [<npz>:<vad npy> ...] : where a cut lands against the lines: theirs by the ear (Silero's detector), ours by the clocks
import numpy as np, json, os, sys
import shots as SH; from shots import load, shots, LN
SH.D = sys.argv[1]
def segs(P, on=0.5, gap=0.35, least=0.25):
    s = []; a = None; t = np.arange(len(P)) * 0.032
    for i, p in enumerate(P):
        if p > on and a is None: a = t[i]
        if p <= on - 0.15 and a is not None: s.append([a, t[i]]); a = None
    if a is not None: s.append([a, t[-1]])
    m = []
    for q in s:
        if m and q[0] - m[-1][1] < gap: m[-1][1] = q[1]
        else: m.append(q)
    return [q for q in m if q[1] - q[0] >= least]
def rep(lbl, C, S):
    S = np.array(S); on, off = S[:, 0], S[:, 1]; ins = []; d = []; e = []
    for c in C:
        k = np.flatnonzero((on < c) & (off > c)); ins.append(len(k) > 0)
        if len(k): j = k[-1]; d.append(c - on[j]); e.append(off[j] - c)
        else: d.append(np.nan); e.append(np.nan)
    ins = np.array(ins); d, e = np.array(d), np.array(e); near = np.array([on[np.argmin(np.abs(on - c))] - c for c in C]); noff = np.array([c - off[off <= c].max() if (off <= c).any() else 99 for c in C]); nxt = np.array([on[on >= c].min() - c if (on >= c).any() else 99 for c in C]); sil = ~ins
    print('%s: %d cuts, %d lines; while somebody speaks %.0f %% (of those, into the line: quarters %s s, before its end %s s)' % (lbl, len(C), len(S), 100 * ins.mean(), np.round(np.nanpercentile(d, (25, 50, 75)), 2), np.round(np.nanpercentile(e, (25, 50, 75)), 2)))
    q = sil & (nxt < 3); print('   in a silence %.0f %%: the next line comes after: quarters %s s (n %d); the last line ended before: %s s' % (100 * sil.mean(), np.round(np.percentile(nxt[q], (25, 50, 75)), 2) if q.sum() else '-', q.sum(), np.round(np.percentile(noff[sil & (noff < 5)], (25, 50, 75)), 2) if (sil & (noff < 5)).sum() else '-'))
    b = (near > -0.6) & (near < 0.6); print('   cuts within 0.6 s of a line\'s start: %.0f %%; spread of (line start less cut): %s; share in the one tenth of a second most used: %.0f %%' % (100 * b.mean(), np.round(np.percentile(near[b], (10, 25, 50, 75, 90)), 2) if b.sum() else '-', 100 * np.histogram(near[b], bins=np.arange(-0.6, 0.61, 0.1))[0].max() / max(1, b.sum())))
TC, TS = [], []; o = 0
for a in sys.argv[2:]:                                                      # another's film: <npz of cam.py>:<npy of vad.py>
    z, v = a.split(':'); d = np.load(z); c = np.flatnonzero(d['R'][:, 0] > 0) / 30.0; s = segs(np.load(v)[0]); TC += [x + o for x in c]; TS += [[a + o, b + o] for a, b in s]; o += 1000
if TC: rep('theirs', np.array(TC), TS)
OC, OS = [], []; o = 0; D = SH.D
for f in sorted(os.listdir(D)):
    if not f.endswith('.phone.json') or f.split('.')[0] in ('mirrorHeld', 'glimpse1', 'glimpse2', 'glimpse3'): continue
    d = load(f); sh = shots(d); OC += [s['t0'] + o for s in sh[1:]]; OS += sorted([[d['T'][k] + o, d['T'][k] + LN[k].get('secs', 2) + o] for k in d['T'] if k in LN]); o += 1000
rep('ours', np.array(OC), OS)
