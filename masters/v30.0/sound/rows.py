"""v30.0 · STING_ROWS.txt and CLAIM.js from the picks and the files as encoded (both read; nothing else written):
    python3 -I masters/v30.0/sound/rows.py        (from the repo root, once the files are in assets/)
STING_ROWS.txt: one row a sound for STING_SAMPLE in src/main.js (gain 1, as v28.0's and v29.0's: the volume is set where it
is cued; the suggested cue volume, its kind, length and where it plays in the comment). masters/v30.0/voices/install.py
puts these rows between E5C2 FX markers; the coordinator runs it (src/main.js is the engine's).
CLAIM.js: every u52 sound AND voice named once, so build.py gives each to this chapter's own pack until the chapter cues it
by name (a sound no chapter names falls into the SHARED pack: every player's boot download)."""
import json, os, subprocess
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..'))
P = json.load(open(os.path.join(R, 'picks.json')))
VOL = {'fx': 0.8, 'loop': 0.7, 'bed': 0.55, 'music': 0.7, 'mbed': 0.7, 'copy': 0.8}
def dur(n):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                 os.path.join(ROOT, 'assets', 'audio-opus', n + '.ogg')], capture_output=True, text=True, check=True).stdout)
names = sorted(n for n, o in P.items() if not n.startswith('_') and o['kind'] not in ('notmade', 'retired'))   # (build 13: a retired sound's row and claim go)
# (build 13, R30 to R46: the sounds made by batch13.py, its PICKS read as written, never run here)
import ast
_t = ast.parse(open(os.path.join(R, 'batch13.py')).read())
B13 = next(ast.literal_eval(n.value) for n in _t.body if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', '') == 'PICKS')
for n, (take, lv, how) in B13.items():
    P[n] = {'kind': 'fx', 'where': 'build 13 (R30 to R46): ' + ('the Phi\'s language through Darren' if how == 'phi' and n.startswith('u52phi') else 'its growl through Darren' if how == 'phi' else 'Grandmaster Pho whispering the Phi\'s language, through the phone' if how == 'tel' else 'see masters/v30.0/sound/batch13.py') + f' (from {take}, loudest 50 ms {lv} dBFS)'}
names = sorted(n for n, o in P.items() if not n.startswith('_') and o['kind'] not in ('notmade', 'retired'))   # (build 13: a retired sound's row and claim go)
# (build 16, R53: the passing car is cued at 0.34 for the night's traffic, and its row in src/main.js was written so by hand;
#  build 43 (R117) wrote the rows again from here and would have lost that: kept here, so every later run writes it the same)
CUE = {'u52car': 0.34}
if 'u52car' in P: P['u52car']['where'] = 'build 16 (R53): see masters/v30.0/sound/batch13.py (from u52car_b, loudest 50 ms -19 dBFS)'
out = ["// v30.0 · episode 5 chapter 2 (e5c2): its effects, beds and music (masters/v30.0/sound/picks.json, make.sh). Every row's gain is 1,",
       "// as v29.0's: a cue's volume is set where it is cued (the suggested volume and what each is for in the comment).",
       "// masters/v30.0/voices/install.py puts them in STING_SAMPLE between E5C2 FX markers (the coordinator runs it).",
       "// Copies of other chapters' sounds are under this chapter's own names (v7.1): cue the u52 name, never the source's."]
for n in names:
    o = P[n]; k = o['kind']; v = VOL[k]
    if k == 'copy' and n in ('u52clock', 'u52breath'): v = 0.7
    v = CUE.get(n, v)
    w = o.get('where', '')
    extra = f"; its hit at {o['hit']} s" if o.get('hit') is not None else ''
    if k == 'mbed': extra += ' (a loop)'
    out.append(f"  {n}: ['{n}', 1],".ljust(36) + f"// {k}, {dur(n):.2f} s, cue ~{v}: {w}{extra}")
nm = [n for n, o in sorted(P.items()) if not n.startswith('_') and o['kind'] == 'notmade']
out.append('// NOT MADE (in sfx.json, never generated; each why in picks.json): ' + ', '.join(nm))
open(os.path.join(R, 'STING_ROWS.txt'), 'w').write('\n'.join(out) + '\n')
L = json.load(open(os.path.join(R, '..', 'script', 'lines.json')))['lines']
tels = [k + 'tel' for k in json.load(open(os.path.join(R, '..', 'voices', 'phone.json')))]
allk = names + [r['key'] for r in L] + tels
missing = [k for k in allk if not os.path.exists(os.path.join(ROOT, 'assets', 'audio', k + '.mp3'))]
assert not missing, ('not on disk', missing)
open(os.path.join(R, 'CLAIM.js'), 'w').write(
    "// v30.0 · every sound and voice of e5c2 named once, so build.py gives each to this chapter's own pack (a sound no chapter names\n"
    "// falls into the SHARED pack, every player's boot download). Paste into a part (e.g. the head) until each is cued by name.\n"
    "const U52_SOUNDS = [" + ', '.join("'%s'" % k for k in allk) + "];\n")
print(len(names), 'rows;', len(allk), 'claimed;', len(nm), 'not made')
