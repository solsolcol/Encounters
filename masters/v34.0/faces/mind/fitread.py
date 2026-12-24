# FACERIG_DATA=<the head's rig data> READER=<folder of the reader's two files> fitread.py <who> <heads/<who>.json> [feeling,...] · EVERY FEELING MADE TO READ AS ITSELF ON THIS HEAD (R180, 24 Dec 2026). A feeling starts from its published muscle recipe (Ekman, Friesen & Hager, FACS and EMFACS prototypes), and each muscle's pull is moved,
# a step at a time, where a reader taught on photographs of people (readable.py) sees more of that feeling and less of the ones it is mistaken for; it is held near the recipe, inside each muscle's own bounds, and never by its number alone: every result is drawn and looked at.
import os, sys, json, time, numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.environ.get('RIG', HERE + '/../rig')); sys.path.insert(0, HERE)
from shapes import *; from headref_map import tokit; import readable as RD
who, OUT = sys.argv[1], sys.argv[2]; ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None; t0 = time.time(); r = Full(who); c = centre(r); print('loaded', round(time.time() - t0), 's', flush=True)
N = json.loads(__import__('subprocess').run(['node', '--input-type=module', '-e', 'import { NAMES } from "' + HERE + '/../../../../src/faces/mix.mjs"; console.log(JSON.stringify(NAMES))'], capture_output=True, text=True, check=True).stdout); I = {k: i for i, k in enumerate(N)}
AU = {1: 'browInnerUp', 2: 'browOuterUp', 4: 'browDown', 5: 'eyeWide', 6: 'cheekSquint', 7: 'eyeSquint', 9: 'noseSneer', 10: 'mouthUpperUp', 12: 'mouthSmile', 14: 'mouthDimple', 15: 'mouthFrown', 16: 'mouthLowerDown', 17: 'mouthShrugLower', 18: 'mouthPucker', 20: 'mouthStretch', 22: 'mouthFunnel', 24: 'mouthPress', 26: 'jawOpen', 28: 'mouthRollLower', 31: 'jawClench', 38: 'nostrilWide', 43: 'eyeBlink'}
def face(au):
    o = [0.0] * len(N)
    for a, v in au.items():
        a = int(a)
        if a == 25:
            for q in ('mouthLowerDownLeft', 'mouthLowerDownRight', 'mouthUpperUpLeft', 'mouthUpperUpRight'): o[I[q]] = max(o[I[q]], 0.28 * v)
            continue
        for q in N:
            if q in (AU[a], AU[a] + 'Left', AU[a] + 'Right'): o[I[q]] = min(1.0, max(o[I[q]], float(v)))
    return o
