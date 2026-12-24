# fitfeel.py <marks folder> [--write] · EVERY FEELING FITTED TO WHAT IT DOES ON AN ACTOR'S FACE, IN MILLIMETRES, ON OUR OWN HEADS (R180, 24 Dec 2026): the numbers of feelings.json said how hard each muscle pulls; what a viewer sees is where
# the brow, the lid and the corner END UP, and on our heads fear's two brow muscles took each other back. Here the pull of each muscle is solved so that the inner end, the middle and the outer end of the brow, the two brows' closing, the lids and the
# corners of the mouth go where twenty-four actors' went (docs/research/V34.0-FACES-LEARNT.md section 2: the middle actor; where a feeling of ours has no row there, between its neighbours, and said so), as near to the old numbers as that allows.
import json, sys, numpy as np
from scipy.optimize import minimize
MK = sys.argv[1]; P = __file__.rsplit('/', 1)[0] + '/feelings.json'; F = json.load(open(P))
AU = {1: 'browInnerUp', 2: 'browOuterUp', 4: 'browDown', 5: 'eyeWide', 6: 'cheekSquint', 7: 'eyeSquint', 9: 'noseSneer', 10: 'mouthUpperUp', 12: 'mouthSmile', 14: 'mouthDimple', 15: 'mouthFrown', 17: 'mouthShrugLower', 20: 'mouthStretch', 24: 'mouthPress'}
#            inner, middle, outer, together, lids, corners     where from
AIM = {'fear': ([3.6, -2.0, -2.1, -3.4, 1.4, -3.2], 'fear, strong'), 'terror': ([5.2, 0.6, -0.8, -2.6, 2.3, -4.2], 'fear, strong: its strongest sixth'), 'dread': ([1.4, -2.0, -2.2, -3.0, 1.1, -2.5], 'fear, normal; its inner end between the two strengths'),
       'grief': ([3.0, -3.0, -3.0, -3.7, -1.6, -2.2], 'sadness, strong; the inner end between the middle and the strongest sixth'), 'concern': ([2.4, -1.2, -1.7, -2.4, -0.2, -1.0], 'between calm and sadness'), 'hurt': ([2.4, -1.8, -2.1, -2.8, -0.9, -1.8], 'two thirds of sadness'),
       'shame': ([1.6, -1.4, -2.0, -2.0, -1.0, -2.0], 'half of sadness, the lids down'), 'anger': ([-5.6, -5.4, -3.5, -3.8, 0.8, -4.0], 'anger, strong'), 'doubt': ([-3.2, -3.6, -3.0, -3.6, -1.8, -0.4], 'disgust\'s brow and lids at two thirds'), 'puzzled': ([-1.6, -2.4, -1.8, -3.0, -1.0, -0.2], 'half of disgust'),
       'smile': ([0.2, -0.6, -2.0, 0.6, -2.0, 7.1], 'happiness, normal'), 'polite': ([1.4, 1.5, -0.6, 0.6, -0.6, 4.9], 'calm'), 'relief': ([1.8, 0.8, -1.0, 0.6, -1.2, 4.6], 'calm, let go'), 'disbelief': ([4.4, 5.0, 2.6, 0.2, 1.9, -0.4], 'surprise: the whole brow up'), 'sick': ([1.0, -3.0, -3.0, -3.8, -1.8, -1.0], 'disgust and sadness')}
H = []
for who in ('cheryl', 'zavier'):
    M = json.load(open('%s/%s.json' % (MK, who))); H.append((np.array(M['move']), np.array(M['rest']), M['names']))
def feel(au):                                    # the six millimetres, over both heads, for these pulls: with the pair's own two movements (src/faces/head.mjs)
    out = []
    for D, X, n in H:
        d = np.zeros((478, 3)); g = lambda a: min(1, au.get(a, 0))
        for a, v in au.items():
            if a in AU:
                k = [i for i, q in enumerate(n) if q in (AU[a], AU[a] + 'Left', AU[a] + 'Right')]; d += D[k].sum(0) * min(1, v)
        v = g(1) * g(4); od = min(1, (0.65 * g(4) + 0.30 * v + 0.45 * g(6) * g(12)) * (1 - g(2))); have = 'browWorryLeft' in n
        m = lambda *i: np.mean([d[k][1] for k in i]); r = [m(107, 336), m(105, 334), m(70, 300), np.linalg.norm(X[107] + d[107] - X[336] - d[336]) - np.linalg.norm(X[107] - X[336]), m(159, 386) - m(145, 374), m(61, 291)]
        if have: raise SystemExit('these heads have the two movements already: take them from the marks (to be written when they are)')
        r[0] += 2.9 * v; r[1] -= 0.6 * od; r[2] -= 3.0 * od; r[4] *= 1.0 if au.get(5, 0) == 0 else 1.0; r[4] += 0.8 * g(5); out.append(r)      # (the wider eye the heads are being given: 2.2 mm at full for 1.4)
    return np.mean(out, 0)
# (ceilings: a lower lid, a cheek or a corner at its very end reads as a grimace whatever the millimetres say)
FREE = {'fear': [1, 2, 4, 5, 7, 15], 'terror': [1, 2, 4, 5, 7, 15], 'dread': [1, 2, 4, 5, 7, 15], 'grief': [1, 4, 7, 15], 'concern': [1, 4, 7, 15], 'hurt': [1, 4, 7, 15], 'shame': [1, 4, 7, 15], 'anger': [4, 5, 7, 15, 10], 'doubt': [1, 4, 7, 15], 'puzzled': [1, 4, 7], 'smile': [2, 4, 7, 12, 6], 'polite': [1, 2, 4, 7, 12], 'relief': [1, 4, 7, 12], 'disbelief': [1, 2, 4, 5], 'sick': [1, 4, 7, 15]}
print('%-10s %-44s %-44s %s' % ('', 'the actors: inner middle outer together lids corners', 'ours now', 'ours fitted'))
for f, (aim, src) in AIM.items():
    old = {int(k): v for k, v in F[f]['au'].items()}; fr = FREE[f]; x0 = np.array([old.get(a, 0) for a in fr]); aim = np.array(aim); W = np.array([1.2, 0.8, 1.0, 0.7, 1.0, 0.8])
    cost = lambda x: float((((feel({**old, **dict(zip(fr, x))}) - aim) * W) ** 2).sum() + 1.2 * ((x - x0) ** 2).sum())
    r = min((minimize(cost, s, bounds=[(0, {6: 0.75, 7: 0.85, 15: 0.85}.get(a, 1)) for a in fr], method='L-BFGS-B') for s in (x0, np.clip(x0 + 0.2, 0, 1), np.full(len(fr), 0.4))), key=lambda q: q.fun); new = {**old, **dict(zip(fr, np.round(r.x, 2)))}; fm = lambda v: ' '.join('%+5.1f' % q for q in v)
    print('%-10s %-44s %-44s %s   %s' % (f, fm(aim), fm(feel(old)), fm(feel(new)), ', '.join('AU%d %.2f>%.2f' % (a, old.get(a, 0), new[a]) for a in fr if abs(old.get(a, 0) - new[a]) > 0.02)))
    F[f]['au'] = {str(a): float(v) for a, v in new.items() if v >= 0.03}; F[f]['mm'] = {'aim': [float(q) for q in aim], 'from': src}
if '--write' in sys.argv: open(P, 'w', encoding='utf-8').write('{\n' + ',\n'.join('  %s: %s' % (json.dumps(k), json.dumps(v, ensure_ascii=False)) for k, v in F.items()) + '\n}\n'); print('written')
