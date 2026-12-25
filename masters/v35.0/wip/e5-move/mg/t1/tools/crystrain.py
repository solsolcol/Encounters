#!/usr/bin/env python3
"""tools/crystrain.py: A CRY IS PICKED BY ITS MEASURED STRAIN, never by the tighter read.

Chad, 12 Dec 2026 (R52 of docs/V31.0-E5C3-PLAN.md, of a groan picked by the house rule for a spoken line): "the groan is
so unemotional, add some pain into it". CLAUDE.md since (v31.0, R57): "a take that carries a feeling (a groan, a cry, a
shout) is picked by its measured strain (voiced length, pitch held up and moving, brightness: R52's groan), never by the
house rule's tighter read alone". That measure was made in a scratch folder then and died with it; this is it, kept.

    python3 -I tools/crystrain.py <voices dir> <pool> [<pool> ...] [--write]

<voices dir> holds picks.json (pick.py has heard and measured every take: its length, where the voice is, how it ends),
prompts.json and raw/<key>_<take>.mp3; the script beside it (../script/lines.json) says which lines are of the pools
named. For every take of those lines, measured here on the voice alone (20 ms frames over the take's peak - 30 dB):
  voiced    seconds of voice                                  a cry that is over at once is a hiccup
  f0        its pitch, the median over the voiced frames, Hz  pain and fright hold the pitch UP (YIN, in the speaker's range)
  move      how far the pitch travels, the 10th to the 90th percentile, in semitones    a flat tone is a read, not a cry
  bright    the share of its energy over 2 kHz, %             a strained throat is bright; a calm one is not
  loud      how far its loudest 50 ms stand over its own average, dB        a cry has an attack
A take is REFUSED (never picked while another stands) if it ends on a cut word (pick.py's clean_end), if its voice is
under 0.18 s, or over 4.5 s (it has gone on to say something else). Among the others each measure is RANKED across the
line's takes and the ranks summed (pitch and brightness count twice: they are what "pain" sounds like; a long voice
once; a take in which no pitch could be found takes the middle rank of pitch); the highest sum is the pick, the
longer voice breaking a tie. --write puts `pick`, `why` and each take's `strain`
into picks.json; without it the table is only printed. Nothing is ever asked of an ear here: a session has none; his
ear decides, and every take stays in raw/."""
import json, os, subprocess, sys
import numpy as np

SR = 16000

def pcm(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)

