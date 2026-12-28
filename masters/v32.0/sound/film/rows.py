#!/usr/bin/env python3
"""v32.0 · THE ROWS OF WHAT THE FILMS SHOT AGAIN ARE HEARD WITH (28 Dec 2026): every sound make.py made, into STING_SAMPLE in src/main.js, between markers of its own after episode 5 chapter 4's block. ../install.py is not run for them: rows were added and words mended by hand in that block since it was last written, and it would take them out again.
    python3 -I masters/v32.0/sound/film/rows.py [--check]      (from the repo root, once make.py has written the files)
A row's gain is 1; how loud a sound is, is said where it is cued (masters/v32.0/parts/z_sound.js)"""
import json, os, re, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(H, '..', '..', '..', '..')); P = json.load(open(os.path.join(H, '..', 'picks.json')))
def secs(n): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'assets', 'audio-opus', n + '.ogg')], capture_output=True, text=True, check=True).stdout)
names = sorted(n for n, o in P.items() if o.get('made') == 'film'); miss = [n for n in names if not all(os.path.isfile(os.path.join(ROOT, 'assets', d, n + e)) for d, e in (('audio', '.mp3'), ('audio-opus', '.ogg')))]
assert names and not miss, ('sound files missing', miss)
rows = [f"  {n}: ['{n}', 1],".ljust(36) + f"// {P[n]['kind']}, {secs(n):.2f} s: {P[n]['where']}" + (f"; its hit at {P[n]['hit']} s" if P[n].get('hit') is not None and P[n]['kind'] in ('fx', 'copy') else '') + (' (a loop)' if P[n]['kind'] in ('bed', 'loop') else '') for n in names]
B, E, AT = '  /* E5C4 FILMS BEGIN: v35.0, what the pictures of its films are heard with (masters/v32.0/sound/film/make.py; every pick and why in masters/v32.0/sound/picks.json) */', '  /* E5C4 FILMS END */', '  /* E5C4 FX END */'
f = os.path.join(ROOT, 'src', 'main.js'); m0 = m = open(f, encoding='utf-8').read()
if B not in m: assert m.count(AT) == 1, 'no place for them'; m = m.replace(AT, AT + '\n' + B + '\n' + E)
i = m.index(B) + len(B); j = m.index(E, i); m = m[:i] + '\n' + '\n'.join(rows) + '\n' + m[j:]
a = m.index('const STING_SAMPLE = {'); have = re.findall(r"([A-Za-z0-9_]+): \['", m[a:m.index('\n};', a)]); twice = sorted({k for k in have if have.count(k) > 1}); assert not twice, ('a row twice', twice)
print(len(rows), 'rows;', 'src/main.js changed' if m != m0 else 'src/main.js as it was', '(--check: nothing written)' if '--check' in sys.argv else '')
if '--check' not in sys.argv and m != m0: open(f + '.new', 'w', encoding='utf-8').write(m); os.replace(f + '.new', f)
