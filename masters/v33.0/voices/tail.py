#!/usr/bin/env python3
"""v33.0 · A LAST WORD LET GO (the new script, 22 Dec 2026): eleven_v3 stops a file inside its last vowel now and then ("...what I asked you to do."), and
there is no paying for another reading while the account is out of credits. The voice's own last pitch periods are carried on for `secs`, falling away as a
voice does: the last 40 ms' period found by its own likeness, repeated, each joined to the last over a quarter of a period. `tail.py zv55c2:c:e ...`
reads raw/<key>_<from>.mp3 and writes raw/<key>_<to>.mp3 (a new letter: the reading itself is kept as it came)."""
import os, subprocess, sys, numpy as np
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'raw'); SR = 44100
for a in sys.argv[1:]:
    k, f, t = a.split(':')[:3]; secs = float(a.split(':')[3]) if a.count(':') > 2 else 0.2
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{R}/{k}_{f}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(np.float64)
    x = x[:len(x) - int(0.004 * SR)]; seg = x[-int(0.05 * SR):]; lo, hi = int(SR / 260), int(SR / 65)
    best = max(range(lo, hi), key=lambda p: float(np.dot(seg[p:], seg[:-p]) / (np.linalg.norm(seg[p:]) * np.linalg.norm(seg[:-p]) + 1e-12)))
    c = float(np.dot(seg[best:], seg[:-best]) / (np.linalg.norm(seg[best:]) * np.linalg.norm(seg[:-best]))); ov = best // 4; y = x.copy()
    n = int(secs * SR / best) + 1; per = x[-best - ov:]
    for i in range(n):
        w = np.linspace(0, 1, ov); y[-ov:] = y[-ov:] * (1 - w) + per[:ov] * w; y = np.concatenate([y, per[ov:]])
    m = len(y) - len(x); g = np.cos(np.linspace(0, np.pi / 2, m)) ** 1.6; y[len(x):] *= g
    p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '192k', f'{R}/{k}_{t}.mp3'], input=y.astype(np.float32).tobytes(), capture_output=True)
    print(k, f, '->', t, 'pitch %.0f Hz, likeness %.2f, %.2f s carried on' % (SR / best, c, m / SR), p.stderr.decode()[:100])
