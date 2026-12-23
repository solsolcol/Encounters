"""v33.0 · episode 5 chapter 5, THE STREET HEARD (R153 and R159 of docs/V33.0-E5C5-PLAN.md, 23 Dec 2026: a city bus, tuk-tuks, food stalls and more cars on the Bangkok
street of the opening film; his standing rule: every place is full of sound, and what passes close is heard passing).
    OUT=<scratch> python3 -I masters/v33.0/sound/street/make.py [name ...]
Each is made to the picture it plays under: it passes at a stated second of its own file (HIT), on the side it passes on, at the pace the traffic's own row and the lens's own
track give it (parts/b_world.js TRAF55; the lens read off the film, 5 a second). Worked out on build 167's staging:
  the bus       12.4 m to the right of the cab at second 31.01 of the film (closing at 15 m a second; the lens in the cab, looking ahead)
  the tuk-tuk   17.2 m to the right at 32.37, behind the bus (closing at 17)
  the car       the dark one, 8.5 m behind the lens at 42.56, right to left as the lens looks at the hotel (closing at 11); the pale one at 21.16, 16 m, right to left
  the grill     2.1 m behind the lens at 10.25, left to right, the cab creeping past it at 2.4 m a second
  the stall     the noodle tables 8.1 m behind on the left as the film opens, the next 4.0 m on the left at 7.0
A take is one place's loudness and one side; what is laid on it here: the side it passes on, by the angle it stands at (equal power, never harder than three quarters to a side),
its swell brought half the way to what that distance and pace give (a take passes closer and faster than the bus does), the cab's glass over what is heard from inside it, and for
the stall its spoons held under its talk so the talk is there at all. The bus and the tuk-tuk are gone before the driver speaks (33.31). Then levelled as encode.py's one-shots (the loudest 50 ms at the level named, peaks held at -2 by the numpy
limiter, ../../v26.0/sound/level_fx.py) and encoded as it encodes: mp3 128k 44.1 kHz, Opus 96k 48 kHz, each from the one levelled master, measured after.
Sources: ../raw/*.mp3 (ElevenLabs' eleven_text_to_sound_v3, sfx.json the words, sessions.json the takes); the car is the third of the opening taxi's own four takes (22 Dec)."""
import json, os, subprocess, sys, tempfile
import numpy as np
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..', '..')); M = os.path.join(ROOT, 'masters'); RAW = os.path.join(R, '..', 'raw')
OUT = os.environ.get('OUT'); A = os.path.join(OUT, 'audio') if OUT else os.path.join(ROOT, 'assets', 'audio'); O = os.path.join(OUT, 'audio-opus') if OUT else os.path.join(ROOT, 'assets', 'audio-opus')
os.makedirs(A, exist_ok=True); os.makedirs(O, exist_ok=True); TMP = tempfile.mkdtemp(prefix='u55street_', dir=os.environ.get('TMPDIR', '/tmp')); SR = 48000
def rd(n):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(RAW, n + '.mp3'), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).astype(np.float64)
def box(q, k):                                                   # a running mean over k samples, centred
    c = np.cumsum(np.concatenate([[0.0], q])); n = len(q); a = np.clip(np.arange(n) - k // 2, 0, n); b = np.clip(np.arange(n) - k // 2 + k, 0, n); return (c[b] - c[a]) / k
def env(x, w=0.12):                                              # a sound's loudness, smoothed over w seconds
    return np.sqrt(np.maximum(box((x ** 2).reshape(len(x), -1).mean(1), max(1, int(w * SR))), 0) + 1e-14)
def cut(x, fc, order=1):                                         # the cab's glass: highs taken down over fc
    F = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F / (np.sqrt(1 + (f / fc) ** 2) ** order)[:, None], len(x), axis=0)
def low(x, fc):                                                  # what a room's or a road's rumble is under fc, taken off
    F = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F * (f / np.sqrt(f ** 2 + fc ** 2))[:, None], len(x), axis=0)
def side(m, p):                                                  # one channel's sound laid at p (-1 left, 1 right), a moment at a time, equal power
    a = np.pi / 4 * (1 + np.clip(p, -0.75, 0.75)); return np.stack([m * np.cos(a), m * np.sin(a)], 1) * np.sqrt(2)
def fades(x, i, o):
    n, k = int(i * SR), int(o * SR); w = np.ones(len(x)); w[:n] = np.sin(np.pi / 2 * np.arange(n) / n) ** 2; w[-k:] = np.cos(np.pi / 2 * np.arange(k) / k) ** 2; return x * w[:, None]
def blat(m, k=0.55):
    """an open exhaust's rasp: the take's note sits at 150 to 300 Hz, under what a phone's speaker plays, so its own 110 to 700 Hz driven hard gives the harmonics it would have, over 380 Hz, with the
       same putter in them, laid in under it (encode.py's HARM, by another road; the take itself is whole)"""
    F = np.fft.rfft(m); f = np.fft.rfftfreq(len(m), 1 / SR); b = np.fft.irfft(F * ((f > 110) & (f < 700)), len(m)); e = env(b[:, None], 0.3); h = np.tanh(3.2 * b / np.maximum(e, 1e-5) / 1.6) * e
    H = np.fft.rfft(h); return m + k * np.fft.irfft(H * (f / np.sqrt(f ** 2 + 420.0 ** 2)) ** 3 / (1 + (f / 4200.0) ** 4), len(m))
