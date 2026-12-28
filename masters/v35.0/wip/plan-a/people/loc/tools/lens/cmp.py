# cmp.py <label=npz,npz,...> ... : the lens of one film against another's, in the same numbers
import sys, numpy as np; from lens import shots
def tab(lbl, fs):
    A = [q for p in fs for q in shots(p)]; D = np.array([q['dur'] for q in A if not q['ends']]); H = [q for q in A if 'hand' in q and q['go'][1] < 0.20]; lk = [q for q in H if q['speed'][0] < 0.03 and q['speed'][1] < 0.03]
    print('== %s: %d shots, %.0f s; length median %.1f s, quarter under %.1f, quarter over %.1f, tenth over %.1f, longest %.1f' % (lbl, len(D), D.sum(), *np.percentile(D, (50, 25, 75, 90)), D.max()))
    for nm, Q in (('all read', H), ('standing (under 3 % of the height a second)', lk), ('standing, a face over 12 % of the height wide', [q for q in lk if q['face'] > 0.12])):
        if not Q: continue
        B = {k: np.array([q['band'][k] for q in Q]) for k in ('x', 'y', 'roll', 'scale')}; print('  %s: %d' % (nm, len(Q)))
        for k in ('x', 'y', 'roll', 'scale'): f = np.degrees(1) if k == 'roll' else 100; print('    %-5s bands 0.1-0.35-0.8-1.6-3.2-7 Hz: median %s   quarter over %s' % (k, np.round(np.median(B[k], 0) * f, 3), np.round(np.percentile(B[k], 75, axis=0) * f, 3)))
        print('    slow part, %% of the height a second: aside %.2f (quarter over %.2f), up %.2f (%.2f); push %% a second: median %.2f, size of it %.2f, quarter over %.2f; pushes in %.0f %%, out %.0f %%, still %.0f %%' % (*np.percentile([q['speed'][0] * 100 for q in Q], (50, 75)), *np.percentile([q['speed'][1] * 100 for q in Q], (50, 75)), np.median([q['push'] for q in Q]) * 100, np.median(np.abs([q['push'] for q in Q])) * 100, np.percentile(np.abs([q['push'] for q in Q]), 75) * 100, 100 * np.mean([q['push'] > 0.003 for q in Q]), 100 * np.mean([q['push'] < -0.003 for q in Q]), 100 * np.mean([abs(q['push']) <= 0.003 for q in Q])))
    s = np.array([q['soft'] for q in A if np.isfinite(q['soft']) and q['face'] > 0.12]); print('  faces: width %% of the height, quarters %s; sharpness of the face against its room, quarters %s (%d)' % (np.round(100 * np.percentile([q['face'] for q in A if q['face'] > 0], (25, 50, 75)), 0), np.round(np.percentile(s, (25, 50, 75)), 2) if len(s) else '-', len(s)))
if __name__ == '__main__':
    for a in sys.argv[1:]: l, f = a.split('='); import glob; tab(l, [p for g in f.split(',') for p in sorted(glob.glob(g))])
