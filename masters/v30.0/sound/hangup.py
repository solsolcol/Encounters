#!/usr/bin/env python3
"""v30.0 · R117 (Chad, 9 Dec 2026: "Also darren's call should end abruptly with the call busy sound or something for more
dramatic effect"): u52hangup, THE LINE GOING DEAD, as his phone plays it at his ear: MADE HERE, NOT GENERATED. A network's
tones are pure tones by nature (a generator asked for "a busy tone" makes an imitation of one), so it is drawn by number:
  0.00   the line breaking up: a 60 ms burst of the phone's own band-limited crackle, falling away (the voice's carrier lost)
  0.10   nothing: the dead line
  0.38   the dropped call's tone, four times: 425 Hz (the tone of Singapore's network, IDA TS PSTN) with a little of its
         second and third harmonics as an earpiece gives them, 0.25 s on and 0.25 s off, each with a 6 ms rise and fall
  2.38   its tail of silence, so a cue never ends on signal
mono 48 kHz, through the phone's band (300 to 3400 Hz, as the chapter's phone copies of the lines: voices/phone.json), peak
-6 dBFS; written as a 320k mp3 master in sound/raw/u52hangup_a.mp3 (encode.py reads its picks from raw/ as mp3), and
levelled and encoded by encode.py as every one-shot is.
    python3 -I masters/v30.0/sound/hangup.py"""
import os, subprocess, wave
import numpy as np
R = os.path.dirname(os.path.abspath(__file__)); SR = 48000
def tone(f, secs):
    t = np.arange(int(SR * secs)) / SR
    x = np.sin(2 * np.pi * f * t) + 0.16 * np.sin(2 * np.pi * 2 * f * t + 0.3) + 0.07 * np.sin(2 * np.pi * 3 * f * t + 1.1)
    r = int(SR * 0.006); e = np.ones_like(x); e[:r] = np.linspace(0, 1, r) ** 2; e[-r:] = np.linspace(1, 0, r) ** 2
    return x * e
rng = np.random.default_rng(117)
out = np.zeros(int(SR * 2.6))
# the line breaking up: crackle, falling away
n = int(SR * 0.06); cr = rng.standard_normal(n) * np.exp(-np.arange(n) / (SR * 0.018))
cr *= (rng.random(n) < 0.35)                      # (a broken carrier: bursts, not a hiss)
out[:n] += 0.55 * cr
# the dropped call's tone, four times
for i in range(4):
    a = int(SR * (0.38 + i * 0.5)); s = tone(425.0, 0.25); out[a:a + len(s)] += 0.5 * s
# the phone's band (300-3400 Hz): a gentle band-pass by FFT, the edges rolled off over an octave
F = np.fft.rfft(out); fr = np.fft.rfftfreq(len(out), 1 / SR)
g = np.clip(np.log2(np.maximum(fr, 1) / 150.0), 0, 1) * np.clip(np.log2(6800.0 / np.maximum(fr, 1)), 0, 1)
out = np.fft.irfft(F * g, n=len(out))
out *= 10 ** (-6 / 20) / (np.abs(out).max() + 1e-12)
w = os.path.join(R, 'made', 'u52hangup.wav')
with wave.open(w, 'wb') as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out * 32767).astype(np.int16).tobytes())
mp = os.path.join(R, 'raw', 'u52hangup_a.mp3')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '320k', '-ar', '48000', mp], check=True)
print('u52hangup:', round(len(out) / SR, 2), 's;', w, '->', mp)