E = RD.E
#  recipe at a clear, strong moment; [low, high] a muscle may take where it is not simply 0 to 1; what the reader should see more of (+) and less of (-)
P = {
 'fear':      ({1: .9, 2: .6, 4: .55, 5: 1, 7: 0, 20: .7, 25: .6, 26: .3, 38: .5}, {4: [.25, .8], 26: [.1, .45], 20: [.3, .95], 7: [0, .3], 25: [.3, 1]}, {'fear': 1, 'surprise': .25, 'sad': -.6, 'happy': -1, 'contempt': -1, 'disgust': -.7, 'neutral': -.6}),
 'terror':    ({1: 1, 2: .8, 4: .5, 5: 1, 20: .85, 25: .8, 26: .65, 38: .8, 16: .4}, {4: [.2, .8], 26: [.45, .8], 20: [.5, 1], 16: [0, .7]}, {'fear': 1, 'surprise': .1, 'sad': -.8, 'happy': -1, 'contempt': -1, 'disgust': -.7, 'neutral': -.8}),
 'dread':     ({1: .7, 2: .3, 4: .45, 5: .7, 20: .4, 25: .4, 26: .12, 38: .3}, {26: [0, .22], 20: [.1, .6], 4: [.2, .7], 7: [0, .3]}, {'fear': 1, 'neutral': .1, 'surprise': .1, 'sad': -.45, 'happy': -1, 'contempt': -.8, 'disgust': -.6}),
 'concern':   ({1: .85, 4: .5, 7: .1, 15: .15, 25: .15, 5: .15}, {15: [0, .3], 4: [.3, .7], 7: [0, .35], 25: [0, .35], 5: [0, .4]}, {'sad': .7, 'fear': .4, 'neutral': .1, 'happy': -1, 'contempt': -1, 'disgust': -.8}),
 'grief':     ({1: 1, 4: .7, 15: .7, 17: .6, 6: .35, 7: .4, 20: .2}, {15: [.4, .85], 17: [.2, .8], 4: [.4, .9], 7: [.1, .8], 6: [0, .5], 20: [0, .4]}, {'sad': 1, 'fear': .1, 'happy': -1, 'contempt': -.8, 'disgust': -.6, 'neutral': -.8}),
 'hurt':      ({1: .85, 4: .5, 15: .45, 17: .4, 7: .3}, {15: [.2, .7], 17: [.1, .6], 7: [0, .5]}, {'sad': 1, 'happy': -1, 'contempt': -.8, 'disgust': -.6, 'neutral': -.5}),
 'shame':     ({1: .5, 4: .3, 15: .5, 14: .25, 17: .35, 43: .3}, {43: [.2, .4], 14: [0, .4], 15: [.3, .7]}, {'sad': 1, 'happy': -1, 'contempt': -.4, 'disgust': -.6, 'neutral': -.3}),
 'anger':     ({4: 1, 5: .7, 7: .5, 9: .15, 10: .2, 24: .7, 17: .3, 31: 1, 38: .6}, {4: [.8, 1], 9: [0, .3], 10: [0, .45], 24: [.3, 1], 15: [0, .3]}, {'anger': 1, 'disgust': -.3, 'sad': -.7, 'fear': -.6, 'happy': -1, 'neutral': -.6, 'contempt': -.2}),
 'doubt':     ({4: .5, 7: .6, 14: .4, 17: .3, 2: .2, 24: .15}, {4: [.3, .8], 7: [.3, .8], 14: [.1, .6], 17: [0, .5], 10: [0, .3]}, {'contempt': .8, 'anger': .5, 'neutral': .1, 'sad': -.6, 'happy': -.8, 'fear': -.6, 'disgust': -.2}),
 'puzzled':   ({4: .6, 1: .35, 7: .35, 25: .25, 2: .3}, {4: [.4, .8], 7: [.1, .6], 25: [0, .4], 26: [0, .15]}, {'surprise': .5, 'neutral': .3, 'contempt': .2, 'anger': .2, 'sad': -.5, 'happy': -.7, 'fear': -.2, 'disgust': -.5}),
 'smile':     ({12: .65, 6: .75, 7: .3, 25: .4}, {12: [.45, .8], 6: [.4, .85], 7: [0, .5], 25: [.1, .7]}, {'happy': 1, 'contempt': -.7, 'disgust': -.8, 'sad': -1, 'fear': -.8}),
 'polite':    ({12: .45, 6: .25, 2: .15, 1: .15, 25: .15}, {12: [.3, .6], 6: [.1, .45], 25: [0, .35], 14: [0, .2]}, {'happy': 1, 'neutral': .3, 'contempt': -.8, 'disgust': -.8, 'sad': -1, 'fear': -.8}),
 'relief':    ({12: .42, 6: .35, 1: .4, 43: .12, 25: .5, 26: .18}, {12: [.3, .6], 6: [.2, .6], 43: [0, .25], 26: [.05, .3], 25: [.2, .7]}, {'happy': 1, 'surprise': .1, 'contempt': -.7, 'disgust': -.8, 'sad': -.7, 'fear': -.7}),
 'disbelief': ({1: .7, 2: 1, 5: .8, 4: .25, 25: .4, 26: .25}, {4: [0, .45], 26: [.1, .4], 25: [.1, .7]}, {'surprise': 1, 'fear': .1, 'happy': -.8, 'sad': -.8, 'contempt': -.6, 'disgust': -.5, 'neutral': -.4}),
 'sick':      ({4: .7, 7: .8, 9: .6, 10: .6, 15: .4, 17: .3, 25: .4, 1: .3}, {9: [.3, .8], 10: [.3, .8], 7: [.4, .9]}, {'disgust': 1, 'happy': -1, 'neutral': -.8, 'contempt': -.5, 'sad': -.1, 'anger': -.3}),
 'tired':     ({43: .33, 1: .15, 4: .1, 15: .1, 26: .06}, {43: [.22, .42], 1: [0, .4], 4: [0, .3], 15: [0, .3], 26: [0, .1], 14: [0, .2]}, {'sad': .5, 'neutral': .5, 'happy': -1, 'contempt': -.7, 'disgust': -.8, 'fear': -.8}),
}
# TALK=1: the same search for the half of a face that is free WHILE THEY TALK (24 Dec 2026: "It's moving by itself!", said in terror, was read as wonder: a fright whose mouth is wide open needs the whole brow up, a fright that is talking has the voice's mouth, and then the
# whole brow up is only surprise; what is left to say it is the brow drawn together as it rises). Three mouths of speech stand in turn under every try; the start and the pull toward it are what actors were measured to do (feelings.json); what comes out goes into heads/<who>.json as `talk`
TALK = os.environ.get('TALK'); MOUTHS = [{25: .5, 26: .28, 38: .2}, {25: .35, 26: .1, 20: .2}, {18: .35, 22: .2, 26: .1}] if TALK else [{}]
if TALK:
    W = {f: x[2] for f, x in P.items()}; W['fear'] = {**W['fear'], 'surprise': -.35}; W['terror'] = {**W['terror'], 'surprise': -.25}; W['dread'] = {**W['dread'], 'surprise': -.3}
    P = {'fear': ({1: .99, 2: .3, 4: .77, 5: .82, 7: .2}, {4: [.3, 1], 7: [0, .4]}), 'terror': ({1: 1, 2: .48, 4: .72, 5: 1, 7: .1}, {4: [.3, 1], 5: [.7, 1], 7: [0, .4]}), 'dread': ({1: .61, 2: .09, 4: .63, 5: .64, 7: .2}, {4: [.3, .9], 7: [0, .4]}),
         'concern': ({1: .74, 4: .46, 7: .13, 5: .1}, {4: [.25, .8], 7: [0, .4], 5: [0, .4]}), 'grief': ({1: .93, 4: .73, 7: .6, 6: .28}, {4: [.4, 1], 7: [.1, .9], 6: [0, .5]}), 'hurt': ({1: .77, 4: .55, 7: .4}, {4: [.3, .9], 7: [0, .7]}), 'shame': ({1: .6, 4: .45, 43: .28, 7: .3}, {43: [.2, .4], 7: [0, .5]}),
         'anger': ({4: .9, 5: .54, 7: .35, 9: .2}, {4: [.7, 1], 9: [0, .35]}), 'doubt': ({4: .62, 7: .7, 2: .15}, {4: [.3, .9], 7: [.3, .9], 2: [0, .5]}), 'puzzled': ({4: .55, 1: .35, 2: .35, 7: .3}, {4: [.2, .8], 7: [0, .6]}), 'disbelief': ({1: .63, 2: .92, 5: .81, 4: .25}, {4: [0, .45]}),
         'sick': ({4: .66, 1: .5, 7: .85, 9: .45}, {9: [.2, .8], 7: [.4, .95]}), 'smile': ({6: .75, 7: .5, 12: .45}, {12: [.3, .6], 7: [.1, .85]}), 'polite': ({12: .3, 6: .25, 2: .14, 1: .2, 7: .15}, {12: [.2, .45], 6: [.1, .5]}), 'relief': ({1: .42, 7: .3, 6: .3, 12: .3}, {12: [.2, .45], 6: [.1, .55]})}
    P = {f: (a, b, W[f]) for f, (a, b) in P.items()}
