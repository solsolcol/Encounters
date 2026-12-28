#!/usr/bin/env python3
"""v29.0 · R68: HOW DRAMATIC A TAKE IS, MEASURED (a session has no ears): for each mp3 given, its length, its pitch's
median (Hz) and spread (the 10th to 90th percentile, semitones: a flat reading is under about 4), its loudness's spread over
its voiced frames (dB, 10th to 90th), and its end (clean: silent or 12 dB under its body). Used to screen the dramatic pass's
takes against the first pass's (voices/raw) and to pick the most alive of a line's takes with a clean end.
    python3 -I masters/v29.0/voices/expr.py <file.mp3> ...
"""
import sys, subprocess, numpy as np
SR = 16000
def load(p):
    b = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(b, np.float32)
def f0(fr):
    fr = fr - fr.mean(); ac = np.correlate(fr, fr, 'full')[len(fr) - 1:]
    if ac[0] < 1e-6: return None
    lo, hi = int(SR / 300), int(SR / 65); i = lo + int(np.argmax(ac[lo:hi]))
    return SR / i if ac[i] / ac[0] > 0.5 else None
def measure(x):
    pk = float(np.max(np.abs(x))) or 1.0; ps, db = [], []
    for i in range(0, len(x) - 640, 320):
        fr = x[i:i + 640]; r = float(np.sqrt(np.mean(fr ** 2)))
        if r < pk * 0.05: continue
        db.append(20 * np.log10(r / pk)); f = f0(fr)
        if f: ps.append(f)
    v = np.array(ps); st = 12 * np.log2(v / np.median(v)) if len(v) else np.array([0.0])
    d = np.array(db) if db else np.array([0.0])
    fr = [20 * np.log10(np.sqrt(np.mean(x[i:i + 320] ** 2)) / pk + 1e-9) for i in range(0, len(x) - 320, 320)]
    tail = float(np.mean(fr[-3:])); body = float(np.percentile(fr, 90))
    return dict(secs=round(len(x) / SR, 2), f0=round(float(np.median(v)), 1) if len(v) else None, pitchSpread=round(float(np.percentile(st, 90) - np.percentile(st, 10)), 1),
                loudSpread=round(float(np.percentile(d, 90) - np.percentile(d, 10)), 1), cleanEnd=bool(tail <= -45 or tail - body <= -12))
if __name__ == '__main__':
    for p in sys.argv[1:]: print(p.split('/')[-1], measure(load(p)))
