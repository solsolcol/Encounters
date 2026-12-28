# judge2.py <seed> <out dir> <pieces dir>  <ch-screen>:<film>:<from s in the piece's film>:<piece start> ...: for a judge who does not know which is new: eight pictures a second and a half apart of each of two builds (X.jpg, Y.jpg), and the drift of both over the same twelve seconds (drift.jpg: one narrow column of the picture for every frame, X above, Y below)
import sys, os, json, random, cv2, numpy as np
seed, out, pc = int(sys.argv[1]), sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True); R = random.Random(seed); K = {}
def read(f, a, n, st):      # n pictures from a, st apart; and every frame's middle column for n * st seconds
    c = cv2.VideoCapture(f); fps = c.get(5) or 30; P, L = [], []; i0 = int(round(a * fps)); c.set(1, i0); want = {i0 + int(round(k * st * fps)) for k in range(n)}
    for i in range(i0, i0 + int(n * st * fps)):
        ok, im = c.read()
        if not ok: break
        h, w = im.shape[:2]; im = im[int(h * .11):int(h * .89)]
        if i in want: P.append(im)
        L.append(im[:, w // 2 - 3:w // 2 + 4])
    return P, np.hstack(L)
def bar(w, t): b = np.full((44, w, 3), 30, np.uint8); cv2.putText(b, t, (14, 31), 0, .9, (255, 255, 255), 2, cv2.LINE_AA); return b
for j, q in enumerate(sys.argv[4:], 1):
    cs, film, a, s0 = q.split(':'); a, s0 = float(a), float(s0); d = '%s/%02d' % (out, j); os.makedirs(d, exist_ok=True); o = ['after', 'before'] if R.random() < .5 else ['before', 'after']; S = {}; desk = cs.endswith('desk')
    for k in ('before', 'after'): S[k] = read('%s/%s/%s/%s-%g.mp4' % (pc, k, cs, film, s0), a - s0, 8, 1.5)
    if any(len(S[k][0]) < 8 for k in S): print('too short', q, [len(S[k][0]) for k in S]); continue
    n = min(S[k][1].shape[1] for k in S)
    for x, k in zip('XY', o):
        P = S[k][0]; c = 2 if desk else 4; w = 2400 // c; P = [cv2.resize(p, (w, int(w * p.shape[0] / p.shape[1])), interpolation=cv2.INTER_AREA) for p in P]; rows = [np.hstack(P[i:i + c]) for i in range(0, 8, c)]
        cv2.imwrite('%s/%s.jpg' % (d, x), np.vstack([bar(2400, '%02d   %s   eight pictures, 1.5 seconds apart, left to right, then the next row' % (j, x))] + rows), [1, 91])
    cv2.imwrite(d + '/drift.jpg', np.vstack([bar(n, '%02d   X' % j), S[o[0]][1][:, :n], bar(n, '%02d   Y' % j), S[o[1]][1][:, :n]]), [1, 91]); K['%02d' % j] = {'moment': q, 'X': o[0], 'Y': o[1]}; print('%02d' % j, q, n)
json.dump(K, open(out.rstrip('/') + '.key.json', 'w'), indent=1)
open(out + '/READ-ME.txt', 'w').write("""Each numbered folder is the same twelve seconds of one film in two versions, X and Y. You are not told which is which, nor what was changed.
  X.jpg, Y.jpg   eight pictures of each, a second and a half apart (left to right, then the next row)
  drift.jpg      how the picture MOVES over those twelve seconds, X above and Y below: one narrow upright column from the middle of the picture, taken from every single frame and laid side by side from left to right. Where neither the camera nor anything moves the lines run level; a camera that turns or walks makes long slopes;
                 a camera in somebody's hands makes small slow waves; a jolt is a step; a machine is a ruler-straight line
Read every picture at full size.
""")
