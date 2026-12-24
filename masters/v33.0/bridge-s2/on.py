#!/usr/bin/env python3
"""on.py <repo root>: THE BRIDGE INTO SEASON 2 SWITCHED ON (docs/V34.0-S2-BRIDGE.md). Until this is run nothing of it is in the game: no code, no file, no sound, no row.
   It lays in: the two parts (their switch turned to true), the season's picture sheet, its ten sounds in both encodings, their rows in src/main.js's STING_SAMPLE and his line in its ADULT_TAKES, his line's row in
   script/lines.json, its prompt in voices/prompts.json, the sheet's row in props/keys.json. Every edit is on one unique string; it stops, writing nothing more, if one is not found once, or if the bridge is already in.
   Then, as for any change of this chapter: python3 masters/v33.0/keys.py --write (the asset's row into build.py), python3 -I masters/v33.0/script/registry.py --write (the voice sheet's row), python3 -I masters/v33.0/assemble.py, node chaptertest.mjs, a build."""
import sys, os, json, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(sys.argv[1]); P = lambda *a: os.path.join(R, *a)
def die(m): print('NOT DONE:', m); sys.exit(1)
if os.path.exists(P('masters/v33.0/parts/y_zbridge.js')): die('the bridge is in already')
ROWS = """  u55bridge: ['u55bridge', 1],      // stem, 27.59 s, cue 0.9: THE BRIDGE's music: from the third knock to the fire, its last bar cut dead on it
  u55brthru: ['u55brthru', 1],      // fx, 6.20 s, cue 0.95: the lens through the glass; its hit at 0.34 s
  u55brpast: ['u55brpast', 1],      // stem, 21.70 s, cue 0.85: every pane going by with half a second of its own chapter in it, and the fire at 21.0 s
  u55brdrop: ['u55brdrop', 1],      // fx, 2.60 s, cue 0.55 to 0.8: the glass answering a knock
  u55brlow: ['u55brlow', 1],        // stem, 16.90 s, cue ~0.7: the bridge's low note, under its first seconds and its quiet
  u55brbell: ['u55brbell', 1],      // fx, 7.00 s, cue 0.55: a temple's bell a long way off
  u55brnum: ['u55brnum', 1],        // fx, 5.18 s, cue 0.6: the eight keys pressed, then, under his last words, the white rising
  u55brname: ['u55brname', 1],      // stem, 7.10 s, cue 0.95: the season's name
  zv55s1: ['zv55s1', 1],            // voice, 4.33 s: "There was a period in my life when my luck and career were at a very low point." (S2.01's first line)
  zv55s2: ['zv55s2', 1],            // voice, 5.76 s: "Then Master Krukai told me my mobile number carried energy. I did not believe him." (S2.01's hook)
"""
f = P('src/main.js'); s = open(f, encoding='utf-8').read(); i = s.find("\n  u55theme: ['u55theme', 1],")
if i < 0 or s.count("\n  u55theme: ['u55theme', 1],") != 1: die("STING_SAMPLE's u55theme row not found once in src/main.js")
if "\n  u55bridge: [" in s: die('its sounds have rows already')
main = s[:i + 1] + ROWS + s[i + 1:]
j = main.find('const ADULT_TAKES'); j = main.find("'zv55o9'", j) if j >= 0 else -1                # (his grown voice's list: chaptertest asks for every take of his in it)
if j < 0: die("ADULT_TAKES' zv55o9 not found in src/main.js")
main = main[:j] + "'zv55s1', 'zv55s2', " + main[j:]
f2 = P('masters/v33.0/script/lines.json'); L = json.load(open(f2, encoding='utf-8')); raw = open(f2, encoding='utf-8').read()
if any(r['key'] == 'zv55s1' for r in L['lines']): die('his line has a row already')
L['lines'].append({"key": "zv55s1", "who": "zv", "at": "close", "where": "the bridge into Season 2: over the telephone on the table (S2.01's first line, Master Z's own words)", "text": "There was a period in my life when my luck and career were at a very low point.", "secs": 4.33})
L['lines'].append({"key": "zv55s2", "who": "zv", "at": "close", "where": "the bridge into Season 2: over his telephone, its screen on My mobile number (S2.01's hook, Master Z's own words)", "text": "Then Master Krukai told me my mobile number carried energy. I did not believe him.", "secs": 5.76})
f3 = P('masters/v33.0/props/keys.json'); K = json.load(open(f3, encoding='utf-8'))
if any(r['key'] == 'w55season' for r in K): die('its picture sheet has a row already')
K.append({"group": "the bridge into Season 2", "key": "w55season", "file": "w55season.webp", "note": "the season's twenty-five chapters, a picture and its depth each (bridge/season.py)"})
ind = 1 if raw.startswith('{\n "') else 2
f4 = P('masters/v33.0/voices/prompts.json'); q0 = open(f4, encoding='utf-8').read(); Q = json.loads(q0)
if 'zv55s1' in Q: die('his line has a prompt already')
Q2 = {'who': 'zv', 'voice': 'bP8FJDHmWVEgXJDitdQd', 'model': 'eleven_v3', 'prompt': '[reflective] Then Master Krukai told me my mobile number carried energy. I did not believe him.'}
Q['zv55s1'] = {'who': 'zv', 'voice': 'bP8FJDHmWVEgXJDitdQd', 'model': 'eleven_v3', 'prompt': '[reflective] There was a period in my life when my luck and career were at a very low point.'}
Q['zv55s2'] = Q2
for d in ('assets/audio', 'assets/audio-opus'):
    for n in sorted(os.listdir(os.path.join(H, d))): shutil.copyfile(os.path.join(H, d, n), P(d, n))
shutil.copyfile(os.path.join(H, 'assets/w55season.webp'), P('assets/w55season.webp'))
for n in ('c_zzbridge.js', 'y_zbridge.js'):
    t = open(os.path.join(H, 'parts', n), encoding='utf-8').read()
    if n[0] == 'y':
        if t.count('const BRIDGE55 = false;') != 1: die('the switch is not where it was')
        t = t.replace('const BRIDGE55 = false;', 'const BRIDGE55 = true;')
    open(P('masters/v33.0/parts', n), 'w', encoding='utf-8').write(t)
open(f, 'w', encoding='utf-8').write(main)
open(f2, 'w', encoding='utf-8').write(json.dumps(L, ensure_ascii=False, indent=ind) + ('\n' if raw.endswith('\n') else ''))
k0 = open(f3, encoding='utf-8').read(); open(f3, 'w', encoding='utf-8').write(json.dumps(K, ensure_ascii=False, indent=1 if k0.startswith('[\n {') else 2) + ('\n' if k0.endswith('\n') else ''))
open(f4, 'w', encoding='utf-8').write(json.dumps(Q, ensure_ascii=False, indent=1 if q0.startswith('{\n "') else 2) + ('\n' if q0.endswith('\n') else ''))
print('the bridge is in: 2 parts, 1 picture sheet, 10 sounds, 15 rows. Next, in this order: masters/v33.0/keys.py --write; masters/v33.0/script/registry.py --write; masters/v33.0/assemble.py; node chaptertest.mjs; a build.')
