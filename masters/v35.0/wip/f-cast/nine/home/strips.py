# strips.py <today's films> <new films> <who-phone.json> <who-desk.json> <near old> <near new> <out folder> <seed> : the judge's folder. Each of the nine speaking once and listening once in the opening, phone and desktop: six moments over three seconds, cut round the head at the
#   film's own pixels, today and new at the same moments; and each near, at rest, from in front and from aside. Two pictures a pair, X and Y by lot; the key one folder up
import json, os, random, subprocess, sys, cv2, numpy as np
A, B, WP, WD, NO, NN, OUT, SEED = sys.argv[1:9]; R = random.Random(int(SEED)); NINE = 'ryan lily rose benny jason meiling desmond mala ravi'.split(); CODE = dict(ry='ryan', js='jason', ly='lily', ds='desmond', bn='benny', rs='rose', ml='meiling'); os.makedirs(OUT, exist_ok=True)
SIZE = dict(phone=(780, 1688), desk=(1280, 720)); jobs = []
for scr, f in (('phone', WP), ('desk', WD)):
    W, H = SIZE[scr]; Q = json.load(open(f)); T = np.array([q[0] for q in Q]); step = T[1] - T[0]
    for n in NINE:
        for role in ('speaks', 'listens'):
            best = None
            for i, q in enumerate(Q):
                j = int(round(i + 2.5 / step))
                if j >= len(Q): break
                win = Q[i:j + 1]; P = [w[1].get(n) for w in win]
                if any(p is None for p in P): continue
                p = np.array([x[:4] for x in P], float); hp = p[:, 2] * H; m = 0.9 * hp.max() / np.array([W, H])
                if (p[:, 0] < m[0]).any() or (p[:, 0] > 1 - m[0]).any() or (p[:, 1] < m[1]).any() or (p[:, 1] > 1 - m[1]).any(): continue
                say = [CODE.get((w[1].get('say') or '')[:2]) for w in win]; mine = np.mean([s == n for s in say]); other = np.mean([s is not None and s != n for s in say])
                if role == 'speaks' and mine < 0.55 or role == 'listens' and (mine > 0 or other < 0.6): continue
                turn = p[:, 3].mean()
                if turn > 80: continue
                score = hp.mean() * (1.35 - turn / 90) * (mine if role == 'speaks' else 1)
                if best is None or score > best[0]: best = (score, i, hp.mean(), turn, p[:, 0].mean(), p[:, 1].mean(), win[len(win) // 2][1].get('say'))
            if best is None: print(scr, n, role, 'NO MOMENT'); continue
            s, i, hp, turn, x, y, say = best; jobs.append(dict(scr=scr, who=n, role=role, t=float(T[i]), head=round(hp), turn=round(turn), x=x, y=y, say=say)); print(scr, n, role, '%.1f s' % T[i], 'head', round(hp), 'px, turned', round(turn), say)
def frames(film, js, ts):
    J = json.load(open(js)); at = np.array(J['at']); out = []
    for t in ts: k = int(np.argmin(np.abs(at - t))); r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '%.4f' % (k / J['fps'] + 0.001), '-i', film, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True).stdout; out.append(cv2.imdecode(np.frombuffer(r, np.uint8), 1))
    return out
P = []
for q in jobs:
    ts = [q['t'] + 0.5 * k for k in range(6)]; W, H = SIZE[q['scr']]; w = int(max(210, 2.5 * q['head'])); h = int(w * 1.15); x0 = int(np.clip(q['x'] * W - w / 2, 0, W - w)); y0 = int(np.clip(q['y'] * H - h * 0.47, 0, max(0, H - h)))
    S = []
    for F in (A, B): S.append(np.hstack([np.pad(m[y0:y0 + h, x0:x0 + w], ((0, 0), (0, 6), (0, 0)), constant_values=255) for m in frames('%s/intro-%s.mp4' % (F, q['scr']), '%s/intro-%s.json' % (F, q['scr']), ts)]))
    P.append((dict(q, kind='strip'), S[0], S[1]))
def near(d, k, n):
    a = [cv2.imread('%s/%s-%s-%s.jpg' % (d, n, k, s)) for s in ('rest', 'restq')]; return np.hstack([m[int(m.shape[0] * .5) - 470:int(m.shape[0] * .5) + 430] for m in a])
for n in NINE: P.append((dict(kind='near', who=n), near(NO, 'old', n), near(NN, 'new', n)))
R.shuffle(P); key = {}
for i, (q, a, b) in enumerate(P):
    s = R.random() < 0.5; k = '%02d' % (i + 1); cv2.imwrite('%s/%s-X.jpg' % (OUT, k), b if s else a, [1, 93]); cv2.imwrite('%s/%s-Y.jpg' % (OUT, k), a if s else b, [1, 93]); key[k] = dict(q, new='X' if s else 'Y')
json.dump(key, open(OUT.rstrip('/') + '.key.json', 'w'), indent=1); print(len(P), 'pairs')
