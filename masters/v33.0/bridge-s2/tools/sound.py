#!/usr/bin/env python3
"""sound.py: the bridge into Season 2, its sound (docs/V34.0-S2-BRIDGE.md; the film's clock: parts/y_zbridge.js BR55). Everything is laid on that clock to the hundredth of a second.
   From three generated things (his line, the glass, one piece of music) and the game's own older sounds, copied under names of its own (another chapter's name cued here would make that sound everybody's download).
     python3 -I sound.py            -> <OUT>/audio/*.mp3, <OUT>/audio-opus/*.ogg, <OUT>/preview.mp3 (the whole film's mix, the game's duck and hush laid on), the measures
   SRC: the generated takes (line-a, music-b, thru-b, pane-a, pane-b .mp3); A: assets/audio-opus"""
import os, re, subprocess, json
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.environ.get('SRC', HERE + '/snd/'); A = os.environ.get('A', '/home/user/Encounters/assets/audio-opus/'); OUT = os.environ.get('OUT', HERE + '/out'); SR = 48000
for d in ('audio', 'audio-opus'): os.makedirs(OUT + '/' + d, exist_ok=True)
T = dict(k1=4.2, k2=5.9, k3=7.4, cross=10.9, first=14.6, burn=35.0, bell=37.3, line=39.5, line2=44.55, digits=46.2, each=0.26, white=50.4, cut=51.35, title=51.6, end=58.5)
def rd(f, ch=2):
    f = f if os.path.exists(f) else A + f + '.ogg'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'], capture_output=True).stdout; return np.frombuffer(r, np.float32).reshape(-1, ch).astype(np.float64)
db = lambda v: 20 * np.log10(np.maximum(v, 1e-7)); lin = lambda d: 10 ** (d / 20)
def filt(x, kind, f, n=2): return sosfilt(butter(n, f, kind, fs=SR, output='sos'), x, axis=0)
def st(x): return np.repeat(x[:, None], 2, 1) if x.ndim == 1 else x
def fade(x, a, b): x = x.copy(); n = int(a * SR); m = int(b * SR); 
FADE = None
def fades(x, a=0.0, b=0.0):
    x = x.copy(); n, m = int(a * SR), int(b * SR)
    if n: x[:n] *= (0.5 - 0.5 * np.cos(np.pi * np.arange(n) / n))[:, None]
    if m: x[-m:] *= (0.5 + 0.5 * np.cos(np.pi * np.arange(m) / m))[:, None]
    return x
def put(buf, x, at, g=1.0):
    i = int(round(at * SR)); 
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += g * x[:n]
def rms(x): return float(np.sqrt(np.mean(x ** 2)))
def act(x):                                                                       # its level while it sounds: the RMS of its louder 50 ms
    m = x.mean(1); h = int(.05 * SR); q = np.array([np.sqrt(np.mean(m[i:i + h] ** 2)) for i in range(0, max(1, len(m) - h), h)]); a = q[q > q.max() * 0.1]; return float(np.sqrt(np.mean(a ** 2)))
def limit(x, peak):                                                               # (ffmpeg's does not hold its limit: v10.7) a 4 ms look ahead, 90 ms back
    m = np.abs(x).max(1); w = int(.004 * SR); g = np.minimum(1.0, peak / np.maximum(m, 1e-9)); n = len(g); from_ = np.concatenate([g, np.ones(w)])
    g2 = np.min(np.lib.stride_tricks.sliding_window_view(from_, w + 1)[:n], axis=1); r = np.exp(-1 / (.09 * SR)); o = np.empty(n); v = 1.0
    for i in range(n): v = min(g2[i], 1 - (1 - v) * r) if g2[i] >= v else g2[i]; o[i] = v
    k = np.hanning(w | 1); k /= k.sum(); o = np.minimum(np.convolve(o, k, 'same'), g2); return x * o[:, None]
rg = np.random.default_rng(55)
def ir(secs, lp, hp=180, pre=.012):
    n = int(secs * SR); z = rg.standard_normal((n, 2)) * np.exp(-6.9 * np.arange(n) / n)[:, None]; z = filt(filt(z, 'low', lp), 'high', hp); z = np.concatenate([np.zeros((int(pre * SR), 2)), z]); return z / np.sqrt((z ** 2).sum(0))
