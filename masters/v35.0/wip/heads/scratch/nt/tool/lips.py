# tools/face/voice/lips.py · LIPS FROM THE WORDS THEMSELVES (R187, 24 Dec 2026, Chad: "And the lips dont match and sync the voices")
#   python3 tools/face/voice/lips.py <rows in.json> <rows out.json> [line ...]      (rows: rows.py's file; the words' and sounds' times in it, `say.p`, are read from the recording the game plays)
# WHAT WAS WRONG, measured line by line against the very files played: the lips came from a voice network (net.py) that is given sound and gives back a whole face. On a woman's frightened, breathy lines it took the
# BREATHS for the largest sounds: her mouth stood 23 to 30 mm open in the silences between two phrases and barely moved on the words (lips and loudness went together 0.0 to 0.1, where good lips are 0.6 and more). A man's plain
# lines came out well (0.7 to 0.87), which is why it had looked right when it was tried.
# WHAT THIS DOES INSTEAD is how lips are keyed by hand and by the tools the big games use (Edwards, Landreth, Fiume and Singh 2016, "JALI: an animator-centric viseme model": the jaw follows how loud and how stressed a sound is, the
# lips follow WHICH sound it is; Cohen and Massaro 1993 for how neighbouring sounds share the lips): every sound of every word, at its own moment, has a mouth of its own; the jaw opens on the vowels by their own height, their stress and
# how loud this one is said; p, b and m SHUT the lips whatever stands beside them; f and v bring the lower lip to the teeth; w, oo, sh and r round them, a little before they are heard; and where nobody is speaking THE MOUTH IS SHUT.
# Everything passes through one bell, so nothing starts or stops at once. No network, no graphics card, the same for every speaker and every chapter.
import json, os, subprocess, sys, numpy as np
from scipy.signal import butter, filtfilt
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..')); HZ = 120
# how far each sound opens the mouth (1: the widest vowel, said with stress and out loud), how round, how wide, and what else of the lips it takes: round goes to pucker and funnel, wide to stretch
#            open  pucker funnel wide  lowerDown upperUp
V = {
 'AA': (1.00, .00, .06, .04, .16, .08), 'AE': (.88, .00, .00, .20, .18, .10), 'AH': (.62, .00, .04, .03, .10, .05), 'AO': (.80, .10, .30, .00, .12, .06), 'AW': (.90, .02, .10, .04, .14, .07), 'AY': (.92, .00, .00, .10, .16, .08),
 'EH': (.66, .00, .00, .16, .15, .08), 'ER': (.36, .26, .22, .00, .08, .04), 'EY': (.54, .00, .00, .22, .15, .08), 'IH': (.40, .00, .00, .14, .13, .06), 'IY': (.28, .00, .00, .26, .14, .07), 'OW': (.56, .24, .26, .00, .08, .04),
 'OY': (.66, .16, .28, .00, .08, .04), 'UH': (.36, .24, .18, .00, .06, .04), 'UW': (.24, .52, .16, .00, .04, .03) }
C = {
 'P': (.10, .0, .0, .0, .0, .0), 'B': (.12, .0, .0, .0, .0, .0), 'M': (.12, .0, .0, .0, .0, .0), 'F': (.12, .0, .0, .04, .0, .12), 'V': (.14, .0, .0, .04, .0, .12), 'TH': (.24, .0, .0, .05, .12, .05), 'DH': (.24, .0, .0, .05, .10, .05),
 'T': (.20, .0, .0, .08, .14, .05), 'D': (.22, .0, .0, .07, .13, .05), 'N': (.22, .0, .0, .06, .10, .04), 'L': (.30, .0, .0, .06, .12, .05), 'S': (.12, .0, .0, .16, .20, .08), 'Z': (.13, .0, .0, .15, .18, .08),
 'SH': (.18, .16, .42, .0, .12, .08), 'ZH': (.18, .16, .40, .0, .12, .08), 'CH': (.18, .14, .40, .0, .12, .08), 'JH': (.20, .14, .38, .0, .12, .08), 'K': (.28, .0, .0, .06, .10, .04), 'G': (.28, .0, .0, .06, .10, .04), 'NG': (.28, .0, .0, .06, .08, .04),
 'HH': (.42, .0, .0, .04, .08, .04), 'R': (.24, .26, .24, .0, .06, .04), 'W': (.16, .60, .18, .0, .02, .02), 'Y': (.22, .0, .0, .18, .10, .05) }
