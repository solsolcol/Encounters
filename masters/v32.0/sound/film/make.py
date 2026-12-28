#!/usr/bin/env python3
"""v35.0 · sound/film/make.py · EPISODE 5 CHAPTER 4 HEARD FROM WHERE ITS NEW PICTURES ARE TAKEN (28 Dec 2026, Chad's R291: every film of it shot again; until now they had been one long look out of the hero's eyes and were heard so: voices, music, nine effects, and no place, no feet, no breath).
    OUT=<a folder> python3 -I masters/v32.0/sound/film/make.py [name ...]        (from the repo root; no OUT: assets/ itself. Then rows.py and install.py, beside encode.py)
What each is for, where it comes from and why that take: SOUNDS below, printed into ../picks.json (`made: 'film'`: encode.py passes them by, rows.py writes their rows). What was asked of ElevenLabs: takes.json (fetch.py brought them); everything else is cut from takes this project had already.
HOW THEY WERE CHOSEN: a session has no ears (v10.4): every take read as a picture of its sound (its bands over time) and by measure (its loudest 50 ms, the share a phone's speaker plays, where it begins, its floor of noise).
WHAT THE READING FOUND: asked for ten people walking, eleven_text_to_sound_v3 gave ONE walker every time (six takes, one even row of steps in each): so THE GROUP IS MADE, of single steps: each of its people has a pair of shoes (the steps of one take), a pace, a place and a loudness of their own, no step twice running,
none exactly as loud as the last. And "almost total silence, high in a tree" came back as hiss: that bed is made too, of very little: a breath of still air, a leaf on bark, a tick of wood.
LEVELS: a one-shot's loudest 50 ms at -14 dBFS, peaks held at -2 (../../../v26.0/sound/level_fx.py's rule, here in numpy); a bed at -28 dBFS as a phone plays it (two 150 Hz high-passes), peaks under -8; the feet so that one walker two metres off is the same in all three loops (WALKER), so src/films/hear.mjs can add people up.
mp3 128k 44.1 kHz (mono 96k) and Opus 48 kHz (`br`), from the one master, metadata stripped, both measured after."""
import json, os, subprocess, sys, zlib
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(H, '..', '..', '..', '..')); M = os.path.join(ROOT, 'masters'); SR = 48000
OUT = os.environ.get('OUT'); A = os.path.join(OUT, 'audio') if OUT else os.path.join(ROOT, 'assets', 'audio'); O = os.path.join(OUT, 'audio-opus') if OUT else os.path.join(ROOT, 'assets', 'audio-opus')
os.makedirs(A, exist_ok=True); os.makedirs(O, exist_ok=True); PAD = int(0.06 * SR)
OLD = {'feet_a': 'v32.0/sound/film/raw/u54bfeet_a.mp3', 'feet_b': 'v32.0/sound/film/raw/u54bfeet_b.mp3', 'stop_a': 'v32.0/sound/film/raw/u54fstop_a.mp3', 'stop_b': 'v32.0/sound/film/raw/u54fstop_b.mp3', 'sand_a': 'v27.0/sound/raw/u4sandals_a.mp3', 'sand_b': 'v27.0/sound/raw/u4sandals_b.mp3', 'slip': 'v27.0/sound/raw/u4os2_b.mp3', 'shoe': 'v29.0/sound/raw/u51walk_a.mp3',
       'run_a': 'v30.0/sound/raw/u52run_a.mp3', 'run_b': 'v30.0/sound/raw/u52run_b.mp3', 'run_c': 'v32.0/sound/film/raw/u54frun_a.mp3', 'run_d': 'v32.0/sound/film/raw/u54frun_b.mp3'}