def f0_of(frame, lo_hz, hi_hz):
    """the pitch of one frame by YIN's normalised difference (the first lag whose difference falls under 0.2, at its own
    lowest point), inside the speaker's range; 0 where it has none (a breath, a hiss). A plain autocorrelation peak read
    a 94 Hz groan as 941 Hz (it took a harmonic for the pitch): proved against episode 5 chapter 3's own two groans."""
    x = frame - frame.mean()
    if np.sqrt(np.mean(x * x)) < 1e-4: return 0.0
    tmin, tmax = int(SR / hi_hz), min(int(SR / lo_hz), len(x) // 2 - 1)
    W = len(x) - tmax
    if W < tmax: return 0.0
    d = np.array([np.sum((x[:W] - x[t:t + W]) ** 2) for t in range(tmax + 1)])
    c = np.ones(tmax + 1); run = np.cumsum(d[1:])
    c[1:] = d[1:] * np.arange(1, tmax + 1) / np.maximum(run, 1e-12)
    t = tmin
    while t < tmax:
        if c[t] < 0.2:
            while t + 1 < tmax and c[t + 1] < c[t]: t += 1
            return SR / t
        t += 1
    return 0.0

RANGE = {'m': (60.0, 450.0), 'f': (110.0, 900.0)}      # a man's voice in pain rises to about 400 Hz; a woman's scream to 900

def strain(path, sex='m'):
    x = pcm(path); lo_hz, hi_hz = RANGE[sex]
    w, h = int(SR * 0.02), int(SR * 0.01)
    if len(x) < 4 * w: return None
    n = 1 + (len(x) - w) // h
    e = np.array([np.sqrt(np.mean(x[i * h:i * h + w] ** 2)) for i in range(n)])
    db = 20 * np.log10(np.maximum(e, 1e-9))
    on = db > db.max() - 30
    voiced = float(on.sum() * h / SR)
    w2 = int(SR * 0.05)
    f0 = np.array([f0_of(x[i * h:i * h + w2], lo_hz, hi_hz) if on[i] and i * h + w2 <= len(x) else 0.0 for i in range(0, n, 2)])
    f = f0[f0 > 0]
    med = float(np.median(f)) if len(f) else 0.0
    move = float(12 * np.log2(np.percentile(f, 90) / np.percentile(f, 10))) if len(f) > 4 else 0.0
    i0, i1 = np.where(on)[0][[0, -1]] if on.any() else (0, n - 1)
    seg = x[i0 * h:i1 * h + w]
    S = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))) ** 2
    fr = np.fft.rfftfreq(len(seg), 1.0 / SR)
    bright = float(100 * S[fr >= 2000].sum() / max(S[fr >= 80].sum(), 1e-12))
    w5 = int(SR * 0.05)
    pk = max(np.sqrt(np.mean(seg[i:i + w5] ** 2)) for i in range(0, max(1, len(seg) - w5), w5 // 2))
    loud = float(20 * np.log10(max(pk, 1e-9) / max(np.sqrt(np.mean(seg ** 2)), 1e-9)))
    return dict(voiced=round(voiced, 2), f0=round(med, 1), move=round(move, 1), bright=round(bright, 1), loud=round(loud, 1), pitched=round(100.0 * len(f) / max(1, int(on[::2].sum())), 0))

SEX = {'ml': 'f', 'rs': 'f', 'ly': 'f'}                 # (who is a woman, by the script's two letters; everyone else is read in a man's range)

def main(a):
    write = '--write' in a; a = [x for x in a if not x.startswith('--')]
    if len(a) < 2: sys.exit(__doc__)
    V, pools = a[0], set(a[1:])
    L = json.load(open(os.path.join(V, '..', 'script', 'lines.json'), encoding='utf-8'))['lines']
    pp = os.path.join(V, 'picks.json'); P = json.load(open(pp, encoding='utf-8'))
    n = 0
    for r in L:
        if r.get('pool') not in pools: continue
        k = r['key']
        if k not in P: print('%-8s NOT IN picks.json (run pick.py on it first)' % k); continue
        T = P[k]['takes']; M = {}
        for t in sorted(T):
            m = strain(os.path.join(V, 'raw', '%s_%s.mp3' % (k, t)), SEX.get(r['who'], 'm'))
            if m is None: continue
            m['refused'] = ('ends on a cut word' if not T[t].get('clean_end') else 'no voice to speak of' if m['voiced'] < 0.18 else 'goes on too long' if m['voiced'] > 4.5 else '')
            M[t] = m
        if not M: print('%-8s no take measured' % k); continue
        ok = [t for t in M if not M[t]['refused']] or list(M)
        score = {t: 0.0 for t in ok}
        for key, wt in (('f0', 2), ('bright', 2), ('move', 1), ('loud', 1), ('voiced', 1)):
            # (a take in which no pitch was found, a breathy bark, is not a LOW take: its pitch is unknown, and it takes
            #  the middle rank of pitch and of its travel instead of the lowest)
            known = [t for t in ok if not (key in ('f0', 'move') and M[t]['f0'] <= 0)]
            order = sorted(known, key=lambda t: M[t][key])
            for rank, t in enumerate(order): score[t] += wt * rank
            for t in ok:
                if t not in known: score[t] += wt * (len(known) - 1) / 2.0 if known else 0.0
        pick = max(ok, key=lambda t: (score[t], M[t]['voiced']))
        m = M[pick]
        why = 'by its strain (tools/crystrain.py): %.2f s of voice at %.0f Hz moving %.1f semitones, %.0f %% of it over 2 kHz' % (m['voiced'], m['f0'], m['move'], m['bright'])
        others = '; '.join('%s %.2f s %.0f Hz %.1f st %.0f %%%s' % (t, M[t]['voiced'], M[t]['f0'], M[t]['move'], M[t]['bright'], (' REFUSED: ' + M[t]['refused']) if M[t]['refused'] else '') for t in sorted(M) if t != pick)
        print('%-8s %-22s take %s  %s   | %s%s' % (k, json.dumps(r['text'], ensure_ascii=False), pick, why[36:], others, '   <-- EVERY TAKE REFUSED' if M[pick]['refused'] else ''))
        if write:
            for t in M: T[t]['strain'] = M[t]
            P[k]['pick'] = pick; P[k]['why'] = why
        n += 1
    if write:
        open(pp, 'w', encoding='utf-8').write(json.dumps(P, indent=1, ensure_ascii=False))
    print('%d cries %s' % (n, 'picked and written to picks.json' if write else 'measured (dry run: --write to keep the picks)'))

if __name__ == '__main__':
    main(sys.argv[1:])