GLIDE = {'AW': 'UW', 'AY': 'IY', 'EY': 'IY', 'OW': 'UW', 'OY': 'IY'}      # a vowel that goes somewhere: where it ends
SHUT, TEETH = {'P', 'B', 'M'}, {'F', 'V'}
JAW, WIDEST = 0.27, 1.0                                                      # the jaw on the widest vowel (of the shape's own full travel, a yawn): 9 to 10 mm between the lips, what an ordinary talker opens on "ah"
NEW = json.load(open(os.environ['TAKES'])) if os.environ.get('TAKES') else {}      # recordings the game has not got yet: { line: file } (masters/v34.0/faces/newtakes.sh)
def wav(k):
    f = NEW.get(k) or next((q for q in (f'{REPO}/assets/audio-opus/{k}.ogg', f'{REPO}/assets/audio/{k}.mp3') if os.path.exists(q)), None)
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float) if f else None
def loud(x):                                                                 # how loud the VOICE is, 120 a second, in decibels under the line's own loud syllables (90 Hz to 1 kHz, where a voice is and a breath is not)
    b, a = butter(2, [90 / 8000, 1000 / 8000], 'band'); y = filtfilt(b, a, x) ** 2; n = len(x) * HZ // 16000; i = (np.arange(n) * 16000 // HZ).astype(int); c = np.concatenate([[0], np.cumsum(y)]); w = 200
    e = np.sqrt((c[np.minimum(i + w, len(x))] - c[np.maximum(i - w, 0)]) / (2 * w)) + 1e-7; d = 20 * np.log10(e); return d - np.percentile(d, 95)
def bell(x, s):                                                              # one bell of `s` seconds: nothing starts or stops at once
    r = int(np.ceil(3.2 * s * HZ)); k = np.exp(-0.5 * (np.arange(-r, r + 1) / (s * HZ)) ** 2); k /= k.sum(); return np.convolve(np.pad(x, r, mode='edge'), k, 'valid')
