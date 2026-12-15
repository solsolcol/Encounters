#!/usr/bin/env python3
"""v32.0 · episode 5 chapter 4's VOICES INTO THE ENGINE'S TABLES (the last chapter's install.py, its rules unchanged; this
chapter's effects, beds and music have their own, masters/v32.0/sound/install.py):
    python3 -I masters/v32.0/voices/install.py [--check]        (from the repo root; --check writes nothing)
Writes src/main.js only, between markers of its own (a second run changes nothing it has already done, and nothing
outside them), each placed by a unique-string edit after episode 5 chapter 3's own block (the v14.1 rule):
  ADULT_TAKES   Master Zavier's lines (his bus)                                    /* E5C4 ADULT BEGIN */ .. END
  CAST_TAKES    Ryan's, Jason's, Auntie Lily's, Desmond's, Uncle Benny's, Auntie
                Rose's and Mei Ling's lines (speech, so they take the duck)        /* E5C4 CAST BEGIN */ .. END
  STING_SAMPLE  every line's row                                                    /* E5C4 VOICES BEGIN */ .. END
ONLY THE LINES THAT ARE VOICED (their rows in lines.json carry a measured `secs`, written by finish.py) are installed:
each one's two files must be on disk, or nothing is written. src/voicelines.js is written by
masters/v32.0/script/registry.py --write."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
L = json.load(open(os.path.join(HERE, '..', 'script', 'lines.json'), encoding='utf-8'))
rows = [r for r in L['lines'] if isinstance(r.get('secs'), (int, float))]; CHECK = '--check' in sys.argv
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
fxkeys = []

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
AB, AE = '  /* E5C4 ADULT BEGIN: v32.0, episode 5 chapter 4 (masters/v32.0/voices/install.py) */', '  /* E5C4 ADULT END */'
m = between(m, AB, AE, '\n' + listed(his) + '\n',
            lambda s: once(s, '  /* E5C3 ADULT END */]);', '  /* E5C3 ADULT END */\n' + AB + '\n' + AE + ']);'))
CB, CE = ('  /* E5C4 CAST BEGIN: v32.0, episode 5 chapter 4: Ryan, Jason, Auntie Lily, Desmond, Uncle Benny, Auntie Rose, Mei Ling '
          '(masters/v32.0/voices/install.py) */', '  /* E5C4 CAST END */')
m = between(m, CB, CE, '\n' + listed(cast) + '\n',
            lambda s: once(s, '  /* E5C3 CAST END */]);', '  /* E5C3 CAST END */\n' + CB + '\n' + CE + ']);'))
sting, line = [], ' '
for k in keys + tels:
    piece = " %s: ['%s', 1]," % (k, k)
    if len(line) + len(piece) > 118: sting.append(line); line = ' '
    line += piece
sting.append(line)
VB, VE = ("  /* E5C4 VOICES BEGIN: v32.0, episode 5 chapter 4's voices "
          "(masters/v32.0/voices/install.py) */", '  /* E5C4 VOICES END */')
m = between(m, VB, VE, '\n' + '\n'.join(sting) + '\n',
            lambda s: once(s, '  /* E5C4 FX END */', '  /* E5C4 FX END */\n' + VB + '\n' + VE))
i = m.index('const STING_SAMPLE = {'); j = m.index('\n};', i)
have = re.findall(r"([A-Za-z0-9_]+): \['", m[i:j]); dup = sorted({k for k in have if have.count(k) > 1})
assert not dup, ('STING_SAMPLE rows twice', dup)
assert not [k for k in keys + tels + fxkeys if k not in have]
print('%d voiced lines of %d: %d his, %d the cast bus; main.js %s%s' % (
      len(keys), len(L['lines']), len(his), len(cast), 'changed' if m != m0 else 'unchanged', ' (--check: nothing written)' if CHECK else ''))
if not CHECK and m != m0: open(mp, 'w', encoding='utf-8').write(m)
