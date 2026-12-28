#!/usr/bin/env python3
"""v32.0 · episode 5 chapter 4's EFFECTS, BEDS AND MUSIC into the engine's sound table (the FX half of the last chapter's
masters/v31.0/voices/install.py, its rules unchanged; the voices' half comes with the voices):
    python3 -I masters/v32.0/sound/install.py [--check]        (from the repo root; --check writes nothing)
Writes src/main.js only, between markers of its own in STING_SAMPLE, placed once by a unique-string edit after episode 5
chapter 3's block (the v14.1 rule); a second run changes nothing it has already done, and nothing outside the markers:
  STING_SAMPLE  every effect, bed and piece of music (sound/STING_ROWS.txt)         /* E5C4 FX BEGIN */ .. END
Every u54 sound's two files must be on disk, or nothing is written."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
CHECK = '--check' in sys.argv
def has(k): return os.path.isfile(os.path.join(ROOT, 'assets/audio', k + '.mp3')) and os.path.isfile(os.path.join(ROOT, 'assets/audio-opus', k + '.ogg'))
FX = open(os.path.join(HERE, 'STING_ROWS.txt'), encoding='utf-8').read().split('\n')
fxrows = [l for l in FX if re.match(r"  u54[A-Za-z0-9]+: \[.u54", l)]
fxkeys = [re.match(r"  (u54[A-Za-z0-9]+):", l).group(1) for l in fxrows]
assert len(set(fxkeys)) == len(fxkeys), 'a row twice'
miss = [k for k in fxkeys if not has(k)]
assert not miss, ('sound files missing', miss)

def once(s, old, new):
    assert s.count(old) == 1, 'anchor not unique (%d): %s' % (s.count(old), old[:80])
    return s.replace(old, new)
def between(s, a, b, body, place):
    if a not in s: s = place(s)
    assert s.count(a) == 1 and s.count(b) == 1, 'markers: ' + a
    i = s.index(a) + len(a); j = s.index(b, i)
    return s[:i] + body + s[j:]

mp = os.path.join(ROOT, 'src', 'main.js'); m0 = m = open(mp, encoding='utf-8').read()
FB, FE = ("  /* E5C4 FX BEGIN: v32.0, episode 5 chapter 4's effects, beds and music (masters/v32.0/sound/STING_ROWS.txt; every pick and "
          "why in masters/v32.0/sound/picks.json) */", '  /* E5C4 FX END */')
m = between(m, FB, FE, '\n' + '\n'.join(fxrows) + '\n',
            lambda s: once(s, '  /* E5C3 FX END */', '  /* E5C3 FX END */\n' + FB + '\n' + FE))
i = m.index('const STING_SAMPLE = {'); j = m.index('\n};', i)
have = re.findall(r"([A-Za-z0-9_]+): \['", m[i:j]); dup = sorted({k for k in have if have.count(k) > 1})
assert not dup, ('STING_SAMPLE rows twice', dup)
assert not [k for k in fxkeys if k not in have]
print('%d effects, beds and music; main.js %s%s' % (len(fxrows), 'changed' if m != m0 else 'unchanged', ' (--check: nothing written)' if CHECK else ''))
if not CHECK and m != m0: open(mp, 'w', encoding='utf-8').write(m)
