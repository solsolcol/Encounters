#!/usr/bin/env python3
# splicefind.py <made.wav> <seconds to add> [--from S] [--to S] [--max N]: where a made piece of music can be lengthened from its own body without a seam (encode.py splice: at b it goes
# back to a and runs on). Every pair (a, b) whose b - a fits is read: how alike the two moments sound (the log spectrum of the 1.5 s round each, in 48 bands: 1 is the same), how far apart
# their levels are (dB), and how well their beats agree (the onset envelopes of the 3 s round each, correlated), and the best are printed: a cut is taken by these numbers, then heard.
import sys, subprocess, itertools
import numpy as np
a = sys.argv[1:]; f, add = a[0], float(a[1]); opt = dict(zip(a[2::2], a[3::2])); sr = 24000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); D = len(x) / sr
hop = sr // 20; n = 2048; W = np.hanning(n); fr = np.stack([x[i:i + n] * W for i in range(0, len(x) - n, hop)]); S = np.abs(np.fft.rfft(fr, axis=1)) ** 2
fq = np.fft.rfftfreq(n, 1 / sr); ed = np.geomspace(60, 11000, 49); B = np.stack([S[:, (fq >= lo) & (fq < hi)].sum(1) if ((fq >= lo) & (fq < hi)).any() else np.zeros(len(S)) for lo, hi in zip(ed[:-1], ed[1:])], 1)
L = 10 * np.log10(B + 1e-9); lev = 10 * np.log10(S.sum(1) + 1e-9); on = np.maximum(0, np.diff(L, axis=0, prepend=L[:1])).mean(1); on -= on.mean()
def win(t, w): i = int(round(t * 20)); k = int(w * 10); return slice(max(0, i - k), i + k)
def spec(t): return L[win(t, 1.5)].mean(0)
t0, t1 = float(opt.get('--from', 2.0)), float(opt.get('--to', D - 6.0)); ts = np.arange(t0, t1, 0.25); SP = np.stack([spec(t) for t in ts]); SP = SP - SP.mean(1, keepdims=True); SP /= np.linalg.norm(SP, axis=1, keepdims=True); LV = np.array([lev[win(t, 1.5)].mean() for t in ts]); med = np.median(LV)
out = []
for i, j in itertools.combinations(range(len(ts)), 2):
    d = ts[j] - ts[i]
    if not (6 <= d <= max(8, add * 1.25)): continue
    if LV[i] < med - 7 or LV[j] < med - 7: pass
    c = float(SP[i] @ SP[j]); dl = abs(LV[i] - LV[j])
    if c < 0.86 or dl > 2.5: continue
    # the beat: the best small shift of the join, within 0.25 s, by the onsets
    oa = on[win(ts[i], 3)]; best = (-1, 0)
    for k in range(-5, 6):
        ob = on[win(ts[j] + k / 20, 3)]; m = min(len(oa), len(ob)); r = float(np.dot(oa[:m], ob[:m]) / (np.linalg.norm(oa[:m]) * np.linalg.norm(ob[:m]) + 1e-9))
        if r > best[0]: best = (r, k / 20)
    out.append((c * 1.0 + 0.35 * best[0] - 0.05 * dl, ts[i], ts[j] + best[1], c, dl, best[0]))
out.sort(reverse=True); print('%s %.1f s, level (median) %.1f dB' % (f.split('/')[-1], D, med)); shown = []
for s, p, q, c, dl, r in out:
    if any(abs(p - u) < 2 and abs(q - v) < 2 for u, v in shown): continue
    shown.append((p, q)); print('  %6.2f .. %6.2f  adds %5.2f   alike %.3f  level %.2f dB  beat %.2f' % (p, q, q - p, c, dl, r))
    if len(shown) >= int(opt.get('--max', 10)): break
