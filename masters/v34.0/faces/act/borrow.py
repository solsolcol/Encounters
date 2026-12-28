#!/usr/bin/env python3
"""borrow.py <chapter> <out.json> [lines=open|all|k1,k2,...] · A REAL PERSON'S PERFORMANCE UNDER AN OLDER CHAPTER'S LINES (28 Dec 2026, Chad's R302: "bad facial animations": of the tree chapter's 193 lines not one had a performance under it,
   only lips that move in a still face). The finale's 131 lines each carry one unbroken stretch of one filmed person (act3.py: brows, lids, cheeks, nose, mouth's corners, blinks and the small turn of the head together), laid on the rhythm of that line's own voice.
   So a line of an older chapter is given the performance of the finale's line whose VOICE goes most like it: loudness and pauses, and where the stressed words fall, laid one on the other by time warping (never slower than half nor faster than twice, made smooth), among lines
   that FEEL alike by their notes. The stretch goes on that path, so a brow that rose on their stressed word rises on ours. Nothing is fetched and nothing is made up; the recordings are BEAT's (Liu and others 2022, Apache-2.0, credited in the game).
   What comes out is data/<chapter>-acts.json (chapter.sh lays it in by pack3.mjs): `a` who speaks, `h` who listens and is seen (HEAR below, or <chapter>-hear.json beside the notes)."""
import sys, os, re, json, gzip, subprocess, numpy as np
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../..')); F = R + '/masters/v34.0/faces'; K, OUT = sys.argv[1:3]; WANT = next((a[6:] for a in sys.argv if a.startswith('lines=')), 'all'); HZ = 30
gz = lambda p: json.load(gzip.open(p)); ACTS = gz(F + '/data/e5c5-acts.json.gz'); RF = gz(F + '/data/e5c5-rows.json.gz'); RO = gz(F + '/data/%s-rows.json.gz' % K); S = F + '/data/e5c5-since.json.gz'
if os.path.exists(S):
    for n, L in gz(S).items():
        if n == 'acts': ACTS.update(L)
        if n == 'rows': RF.update(L)
def notes(k):
    o, now, film = {}, None, ''; films = {}
    for l in open(F + '/notes/%s.txt' % k, encoding='utf-8'):
        m = re.match(r'## (\w+)', l)
        if m: film = m[1]
        m = re.match(r'# (\w+) \| ([^|]+)', l)
        if m: now = m[1]; o[now] = (m[2].strip(), []); films.setdefault(film, []).append(now)
        m = re.match(r'Feels: (.*)', l)
        if m and now: o[now] = (o[now][0], [(q.split(',')[0].strip(), (q.split(',') + [''])[1].strip(' .')) for q in m[1].rstrip('.').split(';')])
    return o, films
NF, _ = notes('e5c5'); NO, FILMS = notes(K)
GROUP = {**{w: 'glad' for w in ('amused', 'polite', 'relieved', 'glad', 'proud')}, **{w: 'low' for w in ('concerned', 'ashamed', 'hurt', 'near tears', 'sorry')}, **{w: 'fear' for w in ('uneasy', 'frightened', 'terrified', 'sick')}, **{w: 'still' for w in ('calm', 'pensive', 'tired', 'reverent', 'taken', 'possessed')}, **{w: 'doubt' for w in ('doubtful', 'puzzled', 'disbelieving', 'surprised')}, **{w: 'hard' for w in ('angry', 'stern', 'firm')}}
def far(a, b):      # how unlike two notes feel: 0 the same word, 1 nothing alike
    if not a or not b: return 0.4
    A, B = [x for x, _ in a], [x for x, _ in b]
    if A[0] == B[0]: return 0.0
    if set(A) & set(B): return 0.15
    return 0.3 if GROUP.get(A[0]) == GROUP.get(B[0]) else 0.45 if {GROUP.get(A[0]), GROUP.get(B[0])} <= {'glad', 'still', 'doubt'} else 0.6 if {GROUP.get(A[0]), GROUP.get(B[0])} <= {'low', 'fear', 'still', 'doubt', 'hard'} else 1.0