# where each foot comes down in those takes, seconds (its onset, read off the take's own loudness, 5 ms fine); only the steps that stand clear of the take's floor
STEPS = {'feet_b': [1.450, 1.975, 2.625, 3.285, 3.815, 4.380, 4.860, 5.445, 5.950, 6.510, 7.615, 8.205, 8.810, 9.410, 10.060, 10.590], 'feet_a': [3.300, 3.875, 4.995, 5.540, 6.100, 6.625, 7.210, 7.755, 8.315, 8.970, 9.465], 'sand_a': [0.975, 1.505, 2.030, 2.565, 3.085], 'sand_b': [0.875, 1.440, 1.960, 2.710, 3.175], 'slip': [0.585, 1.150, 1.775, 2.300, 2.910],
         'stop_a': [0.425, 0.950, 1.485, 1.980, 2.585], 'stop_b': [0.630, 1.160, 1.710, 2.310, 2.900], 'shoe': [0.670, 1.280, 1.855, 2.440, 3.555], 'run_a': [0.455, 1.125, 1.460, 1.785, 2.115, 2.450, 3.135, 3.485, 3.845, 4.190, 4.540], 'run_b': [0.370, 0.685, 0.995, 1.300, 1.605, 1.905, 2.215, 2.520, 2.825, 3.130, 3.440, 3.740, 4.060], 'run_c': [0.900, 1.260, 1.530, 2.190, 2.490, 2.760, 3.385, 3.715], 'run_d': [1.350, 1.675, 1.975, 2.280, 2.585, 2.875, 3.165, 3.480, 4.070]}