DONE = {}
def look(au, yaw=(18,) if TALK else (0, 18), K=2.0):
    R = [];
    for y, mo in [(y, mo) for y in yaw for mo in MOUTHS]:
        im = (np.clip(r.shot(tokit(face({**mo, **au}), I), y, hw=70, K=K, asp=1.2, C=c, ss=1), 0, 1) * 255).astype(np.uint8)[:, :, ::-1].copy(); q = RD.read(im); 
        if q: R.append(q)
    return (np.mean([x[0] for x in R], 0), np.mean([x[1] for x in R]), np.mean([x[2] for x in R])) if R else None
def worth(q, w, au, au0): return -9 if q is None else float(sum(v * q[0][E.index(k)] for k, v in w.items())) - 0.22 * sum((au.get(a, 0) - au0.get(a, 0)) ** 2 for a in set(au) | set(au0))
for f, (a0, B, w) in P.items():
    if ONLY and f not in ONLY: continue
    t1 = time.time(); au = dict(a0); q = look(au); best = worth(q, w, au, a0); q0 = q; n = 1; keys = sorted(set(a0) | set(B))
    for stepk in (0.25, 0.12):
        moved = True; rounds = 0
        while moved and rounds < (2 if stepk > .2 else 1):
            moved = False; rounds += 1
            for a in keys:
                lo, hi = B.get(a, [0, 1]); 
                for s in (1, -1):
                    v = min(hi, max(lo, au.get(a, 0) + s * stepk)); 
                    if abs(v - au.get(a, 0)) < 0.04: continue
                    t = dict(au); t[a] = round(v, 2); qq = look(t); n += 1; x = worth(qq, w, t, a0)
                    if x > best + 0.004: au, best, q, moved = t, x, qq, True; break
    sh = lambda q: ' '.join('%s %d' % (E[i], round(100 * q[0][i])) for i in np.argsort(-q[0])[:3]) + ' | pleasant %+.2f stirred %+.2f' % (q[1], q[2])
    DONE[f] = {'au': {str(k): float(v) for k, v in au.items() if v >= 0.03}, 'reads': [round(float(x), 3) for x in q[0]], 'v': float(q[1]), 'a': float(q[2]), 'was': [round(float(x), 3) for x in q0[0]]}; json.dump({'who': who, 'E': E, 'feel': DONE}, open(OUT, 'w'), indent=1)
    print('%-10s %-58s -> %-58s %d faces, %.0f s | %s' % (f, sh(q0), sh(q), n, time.time() - t1, ', '.join('%d %.2f' % (k, au[k]) for k in sorted(au) if au[k] >= .03)), flush=True)
cells = []
for f, d in DONE.items():
    im = (np.clip(r.shot(tokit(face({**MOUTHS[0], **{int(k): v for k, v in d['au'].items()}}), I), 14, hw=70, K=3.72, asp=1.2, C=c, ss=2), 0, 1) * 255).astype(np.uint8)[:, :, ::-1].copy(); k = np.argsort(-np.array(d['reads']))[:2]
    cv2.putText(im, f, (8, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (90, 235, 255), 2); cv2.putText(im, ' '.join('%s %d%%' % (E[j], round(100 * d['reads'][j])) for j in k), (8, im.shape[0] - 12), cv2.FONT_HERSHEY_SIMPLEX, 0.62, (255, 255, 255), 2); cells.append(im)
n = 6; h, w_ = cells[0].shape[:2]; m = np.zeros((h * ((len(cells) + n - 1) // n), w_ * n, 3), np.uint8)
for i, im in enumerate(cells): m[h * (i // n):h * (i // n + 1), w_ * (i % n):w_ * (i % n + 1)] = im
cv2.imwrite(OUT.replace('.json', '.jpg'), m, [cv2.IMWRITE_JPEG_QUALITY, 92]); print('DONE', flush=True)
