# life.py <folder> <marks of a head (measure/marks.mjs's json)> <out.json> · WHAT REAL PEOPLE'S FACES DO WHILE THEY SAY NOTHING (R180, 24 Dec 2026: "still not polished enough and not expressive enough or nuanced enough").
#   Measured: seven tenths of the finale's time a face is not speaking, and ours stood all but still then. BEAT (Liu et al. 2022, Apache-2.0: huggingface.co/datasets/haiyangliu0/BEAT) has thirty people in ten-minute CONVERSATIONS with the
#   recordist, their faces on Apple's shapes sixty times a second and every word of theirs timed: so where a person says nothing for ten seconds and more they are listening. PICK below names the stretches the game took, sorted by the feeling
#   they fit (by what the face itself does: every conversation is labelled neutral), chosen from 84 such stretches of ten people for how alive and how uneven they are and how truly silent (survey: how often the brows, cheeks and corners move, in millimetres).
#   What is done to them: a blink's drag on brows and lids bridged over; the part of the lids that only follows where the eyes look taken out; a hundredth-of-a-second tremble of the phone smoothed away; only what moves over the person's own quiet
#   level kept; in a fright, a sorrow or a doubt a corner that went wide in a smile goes wide without one (nobody smiles in a frightened scene), its moment kept; and the size of each region brought to a real waiting actor's by measure (Until Dawn's,
#   docs/research/V34.0-FACES-STATE.md section 4: listeners to a recordist are quieter than people in a story), never past a soft ceiling.
#   <folder> holds npz/<recording>.npz, written by `python3 life.py get <folder>` from the recordings themselves (35 MB each, thrown away once read).
import sys, os, json, re, numpy as np
PICK = {                                        # kind: [recording, from, seconds, why]
 'calm':   [('20_li_1_1_1', 435.8, 17.2, 'a lip rolled in and let go, one corner tucked'), ('4_lawrence_1_2_2', 197.6, 18.8, 'small easy changes at the corners'), ('8_catherine_1_2_2', 80.3, 15.1, 'thinking with her mouth'), ('15_carlos_1_1_1', 217.0, 23.3, 'quiet, taking it in')],
 'uneasy': [('10_kieks_1_1_1', 449.7, 23.9, 'brows going up again and again, lips shut'), ('22_luqi_1_1_1', 591.7, 13.9, 'a brow that knits and lets go'), ('10_kieks_1_1_1', 86.1, 22.8, 'the corners pulled wide and let go'), ('22_luqi_1_1_1', 313.3, 22.6, 'lips pressed and rolled in, corners down')],
 'tender': [('21_ayana_1_2_2', 427.1, 20.1, 'the chin and the corners working'), ('20_li_1_1_1', 477.4, 14.8, 'brows and cheeks that go with what is heard'), ('28_tiffnay_1_1_1', 303.3, 14.3, 'inner brows up, lips together')],
 'glad':   [('10_kieks_1_1_1', 596.7, 15.7, 'a smile that comes and goes'), ('6_carla_1_1_1', 219.1, 26.0, 'warm, brows lively'), ('17_itoi_1_1_1', 506.8, 33.5, 'polite, then amused')],
 'cross':  [('8_catherine_1_2_2', 533.8, 16.0, 'brows down, one corner back'), ('15_carlos_1_1_1', 341.8, 13.4, 'one corner back, chin up: not convinced'), ('15_carlos_1_1_1', 544.2, 18.1, 'brows up, lips pressed')] }