FUNC = set("a an the and or but if so of to in on at it its it's is was were be been am are i i'm you your me my he she him her his we us our they them their this that there then than as for with from by do did does done have has had not no can could would should will just only lah ah".split())
def feats(k, rows):
    f = next((q for q in (R + '/assets/audio-opus/%s.ogg' % k, R + '/assets/audio/%s.mp3' % k) if os.path.exists(q)), None)
    if not f: return None
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); h = 16000 // HZ; n = len(x) // h
    if n < 12: return None
    e = 20 * np.log10(np.maximum(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)), 1e-5)); e = np.clip(e - np.percentile(e, 95), -32, 3); g = np.array([.06, .24, .4, .24, .06]); e = np.convolve(np.pad(e, 2, mode='edge'), g, 'valid') / 12
    P = np.zeros(n); say = (rows.get(k) or {}).get('say') or {}; t = (np.arange(n) + 0.5) / HZ
    for p in say.get('p', []):
        if p.get('stress') == 1: P = np.maximum(P, (0.45 if p['word'] in FUNC else 1.0) * np.exp(-0.5 * ((t - p['t'] - 0.05) / 0.075) ** 2))
    return np.stack([e, 1.6 * P, 1.2 * (e < -1.7)], 1)
def warp(a, b):      # a: ours, b: theirs: for each of our frames, theirs; and the cost a frame
    n, m = len(a), len(b); D = np.sqrt(((a[:, None] - b[None]) ** 2).sum(2)); C = np.full((n + 1, m + 1), 1e9); C[0, 0] = 0; B = np.zeros((n + 1, m + 1), np.int8)
    for i in range(1, n + 1):
        d = D[i - 1]; r = C[i]; p1 = C[i - 1]; p2 = C[i - 2] if i > 1 else None
        for j in range(max(1, int(i * m / n) - 26), min(m, int(i * m / n) + 26) + 1):
            c, w = p1[j - 1] + d[j - 1], 0
            if j > 1 and p1[j - 2] + 1.5 * d[j - 1] < c: c, w = p1[j - 2] + 1.5 * d[j - 1], 1
            if i > 1 and p2[j - 1] + 0.75 * (d[j - 1] + D[i - 2, j - 1]) < c: c, w = p2[j - 1] + 0.75 * (d[j - 1] + D[i - 2, j - 1]), 2
            r[j] = c; B[i, j] = w
    if C[n, m] > 1e8: return None, 9.9
    i, j, q = n, m, np.full(n, np.nan)
    while i > 0 and j > 0:
        q[i - 1] = j - 1; w = B[i, j]
        if w == 2: q[i - 2] = j - 1; i -= 2; j -= 1
        else: i -= 1; j -= 2 if w == 1 else 1
    k = np.flatnonzero(~np.isnan(q)); q = np.interp(np.arange(n), k, q[k]); g = np.exp(-0.5 * (np.arange(-7, 8) / 3.2) ** 2); g /= g.sum(); lin = np.linspace(q[0], q[-1], n); q = lin + np.convolve(np.pad(q - lin, 7), g, 'valid'); return np.maximum.accumulate(q), float(C[n, m] / n)
FE = {}
def theirs(k):
    if k not in FE: FE[k] = feats(k, RF)
    return FE[k]
SEX = {'ch': 'w', 'zv': 'm', 'ck': 'm'}; WHO = json.load(open(F + '/chapters/%s.json' % K))['heads']; OF = {h['lines']: w for w, h in WHO.items()}; WOMEN = {'lily', 'rose', 'meiling', 'mala', 'grace', 'pim', 'cheryl', 'amma'}
def lay(A, q, n, m, tail=1.3, speed=None):      # a stretch of theirs on our clock: before the line as it was, in it along the path, after it as it was
    pre = A['pre']; V, H = np.array(A['v'], float), np.array(A['head'], float); N = int(round((pre + n / HZ + tail) * HZ)); t = np.arange(N) / HZ - pre; f = np.where(t < 0, t, np.where(t >= n / HZ, m / HZ + (t - n / HZ), np.interp(t * HZ, np.arange(n), q) / HZ)); at = np.clip((f + pre) * HZ, 0, len(V) - 1); i = np.floor(at).astype(int); k = (at - i)[:, None]; j = np.minimum(i + 1, len(V) - 1)
    bl = [round(float(np.interp(b, f, t)), 3) for b in A['blink'] if f[0] < b < f[-1]]; return dict(pre=pre, rate=HZ, v=np.round(V[i] * (1 - k) + V[j] * k, 4).tolist(), head=np.round(H[i] * (1 - k) + H[j] * k, 2).tolist(), blink=bl, look=[])
