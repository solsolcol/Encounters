"""v34.0 · episode 5 chapter 5, HER STEPS AND HIS, ONE A FOOTFALL (24 Dec 2026, R207's second half: her walk was mended and her steps were still one
recording of a hurried walk, u55herwalk, seven steps at 171 a minute, laid under walks of 98 to 149: the feet heard went nearly twice as fast as the feet
seen, and his were not heard at all). The recording is kept and cut into its own steps; the films lay one on every footfall (c_yfilm.js footFall).
    OUT=<scratch> python3 -I masters/v33.0/sound/steps/make.py [name ...]
ON CARPET: the same take, masters/v33.0/sound/raw/u55herwalk_b.mp3 (slippers on a hotel's carpet), its five cleanest steps at their measured onsets
(left out: 1.015 s and 2.065 s, the two that ring longest into the next).
ON THE PORCH'S STONE AND THE LOBBY'S FLOOR: episode 5 chapter 1's shoes on a corridor's tiles, masters/v29.0/sound/raw/u51tilestep_b.mp3, its four strong
steps (its other three lie 7 to 14 dB under them, with the room's own noise), under names of this chapter's own (v7.1).
Each 12 ms before its onset, 0.30 s, faded over its last 0.13 s (an easy walk's steps are 0.4 to 0.6 s apart, a hurry's 0.35), mono (the film places them).
Levelled as encode.py's one-shots (the loudest 50 ms at the level named, peaks held at -2: ../../../v26.0/sound/level_fx.py), so no step is louder than
another in the file and the film alone says how loud each is; mp3 128k 44.1 kHz and Opus 96k 48 kHz from the one levelled master, measured after."""
import os, subprocess, sys, tempfile
import numpy as np
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..', '..')); M = os.path.join(ROOT, 'masters')
OUT = os.environ.get('OUT'); A = os.path.join(OUT, 'audio') if OUT else os.path.join(ROOT, 'assets', 'audio'); O = os.path.join(OUT, 'audio-opus') if OUT else os.path.join(ROOT, 'assets', 'audio-opus')
os.makedirs(A, exist_ok=True); os.makedirs(O, exist_ok=True); TMP = tempfile.mkdtemp(prefix='u55steps_', dir=os.environ.get('TMPDIR', '/tmp'))
CARPET, TILE = 'v33.0/sound/raw/u55herwalk_b.mp3', 'v29.0/sound/raw/u51tilestep_b.mp3'
PICKS = {'u55carp1': (CARPET, 0.620, -15), 'u55carp2': (CARPET, 1.365, -15), 'u55carp3': (CARPET, 1.720, -15), 'u55carp4': (CARPET, 2.400, -15), 'u55carp5': (CARPET, 2.680, -15),
         'u55tile1': (TILE, 0.340, -15), 'u55tile2': (TILE, 1.445, -15), 'u55tile3': (TILE, 2.500, -15), 'u55tile4': (TILE, 3.515, -15)}
run = lambda *a: subprocess.run(list(a), check=True)
def pcm(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], capture_output=True).stdout, np.float32)
def read(p):
    x = pcm(p); w = 2400; e = np.array([np.sqrt((x[i:i + w] ** 2).mean()) for i in range(0, max(1, len(x) - w), 240)]); q = np.array([np.sqrt((x[i:i + 96] ** 2).mean()) for i in range(0, len(x) - 96, 96)])
    F = np.abs(np.fft.rfft(x)) ** 2; f = np.fft.rfftfreq(len(x), 1 / 48000)
    return f'{len(x) / 48000:.2f} s, peak {20 * np.log10(abs(x).max() + 1e-9):5.1f}, loudest 50 ms {20 * np.log10(e.max() + 1e-9):5.1f}, on at {1000 * 0.002 * int(np.argmax(q > q.max() * 0.3)):3.0f} ms, over 150 Hz {100 * F[f > 150].sum() / F.sum():3.0f} %'
only = set(sys.argv[1:])
for n, (src, s, lv) in PICKS.items():
    if only and n not in only: continue
    w, l = os.path.join(TMP, n + '_w.wav'), os.path.join(TMP, n + '_l.wav')
    run('ffmpeg', '-v', 'error', '-y', '-i', os.path.join(M, src), '-af', f'highpass=f=70:poles=2,atrim=start={s - 0.012:.3f}:duration=0.30,asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st=0.17:d=0.13', '-ac', '1', '-ar', '48000', w)
    run('python3', '-I', os.path.join(M, 'v26.0/sound/level_fx.py'), w, l, str(lv), '-2')
    run('ffmpeg', '-v', 'error', '-y', '-i', l, '-ac', '1', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', os.path.join(A, n + '.mp3'))
    run('ffmpeg', '-v', 'error', '-y', '-i', l, '-ac', '1', '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '96k', '-ar', '48000', os.path.join(O, n + '.ogg'))
    print(f'{n:9s} mp3 {read(os.path.join(A, n + ".mp3"))}\n          ogg {read(os.path.join(O, n + ".ogg"))}', flush=True)