PACE = 1.2                                      # (a listener's face a fifth quicker than it was: people in a story wait less patiently than people talking to a recordist)
LIFE = ('browInnerUpLeft browInnerUpRight browDownLeft browDownRight browOuterUpLeft browOuterUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight cheekSquintLeft cheekSquintRight noseSneerLeft noseSneerRight mouthSmileLeft mouthSmileRight mouthFrownLeft mouthFrownRight '
  'mouthDimpleLeft mouthDimpleRight mouthPressLeft mouthPressRight mouthRollLower mouthRollUpper mouthShrugLower mouthShrugUpper mouthPucker mouthStretchLeft mouthStretchRight mouthUpperUpLeft mouthUpperUpRight mouthLowerDownLeft mouthLowerDownRight mouthLeft mouthRight jawLeft jawRight jawOpen lipGap').split()
E = {n: i for i, n in enumerate(LIFE)}; UPPER = 14
TOP = {'browInnerUp': .55, 'browDown': .45, 'browOuterUp': .45, 'eyeSquint': .55, 'eyeWide': .35, 'cheekSquint': .45, 'noseSneer': .16, 'mouthSmile': .45, 'mouthFrown': .50, 'mouthDimple': .60, 'mouthPress': .55, 'mouthRollLower': .55, 'mouthRollUpper': .50, 'mouthShrugLower': .45, 'mouthShrugUpper': .40, 'mouthPucker': .35, 'mouthStretch': .45, 'mouthUpperUp': .16, 'mouthLowerDown': .20, 'mouthLeft': .30, 'mouthRight': .30, 'jawLeft': .25, 'jawRight': .25, 'jawOpen': .12, 'lipGap': .08}
base = lambda n: n if n in TOP else re.sub('(Left|Right)$', '', n)
def get(folder):
    import subprocess, time; B = 'https://huggingface.co/datasets/haiyangliu0/BEAT/resolve/main/beat_english_v0.2.1/beat_english_v0.2.1/'; os.makedirs(folder + '/npz', exist_ok=True)
    for n in sorted({p[0] for v in PICK.values() for p in v}):
        o = folder + '/npz/' + n + '.npz'
        if os.path.exists(o): continue
        for tr in range(16):
            r = subprocess.run(['curl', '-sS', '-L', '-m', '280', '-o', folder + '/x.json', '-w', '%{http_code}', B + n.split('_')[0] + '/' + n + '.json'], capture_output=True, text=True)
            if r.stdout.strip() == '200': break
            time.sleep(30)                      # (the site asks for patience: 429)
        D = json.load(open(folder + '/x.json')); A = np.array([f['weights'] for f in D['frames']], np.float32); np.savez_compressed(o, w=np.round(np.clip(A[::2], 0, 1) * 4095).astype(np.uint16), names=np.array(D['names'])); os.remove(folder + '/x.json'); time.sleep(1)
def clean(D, a, secs):
    from scipy.ndimage import gaussian_filter1d
    w = D['w'].astype(np.float32) / 4095; N = [str(x) for x in D['names']]; g = lambda k: w[:, N.index(k)]; i0, i1 = int(a * 30), int((a + secs) * 30); lo, hi = max(0, i0 - 15), min(len(w), i1 + 15)
    X = np.stack([g('browInnerUp') if k.startswith('browInnerUp') else np.zeros(len(w)) if k == 'lipGap' else g(k) for k in LIFE], 1)[lo:hi].copy(); t = np.arange(len(X)); bl = np.maximum(g('eyeBlinkLeft'), g('eyeBlinkRight'))[lo:hi]
    ok = ~(np.convolve(bl > 0.28, np.ones(9), mode='same') > 0)
    for c in range(UPPER): X[:, c] = np.interp(t, t[ok], X[ok, c])
    up = 0.5 * (g('eyeLookUpLeft') + g('eyeLookUpRight') - g('eyeLookDownLeft') - g('eyeLookDownRight'))[lo:hi]; A = np.stack([up, np.abs(up), np.ones(len(up))], 1)
    for c in (6, 7, 8, 9): k = np.linalg.lstsq(A[ok], X[ok, c], rcond=None)[0]; X[:, c] -= A[:, :2] @ k[:2]
    X[:, -1] = np.clip(1.2 * (g('jawOpen')[lo:hi] - g('mouthClose')[lo:hi]) - 0.06, 0, 1)
    X = gaussian_filter1d(X, 2.0, axis=0, mode='nearest')[i0 - lo:i1 - lo]; Q = np.maximum(X - np.percentile(X, 18, axis=0), 0); Q[:, -1] = X[:, -1]; return Q