GAIN = {'desmond': 0.6, 'lily': 0.75, 'pho': 0.6, 'darren': 0.88}; MUTE = {'mala', 'ravi'}      # (whose own brows already stand worried: less of theirs on top; and two faces with no mouth of their own to move)
lines = [k for k in RO if k in NO] if WANT == 'all' else FILMS[WANT] if WANT in FILMS else WANT.split(','); used, res = {}, {}
for n_, k in enumerate(lines):
    a = feats(k, RO); w = OF.get(k[:2]) or (k[:2] == 'zv' and 'zavier'); 
    if a is None: print(k, 'no sound'); continue
    best = []
    for f, q in ACTS.items():
        if not q.get('a'): continue
        b = theirs(f)
        if b is None or not 0.62 < len(b) / len(a) < 1.6: continue
        d = far(NO.get(k, ('', []))[1], NF.get(f, ('', []))[1]); s = (0 if f[:2] == 'zv' else 0.6) if w == 'zavier' else 0.12 if (w in WOMEN) != (SEX[f[:2]] == 'w') else 0;      # (Master Zavier's are his own performer's: R184)
        best.append((d + s + 0.22 * abs(np.log(len(b) / len(a))) + 0.35 * used.get(f, 0), f))
    best = sorted(best)[:9]; got = []
    for p, f in best: q, c = warp(a, theirs(f)); got.append((c + 1.1 * p, c, f, q))
    if not got: print(k, 'nothing near its length'); continue
    c1, c, f, q = min(got, key=lambda r: r[0]); used[f] = used.get(f, 0) + 1; res[k] = dict(a=lay(ACTS[f]['a'], q, len(a), len(theirs(f)))); u = np.array(res[k]['a']['v']); u[:, :13] *= GAIN.get(w, 1); res[k]['a']['v'] = np.round(u, 4).tolist(); print(k.ljust(9), (w or '?').ljust(8), '<-', f.ljust(9), 'voice %.2f' % c, '|', ', '.join(x for x, _ in NO.get(k, ('', []))[1]), '<-', ', '.join(x for x, _ in NF.get(f, ('', []))[1]), '| %.1f s of %.1f' % (len(theirs(f)) / HZ, len(a) / HZ))
    res[k]['_dur'] = len(a) / HZ
PL = 'browInnerUp browDownLeft browDownRight browOuterUpLeft browOuterUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight cheekSquintLeft cheekSquintRight noseSneerLeft noseSneerRight'.split(); CALM = np.array([0.55 if i < len(PL) and PL[i].startswith(('browDown', 'noseSneer', 'eyeSquint')) else 0.85 for i in range(29)])      # (whoever only listens knits no brow as hard as whoever speaks: Mei Ling looked angry at a rule she agrees with)
# WHO LISTENS AND IS SEEN: a stretch of somebody's own silence at least as long, none beside the same one
HF = F + '/notes/%s-hear.json' % K; HEAR = json.load(open(HF)) if os.path.exists(HF) else {}; POOL = [(len(h['v']) / HZ - h['pre'], f, w, h) for f, q in ACTS.items() for w, h in (q.get('h') or {}).items()]; n_h, taken = 0, {}
for k in lines:
    if k not in res: continue
    d = res[k].pop('_dur'); feel = NO.get(k, ('', []))[1]
    for who in HEAR.get(k, []):
        C = sorted((0.05 * (L - d - 1.0) + 0.9 * taken.get((f, w), 0) + 0.5 * far(feel, NF.get(f, ('', []))[1]) + (0.1 if (who in WOMEN) != (w == 'cheryl') else 0), i) for i, (L, f, w, h) in enumerate(POOL) if L > d + 0.5)
        if not C: continue
        L, f, w, h = POOL[C[0][1]]; taken[(f, w)] = taken.get((f, w), 0) + 1; n = int(d * HZ); H_ = lay(h, np.arange(n, dtype=float), n, n); H_['v'] = np.round(np.array(H_['v']) * CALM * np.array([0 if who in MUTE and i > 8 else 1 for i in range(29)]), 4).tolist(); res[k].setdefault('h', {})[who] = H_; n_h += 1
json.dump(res, open(OUT, 'w')); print(len(res), 'lines said,', n_h, 'listened to')
