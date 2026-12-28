# tools/face/headsheet.py <head .glb> <the body it was made from, plain .glb> <out .jpg> [name] · A FINISHED HEAD AT A GLANCE, DRAWN HERE WITHOUT A BROWSER (FACES, 28 Dec 2026): the person as delivered beside the new one at rest, then the lids, the looks, the mouth's shapes and the brows, sixteen pictures each 560 points wide. Read full size before a head goes anywhere
import sys, os, numpy as np, cv2; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rv')); from rv import Head, see
G, B, OUT = sys.argv[1:4]; N = sys.argv[4] if len(sys.argv) > 4 else ''; h = Head(G)
class Plain(Head):
    def __init__(s, f, like):
        import json, subprocess; from rv import D, H_; k = D + 'd/' + os.path.basename(f)[:-4] + '-%d' % int(os.path.getmtime(f)); subprocess.run(['node', H_ + '/dump.mjs', f, k], check=True, stdout=subprocess.DEVNULL); s.P = {}; r = lambda i, e, t, c: np.fromfile(k + '/%d.%s' % (i, e), t).reshape(-1, c)
        for l in json.load(open(k + '/list.json')):
            i = l['id']; q = dict(l); q['pos'] = r(i, 'pos', np.float32, 3); q['idx'] = r(i, 'idx', np.uint32, 3).astype(np.int32); q['uv'] = r(i, 'uv', np.float32, 2); q['nor'] = q['uv1'] = q['col'] = q['tg'] = None; q['im'] = cv2.imdecode(np.fromfile(k + '/img%d' % l['img'], np.uint8), cv2.IMREAD_UNCHANGED) if l['img'] is not None else None; s.P[str(i)] = q
        s.c, s.mm, s.eyes = like.c, like.mm, like.eyes
b = Plain(B, h); at = h.c + np.array([0, 26 / h.mm, 0]); KW = dict(half=(46, 62), k=6.1, at=at, lit=not os.environ.get('FLATPAINT'))
def cell(o, w, yaw, t, **k):
    p = see(o, w, yaw, **{**KW, **k}); return cv2.putText(p.copy(), t, (10, 28), 0, .75, (0, 255, 255), 2)
C = [cell(b, {}, 0, N + ' as delivered'), cell(h, {}, 0, 'at rest'), cell(h, {'eyeBlink': 1}, 0, 'shut'), cell(h, {'eyeBlink': .5}, 0, 'half shut'),
     cell(h, {'lookX': .7}, 0, 'look x .7'), cell(h, {'lookX': -.7, 'lookY': -.5}, 0, 'look x -.7 y -.5'), cell(h, {'jawOpen': .22, 'mouthStretch': .2}, 0, 'talk .22'), cell(h, {'jawOpen': .5}, 0, 'jaw .5'),
     cell(h, {'mouthPucker': .7, 'mouthFunnel': .25, 'jawOpen': .08}, 0, 'oo'), cell(h, {'mouthPress': .6, 'mouthRollLower': .3, 'mouthRollUpper': .3}, 0, 'm b p'), cell(h, {'mouthSmile': .3}, 0, 'smile .3'), cell(h, {'browInnerUp': .6, 'browOuterUp': .3}, 0, 'brows up'),
     cell(h, {'browDown': .5}, 0, 'brows down .5'), cell(b, {}, 45, 'as delivered, 45'), cell(h, {}, 45, 'at rest, 45'), cell(h, {'jawOpen': .35, 'mouthFunnel': .2}, 45, 'talk .35, 45')]
cv2.imwrite(OUT, np.vstack([np.hstack(C[i:i + 4]) for i in range(0, 16, 4)]), [cv2.IMWRITE_JPEG_QUALITY, 88]); print('pieces', list(h.P), 'mm', round(h.mm, 2))
r = np.abs(cell(b, {}, 0, '').astype(int) - cell(h, {}, 0, '').astype(int)).max(2); print('at rest, points that differ by more than 24 of 255: %.2f in a hundred' % (100 * (r > 24).mean()))
