#!/usr/bin/env python3
"""v31.0 · THE CHANTS' CAPTIONS TIMED ON THEIR BREATHS (v21.31: "timed on the take's breaths from the line's own start"):
    python3 -I masters/v31.0/voices/chantcaps.py [--write]     (from the repo root, once chain.py has made the files)
For each Pali line of masters/v31.0/script/lines.json (`chant`, `captions`) its shipped take (assets/audio-opus/<key>.ogg)
is read in 20 ms frames; its pauses are the runs of frames 30 dB or more under its own loud frames (the 95th percentile)
lasting 0.12 s or more inside the voice; a chant of N caption lines takes the N-1 pauses nearest the places its lines
would part by their length, each pause used once, and each caption line after the first begins where its pause ends
(the breath taken, the next words begun). The first begins at the voice's own start. Writes the third value of each
`captions` row (seconds from the line's start); prints each and the pause it stands on."""
import json, os, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
LJ = os.path.join(HERE, '..', 'script', 'lines.json')
src = open(LJ, encoding='utf-8').read(); S = json.loads(src)
assert json.dumps(S, indent=2, ensure_ascii=False) + '\n' == src, 'lines.json is not in its own shape'
SR = 16000; W = int(SR * 0.02)
def frames(path):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                                     capture_output=True, check=True).stdout, dtype=np.float32)
    return 20 * np.log10(np.maximum(np.array([np.sqrt(np.mean(x[i:i + W].astype(np.float64) ** 2)) for i in range(0, len(x) - W, W)]), 1e-9))
for r in S['lines']:
    if not r.get('chant') or not r.get('captions'): continue
    p = os.path.join(ROOT, 'assets', 'audio-opus', r['key'] + '.ogg')
    if not os.path.exists(p): print(r['key'], 'no take yet'); continue
    d = frames(p); loud = np.percentile(d, 95); on = d > loud - 30
    idx = np.where(on)[0]; v0, v1 = int(idx[0]), int(idx[-1])
    gaps, i = [], v0
    while i <= v1:
        if not on[i]:
            j = i
            while j <= v1 and not on[j]: j += 1
            if (j - i) * 0.02 >= 0.12: gaps.append((i * 0.02, j * 0.02))
            i = j
        else: i += 1
    C = r['captions']; n = sum(len(c[0]) for c in C); want, acc = [], 0
    for c in C[:-1]: acc += len(c[0]); want.append(v0 * 0.02 + (v1 - v0) * 0.02 * acc / n)
    used, at = set(), [round(v0 * 0.02, 2)]
    for w in want:
        best = min((g for g in range(len(gaps)) if g not in used), key=lambda g: abs((gaps[g][0] + gaps[g][1]) / 2 - w), default=None)
        if best is None: at.append(round(w, 2)); continue
        used.add(best); at.append(round(gaps[best][1], 2))
    at = sorted(at)
    for c, a in zip(C, at):
        if len(c) > 2: c[2] = a
        else: c.append(a)
    print(r['key'], 'voice %.2f-%.2f s;' % (v0 * 0.02, v1 * 0.02), 'pauses', [(round(a, 2), round(b, 2)) for a, b in gaps], '-> lines begin at', at)
out = json.dumps(S, indent=2, ensure_ascii=False) + '\n'
if '--write' in sys.argv and out != src: open(LJ, 'w', encoding='utf-8').write(out); print('lines.json written')
