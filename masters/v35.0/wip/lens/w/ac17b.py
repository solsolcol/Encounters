import os
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; p=A+'masters/v32.0/sound/music.sh'
s=open(p,encoding='utf-8').read(); i=s.index('python3 - "$O/u54mendA.wav" <<\'PY\'\n'); j=s.index('\nPY\n',i)+4
new='''python3 - "$O/u54mendA.wav" <<'PY'
# (its head 6 dB up to 10 s, eased off by 12.5; its few hard beats held at -2 dBFS by encode.py loud()'s own limiter: 5 ms ahead, 80 ms release)
import sys, numpy as np
from scipy.io import wavfile
sr, x = wavfile.read(sys.argv[1]); x = x.astype(np.float64) / (32768.0 if x.dtype == np.int16 else 1.0); y = x if x.ndim > 1 else x[:, None]; t = np.arange(len(y)) / sr
y = y * (10 ** (6 * (0.5 + 0.5 * np.cos(np.pi * np.clip((t - 10.0) / 2.5, 0, 1))) / 20))[:, None]; c = 10 ** (-2 / 20); win = int(0.005 * sr); need = np.minimum(1.0, c / np.maximum(np.abs(y).max(1), 1e-9))
lim = np.lib.stride_tricks.sliding_window_view(np.concatenate([need, np.ones(win - 1)]), win).min(axis=1); r = np.exp(-1 / (0.080 * sr)); g = np.empty(len(y)); cur = 1.0
for k in range(len(y)): v = lim[k]; cur = v if v < cur else v + r * (cur - v); g[k] = cur
y *= g[:, None]; print('  head lifted: the limiter took %.1f dB at most; peak %.2f dBFS' % (-20 * np.log10(g.min()), 20 * np.log10(np.abs(y).max()))); wavfile.write(sys.argv[1], sr, (y if x.ndim > 1 else y[:, 0]).astype(np.float32))
PY
'''
s=s[:i]+new+s[j:]; open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
open('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/w/lift.py','w').write(new.split("<<'PY'\n")[1].rsplit('PY\n',1)[0])
