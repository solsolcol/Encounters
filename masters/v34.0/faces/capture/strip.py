# strip.py <solve.npz> <index> <track.npz> <video> <out.png> <n frames> [from] [to]: the real face over the drawn one, frame by frame. Row 1 the video; row 2 the ICT face from my solve; row 3 the ICT face from the tracker's own 52 values
import sys, numpy as np, cv2, ictdraw as D
sv, i, tr, vid, out, n = np.load(sys.argv[1]), int(sys.argv[2]), np.load(sys.argv[3]), sys.argv[4], sys.argv[5], int(sys.argv[6]); a = float(sys.argv[7]) if len(sys.argv) > 7 else None; b = float(sys.argv[8]) if len(sys.argv) > 8 else None
gam = float(sys.argv[9]) if len(sys.argv) > 9 else 1.0
w, R, t = sv[f'w{i}'], sv[f'R{i}'], sv[f't{i}']; x = tr['x']; names = [str(q) for q in tr['names']]; bs = tr['b']; fps = float(tr['fps'])
def mp2ict(v):
    o = np.zeros(53)
    for k, nm in enumerate(names):
        if nm == '_neutral': continue
        if nm in ('browInnerUp', 'cheekPuff'): o[D.EXPN.index(nm + '_L')] = o[D.EXPN.index(nm + '_R')] = v[k]; continue
        m = nm[:-4] + '_L' if nm.endswith('Left') and nm not in ('jawLeft', 'mouthLeft') else nm[:-5] + '_R' if nm.endswith('Right') and nm not in ('jawRight', 'mouthRight') else nm
        if m in D.EXPN: o[D.EXPN.index(m)] = v[k]
    return o
ok = np.where(~np.isnan(w[:, 0]) & (t >= (a if a is not None else -1)) & (t <= (b if b is not None else 1e9)))[0]; K = ok[np.linspace(0, len(ok) - 1, n).round().astype(int)]
c = cv2.VideoCapture(vid); fr = {}; m = 0; want = {int(round(t[k] * fps)): k for k in K}
while True:
    g, f = c.read()
    if not g: break
    if m in want: fr[want[m]] = f
    m += 1
H, Wd = 560, 470; rows = [[], [], []]
for k in K:
    p = x[k][:468, :2]; cx, cy = (p.min(0) + p.max(0)) / 2; h = (p[:, 1].max() - p[:, 1].min()) * 1.45; s = H / h; M = np.array([[s, 0, Wd / 2 - cx * s], [0, s, H / 2 - (cy - 0.02 * h) * s]]); g = cv2.warpAffine(fr[k], M, (Wd, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    if gam != 1.0: g = np.clip(255 * (g / 255.0) ** gam, 0, 255).astype(np.uint8)
    cv2.putText(g, '%.2f s' % t[k], (10, 28), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 255, 255), 2, cv2.LINE_AA); rows[0].append(g)
    for r, ww in ((1, w[k]), (2, mp2ict(bs[k]))): rows[r].append(cv2.cvtColor(D.draw(D.verts(ww), Wd, H, R=R[k], s=H / 25.0, c=np.array([0, -2.2, 0])), cv2.COLOR_RGB2BGR))
cv2.imwrite(out, np.vstack([np.hstack(r) for r in rows])); print(out, 'frames', [round(float(t[k]), 2) for k in K])