def main(folder, marks, out):
    MK = json.load(open(marks)); NN = MK['names']; MV = np.array(MK['move']); W = {lm: np.array([MV[NN.index(k), lm, 1] if k in NN and k != 'jawOpen' else 0 for k in LIFE]) for lm in (107, 336, 205, 425, 61, 291, 145, 374, 17)}; J = {'rate': 30, 'names': LIFE, 'kinds': {}, 'who': []}
    REG = {'brow': (range(0, 6), (107, 336), 1.5, 3.2), 'lids': (range(6, 10), (145, 374), 0.62, 4.5), 'cheek': (range(10, 14), (205, 425), 1.5, 2.6), 'corners': ([*range(14, 22), *range(27, 33)], (61, 291), 3.4, 5.0), 'lips': ([*range(22, 27), *range(33, 37)], (17,), 3.0, 1.3)}      # (region: its shapes, its marks, how far a waiting actor's goes in mm (95 in 100), the most it may be made larger)
    for kind, L in PICK.items():
        J['kinds'][kind] = []
        for who, a, secs, why in L:
            Q = clean(np.load(folder + '/npz/' + who + '.npz'), a, secs)
            if kind != 'glad':
                for s in ('Left', 'Right'):
                    q = Q[:, E['mouthSmile' + s]].copy(); k = 0.35 if kind == 'calm' else 0.0; Q[:, E['mouthSmile' + s]] = k * q      # (where nobody is glad the same moment goes elsewhere: wide and down in a fright, tucked in and tight in care and in doubt)
                    for n, v in {'calm': (('Dimple', 0.4), ('Press', 0.2)), 'uneasy': (('Stretch', 0.40), ('Frown', 0.50), ('Press', 0.35)), 'tender': (('Dimple', 0.45), ('Press', 0.45)), 'cross': (('Dimple', 0.8), ('Press', 0.2))}[kind]: Q[:, E['mouth' + n + s]] += v * q
                    if kind != 'calm': Q[:, E['cheekSquint' + s]] *= 0.6
            for s in ('Left', 'Right'): Q[:, E['eyeSquint' + s]] += 0.5 * Q[:, E['cheekSquint' + s]] + 0.3 * Q[:, E['browDown' + s]]      # (a lower lid goes with the cheek under it and the brow over it: the phone hardly sees it move by itself)
            say = []
            for r, (cols, lm, want, most) in REG.items():      # (glad: a polite smile is a small one)
                cols = list(cols); y = np.mean([Q[:, cols] @ W[m][cols] for m in lm], axis=0); have = np.percentile(np.abs(y - np.median(y)), 95); want, most = ((1.9, 1.0) if r == 'corners' else (0.9, 2.0) if r == 'cheek' else (want, most)) if kind == 'glad' else (want, most); g = min(most, max(0.2, want / max(have, 1e-3))); Q[:, cols] *= g; say.append('%s %.1f mm x%.1f' % (r, have, g))
            for i, n in enumerate(LIFE): T = TOP[base(n)]; Q[:, i] = T * (1 - np.exp(-Q[:, i] / T))
            J['kinds'][kind].append(np.round(Q, 3).tolist()); J['who'].append([kind, who, a, secs, why]); print(kind.ljust(7), who.ljust(18), '%6.1f +%4.1f s' % (a, secs), '|', ' | '.join(say))
    J['rate'] = 30 * PACE; json.dump(J, open(out, 'w'))
if sys.argv[1] == 'get': get(sys.argv[2])
else: main(*sys.argv[1:4])
