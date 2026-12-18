#!/usr/bin/env python3
"""v33.0 · the last chapter's stems.py (masters/v32.0/sound/stems.py), unchanged but for its path: the finale uses its
`flatloop` (a play bed with no beat), `piece` (a film's music played once, its end faded) and `oneshot` (a sting).

v32.0 · THE WAY BACK'S SCORE IN LAYERS, and a piece's loop cut ON ITS OWN BARS.

    python3 -I masters/v33.0/sound/stems.py stems   <take.mp3> <bpm> <outdir> <low> <str> <drum>   -> three wavs and stems.json
    python3 -I masters/v33.0/sound/stems.py barloop <take.mp3> <bpm> <out.wav> <phone dBFS> [bars,bars]   -> a loop on its bars
    python3 -I masters/v33.0/sound/stems.py flatloop <take.mp3> <seconds> <out.wav> <phone dBFS>          -> a beatless loop
    python3 -I masters/v33.0/sound/stems.py oneshot <take.mp3> <out.wav> <phone dBFS of its loudest 0.4 s> -> a sting
  (each of the three writes <out>.json beside its wav: what was measured)

WHY THIS WAY. The play brings the score's layers in and out (the plan's 9.3.8: the low and the heart always, the strings
from his first clear, the drums on a run of five), so the layers must be ONE LENGTH, ONE TEMPO, ONE KEY and stay in step
for as long as the walk lasts. Pieces asked of the generator one at a time never are: "112 BPM" twice is two tempos a
hair apart, and two loops a hair apart drift into a flam within a minute. Chapter 5 of episode 4 took its five layers
from ONE piece through the service's own stem separation (masters/v28.0/sound/stems.py); this session has no such
separation (the connector has none), so the split is made here, by a method that can be checked:

  1. ONE piece (music.json u54mroad: every part playing from the first second to the last). Its tempo is MEASURED (a comb
     over its onsets), never taken from its prompt.
  2. HARMONIC / PERCUSSIVE: a median filter along time keeps what is held (bowed strings, a drone), one along frequency
     keeps what is struck (skins, rims, an attack); each point of the piece is shared between the two by how much of each
     it holds (soft masks that sum to 1), so HELD + STRUCK = THE PIECE, sample for sample.
  3. A linear-phase split at 180 Hz, low + high = the whole: everything under it is the LOW layer (the drone and the
     heart's thump, which belong together and are always on); the held part over it is the STRINGS; the struck part over
     it is the DRUMS. So LOW + STRINGS + DRUMS = THE PIECE (printed: the sum's difference from it).
  4. ONE loop for all three, cut ON THE PIECE'S BARS: the window (32, 24 or 16 bars, the longest that joins as well as
     the best) whose END is followed by what sounds most like its HEAD, its length then set TO THE SAMPLE where what
     follows it lies best over its head (a tempo read to a twentieth of a beat a minute is still 30 ms out over a minute;
     a join 30 ms out stumbles). A short crossfade of what follows the end into the head, the same for all three.
  5. EACH LAYER SET FOR A PHONE (v10.4: a phone plays almost nothing under 120 Hz; R58: music is HEARD). Measured on the
     first split: nine tenths of this piece's energy lies under 180 Hz (the LOW layer, of which a phone plays 2 %), the
     strings and the drums a twentieth each: with one gain for all three the layer that is always on would be silence on
     a phone, and the two a phone can play 13 dB under it. So each is levelled by what a phone plays of it (two 150 Hz
     high-passes, as tools/probes/mixrender.mjs listens): the STRINGS at -23.5 dBFS, the DRUMS at -26.5 (their peaks held at
     -4.5 by the look-ahead limiter: v10.7; set so the three together play at about -19.5, R58's band), the LOW made MONO, its rumble under 40 Hz taken off, its own level brought to
     -24 dBFS, and ITS LOW END'S HARMONICS laid in over 180 Hz (a soft clip of itself: chapter 4's HARM) until a phone
     plays it at -27. They no longer sum to the piece (they are in step all the same: cut from one piece on one window).
  6. Padded for the engine's insets (../../v24.34/music/padloop.py's rule: the loop's last 60 ms before it, its first
     60 ms after it).

`barloop` is steps 1 and 4 for a piece played whole (the tree's two), `flatloop` a loop of a piece with no beat (the
voices, the held note: ../../v21.2/musicloop.py's flattest window and 2 s crossfade), `oneshot` a sting. EACH IS SET FOR
A PHONE the same way (for_phone): the piece split at 180 Hz; what is over it brought to the level asked, AS A PHONE PLAYS
IT; what is under it made mono, its rumble off, set at -24 dBFS (so a headphone still has a low end, and it no longer
takes the whole headroom), with its own harmonics laid in over 180 Hz at 8 dB under the level asked (so a phone hears
that there is a drum and a drone at all); peaks held at -2 dBFS by the look-ahead limiter. Measured first, 15 Dec 2026:
the tree's first piece has 91 % of its energy under 120 Hz, the walk out 85 to 97 %: as they came, a phone would have
played 7 %, 5 % and nothing of them."""
import json, os, subprocess, sys
import numpy as np
from scipy import ndimage, signal

