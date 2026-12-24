import numpy as np, ictdraw as D, solve as S, feats as FT, cal
E = D.EXPN; rows = []
for p in (0, 1):
    z = np.load(f'sweep{p}.npz'); x = z['x'][:, :, :2].copy(); x[:, :, 1] *= -1; b = z['b']; T = z['T']; lab = [str(l) for l in z['lab']]; names = [str(n) for n in z['names']]
    # rest: offset so that the resting picture is all zero
    base = S.L0.copy(); d = np.zeros((478, 3))
    for _ in range(4):
        R, s, t = S.pose(base + d, x[0], cal.wr); q = (x[0] - t) / s - (base @ R.T)[:, :2]; d = np.c_[q, np.zeros(478)] @ R
    base = base + d; mp = FT.mpmap(b, names); mp0 = mp[0]
    for k in range(1, len(x)):
        w = np.zeros(53); R = None
        for _ in range(4): R, s, t = S.pose(base + np.tensordot(w, S.LE, 1), x[k], cal.wr, R); w = S.expr(x[k], R, s, t, base, w)
        on = np.where(T[k] > 0)[0]; lv = T[k][on].max(); m = (mp[k] - mp0); g = m[on].mean(); off = np.delete(np.arange(53), on); c = off[np.argmax(np.abs(m[off]))]; g2 = w[on].mean(); c2 = off[np.argmax(w[off])]
        if lv == 1.0: half = rows[-1] if rows else None
        rows.append((lab[k], lv, g, E[c], m[c], g2, E[c2], w[c2]))
print('%-18s %-28s %-34s | %-26s %-30s' % ('shape worn', "tracker's own value .5 / 1", 'its largest wrong value', 'my solve .5 / 1', 'its largest wrong value'))
D2 = {}
for r in rows: D2.setdefault(r[0].split()[0], {})[r[1]] = r
good = []
for n, q in sorted(D2.items(), key=lambda kv: -kv[1][1.0][2]):
    a, b = q[.5], q[1.0]; print('%-18s %5.2f / %5.2f                %-16s %+.2f              | %5.2f / %5.2f              %-16s %+.2f' % (n, a[2], b[2], b[3], b[4], a[5], b[5], b[6], b[7])); good.append((b[2], b[5]))
g = np.array(good); print('shapes worn', len(g), "| tracker's own value over 0.5 at full:", int((g[:, 0] > .5).sum()), 'under 0.1:', int((g[:, 0] < .1).sum()), '| my solve over 0.5:', int((g[:, 1] > .5).sum()), 'under 0.1:', int((g[:, 1] < .1).sum()))