def line(k, P, dur, D):
    n = int(round(dur * HZ)); t = np.arange(n) / HZ; T = {q: np.zeros(n) for q in ('open', 'pucker', 'funnel', 'wide', 'lower', 'upper')}; shut, teeth, talk = np.zeros(n), np.zeros(n), np.zeros(n); D = np.interp(t, np.arange(len(D)) / HZ, D)
    S = []                                                                   # each sound's own stretch: from a moment before its mark to the next one's; where none follows, for as long as the voice goes on, and no longer than such a sound is
    for i, q in enumerate(P):
        a = max(0.0, q['t'] - 0.025); nx = P[i + 1]['t'] - 0.025 if i + 1 < len(P) else dur; vow = q['p'] in V; most = 0.42 if vow else 0.16; b = min(nx, a + most)
        if nx - a > most * 0.6 and vow:                                      # (held for as long as it is really heard)
            u = int((a + 0.07) * HZ);
            while u < min(n, int(nx * HZ)) and u / HZ < a + 0.75 and D[min(n - 1, u)] > -19: u += 1
            b = min(nx, max(a + 0.10, u / HZ))
        if nx - b < 0.14: b = nx                                             # (a hair's breadth between two sounds is no silence)
        S.append((a, max(b, a + 0.03)))
    for q, (a, b) in zip(P, S):
        i, j = int(a * HZ), max(int(a * HZ) + 1, int(round(b * HZ))); j = min(j, n);
        if i >= n: break
        p = q['p'] if q['p'] in V or q['p'] in C else 'AH'; tv = V.get(p) or C[p]; L = np.clip((np.percentile(D[i:j], 80) + 20) / 20, 0, 1)      # how loud this one is, against the line's own
        amp = (0.62 + 0.38 * L) * ({0: 0.72, 1: 1.0, 2: 0.88}.get(int(q.get('stress') or 0), 0.8) if p in V else 1.0); u = np.linspace(0, 1, j - i)
        ev = V.get(GLIDE.get(p)); g = np.clip((u - 0.45) / 0.5, 0, 1) * 0.72 if ev else 0 * u
        for m, c in enumerate(('open', 'pucker', 'funnel', 'wide', 'lower', 'upper')): T[c][i:j] = (tv[m] * (1 - g) + (ev[m] if ev else 0) * g) * (amp if c in ('open', 'lower', 'upper') else 0.75 + 0.25 * amp)
        talk[i:j] = 1
        if p in SHUT: c0, c1 = a - 0.012, max(a + 0.055, min(b, a + 0.10)); shut[max(0, int(c0 * HZ)):min(n, int(c1 * HZ))] = 1
        if p in TEETH: teeth[i:j] = 1
    for c, lead, s in (('open', .03, .042), ('lower', .03, .042), ('upper', .03, .042), ('wide', .045, .055), ('pucker', .07, .055), ('funnel', .07, .055)):      # the round and the wide are on the lips a moment before they are heard
        x = bell(T[c], s); T[c] = np.interp(t + lead, t, x)
    sh = np.clip(bell(np.maximum(shut, 0), .024) * 1.12, 0, 1); te = np.clip(bell(teeth, .03) * 1.1, 0, 1); k2 = 1 - sh
    o = np.clip(T['open'], 0, 1.1); q = dict(jawOpen=JAW * o * (1 - 0.35 * sh), mouthPucker=T['pucker'], mouthFunnel=T['funnel'] * (1 - 0.8 * sh), mouthStretchLeft=T['wide'], mouthLowerDownLeft=T['lower'] * k2 * (1 - te), mouthUpperUpLeft=T['upper'] * k2,
        mouthPressLeft=0.22 * sh, mouthRollLower=0.10 * sh + 0.42 * te, mouthRollUpper=0.08 * sh)
    for c in ('mouthStretch', 'mouthLowerDown', 'mouthUpperUp', 'mouthPress'): q[c + 'Right'] = q[c + 'Left']
    return q, sh, te, talk
if __name__ == '__main__':
    src, out = sys.argv[1:3]; J = json.load(open(src)); only = sys.argv[3:]; M = {}
    who = os.path.join(os.environ['LIPMARKS'], 'who.json'); WHO = list(json.load(open(who)).items()) if os.path.exists(who) else [('ch', 'cheryl'), ('zv', 'zavier'), ('ck', 'clerk')]      # whose head a line is said by, by its first two letters (chapter.sh; the finale's where nobody says)
    for w, f in WHO:          # what each movement parts THESE lips by, in mm (marks.mjs' own measures, handed in LIPMARKS)
        d = json.load(open(os.path.join(os.environ['LIPMARKS'], f + '.json'))); M[w] = {n: d['move'][i][13][1] - d['move'][i][14][1] for i, n in enumerate(d['names'])}
    n = 0
    for k, r in J.items():
        if only and k not in only: continue
        P = (r.get('say') or {}).get('p') or []; x = wav(k)
        if not P or x is None: continue
        dur = len(x) / 16000; q, sh, te, talk = line(k, P, dur, loud(x)); N = r['names']; m = int(np.ceil(dur * 30)) + 1; at = np.arange(m) / 30; tt = np.arange(len(sh)) / HZ; w = np.zeros((m, len(N)))
        for c, v in q.items(): w[:, N.index(c)] = np.interp(at, tt, v, right=0)
        g = np.zeros(m); G = M.get(k[:2]) or M.get('zv') or next(iter(M.values()))
        for i, c in enumerate(N):
            if c != 'mouthClose' and c in G: g += w[:, i] * G[c]
        s2, t2 = np.interp(at, tt, sh, right=0), np.interp(at, tt, te, right=0); g = np.maximum(0, g * (1 - s2)); g = g * (1 - t2) + np.minimum(g, 1.2) * t2; w[0] = w[-1] = 0; g[0] = g[-1] = 0
        r['w'] = np.round(w, 3).tolist(); r['gap'] = np.round(g, 2).tolist(); r['lips'] = 'words'; n += 1
    json.dump(J, open(out, 'w')); print(n, 'lines: lips from their own words')