SR = 48000
PAD = int(0.06 * SR)

def dec(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(np.float64)

def wav(p, y):
    y.astype(np.float32).tofile(p + '.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', p + '.f32', '-c:a', 'pcm_f32le', p], check=True)
    os.remove(p + '.f32')

def db(v): return float(20 * np.log10(max(float(v), 1e-12)))
def rms(a): return float(np.sqrt(np.mean(np.asarray(a, dtype=np.float64) ** 2)))

def onsets(m, hop, n=2048, lo=None, hi=None):
    """the piece's onset strength, one value every `hop` samples (the rise of its log spectrum, its slow part taken off)"""
    f, t, Z = signal.stft(m, SR, window='hann', nperseg=n, noverlap=n - hop, boundary=None, padded=False)
    S = np.abs(Z)
    if lo is not None: S = S[(f >= lo) & (f < hi)]
    L = np.log1p(40 * S); d = np.maximum(L[:, 1:] - L[:, :-1], 0).sum(0)
    k = max(3, int(0.5 * SR / hop)); d = d - np.convolve(d, np.ones(k) / k, 'same')
    return np.maximum(d, 0), SR / hop, (n // 2) / SR          # (the first value's time: half a window in)

def tempo(o, fps, guess):
    """beats a minute by a comb over the onsets (0.01 apart, within 2 of the asked), and the beat's phase in seconds"""
    t = np.arange(len(o)) / fps; best = (0.0, guess, 0.0)
    for b in np.arange(guess - 2, guess + 2.0001, 0.01):
        per = 60.0 / b; ph = (t % per) / per
        prof = np.bincount((ph * 48).astype(int) % 48, weights=o, minlength=48)
        s = prof.max() / (prof.mean() + 1e-12)
        if s > best[0]: best = (float(s), float(b), float((np.argmax(prof) + 0.5) / 48 * per))
    return best

def find_loop(x, bpm_asked, want=(32, 24, 16), K=0.08, say=print):
    """the loop's start and length in samples, and what was measured to choose them"""
    m = x.mean(1); o, fps, t0 = onsets(m, 480)
    peak, bpm, phase = tempo(o, fps, bpm_asked)
    beat = 60.0 / bpm; bar = 4 * beat
    # which beat begins a bar: the one whose low end (under 150 Hz) lands hardest, folded over four beats
    ol, _, _ = onsets(m, 480, lo=20, hi=150); tl = np.arange(len(ol)) / fps + t0
    acc = [float(ol[np.abs(((tl - (phase + t0) - j * beat) % bar)) < 0.03].sum()) for j in range(4)]
    j0 = int(np.argmax(acc)); first = phase + t0 + j0 * beat
    while first - bar > 1.0: first -= bar
    # onsets at 1 ms, to lay what follows the end over the head to the sample
    of, ffps, ft0 = onsets(m, 48, n=1024)
    def fine(a): i = int(round((a - ft0) * ffps)); return of[max(0, i): max(0, i) + int(1.5 * ffps)]
    # and the spectrum of two seconds, to ask whether they are the same music
    def spec(a):
        i = int(a * SR); seg = m[i: i + 2 * SR]
        f, t, Z = signal.stft(seg, SR, nperseg=2048, noverlap=1024, boundary=None, padded=False)
        S = np.abs(Z)[: 400]; return np.log1p(60 * S.reshape(40, 10, -1).mean(1))
    total = len(m) / SR; cands = []
    for N in want:
        L0 = N * bar; s = first
        while s < 2.0: s += bar
        while s + L0 + 2.2 <= total - 0.5:
            A = fine(s - 0.02); bestd, bests = 0.0, -1.0
            for dms in range(-45, 46):
                B = fine(s - 0.02 + L0 + dms / 1000.0); n = min(len(A), len(B))
                if n < 200: continue
                c = float(np.dot(A[:n], B[:n]) / (np.linalg.norm(A[:n]) * np.linalg.norm(B[:n]) + 1e-12))
                if c > bests: bests, bestd = c, dms / 1000.0
            Sa, Sb = spec(s), spec(s + L0 + bestd); n = min(Sa.shape[1], Sb.shape[1])
            dist = float(np.mean(np.abs(Sa[:, :n] - Sb[:, :n])))
            lv = abs(db(rms(m[int(s * SR): int((s + 2) * SR)])) - db(rms(m[int((s + L0) * SR): int((s + L0 + 2) * SR)])))
            cands.append(dict(bars=N, start=round(s, 4), delta=bestd, onset=round(bests, 3), spec=round(dist, 4), level=round(lv, 2)))
            s += bar
    assert cands, 'the piece is too short for a loop of %s bars at %.2f BPM' % (want, bpm)
    # (a step in level under 1 dB at the join is not heard: only what is over that counts against a window)
    score = lambda c: c['spec'] * (1.3 - c['onset']) + 0.02 * max(0.0, c['level'] - 1.0)
    best_all = min(cands, key=score); pick = best_all
    for N in want:                                   # (the longest that joins as well as the best: within a fifth of it)
        mine = [c for c in cands if c['bars'] == N]
        if mine and score(min(mine, key=score)) <= 1.2 * score(best_all): pick = min(mine, key=score); break
    i0 = int(round((pick['start'] - 0.010) * SR)); L = int(round((pick['bars'] * bar + pick['delta']) * SR)); k = int(K * SR)
    rep = dict(bpm_asked=bpm_asked, bpm=round(bpm, 2), comb=round(peak, 2), beat_phase=round(phase + t0, 4), bar_beat=j0, bar_accents=[round(a, 1) for a in acc],
               bars=pick['bars'], start=pick['start'], seconds=round(L / SR, 4), delta_ms=round(pick['delta'] * 1000, 1), onset_match=pick['onset'],
               spectrum_distance=pick['spec'], level_step_db=pick['level'], crossfade_s=K, candidates=len(cands),
               best_by_bars={str(N): min((c for c in cands if c['bars'] == N), key=score, default=None) for N in want})
    say('  tempo %.2f BPM (asked %s; comb %.1f); a bar begins on beat %d of the comb; %d windows tried' % (bpm, bpm_asked, peak, j0, len(cands)))
    say('  the loop: %d bars from %.3f s, %.4f s long (%.1f ms from the bar grid); its end against its head: onsets %.3f, spectrum %.4f, level %.2f dB'
        % (pick['bars'], pick['start'], L / SR, pick['delta'] * 1000, pick['onset'], pick['spec'], pick['level']))
    return i0, L, k, rep

def cut(y, i0, L, k):
    """the loop of one layer: what follows its end crossfaded into its head (equal gain: the two are the same music in step)"""
    seg = y[i0: i0 + L + k]; out = seg[:L].copy(); f = np.linspace(0.0, 1.0, k)[:, None]
    out[:k] = seg[:k] * f + seg[L: L + k] * (1.0 - f)
    return out
def pad(y): return np.concatenate([y[-PAD:], y, y[:PAD]])

def hpss(x):
    """held and struck, summing to the piece: soft masks from the two medians of the mono spectrum"""
    n, hop = 4096, 1024
    f, t, Zm = signal.stft(x.mean(1), SR, window='hann', nperseg=n, noverlap=n - hop)
    S = np.abs(Zm)
    H = ndimage.median_filter(S, size=(1, 31), mode='nearest'); P = ndimage.median_filter(S, size=(31, 1), mode='nearest')
    Mh = H ** 2 / (H ** 2 + P ** 2 + 1e-12)
    held = np.zeros_like(x); struck = np.zeros_like(x)
    for c in range(2):
        _, _, Z = signal.stft(x[:, c], SR, window='hann', nperseg=n, noverlap=n - hop)
        _, h = signal.istft(Z * Mh, SR, window='hann', nperseg=n, noverlap=n - hop)
        _, p = signal.istft(Z * (1 - Mh), SR, window='hann', nperseg=n, noverlap=n - hop)
        held[:, c] = h[: len(x)]; struck[:, c] = p[: len(x)]
    return held, struck

LOW_RMS, LOW_PHONE, STR_PHONE, DRUM_PHONE = -24.0, -27.0, -23.5, -26.5
_PH = signal.butter(2, 150, 'hp', fs=SR, output='sos')
def phone(y):
    """what a phone plays of it, dBFS RMS: two 150 Hz high-passes, as tools/probes/mixrender.mjs listens"""
    m = y.mean(1) if y.ndim > 1 else y
    return db(rms(signal.sosfilt(_PH, signal.sosfilt(_PH, m))))
def limit(y, ceil_db):
    """peaks held at `ceil_db` by a look-ahead limiter (5 ms ahead, 80 ms release: ../../v26.0/sound/level_fx.py's; v10.7)"""
    c = 10 ** (ceil_db / 20); pk = np.abs(y).max(1) if y.ndim > 1 else np.abs(y); win = int(0.005 * SR)
    need = np.minimum(1.0, c / np.maximum(pk, 1e-9))
    if need.min() >= 1.0: return y, 0.0
    lim = np.lib.stride_tricks.sliding_window_view(np.concatenate([need, np.ones(win - 1)]), win).min(axis=1)
    a_r = np.exp(-1 / (0.080 * SR)); gg = np.empty(len(y)); cur = 1.0
    for i in range(len(y)):
        v = lim[i]; cur = v if v < cur else v + a_r * (cur - v); gg[i] = cur
    return (y * gg[:, None] if y.ndim > 1 else y * gg), float(-20 * np.log10(gg.min()))

def low_of(x, hz=180):
    h = signal.firwin(4097, hz, fs=SR)
    return np.stack([signal.fftconvolve(x[:, c], h, mode='same') for c in range(2)], 1)

def low_made(lo_stereo, low_rms, low_phone):
    """the low end for a phone: mono, its rumble under 40 Hz off, at `low_rms`, its harmonics laid in until a phone plays
    it at `low_phone`. Answers the mono signal and the harmonics' level against its own"""
    lo = lo_stereo.mean(1); lo = signal.sosfiltfilt(signal.butter(2, 40, 'hp', fs=SR, output='sos'), lo)
    if rms(lo) < 1e-6: return lo, None
    lo = lo * (10 ** (low_rms / 20) / rms(lo))
    ref = np.percentile(np.abs(lo), 99.0) + 1e-12
    h = np.tanh(2.6 * lo / ref)
    h = signal.sosfiltfilt(signal.butter(4, 180, 'hp', fs=SR, output='sos'), h); h = signal.sosfiltfilt(signal.butter(4, 2500, 'lp', fs=SR, output='sos'), h)
    if phone(lo) >= low_phone: return lo, None
    g_lo, g_hi = 0.0, 8.0
    for _ in range(40):
        g = 0.5 * (g_lo + g_hi)
        if phone(lo + g * h) < low_phone: g_lo = g
        else: g_hi = g
    return lo + g * h, round(db(g * rms(h)) - db(rms(lo)), 1)

def for_phone(y, target, ceil=-2.0, low_rms=-24.0, low_under=8.0, window=None):
    """a whole piece set for a phone (the head of this file). `window`: the stretch whose level is the one asked (a
    sting's loudest 0.4 s); None, the whole of it"""
    lo = low_of(y); hi = y - lo; rep = {}
    low_m, hg = low_made(lo, low_rms, target - low_under); rep['low_harmonics_db'] = hg
    low2 = np.stack([low_m, low_m], 1)
    sl = window if window is not None else slice(None)
    if window is not None and rms(low2[sl]) > 1e-9:                 # (a sting's low end is its hit: weighed where it lands)
        low2 = low2 * (10 ** ((low_rms + 4.0) / 20) / rms(low2[sl]))
    g_lo, g_hi = 0.0, 60.0
    for _ in range(50):
        g = 0.5 * (g_lo + g_hi)
        if phone((hi * g + low2)[sl]) < target: g_lo = g
        else: g_hi = g
    out = hi * g + low2; rep['high_gain_db'] = round(db(g), 1)
    out, took = limit(out, ceil)
    if took > 0.05:
        out = out * 10 ** (min(3.0, target - phone(out[sl])) / 20); out, took2 = limit(out, ceil); took = max(took, took2)
    rep.update(limiter_db=round(took, 2), phone_dbfs=round(phone(out[sl]), 1), rms_dbfs=round(db(rms(out[sl])), 1), peak_dbfs=round(db(np.abs(out).max()), 2),
               came_phone_share=round(float((lambda m: (lambda F, f: F[f >= 150].sum() / (F.sum() + 1e-20))(np.abs(np.fft.rfft(m)) ** 2, np.fft.rfftfreq(len(m), 1 / SR)))(y.mean(1))), 2))
    return out, rep

def main():
    mode = sys.argv[1]; src = sys.argv[2]
    x = dec(src); print('%s: %.2f s' % (os.path.basename(src), len(x) / SR), flush=True)
    if mode == 'flatloop':
        secs, out, target = float(sys.argv[3]), sys.argv[4], float(sys.argv[5]); here = os.path.dirname(os.path.abspath(out))
        ml = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'v21.2', 'musicloop.py')
        r = subprocess.run(['python3', ml, os.path.abspath(src), str(secs)], cwd=here, capture_output=True, text=True); assert r.returncode == 0, r.stderr[-400:]
        lw = os.path.join(here, 'w_' + os.path.splitext(os.path.basename(src))[0] + '.wav'); y = dec(lw); os.remove(lw)
        m = y.mean(1); sec = np.array([db(rms(m[i: i + SR])) for i in range(0, len(m) - SR + 1, SR)])
        y, rep = for_phone(y, target); rep.update(loop_s=round(len(y) / SR, 3), seconds_spread_db=round(float(sec.max() - sec.min()), 1), musicloop=r.stdout.strip().split('\n')[-1][:200])
        wav(out, pad(y)); json.dump(rep, open(os.path.splitext(out)[0] + '.json', 'w'), indent=1)
        print('  %s: loop %.2f s (its seconds within %.1f dB), a phone plays it at %.1f dBFS (as it came %d %% over 150 Hz), RMS %.1f, peak %.2f, limiter %.2f dB, low harmonics %s'
              % (os.path.basename(out), rep['loop_s'], rep['seconds_spread_db'], rep['phone_dbfs'], 100 * rep['came_phone_share'], rep['rms_dbfs'], rep['peak_dbfs'], rep['limiter_db'], rep['low_harmonics_db'])); return
    if mode == 'oneshot':
        out, target = sys.argv[3], float(sys.argv[4]); m = x.mean(1); w = int(0.02 * SR)
        e = np.array([rms(m[i: i + w]) for i in range(0, len(m) - w, w)]); live = np.where(e > e.max() * 10 ** (-45 / 20))[0]
        a = max(0, live[0] * w - int(0.01 * SR)); b = min(len(x), (live[-1] + 1) * w + int(0.05 * SR)); y = x[a: b].copy()
        fi = int(0.005 * SR); y[:fi] *= np.linspace(0, 1, fi)[:, None]
        fo = min(len(y) // 4, int(0.25 * SR)); y[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 2      # (it ends in quiet, never on its own sound: v25.5)
        mm = y.mean(1); k4 = int(0.4 * SR); c = np.cumsum(np.concatenate([[0.0], mm ** 2])); i4 = int(np.argmax(c[k4:] - c[:-k4])) if len(mm) > k4 else 0
        y, rep = for_phone(y, target, window=slice(i4, i4 + k4)); y = np.concatenate([y, np.zeros((int(0.04 * SR), 2))])
        rep.update(seconds=round(len(y) / SR, 3), cut_head_s=round(a / SR, 3), loudest_at_s=round(i4 / SR, 2))
        wav(out, y); json.dump(rep, open(os.path.splitext(out)[0] + '.json', 'w'), indent=1)
        print('  %s: %.2f s (its head cut %.2f s), its loudest 0.4 s at %.2f s: a phone plays that at %.1f dBFS (as it came %d %% over 150 Hz), peak %.2f, limiter %.2f dB'
              % (os.path.basename(out), rep['seconds'], rep['cut_head_s'], rep['loudest_at_s'], rep['phone_dbfs'], 100 * rep['came_phone_share'], rep['peak_dbfs'], rep['limiter_db'])); return
    if mode == 'piece':
        # (v32.0, the films' music: a whole cue under a film, played once from its start: its head's silence cut, its last
        #  `fade` seconds faded to nothing, the whole of it set for a phone at `target` (its level over its length))
        out, target = sys.argv[3], float(sys.argv[4]); fade = float(sys.argv[5]) if len(sys.argv) > 5 else 2.0
        # (a sixth argument: seconds cut from the piece's head first, then faded in over 1.5 s: a piece that must reach a
        #  moment of its own sooner, ending A's walk out at the street light)
        head = float(sys.argv[6]) if len(sys.argv) > 6 else 0.0
        if head > 0: x = x[int(head * SR):]
        m = x.mean(1); w = int(0.02 * SR); e = np.array([rms(m[i: i + w]) for i in range(0, len(m) - w, w)]); live = np.where(e > e.max() * 10 ** (-50 / 20))[0]
        a = max(0, live[0] * w - int(0.01 * SR)); b = min(len(x), (live[-1] + 1) * w + int(0.05 * SR)); y = x[a: b].copy()
        fi = int((1.5 if head > 0 else 0.01) * SR); y[:fi] *= np.linspace(0, 1, fi)[:, None]
        fo = min(len(y) // 3, int(fade * SR)); y[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 2
        y, rep = for_phone(y, target); rep.update(seconds=round(len(y) / SR, 3), cut_head_s=round(a / SR, 3))
        wav(out, y); json.dump(rep, open(os.path.splitext(out)[0] + '.json', 'w'), indent=1)
        print('  %s: %.2f s (its head cut %.2f s), a phone plays it at %.1f dBFS (as it came %d %% over 150 Hz), RMS %.1f, peak %.2f, limiter %.2f dB, low harmonics %s'
              % (os.path.basename(out), rep['seconds'], rep['cut_head_s'], rep['phone_dbfs'], 100 * rep['came_phone_share'], rep['rms_dbfs'], rep['peak_dbfs'], rep['limiter_db'], rep['low_harmonics_db'])); return
    bpm = float(sys.argv[3])
    if mode == 'barloop':
        out, target = sys.argv[4], float(sys.argv[5]); want = tuple(int(v) for v in sys.argv[6].split(',')) if len(sys.argv) > 6 else (12, 8)
        i0, L, k, rep = find_loop(x, bpm, want=want, K=0.25)
        y, r2 = for_phone(cut(x, i0, L, k), target); rep.update(r2); rep['loop_s'] = round(L / SR, 4)
        wav(out, pad(y)); json.dump(rep, open(os.path.splitext(out)[0] + '.json', 'w'), indent=1)
        print('  %s: loop %.3f s, a phone plays it at %.1f dBFS (as it came %d %% over 150 Hz), RMS %.1f, peak %.2f, limiter %.2f dB, low harmonics %s'
              % (os.path.basename(out), L / SR, rep['phone_dbfs'], 100 * rep['came_phone_share'], rep['rms_dbfs'], rep['peak_dbfs'], rep['limiter_db'], rep['low_harmonics_db'])); return
    i0, L, k, rep = find_loop(x, bpm)
    outdir, names = sys.argv[4], sys.argv[5:8]; os.makedirs(outdir, exist_ok=True)
    held, struck = hpss(x)
    low = low_of(x); strings = held - low_of(held); drums = struck - low_of(struck)
    parts = dict(zip(names, (low, strings, drums)))
    resid = x - (low + strings + drums)
    rep['sum_minus_piece_db'] = round(db(rms(resid)) - db(rms(x)), 1)
    raw = {n: cut(y, i0, L, k) for n, y in parts.items()}                      # (each layer's loop, unpadded, as split)
    e = {n: rms(y) ** 2 for n, y in raw.items()}; tot = sum(e.values())
    rep['as_split'] = {n: dict(share=round(e[n] / tot, 3), rms_dbfs=round(db(rms(y)), 1), phone_dbfs=round(phone(y), 1)) for n, y in raw.items()}
    nl, ns, nd = names
    # THE LOW: mono, its rumble off, at -24 dBFS, its harmonics laid in until a phone plays it at -27
    lo = raw[nl].mean(1); lo = signal.sosfiltfilt(signal.butter(2, 40, 'hp', fs=SR, output='sos'), lo)
    lo *= 10 ** (LOW_RMS / 20) / max(rms(lo), 1e-12)
    ref = np.percentile(np.abs(lo), 99.0) + 1e-12
    h = np.tanh(2.6 * lo / ref)
    h = signal.sosfiltfilt(signal.butter(4, 180, 'hp', fs=SR, output='sos'), h); h = signal.sosfiltfilt(signal.butter(4, 2500, 'lp', fs=SR, output='sos'), h)
    g_lo, g_hi = 0.0, 4.0
    for _ in range(40):                                                        # (the harmonics' share, found by halving)
        g = 0.5 * (g_lo + g_hi)
        if phone(lo + g * h) < LOW_PHONE: g_lo = g
        else: g_hi = g
    low_m = lo + g * h; rep['low_harmonics_gain_db'] = round(db(g * rms(h)) - db(rms(lo)), 1)
    out = {nl: np.stack([low_m, low_m], 1)}
    # THE STRINGS and THE DRUMS: each by what a phone plays of it; the drums' peaks held
    for n, tgt, ceil in ((ns, STR_PHONE, -6.0), (nd, DRUM_PHONE, -4.5)):
        y = raw[n] * 10 ** ((tgt - phone(raw[n])) / 20)
        y, took = limit(y, ceil)
        y *= 10 ** ((tgt - phone(y)) / 20) if took > 0.05 else 1.0
        y, took2 = limit(y, ceil); out[n] = y; rep.setdefault('limiter_db', {})[n] = round(max(took, took2), 2)
    loops = {n: pad(y) for n, y in out.items()}
    rep['layers'] = {}
    for n, y in loops.items():
        wav(os.path.join(outdir, n + '.wav'), y)
        m = y.mean(1); F = np.abs(np.fft.rfft(m)) ** 2; fr = np.fft.rfftfreq(len(m), 1 / SR)
        rep['layers'][n] = dict(rms_dbfs=round(db(rms(y)), 1), peak_dbfs=round(db(np.abs(y).max()), 1), phone_dbfs=round(phone(y), 1),
                                over_150=round(float(F[fr >= 150].sum() / (F.sum() + 1e-20)), 2), mono=bool(n == nl))
    def crest(y):
        m = y.mean(1); w = int(0.05 * SR); fr = np.array([rms(m[i: i + w]) for i in range(0, len(m) - w, w)]); return round(db(np.percentile(fr, 95)) - db(np.percentile(fr, 20) + 1e-12), 1)
    rep['spread_95_20_db'] = {n: crest(y) for n, y in loops.items()}
    states = {'low': [nl], 'low+strings': [nl, ns], 'low+strings+drums': [nl, ns, nd]}
    rep['together'] = {k: dict(phone_dbfs=round(phone(sum(loops[n] for n in v)), 1), rms_dbfs=round(db(rms(sum(loops[n] for n in v))), 1),
                               peak_dbfs=round(db(np.abs(sum(loops[n] for n in v)).max()), 2)) for k, v in states.items()}
    rep.update(loop_s=round(L / SR, 4), file_s=round(len(loops[nl]) / SR, 4))
    json.dump(rep, open(os.path.join(outdir, 'stems.json'), 'w'), indent=1)
    print('  held + struck split at 180 Hz: the three sum to the piece within %.1f dB of it' % rep['sum_minus_piece_db'])
    for n, r in rep['as_split'].items(): print('  as split   %-10s %4.1f %% of the energy, RMS %6.1f dBFS, a phone plays it at %6.1f' % (n, 100 * r['share'], r['rms_dbfs'], r['phone_dbfs']))
    for n, r in rep['layers'].items(): print('  as made    %-10s RMS %6.1f dBFS, peak %6.1f, a phone plays it at %6.1f (%2.0f %% over 150 Hz)%s, level spread %s dB' % (n, r['rms_dbfs'], r['peak_dbfs'], r['phone_dbfs'], 100 * r['over_150'], ', mono' if r['mono'] else '', rep['spread_95_20_db'][n]))
    print('  the low\'s harmonics %.1f dB against its own level; the limiter took %s dB at most' % (rep['low_harmonics_gain_db'], rep['limiter_db']))
    for k, r in rep['together'].items(): print('  together   %-18s a phone plays it at %6.1f dBFS; RMS %6.1f, peak %6.2f' % (k, r['phone_dbfs'], r['rms_dbfs'], r['peak_dbfs']))
    print('  loop %.4f s, file %.4f s' % (rep['loop_s'], rep['file_s']))

if __name__ == '__main__':
    main()
