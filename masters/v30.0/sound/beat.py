"""v30.0 (e5c2, R23: the tug of war as a rhythm game): A MUSIC TAKE'S BEAT, MEASURED, so the chart's bars land on it.
For each take: the onset strength (spectral flux of a 1024-point STFT at a 256-sample hop, 22.05 kHz mono), the tempo
(the onset envelope's autocorrelation over 60 to 180 beats a minute, refined to a hundredth of a beat a minute by the comb's
own score), the first beat (the comb's phase that best meets the onsets), how steady it is (the tempo found again in each
20-second window, and the beat grid's drift against the onsets over the whole take), how clearly it beats (the comb at its
phase against the mean of all phases), and how it builds (its level in dBFS, RMS, in ten-second windows).
    python3 -I masters/v30.0/sound/beat.py <take.mp3> [...]     (prints one JSON line a take) """
import json
import subprocess
import sys

import numpy as np

SR, NFFT, HOP = 22050, 1024, 256


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def onset_env(x):
    win = np.hanning(NFFT)
    n = 1 + (len(x) - NFFT) // HOP
    frames = np.lib.stride_tricks.as_strided(x, shape=(n, NFFT), strides=(x.strides[0] * HOP, x.strides[0]))
    mag = np.abs(np.fft.rfft(frames * win, axis=1))
    logm = np.log1p(100 * mag)
    flux = np.maximum(0, np.diff(logm, axis=0)).sum(axis=1)
    flux = np.concatenate([[0], flux])
    flux -= np.convolve(flux, np.ones(16) / 16, mode='same')     # (the local mean taken off: what stands out is a hit)
    return np.maximum(0, flux)


def comb(env, period, phase):
    idx = np.arange(phase, len(env) - 1, period)
    i0 = np.floor(idx).astype(int)
    f = idx - i0
    return float(np.mean(env[i0] * (1 - f) + env[i0 + 1] * f))


def tempo_of(env, lo=60, hi=180):
    fps = SR / HOP
    ac = np.correlate(env - env.mean(), env - env.mean(), mode='full')[len(env) - 1:]
    lags = np.arange(len(ac))
    bpm = 60 * fps / np.maximum(lags, 1)
    ok = (bpm >= lo) & (bpm <= hi)
    best = lags[ok][np.argmax(ac[ok])]
    b0 = 60 * fps / best
    # refine by the comb: the period (in frames) whose best phase meets the onsets hardest
    bestScore, bestBpm = -1, b0
    for b in np.arange(b0 - 2, b0 + 2, 0.01):
        P = 60 * fps / b
        sc = max(comb(env, P, ph) for ph in np.linspace(0, P, 24, endpoint=False))
        if sc > bestScore:
            bestScore, bestBpm = sc, b
    return bestBpm


def main():
    out = []
    for path in sys.argv[1:]:
        x = load(path)
        env = onset_env(x)
        fps = SR / HOP
        bpm = tempo_of(env)
        P = 60 * fps / bpm
        phases = np.linspace(0, P, 96, endpoint=False)
        scores = np.array([comb(env, P, ph) for ph in phases])
        ph = phases[int(np.argmax(scores))]
        clarity = float(scores.max() / max(1e-9, scores.mean()))
        # steadiness: the tempo again in each 20 s window, and each window's best phase against the whole take's grid
        wins, drift = [], []
        W = int(20 * fps)
        for s in range(0, len(env) - W + 1, W):
            e = env[s:s + W]
            wins.append(round(tempo_of(e, bpm - 12, bpm + 12), 2))
            sc = [comb(e, P, q) for q in phases]
            q = phases[int(np.argmax(sc))]
            want = (ph - s) % P
            d = (q - want + P / 2) % P - P / 2
            drift.append(round(1000 * d / fps, 1))
        rms = [round(20 * np.log10(max(1e-9, np.sqrt(np.mean(x[i:i + SR * 10] ** 2)))), 1) for i in range(0, len(x) - SR * 10 + 1, SR * 10)]
        out.append({'take': path.split('/')[-1], 'secs': round(len(x) / SR, 3), 'bpm': round(bpm, 2), 'beat0': round(ph / fps, 4),
                    'clarity': round(clarity, 2), 'bpm20s': wins, 'phaseDriftMs20s': drift, 'rms10s': rms,
                    'peak': round(20 * np.log10(max(1e-9, np.abs(x).max())), 1)})
    for o in out:
        print(json.dumps(o))


if __name__ == '__main__':
    main()