def passing(take, hit, secs, d, v, sgn, way, share=0.5, glass=0, floor=70, rasp=0, out=0.7):
    """a thing going by: the take's own loudest moment set at `hit` of a file `secs` long; d metres off, closing at v; `way` 'ahead' (it comes from ahead on one side, sgn 1 right,
       and falls behind) or 'across' (from one side of the picture to the other, sgn 1 from the right to the left)"""
    x = rd(take).mean(1); x = blat(x, rasp) if rasp else x; e = env(x[:, None], 0.25); tp = int(np.argmax(e)); a = tp - int(hit * SR); n = int(secs * SR)
    y = np.zeros(n); s0, s1 = max(0, a), min(len(x), a + n); y[s0 - a:s1 - a] = x[s0:s1]
    t = np.arange(n) / SR - hit; dx = v * t; r = np.sqrt(d * d + dx * dx); want = d / r
    ey = env(y[:, None], 0.25); ey = ey / ey.max(); g = np.clip((want / np.maximum(ey, 1e-4)) ** share, 0.2, 5.0); g = box(g, SR // 8); g[:SR // 16] = g[SR // 16]; g[-SR // 16:] = g[-SR // 16]; y = y * g
    p = (sgn * d / r) if way == 'ahead' else (-sgn * dx / r)
    if glass: y = cut(y[:, None], glass)[:, 0]
    y = low(y[:, None], floor)[:, 0]
    return fades(side(y, 0.75 * p), 0.35, out)
def grill():
    """the sizzle alone (the take's first 7.3 s: its tongs strike after), swelling and falling as the cab creeps past it, from the left of the picture to the right behind the lens"""
    x = rd('u55grill_b')[int(0.4 * SR):int(7.2 * SR)]; hit = 2.55; n = int(5.4 * SR); x = low(x[:n], 220).mean(1); t = np.arange(n) / SR - hit; dx = 2.36 * t; r = np.sqrt(2.1 ** 2 + dx * dx)
    e = env(x[:, None], 0.5); x = x / np.maximum(e, np.median(e) * 0.5) * np.median(e)                       # (level through: its swell is the pass's own)
    return fades(side(x * (2.1 / r), 0.75 * dx / r), 0.3, 0.9)
def stall():
    """the noodle tables on the left: near as the film opens, the next set nearer as the lens goes by it at 7.0 (this file starts at 0.05 of the film)"""
    x = rd('u55stall_a')[int(0.2 * SR):int(8.1 * SR)]; x = low(x, 160); n = len(x); e = env(x, 0.02); med = np.median(env(x, 0.4)); th = med * 2.2                       # spoons and bowls held to under a third of what they strike over the talk
    g = np.where(e > th, (th / e) ** 0.62, 1.0); k = SR // 100; g = box(g, k); g[:k] = g[k]; g[-k:] = g[-k]; x = x * g[:, None]
    T = np.arange(n) / SR + 0.05; LX = np.interp(T, [0, 1.2, 2, 3, 4, 5, 5.8, 6.4, 7.0, 7.65], [-137.86, -137.52, -136.66, -133.78, -129.2, -123.35, -118.0, -113.75, -109.35, -104.5]); LZ = np.interp(T, [0, 4, 5.8, 7.65], [97.04, 96.72, 96.29, 95.78]); LY = np.interp(T, [0, 4, 5.8, 7.0, 7.65], [0, 0.77, 2.29, 3.87, 4.95])
    a = 1 / np.sqrt((LX + 144.2) ** 2 + (LZ - 91.95) ** 2 + LY ** 2) + 1 / np.sqrt((LX + 109.5) ** 2 + (LZ - 91.95) ** 2 + LY ** 2); a = a / a.max()
    y = side(x.mean(1), np.full(n, -0.5)) * 0.8 + x * 0.35                                                    # (on the left, its own small width kept)
    return fades(y * a[:, None], 0.8, 0.45)
# name: (how it is made, the level of its loudest 50 ms in dBFS)
MAKE = {
 'u55buspass': (lambda: passing('u55buspass_b', 2.4, 5.0, 12.4, 15.0, 1, 'ahead', 0.5, 2600, 70, 0, 1.6), -15),
 'u55tukpass': (lambda: passing(TUK, 2.2, 3.7, 17.2, 17.0, 1, 'ahead', 0.5, 3200, 70, 1.9, 1.2), -15),
 'u55carfar':  (lambda: passing('u55carby_a', 1.9, 4.4, 8.5, 11.0, 1, 'across', 0.5, 0), -15),
 'u55grill':   (grill, -15),
 'u55stall':   (stall, -17),
}
TUK = os.environ.get('TUK', 'u55tukpass_d')
def peak(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'], capture_output=True).stdout; return 20 * np.log10(np.abs(np.frombuffer(r, np.float32)).max() + 1e-12)
if __name__ == '__main__':
    for n in (sys.argv[1:] or MAKE):
        f, lv = MAKE[n]; y = f(); w = os.path.join(TMP, n + '.wav'); lw = os.path.join(TMP, n + '_l.wav'); (y / max(1.0, np.abs(y).max() * 1.05)).astype(np.float32).tofile(w + '.f32')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', w + '.f32', w], check=True); os.remove(w + '.f32')
        subprocess.run([sys.executable, '-I', os.path.join(M, 'v26.0', 'sound', 'level_fx.py'), w, lw, str(lv), '-2'], check=True)
        m, o = os.path.join(A, n + '.mp3'), os.path.join(O, n + '.ogg')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lw, '-ac', '2', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', m], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lw, '-ac', '2', '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '96k', '-ar', '48000', o], check=True)
        print('%-12s %.2f s  mp3 peak %5.1f  ogg peak %5.1f' % (n, len(y) / SR, peak(m), peak(o)), flush=True)