db = lambda v: 20 * np.log10(np.maximum(v, 1e-12))
_kept = {}
def take(p, ch=1):
    k = (p, ch)
    if k not in _kept:
        q = os.path.join(M, OLD.get(p, p)); r = subprocess.run(['ffmpeg', '-v', 'error', '-i', q, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'], capture_output=True, check=True).stdout; _kept[k] = np.frombuffer(r, np.float32).reshape(-1, ch).astype(np.float64)
    return _kept[k]
def band(x, lo=None, hi=None, order=2):
    """what lies under `lo` and over `hi` taken down by 6 dB an octave an order, nothing moved in time"""
    n = len(x); m = 1 << int(np.ceil(np.log2(n + SR // 4))); F = np.fft.rfft(x, m, axis=0); f = np.fft.rfftfreq(m, 1 / SR); g = np.ones(len(f))
    if lo: g *= (f / np.sqrt(f ** 2 + lo ** 2)) ** order
    if hi: g *= (1 / np.sqrt(1 + (f / hi) ** 2)) ** order
    return np.fft.irfft(F * g[:, None], m, axis=0)[:n]
def ends(x, i, o):
    x = x.copy(); a, b = int(i * SR), int(o * SR)
    if a: x[:a] *= (np.sin(np.linspace(0, np.pi / 2, a)) ** 2)[:, None]
    if b: x[-b:] *= (np.cos(np.linspace(0, np.pi / 2, b)) ** 2)[:, None]
    return x
def loud(x, w=0.05):
    k = int(w * SR); e = (x ** 2).mean(1)
    if len(e) <= k: return np.sqrt(e.sum() / k)
    c = np.cumsum(np.concatenate([[0], e])); return np.sqrt((c[k:] - c[:-k]).max() / k)
phone = lambda x: np.sqrt((band(x, 150, order=4) ** 2).mean())
HELD = []
def held(x, ceil):
    """peaks held at `ceil` dBFS by a look-ahead limiter (5 ms ahead, 80 ms back: level_fx.py's)"""
    C = 10 ** (ceil / 20); pk = np.abs(x).max(1); w = int(0.005 * SR); need = np.minimum(1, C / np.maximum(pk, 1e-9))
    HELD.append(-db(need.min()))
    if need.min() >= 1: return x
    lim = np.lib.stride_tricks.sliding_window_view(np.concatenate([need, np.ones(w - 1)]), w).min(1); a = np.exp(-1 / (0.080 * SR)); g = np.empty(len(x)); c = 1.0
    for i, n in enumerate(lim): c = n if n < c else n + a * (c - n); g[i] = c
    return x * g[:, None]
def shot(x, at=-14, ceil=-2):
    for _ in range(4): x = held(x * 10 ** (at / 20) / loud(x), ceil)
    return x
def cut(p, a, b, i=0.006, o=0.08, lo=150, hi=None, ch=1): return ends(band(take(p, ch)[int(a * SR):int(b * SR)], lo, hi), i, o)
def rate(x, r):
    n = int(len(x) / r); t = np.arange(n) * r; k = np.minimum(t.astype(int), len(x) - 2); f = (t - k)[:, None]; return x[k] * (1 - f) + x[k + 1] * f
def one(src, on, secs=0.34):
    """one step of a take: 12 ms before its foot is down, dying away over its last third, its loudest 50 ms at 1"""
    x = band(take(src), 110)[int((on - 0.012) * SR):int((on - 0.012 + secs) * SR)]; return dies(x) / loud(x)
def dies(x, whole=0.11, tau=0.075):
    """(a step cut out of a walk brings the take's own hiss with it, and stopped dead it is a gate opening and shutting: after its first tenth of a second it dies away as a foot does)"""
    t = np.arange(len(x)) / SR; return ends(x * np.minimum(1, np.exp(-(t - whole) / tau))[:, None], 0.004, 0.05)
def group(name, people, secs, step, level, ceil=-2):
    """PEOPLE WALKING, a loop that has no seam: each walks a whole number of steps in it (their own pace), from a moment of their own, their last step's tail laid over their first. people: (shoes, how high, loudness in dB, side -1 to 1, quick).
    Two who fall into step sound like soldiers: of four hundred ways to begin, the one whose feet come down most evenly over the loop is taken"""
    n = int(secs * SR); y = np.zeros((n, 1)); E = sum(10 ** (g / 10) for _, _, g, _, _ in people); best = None
    for seed in range(400):
        R = np.random.RandomState(zlib.crc32(name.encode()) + seed); at = [(R.uniform(0, secs) + secs * (np.arange(int(round(secs / (step / q)))) + R.normal(0, 0.028, int(round(secs / (step / q))))) / int(round(secs / (step / q)))) % secs for *_, q in people]
        h = np.histogram(np.concatenate(at), bins=int(secs / 0.09), range=(0, secs))[0]; bad = h.std() + 0.5 * np.convolve(np.r_[h, h[:3]], np.ones(4) / 4, 'valid').std()
        if best is None or bad < best[0]: best = (bad, at, seed)
    R = np.random.RandomState(zlib.crc32(name.encode()))
    for (shoes, pitch, g, _, quick), at in zip(people, best[1]):
        S = [rate(one(shoes, on, 0.30 if step < 0.45 else 0.36), pitch) for on in STEPS[shoes]]; last = -1
        for i, t0 in enumerate(at):
            k = R.randint(len(S)); k = (k + 1) % len(S) if k == last else k; last = k; s = S[k] * 10 ** ((g + R.normal(0, 1.3) + (0.8 if i % 2 else -0.8)) / 20); a = int(t0 * SR) % n
            m = min(len(s), n - a); y[a:a + m] += s[:m]
            if m < len(s): y[:len(s) - m] += s[m:]
    # (one of them, walking alone at 0 dB, stands at WALKER: so three make 4.8 dB more, ten 10, and nobody is louder for being in the bigger loop)
    y *= 10 ** ((level + 10 * np.log10(E)) / 20) / phone(y); return held(y, ceil)
def loop(x, over):
    """a loop made by hand (v9.2): the take's last `over` s laid under its first in an equal-power crossfade"""
    k = int(over * SR); T = len(x); f = np.linspace(0, np.pi / 2, k)[:, None]; y = x[:T - k].copy(); y[:k] = x[:k] * np.sin(f) + x[T - k:] * np.cos(f); return y
def bed(x, at=-28, ceil=-8): return held(x * 10 ** (at / 20) / phone(x), ceil)
def side(x, p): a = np.pi / 4 * (1 + p); return np.concatenate([x[:, :1] * np.cos(a), x[:, :1] * np.sin(a)], 1) * np.sqrt(2)
def lay(y, x, at):
    """x laid into the loop y from `at` s, round its end"""
    n = len(y); a = int(at * SR) % n; m = min(len(x), n - a); y[a:a + m] += x[:m]
    if m < len(x): y[:len(x) - m] += x[m:]
def rooms(x, secs, first, hi, seed):
    """x heard back from empty rooms: only what comes back (a decaying field of its own echoes, `first` s late, dull)"""
    R = np.random.RandomState(seed); n = int(secs * SR); t = np.arange(n) / SR; ir = R.normal(0, 1, (n, 2)) * (10 ** (-3 * t / secs))[:, None] * np.minimum(1, t / 0.03)[:, None]
    for d, g in ((0.0, 5.0), (0.21, 3.2), (0.47, 1.8)): k = int(d * SR); ir[k:k + 40] += R.normal(0, 1, (40, 2)) * g      # (two walls across the slope answer apart)
    m = 1 << int(np.ceil(np.log2(len(x) + n))); X = np.fft.rfft(x[:, :1], m, axis=0); y = np.stack([np.fft.irfft(X[:, 0] * np.fft.rfft(ir[:, c], m), m)[:len(x) + n] for c in (0, 1)], 1)
    return np.concatenate([np.zeros((int(first * SR), 2)), band(y, 420, hi, 3)])
WALKER = -37      # (one person walking two metres off, as a phone plays them, dBFS over their whole walk. So low that no foot is held down by the limiter: a step is its first hundredth of a second)
def up():
    """FROM ABOVE: nearly nothing, and close. Still air (the hiss of the take that was refused, far down), a leaf on bark, near, once every few seconds and never where one waits for it, a tick of wood"""
    n = int(11.0 * SR); air = loop(band(take('v32.0/sound/film/raw/u54bup_a.mp3', 2), 200, 2600), 2.0)[:n]; y = air * 10 ** (-52 / 20) / phone(air); S = 'v32.0/sound/film/raw/u54stir_b.mp3'
    for a, b, at, g, p in ((0.29, 0.52, 0.55, -36, -0.55), (0.93, 1.16, 2.35, -31, 0.62), (1.16, 1.50, 4.60, -34, 0.40), (1.90, 2.45, 6.70, -33, -0.70), (0.50, 0.78, 9.30, -37, 0.15)): lay(y, side(shot(cut(S, a, b, 0.012, 0.10, 500), g), p), at)
    T = 'v32.0/sound/raw/u54btree_a.mp3'
    for a, b, at, g, p in ((7.06, 7.60, 3.55, -35, -0.35), (11.76, 12.30, 8.15, -37, 0.55)): lay(y, side(shot(cut(T, a, b, 0.004, 0.25, 400), g), p), at)
    return held(y * 10 ** (7 / 20), -3)      # (loud enough for a phone: the leaf by the lens a little under the music, the air under everything)
def insects():
    """THE LIVING NIGHT: the crickets of a take episode 4 had asked for and not used (a field of them between 3.5 and 8 kHz, no hum under it), its other take's frogs under them, a little to one side. What stops when the tree is near"""
    a = band(take('v26.0/sound/raw/x3crickets_b.mp3', 2), 1500); f = band(take('v26.0/sound/raw/x3crickets_a.mp3', 2), 450, 2600, 3); n = int(13.0 * SR); y = a[int(9 * SR):int(9 * SR) + n]; y = y / phone(y); g = f[int(1.5 * SR):int(1.5 * SR) + n]; g = side(g[:, :1], 0.45) / phone(g); return bed(loop(y + 0.42 * g, 2.0))
def day():
    """THE MORNING AT HIS FLAT: take a, whose birds are there (chirps at 1, 6 and 20 s, a koel's rising calls from 11 to 21; b has a rumble at 12), the town under it"""
    return bed(loop(band(take('v32.0/sound/film/raw/u54bday_a.mp3', 2), 190, 9000), 2.0))
def tube():
    """a fluorescent tube dying: out, on again 0.06 s after, out for good at 0.17"""
    t = cut('v28.0/sound/raw/u5lamptick_a.mp3', 0.07, 0.40, 0.002, 0.16, 300); y = np.zeros((int(0.62 * SR), 1))
    for r, g, at in ((1.0, 1.0, 0.0), (1.16, 0.45, 0.06), (0.93, 0.85, 0.17)): x = rate(t, r) * g; a = int(at * SR); y[a:a + len(x)] += x[:len(y) - a]
    return shot(ends(y, 0.001, 0.12), -16, -3)
F = 'v32.0/sound/film/raw/'
ME = {'w': 'made'}
SOUNDS = {
 # the three loops of the group's feet: shoes, how high, loudness, side, quick
 'u54bfew': dict(kind='loop', br='64k', where="the group's feet: three people walking (src/films/hear.mjs lays it by who walks in the picture)", why='made of single steps: one walker in each take', make=lambda: group('few', [('feet_b', 1.0, 0, 0, 1.0), ('sand_b', 0.94, -0.5, 0, 0.93), ('stop_a', 1.06, -1.0, 0, 1.06)], 8.4, 0.56, WALKER)),
 'u54bten': dict(kind='loop', br='64k', where="the group's feet: all ten of them walking", why='made of single steps', make=lambda: group('ten', [('feet_b', 1.0, 0, 0, 1.0), ('feet_a', 0.92, 0, 0, 0.95), ('sand_a', 1.0, -1, 0, 1.03), ('sand_b', 1.07, -1, 0, 0.98), ('slip', 0.96, 0, 0, 1.05), ('stop_a', 1.05, -1, 0, 0.92), ('stop_b', 0.9, 0, 0, 1.0), ('shoe', 1.0, -1.5, 0, 0.96), ('feet_b', 1.12, -1, 0, 1.08), ('slip', 1.1, -1, 0, 0.94)], 9.0, 0.56, WALKER)),
 'u54brun': dict(kind='loop', br='64k', where="ending D: the group's feet, running", why='made of single running steps (episode 5 chapter 2\'s man on a pavement, and this flow\'s two)', make=lambda: group('run', [('run_a', 1.0, 0, 0, 1.0), ('run_b', 1.0, 0, 0, 1.04), ('run_c', 1.0, 0, 0, 0.94), ('run_d', 1.05, 0, 0, 1.0), ('run_a', 0.9, 0, 0, 0.93), ('run_b', 1.12, -1, 0, 1.08), ('run_d', 0.92, -1, 0, 0.97), ('run_c', 1.08, -1, 0, 1.05)], 6.0, 0.355, WALKER + 4, -7)),
 'u54bins': dict(kind='bed', br='80k', where='THE LIVING NIGHT: the insects of the road, near. They stop where the tree is', why='x3crickets_b (episode 4 chapter 3, never used): a field of crickets with no hum under it, where a phone plays all of it; the road\'s own bed is mostly wind', make=insects),
 'u54bup': dict(kind='bed', br='64k', where='FROM ABOVE (the branch, the window with no glass): nearly nothing, and close', why='made: both takes came back as an even hiss', make=up),
 'u54bday': dict(kind='bed', br='64k', where='the mornings in his flat: birds, the town far below', why=day.__doc__.split(':', 1)[1].strip(), make=day),
 # one step, for whoever is near the lens (ctx.lib.people's `steps`): slippers on the footway, bare feet on his tiles
 **{'u54st%d' % (i + 1): dict(kind='fx', br='64k', where='one step on the footway, near', why='u54bfeet_b, one of its cleanest', make=lambda on=on: shot(one('feet_b', on, 0.36), -19, -3)) for i, on in enumerate((2.625, 3.285, 4.380, 7.615, 8.810))},
 **{'u54tl%d' % (i + 1): dict(kind='fx', br='64k', where='one bare step on his tiles', why='a single step asked for in an earlier chapter (u4tile, u5tile1)', make=lambda p=p, on=on: shot(dies(band(take(p)[int((on - 0.012) * SR):int((on + 0.32) * SR)], 130), 0.07, 0.06), -19, -3)) for i, (p, on) in enumerate((('v27.0/sound/raw/u4tile_a.mp3', 0.075), ('v28.0/sound/raw/u5tile1_a.mp3', 0.095), ('v27.0/sound/raw/u4tile_b.mp3', 0.065)))},
 'u54cloth1': dict(kind='fx', br='64k', where='somebody turns near the lens: a shirt', why='x2cloth_b (episode 4 chapter 2)', make=lambda: shot(cut('v25.0/sfx/raw/x2cloth_b.mp3', 0.0, 1.22, 0.05, 0.35, 260))),
 'u54cloth2': dict(kind='fx', br='64k', where='somebody turns near the lens: a shirt and a bag\'s strap', why='take a: two brushes, its body in the middle', make=lambda: shot(cut(F + 'u54cloth_a.mp3', 0.02, 1.18, 0.05, 0.3, 260))),
 'u54ryin1': dict(kind='fx', br='64k', where='THE BOY\'S BREATH, drawn, and held', why='ryin_b: 0.55 s of air, no voice in it, the word after it cut away', make=lambda: shot(cut(F + 'ryin_b.mp3', 0.04, 0.72, 0.14, 0.10, 450), -16)),
 'u54ryin2': dict(kind='fx', br='64k', where='the boy\'s breath, drawn, and held: another', why='ryin_c: shorter', make=lambda: shot(cut(F + 'ryin_c.mp3', 0.07, 0.54, 0.10, 0.08, 450), -16)),
 'u54ryout1': dict(kind='fx', br='64k', where='the boy lets his breath go', why='ryout_b: air only, falling', make=lambda: shot(cut(F + 'ryout_b.mp3', 0.01, 0.88, 0.04, 0.35, 350), -16)),
 'u54ryout2': dict(kind='fx', br='64k', where='the boy lets his breath go: another', why='ryout_c', make=lambda: shot(cut(F + 'ryout_c.mp3', 0.05, 0.72, 0.04, 0.28, 350), -16)),
 'u54ryfast': dict(kind='fx', br='64k', where='ending D: the boy\'s breath, quick', why='ryfast_c: in, out and in with no voice in it (a and b hum), as long as he takes between two lines', make=lambda: shot(cut(F + 'ryfast_c.mp3', 0.02, 0.94, 0.03, 0.08, 260), -16)),
 'u54pant': dict(kind='fx', br='64k', where='ending D: Uncle Benny sits on the road, breathing hard', why='u52pant_b (episode 5 chapter 2\'s man after a run): its four middle breaths, a sixth slower and lower for a man of sixty; the voiced groan at its end left out', make=lambda: shot(rate(cut('v30.0/sound/raw/u52pant_b.mp3', 0.80, 4.32, 0.02, 0.25, 130), 0.84), -16)),
 'u54zin': dict(kind='copy', of='u55zfeel', where='Zavier draws a slow breath by the nose', why='the finale\'s own (R198), his voice'),
 'u54zout': dict(kind='copy', of='u55zlet', where='Zavier lets a breath go', why='the finale\'s own (R198), his voice'),
 'u54stool': dict(kind='fx', br='48k', where='the stalls: a plastic stool pushed back, behind them', why='take a: the knock first, then the scrape', make=lambda: shot(cut(F + 'u54stool_a.mp3', 0.10, 1.30, 0.004, 0.25, 260))),
 'u54plate': dict(kind='fx', br='64k', where='the stalls: spoon and fork put down on a plate', why='take b: two clear clinks; a begins at 0.7 s', make=lambda: shot(cut(F + 'u54plate_b.mp3', 0.09, 0.98, 0.004, 0.25, 300))),
 'u54shut': dict(kind='fx', br='48k', where='a stall\'s shutter pulled down, far off', why='w4shutter_a (episode 4 chapter 1): its last three seconds, it rolls down and lands; its highs taken off and its landing softened, it stands across a road', make=lambda: shot(band(held(cut('v24.0/sfx/raw/w4shutter_a.mp3', 2.85, 5.95, 0.45, 0.5, 220) / loud(take('v24.0/sfx/raw/w4shutter_a.mp3')[int(2.9 * SR):int(4 * SR)]), 14), None, 2600), -14)),
 'u54tube': dict(kind='fx', br='64k', where='a stall\'s light goes out: a tube gone, back for a blink, gone', why='u5lamptick_a (episode 4 chapter 5): its one clean tick, three times over a sixth of a second as the light does it (b_worldv_village.js stalls54v), its hum taken off', make=tube),
 'u54car': dict(kind='fx', br='48k', where='one car far down the road, going away', why='take b: it comes, passes at 2.5 s and is gone by 7', make=lambda: shot(cut(F + 'u54car_b.mp3', 0.1, 6.9, 0.9, 1.6, 170))),
 'u54stir': dict(kind='fx', br='64k', where='leaves of one branch moving with no wind', why='take a: dry and near, it moves three times and stops', make=lambda: shot(cut(F + 'u54stir_a.mp3', 0.05, 2.75, 0.06, 0.5, 300))),
 'u54phone': dict(kind='fx', br='64k', where='ending D: a phone dropped on the path at the scream', why='take a: down, twice up, and a skid', make=lambda: shot(cut(F + 'u54phone_a.mp3', 0.165, 1.05, 0.002, 0.12, 250))),
 'u54wdip': dict(kind='fx', br='64k', where='the altar in the mornings: water touched in the brass bowl', why='take a: the bowl\'s own ring is in it', make=lambda: shot(cut(F + 'u54wdip_a.mp3', 0.05, 1.95, 0.01, 0.4, 250))),
 'u54dshut': dict(kind='fx', br='64k', where='his front door shut behind them', why='u55doorshut_b (the finale): a latch, then the door', make=lambda: shot(cut('v33.0/sound/raw/u55doorshut_b.mp3', 0.10, 1.45, 0.004, 0.4, 130))),
 'u54torch': dict(kind='copy', of='torchclick', where='ending D: a phone\'s torch switched on, one after another', why='episode 2\'s'),
 'u54koel': dict(kind='copy', of='u51koel', where='a koel, far (the mornings)', why='episode 5 chapter 1\'s'),
 'u54mynah': dict(kind='copy', of='u51mynah', where='mynahs in the trees below (the mornings; evening in ending D)', why='episode 5 chapter 1\'s'),
 'u54call': dict(kind='fx', br='64k', where='THE FENCE, FROM THE WINDOW: "Hello? Anybody home?" comes back from the empty rooms', why='made from his own take (js54f2): only what comes back of it, 0.24 s late, dull', make=lambda: shot(ends(rooms(band(take('../assets/audio-opus/js54f2.ogg'), 300), 1.7, 0.24, 2300, 54), 0.004, 0.6)[:int(3.6 * SR)], -14)),
}
def enc(n, x, br):
    """both files from the one master, put in the place of whatever was there (never written into: a build may share them by a hard link)"""
    ch = x.shape[1]; raw = x.astype(np.float32).tobytes(); r = []
    for d, ext, args in ((A, '.mp3', ['-c:a', 'libmp3lame', '-b:a', '128k' if ch > 1 else '96k', '-ar', '44100']), (O, '.ogg', ['-c:a', 'libopus', '-b:a', br, '-ar', '48000'])):
        p = os.path.join(d, n + ext); t = p + '.new' + ext; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-i', '-', '-map_metadata', '-1'] + args + [t], input=raw, check=True); os.replace(t, p); r.append(p)
    return r
def read(p):
    """as it is played: a file of one channel sounds in both ears at its own level (asked of ffmpeg in two it comes back 3 dB down)"""
    ch = int(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=channels', '-of', 'csv=p=0', p], capture_output=True, text=True, check=True).stdout.split()[0]); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).astype(np.float64); y = band(x, 150, order=4); e = loud(y); k = int(.05 * SR); c = np.cumsum(np.concatenate([[0], (y ** 2).mean(1)])); w = (c[k:] - c[:-k]) if len(y) > k else np.array([1.0]); return dict(secs=len(x) / SR, peak=db(np.abs(x).max()), phone=db(np.sqrt((y ** 2).mean())), loud=db(e), hit=round(float(np.argmax(w)) / SR + 0.025, 2), kb=os.path.getsize(p) / 1024)
if __name__ == '__main__':
    P = os.path.join(H, '..', 'picks.json'); K = json.load(open(P)); only = sys.argv[1:]; tot = [0, 0, 0]
    for n, s in SOUNDS.items():
        if only and n not in only: continue
        if s['kind'] == 'copy':
            for d, ext in ((A, '.mp3'), (O, '.ogg')): q = os.path.join(d, n + ext); open(q + '.new', 'wb').write(open(os.path.join(ROOT, 'assets', 'audio' if ext == '.mp3' else 'audio-opus', s['of'] + ext), 'rb').read()); os.replace(q + '.new', q)
            f = [os.path.join(A, n + '.mp3'), os.path.join(O, n + '.ogg')]
        else:
            x = s['make'](); x = np.concatenate([x[-PAD:], x, x[:PAD]]) if s['kind'] in ('loop', 'bed') else x; f = enc(n, x, s['br'])
        lim = max(HELD) if HELD else 0; HELD.clear(); m, o = read(f[0]), read(f[1]); tot = [tot[0] + m['kb'], tot[1] + o['kb'], tot[2] + o['secs']]
        print('%-10s %-5s %6.2f s | ogg %5.1f KB peak %5.1f phone %5.1f loudest %5.1f at %.2f | mp3 %5.1f KB loudest %5.1f | held by %.1f dB' % (n, s['kind'], o['secs'], o['kb'], o['peak'], o['phone'], o['loud'], o['hit'], m['kb'], m['loud'], lim), flush=True)
        K[n] = {k: v for k, v in dict(kind=s['kind'], made='film', where=s['where'], why=s['why'], hit=o['hit'] if s['kind'] == 'fx' else None, **({'from': s['of']} if 'of' in s else {})).items() if v is not None}
    if not OUT or os.environ.get('PICKS'): open(P + '.new', 'w', encoding='utf-8').write(json.dumps(K, indent=1, ensure_ascii=False) + '\n'); os.replace(P + '.new', P)
    print('all: opus %.0f KB, mp3 %.0f KB, %.0f s' % tuple(tot[1:2] + tot[:1] + tot[2:]))
