#!/usr/bin/env python3
"""v34.0 · sound/breath/make.py · THEY BREATHE (R198, 24 Dec 2026: "Your job is to bring everything up to until dawn's standard").
A frightened person is never silent. Cheryl's and Zavier's small sounds between their lines, in their own voices
(eleven_v3, the finale's two voice ids: prompts.json, with each take's run), cut from the takes in raw/ (the picked ones: of the 84 made, those a sound is cut from) and made into the game's files.
    python3 -I masters/v33.0/sound/breath/make.py [name ...]        (from the repo root; no name = all)
A SOUND is one or more PIECES of a take ([file, from, to, how loud beside the others in dB, the rest after it in s]), cut where
the take is quiet, each eased in and out; 90 Hz high-passed; mono. Air, not voice: a "hhh" the model VOICED (a hum in a woman's
register reads as something else) was refused by measure (measure.py: the share of it that repeats at a pitch). The
transcriber (hear.py, heard.json) was asked of every finished one: it writes "Sigh", "Huh" or "Ah" of any breath, sounding or not, under its own
threshold of belief, and no word of any. An inhale is mostly the take's own acted tag before a word ("[shaky inhale] Okay."),
the word cut away.
LEVEL: as the finale's one-shots (../encode.py): the loudest 50 ms at -14 dBFS, peaks held at -2; how loud each is in the film is its cue's own.
Writes assets/audio/<name>.mp3 (128k, 44.1 kHz), assets/audio-opus/<name>.ogg (64k, 48 kHz), MADE.json (length, where its air is)."""
import json, os, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(H, '..', '..', '..', '..')); SR = 48000
PIECES = {
    # Cheryl
    'u55chcatch': [['chin2_a', 0.085, 0.36, 0, 0]],                                                     # a caught breath as the wall is struck
    'u55chcatchb': [['u55chcatch_c', 0.075, 0.335, 0, 0]],                                              # another, nearer the voice (the third blow at her mirror)
    'u55chshaky': [['weak2_c', 0.07, 0.585, 0, 0.0], ['weak2_c', 0.62, 1.09, 0, 0]],                    # a shaky breath out, and in again
    'u55chstart': [['chin2_a', 0.085, 0.36, 0, 0.20], ['weak2_a', 0.075, 0.47, -4, 0]],                 # a start: caught, held, let go
    'u55chstut': [['u55chstut_a', 0.815, 1.615, 0, 0]],                                                 # a small frightened sound, the voice catching once
    'u55chhh': [['weak2_a', 0.075, 0.735, 0, 0]],                                                       # let out in two (her legs gone weak)
    'u55chweak': [['u55chweak_b', 0.215, 1.27, 0, 0.0], ['u55chweak_b', 1.33, 1.93, 0, 0]],             # a long trembling breath out, a catch in it, and in
    'u55chhurry': [['u55chpanic_a', 0.085, 2.83, 0, 0]],                                                # quick breaths, hurrying out
    'u55chrelief': [['u55chrelief_c', 0.08, 1.03, 0, 0]],                                               # let go at last
    'u55chran': [['u55chhurry_b', 0.03, 1.665, 0, 0]],                                                  # out in the corridor: out, in, out (chran_a, over a third voiced, refused; and three seconds of heavy breathing said something else than fear)
    'u55chpanic': [['u55chpanic_b', 0.085, 2.05, 0, 0]],                                                # shaking him
    'u55chin': [['chin2_c', 0.085, 0.93, 0, 0]],                                                        # breath drawn to speak
    'u55chsniff': [['sniff2_c', 0.53, 0.79, 0, 0.09], ['weak2_b', 0.035, 0.56, 1, 0]],                  # a sniff, and the breath after tears
    # Zavier
    'u55zwake': [['u55ztake_a', 0.07, 0.42, 0, 0]],                                                     # his own sight again: caught, whole before the glimpse ends (a film's end takes its sounds away in 0.3 s)
    'u55zstep': [['u55zstep_a', 0.06, 0.98, 0, 0]],                                                     # following her in
    'u55zfeel': [['feel2_a', 0.10, 0.84, 0, 0]],                                                        # a slow breath in as the feeling comes
    'u55zsettle': [['settle2_c', 0.19, 0.84, -5, 0.24], ['u55zguilt_a', 0.07, 1.25, 0, 0]],             # steadying himself, alone with it
    'u55ztake': [['u55zwake_b', 0.03, 0.62, 0, 0]],                                                     # the breath the connection takes
    'u55zlet': [['u55zlet_c', 0.04, 0.86, 0, 0]],                                                       # the held breath let go
    'u55zrecover': [['u55zlet_b', 0.06, 1.0, 0, 0]],                                                     # himself again: one breath let go (it was three: a breath heard several times over is not used, his either: R37)
    'u55ztired': [['u55ztired_b', 0.07, 1.30, 0, 0]],                                                   # the new room, quiet
    'u55zguilt': [['u55zlet_b', 0.06, 1.07, 0, 0]],                                                     # what she said, taken
    'u55zend': [['u55zstep_c', 0.05, 0.97, 0, 0]],                                                      # the night's last breath
}
def load(n):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(H, 'raw', n + '.mp3'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout; return np.frombuffer(r, np.float32).astype(np.float64)
def loud(x, w=0.05): k = int(w * SR); c = np.cumsum(np.concatenate([[0], x * x])); n = max(1, len(x) - k); return np.sqrt(np.max((c[k:k + n] - c[:n]) / k) + 1e-14)
SOS = butter(2, 90, 'high', fs=SR, output='sos')
def piece(p):
    n, a, b, g, rest = p; x = sosfilt(SOS, load(n))[int(a * SR):int(b * SR)].copy(); i, o = int(0.012 * SR), int(min(0.09, 0.3 * (b - a)) * SR); x[:i] *= 0.5 - 0.5 * np.cos(np.pi * np.arange(i) / i); x[-o:] *= 0.5 + 0.5 * np.cos(np.pi * np.arange(o) / o); return x, g, rest
def make(n):
    ps = [piece(p) for p in PIECES[n]]; same = len({p[0] for p in PIECES[n]}) == 1; out = []          # (pieces of one take keep the take's own balance; pieces of several are each brought to their own level first)
    for x, g, rest in ps: out += [x * (1 if same else 1 / loud(x)) * 10 ** (g / 20), np.zeros(int(rest * SR))]
    x = np.concatenate(out); x *= 10 ** (-14 / 20) / loud(x); lim = 10 ** (-2 / 20); env = np.maximum(1, np.abs(x) / lim); k = int(0.004 * SR); env = np.array(np.lib.stride_tricks.sliding_window_view(np.pad(env, (k, k), mode='edge'), 2 * k + 1).max(1)); win = np.hanning(2 * k + 1); win /= win.sum(); env = np.convolve(np.pad(env, (k, k), mode='edge'), win, 'valid'); return x / env
def enc(n, x):
    raw = x.astype(np.float32).tobytes(); a = os.path.join(ROOT, 'assets', 'audio', n + '.mp3'); o = os.path.join(ROOT, 'assets', 'audio-opus', n + '.ogg')
    for p, args in ((a, ['-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100']), (o, ['-c:a', 'libopus', '-b:a', '64k', '-ar', '48000'])):
        if os.path.lexists(p): os.remove(p)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-map_metadata', '-1'] + args + [p], input=raw, check=True)
    return a, o
def air(x):
    """where its air goes in and out: for the lips (rows of [from, to, how much of its loudest])"""
    h = int(0.01 * SR); e = np.array([np.sqrt((x[i:i + 2 * h] ** 2).mean() + 1e-14) for i in range(0, max(1, len(x) - 2 * h), h)]); e /= e.max(); on = e > 0.12; seg = []; i = 0
    while i < len(on):
        if on[i]:
            j = i
            while j < len(on) and (on[j] or on[j:j + 5].any()): j += 1
            if j - i >= 8: seg.append([round(i * .01, 2), round(j * .01, 2), round(float(e[i:j].max()), 2)])
            i = j
        else: i += 1
    return seg
if __name__ == '__main__':
    P = os.path.join(H, 'MADE.json'); M = json.load(open(P)) if os.path.exists(P) else {}; only = sys.argv[1:]
    for n in PIECES:
        if only and n not in only: continue
        x = make(n); a, o = enc(n, x); M[n] = {'secs': round(len(x) / SR, 2), 'air': air(x), 'from': [[p[0], p[1], p[2]] for p in PIECES[n]]}; print('%-12s %5.2f s  mp3 %5.1f KB  ogg %5.1f KB  air %s' % (n, M[n]['secs'], os.path.getsize(a) / 1024, os.path.getsize(o) / 1024, M[n]['air']))
    json.dump(M, open(P, 'w'), indent=1); print('all: %.1f KB mp3, %.1f KB opus, %.1f s' % (sum(os.path.getsize(os.path.join(ROOT, 'assets/audio', n + '.mp3')) for n in PIECES) / 1024, sum(os.path.getsize(os.path.join(ROOT, 'assets/audio-opus', n + '.ogg')) for n in PIECES) / 1024, sum(M[n]['secs'] for n in PIECES)))