HALL = ir(3.4, 4200); ROOM = ir(0.9, 6500)
def wet(x, h, k): x = st(x); y = np.stack([fftconvolve(x[:, c], h[:, c]) for c in (0, 1)], 1); y[:len(x)] = y[:len(x)] * k + x * (1 - 0.35 * k); y[len(x):] *= k; return y
def ring(f0, secs, parts, seed=0):                                                # glass struck: a plate's own notes, each dying at its own pace
    t = np.arange(int(secs * SR)) / SR; o = np.zeros(len(t)); r = np.random.default_rng(seed)
    for m, a, d in parts: o += a * np.sin(2 * np.pi * f0 * m * t + r.uniform(0, 6.28)) * np.exp(-t / d) * (1 + 0.25 * np.sin(2 * np.pi * r.uniform(3, 7) * t))
    return o
GLASS = [(1, .55, .75), (2.32, .5, .55), (4.25, .34, .34), (6.63, .22, .2), (9.4, .13, .11)]
S = {}
# ---- 1. the glass answering a knock: one drop of water into it, and its own ring
t = np.arange(int(.09 * SR)) / SR; bl = np.sin(2 * np.pi * np.cumsum(420 + 900 * (t / .09) ** 1.6) / SR) * np.exp(-t / .028) * (1 - np.exp(-t / .002)); d = np.zeros((int(2.4 * SR), 2)); put(d, st(bl), 0.0, .9); g = ring(1180, 2.2, GLASS, 3); put(d, st(filt(g[:, None], 'low', 7000)[:, 0]), 0.012, .30); d = wet(d, HALL, .75)[:int(2.6 * SR)]; S['u55brdrop'] = limit(fades(d, 0, .6), .82)
# ---- 2. the music: take b, held up where it began too soft to be heard, its last bar cut dead on the fire
m = rd(SRC + 'music-b.mp3'); at = T['k3'] + .05; off = 30.52 - (T['burn'] - at); m = m[int(off * SR):int(30.56 * SR)]; n = len(m); tt = at + np.arange(n) / SR
hp = filt(filt(m, 'high', 150), 'high', 150); h = int(.5 * SR); lv = np.array([rms(hp[max(0, i - h):i + h]) for i in range(0, n, SR // 10)]); want = np.interp(at + np.arange(len(lv)) / 10, [7.4, 9.5, 12, 14.6, 20, 26, 31, 34.2, 35], [-31, -26, -23, -22, -20.5, -18.5, -16.5, -14.0, -13.0])
up = np.clip(want - db(lv), -8, 12.0); up = np.convolve(np.pad(up, 12, 'edge'), np.ones(25) / 25, 'valid'); m = m * lin(np.interp(np.arange(n), np.arange(len(up)) * SR / 10, up))[:, None]
S['u55bridge'] = limit(fades(m, .5, .03), .80)
# ---- 3. through the glass: the hit at 0.34 s; what a phone can play of it is glass, water and air, not the deep part alone
u = np.zeros((int(6.2 * SR), 2)); x = rd(SRC + 'thru-b.mp3'); k = int(np.abs(x.mean(1)).argmax()); lo = filt(x, 'high', 38); lo = np.tanh(lo / np.abs(lo).max() * 2.6) * .62; put(u, lo, .34 - k / SR, .85); hi = filt(x, 'high', 180, 2); put(u, hi, .34 - k / SR, lin(-17) / max(act(hi), 1e-6) * .9)
w = rd(SRC + 'pane-b.mp3'); idx = np.arange(0, len(w) - 1, .55); w2 = np.stack([np.interp(idx, np.arange(len(w)), w[:, c]) for c in (0, 1)], 1); pk = int(np.abs(w2.mean(1)).argmax()); put(u, w2, .34 - pk / SR, lin(-15) / act(w2))
b = rd('u55bulge'); pk = int(np.abs(b.mean(1)).argmax()); b = b[max(0, pk - int(.5 * SR)):pk + int(1.0 * SR)]; put(u, fades(b, .3, .6), .34 - min(pk, int(.5 * SR)) / SR, lin(-20) / act(b))
sh = np.zeros((int(3.6 * SR), 2)); r = np.random.default_rng(9)
for i in range(26): q = ring(r.uniform(1500, 4200), .9, GLASS[:4], i) * np.exp(-i / 9); p = r.uniform(.15, .85); put(sh, np.stack([q * np.sqrt(1 - p), q * np.sqrt(p)], 1), .02 + (i / 26) ** 1.7 * 2.6, .10)
put(u, wet(sh, HALL, .8), .34, 1.0); S['u55brthru'] = limit(fades(u, .02, 1.2), .84)
# ---- 4. every pane going by: air and glass past his ear on its side, and in it half a second of that chapter's own sound, newest first
PASS = [('u55wall1', 0), ('u54plaugh', 0), ('u53slam', 0), ('u52phi1', 0), ('u51snap', 0), ('u5nagacry', 0), ('u4whisper', 0), ('x3chantfar', 0), ('lc2om', 0), ('w4thunder', 0), ('k5boxloop', 0), ('y4bell', 0), ('hanumanroar', 0), ('whispers', 0), ('eavebells', 0), ('e5march', 0), ('bikebell', 0), ('bushrustle2', 0), ('marchcall', 0), ('bootsmarch', 0), ('noteburn', 0), ('doorkeys', 0), ('cymbal', 0), ('fan', 0), ('fire', 0)]
rr = .94; a0 = (T['burn'] - T['first']) * (1 - rr) / (1 - rr ** 24); PT = [T['first'] + a0 * (1 - rr ** i) / (1 - rr) for i in range(25)]; base = T['first'] - .6; P = np.zeros((int((T['burn'] + .7 - base) * SR), 2)); pa, pb = rd(SRC + 'pane-a.mp3'), rd(SRC + 'pane-b.mp3')
def by(x, secs, side, bend):                                                      # a thing going past: nearer, past the ear on its side, away, its note falling as it goes
    n = int(secs * SR); y = x.mean(1); h = int(.04 * SR); e = np.convolve(y ** 2, np.ones(h), 'same'); c = int(e.argmax()); u = np.linspace(-1, 1, n); pos = c + np.cumsum(1 + bend * -np.tanh(u * 3)) - n / 2; y = np.interp(pos, np.arange(len(y)), y, 0, 0); env = np.where(u < 0, np.cos(np.pi / 2 * -u) ** 2.4, np.cos(np.pi / 2 * u) ** 1.7); pan = .5 + .42 * side * np.clip((u + 1) * .8, 0, 1); return np.stack([y * np.sqrt(1 - pan), y * np.sqrt(pan)], 1) * env[:, None]
for i, (nm, _) in enumerate(PASS):
    side = 1 if i % 2 else -1; gap = a0 * rr ** i; w = by(pb if i < 12 else pa, min(1.5, .55 + gap), side, .10); put(P, w, PT[i] - base - len(w) / SR / 2, lin(-19 + min(4, i * .2)) / act(w))
    z = filt(rd(nm), 'high', 140); z = by(z, min(1.7, .75 + gap * .7), side, .05); put(P, z, PT[i] - base - len(z) / SR / 2, lin(-20.5 + (1.5 if nm in ('u52phi1', 'lc2om', 'k5boxloop', 'u54plaugh') else 0)) / act(z))
P = wet(P, HALL, .30)[:len(P)]; fr = rd('fire'); fr = filt(fr, 'high', 90); put(P, fades(fr[SR:int(4.2 * SR)], 2.4, .05), T['burn'] - base - 3.15, lin(-19) / act(fr[SR:int(4 * SR)]))
bo = rd('u5togboom'); pk = int(np.abs(bo.mean(1)).argmax()); hit = np.tanh(filt(bo, 'high', 45) / np.abs(bo).max() * 2.0) * .8; put(P, hit, T['burn'] - base - pk / SR, .9); cy = rd('cymbal'); rev = cy[::-1][-int(1.9 * SR):]; put(P, fades(rev, 1.2, .01), T['burn'] - base - len(rev) / SR, lin(-19) / act(rev))
i0 = int((T['burn'] - base + .10) * SR); P[i0:] *= np.exp(-np.arange(len(P) - i0) / SR / .16)[:, None]; 
# (measured in the whole mix: as the panes crowd together their air above 3.5 kHz stood as strong as everything under it, a hiss on a phone's small speaker. A high shelf, 9 dB down over 3.6 kHz, laid in as they quicken: none of it at 24 s, all of it from 31 s)
def shelf(x, f, g_, q=.75):
    A_ = 10 ** (g_ / 40); w0 = 2 * np.pi * f / SR; al = np.sin(w0) / (2 * q); c = np.cos(w0); r2 = 2 * np.sqrt(A_) * al
    b0, b1, b2 = A_ * ((A_ + 1) + (A_ - 1) * c + r2), -2 * A_ * ((A_ - 1) + (A_ + 1) * c), A_ * ((A_ + 1) + (A_ - 1) * c - r2); a0, a1, a2 = (A_ + 1) - (A_ - 1) * c + r2, 2 * ((A_ - 1) - (A_ + 1) * c), (A_ + 1) - (A_ - 1) * c - r2
    return sosfilt(np.array([[b0 / a0, b1 / a0, b2 / a0, 1, a1 / a0, a2 / a0]]), x, axis=0)
tp = base + np.arange(len(P)) / SR; ks = np.interp(tp, [24.0, 31.0], [0, 1])[:, None]; P = P * (1 - ks) + shelf(P, 3600, -9) * ks
S['u55brpast'] = limit(P, .80)
# ---- 5. the quiet: one low note, the music's own first drone, held
x = rd(SRC + 'music-b.mp3')[int(1.2 * SR):int(8.0 * SR)]; x = filt(x, 'low', 900); x = x * np.interp(np.arange(len(x)), np.linspace(0, len(x), 14), [1 / max(rms(x[int(len(x) * i / 14):int(len(x) * (i + 1) / 14)]), 1e-6) for i in range(14)])[:, None]; L = int(16.9 * SR); y = np.zeros((L, 2)); X = int(1.4 * SR); p = 0      # (12.6 until R173: the quiet holds two lines now)
while p < L: put(y, fades(x, 1.4, 1.4), p / SR); p += len(x) - X
sb = np.sin(2 * np.pi * 73.42 * np.arange(L) / SR) * .5 + np.sin(2 * np.pi * 146.83 * np.arange(L) / SR) * .32 + np.sin(2 * np.pi * 220.0 * np.arange(L) / SR + .4) * .16 * (1 + .3 * np.sin(2 * np.pi * .21 * np.arange(L) / SR)); y = y / act(y) * lin(-25) + st(sb) * lin(-30)
# (heard on a phone: its speaker plays nothing under 150 Hz, and this note was nearly all under it. A body in the middle: the drone's own upper part, and its D and A an octave and two up, each a pair a hair apart, slow, soft as glass)
ph_ = lambda q: filt(filt(q, 'high', 150), 'high', 150); mid = np.zeros((L, 2)); xm = rd(SRC + 'music-b.mp3')[int(1.2 * SR):int(8.0 * SR)]; xm = filt(filt(xm, 'high', 260), 'low', 2200); xm = xm * np.interp(np.arange(len(xm)), np.linspace(0, len(xm), 14), [1 / max(rms(xm[int(len(xm) * i / 14):int(len(xm) * (i + 1) / 14)]), 1e-6) for i in range(14)])[:, None]; p = 0
while p < L: put(mid, fades(xm, 1.4, 1.4), p / SR); p += len(xm) - X
tq = np.arange(L) / SR; pad = np.zeros((L, 2))
for f, a_, w_ in ((293.66, .50, .11), (440.0, .36, .17), (587.33, .20, .07), (880.0, .07, .13)):
    e_ = .78 + .22 * np.sin(2 * np.pi * w_ * tq + f); pad += a_ * e_[:, None] * np.stack([np.sin(2 * np.pi * f * .9992 * tq), np.sin(2 * np.pi * f * 1.0009 * tq + .7)], 1)
mid = mid / act(mid) * lin(-24.5) + pad / act(pad) * lin(-24.0); y = y * .85 + wet(mid, HALL, .5)[:L]; y = wet(y, HALL, .4)[:L]; y = y / act(ph_(y)) * lin(-20.5); S['u55brlow'] = limit(fades(y, 1.6, .9), .80)      # (its level set last: the hall adds to it)
# ---- 6. a temple's bell, a long way off
b = rd('k5templebell'); b = filt(filt(b, 'low', 2600), 'high', 150); b = wet(b, HALL, 1.4)[:int(7.0 * SR)]; S['u55brbell'] = fades(b / act(b) * lin(-23), 0, 2.2)
# ---- 7. his line: take a (it ends clean; take b ends on signal), at the level his other lines in this chapter have
v = rd(SRC + 'line-a.mp3', 1); v = filt(v, 'high', 70); v = v[int(.045 * SR):]; v = np.concatenate([v, np.zeros((int(.05 * SR), 1))]); v = fades(v, .01, .03); v = v / act(v) * lin(-19.9); S['zv55s1'] = limit(v, lin(-3.5))
# (R173, "i am not sure whats on the phone at the ending shot?": the casebook's own next words, said over it. Take c: a clean end, 0.6 s tighter than a; b and d end on signal)
v = rd(SRC + 'line2-c.mp3', 1); v = filt(v, 'high', 70); v = v[int(.045 * SR):]; v = np.concatenate([v, np.zeros((int(.05 * SR), 1))]); v = fades(v, .01, .03); v = v / act(v) * lin(-19.9); S['zv55s2'] = limit(v, lin(-3.5))
# ---- 8. the number being pressed: eight key tones, the real ones, small and off in a room; then the white rising
N = np.zeros((int((T['cut'] - T['digits'] + .03) * SR), 2)); ROW, COL = [697, 770, 852, 941], [1209, 1336, 1477]
for i, c in enumerate([0, 4, 1, 7, 5, 2, 6, 3]): rw, co = (3, 1) if c == 0 else ((c - 1) // 3, (c - 1) % 3); tq = np.arange(int(.15 * SR)) / SR; q = (np.sin(2 * np.pi * ROW[rw] * tq) + .8 * np.sin(2 * np.pi * COL[co] * tq)) * np.minimum(1, tq / .008) * np.minimum(1, (.15 - tq) / .03); put(N, st(q), i * T['each'], lin(-27))
N = wet(filt(N, 'low', 2400), ROOM, .8)[:len(N)]; rv = cy[::-1][-int(1.25 * SR):]; put(N, fades(filt(rv, 'high', 300), .9, .01), len(N) / SR - len(rv) / SR, lin(-21) / act(rv)); gl = np.zeros((int(1.3 * SR), 2)); q = ring(587.33, 1.2, [(1, .5, 1), (2, .4, 1), (3, .2, .8)], 5)[::-1]; put(gl, st(q.copy()), 0, .12); put(N, fades(gl, .7, .01), len(N) / SR - 1.22, .8); S['u55brnum'] = limit(fades(N, .004, .012), .75)
# ---- 9. the season's name: the bell near, the ground under it, and the low note going out
Q = np.zeros((int(7.1 * SR), 2)); b = rd('k5templebell'); b = filt(b, 'high', 110); put(Q, b, 0, lin(-17) / act(b)); put(Q, np.tanh(filt(bo, 'high', 45) / np.abs(bo).max() * 2.2) * .7, -pk / SR + .0, .85); Q = wet(Q, HALL, .55)[:len(Q)]; put(Q, fades(S['u55brlow'][int(2 * SR):int(9 * SR)], .8, 4.5), 0, 1.15); S['u55brname'] = limit(fades(Q, 0, 3.2), .84)
# ================= written out: mp3 at 44.1 kHz, Opus at 48; and measured
KIND = {'zv55s1': 1}
ONLY = set(filter(None, os.environ.get('ONLY', '').split(',')))      # (only these written out: what has not changed keeps its shipped bytes)
for k, x in S.items():
    if ONLY and k not in ONLY: continue
    f = OUT + '/_.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', str(x.shape[1]), '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', f], input=x.astype(np.float32).tobytes(), check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', OUT + '/audio/' + k + '.mp3'], check=True); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '64k' if x.shape[1] == 1 else '128k' if k in ('u55bridge', 'u55brpast') else '96k', '-ar', '48000', OUT + '/audio-opus/' + k + '.ogg'], check=True)
os.remove(OUT + '/_.wav')
ph = lambda x: filt(filt(st(x[:, 0]) if x.shape[1] == 1 else x, 'high', 150), 'high', 150)
for k, x in S.items(): print('%-10s %5.2f s  level %.1f  through a phone %.1f  peak %.1f' % (k, len(x) / SR, db(act(x)), db(act(ph(x))), db(np.abs(x).max())))
# ================= the whole film's mix, as the game lays it: the cues of y_zbridge.js, the music and sounds closed down as the glass closes over him, held down under his line (0.28)
Y = open(os.environ.get('CLOCK', HERE + '/parts/y_zbridge.js'), encoding='utf-8').read(); cues = []
for a, nm, vol in re.findall(r"^\s*sfx\(([^,]+), '(\w+)', ([\d.]+)\);", Y, re.M): cues.append((eval(a.replace('T.', "T['").replace(" ", "'] ", 1) if ' ' in a else a.replace('T.', "T['") + ("']" if 'T.' in a else ''), {'T': T}), nm, float(vol)))
M = np.zeros((int((T['end'] + 1) * SR), 2)); V = M.copy(); MU = M.copy(); own = {}
for a, nm, vol in cues:
    x = S.get(nm); x = rd(nm) if x is None else st(x[:, 0]) if x.shape[1] == 1 else x; put(V if nm in ('zv55s1', 'zv55s2') else M, x, a, vol)
    if nm in ('u55bridge', 'u55brlow', 'u55brname'): put(MU, x, a, vol)
tt = np.arange(len(M)) / SR; ku = np.interp(tt, [0, T['cross'] + .08, T['cross'] + .5, T['cross'] + 1.6, T['first'] + .3], [0, 0, 1, 1, 0]) * .92; lo = filt(M, 'low', 446, 1); k2 = np.clip(ku / .92, 0, 1)[:, None]; M = M * (1 - k2) + lo * k2
dk = np.interp(tt, [T['line'] - .12, T['line'], T['line'] + 4.4, T['line'] + 4.8, T['line2'] - .12, T['line2'], T['line2'] + 5.8, T['line2'] + 6.4], [1, .28, .28, .5, .5, .28, .28, 1])[:, None]; X = M * dk + V * lin(2.5)
X = limit(X, .97); f = OUT + '/preview.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', f], input=X.astype(np.float32).tobytes(), check=True); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-map_metadata', '-1', '-b:a', '192k', OUT + '/preview.mp3'], check=True); os.remove(f)
Z = ph(X); print('the film second by second, through a phone (dBFS):'); print(' '.join('%d:%d' % (s, round(float(db(rms(Z[s * SR:(s + 1) * SR]))))) for s in range(0, int(T['end']) + 1)))
q = slice(int(T['line'] * SR), int((T['line'] + 4.3) * SR)); print('his line over what is under it: %.1f dB' % (db(rms(ph(V * lin(2.5))[q])) - db(rms(ph(M * dk)[q])))); print('the music alone, flight: %.1f dBFS (14.6 to 35 s)' % db(rms(ph(MU)[int(14.6 * SR):int(35 * SR)])), ' over full scale:', int((np.abs(X).max(1) > 1).sum()))
quiet = [round(s / 10, 1) for s in range(10, int(T['end'] * 10) - 14) if db(rms(X[int(s * SR / 10):int((s + 10) * SR / 10)])) < -46]; print('seconds with nothing to hear:', quiet[:20])
print('cues:', ', '.join('%.2f %s %.2f' % c for c in cues))
