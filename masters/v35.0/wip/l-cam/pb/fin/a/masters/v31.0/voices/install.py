#!/usr/bin/env python3
"""v31.0 · episode 5 chapter 3's sound INTO THE ENGINE'S TABLES (the last chapter's install.py, its rules unchanged):
    python3 -I masters/v31.0/voices/install.py [--check]        (from the repo root; --check writes nothing)
FOR THE COORDINATOR TO RUN (src/main.js is the engine's; SOUND never writes it). src/voicelines.js is written by
masters/v31.0/script/registry.py --write. This writes src/main.js only, between markers of its own (a second run changes
nothing it has already done, and nothing outside them), each placed by a unique-string edit after episode 5 chapter 1's
own block (the v14.1 rule):
  ADULT_TAKES   Master Zavier's lines (his bus)                                    /* E5C3 ADULT BEGIN */ .. END
  CAST_TAKES    Desmond's, Pim's, Auntie Lily's and the voice note's lines (speech,
                so they take the duck)     /* E5C3 CAST BEGIN */ .. END
  STING_SAMPLE  every line's row and every phone copy's                             /* E5C3 VOICES BEGIN */ .. END
                every effect, bed and piece of music (sound/STING_ROWS.txt)         /* E5C3 FX BEGIN */ .. END
The two Pali lines are spoken lines on their speakers' buses. Every line's two files and every u53 sound's must be on
disk, or nothing is written; until the sound lands (sound/STING_ROWS.txt) its block is left empty."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
L = json.load(open(os.path.join(HERE, '..', 'script', 'lines.json'), encoding='utf-8'))
rows = L['lines']; CHECK = '--check' in sys.argv
CHANTS = set()
keys = [r['key'] for r in rows]
tels = []
assert set(tels) <= {k + 'tel' for k in keys}, 'a phone copy of no line'
assert len(set(keys)) == len(keys) and len(set(tels)) == len(tels), 'a key twice'
def has(k): return os.path.isfile(os.path.join(ROOT, 'assets/audio', k + '.mp3')) and os.path.isfile(os.path.join(ROOT, 'assets/audio-opus', k + '.ogg'))
miss = [k for k in keys + tels if not has(k)]
assert not miss, ('files missing', miss)
his = [r['key'] for r in rows if r['who'] == 'zv']
adult = open(os.path.join(HERE, 'ADULT_TAKES.txt'), encoding='utf-8').read().split()
assert set(his) == set(adult), 'ADULT_TAKES.txt and the zv lines differ'
cast = [r['key'] for r in rows if r['who'] != 'zv' and r['key'] not in CHANTS]
cast += tels
_fx = os.path.join(HERE, '..', 'sound', 'STING_ROWS.txt')
FX = open(_fx, encoding='utf-8').read().split('\n') if os.path.exists(_fx) else []
fxrows = [l for l in FX if re.match(r"  u53[A-Za-z0-9]+: \[.u53", l)]
fxkeys = [re.match(r"  (u53[A-Za-z0-9]+):", l).group(1) for l in fxrows]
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
def listed(ks, per=10):
    return '\n'.join('  ' + ', '.join("'%s'" % k for k in ks[i:i + per]) + ',' for i in range(0, len(ks), per))

mp = os.path.join(ROOT, 'src', 'main.js'); m0 = m = open(mp, encoding='utf-8').read()
AB, AE = '  /* E5C3 ADULT BEGIN: v31.0, episode 5 chapter 3 (masters/v31.0/voices/install.py) */', '  /* E5C3 ADULT END */'
m = between(m, AB, AE, '\n' + listed(his) + '\n',
            lambda s: once(s, '  /* E5C2 ADULT END */]);', '  /* E5C2 ADULT END */\n' + AB + '\n' + AE + ']);'))
CB, CE = ('  /* E5C3 CAST BEGIN: v31.0, episode 5 chapter 3: Desmond, Pim, Auntie Lily, the voice note '
          '(masters/v31.0/voices/install.py) */', '  /* E5C3 CAST END */')
m = between(m, CB, CE, '\n' + listed(cast) + '\n',
            lambda s: once(s, '  /* E5C2 CAST END */]);', '  /* E5C2 CAST END */\n' + CB + '\n' + CE + ']);'))
sting, line = [], ' '
for k in keys + tels:
    piece = " %s: ['%s', 1]," % (k, k)
    if len(line) + len(piece) > 118: sting.append(line); line = ' '
    line += piece
sting.append(line)
VB, VE = ("  /* E5C3 VOICES BEGIN: v31.0, episode 5 chapter 3's voices "
          "(masters/v31.0/voices/install.py) */", '  /* E5C3 VOICES END */')
m = between(m, VB, VE, '\n' + '\n'.join(sting) + '\n',
            lambda s: once(s, '  /* E5C2 FX END */', '  /* E5C2 FX END */\n' + VB + '\n' + VE))
FB, FE = ("  /* E5C3 FX BEGIN: v31.0, episode 5 chapter 3's effects, beds and music (masters/v31.0/sound/STING_ROWS.txt; every pick and "
          "why in masters/v31.0/sound/picks.json) */", '  /* E5C3 FX END */')
m = between(m, FB, FE, '\n' + '\n'.join(fxrows) + '\n',
            lambda s: once(s, VE, VE + '\n' + FB + '\n' + FE))
i = m.index('const STING_SAMPLE = {'); j = m.index('\n};', i)
have = re.findall(r"([A-Za-z0-9_]+): \['", m[i:j]); dup = sorted({k for k in have if have.count(k) > 1})
assert not dup, ('STING_SAMPLE rows twice', dup)
assert not [k for k in keys + tels + fxkeys if k not in have]
print('%d lines and %d phone copies: %d his, %d the cast bus; %d effects, beds and music; main.js %s%s' % (
      len(keys), len(tels), len(his), len(cast), len(fxrows), 'changed' if m != m0 else 'unchanged', ' (--check: nothing written)' if CHECK else ''))
if not CHECK and m != m0: open(mp, 'w', encoding='utf-8').write(m)
