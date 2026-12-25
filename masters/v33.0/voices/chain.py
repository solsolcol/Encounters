# v33.0 · THE VOICE CHAIN (the last chapter's, masters/v32.0/voices/chain.py, unchanged but for its speakers: Cheryl, the
# night clerk and the driver on the cast bus; no phone copies):
# each line's picked take (voices/picks.json) made into the game's two files.
#   python3 -I masters/v33.0/voices/chain.py [key ...]      (run from the repo root; no key = every line)
# The chain is the house's (masters/v25.0/make.sh, v16.0, v11.1), unchanged:
#   HIM (Brian)          mono, high-passed at 70 Hz, PEAK-matched to -6.85 dBFS (mp3) and -6.6 (Opus) for his own bus,
#                        which has a compressor and make-up gain; two passes, because each encoder moves the peak (v9.6)
#   THE CAST (Cheryl, the clerk, the driver)           levelled by RMS to -16 dBFS under a -1.5 dBFS limiter for the flat cast
#                        bus (masters/v11.1/level.py)
#   THE TWO CHANTS       RMS -17 (v25.5's chant level, a chant on the effects path under the lines, v24.0)
#   every take           its last 0.12 s faded (0.03 s where the voice runs into its last 0.15 s: R106); a silent tail
#                        longer than 0.45 s cut at the voice's end + 0.3 s; a lead longer than 0.3 s cut 0.15 s before
#   A TAKE CUT           (cuts.json; 25 Dec 2026) some words of a line taken out of its own take where the breath is quiet on both sides, before anything else is done to it: whole thirtieths of a second, so that its lips and the
#                        performer under it are cut by the very same (masters/v34.0/faces/cutlines.py)
#   THE PHONE'S COPY     (phone.json: the barrier and the four endings' calls, plan 9.7 and 9.8) the prepped take through
#                        a phone's band, 300 to 3400 Hz (two second-order passes each side, so it falls off steeply), a
#                        little compression (3:1 over -24 dB, 5 ms / 120 ms) and the same RMS as its own take; written
#                        as assets/audio/<key>tel.mp3 and assets/audio-opus/<key>tel.ogg. The clean take stays <key>.
#   THROUGH A WALL       (wall.json; R125's debug, 23 Dec 2026: ending B's picture goes to the wall she is heard through, and her take was as clear as a line said to his face) the prepped take under 1,000 Hz
#                        (two second-order passes: what a wall between two hotel rooms lets by), at RMS -18, two under the cast; in place of the clean take, whose raw stays in raw/
#   files                assets/audio/<key>.mp3 (128 kbps, 44.1 kHz) and assets/audio-opus/<key>.ogg (64 kbps mono, 48 kHz),
#                        metadata stripped; each encoding from its own source and measured (v9.6)
# Writes voices/CHAIN.txt: one row a line (the take, why it was picked, what was cut, the file's length): the record.
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
P = json.load(open(os.path.join(HERE, 'picks.json'), encoding='utf-8'))
C = {}
PHONE = set(json.load(open(os.path.join(HERE, 'phone.json')))) if os.path.exists(os.path.join(HERE, 'phone.json')) else set()
TRIM = {k: v for k, v in json.load(open(os.path.join(HERE, 'trims.json'), encoding='utf-8')).items() if k != 'about'} if os.path.exists(os.path.join(HERE, 'trims.json')) else {}
CUTS = {k: v for k, v in json.load(open(os.path.join(HERE, 'cuts.json'), encoding='utf-8')).items() if k != 'about'} if os.path.exists(os.path.join(HERE, 'cuts.json')) else {}
WALL = set(json.load(open(os.path.join(HERE, 'wall.json')))) if os.path.exists(os.path.join(HERE, 'wall.json')) else set()
WALLBAND = 'highpass=f=110:poles=2,lowpass=f=1000:poles=2,lowpass=f=1000:poles=2'
only = sys.argv[1:]
TMP = os.path.join(HERE, '_tmp'); os.makedirs(TMP, exist_ok=True)
PREP, LEVEL, PEAK = (os.path.join(ROOT, 'masters', a, b) for a, b in (('v21.0', 'prep.py'), ('v11.1', 'level.py'), ('v9.7', 'peak.py')))
BAND = 'highpass=f=300:poles=2,highpass=f=300:poles=2,lowpass=f=3400:poles=2,lowpass=f=3400:poles=2,acompressor=threshold=-24dB:ratio=3:attack=5:release=120:makeup=2'
def run(*a, **k): return subprocess.run(list(a), check=True, capture_output=True, text=True, **k)
def peak(f): return float(run('python3', PEAK, f).stdout.split('peak ')[1].split(' dBFS')[0])
def dur(f): return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f).stdout.strip())
def files(n): return os.path.join(ROOT, 'assets/audio/%s.mp3' % n), os.path.join(ROOT, 'assets/audio-opus/%s.ogg' % n)
def cutout(src, out, at, frames, h=0.006):      # `frames` thirtieths of a second out of a take at `at`, its two silences laid over one another for 12 ms
    import numpy as np, wave
    sr = int(run('ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', src).stdout.strip()); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-f', 'f32le', '-'], check=True, capture_output=True).stdout, np.float32)
    a, n, h = round(at * sr), round(frames * sr / 30), round(h * sr); w = 0.5 - 0.5 * np.cos(np.pi * (np.arange(2 * h) + 0.5) / (2 * h)); y = np.concatenate([x[:a - h], x[a - h:a + h] * (1 - w) + x[a + n - h:a + n + h] * w, x[a + n + h:]])
    f = wave.open(out, 'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()); f.close(); return n / sr
def enc_peak(n, wav, tm, to):
    mp3, ogg = files(n)
    gm = go = tm - peak(wav)
    for _ in (1, 2):
        run('ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'volume=%.2fdB' % gm, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', mp3)
        run('ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'volume=%.2fdB' % go, '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '64k', '-ar', '48000', ogg)
        gm += tm - peak(mp3); go += to - peak(ogg)
    return dur(ogg)
def enc_flat(n, wav):
    mp3, ogg = files(n)
    run('ffmpeg', '-v', 'error', '-y', '-i', wav, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', mp3)
    run('ffmpeg', '-v', 'error', '-y', '-i', wav, '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '64k', '-ar', '48000', ogg)
    return dur(ogg)
rows = []
items = list(P.items()) + [(k, dict(v, who='ph', chant=True)) for k, v in C.items()]
for lid, v in items:
    if only and lid not in only: continue
    k = v['pick']; t = v['takes'][k]; src = os.path.join(HERE, v.get('raw', 'raw'), '%s_%s.mp3' % (lid, k)); opts = []; cut = []
    if lid in CUTS and CUTS[lid]['take'] == k:
        q = os.path.join(TMP, 'c_%s.wav' % lid); g = cutout(src, q, CUTS[lid]['at'], CUTS[lid]['frames']); src = q; t = dict(t, len=t['len'] - g, e_last=t['e_last'] - g, wps=len(CUTS[lid]['says'].split()) / (t['e_last'] - g - t['e_first'])); cut.append('%.3f s cut out of it at %.3f: "%s"' % (g, CUTS[lid]['at'], ' '.join(CUTS[lid]['gone'])))
    if t['len'] - t['e_last'] > 0.45: opts += ['--keep', '%.2f' % (t['e_last'] + 0.3)]; cut.append('its silent tail cut at the voice\'s end + 0.3 s')
    if t['e_first'] > 0.3: opts = ['--head', '%.2f' % (t['e_first'] - 0.15)] + ([opts[0], '%.2f' % (float(opts[1]) - (t['e_first'] - 0.15))] if opts else []); cut.append('its lead cut 0.15 s before the voice')
    opts += ['--fade', '0.03' if t['len'] - t['e_last'] < 0.15 and '--keep' not in opts else '0.12']
    # (v33.0) a take kept to where its words end, read by its own sound (voices/trims.json): the take it was read on only
    if lid in TRIM and TRIM[lid]['take'] == k:
        opts = (['--head', '%.2f' % (t['e_first'] - 0.15)] if t['e_first'] > 0.3 else []) + ['--keep', '%.2f' % (TRIM[lid]['keep'] - (t['e_first'] - 0.15 if t['e_first'] > 0.3 else 0)), '--fade', '%.2f' % TRIM[lid]['fade']]
        cut = [c for c in cut if 'tail' not in c] + ['kept to %.2f s, where its words end (a breath after them)' % TRIM[lid]['keep']]
    p = os.path.join(TMP, 'p_%s.wav' % lid); run('python3', PREP, src, p, *opts)
    # (M10, 16 Dec 2026: tools/probes/mixrender.mjs) a line whose words begin at once lost its first word under the music,
    # the duck taking 120 ms to come down from the line's start: such a line names `lead`, seconds of quiet laid before it
    if v.get('lead'):
        q = os.path.join(TMP, 'q_%s.wav' % lid); run('ffmpeg', '-v', 'error', '-y', '-i', p, '-af', 'adelay=%d:all=1' % round(v['lead'] * 1000), q)
        p = q; cut.append('%.2f s of quiet laid before it' % v['lead'])
    if v['who'] == 'zv':
        h = os.path.join(TMP, 'h_%s.wav' % lid); run('ffmpeg', '-v', 'error', '-y', '-i', p, '-af', 'highpass=f=70:poles=2', '-ar', '48000', '-ac', '1', h)
        L = enc_peak(lid, h, -6.85, -6.6); how = 'him'
    else:
        # (M10: a take whose words a phone plays well under its neighbours', its energy low or its read soft, names its own
        #  RMS, `level`, the limiter still holding its peaks at -1.5)
        lv = -17 if v.get('chant') else v.get('level', -18 if lid in WALL else -16)
        if lid in WALL:
            q = os.path.join(TMP, 'wall_%s.wav' % lid); run('ffmpeg', '-v', 'error', '-y', '-i', p, '-af', WALLBAND, '-ar', '48000', '-ac', '1', q); p = q; cut.append('heard through a wall: under 1,000 Hz')
        w = os.path.join(TMP, 'w_%s.wav' % lid); run('python3', LEVEL, p, w, str(lv))
        L = enc_flat(lid, w); how = 'chant, RMS %d' % lv if v.get('chant') else 'cast, RMS %g' % lv
        if lid in PHONE:
            b = os.path.join(TMP, 'b_%s.wav' % lid); run('ffmpeg', '-v', 'error', '-y', '-i', w, '-af', BAND, '-ar', '48000', '-ac', '1', b)
            bw = os.path.join(TMP, 'bw_%s.wav' % lid); run('python3', LEVEL, b, bw, str(lv))
            Lt = enc_flat(lid + 'tel', bw); how += '; the phone copy %stel %.2f s' % (lid, Lt)
    others = ', '.join('%s %.2f s%s' % (x, m['e_last'] - m['e_first'], '' if m['clean_end'] else ' (cut on a word)') for x, m in sorted(v['takes'].items()) if x != k)
    rows.append('%-9s %-2s take %s  %-30s voice %.2f-%.2f s of %.2f, %.2f words a second  (%s)%s  -> %.2f s  [%s]' % (
        lid, v['who'], k, v['why'] or 'the one take', t['e_first'], t['e_last'], t['len'], t['wps'], others, ('; ' + '; '.join(cut)) if cut else '', L, how))
    print(rows[-1], flush=True)
for f in os.listdir(TMP): os.remove(os.path.join(TMP, f))
os.rmdir(TMP)
if not only: open(os.path.join(HERE, 'CHAIN.txt'), 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
else:   # (R28: a run of some lines puts their rows in the record in place of the old ones, the rest kept as they were)
    cp = os.path.join(HERE, 'CHAIN.txt'); new = {r.split()[0]: r for r in rows}
    old = open(cp, encoding='utf-8').read().rstrip('\n').split('\n')
    out = [new.pop(r.split()[0], r) if r.strip() else r for r in old] + list(new.values())
    open(cp, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(rows), 'lines made')
