"""v33.0 · STING_ROWS.txt from the picks and the files as encoded (the last chapter's rows.py, masters/v32.0/sound/rows.py): one row a sound for STING_SAMPLE in src/main.js, gain 1 (a cue's volume is set where it is
cued: the suggested volume, its kind, length and where it plays in the comment). masters/v33.0/sound/install.py puts the
rows between E5C5 FX markers.
    python3 -I masters/v33.0/sound/rows.py        (from the repo root, once the files are in assets/)"""
import json, os, subprocess
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..'))
P = json.load(open(os.path.join(R, 'picks.json')))
VOL = {'fx': 0.8, 'loop': 0.7, 'bed': 0.55, 'music': 0.7, 'mbed': 0.7, 'copy': 0.8, 'stem': 1, 'echo': 0.8}   # (echo: ANSWER IT's own, made by sound/echo/make.py)
def dur(n):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                 os.path.join(ROOT, 'assets', 'audio-opus', n + '.ogg')], capture_output=True, text=True, check=True).stdout)
names = sorted(n for n, o in P.items() if o['kind'] not in ('none', 'notmade', 'retired')
               and os.path.exists(os.path.join(ROOT, 'assets', 'audio-opus', n + '.ogg')))
out = ["// v33.0 · episode 5 chapter 5 (e5c5): its effects, beds and music (masters/v33.0/sound/picks.json). Every row's gain is 1:",
       "// a cue's volume is set where it is cued (the suggested volume and what each is for in the comment).",
       "// masters/v33.0/sound/install.py puts them in STING_SAMPLE between E5C5 FX markers.",
       "// Copies of other chapters' sounds are under this chapter's own names (v7.1): cue the u55 name, never the source's."]
for n in names:
    o = P[n]; k = o['kind']; v = VOL[k]; w = o.get('where', '')
    extra = f"; its hit at {o['hit']} s" if o.get('hit') is not None else ''
    if k in ('mbed', 'bed', 'loop') or o.get('loop'): extra += ' (a loop)'
    # (R26: a spliced piece says so, as the hand-written rows did since R14)
    sp = ' (R14: a passage of its own heard twice, so it runs under the whole ending)' if o.get('splice') else ''
    out.append(f"  {n}: ['{n}', 1],".ljust(36) + f"// {k}, {dur(n):.2f} s{sp}, cue ~{v}: {w}{extra}")
open(os.path.join(R, 'STING_ROWS.txt'), 'w').write('\n'.join(out) + '\n')
print(len(names), 'rows'); print('\n'.join(out[-5:]))
