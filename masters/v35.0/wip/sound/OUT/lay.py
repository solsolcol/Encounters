#!/usr/bin/env python3
"""lay.py <tree> · SOUND's whole piece laid on any copy of the project, whatever the others have put there meanwhile (28 Dec 2026). Every place is found by a few words that must stand exactly once, never by a line's number; what is there already is let be, so it may be run twice.
    python3 -I /tmp/claude-0/s/917798009212/scratchpad/ag/sound/OUT/lay.py <tree>        then: python3 -I tools/assemble.py --chapter e5c4 [--over]; npm run build; node chaptertest.mjs
sound.diff beside it is the same thing as one patch; this is for the day a line it touches has changed (the people's call in c_cast.js and c_zzahim.js, `filmLife` in z_tail.js: MOVE, HIM and LENS write in those very lines)"""
import json, os, re, shutil, subprocess, sys
O = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(O, 'files'); T = os.path.abspath(sys.argv[1]); said = []
def put(p, t):
    q = os.path.join(T, p); open(q + '.new', 'w', encoding='utf-8').write(t); os.replace(q + '.new', q)      # (a new file in the old one's place: a copy's files may be hard links)
def rd(p): return open(os.path.join(T, p), encoding='utf-8').read()
def edit(p, pairs):
    t = t0 = rd(p)
    for a, b, there in pairs:
        if there in t: continue
        n = t.count(a); assert n == 1, (p, 'stands %d times' % n, a[:120]); t = t.replace(a, b)
    if t != t0: put(p, t); said.append(p)
assert os.path.isfile(os.path.join(T, 'src/main.js')), 'no project there'
# 1. new files, and the sounds
for d, _, fs in os.walk(F):
    for f in fs:
        a = os.path.join(d, f); r = os.path.relpath(a, F); b = os.path.join(T, r); os.makedirs(os.path.dirname(b), exist_ok=True)
        if os.path.isfile(b) and open(a, 'rb').read() == open(b, 'rb').read(): continue
        shutil.copyfile(a, b + '.new'); os.replace(b + '.new', b); said.append(r)
# 2. the engine, and its table of seams
for s in ('engine.py', 'seams.py'): r = subprocess.run([sys.executable, '-I', os.path.join(O, s), T], capture_output=True, text=True); assert r.returncode == 0, (s, r.stderr[-600:]); said.append(s + ': ' + r.stdout.strip()[:60])
# 3. the chapter's parts
P = 'masters/v32.0/parts/'
for p, most in ((P + 'c_cast.js', '9'), (P + 'c_zzahim.js', '1')):
    if os.path.isfile(os.path.join(T, p)): edit(p, [('ctx.lib.people(THREE, { most: %s,' % most, 'ctx.lib.people(THREE, { most: %s, steps: STEPS54,' % most, 'steps: STEPS54')])
t = rd(P + 'z_tail.js')
if 'filmSound:' not in t: m = re.findall(r'^    filmLife: .*\n', t, re.M); assert len(m) == 1, ('z_tail.js: filmLife', len(m)); put(P + 'z_tail.js', t.replace(m[0], m[0] + '    filmSound: SOUND54(OP54, FN54, TN54, END54),      // (what each of their pictures is heard as: z_sound.js)\n')); said.append(P + 'z_tail.js')
edit(P + 'y_endings.js', [("api.sfx(T.up + 0.45, 'u54creak', 0.6); api.sfx(T.up + 1.35, 'u54seen', 0.8);", "api.sfx(T.up + 0.45, 'u54creak', 0.75); api.sfx(T.up + 1.35, 'u54seen', 0.95);      // (28 Dec 2026: 0.6 and 0.8 stood 7 and 8 dB under the music: R58, within 6)\n       ", "'u54creak', 0.75")])
# 4. the recipe: its picks, and the older encoder told to pass them by
if os.path.isfile(os.path.join(T, 'masters/v32.0/sound/encode.py')): edit('masters/v32.0/sound/encode.py', [('for n, o in PICKS.items():\n', "for n, o in PICKS.items():\n    if o.get('made') == 'film': continue      # (28 Dec 2026: what the films shot again are heard with: film/make.py)\n", "o.get('made') == 'film'")])
KP = os.path.join(T, 'masters/v32.0/sound/picks.json'); K = json.load(open(KP)) if os.path.isfile(KP) else {};      # (a rented machine's lean copy has not the older recipe)
mine = json.load(open(os.path.join(O, 'picks-film.json'))); K0 = json.dumps(K); K.update(mine)
if json.dumps(K) != K0: put('masters/v32.0/sound/picks.json', json.dumps(K, indent=1, ensure_ascii=False) + '\n'); said.append('picks.json: %d of them' % len(mine))
r = subprocess.run([sys.executable, '-I', 'masters/v32.0/sound/film/rows.py'], cwd=T, capture_output=True, text=True); assert r.returncode == 0, r.stderr[-600:]; said.append('rows: ' + r.stdout.strip()[:80])
# 5. the tests and the mix's tool: a patch over whatever is there
r = subprocess.run(['git', 'apply', '--check', '-R', os.path.join(O, 'tests.diff')], cwd=T, capture_output=True, text=True)
if r.returncode:
    for how in ([], ['--3way']):
        r = subprocess.run(['git', 'apply', *how, '--whitespace=nowarn', os.path.join(O, 'tests.diff')], cwd=T, capture_output=True, text=True)
        if r.returncode == 0: break
    assert r.returncode == 0, ('tests.diff', r.stderr[-900:]); said.append('tests.diff')
print('LAID on ' + T + ':\n  ' + '\n  '.join(said))
