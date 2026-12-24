# feats.py: plain measures of a face from the 478 points (2D, in the head's own frame, in shares of the eyes' distance), and the same measures on the driven ICT face, so gain, lag, jitter and loss can be read off
import numpy as np, ictdraw as D, solve as S
def F(P):   # P: (...,478,2) y up, unrotated. returns dict of series
    U = np.linalg.norm(P[..., 263, :] - P[..., 33, :], axis=-1); y = lambda i: P[..., i, 1]; d = lambda a, b: np.linalg.norm(P[..., a, :] - P[..., b, :], axis=-1) / U
    eyeR = (d(159, 145) + d(158, 153) + d(160, 144)) / 3; eyeL = (d(386, 374) + d(385, 380) + d(387, 373)) / 3
    inn = ((y(55) + y(107) + y(285) + y(336)) / 4 - (y(133) + y(362)) / 2) / U; out = ((y(70) + y(46) + y(300) + y(276)) / 4 - (y(33) + y(263)) / 2) / U
    # how low the iris stands between the lids: 0 at the upper lid, 1 at the lower (white shows over it as this grows)
    irisLow = (((y(159) - y(468)) / np.maximum(1e-6, y(159) - y(145))) + ((y(386) - y(473)) / np.maximum(1e-6, y(386) - y(374)))) / 2
    return dict(irisLow=irisLow, eyeOpen=(eyeR + eyeL) / 2, browInner=inn, browOuter=out, browGap=d(55, 285), mouthOpen=d(13, 14), mouthWide=d(61, 291), corners=((y(61) + y(291)) / 2 - (y(0) + y(17)) / 2) / U, upperLip=(y(0) - y(2)) / U, jaw=(y(152) - y(1)) / U)
def head(x, R, st):   # tracked points taken back into the head's own frame (depth from the model is not needed for these small turns: the in-plane turn and the foreshortening are undone with the pose)
    out = np.full((len(x), 478, 2), np.nan)
    for k in range(len(x)):
        if np.isnan(st[k, 0]): continue
        q = (x[k] - st[k, 1:]) / st[k, 0]; M = R[k]; z = D3[:, 2]   # depth of the model's own points under this pose, to solve the 2x2
        A = M[:2, :2]; out[k] = np.linalg.solve(A, (q - np.outer(z, M[:2, 2])).T).T
    return out
D3 = S.L0
def model(w, base=None):
    b = S.L0 if base is None else base; return (b[None] + np.tensordot(np.nan_to_num(w), S.LE, 1))[:, :, :2]
def mpmap(b, names):
    o = np.zeros((len(b), 53)); E = D.EXPN
    for k, nm in enumerate(names):
        if nm == '_neutral': continue
        if nm in ('browInnerUp', 'cheekPuff'): o[:, E.index(nm + '_L')] = o[:, E.index(nm + '_R')] = b[:, k]; continue
        m = nm[:-4] + '_L' if nm.endswith('Left') and nm not in ('jawLeft', 'mouthLeft') else nm[:-5] + '_R' if nm.endswith('Right') and nm not in ('jawRight', 'mouthRight') else nm
        if m in E: o[:, E.index(m)] = b[:, k]
    return o
if __name__ == '__main__':
    import sys
    for a in ('1052', '1063', '1091', '1001'):
        c = np.load(f'c-{a}.npz'); base = c['base']; fs = [str(f) for f in c['files']]; rest = None
        for i, f in enumerate(fs):
            z = np.load(f); x, ok = S.prep(z); D3 = base; H = head(x, c[f'R{i}'], c[f'st{i}']); r = F(H); m = F(model(c[f'w{i}'])); q = F(model(mpmap(z['b'], [str(n) for n in z['names']])))
            if i == 0: import cal; fr = cal.rest_frames(z); r0 = {k: np.nanmean(v[fr]) for k, v in r.items()}; m0 = F(model(np.zeros((1, 53)))); q0 = {k: np.nanmean(v[fr]) for k, v in q.items()}
            print(a, f[8:-4].ljust(10), ' '.join('%s %+.1f/%+.1f/%+.1f' % (k, 100 * np.nanpercentile(r[k] - r0[k], 90 if k != 'jaw' else 10), 100 * np.nanpercentile(m[k] - m0[k][0], 90 if k != 'jaw' else 10), 100 * np.nanpercentile(q[k] - q0[k], 90 if k != 'jaw' else 10)) for k in ('eyeOpen', 'browInner', 'browOuter', 'mouthOpen', 'mouthWide')))
    print('(each: the 90th percentile of the change from rest, in percent of the eyes\' distance: real points / my solve on the ICT face / the tracker\'s 52 on the ICT face)')
    e = np.zeros((1, 53)); m0 = F(model(e))
    for n in ('eyeWide_L', 'browInnerUp_L', 'browOuterUp_L', 'browDown_L'):
        e[:] = 0; e[0, D.EXPN.index(n)] = 1; e[0, D.EXPN.index(n[:-1] + 'R')] = 1; m = F(model(e)); print('ICT', n, 'both at 1:', {k: round(100 * float(m[k][0] - m0[k][0]), 1) for k in ('eyeOpen', 'browInner', 'browOuter', 'browGap')})
